import type { PasoId } from "./contenido";

/** Grupo en casa: solo datos del grupo, nunca de los peques. */
export type FranjaEdad = "5-6" | "7-8" | "9-11";
export type GrupoCasa = { nombre: string; peques: number | null; edades: FranjaEdad[]; dia: string };
export const FRANJAS: { id: FranjaEdad; label: string }[] = [{ id: "5-6", label: "5–6 años" }, { id: "7-8", label: "7–8 años" }, { id: "9-11", label: "9–11 años" }];
export const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
export const AVISO_DATOS_PEQUES = "No te pedimos nombres ni fotos de los peques.";
export const AVISO_CONTACTOS = "Gemas no ve ni guarda esos contactos.";

/** Compatible con estados antiguos; la experiencia actual solo solicita edades. */
export function soloEdadesEnCasa(edades: FranjaEdad[]): GrupoCasa {
  return { nombre: "", peques: null, dia: "", edades: FRANJAS.map((f) => f.id).filter((id) => edades.includes(id)) };
}

/** Normaliza lo que escribe la familia: todo opcional, peques de 1 a 12. */
export function limpiarGrupo(g: Partial<GrupoCasa>): GrupoCasa {
  const n = typeof g.peques === "number" && Number.isFinite(g.peques) ? Math.round(g.peques) : null;
  return {
    nombre: (g.nombre ?? "").trim().slice(0, 40),
    peques: n === null ? null : Math.min(12, Math.max(1, n)),
    edades: FRANJAS.map((f) => f.id).filter((id) => g.edades?.includes(id)),
    dia: DIAS.includes(g.dia ?? "") ? g.dia! : "",
  };
}

const ADAPTACION: Record<FranjaEdad, Partial<Record<PasoId, string>> & { general: string }> = {
  "5-6": { general: "Frases cortas, mucho movimiento y ratos de 5 minutos.", cita: "Repetid la cita a trocitos, con gestos.", historia: "Cuéntala con objetos o dibujos y para a preguntar «¿qué pasará?».", dinamica: "Reglas sencillas y sin eliminar a nadie.", manualidad: "Ten las piezas ya recortadas." },
  "7-8": { general: "Les encanta tener una tarea: dales un papel en cada momento.", cita: "Que la digan entre todos y piensen un ejemplo propio.", historia: "Pide que la vuelvan a contar con sus palabras.", dinamica: "Pueden explicar el juego a los pequeños.", manualidad: "Déjales elegir colores y detalles." },
  "9-11": { general: "Dales voz: pregunta qué opinan y deja que propongan.", cita: "Conversad sobre qué significa en su día a día.", historia: "Pregunta qué habrían hecho ellos.", dinamica: "Pueden inventar una variante del juego.", manualidad: "Que ayuden a los pequeños con los pasos difíciles." },
};
/** Consejos según las edades elegidas; vacío si no ha elegido ninguna. */
export function adaptacionEdades(edades: FranjaEdad[], paso: PasoId): { franja: string; texto: string }[] {
  return FRANJAS.filter((f) => edades.includes(f.id)).map((f) => ({ franja: f.label, texto: ADAPTACION[f.id][paso] ?? ADAPTACION[f.id].general }));
}

export const PARA_CASA: Record<PasoId, string[]> = {
  materiales: ["Calcula entre 45 minutos y una hora para la sesión entera.", "Un rincón despejado del salón o la mesa de la cocina basta.", "Pide a un hermano mayor que te ayude a reunir los materiales."],
  cita: ["Bastan 5 minutos.", "Sentaos en círculo en el suelo o en el sofá.", "Un hermano mayor puede leerla en voz alta."],
  cancion: ["Unos 5 minutos; repetidla al final si apetece.", "Dejad sitio para moverse.", "Los mayores pueden llevar el ritmo con palmas."],
  historia: ["Unos 10 minutos.", "Un sitio cómodo y sin pantallas cerca.", "Un hermano mayor puede hacer las voces de los personajes."],
  dinamica: ["Unos 10 minutos.", "Aparta sillas o salid al pasillo, al patio o al parque.", "Los mayores pueden hacer de árbitro amable."],
  manualidad: ["Unos 15 minutos.", "Cubre la mesa con papel o un mantel viejo.", "Los mayores pueden ayudar a recortar y pegar."],
};

export const NIVELES_FAMILIA = [
  { nombre: "Chispa", texto: "Prepara tu primera sesión en casa y, si quieres, invita a alguien a acompañarte." },
  { nombre: "Colaborador/a", texto: "Haz tu primera sesión en casa." },
  { nombre: "Primer grupo", texto: "Completa un ciclo de sesiones con tus peques." },
  { nombre: "Facilitador/a", texto: "Vive las sesiones con tus peques y sus amigos, a vuestra manera." },
  { nombre: "Mentor/a", texto: "Acompaña a otras familias que empiezan, si te apetece." },
];

/** Textos del paso según el camino: en casa se vive con los peques, no se dirige ante un grupo. */
export function textosPaso(familia: boolean, materiales: boolean) {
  if (materiales) return { pregunta: "¿Ya tienes los materiales?", hecho: "¡Materiales listos!", boton: "Sí, los tengo listos" };
  return familia
    ? { pregunta: "¿Ya lo habéis vivido en casa?", hecho: "¡Lo habéis vivido juntos!", boton: "Sí, lo hemos vivido" }
    : { pregunta: "¿Ya lo has dirigido en la sesión?", hecho: "¡Lo has dirigido!", boton: "Sí, lo he dirigido" };
}
