import { describe, expect, it } from "vitest";
import { historiasParaEdades } from "./historias";
const versiones = {
  "5-6": { titulo: "Corta", texto: "Historia sencilla", lectura: "1 min", pregunta: "¿Qué harías?" },
  "7-8": { titulo: "Base", texto: "Historia base", lectura: "2 min", pregunta: "¿Cómo ayudarías?" },
  "9-11": { titulo: "Larga", texto: "Historia con diálogo", lectura: "3 min", pregunta: "¿Por qué?" },
};
describe("historias por edad", () => {
  it("muestra la versión de la edad marcada", () => expect(historiasParaEdades(versiones, ["5-6"])[0]?.texto).toBe("Historia sencilla"));
  it("ofrece cada versión cuando se marcan varias edades", () => expect(historiasParaEdades(versiones, ["9-11", "5-6"]).map((h) => h.titulo)).toEqual(["Corta", "Larga"]));
  it("sin edades usa la versión base de 7–8", () => expect(historiasParaEdades(versiones, [])[0]?.titulo).toBe("Base"));
  it("no inventa una historia cuando falta contenido", () => expect(historiasParaEdades(null, ["5-6"])).toEqual([]));
});