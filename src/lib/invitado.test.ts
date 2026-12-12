import { describe, expect, it, vi } from "vitest";
import { necesitaCuentaParaPaso } from "./camino";
import { cambiarCualidadInvitado, prepararCaminoPublico } from "./invitado";
import { ESTADO_INICIAL, actualizar, cargarEstado, useGemas } from "./store";
import { act, renderHook } from "@testing-library/react";

const auth = vi.hoisted(() => ({ uid: null as string | null, sincronizar: vi.fn(), perfil: { alias_normalizado: "rayo", fecha_nacimiento: "1990-01-01", consentimiento_papel: false, camino: "servir" } }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {
  auth: { getUser: async () => ({ data: { user: auth.uid ? { id: auth.uid } : null } }) },
  from: () => ({ select: () => ({ eq: () => ({ single: async () => ({ data: auth.perfil, error: null }) }) }) }),
} }));
vi.mock("./nube", () => ({ sincronizar: auth.sincronizar }));

describe("empezar sin cuenta", () => {
  const cuatro = { materiales: { dirigido: true }, cita: { dirigido: true }, cancion: { dirigido: true }, historia: { dirigido: true } };
  it("permite empezar y hacer el cuarto paso sin cuenta", () => {
    expect(necesitaCuentaParaPaso({}, false)).toBe(false);
    expect(necesitaCuentaParaPaso({ materiales: cuatro.materiales, cita: cuatro.cita, cancion: cuatro.cancion }, false)).toBe(false);
  });
  it("exige entrar cuando solo faltan dos pasos", () => {
    expect(necesitaCuentaParaPaso(cuatro, false)).toBe(true);
    expect(necesitaCuentaParaPaso({ ...cuatro, dinamica: { dirigido: true } }, false)).toBe(true);
  });
  it("una cuenta puede completar los pasos restantes", () => {
    expect(necesitaCuentaParaPaso(cuatro, true)).toBe(false);
  });
  it("un invitado no puede cambiar de la primera cualidad a otra", () => {
    const primera = { ...ESTADO_INICIAL, leccionActual: 1, pasos: cuatro };
    const segunda = cambiarCualidadInvitado(primera, 2);
    expect(segunda).toBe(primera);
    expect(segunda.leccionActual).toBe(1);
    const vuelta = cambiarCualidadInvitado(segunda, 1);
    expect(vuelta.pasos).toEqual(cuatro);
    expect(necesitaCuentaParaPaso(vuelta.pasos, false)).toBe(true);
  });
  it("solo incorpora el avance temporal tras verificar una cuenta y no importa sus pensamientos", async () => {
    const { result } = renderHook(() => useGemas());
    sessionStorage.setItem("gemas_intencion_camino", "familia");
    await act(async () => { await prepararCaminoPublico(); });
    expect(result.current.camino).toBe("familia");
    act(() => actualizar((s) => ({ ...s, leccionActual: 23, pasos: cuatro })));
    await act(async () => { await prepararCaminoPublico(); });
    expect(result.current.leccionActual).toBe(1);
    expect(result.current.pasos).toEqual({});
    sessionStorage.removeItem("gemas_intencion_camino");
    act(() => actualizar((s) => ({ ...s, leccionActual: 1, pasos: cuatro, reflexiones: [{ id: "borrador", texto: "No importar", fecha: "2026-12-12" }] })));
    auth.uid = "cuenta-verificada";
    auth.sincronizar.mockImplementation(async () => cargarEstado({ ...ESTADO_INICIAL, alias: "Rayo", camino: "servir", tipo: "formacion", mentorCodigo: "mentor-vinculado", reflexiones: [] }));
    await act(async () => { await prepararCaminoPublico(); });
    expect(auth.sincronizar).toHaveBeenCalledWith("cuenta-verificada");
    expect(result.current.leccionActual).toBe(1);
    expect(result.current.pasos.historia?.dirigido).toBe(true);
    expect(result.current.pasos.historia?.confirmado).toBeUndefined();
    expect(result.current.reflexiones).toEqual([]);
  });
});