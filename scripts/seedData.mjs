/**
 * Script de inserción de datos para "Entre Nosotros"
 * Inserta en Firebase Firestore:
 *  1. 6 Psicólogos verificados con perfil completo (colección `psicologos` y `users`)
 *  2. 12 Publicaciones de psicólogos con imagen para su perfil y muro (`posts`)
 *  3. 12 Artículos especializados en los módulos de Blog: 6 de Depresión y 6 de Ansiedad (`articulos_temas`)
 *  4. 7 Publicaciones adicionales de usuarios de la comunidad con imágenes y comentarios (`users`, `posts`, `comments`, `hashtags`)
 *
 * Uso:
 *   node scripts/seedData.mjs
 */

import { initializeApp } from 'firebase/app';
import {
  initializeFirestore,
  doc,
  setDoc,
  Timestamp,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAs1ti_J3Fxi6t41kW_xC3OORk_PugyTSk',
  authDomain: 'entre-nosotros-742c0.firebaseapp.com',
  projectId: 'entre-nosotros-742c0',
  storageBucket: 'entre-nosotros-742c0.firebasestorage.app',
  messagingSenderId: '67176257419',
  appId: '1:67176257419:web:c5e00b80c8f51aa428418e',
};

const app = initializeApp(firebaseConfig);
const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});

const now = Date.now();
const minsAgo = (m) => now - m * 60 * 1000;
const hoursAgo = (h) => now - h * 60 * 60 * 1000;

// ============================================================================
// 1. PSICÓLOGOS VERIFICADOS (6 ESPECIALISTAS CON PERFIL COMPLETO)
// ============================================================================
const PSYCHOLOGISTS = [
  {
    id: 'seed_psico_valeria_mendez',
    nombre: 'Dra. Valeria Méndez Ríos',
    imagen:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    fotoPortada:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    especialidad: 'Psicología Clínica y Terapia Cognitivo-Conductual',
    cedula: '8492014',
    descripcion:
      'Doctora en Psicología Clínica con más de 10 años de experiencia acompañando procesos de depresión, duelo y reconstrucción emocional. Mi enfoque combina herramientas basadas en evidencia con un espacio cálido, humano y libre de juicios donde puedas avanzar a tu propio ritmo.',
    modalidad: 'Presencial y En línea',
    temas: [
      'Depresión',
      'Ansiedad',
      'Duelo y pérdidas',
      'Autoestima',
      'Regulación emocional',
    ],
    correo: 'valeria.mendez@entrenosotros-clinica.mx',
    telefono: '+523319482015',
    whatsapp: '+523319482015',
    sitioWeb: 'https://entrenosotros.app',
    ubicacion: 'Av. Providencia 2450, Consultorio 402, Guadalajara, Jalisco',
    ciudad: 'Guadalajara, Jal.',
    verificado: true,
    activo: true,
    createdAtMs: hoursAgo(12),
  },
  {
    id: 'seed_psico_alejandro_torres',
    nombre: 'Mtro. Alejandro Torres Vega',
    imagen:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
    fotoPortada:
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
    especialidad: 'Especialista en Trastornos de Ansiedad y Estrés Crónico',
    cedula: '7381920',
    descripcion:
      'Maestro en Psicoterapia Integrativa enfocado en regulación del sistema nervioso, crisis de pánico, insomnio y agotamiento laboral (burnout). Trabajo contigo estrategias prácticas para recuperar la calma mental y habitar el presente con seguridad.',
    modalidad: 'Presencial y En línea',
    temas: [
      'Ansiedad',
      'Ataques de pánico',
      'Estrés laboral',
      'Mindfulness clínico',
      'Higiene del sueño',
    ],
    correo: 'alejandro.torres@entrenosotros-clinica.mx',
    telefono: '+525548291034',
    whatsapp: '+525548291034',
    sitioWeb: 'https://entrenosotros.app',
    ubicacion: 'Calle Durango 243, Col. Roma Norte, Ciudad de México',
    ciudad: 'Ciudad de México',
    verificado: true,
    activo: true,
    createdAtMs: hoursAgo(16),
  },
  {
    id: 'seed_psico_camila_herrera',
    nombre: 'Lic. Camila Herrera Solís',
    imagen:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    fotoPortada:
      'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80',
    especialidad: 'Psicoterapia Humanista y Vínculos Afectivos',
    cedula: '9104528',
    descripcion:
      'Psicoterapeuta humanista dedicada a acompañar procesos de tristeza profunda, soledad, dependencia emocional y fortalecimiento del amor propio. Creo profundamente en la capacidad de sanar cuando somos escuchados con empatía genuina.',
    modalidad: 'Presencial y En línea',
    temas: [
      'Depresión',
      'Amor propio',
      'Límites sanos',
      'Rupturas afectivas',
      'Crecimiento personal',
    ],
    correo: 'camila.herrera@entrenosotros-clinica.mx',
    telefono: '+528117394022',
    whatsapp: '+528117394022',
    sitioWeb: 'https://entrenosotros.app',
    ubicacion: 'Calzada del Valle 400, San Pedro Garza García, Nuevo León',
    ciudad: 'Monterrey, N.L.',
    verificado: true,
    activo: true,
    createdAtMs: hoursAgo(20),
  },
  {
    id: 'seed_psico_diego_navarro',
    nombre: 'Dr. Diego Navarro Cruz',
    imagen:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    fotoPortada:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    especialidad: 'Neuropsicología y Estado de Ánimo',
    cedula: '6529384',
    descripcion:
      'Especialista en la relación entre cerebro, hábitos cotidianos y estados depresivos o ansiosos. Mi objetivo es ayudarte a comprender qué sucede en tu mente sin culpas y construir rutinas realistas que devuelvan vitalidad a tus días.',
    modalidad: 'Presencial y En línea',
    temas: [
      'Depresión',
      'Ansiedad',
      'Agotamiento mental',
      'Activación conductual',
      'Resiliencia',
    ],
    correo: 'diego.navarro@entrenosotros-clinica.mx',
    telefono: '+524428193045',
    whatsapp: '+524428193045',
    sitioWeb: 'https://entrenosotros.app',
    ubicacion: 'Blvd. Bernardo Quintana 512, Álamos 2da Sección, Querétaro',
    ciudad: 'Querétaro, Qro.',
    verificado: true,
    activo: true,
    createdAtMs: hoursAgo(25),
  },
  {
    id: 'seed_psico_sofia_castellanos',
    nombre: 'Mtra. Sofía Castellanos Mora',
    imagen:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
    fotoPortada:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
    especialidad: 'Terapia de Aceptación y Compromiso (ACT)',
    cedula: '8831047',
    descripcion:
      'Psicóloga clínica enfocada en rumiación mental, perfeccionismo, autocrítica severa y ansiedad anticipatoria. Te acompaño a cultivar flexibilidad psicológica y autocompasión en etapas de transición.',
    modalidad: 'En línea',
    temas: [
      'Ansiedad',
      'Rumiación mental',
      'Autocompasión',
      'Perfeccionismo',
      'Transiciones de vida',
    ],
    correo: 'sofia.castellanos@entrenosotros-clinica.mx',
    telefono: '+522224810933',
    whatsapp: '+522224810933',
    sitioWeb: 'https://entrenosotros.app',
    ubicacion: 'Atención Clínica Online y Consultorio en Angelópolis, Puebla',
    ciudad: 'Puebla, Pue.',
    verificado: true,
    activo: true,
    createdAtMs: hoursAgo(30),
  },
  {
    id: 'seed_psico_mateo_villalobos',
    nombre: 'Lic. Mateo Villalobos Peña',
    imagen:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    fotoPortada:
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
    especialidad: 'Psicoterapia Sistémica y Bienestar Adulto Joven',
    cedula: '9472615',
    descripcion:
      'Acompaño a jóvenes y adultos que atraviesan ansiedad social, incertidumbre vocacional, desmotivación o dificultades familiares. Juntos construimos un espacio cercano y práctico para reconectar con lo que da sentido a tu vida.',
    modalidad: 'Presencial y En línea',
    temas: [
      'Depresión',
      'Ansiedad social',
      'Vínculos familiares',
      'Proyecto de vida',
      'Autoestima',
    ],
    correo: 'mateo.villalobos@entrenosotros-clinica.mx',
    telefono: '+529993401827',
    whatsapp: '+529993401827',
    sitioWeb: 'https://entrenosotros.app',
    ubicacion: 'Av. Andrés García Lavín 318, Col. Montebello, Mérida, Yucatán',
    ciudad: 'Mérida, Yuc.',
    verificado: true,
    activo: true,
    createdAtMs: hoursAgo(36),
  },
];

