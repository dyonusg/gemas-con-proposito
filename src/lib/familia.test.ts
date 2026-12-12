import { describe, expect, it } from "vitest";
import { limpiarGrupo, adaptacionEdades, textosPaso } from "./familia";
describe("grupo en casa", () => {
  it("limita los peques de 1 a 12", () => {
    expect(limpiarGrupo({ peques: 30 }).peques).toBe(12);
    expect(limpiarGrupo({ peques: 0 }).peques).toBe(1);
    expect(limpiarGrupo({}).peques).toBeNull();
  });
  it("solo guarda las franjas de edad válidas", () => {
    expect(limpiarGrupo({ edades: ["9-11", "x" as never, "5-6"] }).edades).toEqual(["5-6", "9-11"]);
  });
  it("adapta la sesión solo a las edades elegidas", () => {
    expect(adaptacionEdades(["7-8"], "cita").map((a) => a.franja)).toEqual(["7–8 años"]);
    expect(adaptacionEdades([], "cita")).toEqual([]);
  });
  it("en casa los pasos se viven, no se dirigen", () => {
    expect(textosPaso(true, false).pregunta).toContain("en casa");
    expect(textosPaso(false, false).pregunta).toContain("dirigido");
  });
});
