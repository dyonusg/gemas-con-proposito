import { describe, expect, it } from "vitest";
import { limpiarGrupo, soloEdadesEnCasa, adaptacionEdades, textosPaso } from "./familia";
describe("grupo en casa", () => {
  it("la experiencia en casa solo recoge edades, sin datos de gestión de grupos", () => {
    expect(soloEdadesEnCasa(["9-11", "5-6", "5-6"])).toEqual({ nombre: "", peques: null, dia: "", edades: ["5-6", "9-11"] });
  });
  it("adapta la historia y la manualidad a cada franja elegida", () => {
    expect(adaptacionEdades(["5-6"], "historia")).toEqual([{ franja: "5–6 años", texto: "Cuéntala con objetos o dibujos y para a preguntar «¿qué pasará?»." }]);
    expect(adaptacionEdades(["5-6"], "manualidad")).toEqual([{ franja: "5–6 años", texto: "Ten las piezas ya recortadas." }]);
    expect(adaptacionEdades(["9-11"], "historia")).toEqual([{ franja: "9–11 años", texto: "Pregunta qué habrían hecho ellos." }]);
  });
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
