import { Platform } from 'react-native';
import {
  collection,
  doc,
  setDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  increment,
  arrayUnion,
} from 'firebase/firestore';
import { ref, uploadString, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from './firebase';
import { Post, PostComment, ReactionType, HashtagItem } from '../types/post';

export interface LiveUserAssets {
  id: string;
  username?: string;
  avatarUrl?: string;
  coverPhotoUrl?: string;
  bio?: string;
  followingCount?: number;
  followersCount?: number;
}

const liveUserCache = new Map<string, LiveUserAssets>();
const liveUserSubscribers = new Map<string, Set<(data: LiveUserAssets) => void>>();
const liveUserUnsubscribers = new Map<string, () => void>();

/**
 * Shared real-time listener multiplexer for `users/{userId}` so that profile photos,
 * cover photos, usernames, and bios update in real-time across all screens and devices.
 */
export function subscribeToLiveUserProfile(
  userId: string | null | undefined,
  callback: (data: LiveUserAssets) => void
): () => void {
  if (!userId) return () => {};

  const cached = liveUserCache.get(userId);
  if (cached) {
    callback(cached);
  }

  let subs = liveUserSubscribers.get(userId);
  if (!subs) {
    subs = new Set();
    liveUserSubscribers.set(userId, subs);
  }
  subs.add(callback);

  if (!liveUserUnsubscribers.has(userId)) {
    const userDocRef = doc(db, 'users', userId);
    const unsub = onSnapshot(
      userDocRef,
      (snap) => {
        if (snap.exists()) {
          const raw = snap.data();
          const payload: LiveUserAssets = {
            id: snap.id,
            username: raw.username,
            avatarUrl: raw.avatarUrl,
            coverPhotoUrl: raw.coverPhotoUrl,
            bio: raw.bio,
            followingCount: raw.followingCount ?? 0,
            followersCount: raw.followersCount ?? 0,
          };
          liveUserCache.set(userId, payload);
          const currentSubs = liveUserSubscribers.get(userId);
          if (currentSubs) {
            currentSubs.forEach((cb) => cb(payload));
          }
        }
      },
      (err) => {
        console.warn('Error en listener de usuario en tiempo real:', err);
      }
    );
    liveUserUnsubscribers.set(userId, unsub);
  }

  return () => {
    const currentSubs = liveUserSubscribers.get(userId);
    if (currentSubs) {
      currentSubs.delete(callback);
      if (currentSubs.size === 0) {
        liveUserSubscribers.delete(userId);
        const unsub = liveUserUnsubscribers.get(userId);
        if (unsub) {
          unsub();
          liveUserUnsubscribers.delete(userId);
        }
      }
    }
  };
}

/**
 * Compresses an image data URL on Web using an offscreen HTML5 canvas
 * (since expo-image-picker on Web ignores the `quality` option).
 */
async function compressImageOnWebIfPossible(
  source: string,
  maxDimension = 1200,
  quality = 0.78
): Promise<string> {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    return source;
  }
  if (!source.startsWith('data:image/') && !source.startsWith('blob:')) {
    return source;
  }
  return new Promise((resolve) => {
    try {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          let width = img.naturalWidth || img.width || 800;
          let height = img.naturalHeight || img.height || 800;
          if (width > maxDimension || height > maxDimension) {
            if (width >= height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(source);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', quality);
          resolve(compressed || source);
        } catch {
          resolve(source);
        }
      };
      img.onerror = () => resolve(source);
      img.src = source;
    } catch {
      resolve(source);
    }
  });
}

/**
 * Converts a local file:// or data: URI into a native Blob via XMLHttpRequest
 * (compatible with React Native Android/iOS where new Blob([Uint8Array]) fails).
 */
function uriToNativeBlob(uri: string): Promise<Blob> {
  return new Promise((resolve, reject) => {
    try {
      const xhr = new XMLHttpRequest();
      xhr.onload = () => {
        resolve(xhr.response);
      };
      xhr.onerror = () => {
        reject(new Error('No se pudo convertir la imagen en Blob nativo'));
      };
      xhr.responseType = 'blob';
      xhr.open('GET', uri, true);
      xhr.send(null);
    } catch (err) {
      reject(err);
    }
  });
}