// ============================================================================
// 2. ARTÍCULOS DEL BLOG: MÓDULOS DE "DEPRESIÓN" (6) Y "ANSIEDAD" (6)
// ============================================================================
const TOPIC_ARTICLES = [
  // -------------------- MÓDULO: DEPRESIÓN --------------------
  {
    id: 'seed_art_depresion_1',
    temaId: 'depresion',
    temaTitulo: 'Depresión',
    psicoIndex: 0, // Dra. Valeria Méndez Ríos
    titulo: 'Cuando no es flojera, sino agotamiento emocional: entender la anhedonia',
    resumen:
      'Comprender por qué las actividades que antes disfrutabas hoy se sienten pesadas o lejanas es el primer paso para dejar de culparte.',
    imagenUrl:
      'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?auto=format&fit=crop&w=1000&q=80',
    contenido: `Muchas personas que atraviesan un episodio depresivo se reprochan todos los días con frases como "debería echarle más ganas" o "no tengo motivos para estar así". Sin embargo, en psicología clínica sabemos que uno de los síntomas nucleares de la depresión es la anhedonia: la disminución temporal de la capacidad neuroquímica para experimentar placer o interés.

Cuando el cerebro lleva mucho tiempo sosteniendo estrés crónico, pérdidas no resueltas o sobrecarga emocional, entra en una especie de modo de ahorro de energía. Tareas cotidianas que antes eran automáticas —como ducharse, responder un mensaje o preparar comida— pasan a requerir un esfuerzo enorme.

Nombrar lo que ocurre con precisión cambia nuestra relación con el malestar. No estás fallando como persona ni has perdido tu valor; estás atravesando un estado clínico tratable que necesita compasión, estructura suave y acompañamiento adecuado.`,
    recomendaciones: `1. Sustituye la exigencia de "sentir ganas" antes de actuar por micro-acciones de 2 a 5 minutos sin evaluar el resultado.
2. Reduce temporalmente tu lista diaria a lo verdaderamente esencial: hidratarte, comer algo sencillo y ver luz natural unos minutos.
3. Evita aislarte por completo: envía un mensaje breve a alguien de confianza diciendo "hoy tengo poca batería, pero quería saludarte".
4. Si esta sensación persiste más de dos semanas, considera agendar una valoración psicológica profesional.`,
    reactions: { teEscucho: 18, teAbrazo: 29, noEstasSolo: 24, fuerza: 15 },
    timestamp: hoursAgo(4),
  },
  {
    id: 'seed_art_depresion_2',
    temaId: 'depresion',
    temaTitulo: 'Depresión',
    psicoIndex: 3, // Dr. Diego Navarro Cruz
    titulo: 'Pequeños pasos en días grises: cómo funciona la activación conductual',
    resumen:
      'La motivación rara vez llega esperando en silencio; suele encenderse poco a poco después de dar el primer movimiento amable.',
    imagenUrl:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    contenido: `Una de las trampas más frecuentes de la depresión es esperar a "sentirnos bien" para retomar nuestra vida. El problema es que la inactividad prolongada reduce aún más los estímulos gratificantes que recibe nuestro cerebro, cerrando un círculo difícil de romper desde el pensamiento puro.

La Activación Conductual es una de las terapias con mayor respaldo científico para la depresión. Su principio central es sencillo pero transformador: el movimiento suave precede a la emoción. No se trata de forzarte a correr un maratón ni de fingir euforia, sino de reintroducir pequeñas acciones con sentido.

Abrir las cortinas al despertar, regar una planta, caminar diez minutos escuchando un podcast tranquilo o tender la cama son señales concretas que le comunican a tu sistema nervioso que sigues cuidando de ti.`,
    recomendaciones: `1. Divide cualquier tarea abrumadora en su versión más pequeña posible (por ejemplo, lavar solo dos platos en lugar de toda la cocina).
2. Registra al final del día una sola acción que sí lograste completar, sin minimizarla.
3. Procura exponerte a la luz solar de la mañana entre 5 y 10 minutos para regular tu ritmo circadiano.
4. Respeta tu ritmo: la constancia amable vale mucho más que la intensidad de un solo día.`,
    reactions: { teEscucho: 14, teAbrazo: 21, noEstasSolo: 19, fuerza: 22 },
    timestamp: hoursAgo(9),
  },
  {
    id: 'seed_art_depresion_3',
    temaId: 'depresion',
    temaTitulo: 'Depresión',
    psicoIndex: 2, // Lic. Camila Herrera Solís
    titulo: 'Cómo acompañar a alguien con depresión sin invalidar lo que siente',
    resumen:
      'Guía práctica para familiares, parejas y amigos que desean apoyar desde la presencia empática y sin frases hechas.',
    imagenUrl:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80',
    contenido: `Cuando queremos mucho a alguien que atraviesa depresión, la impotencia suele llevarnos a dar consejos rápidos como "piensa en todo lo bueno que tienes" o "sal a distraerte y verás que se te pasa". Aunque nacen del cariño, estas frases suelen aumentar la culpa de quien sufre porque siente que nadie comprende la profundidad de su cansancio.

Acompañar de verdad implica cambiar el rol de "solucionador" por el de "refugio seguro". La validación emocional consiste en transmitir con calma: "Veo lo difícil que está siendo este momento para ti y no tienes que fingir conmigo".

Muchas veces la ayuda más valiosa no es un discurso motivacional, sino gestos concretos y silenciosos: llevar comida preparada, acompañarle a una consulta o simplemente sentarse a su lado sin exigir conversación.`,
    recomendaciones: `1. Pregunta "¿Hoy necesitas que te escuche o prefieres que te ayude con algo práctico?" antes de dar consejos.
2. Ofrece ayuda específica en lugar de abierta: "Voy al súper, ¿te llevo fruta o pan?" funciona mejor que "avísame si necesitas algo".
3. Cuida también tus propios límites emocionales: acompañar a alguien requiere que tú también cuentes con espacios de recarga.
4. Anima con suavidad a buscar apoyo clínico, ofreciendo ayudar a buscar opciones si la persona no tiene energía para hacerlo.`,
    reactions: { teEscucho: 25, teAbrazo: 34, noEstasSolo: 28, fuerza: 17 },
    timestamp: hoursAgo(15),
  },
  {
    id: 'seed_art_depresion_4',
    temaId: 'depresion',
    temaTitulo: 'Depresión',
    psicoIndex: 5, // Lic. Mateo Villalobos Peña
    titulo: 'Depresión silenciosa: cuando cumples con todo por fuera pero te sientes vacío',
    resumen:
      'No toda depresión se ve como permanecer en cama; muchas personas siguen trabajando y sonriendo mientras cargan un profundo desgaste interno.',
    imagenUrl:
      'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1000&q=80',
    contenido: `Existe el mito extendido de que una persona con depresión siempre luce incapacitada para cumplir con sus responsabilidades. Sin embargo, en consulta recibimos cada vez más personas que asisten al trabajo, entregan proyectos y hacen bromas en reuniones, pero al cerrar la puerta de su habitación sienten un vacío abrumador.

Este fenómeno suele sostenerse sobre el perfeccionismo y el miedo a ser "una carga" para los demás. Quien lo vive gasta el cien por ciento de su reserva energética en mantener su fachada funcional y deja cero energía para su propio bienestar.

Reconocer que el hecho de seguir funcionando no significa que estés bien es un acto profundo de honestidad contigo. Mereces apoyo antes de llegar al colapso, no solo cuando ya no puedas sostenerte.`,
    recomendaciones: `1. Permítete bajar la guardia con al menos una persona segura y expresar cómo te sientes realmente sin minimizarlo.
2. Observa señales sutiles como irritabilidad constante, dificultad para concentrarte, sueño no reparador o pérdida de ilusión por el futuro.
3. Agenda espacios en blanco en tu semana donde no tengas que "rendir" ni demostrar productividad.
4. Recuerda que pedir ayuda a tiempo hace que la recuperación sea mucho más amable y sostenible.`,
    reactions: { teEscucho: 31, teAbrazo: 27, noEstasSolo: 33, fuerza: 19 },
    timestamp: hoursAgo(22),
  },
  {
    id: 'seed_art_depresion_5',
    temaId: 'depresion',
    temaTitulo: 'Depresión',
    psicoIndex: 0, // Dra. Valeria Méndez Ríos
    titulo: 'Reconstruir la rutina cuando levantarse de la cama parece una montaña',
    resumen:
      'Estrategias clínicas de diseño de mañanas compasivas para reducir la inercia matutina en etapas de estado de ánimo bajo.',
    imagenUrl:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    contenido: `Las primeras horas de la mañana suelen ser el momento más complejo para quien vive depresión. Al despertar, la mente suele inundarse de pensamientos anticipatorios sobre todo lo que hay que hacer, generando una parálisis física muy real.

En terapia trabajamos lo que llamamos "rutinas de piso mínimo": un protocolo de tres pasos ultrabreves diseñado específicamente para días de baja energía, de modo que no tengas que tomar decisiones complejas recién despierto.

Cuando dejamos preparado un vaso de agua junto a la cama, ropa cómoda a la mano y cambiamos el uso inmediato del teléfono por abrir la ventana, disminuimos la fricción cognitiva y le damos al cuerpo una transición gradual hacia el día.`,
    recomendaciones: `1. Deja la noche anterior un vaso con agua en tu buró y bébelo sentado al borde de la cama antes de mirar notificaciones.
2. Crea dos versiones de tu rutina: una para días con energía media y otra "mínima compasiva" para días difíciles (lavar cara, cambiar pijama, desayunar algo simple).
3. Evita compararte con tu versión de otras etapas; evalúa tu día según los recursos reales que tienes hoy.
4. Celebra el hecho de haberte levantado: en días de depresión, eso ya constituye un logro genuino.`,
    reactions: { teEscucho: 16, teAbrazo: 24, noEstasSolo: 20, fuerza: 23 },
    timestamp: hoursAgo(29),
  },
  {
    id: 'seed_art_depresion_6',
    temaId: 'depresion',
    temaTitulo: 'Depresión',
    psicoIndex: 4, // Mtra. Sofía Castellanos Mora
    titulo: 'Autocompasión frente a la culpa: dejar de castigarte por necesitar pausa',
    resumen:
      'Hablarte con la misma calidez con la que tratarías a un buen amigo reduce la inflamación emocional y favorece la recuperación.',
    imagenUrl:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=80',
    contenido: `La voz autocrítica suele hacernos creer que si nos tratamos con dureza nos volveremos más disciplinados. No obstante, la investigación psicológica demuestra exactamente lo contrario: la culpa y el autorreproche activan el sistema de amenaza del cerebro, incrementando el cortisol y profundizando el bloqueo depresivo.

La autocompasión no tiene nada que ver con la autocomplacencia ni con resignarse; consiste en reconocer el propio sufrimiento con humanidad compartida y preguntarnos con honestidad: "¿Qué necesito en este momento para cuidarme?".

Aprender a cambiar el tono interno lleva práctica, pero cada vez que detectas un pensamiento hostil hacia ti y lo reformulas con respeto, estás construyendo una base interna mucho más firme y saludable.`,
    recomendaciones: `1. Haz la prueba del mejor amigo: pregúntate "¿Le diría estas mismas palabras a alguien que quiero si estuviera pasando por esto?".
2. Practica el gesto físico de colocar una mano sobre tu pecho y hacer tres exhalaciones lentas cuando sientas oleadas de culpa.
3. Cambia el "debería poder con todo" por "estoy haciendo lo mejor que puedo con la energía disponible hoy".
4. Apóyate en espacios comunitarios seguros donde recordar que el dolor emocional forma parte de la experiencia humana.`,
    reactions: { teEscucho: 22, teAbrazo: 30, noEstasSolo: 26, fuerza: 18 },
    timestamp: hoursAgo(38),
  },

  // -------------------- MÓDULO: ANSIEDAD --------------------
  {
    id: 'seed_art_ansiedad_1',
    temaId: 'ansiedad',
    temaTitulo: 'Ansiedad',
    psicoIndex: 1, // Mtro. Alejandro Torres Vega
    titulo: 'Qué ocurre en tu cuerpo durante un pico de ansiedad y cómo volver a tierra',
    resumen:
      'Entender por qué late rápido el corazón o falta el aire desactiva el miedo a las sensaciones físicas y devuelve sensación de control.',
    imagenUrl:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80',
    contenido: `Cuando aparece un episodio intenso de ansiedad, las sensaciones físicas —taquicardia, opresión en el pecho, hormigueo en manos o sensación de mareo— suelen asustarnos tanto que interpretamos que algo grave nos está pasando. Esa interpretación catastrófica envía una nueva señal de peligro a la amígdala cerebral, intensificando aún más los síntomas.

En realidad, esa respuesta fisiológica es un mecanismo evolutivo de protección llamado respuesta de lucha o huida. Tu corazón late más rápido para llevar oxígeno a los músculos y tu respiración cambia para prepararte ante un peligro; es incómodo e intenso, pero no es peligroso y siempre tiene un punto máximo tras el cual desciende.

Cuando comprendemos que nuestro cuerpo no nos está atacando, sino intentando protegernos con una alarma demasiado sensible, podemos acompañarlo a regularse desde abajo hacia arriba mediante la respiración y el anclaje sensorial.`,
    recomendaciones: `1. Practica el suspiro fisiológico: realiza dos inhalaciones seguidas por la nariz (una larga y una corta extra) y exhala muy lento por la boca.
2. Recuérdate mentalmente: "Esto es ansiedad; es incómoda, pero no es peligrosa y va a bajar en unos minutos".
3. Refresca tus muñecas o rostro con agua fría para estimular el reflejo vagal y desacelerar el pulso cardíaco.
4. Apoya firmemente las plantas de tus pies en el suelo y siente el peso de tu cuerpo sobre la silla.`,
    reactions: { teEscucho: 27, teAbrazo: 25, noEstasSolo: 31, fuerza: 29 },
    timestamp: hoursAgo(3),
  },
  {
    id: 'seed_art_ansiedad_2',
    temaId: 'ansiedad',
    temaTitulo: 'Ansiedad',
    psicoIndex: 4, // Mtra. Sofía Castellanos Mora
    titulo: 'Cómo frenar la rumiación nocturna cuando tu mente no deja de anticipar',
    resumen:
      'Herramientas prácticas de descarga cognitiva para cerrar el día cuando los pensamientos repetitivos aparecen al apagar la luz.',
    imagenUrl:
      'https://images.unsplash.com/photo-1511295742362-92c96b1cf484?auto=format&fit=crop&w=1000&q=80',
    contenido: `Durante el día solemos estar rodeados de tareas, pantallas y conversaciones que mantienen ocupada nuestra atención. Pero cuando llega la noche y todo queda en silencio, el cerebro encuentra por fin espacio para sacar a la superficie todas las preocupaciones pendientes, creando cadenas interminables de "¿y si pasa esto?".

Intentar obligarte a "poner la mente en blanco" suele producir el efecto rebote: cuanto más luchas contra un pensamiento, más presente se vuelve. En cambio, la terapia de aceptación propone sacar las preocupaciones de la memoria de trabajo y trasladarlas al papel antes de acostarte.

A las diez u once de la noche nuestra corteza prefrontal está fatigada, por lo que cualquier problema parece diez veces más grande y sin salida de lo que realmente se verá a la luz de la mañana siguiente.`,
    recomendaciones: `1. Realiza un "vaciado mental" en libreta 30 minutos antes de dormir: anota pendientes de mañana para que tu mente sepa que no tiene que retenerlos toda la noche.
2. Si llevas más de 20 minutos dando vueltas con angustia, levántate un momento con luz tenue, lee algo tranquilo y vuelve a la cama cuando sientas sueño.
3. Pospón deliberadamente la resolución de problemas diciendo: "A esta hora mi mente está cansada; lo atenderé mañana a las 10:00 a.m.".
4. Reduce el consumo de cafeína después de las 2:00 p.m. y evita noticias alarmantes en la última hora del día.`,
    reactions: { teEscucho: 23, teAbrazo: 19, noEstasSolo: 28, fuerza: 21 },
    timestamp: hoursAgo(8),
  },
  {
    id: 'seed_art_ansiedad_3',
    temaId: 'ansiedad',
    temaTitulo: 'Ansiedad',
    psicoIndex: 1, // Mtro. Alejandro Torres Vega
    titulo: 'Técnica 5-4-3-2-1: primeros auxilios sensoriales ante crisis de pánico',
    resumen:
      'Un ejercicio guiado paso a paso para sacar tu atención del futuro catastrófico y anclarla de inmediato en tu entorno real.',
    imagenUrl:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    contenido: `La ansiedad vive casi siempre en el tiempo futuro: en escenarios imaginados que aún no ocurren. Cuando la mente entra en espiral o aparece una crisis de angustia, razonar lógicamente resulta muy difícil porque las áreas emocionales del cerebro han tomado el volante temporalmente.

Las técnicas de grounding o aterrizaje sensorial funcionan porque redirigen recursos cerebrales hacia la percepción inmediata de los cinco sentidos. No puedes observar con detalle los colores de un objeto y al mismo tiempo sostener al cien por ciento una fantasía catastrófica.

Practicar este protocolo en momentos tranquilos del día entrena a tu cerebro para que, cuando llegue un pico de ansiedad, el camino de regreso a la calma ya le resulte conocido y accesible.`,
    recomendaciones: `1. Nombra 5 cosas que puedas VER a tu alrededor con sus colores y formas (una lámpara, la textura de una hoja, tus zapatos).
2. Identifica 4 cosas que puedas TOCAR físicamente y siente su temperatura (la tela de tu ropa, la mesa, tus manos).
3. Presta atención a 3 sonidos distintos que puedas ESCUCHAR en el ambiente cercano o lejano.
4. Reconoce 2 aromas que puedas OLER y 1 sabor o sensación agradable en tu boca mientras exhalas despacio.`,
    reactions: { teEscucho: 30, teAbrazo: 26, noEstasSolo: 35, fuerza: 28 },
    timestamp: hoursAgo(14),
  },
  {
    id: 'seed_art_ansiedad_4',
    temaId: 'ansiedad',
    temaTitulo: 'Ansiedad',
    psicoIndex: 3, // Dr. Diego Navarro Cruz
    titulo: 'Ansiedad de alto rendimiento: vivir acelerado bajo el perfeccionismo',
    resumen:
      'Cuando ser hiperproductivo, puntual y complaciente esconde en realidad un miedo constante a equivocarse o decepcionar.',
    imagenUrl:
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1000&q=80',
    contenido: `Desde afuera suele aplaudirse a quien siempre entrega antes de tiempo, anticipa cualquier imprevisto y nunca dice que no. Pero para muchas personas, ese motor incesante no proviene de una motivación serena, sino de una ansiedad constante que susurra que si se detienen todo se desmoronará.

Vivir con el sistema simpático encendido todo el día cobra factura en forma de bruxismo, contracturas en cuello y espalda, malestar digestivo e incapacidad para disfrutar los fines de semana sin sentir culpa por "no estar haciendo algo útil".

Tu valía personal no es proporcional a tu nivel de agotamiento. Aprender a tolerar que algo quede "suficientemente bien" en lugar de perfecto libera una enorme cantidad de energía vital.`,
    recomendaciones: `1. Identifica en qué parte del cuerpo acumulas tensión durante el día (mandíbula, hombros, estómago) y suéltala conscientemente tres veces al día.
2. Practica el descanso sin mérito: no tienes que terminar una lista infinita para ganarte el derecho a descansar media hora.
3. Empieza a poner límites pequeños diciendo "déjame revisar mi agenda y te confirmo" antes de aceptar compromisos en automático.
4. Distingue entre excelencia saludable y perfeccionismo ansioso motivado por miedo al rechazo.`,
    reactions: { teEscucho: 19, teAbrazo: 22, noEstasSolo: 27, fuerza: 24 },
    timestamp: hoursAgo(21),
  },
  {
    id: 'seed_art_ansiedad_5',
    temaId: 'ansiedad',
    temaTitulo: 'Ansiedad',
    psicoIndex: 2, // Lic. Camila Herrera Solís
    titulo: 'Soltar la ilusión de control: la diferencia entre preocuparte y ocuparte',
    resumen:
      'Darle mil vueltas a un problema nos da la falsa sensación de estar haciendo algo, pero solo agota nuestra reserva emocional.',
    imagenUrl:
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1000&q=80',
    contenido: `Nuestro cerebro intolerante a la incertidumbre prefiere mil veces inventar un escenario negativo seguro que quedarse con la duda de "no sé qué va a pasar". Por eso la preocupación se siente casi necesaria: creemos inconscientemente que si anticipamos todos los riesgos estaremos mejor preparados para el golpe.

Sin embargo, preocuparse de forma circular solo nos hace sufrir por adelantado situaciones que en más del ochenta por ciento de las ocasiones jamás suceden como las imaginamos, o que cuando ocurren contamos con recursos reales para afrontarlas.

Trazar una línea clara entre tu círculo de control (tus acciones, tus palabras, tus límites hoy) y lo que está fuera de tu alcance (las reacciones ajenas, el futuro lejano) devuelve ligereza mental de inmediato.`,
    recomendaciones: `1. Dibuja dos columnas en una hoja: "Lo que depende de mí hoy" y "Lo que no está en mis manos ahora mismo".
2. Si un problema tiene una acción concreta disponible hoy, elige un horario para realizarla (ocuparte); si no depende de ti, practica soltar el repaso mental.
3. Reduce la búsqueda compulsiva de certezas absolutas; repite "puedo aprender a sostener la incertidumbre paso a paso".
4. Cultiva actividades manuales o físicas (cocinar, caminar, dibujar) que saquen la energía del exceso de análisis.`,
    reactions: { teEscucho: 21, teAbrazo: 28, noEstasSolo: 23, fuerza: 26 },
    timestamp: hoursAgo(27),
  },
  {
    id: 'seed_art_ansiedad_6',
    temaId: 'ansiedad',
    temaTitulo: 'Ansiedad',
    psicoIndex: 5, // Lic. Mateo Villalobos Peña
    titulo: 'Ansiedad social y miedo al juicio: recuperar la calma al convivir',
    resumen:
      'Por qué sentimos que todos notan nuestros errores al hablar y cómo exponernos gradualmente sin castigarnos después.',
    imagenUrl:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80',
    contenido: `Quien experimenta ansiedad social suele vivir las interacciones cotidianas —participar en clase, asistir a una reunión o iniciar una conversación— como si estuviera bajo un reflector gigante donde cualquier titubeo será juzgado con dureza. Además, al terminar el encuentro, suele aparecer una "autopsia social" repasando cada frase dicha.

En psicología conocemos como "efecto foco" al sesgo cognitivo que nos hace sobreestimar cuánto notan los demás nuestros nervios. La realidad es que la mayoría de las personas están mucho más concentradas en sus propios pensamientos que en evaluar si te sonrojaste o hiciste una pausa.

Superar la ansiedad social no consiste en volverse la persona más extrovertida del lugar, sino en permitirte estar presente con autenticidad, incluso si al principio te acompaña algo de nerviosismo.`,
    recomendaciones: `1. Cambia el foco de atención hacia afuera: en lugar de monitorear cómo te ves, concéntrate genuinamente en escuchar lo que la otra persona cuenta.
2. Evita evitar por completo: elige pequeños retos graduales (saludar, hacer un comentario breve) en vez de aislarte del todo.
3. Detén el repaso autocrítico posterior a una reunión recordándote que ninguna conversación humana necesita un guion perfecto.
4. Valida tu temperamento: puedes ser una persona tranquila o reservada y aun así construir vínculos profundos y seguros.`,
    reactions: { teEscucho: 24, teAbrazo: 23, noEstasSolo: 32, fuerza: 20 },
    timestamp: hoursAgo(34),
  },
];

