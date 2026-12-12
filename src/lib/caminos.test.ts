import { describe, expect, it } from "vitest";
import { caminosDisponibles } from "./camino";
const hoy = new Date("2026-12-12T12:00:00");
describe("caminosDisponibles", () => {
  it("muestra las tres opciones desde los 18", () => expect(caminosDisponibles("2008-12-12", hoy)).toEqual(["servir", "familia", "mentor"]));
  it("oculta «en casa» a menores de 18", () => expect(caminosDisponibles("2008-12-13", hoy)).toEqual(["servir", "mentor"]));
  it("oculta «en casa» sin fecha", () => expect(caminosDisponibles("", hoy)).toEqual(["servir", "mentor"]));
});
