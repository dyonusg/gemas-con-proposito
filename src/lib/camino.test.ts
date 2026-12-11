import { describe, expect, it } from "vitest";
import { siguientePaso, contarDirigidos, esMenor, cumpleEdadMinima, MIN_AGE, puedeAccederPorEdad } from "./camino";

describe("camino de colaborador a facilitador", () => {
  it("empieza por preparar los materiales", () => {
    expect(siguientePaso({})).toBe("materiales");
  });
  it("el siguiente es el primer paso sin dirigir", () => {
    expect(siguientePaso({ materiales: { dirigido: true }, cita: { dirigido: true } })).toBe("cancion");
  });
  it("al dirigir el grupo entero ya no hay siguiente paso", () => {
    const todos = Object.fromEntries(["materiales", "cita", "cancion", "historia", "dinamica", "manualidad"].map((k) => [k, { dirigido: true }]));
    expect(siguientePaso(todos)).toBeNull();
    expect(contarDirigidos(todos)).toBe(6);
  });
});

describe("mayoría de edad", () => {
  const hoy = new Date("2026-11-13T12:00:00");
  it("quien tiene 16 años es menor", () => {
    expect(esMenor("2010-06-01", hoy)).toBe(true);
  });
  it("quien tiene 26 años no es menor", () => {
    expect(esMenor("2000-01-01", hoy)).toBe(false);
  });
  it("el día que cumple 18 ya no es menor", () => {
    expect(esMenor("2008-11-13", hoy)).toBe(false);
  });
  it("el día antes de cumplir 18 aún es menor", () => {
    expect(esMenor("2008-11-14", hoy)).toBe(true);
  });
});

import { puedeVer } from "./camino";
describe("compartir reflexiones", () => {
  it("solo yo: nadie más la ve", () => {
    expect(puedeVer("solo_yo", "mentor")).toBe(false);
    expect(puedeVer(undefined, "companero")).toBe(false);
  });
  it("con mi mentor: la ve el mentor, no el compañero", () => {
    expect(puedeVer("mentor", "mentor")).toBe(true);
    expect(puedeVer("mentor", "companero")).toBe(false);
  });
  it("con mentor y compañeros: la ven ambos", () => {
    expect(puedeVer("todos", "mentor")).toBe(true);
    expect(puedeVer("todos", "companero")).toBe(true);
  });
});

import { enPasos } from "./camino";
describe("dinámica y manualidad por pasos", () => {
  it("la manualidad numerada se separa en sus pasos", () => {
    const r = enPasos("1. Recortar un círculo.\n2. Decorar el borde.\n3. Colgarlo en casa.");
    expect(r.pasos).toEqual(["Recortar un círculo.", "Decorar el borde.", "Colgarlo en casa."]);
  });
  it("la dinámica en un párrafo se separa en frases y guarda su nombre", () => {
    const r = enPasos("«El espejo limpio»: cada peque recibe un espejito. El maestro nombra situaciones. Al final, todos miran su reflejo.");
    expect(r.titulo).toBe("El espejo limpio");
    expect(r.pasos).toEqual(["Cada peque recibe un espejito.", "El facilitador nombra situaciones.", "Al final, todos miran su reflejo."]);
  });
});

describe("edad mínima para crear cuenta", () => {
  const hoy = new Date("2026-12-11T12:00:00");
  it("permite crear cuenta desde los 13 años cumplidos", () => {
    expect(MIN_AGE).toBe(13);
    expect(cumpleEdadMinima("2013-12-11", hoy)).toBe(true);
    expect(cumpleEdadMinima("2013-12-12", hoy)).toBe(false);
  });
  it("quien cumple la edad mínima hoy puede crear cuenta", () => {
    expect(cumpleEdadMinima(`${2026 - MIN_AGE}-12-11`, hoy)).toBe(true);
  });
  it("quien la cumple mañana aún no puede", () => {
    expect(cumpleEdadMinima(`${2026 - MIN_AGE}-12-12`, hoy)).toBe(false);
  });
  it("no hay límite superior de edad", () => {
    expect(cumpleEdadMinima("1950-01-01", hoy)).toBe(true);
  });
});

describe("consentimiento para el acceso", () => {
  const hoy = new Date("2026-12-11T12:00:00");
  it("a los 13 solo permite acceso con consentimiento", () => {
    expect(puedeAccederPorEdad("2013-12-11", false, hoy)).toBe(false);
    expect(puedeAccederPorEdad("2013-12-11", true, hoy)).toBe(true);
  });
  it("no permite acceso antes de los 13 ni con consentimiento", () => {
    expect(puedeAccederPorEdad("2013-12-12", true, hoy)).toBe(false);
  });
  it("mantiene el consentimiento para todas las personas menores de 18", () => {
    expect(puedeAccederPorEdad("2009-12-11", false, hoy)).toBe(false);
    expect(puedeAccederPorEdad("2009-12-11", true, hoy)).toBe(true);
  });
  it("desde los 18 no exige consentimiento familiar", () => {
    expect(puedeAccederPorEdad("2008-12-11", false, hoy)).toBe(true);
  });
  it("no permite acceso con una fecha vacía o inválida", () => {
    expect(puedeAccederPorEdad("", true, hoy)).toBe(false);
    expect(puedeAccederPorEdad("inválida", true, hoy)).toBe(false);
  });
});
