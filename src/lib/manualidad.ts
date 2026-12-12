export type IdeaManualidad = { titulo: string; materiales: string[]; pasos: string[]; como_refuerza: string };

export function contextoManualidad(edades: string[], base?: string) {
  return `${edades.length ? `Edades seleccionadas: ${edades.join(", ")} años. Adapta la dificultad, la autonomía y la ayuda adulta a todas estas franjas; si hay varias, da variantes concretas por edad.` : "Sin edades indicadas: ofrece variantes para 5–6, 7–8 y 9–11 años."} ${base ? `Manualidad base de la sesión (referencia, no sustituir): ${base}` : ""} Explica siempre cómo las acciones de esta alternativa refuerzan la cualidad; no basta con decorar un objeto.`;
}

export function materialesManualidad(texto: string | null) {
  return (texto ?? "").split(/[,;]/).map((t) => t.trim().replace(/\.$/, "")).filter(Boolean);
}

export function esIdea(v: unknown): v is IdeaManualidad {
  if (!v || typeof v !== "object") return false;
  const o = v as Record<string, unknown>;
  const lista = (x: unknown) => Array.isArray(x) && x.length > 0 && x.every((s) => typeof s === "string" && s.trim() !== "");
  return typeof o["titulo"] === "string" && o["titulo"].trim() !== "" && lista(o["materiales"]) && lista(o["pasos"]) && typeof o["como_refuerza"] === "string" && o["como_refuerza"].trim() !== "";
}