/**
 * Uploads an image or video to Firebase Storage and returns the public download URL.
 * Works reliably across both Web and Native Mobile (Android/iOS) and includes
 * automatic compression and safe fallback so profile/cover photos always sync.
 */
export async function uploadMediaToStorage(
  mediaSource: string,
  storagePath: string,
  localFileUri?: string
): Promise<string> {
  const storageRef = ref(storage, storagePath);

  // If already a remote http(s) URL (and not a local blob: URL), return as is
  if (
    (mediaSource.startsWith('http://') || mediaSource.startsWith('https://')) &&
    !mediaSource.startsWith('blob:')
  ) {
    return mediaSource;
  }

  const isVideo =
    storagePath.endsWith('.mp4') ||
    storagePath.endsWith('.mov') ||
    mediaSource.includes('video/') ||
    mediaSource.startsWith('data:video');

  let preparedSource = mediaSource;
  if (!isVideo && Platform.OS === 'web') {
    const isAvatar = storagePath.includes('avatar_');
    preparedSource = await compressImageOnWebIfPossible(
      mediaSource,
      isAvatar ? 720 : 1280,
      isAvatar ? 0.8 : 0.78
    );
  }

  // 1. On Web: if base64 data URL, upload with uploadString
  if (Platform.OS === 'web' && preparedSource.startsWith('data:')) {
    try {
      await uploadString(storageRef, preparedSource, 'data_url');
      return await getDownloadURL(storageRef);
    } catch (webErr) {
      console.warn('Fallback uploadBytes on web:', webErr);
    }
  }

  // 2. On Native Mobile (Android/iOS) or Web Blob: use native Blob via XMLHttpRequest + uploadBytes
  // (Avoids Firebase JS SDK's uploadString Uint8Array->Blob crash on React Native)
  const uriForBlob =
    Platform.OS !== 'web' && localFileUri ? localFileUri : preparedSource;

  try {
    const nativeBlob = await uriToNativeBlob(uriForBlob);
    await uploadBytes(storageRef, nativeBlob, {
      contentType: isVideo ? 'video/mp4' : 'image/jpeg',
    });
    if (typeof (nativeBlob as any).close === 'function') {
      try {
        (nativeBlob as any).close();
      } catch {}
    }
    return await getDownloadURL(storageRef);
  } catch (blobErr) {
    // 3. Secondary attempt via uploadString if data URL is available
    if (preparedSource.startsWith('data:')) {
      try {
        await uploadString(storageRef, preparedSource, 'data_url');
        return await getDownloadURL(storageRef);
      } catch (strErr) {
        console.warn('Fallback to inline data URI after storage error:', strErr);
        // Return compressed data URI (<150KB) so Firestore still syncs the image across all devices
        if (preparedSource.length < 750000) {
          return preparedSource;
        }
      }
    }
    throw blobErr;
  }
}

/**
 * Creates a new Post in Firestore and uploads images/videos to Firebase Storage
 */
