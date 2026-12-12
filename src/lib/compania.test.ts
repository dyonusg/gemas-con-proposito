import { describe, expect, it } from "vitest";
import { registrarPasoHecho, textoEstadoPaso, siguientePaso } from "./camino";
describe("compañía opcional", () => {
  it("sin mentor, «Lo he hecho» confirma el paso como propio", () => {
    const r = registrarPasoHecho(false, "hoy");
    expect(r).toMatchObject({ dirigido: true, confirmado: true, por: "propio" });
    expect(textoEstadoPaso(r, false)).toBe("Lo has hecho");
  });
  it("con mentor, el paso queda pendiente hasta que lo confirme", () => {
    const r = registrarPasoHecho(true, "hoy");
    expect(r.confirmado).toBeUndefined();
    expect(textoEstadoPaso(r, true)).toBe("Pendiente de tu mentor");
    expect(textoEstadoPaso({ ...r, confirmado: true, por: "mentor" }, true)).toBe("Confirmado por tu mentor");
  });
  it("un paso pendiente de mentor no bloquea el siguiente", () => {
    expect(siguientePaso({ materiales: registrarPasoHecho(true, "hoy") })).not.toBe("materiales");
  });
});
