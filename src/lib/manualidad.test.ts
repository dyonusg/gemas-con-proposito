import { describe, expect, it } from "vitest";
import { contextoManualidad, esIdea, materialesManualidad } from "./manualidad";

const ok = { titulo: "Corazón de papel", materiales: ["Cartulina"], pasos: ["Recortar"], como_refuerza: "Ayuda a recordar la bondad." };
describe("esIdea", () => {
  it("acepta una idea completa", () => expect(esIdea(ok)).toBe(true));
  it("rechaza una idea sin pasos", () => expect(esIdea({ ...ok, pasos: [] })).toBe(false));
  it("rechaza una idea sin explicación de la virtud", () => expect(esIdea({ ...ok, como_refuerza: " " })).toBe(false));
  it("la IA recibe las edades marcadas y la manualidad base", () => {
    const contexto = contextoManualidad(["5-6", "9-11"], "Espejo de cartón");
    expect(contexto).toContain("5-6, 9-11 años");
    expect(contexto).toContain("Espejo de cartón");
    expect(contexto).toContain("Explica siempre");
  });
  it("sin edades pide variantes para las tres franjas", () => expect(contextoManualidad([])).toContain("5–6, 7–8 y 9–11"));
  it("los materiales de preparación y manualidad comparten los mismos límites", () => expect(materialesManualidad("Cartulina; cola, rotuladores.")).toEqual(["Cartulina", "cola", "rotuladores"]));
});