// ============================================================================
// 3. PUBLICACIONES DE PSICÓLOGOS (2 POR ESPECIALISTA -> APARECEN EN SU PERFIL)
// ============================================================================
const PSYCHOLOGIST_POSTS = [
  {
    id: 'seed_psicopost_valeria_1',
    psicoIndex: 0,
    content:
      'Recordatorio clínico para este día: sanar no es una línea recta. Habrá semanas llenas de claridad y días donde volver a lo básico sea suficiente. No midas tu progreso por un día pesado, mídelo por la amabilidad con la que eliges acompañarte cuando cuesta avanzar.',
    imageUrl:
      'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=900&q=80',
    hashtags: ['#SaludMental', '#ProcesoTerapéutico', '#Depresión', '#Autocompasión'],
    reactions: { teEscucho: 19, teAbrazo: 32, noEstasSolo: 27, fuerza: 21 },
    commentsCount: 2,
    timestamp: hoursAgo(5),
  },
  {
    id: 'seed_psicopost_valeria_2',
    psicoIndex: 0,
    content:
      'Cuando alguien te confía su tristeza, no siempre busca que le arregles la vida en cinco minutos; casi siempre busca comprobar que no está solo mientras cruza la tormenta. Escuchar sin juzgar también es medicina emocional.',
    imageUrl:
      'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?auto=format&fit=crop&w=900&q=80',
    hashtags: ['#EscuchaEmpática', '#Acompañamiento', '#EntreNosotros'],
    reactions: { teEscucho: 22, teAbrazo: 28, noEstasSolo: 24, fuerza: 16 },
    commentsCount: 1,
    timestamp: hoursAgo(40),
  },
  {
    id: 'seed_psicopost_alejandro_1',
    psicoIndex: 1,
    content:
      'Pausa de 60 segundos si estás leyendo esto con los hombros tensos: separa ligeramente los dientes, deja caer los hombros lejos de las orejas, inhala profundo en 4 tiempos y exhala suave en 6 tiempos. Tu cuerpo merece salir del modo alerta.',
    imageUrl:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80',
    hashtags: ['#Ansiedad', '#RespiraciónConsciente', '#CalmaMental', '#PausaActiva'],
    reactions: { teEscucho: 26, teAbrazo: 21, noEstasSolo: 30, fuerza: 25 },
    commentsCount: 2,
    timestamp: hoursAgo(7),
  },
  {
    id: 'seed_psicopost_alejandro_2',
    psicoIndex: 1,
    content:
      'No todo pensamiento urgente es un hecho real. La ansiedad es experta en disfrazar posibilidades remotas como certezas inminentes. Cuestionar con suavidad lo que piensas te devuelve libertad.',
    imageUrl:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80',
    hashtags: ['#ManejoDeAnsiedad', '#PsicologíaClínica', '#Bienestar'],
    reactions: { teEscucho: 17, teAbrazo: 19, noEstasSolo: 22, fuerza: 20 },
    commentsCount: 1,
    timestamp: hoursAgo(44),
  },
  {
    id: 'seed_psicopost_camila_1',
    psicoIndex: 2,
    content:
      'Decir "hasta aquí puedo hoy" no te vuelve egoísta ni débil; te permite conservar el corazón entero para seguir compartiendo desde la autenticidad y no desde el agotamiento. Poner límites también es una forma profunda de amor propio.',
    imageUrl:
      'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=900&q=80',
    hashtags: ['#AmorPropio', '#LímitesSanos', '#PsicoterapiaHumanista'],
    reactions: { teEscucho: 24, teAbrazo: 35, noEstasSolo: 26, fuerza: 23 },
    commentsCount: 2,
    timestamp: hoursAgo(11),
  },
  {
    id: 'seed_psicopost_camila_2',
    psicoIndex: 2,
    content:
      'A veces el mayor acto de valentía emocional consiste en permitirnos llorar lo que guardamos por meses y aceptar el abrazo de quienes nos quieren bien.',
    imageUrl:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    hashtags: ['#ValidaciónEmocional', '#VínculosSanos', '#EntreNosotros'],
    reactions: { teEscucho: 18, teAbrazo: 29, noEstasSolo: 21, fuerza: 14 },
    commentsCount: 1,
    timestamp: hoursAgo(48),
  },
  {
    id: 'seed_psicopost_diego_1',
    psicoIndex: 3,
    content:
      'Dormir bien, tomar agua, caminar diez minutos bajo la luz del sol y hablar con alguien de confianza parecen detalles pequeños, pero para tu cerebro son los pilares biológicos sobre los que se sostiene la regulación emocional.',
    imageUrl:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
    hashtags: ['#Neuropsicología', '#HábitosDeCuidado', '#SaludEmocional'],
    reactions: { teEscucho: 15, teAbrazo: 20, noEstasSolo: 19, fuerza: 28 },
    commentsCount: 1,
    timestamp: hoursAgo(17),
  },
  {
    id: 'seed_psicopost_diego_2',
    psicoIndex: 3,
    content:
      'Descansar cuando tu mente está saturada no es perder el tiempo; es darle a tu sistema nervioso el espacio indispensable para reparar y recuperar claridad.',
    imageUrl:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    hashtags: ['#DescansoConsciente', '#PrevenciónBurnout', '#BienestarMental'],
    reactions: { teEscucho: 16, teAbrazo: 21, noEstasSolo: 18, fuerza: 19 },
    commentsCount: 1,
    timestamp: hoursAgo(52),
  },
  {
    id: 'seed_psicopost_sofia_1',
    psicoIndex: 4,
    content:
      'No necesitas tener resuelto todo tu futuro esta semana. Concéntrate únicamente en el siguiente paso honesto y amable que sí está frente a ti hoy.',
    imageUrl:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80',
    hashtags: ['#UnDíaALaVez', '#FlexibilidadPsicológica', '#Ansiedad'],
    reactions: { teEscucho: 21, teAbrazo: 27, noEstasSolo: 29, fuerza: 22 },
    commentsCount: 1,
    timestamp: hoursAgo(23),
  },
  {
    id: 'seed_psicopost_sofia_2',
    psicoIndex: 4,
    content:
      'Observa cómo te hablas cuando cometes un error. Cambiar el juicio implacable por curiosidad comprensiva transforma por completo tu paz interior.',
    imageUrl:
      'https://images.unsplash.com/photo-1511295742362-92c96b1cf484?auto=format&fit=crop&w=900&q=80',
    hashtags: ['#Autocompasión', '#DiálogoInterno', '#CuidadoEmocional'],
    reactions: { teEscucho: 14, teAbrazo: 23, noEstasSolo: 20, fuerza: 17 },
    commentsCount: 1,
    timestamp: hoursAgo(56),
  },
  {
    id: 'seed_psicopost_mateo_1',
    psicoIndex: 5,
    content:
      'Está bien si tu camino no se parece al de quienes te rodean. Cada persona tiene tiempos distintos para sanar, aprender, cambiar de rumbo y volver a empezar.',
    imageUrl:
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=80',
    hashtags: ['#TuPropioRitmo', '#SaludMentalJoven', '#EntreNosotros'],
    reactions: { teEscucho: 23, teAbrazo: 26, noEstasSolo: 31, fuerza: 24 },
    commentsCount: 1,
    timestamp: hoursAgo(31),
  },
  {
    id: 'seed_psicopost_mateo_2',
    psicoIndex: 5,
    content:
      'Pedir ayuda profesional nunca es señal de fracaso; es una decisión valiente de alguien que elige no seguir cargando todo en silencio.',
    imageUrl:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    hashtags: ['#IrATerapia', '#PedirAyudaEsValiente', '#ComunidadSegura'],
    reactions: { teEscucho: 20, teAbrazo: 25, noEstasSolo: 28, fuerza: 26 },
    commentsCount: 1,
    timestamp: hoursAgo(60),
  },
];