export async function createPost(
  authorId: string,
  authorUsername: string,
  authorAvatarUrl: string,
  content: string,
  mediaSources: string[],
  rawHashtags: string[]
): Promise<{ success: boolean; postId?: string; error?: string }> {
  try {
    const postId = 'post_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
    const timestamp = Date.now();
    const createdAt = new Date().toISOString();

    // Clean and normalize hashtags
    const cleanedHashtags = rawHashtags
      .map((h) => (h.startsWith('#') ? h : `#${h}`))
      .map((h) => h.trim())
      .filter((h) => h.length > 1);

    // Upload all images/videos to Firebase Storage first
    const uploadedMediaUrls: string[] = [];
    for (let i = 0; i < mediaSources.length; i++) {
      const source = mediaSources[i];
      const isVideo =
        source.toLowerCase().endsWith('.mp4') ||
        source.toLowerCase().endsWith('.mov') ||
        source.toLowerCase().endsWith('.webm') ||
        source.toLowerCase().includes('video');
      const ext = isVideo ? 'mp4' : 'jpg';
      const storagePath = `posts/${postId}/media_${i}_${Date.now()}.${ext}`;
      const publicUrl = await uploadMediaToStorage(source, storagePath);
      uploadedMediaUrls.push(publicUrl);
    }

    const newPost: Post = {
      id: postId,
      authorId,
      authorUsername,
      authorAvatarUrl,
      content: content.trim(),
      imageUrls: uploadedMediaUrls, // Lightweight public storage URLs (<150 bytes each)
      hashtags: cleanedHashtags,
      reactions: {
        teEscucho: 0,
        teAbrazo: 0,
        noEstasSolo: 0,
        fuerza: 0,
      },
      userReactions: {},
      commentsCount: 0,
      savedBy: [],
      createdAt,
      timestamp,
    };

    // Save post document to Firestore
    await setDoc(doc(db, 'posts', postId), newPost);

    // Register hashtags in Firestore `hashtags` collection so users can navigate & discover them
    await Promise.all(
      cleanedHashtags.map(async (tag) => {
        const tagKey = tag
          .replace(/^#+/, '')
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .trim();
        if (tagKey) {
          try {
            const tagRef = doc(db, 'hashtags', tagKey);
            const tagSnap = await getDoc(tagRef);
            if (tagSnap.exists()) {
              await updateDoc(tagRef, {
                count: increment(1),
                updatedAt: createdAt,
                lastPostId: postId,
              });
            } else {
              await setDoc(tagRef, {
                id: tagKey,
                tag: tag.startsWith('#') ? tag : `#${tag}`,
                count: 1,
                createdAt,
                updatedAt: createdAt,
                lastPostId: postId,
              });
            }
          } catch (e) {
            // Non-critical if offline
          }
        }
      })
    );

    return { success: true, postId };
  } catch (error: any) {
    console.error('Error al crear post:', error);
    return { success: false, error: error.message || 'Error al conectar con la base de datos' };
  }
}

/**
 * Subscribes to real-time posts from Firestore
 */
export function subscribeToPosts(callback: (posts: Post[]) => void): () => void {
  const postsQuery = query(collection(db, 'posts'), orderBy('timestamp', 'desc'), limit(50));

  return onSnapshot(
    postsQuery,
    (snapshot) => {
      const postsList: Post[] = [];
      snapshot.forEach((docSnap) => {
        postsList.push({ ...docSnap.data(), id: docSnap.id } as Post);
      });
      callback(postsList);
    },
    (error) => {
      console.warn('Error en listener de posts:', error);
    }
  );
}

/**
 * React to a post (add, change or toggle reaction)
 */
export async function togglePostReaction(
  postId: string,
  userId: string,
  newReaction: ReactionType
): Promise<void> {
  try {
    const postRef = doc(db, 'posts', postId);
    const postSnap = await getDoc(postRef);
    if (!postSnap.exists()) return;

    const postData = postSnap.data() as Post;
    const userReactions = { ...(postData.userReactions || {}) };
    const currentReaction = userReactions[userId];
    const reactions = { ...(postData.reactions || { teEscucho: 0, teAbrazo: 0, noEstasSolo: 0, fuerza: 0 }) };

    if (currentReaction === newReaction) {
      delete userReactions[userId];
      reactions[newReaction] = Math.max(0, (reactions[newReaction] || 1) - 1);
    } else {
      if (currentReaction) {
        reactions[currentReaction] = Math.max(0, (reactions[currentReaction] || 1) - 1);
      }
      userReactions[userId] = newReaction;
      reactions[newReaction] = (reactions[newReaction] || 0) + 1;
    }

    await updateDoc(postRef, {
      reactions,
      userReactions,
    });
  } catch (error) {
    console.error('Error al reaccionar a post:', error);
  }
}

/**
 * Toggle bookmark / save post for a user
 */
export async function toggleSavePost(postId: string, userId: string): Promise<boolean> {
  try {
    const postRef = doc(db, 'posts', postId);
    const postSnap = await getDoc(postRef);
    if (!postSnap.exists()) return false;

    const postData = postSnap.data() as Post;
    const savedBy = [...(postData.savedBy || [])];
    const index = savedBy.indexOf(userId);

    let isSaved = false;
    if (index > -1) {
      savedBy.splice(index, 1);
      isSaved = false;
    } else {
      savedBy.push(userId);
      isSaved = true;
    }

    await updateDoc(postRef, { savedBy });
    return isSaved;
  } catch (error) {
    console.error('Error al guardar post:', error);
    return false;
  }
}

/**
 * Fetches popular hashtags from Firestore
 */
export async function fetchHashtags(): Promise<HashtagItem[]> {
  try {
    const hashQuery = query(collection(db, 'hashtags'), orderBy('count', 'desc'), limit(15));
    const snap = await getDocs(hashQuery);
    const list: HashtagItem[] = [];
    snap.forEach((docSnap) => {
      list.push(docSnap.data() as HashtagItem);
    });
    return list;
  } catch (error) {
    return [];
  }
}

/**
 * Adds a comment to a post and uploads comment image to Firebase Storage if provided
 */
export async function addComment(
  postId: string,
  authorId: string,
  authorUsername: string,
  authorAvatarUrl: string,
  text: string,
  imageSource?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const commentId = 'comment_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6);
    let publicImageUrl = '';

    if (imageSource) {
      const storagePath = `posts/${postId}/comments/${commentId}.jpg`;
      publicImageUrl = await uploadMediaToStorage(imageSource, storagePath);
    }

    const newComment: any = {
      id: commentId,
      postId,
      authorId,
      authorUsername,
      authorAvatarUrl,
      text: text.trim(),
      authorHeart: false,
      createdAt: new Date().toISOString(),
      timestamp: Date.now(),
    };

    if (publicImageUrl) {
      newComment.imageUrl = publicImageUrl;
    }

    const commentDocRef = doc(db, `posts/${postId}/comments`, commentId);
    await setDoc(commentDocRef, newComment);

    const postRef = doc(db, 'posts', postId);
    await updateDoc(postRef, {
      commentsCount: increment(1),
    });

    return { success: true };
  } catch (error: any) {
    console.error('Error al agregar comentario:', error);
    return { success: false, error: error.message || 'Error al comentar' };
  }
}

