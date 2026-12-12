import { FRANJAS, type FranjaEdad } from "./familia";

export type HistoriaEdad = { titulo: string; texto: string; lectura: string; pregunta: string };
export function historiasParaEdades(valor: unknown, edades: FranjaEdad[]): (HistoriaEdad & { franja: string })[] {
  if (!valor || typeof valor !== "object" || Array.isArray(valor)) return [];
  const registros = valor as Record<string, unknown>;
  return FRANJAS.filter((f) => (edades.length ? edades : ["7-8"]).includes(f.id)).flatMap((f) => {
    const v = registros[f.id];
    if (!v || typeof v !== "object" || Array.isArray(v)) return [];
    const h = v as Record<string, unknown>;
    if (typeof h["titulo"] !== "string" || typeof h["texto"] !== "string" || typeof h["lectura"] !== "string" || typeof h["pregunta"] !== "string") return [];
    return [{ titulo: h["titulo"], texto: h["texto"], lectura: h["lectura"], pregunta: h["pregunta"], franja: f.label }];
  });
}