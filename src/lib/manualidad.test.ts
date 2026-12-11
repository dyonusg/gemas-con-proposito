import { describe, expect, it } from "vitest";
import { esIdea } from "./manualidad";

const ok = { titulo: "Corazón de papel", materiales: ["Cartulina"], pasos: ["Recortar"], como_refuerza: "Ayuda a recordar la bondad." };
describe("esIdea", () => {
  it("acepta una idea completa", () => expect(esIdea(ok)).toBe(true));
  it("rechaza una idea sin pasos", () => expect(esIdea({ ...ok, pasos: [] })).toBe(false));
  it("rechaza una idea sin explicación de la virtud", () => expect(esIdea({ ...ok, como_refuerza: " " })).toBe(false));
});
