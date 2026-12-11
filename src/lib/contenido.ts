// Pasos del camino. El contenido de cada paso sale de la sesión (tabla `lecciones`).
export type PasoId = "materiales" | "cita" | "cancion" | "historia" | "dinamica" | "manualidad";

// Antes de la sesión + los cinco pasos de cada sesión. Los ids "dinamica" y "manualidad" se mantienen para conservar el progreso guardado.
export const PASOS: { id: PasoId; titulo: string; corto: string; descripcion: string; color: string }[] = [
  { id: "materiales", titulo: "Antes de la sesión", corto: "Preparar", descripcion: "Conoce la cualidad de la sesión y ten todo a mano para empezar con calma.", color: "bg-ambar text-mina" },
  { id: "cita", titulo: "Cita de inspiración", corto: "Cita", descripcion: "Unas palabras que inspiran y ayudan a los peques a pensar en la cualidad.", color: "bg-amatista text-blanco" },
  { id: "cancion", titulo: "Canción", corto: "Canción", descripcion: "Cantar juntos llena el grupo de alegría y ayuda a recordar la cualidad.", color: "bg-esmeralda text-blanco" },
  { id: "historia", titulo: "Historia", corto: "Historia", descripcion: "La historia da vida a la cualidad y ayuda a imaginar cómo vivirla.", color: "bg-esmeralda text-blanco" },
  { id: "dinamica", titulo: "Juego cooperativo", corto: "Juego", descripcion: "Jugar colaborando permite practicar la cualidad y aprender unos de otros.", color: "bg-esmeralda text-blanco" },
  { id: "manualidad", titulo: "Manualidad", corto: "Manualidad", descripcion: "Crear con las manos ayuda a expresar lo vivido y llevarse a casa un recuerdo de la cualidad.", color: "bg-esmeralda text-blanco" },
];

export const RUHI = "https://www.ruhi.org/es/";

export const PREGUNTAS_REFLEXION = [
  "¿Dónde has vivido esta cualidad esta semana?",
  "¿Qué gema has visto en ti al preparar esta sesión?",
  "¿Quién ha vivido esta cualidad contigo últimamente? ¿Cómo te sentiste?",
];