// ============================================================================
// 4. 7 NUEVAS PUBLICACIONES DE LA COMUNIDAD CON IMÁGENES + USUARIOS REALISTAS
// ============================================================================
const COMMUNITY_USERS = [
  {
    id: 'seed_user_lucia_m',
    username: 'Lucia_Camino',
    email: 'lucia.camino@comunidad.mx',
    avatarUrl:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    coverPhotoUrl:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    bio: 'Aprendiendo a agradecer los pasos pequeños y a respirar con más calma cada mañana.',
    followersCount: 14,
    followingCount: 9,
  },
  {
    id: 'seed_user_carlos_luz',
    username: 'Carlos_PasoAPaso',
    email: 'carlos.paso@comunidad.mx',
    avatarUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    coverPhotoUrl:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    bio: 'Caminar al aire libre y escribir lo que siento me han ayudado a salir adelante.',
    followersCount: 19,
    followingCount: 12,
  },
  {
    id: 'seed_user_elena_respira',
    username: 'Elena_Serenidad',
    email: 'elena.serenidad@comunidad.mx',
    avatarUrl:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    coverPhotoUrl:
      'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=80',
    bio: 'Pintar acuarelas, tomar té caliente y recordar que todo proceso toma su tiempo.',
    followersCount: 22,
    followingCount: 15,
  },
  {
    id: 'seed_user_dani_calma',
    username: 'Dani_Horizonte',
    email: 'dani.horizonte@comunidad.mx',
    avatarUrl:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    coverPhotoUrl:
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1000&q=80',
    bio: 'Superando la ansiedad un día a la vez. Aquí nadie camina solo.',
    followersCount: 11,
    followingCount: 8,
  },
  {
    id: 'seed_user_mariana_paz',
    username: 'Mariana_Refugio',
    email: 'mariana.refugio@comunidad.mx',
    avatarUrl:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    coverPhotoUrl:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    bio: 'Amante de los libros, las plantas y las conversaciones honestas.',
    followersCount: 27,
    followingCount: 18,
  },
  {
    id: 'seed_user_fer_caminante',
    username: 'Fer_NuevoDia',
    email: 'fer.nuevodia@comunidad.mx',
    avatarUrl:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    coverPhotoUrl:
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1000&q=80',
    bio: 'Reconstruyendo mis hábitos después de meses difíciles. Gracias por este espacio.',
    followersCount: 16,
    followingCount: 14,
  },
  {
    id: 'seed_user_santi_renacer',
    username: 'Santi_Contigo',
    email: 'santi.contigo@comunidad.mx',
    avatarUrl:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
    coverPhotoUrl:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80',
    bio: 'Compartiendo lo que me ha servido en terapia para quien necesite leerlo hoy.',
    followersCount: 20,
    followingCount: 11,
  },
];

