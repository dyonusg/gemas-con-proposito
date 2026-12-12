import { describe, expect, it } from "vitest";
import { cualidadesAccesibles } from "./acceso-cualidades";

describe("acceso a cualidades", () => {
  const sesiones = Array.from({ length: 24 }, (_, i) => ({ numero: i + 1 }));
  it("sin cuenta solo permite la primera, aunque haya otras en caché", () => {
    expect(cualidadesAccesibles(sesiones, false)).toEqual([{ numero: 1 }]);
  });
  it("con cuenta permite las 24 cualidades", () => {
    expect(cualidadesAccesibles(sesiones, true)).toEqual(sesiones);
  });
});