/**
 * Subscribes to real-time comments of a post
 */
export function subscribeToComments(
  postId: string,
  callback: (comments: PostComment[]) => void
): () => void {
  const commentsQuery = query(
    collection(db, `posts/${postId}/comments`),
    orderBy('timestamp', 'asc')
  );

  return onSnapshot(
    commentsQuery,
    (snapshot) => {
      const list: PostComment[] = [];
      snapshot.forEach((docSnap) => {
        list.push({ ...docSnap.data(), id: docSnap.id } as PostComment);
      });
      callback(list);
    },
    (error) => {
      console.warn('Error en listener de comentarios:', error);
    }
  );
}

/**
 * Toggle author heart on a comment
 */
export async function toggleCommentHeart(
  postId: string,
  commentId: string,
  currentHeart: boolean
): Promise<void> {
  try {
    const commentRef = doc(db, `posts/${postId}/comments`, commentId);
    await updateDoc(commentRef, {
      authorHeart: !currentHeart,
    });
  } catch (error) {
    console.error('Error al actualizar corazón del autor:', error);
  }
}

/**
 * Deletes a comment from a post (allowed for the post author or the comment author)
 */
export async function deleteComment(
  postId: string,
  commentId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    await deleteDoc(doc(db, `posts/${postId}/comments`, commentId));
    try {
      await updateDoc(doc(db, 'posts', postId), {
        commentsCount: increment(-1),
      });
    } catch (countErr) {
      console.warn('No se pudo actualizar el contador de comentarios:', countErr);
    }
    return { success: true };
  } catch (error: any) {
    console.error('Error al eliminar comentario:', error);
    return { success: false, error: error.message || 'Error al eliminar el comentario' };
  }
}

/**
 * Deletes a post from Firestore
 */
export async function deletePost(postId: string): Promise<{ success: boolean; error?: string }> {
  try {
    const postRef = doc(db, 'posts', postId);
    await deleteDoc(postRef);
    return { success: true };
  } catch (error: any) {
    console.error('Error al eliminar publicación:', error);
    return { success: false, error: error.message || 'Error al eliminar la publicación' };
  }
}

/**
 * Updates post content and hashtags
 */