const COMMUNITY_POSTS_WITH_IMAGES = [
  {
    id: 'seed_comm_post_1',
    userIndex: 0, // Lucia_Camino
    content:
      'Después de varias semanas en las que me costaba muchísimo levantarme, hoy me preparé un café tranquilo, abrí la ventana y escribí tres cosas que agradezco en mi libreta. Quizá parezca pequeño, pero hoy para mí significa muchísimo.',
    imageUrls: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80',
    ],
    hashtags: ['#PequeñosLogros', '#UnDíaALaVez', '#Gratitud', '#EntreNosotros'],
    reactions: { teEscucho: 15, teAbrazo: 28, noEstasSolo: 22, fuerza: 19 },
    timestamp: minsAgo(25),
    comments: [
      {
        id: 'seed_comm_1_c1',
        userIndex: 2,
        text: 'De pequeño no tiene nada, Lucía. Esas mañanas tranquilas son enormes victorias. Te mando un abrazo grande.',
      },
      {
        id: 'seed_comm_1_c2',
        userIndex: 4,
        text: 'Qué bonita foto y qué alegría leerte así hoy. Paso a paso todo va tomando luz.',
      },
    ],
  },
  {
    id: 'seed_comm_post_2',
    userIndex: 1, // Carlos_PasoAPaso
    content:
      'Hoy sentía que la ansiedad me iba a ganar por tantos pendientes acumulados, así que dejé el celular en casa 20 minutos y salí a caminar entre los árboles. Ver el cielo y respirar aire fresco me ayudó a bajar las revoluciones.',
    imageUrls: [
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
    ],
    hashtags: ['#PausaConsciente', '#Ansiedad', '#CaminarSana', '#Respirar'],
    reactions: { teEscucho: 12, teAbrazo: 18, noEstasSolo: 25, fuerza: 24 },
    timestamp: hoursAgo(2),
    comments: [
      {
        id: 'seed_comm_2_c1',
        userIndex: 3,
        text: 'Salir a caminar sin pantallas cambia por completo el día. Qué buen recordatorio para hacer una pausa.',
      },
    ],
  },
  {
    id: 'seed_comm_post_3',
    userIndex: 2, // Elena_Serenidad
    content:
      'Mi psicóloga me recomendó buscar una actividad manual donde no importara que saliera perfecta. Empecé a pintar con acuarelas por las tardes y hacía mucho tiempo que mi mente no descansaba así en silencio.',
    imageUrls: [
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80',
    ],
    hashtags: ['#ArteTerapia', '#CalmaMental', '#Autocuidado', '#SinPerfeccionismo'],
    reactions: { teEscucho: 17, teAbrazo: 26, noEstasSolo: 19, fuerza: 21 },
    timestamp: hoursAgo(6),
    comments: [
      {
        id: 'seed_comm_3_c1',
        userIndex: 0,
        text: 'Qué colores tan lindos. Hacer algo solo por disfrutarlo sin presionarnos es super liberador.',
      },
    ],
  },
  {
    id: 'seed_comm_post_4',
    userIndex: 3, // Dani_Horizonte
    content:
      'Para quien hoy esté teniendo una tarde pesada: recuerda que ningún nubarrón dura para siempre. Hoy me detuve a mirar este atardecer camino a casa y quise compartirlo con ustedes para mandarles ánimo.',
    imageUrls: [
      'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=1000&q=80',
    ],
    hashtags: ['#NoEstásSolo', '#Esperanza', '#Atardecer', '#EntreNosotros'],
    reactions: { teEscucho: 20, teAbrazo: 33, noEstasSolo: 36, fuerza: 27 },
    timestamp: hoursAgo(10),
    comments: [
      {
        id: 'seed_comm_4_c1',
        userIndex: 5,
        text: 'Justo necesitaba leer esto hoy después del trabajo. Muchas gracias por compartirlo.',
      },
      {
        id: 'seed_comm_4_c2',
        userIndex: 6,
        text: 'Increíble vista, gracias por el mensaje de ánimo.',
      },
    ],
  },
  {
    id: 'seed_comm_post_5',
    userIndex: 4, // Mariana_Refugio
    content:
      'Antes me sentía culpable por quedarme en casa descansando un fin de semana. Hoy cambié el ruido por lectura tranquila, té caliente y escuchar lo que mi cuerpo necesitaba. Descansar también es avanzar.',
    imageUrls: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80',
    ],
    hashtags: ['#DescansoSinCulpa', '#AmorPropio', '#BienestarEmocional'],
    reactions: { teEscucho: 14, teAbrazo: 24, noEstasSolo: 21, fuerza: 18 },
    timestamp: hoursAgo(13),
    comments: [
      {
        id: 'seed_comm_5_c1',
        userIndex: 2,
        text: 'Totalmente de acuerdo, recargar energía sin sentir culpa es de los mejores aprendizajes.',
      },
    ],
  },
  {
    id: 'seed_comm_post_6',
    userIndex: 5, // Fer_NuevoDia
    content:
      'Cumplí mi primer mes constante en terapia y cuidando mis plantas cada mañana. Al principio dudaba mucho en pedir ayuda, pero hablar en un lugar seguro me ha quitado un peso enorme de encima.',
    imageUrls: [
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1000&q=80',
    ],
    hashtags: ['#IrATerapia', '#NuevosComienzos', '#SaludMental', '#Fuerza'],
    reactions: { teEscucho: 18, teAbrazo: 29, noEstasSolo: 27, fuerza: 34 },
    timestamp: hoursAgo(19),
    comments: [
      {
        id: 'seed_comm_6_c1',
        userIndex: 1,
        text: 'Muchas felicidades por ese primer mes, dar el primer paso requiere muchísimo valor.',
      },
    ],
  },
  {
    id: 'seed_comm_post_7',
    userIndex: 6, // Santi_Contigo
    content:
      'En los días donde no encuentro palabras, la compañía silenciosa y leal de mi lomito siempre me recuerda cómo volver al presente. Nunca subestimen el refugio que dan los pequeños afectos cotidianos.',
    imageUrls: [
      'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1000&q=80',
    ],
    hashtags: ['#CompañíaFiel', '#MomentoPresente', '#Calidez', '#EntreNosotros'],
    reactions: { teEscucho: 21, teAbrazo: 39, noEstasSolo: 28, fuerza: 22 },
    timestamp: hoursAgo(26),
    comments: [
      {
        id: 'seed_comm_7_c1',
        userIndex: 4,
        text: 'Ellos siempre saben cuándo acercarse sin pedir nada a cambio. Qué hermosa foto.',
      },
    ],
  },
];

