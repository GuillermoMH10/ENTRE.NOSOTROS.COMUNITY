export interface StandActivity {
  id: number;
  category: 'Foto' | 'Expresión' | 'Consejo';
  title: string;
  prompt: string;
  actionType: 'photo' | 'text' | 'text_or_photo';
  placeholder: string;
}

export const STAND_ACTIVITIES: StandActivity[] = [
  // =========================================================================
  // FOTOS SENCILLAS DESDE TU ASIENTO O DE TU GALERÍA (1 - 18)
  // =========================================================================
  {
    id: 1,
    category: 'Foto',
    title: 'Algo que te dé tranquilidad',
    prompt:
      'Comparte desde tu galería o desde tu lugar una foto de un paisaje, detalle o momento que te transmita tranquilidad.',
    actionType: 'photo',
    placeholder: 'Esto siempre me transmite mucha calma porque...',
  },
  {
    id: 2,
    category: 'Foto',
    title: 'Sonrisa desde tu asiento',
    prompt:
      'Tómate una selfie rápida sonriendo desde donde estás sentado para enviar buena energía a la comunidad.',
    actionType: 'photo',
    placeholder: 'Un saludo con buena vibra para todos...',
  },
  {
    id: 3,
    category: 'Foto',
    title: 'Con quien estás sentado',
    prompt:
      'Tómate una foto desde tu lugar junto a la persona o amigos que están sentados a tu lado hoy.',
    actionType: 'photo',
    placeholder: 'Compartiendo este momento juntos...',
  },
  {
    id: 4,
    category: 'Foto',
    title: 'Tu vista desde tu lugar',
    prompt:
      'Sin levantarte de tu asiento, toma una foto de cómo se ve este momento desde tu perspectiva.',
    actionType: 'photo',
    placeholder: 'Aquí presente conociendo Entre Nosotros...',
  },
  {
    id: 5,
    category: 'Foto',
    title: 'Gesto de ánimo',
    prompt:
      'Tómate una foto desde tu asiento haciendo un pulgar arriba o señal de paz para motivar a quien vea el muro.',
    actionType: 'photo',
    placeholder: 'Mucho ánimo para todos hoy...',
  },
  {
    id: 6,
    category: 'Foto',
    title: 'Un recuerdo feliz de tu galería',
    prompt:
      'Elige de tu celular una foto guardada de un día en el que te hayas sentido muy pleno o feliz y compártela.',
    actionType: 'photo',
    placeholder: 'Recordar este día siempre me saca una sonrisa...',
  },
  {
    id: 7,
    category: 'Foto',
    title: 'Tu mascota o animal favorito',
    prompt:
      'Busca en tu galería la foto de tu mascota o de un animalito que te dé ternura y alégranos el muro.',
    actionType: 'photo',
    placeholder: 'Les comparto esta foto que siempre alegra mi día...',
  },
  {
    id: 8,
    category: 'Foto',
    title: 'Un cielo o atardecer guardado',
    prompt:
      'Comparte desde tu galería la foto de un cielo, amanecer o atardecer que hayas tomado alguna vez.',
    actionType: 'photo',
    placeholder: 'Un cielo bonito para recordar que todo pasa...',
  },
  {
    id: 9,
    category: 'Foto',
    title: 'Un objeto especial que traes hoy',
    prompt:
      'Desde tu asiento, toma foto a algo que lleves contigo hoy (pulsera, reloj, libreta, llavero) y cuéntanos qué significa.',
    actionType: 'photo',
    placeholder: 'Siempre llevo esto conmigo porque...',
  },
  {
    id: 10,
    category: 'Foto',
    title: 'Tu lugar favorito para descansar',
    prompt:
      'Sube desde tu galería una foto de ese lugar o rincón donde más disfrutas desconectarte y descansar.',
    actionType: 'photo',
    placeholder: 'Mi lugar favorito para recargar energía es...',
  },
  {
    id: 11,
    category: 'Foto',
    title: 'Saludo a la comunidad',
    prompt:
      'Tómate una foto saludando con la mano desde tu asiento para dejar tu recuerdo en Entre Nosotros.',
    actionType: 'photo',
    placeholder: 'Presente hoy en la dinámica de Entre Nosotros...',
  },
  {
    id: 12,
    category: 'Foto',
    title: 'Un café o comida reconfortante',
    prompt:
      'Busca en tu galería la foto de un café, postre o platillo que hayas disfrutado mucho recientemente.',
    actionType: 'photo',
    placeholder: 'Los pequeños gustos también alegran el corazón...',
  },
  {
    id: 13,
    category: 'Foto',
    title: 'Una imagen que te inspire',
    prompt:
      'Comparte desde tu galería una fotografía o captura con una frase que te motive a seguir adelante.',
    actionType: 'photo',
    placeholder: 'Guardo esta imagen porque me recuerda...',
  },
  {
    id: 14,
    category: 'Foto',
    title: 'Una pausa en tus manos',
    prompt:
      'Desde tu asiento, toma una foto sencilla de tus manos descansando como recordatorio de regalarte un respiro hoy.',
    actionType: 'photo',
    placeholder: 'Haciendo una pequeña pausa en medio del día...',
  },
  {
    id: 15,
    category: 'Foto',
    title: 'Personas que iluminan tu vida',
    prompt:
      'Elige de tu galería una foto con amigos o familia a quienes agradezcas tener en tu camino.',
    actionType: 'photo',
    placeholder: 'Agradezco coincidir con personas así...',
  },
  {
    id: 16,
    category: 'Foto',
    title: 'La foto favorita de tu celular',
    prompt:
      'Sin pensarlo mucho, comparte de tu galería una de tus fotos favoritas y cuéntanos en una línea por qué te gusta.',
    actionType: 'photo',
    placeholder: 'Esta es de mis fotos favoritas porque...',
  },
  {
    id: 17,
    category: 'Foto',
    title: 'Expresión de serenidad',
    prompt:
      'Respira hondo desde tu asiento y tómate una foto transmitiendo calma y tranquilidad.',
    actionType: 'photo',
    placeholder: 'Respirando profundo y tomando el día con calma...',
  },
  {
    id: 18,
    category: 'Foto',
    title: 'Un momento del que estás orgulloso',
    prompt:
      'Comparte de tu galería una imagen que represente un logro, viaje o etapa que superaste con esfuerzo.',
    actionType: 'photo',
    placeholder: 'Este momento me recuerda todo lo que he avanzado...',
  },

  // =========================================================================
  // EXPRESIÓN RÁPIDA Y SENCILLA DESDE TU ASIENTO (19 - 34)
  // =========================================================================
  {
    id: 19,
    category: 'Expresión',
    title: 'Escribe 3 palabras que te definen',
    prompt:
      'Piensa un instante desde tu lugar y escribe las 3 palabras que mejor describen tu esencia o forma de ser.',
    actionType: 'text',
    placeholder: 'Las 3 palabras que me definen son: 1..., 2..., 3...',
  },
  {
    id: 20,
    category: 'Expresión',
    title: 'Tu canción refugio',
    prompt:
      'Escribe el nombre de esa canción que siempre pones en tus audífonos cuando necesitas subir el ánimo o calmarte.',
    actionType: 'text',
    placeholder: 'La canción que siempre me devuelve la calma es...',
  },
  {
    id: 21,
    category: 'Expresión',
    title: 'Tres cosas que agradeces hoy',
    prompt:
      'Desde donde estás sentado, escribe tres cosas simples pero valiosas por las que te sientes agradecido hoy.',
    actionType: 'text',
    placeholder: 'Hoy agradezco por: 1..., 2..., 3...',
  },
  {
    id: 22,
    category: 'Expresión',
    title: 'Una palabra para tu momento actual',
    prompt:
      'Elige una sola palabra que represente lo que deseas para tu vida en esta etapa y explica brevemente por qué.',
    actionType: 'text',
    placeholder: 'La palabra que elijo para esta etapa es...',
  },
  {
    id: 23,
    category: 'Expresión',
    title: 'Algo pequeño que siempre te hace sonreír',
    prompt:
      'Cuéntanos ese detalle sencillo de la vida diaria que nunca falla en sacarte una sonrisa.',
    actionType: 'text',
    placeholder: 'Algo sencillo que siempre me alegra el día es...',
  },
  {
    id: 24,
    category: 'Expresión',
    title: 'Tu frase favorita',
    prompt:
      'Comparte esa frase corta, refrán o pensamiento que guardas en la memoria porque te impulsa cuando dudas.',
    actionType: 'text',
    placeholder: 'Una frase que siempre llevo conmigo es...',
  },
  {
    id: 25,
    category: 'Expresión',
    title: 'Un sueño o meta que te ilusiona',
    prompt:
      'Escribe en un par de líneas una meta personal o sueño que hoy te motive a levantarte cada mañana.',
    actionType: 'text',
    placeholder: 'Algo que me ilusiona mucho lograr es...',
  },
  {
    id: 26,
    category: 'Expresión',
    title: 'Lo que más valoras en una amistad',
    prompt:
      'Escribe en pocas palabras cuál es la cualidad que más agradeces encontrar en un buen amigo o amiga.',
    actionType: 'text',
    placeholder: 'Lo que más valoro en una amistad verdadera es...',
  },
  {
    id: 27,
    category: 'Expresión',
    title: 'Una pequeña victoria de esta semana',
    prompt:
      'Comparte algo que hayas cumplido o superado en estos días, aunque parezca pequeño, y celébralo aquí.',
    actionType: 'text',
    placeholder: 'Mi pequeña victoria de estos días fue...',
  },
  {
    id: 28,
    category: 'Expresión',
    title: 'Tu pasatiempo para desconectar',
    prompt:
      'Cuéntanos qué actividad disfrutas hacer en tu tiempo libre cuando quieres despejar la mente del estrés.',
    actionType: 'text',
    placeholder: 'Para despejar mi mente lo que más disfruto es...',
  },
  {
    id: 29,
    category: 'Expresión',
    title: 'Una fortaleza tuya que reconoces',
    prompt:
      'Escribe una cualidad positiva tuya que te haya ayudado a salir adelante en momentos complicados.',
    actionType: 'text',
    placeholder: 'Una fortaleza que reconozco en mí es...',
  },
  {
    id: 30,
    category: 'Expresión',
    title: 'Tu momento favorito del día',
    prompt:
      'Cuéntanos cuál es tu momento favorito del día (mañana, atardecer o noche) y qué te hace disfrutarlo.',
    actionType: 'text',
    placeholder: 'Mi momento favorito del día es cuando...',
  },
  {
    id: 31,
    category: 'Expresión',
    title: 'Una película o libro que recomiendas',
    prompt:
      'Recomienda una película, serie o libro que te haya dejado un mensaje positivo o reconfortante.',
    actionType: 'text',
    placeholder: 'Recomiendo mucho ver o leer... porque...',
  },
  {
    id: 32,
    category: 'Expresión',
    title: 'Un buen deseo para quien te lea',
    prompt:
      'Escribe un deseo sincero y breve para la próxima persona de la comunidad que lea tu mensaje en el muro.',
    actionType: 'text',
    placeholder: 'A ti que estás leyendo esto hoy, deseo que...',
  },
  {
    id: 33,
    category: 'Expresión',
    title: 'Algo que hoy decides soltar',
    prompt:
      'Escribe en una frase breve alguna preocupación o presión innecesaria que hoy eliges dejar atrás.',
    actionType: 'text',
    placeholder: 'Hoy elijo soltar la presión de...',
  },
  {
    id: 34,
    category: 'Expresión',
    title: 'Un agradecimiento especial',
    prompt:
      'Dedica unas palabras breves a una persona importante en tu vida que siempre te haya brindado su apoyo.',
    actionType: 'text',
    placeholder: 'Hoy quiero agradecer especialmente a... por...',
  },

  // =========================================================================
  // CONSEJOS BREVES DESDE TU ASIENTO (35 - 50)
  // =========================================================================
  {
    id: 35,
    category: 'Consejo',
    title: 'Consejo para un día pesado',
    prompt:
      'Desde tu experiencia, escribe un consejo breve para alguien que hoy siente que tuvo una semana difícil.',
    actionType: 'text',
    placeholder: 'Cuando tengas un día pesado, recuerda que...',
  },
  {
    id: 36,
    category: 'Consejo',
    title: 'Mensaje a tu yo de hace unos años',
    prompt:
      'Si pudieras decirle una sola frase a tu versión más joven para darle tranquilidad, ¿qué le dirías?',
    actionType: 'text',
    placeholder: 'A mi yo de hace unos años le diría...',
  },
  {
    id: 37,
    category: 'Consejo',
    title: 'Tu mejor tip para recuperar la calma',
    prompt:
      'Comparte qué truco sencillo te funciona a ti para tranquilizarte cuando te sientes nervioso o estresado.',
    actionType: 'text',
    placeholder: 'Cuando me siento estresado, lo que más me sirve es...',
  },
  {
    id: 38,
    category: 'Consejo',
    title: 'Por qué vale la pena pedir ayuda',
    prompt:
      'Escribe un breve consejo animando a no guardarse todo en silencio y hablar cuando algo duele.',
    actionType: 'text',
    placeholder: 'Hablar de lo que sientes vale la pena porque...',
  },
  {
    id: 39,
    category: 'Consejo',
    title: 'Recordatorio para no compararte',
    prompt:
      'Deja unas palabras para quien se siente presionado al comparar su proceso con el de los demás.',
    actionType: 'text',
    placeholder: 'Cada persona avanza a su propio tiempo, por eso...',
  },
  {
    id: 40,
    category: 'Consejo',
    title: 'Consejo para descansar sin culpa',
    prompt:
      'Escribe un recordatorio amable sobre por qué detenerse a descansar también es necesario para estar bien.',
    actionType: 'text',
    placeholder: 'Date permiso de descansar sin culpa porque...',
  },
  {
    id: 41,
    category: 'Consejo',
    title: 'Cómo acompañar a un buen amigo',
    prompt:
      'Comparte un consejo corto sobre la mejor manera de estar presente para alguien que se siente triste.',
    actionType: 'text',
    placeholder: 'A veces la mejor forma de apoyar a un amigo es...',
  },
  {
    id: 42,
    category: 'Consejo',
    title: 'Consejo después de equivocarse',
    prompt:
      '¿Qué palabras le dirías a alguien que hoy se está juzgando demasiado duro por haber cometido un error?',
    actionType: 'text',
    placeholder: 'Equivocarse es parte de aprender, recuerda...',
  },
  {
    id: 43,
    category: 'Consejo',
    title: 'Un hábito chiquito que hace bien',
    prompt:
      'Recomienda un hábito sencillo y realista que a ti te haya ayudado a sentirte con mayor bienestar.',
    actionType: 'text',
    placeholder: 'Un pequeño hábito que recomiendo mucho es...',
  },
  {
    id: 44,
    category: 'Consejo',
    title: 'Para cuando la mente piensa de más',
    prompt:
      'Comparte un consejo breve para esos momentos en los que damos mil vueltas a cosas que aún no pasan.',
    actionType: 'text',
    placeholder: 'Cuando mi mente empieza a sobrepensar, procuro...',
  },
  {
    id: 45,
    category: 'Consejo',
    title: 'Tenerte paciencia en tu proceso',
    prompt:
      'Escribe unas palabras recordando que los cambios importantes se construyen paso a paso y sin prisa.',
    actionType: 'text',
    placeholder: 'Ten paciencia contigo mismo, porque...',
  },
  {
    id: 46,
    category: 'Consejo',
    title: 'Aprender a decir que no',
    prompt:
      'Deja un consejo sencillo para quienes les cuesta trabajo poner límites por miedo a quedar mal.',
    actionType: 'text',
    placeholder: 'Cuidar tu paz y poner límites es importante porque...',
  },
  {
    id: 47,
    category: 'Consejo',
    title: 'Palabras para quien se siente solo',
    prompt:
      'Escribe un mensaje cálido de compañía para alguien que hoy necesite recordar que no está solo.',
    actionType: 'text',
    placeholder: 'Aunque hoy el día se sienta difícil, recuerda que...',
  },
  {
    id: 48,
    category: 'Consejo',
    title: 'Consejo antes de empezar algo nuevo',
    prompt:
      '¿Qué consejo le darías a una persona que siente nervios de iniciar una nueva etapa o proyecto?',
    actionType: 'text',
    placeholder: 'Es normal sentir nervios al empezar, pero...',
  },
  {
    id: 49,
    category: 'Consejo',
    title: 'Hablarte como a alguien que quieres',
    prompt:
      'Comparte un recordatorio breve sobre la importancia de tratarnos a nosotros mismos con respeto y cariño.',
    actionType: 'text',
    placeholder: 'Háblate con la misma amabilidad con la que...',
  },
  {
    id: 50,
    category: 'Consejo',
    title: 'El mejor consejo que te han dado',
    prompt:
      'Resume en una frase el mejor consejo de vida que alguien te dio alguna vez y que nunca olvidaste.',
    actionType: 'text',
    placeholder: 'El mejor consejo que me han dado en la vida es...',
  },
];

export function getRandomStandActivity(): StandActivity {
  const index = Math.floor(Math.random() * STAND_ACTIVITIES.length);
  return STAND_ACTIVITIES[index];
}

export const ANIMA_CONGRATS_ADVICE: string[] = [
  'Muchas gracias por sumarte a Entre Nosotros. Tus palabras y tu participación aportan un gran valor a esta comunidad.',
  'Tu aporte ya forma parte de nuestro muro. A veces una frase sincera o una imagen tranquila puede iluminar el día de quien la lee.',
  'Gracias por participar en esta dinámica. Dedicar un minuto a compartir y conectar con otros fortalece el bienestar de todos.',
  'Agradecemos de corazón tu mensaje. Construir espacios cálidos y empáticos empieza con pequeños gestos como el tuyo.',
  'Gracias por acompañarnos hoy. Esperamos que Entre Nosotros sea siempre un espacio seguro y cercano para ti.',
];

export function getRandomAnimaAdvice(): string {
  const idx = Math.floor(Math.random() * ANIMA_CONGRATS_ADVICE.length);
  return ANIMA_CONGRATS_ADVICE[idx];
}