export async function updatePostContent(
  postId: string,
  content: string,
  rawHashtags: string[]
): Promise<{ success: boolean; error?: string }> {
  try {
    const cleanedHashtags = rawHashtags
      .map((h) => (h.startsWith('#') ? h : `#${h}`))
      .map((h) => h.trim())
      .filter((h) => h.length > 1);

    const postRef = doc(db, 'posts', postId);
    await updateDoc(postRef, {
      content: content.trim(),
      hashtags: cleanedHashtags,
    });
    return { success: true };
  } catch (error: any) {
    console.error('Error al actualizar publicación:', error);
    return { success: false, error: error.message || 'Error al actualizar' };
  }
}

/**
 * Subscribes in real-time to posts created by a specific user (Mis publicaciones)
 */
export function subscribeToUserPosts(
  userId: string,
  callback: (posts: Post[]) => void
): () => void {
  const q = query(
    collection(db, 'posts'),
    where('authorId', '==', userId),
    orderBy('timestamp', 'desc'),
    limit(50)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: Post[] = [];
      snapshot.forEach((docSnap) => {
        list.push({ ...docSnap.data(), id: docSnap.id } as Post);
      });
      callback(list);
    },
    (error) => {
      console.warn('Error al obtener publicaciones de usuario:', error);
    }
  );
}

/**
 * Subscribes in real-time to posts saved by a specific user (Guardados)
 */
export function subscribeToSavedPosts(
  userId: string,
  callback: (posts: Post[]) => void
): () => void {
  const q = query(
    collection(db, 'posts'),
    where('savedBy', 'array-contains', userId),
    orderBy('timestamp', 'desc'),
    limit(50)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: Post[] = [];
      snapshot.forEach((docSnap) => {
        list.push({ ...docSnap.data(), id: docSnap.id } as Post);
      });
      callback(list);
    },
    (error) => {
      console.warn('Error al obtener publicaciones guardadas:', error);
    }
  );
}

/**
 * Subscribes in real-time to posts where user has reacted (Estuve presente)
 */
export function subscribeToReactedPosts(
  userId: string,
  callback: (posts: Post[]) => void
): () => void {
  // Listen to feed posts and filter those where userReactions[userId] is present
  const q = query(collection(db, 'posts'), orderBy('timestamp', 'desc'), limit(100));

  return onSnapshot(
    q,
    (snapshot) => {
      const list: Post[] = [];
      snapshot.forEach((docSnap) => {
        const postData = { ...docSnap.data(), id: docSnap.id } as Post;
        if (postData.userReactions && postData.userReactions[userId]) {
          list.push(postData);
        }
      });
      callback(list);
    },
    (error) => {
      console.warn('Error al obtener publicaciones con reacciones del usuario:', error);
    }
  );
}

/**
 * Updates authorAvatarUrl across all posts created by a user
 */
export async function syncUserAvatarInPosts(userId: string, newAvatarUrl: string): Promise<void> {
  try {
    const q = query(collection(db, 'posts'), where('authorId', '==', userId));
    const snap = await getDocs(q);
    const updates = snap.docs.map((docSnap) =>
      updateDoc(docSnap.ref, { authorAvatarUrl: newAvatarUrl })
    );
    await Promise.all(updates);
  } catch (error) {
    console.warn('Error sincronizando avatar en publicaciones:', error);
  }
}

/**
 * Fetches public user profile information by userId
 */
export async function fetchUserProfile(userId: string): Promise<any | null> {
  try {
    const userDocRef = doc(db, 'users', userId);
    const snap = await getDoc(userDocRef);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() };
    }
    return null;
  } catch (error) {
    console.warn('Error al obtener perfil de usuario:', error);
    return null;
  }
}

/**
 * Discreetly reports a post and marks it in Firestore
 */
