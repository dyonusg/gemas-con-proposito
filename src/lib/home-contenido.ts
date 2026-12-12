// Contenido editable del inicio. Cambia aquí textos, gemas, niveles, cifras e historias sin tocar los componentes.
export type ColorGema = "coral" | "turquesa" | "ambar" | "amatista";

export const GEMAS: { id: string; nombre: string; color: ColorGema; frase: string; desbloqueo: string }[] = [
  { id: "amor", nombre: "Amor", color: "coral", frase: "Haces que cada peque se sienta visto y querido.", desbloqueo: "Recibe a los peques por su nombre en tu primer grupo" },
  { id: "paciencia", nombre: "Paciencia", color: "turquesa", frase: "Tu calma les da el tiempo que necesitan para crecer.", desbloqueo: "Acompaña a un peque que necesita más tiempo" },
  { id: "alegria", nombre: "Alegría", color: "ambar", frase: "Tu energía se contagia y los grupos saben a fiesta.", desbloqueo: "Comparte tu primera canción con los peques" },
  { id: "generosidad", nombre: "Generosidad", color: "amatista", frase: "Das lo mejor de ti y no esperas nada a cambio.", desbloqueo: "Ofrece tu ayuda a alguien para preparar o vivir una sesión" },
  { id: "veracidad", nombre: "Veracidad", color: "turquesa", frase: "Tus palabras siembran confianza donde llegan.", desbloqueo: "Escribe tu primera reflexión con sinceridad, tal como te sentiste" },
  { id: "valentia", nombre: "Valentía", color: "coral", frase: "Te lanzas aunque los nervios estén ahí.", desbloqueo: "Dirige tu primera dinámica delante del grupo" },
  { id: "bondad", nombre: "Bondad", color: "ambar", frase: "Tus gestos pequeñitos hacen cosas enormes.", desbloqueo: "Envía tu primera tarjeta a una familia" },
  { id: "gratitud", nombre: "Gratitud", color: "amatista", frase: "Encuentras lo bueno incluso en los días normales.", desbloqueo: "Da las gracias a alguien que te ha ayudado a preparar una sesión" },
  { id: "empatia", nombre: "Empatía", color: "coral", frase: "Sabes leer lo que sienten los demás.", desbloqueo: "Escucha a alguien del grupo cuando algo no salió bien" },
  { id: "constancia", nombre: "Constancia", color: "turquesa", frase: "Vuelves cada semana, y eso lo cambia todo.", desbloqueo: "Completa el camino de una sesión de principio a fin" },
];

export const QUIZ: { pregunta: string; opciones: { texto: string; gema: string }[] }[] = [
  { pregunta: "Un peque está triste en un grupo. ¿Qué haces?", opciones: [
    { texto: "Me siento a su lado y le escucho 💛", gema: "amor" },
    { texto: "Le doy tiempo y espero a que quiera hablar", gema: "paciencia" },
    { texto: "Le invito a cantar algo divertido", gema: "alegria" },
  ] },
  { pregunta: "Falta un material para el dibujo. ¿Qué haces?", opciones: [
    { texto: "Comparto el mío sin pensarlo", gema: "generosidad" },
    { texto: "Lo digo tal cual y buscamos una solución juntos", gema: "veracidad" },
    { texto: "Respiro, y lo convierto en un juego nuevo", gema: "paciencia" },
  ] },
  { pregunta: "Te proponen contar la historia de hoy. ¿Qué sientes?", opciones: [
    { texto: "Nervios… ¡pero me lanzo!", gema: "valentia" },
    { texto: "Ganas de hacerlo con toda la energía", gema: "alegria" },
    { texto: "Ilusión por que los peques se sientan queridos", gema: "amor" },
  ] },
];

export const NIVELES: { nombre: string; texto: string; ganas: string; color: ColorGema }[] = [
  { nombre: "Chispa", texto: "Prepara tu primera sesión y, si quieres, invita a alguien a acompañarte.", ganas: "Confianza para empezar", color: "ambar" },
  { nombre: "Colaborador/a", texto: "Tus primeras misiones: preparar y practicar una sesión.", ganas: "Tu primera gema", color: "turquesa" },
  { nombre: "Primer grupo", texto: "Vives un grupo completo de principio a fin.", ganas: "Tu primer grupo completo", color: "coral" },
  { nombre: "Facilitador/a", texto: "Diriges tu propio grupo y le pones tu sello.", ganas: "Seguridad y propósito", color: "amatista" },
  { nombre: "Mentor/a", texto: "Acompañas a quien empieza, como hicieron contigo.", ganas: "La alegría de acompañar", color: "ambar" },
];

export const COMPANIA: { titulo: string; emoji: string; detras: string }[] = [
  { titulo: "Compañero de camino", emoji: "🤝", detras: "Preparáis y vivís los grupos juntos. Siempre hay alguien a tu lado." },
  { titulo: "Mentor", emoji: "🌱", detras: "Una persona con experiencia que te acompaña, confirma cada paso y te anima." },
  { titulo: "Comunidad", emoji: "✨", detras: "Personas como tú, con ganas de aportar algo bueno." },
];

export const gemaPorId = (id: string) => GEMAS.find((g) => g.id === id) ?? GEMAS[0]!;
/** Resultados sin género ni títulos personales. */
export const nombreGema = (nombre: string) => `Tu gema es ${nombre === "Amor" ? "el" : "la"} ${nombre}`;