function normalizeTagKey(tag) {
  return tag
    .replace(/^#+/, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

async function verifyImageUrls() {
  const allUrls = new Set();
  PSYCHOLOGISTS.forEach((p) => {
    allUrls.add(p.imagen);
    allUrls.add(p.fotoPortada);
  });
  TOPIC_ARTICLES.forEach((a) => allUrls.add(a.imagenUrl));
  PSYCHOLOGIST_POSTS.forEach((p) => allUrls.add(p.imageUrl));
  COMMUNITY_USERS.forEach((u) => {
    allUrls.add(u.avatarUrl);
    allUrls.add(u.coverPhotoUrl);
  });
  COMMUNITY_POSTS_WITH_IMAGES.forEach((p) => p.imageUrls.forEach((u) => allUrls.add(u)));

  console.log(`🔎 Verificando ${allUrls.size} URLs de imágenes...`);
  for (const url of allUrls) {
    try {
      const res = await fetch(url, { method: 'HEAD' });
      if (!res.ok) {
        console.warn(`⚠️ Imagen devolvió estado ${res.status}: ${url}`);
      }
    } catch (err) {
      console.warn(`⚠️ No se pudo verificar URL ${url}:`, err.message);
    }
  }
  console.log('✅ Verificación de imágenes completada.\n');
}

async function seedDatabase() {
  console.log('🚀 Iniciando carga de datos en Firestore ("entre-nosotros-742c0")...\n');

  await verifyImageUrls();

  const hashtagCounts = new Map();
  const trackHashtags = (tags, postId) => {
    for (const rawTag of tags) {
      const tag = rawTag.startsWith('#') ? rawTag : `#${rawTag}`;
      const key = normalizeTagKey(tag);
      if (!key) continue;
      const existing = hashtagCounts.get(key) || { tag, count: 0, lastPostId: postId };
      existing.count += 1;
      existing.lastPostId = postId;
      hashtagCounts.set(key, existing);
    }
  };

  // 1. Insertar Psicólogos en `psicologos` y también su espejo en `users` para perfiles en feed
  console.log('👩‍⚕️ 1/4 Insertando 6 psicólogos verificados con perfil completo...');
  for (const psico of PSYCHOLOGISTS) {
    const { createdAtMs, ...rest } = psico;
    const psicoDoc = {
      ...rest,
      createdAt: Timestamp.fromMillis(createdAtMs),
      updatedAt: new Date(createdAtMs).toISOString(),
    };
    await setDoc(doc(db, 'psicologos', psico.id), psicoDoc, { merge: true });

    // Espejo en `users` para que si alguien toca su perfil desde el Feed tenga avatar, portada y bio
    await setDoc(
      doc(db, 'users', psico.id),
      {
        id: psico.id,
        username: psico.nombre,
        usernameLower: psico.nombre.toLowerCase(),
        email: psico.correo,
        avatarUrl: psico.imagen,
        coverPhotoUrl: psico.fotoPortada,
        bio: `${psico.especialidad} • Céd. Prof. ${psico.cedula}. ${psico.descripcion}`,
        isPsychologist: true,
        followersCount: 48,
        followingCount: 12,
        createdAt: new Date(createdAtMs).toISOString(),
      },
      { merge: true }
    );
    console.log(`   ✔ ${psico.nombre} (${psico.especialidad})`);
  }

  // 2. Insertar Artículos Especializados en `articulos_temas` (Depresión y Ansiedad)
  console.log('\n📚 2/4 Insertando 12 artículos especializados en Blog (6 Depresión + 6 Ansiedad)...');
  for (const art of TOPIC_ARTICLES) {
    const psico = PSYCHOLOGISTS[art.psicoIndex];
    const articleDoc = {
      id: art.id,
      temaId: art.temaId,
      temaTitulo: art.temaTitulo,
      titulo: art.titulo,
      resumen: art.resumen,
      contenido: art.contenido,
      recomendaciones: art.recomendaciones,
      imagenUrl: art.imagenUrl,
      psicologoId: psico.id,
      psicologoNombre: psico.nombre,
      psicologoEspecialidad: psico.especialidad,
      psicologoCedula: psico.cedula,
      psicologoAvatar: psico.imagen,
      reactions: art.reactions,
      userReactions: {},
      savedBy: [],
      createdAt: new Date(art.timestamp).toISOString(),
      timestamp: art.timestamp,
    };
    await setDoc(doc(db, 'articulos_temas', art.id), articleDoc, { merge: true });
    console.log(`   ✔ [${art.temaTitulo}] "${art.titulo}" — ${psico.nombre}`);
  }

  // 3. Insertar Publicaciones de Psicólogos en `posts` (aparecen en su Perfil -> Publicaciones y Consejos)
  console.log('\n🩺 3/4 Insertando 12 publicaciones de psicólogos para sus perfiles...');
  for (const pPost of PSYCHOLOGIST_POSTS) {
    const psico = PSYCHOLOGISTS[pPost.psicoIndex];
    const postDoc = {
      id: pPost.id,
      authorId: psico.id,
      authorName: psico.nombre,
      authorUsername: psico.nombre,
      authorAvatarUrl: psico.imagen,
      isPsychologist: true,
      authorSpecialty: psico.especialidad,
      authorCedula: psico.cedula,
      content: pPost.content,
      imageUrl: pPost.imageUrl,
      imageUrls: [pPost.imageUrl],
      hashtags: pPost.hashtags,
      reactions: pPost.reactions,
      userReactions: {},
      commentsCount: pPost.commentsCount,
      savedBy: [],
      createdAt: new Date(pPost.timestamp).toISOString(),
      timestamp: pPost.timestamp,
    };
    await setDoc(doc(db, 'posts', pPost.id), postDoc, { merge: true });
    trackHashtags(pPost.hashtags, pPost.id);
    console.log(`   ✔ Publicación de ${psico.nombre} (${pPost.id})`);
  }

  // 4. Insertar 7 Usuarios de la comunidad + 7 Publicaciones con imágenes y comentarios
  console.log('\n🖼️ 4/4 Insertando 7 publicaciones nuevas de comunidad con imágenes y comentarios...');
  for (const cUser of COMMUNITY_USERS) {
    await setDoc(
      doc(db, 'users', cUser.id),
      {
        ...cUser,
        usernameLower: cUser.username.toLowerCase(),
        termsAccepted: true,
        createdAt: new Date(hoursAgo(72)).toISOString(),
      },
      { merge: true }
    );
  }

  for (const cPost of COMMUNITY_POSTS_WITH_IMAGES) {
    const author = COMMUNITY_USERS[cPost.userIndex];
    const commentsList = cPost.comments || [];
    const postDoc = {
      id: cPost.id,
      authorId: author.id,
      authorUsername: author.username,
      authorAvatarUrl: author.avatarUrl,
      content: cPost.content,
      imageUrl: cPost.imageUrls[0],
      imageUrls: cPost.imageUrls,
      hashtags: cPost.hashtags,
      reactions: cPost.reactions,
      userReactions: {},
      commentsCount: commentsList.length,
      savedBy: [],
      createdAt: new Date(cPost.timestamp).toISOString(),
      timestamp: cPost.timestamp,
    };
    await setDoc(doc(db, 'posts', cPost.id), postDoc, { merge: true });
    trackHashtags(cPost.hashtags, cPost.id);

    for (let i = 0; i < commentsList.length; i++) {
      const c = commentsList[i];
      const commenter = COMMUNITY_USERS[c.userIndex];
      const commentTs = cPost.timestamp + (i + 1) * 5 * 60 * 1000;
      await setDoc(
        doc(db, 'posts', cPost.id, 'comments', c.id),
        {
          id: c.id,
          postId: cPost.id,
          authorId: commenter.id,
          authorUsername: commenter.username,
          authorAvatarUrl: commenter.avatarUrl,
          text: c.text,
          authorHeart: i === 0,
          createdAt: new Date(commentTs).toISOString(),
          timestamp: commentTs,
        },
        { merge: true }
      );
    }
    console.log(`   ✔ Post con imagen de @${author.username} (${commentsList.length} comentarios)`);
  }

  // Registrar hashtags para el buscador y explorador
  console.log('\n🏷️ Actualizando índice de hashtags...');
  const nowIso = new Date().toISOString();
  for (const [key, info] of hashtagCounts.entries()) {
    await setDoc(
      doc(db, 'hashtags', key),
      {
        id: key,
        tag: info.tag,
        count: info.count,
        updatedAt: nowIso,
        createdAt: nowIso,
        lastPostId: info.lastPostId,
      },
      { merge: true }
    );
  }

  console.log('\n🎉 ¡Carga de datos finalizada con éxito!');
  console.log('   • 6 Psicólogos dados de alta con perfil completo');
  console.log('   • 12 Publicaciones de psicólogos con imágenes en sus perfiles');
  console.log('   • 6 Artículos en Blog -> Depresión');
  console.log('   • 6 Artículos en Blog -> Ansiedad');
  console.log('   • 7 Publicaciones nuevas de comunidad con imágenes y comentarios');
  process.exit(0);
}

seedDatabase().catch((err) => {
  console.error('❌ Error al ejecutar seedData:', err);
  process.exit(1);
});