export async function reportPost(
  postId: string,
  userId?: string | null
): Promise<{ success: boolean; error?: string }> {
  try {
    const postRef = doc(db, 'posts', postId);
    const postSnap = await getDoc(postRef);
    if (!postSnap.exists()) {
      return { success: false, error: 'Publicación no encontrada' };
    }

    const updateData: any = {
      reported: true,
      reportsCount: increment(1),
    };

    if (userId) {
      updateData.reportedBy = arrayUnion(userId);
    }

    await updateDoc(postRef, updateData);

    // Also record report in a separate collection for admin auditing
    const reportId = `rep_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    await setDoc(doc(db, 'reported_posts', reportId), {
      id: reportId,
      postId,
      reportedByUserId: userId || 'anon',
      timestamp: Date.now(),
      createdAt: new Date().toISOString(),
    });

    return { success: true };
  } catch (error: any) {
    console.warn('Error al reportar publicación:', error);
    return { success: false, error: error.message || 'Error al reportar' };
  }
}

/**
 * Follows or unfollows a target user and keeps counter synchronized
 */
export async function toggleFollowUser(
  currentUserId: string,
  targetUserId: string
): Promise<{ isFollowing: boolean; success: boolean; error?: string }> {
  if (!currentUserId || !targetUserId || currentUserId === targetUserId) {
    return { isFollowing: false, success: false, error: 'Acción no válida' };
  }

  try {
    const followRef = doc(db, `users/${currentUserId}/following`, targetUserId);
    const followerRef = doc(db, `users/${targetUserId}/followers`, currentUserId);
    const currentUserDocRef = doc(db, 'users', currentUserId);
    const targetUserDocRef = doc(db, 'users', targetUserId);

    const followSnap = await getDoc(followRef);

    if (followSnap.exists()) {
      // Unfollow
      await deleteDoc(followRef);
      await deleteDoc(followerRef).catch(() => {});
      await updateDoc(currentUserDocRef, { followingCount: increment(-1) }).catch(() => {});
      await updateDoc(targetUserDocRef, { followersCount: increment(-1) }).catch(() => {});
      return { isFollowing: false, success: true };
    } else {
      // Follow
      const now = new Date().toISOString();
      await setDoc(followRef, { targetUserId, createdAt: now, timestamp: Date.now() });
      await setDoc(followerRef, { followerId: currentUserId, createdAt: now, timestamp: Date.now() });
      await updateDoc(currentUserDocRef, { followingCount: increment(1) }).catch(() => {});
      await updateDoc(targetUserDocRef, { followersCount: increment(1) }).catch(() => {});
      return { isFollowing: true, success: true };
    }
  } catch (error: any) {
    console.warn('Error al seguir/dejar de seguir usuario:', error);
    return { isFollowing: false, success: false, error: error.message };
  }
}

/**
 * Subscribes to the list of user IDs that current user is following
 */
export function subscribeToUserFollowing(
  currentUserId: string,
  callback: (followingIds: string[]) => void
): () => void {
  if (!currentUserId) {
    callback([]);
    return () => {};
  }

  const followingQuery = collection(db, `users/${currentUserId}/following`);
  return onSnapshot(
    followingQuery,
    (snap) => {
      const ids = snap.docs.map((d) => d.id);
      callback(ids);
    },
    (err) => {
      console.warn('Error al obtener seguidos:', err);
    }
  );
}

export interface UserFollowItem {
  id: string;
  username: string;
  avatarUrl: string;
  bio?: string;
  createdAt?: string;
}

/**
 * Subscribes in real-time to the list of user profiles that a user is following or by whom they are followed
 */
export function subscribeUserFollowList(
  userId: string,
  type: 'following' | 'followers',
  callback: (users: UserFollowItem[]) => void
): () => void {
  if (!userId) {
    callback([]);
    return () => {};
  }

  const subColRef = collection(db, `users/${userId}/${type}`);
  return onSnapshot(
    subColRef,
    async (snapshot) => {
      const userIds = snapshot.docs.map((docSnap) => docSnap.id);
      if (userIds.length === 0) {
        callback([]);
        return;
      }

      const usersPromises = userIds.map(async (targetId) => {
        try {
          const uRef = doc(db, 'users', targetId);
          const uSnap = await getDoc(uRef);
          if (uSnap.exists()) {
            const data = uSnap.data();
            return {
              id: uSnap.id,
              username: data.username || 'Usuario',
              avatarUrl:
                data.avatarUrl ||
                'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
              bio: data.bio || '',
              createdAt: data.createdAt,
            } as UserFollowItem;
          }
          return null;
        } catch {
          return null;
        }
      });

      const results = await Promise.all(usersPromises);
      callback(results.filter((item): item is UserFollowItem => item !== null));
    },
    (error) => {
      console.warn(`Error en listener de ${type}:`, error);
      callback([]);
    }
  );
}


