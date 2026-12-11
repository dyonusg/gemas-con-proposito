export type IdeaManualidad = { titulo: string; materiales: string[]; pasos: string[]; como_refuerza: string };

export function esIdea(v: unknown): v is IdeaManualidad {
  if (!v || typeof v !== "object") return false;
  const o = v as Record<string, unknown>;
  const lista = (x: unknown) => Array.isArray(x) && x.length > 0 && x.every((s) => typeof s === "string" && s.trim() !== "");
  return typeof o["titulo"] === "string" && o["titulo"].trim() !== "" && lista(o["materiales"]) && lista(o["pasos"]) && typeof o["como_refuerza"] === "string" && o["como_refuerza"].trim() !== "";
}
