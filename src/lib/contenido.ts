// Pasos del camino. El contenido de cada paso sale de la lección (tabla `lecciones`).
export type PasoId = "materiales" | "cita" | "virtud" | "cancion" | "historia" | "dinamica" | "manualidad";

export const PASOS: { id: PasoId; titulo: string; corto: string; descripcion: string; color: string }[] = [
  { id: "materiales", titulo: "Preparar materiales", corto: "Materiales", descripcion: "Tener todo a mano te ayuda a empezar con calma y dedicar tu atención a los peques.", color: "bg-ambar text-mina" },
  { id: "cita", titulo: "Cita de inspiración", corto: "Cita", descripcion: "La cita deja en los peques palabras que inspiran y les recuerdan la cualidad que están cultivando.", color: "bg-ambar text-mina" },
  { id: "virtud", titulo: "La virtud", corto: "Virtud", descripcion: "Los ejemplos cotidianos ayudan a los peques a reconocer esta cualidad y vivirla cada día.", color: "bg-amatista text-blanco" },
  { id: "cancion", titulo: "La canción", corto: "Canción", descripcion: "Cantar juntos llena el grupo de alegría y ayuda a recordar la cualidad de la lección.", color: "bg-esmeralda text-blanco" },
  { id: "historia", titulo: "La historia", corto: "Historia", descripcion: "La historia da vida a la cualidad y ayuda a imaginar cómo ponerla en práctica.", color: "bg-rubi text-blanco" },
  { id: "dinamica", titulo: "La dinámica", corto: "Dinámica", descripcion: "Jugar y colaborar permite a los peques practicar la cualidad y aprender unos de otros.", color: "bg-amatista text-blanco" },
  { id: "manualidad", titulo: "La manualidad", corto: "Manualidad", descripcion: "Crear con sus manos ayuda a los peques a expresar lo aprendido y llevarse un recuerdo de la cualidad.", color: "bg-esmeralda text-blanco" },
];

export const RUHI = "https://www.ruhi.org/es/";

export const PREGUNTAS_REFLEXION = [
  "¿Dónde has vivido esta virtud esta semana?",
  "¿Qué gema has visto en ti al preparar este grupo?",
  "¿Quién ha vivido esta virtud contigo últimamente? ¿Cómo te sentiste?",
];
