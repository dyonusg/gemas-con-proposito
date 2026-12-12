import { redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { actualizar, alGuardar, cargarEstado, ESTADO_INICIAL, type Estado } from "./store";
import { sincronizar } from "./nube";
import { puedeAccederPorEdad, registrarPasoHecho } from "./camino";
import { leerIntencion } from "./intencion";
import { PRIMERA_CUALIDAD } from "./acceso-cualidades";

// Exclusivamente memoria del navegador: nunca datos de otro dispositivo o cuenta.
let activo = false;
let avance: Estado | null = null;
const cualidades = new Map<number, Estado["pasos"]>();

export function cambiarCualidadInvitado(s: Estado, numero: number): Estado {
  if (numero !== PRIMERA_CUALIDAD) return s;
  cualidades.set(s.leccionActual, s.pasos);
  return { ...s, leccionActual: numero, pasos: cualidades.get(numero) ?? {} };
}

export async function prepararCaminoPublico() {
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    if (!activo) {
      activo = true;
      cargarEstado(avance ?? { ...ESTADO_INICIAL, camino: leerIntencion(), tipo: "formacion", avisoCaminoVisto: true, avisoPermisoVisto: true });
      alGuardar((s) => { avance = s; cualidades.set(s.leccionActual, s.pasos); });
    }
    actualizar((s) => s.leccionActual === PRIMERA_CUALIDAD ? s : ({ ...s, leccionActual: PRIMERA_CUALIDAD, pasos: {} }));
    return;
  }
  activo = false;
  await sincronizar(data.user.id);
  const { data: p, error } = await supabase.from("profiles").select("alias_normalizado, fecha_nacimiento, consentimiento_papel, camino").eq("id", data.user.id).single();
  if (error) throw error;
  if (!p.alias_normalizado || !p.fecha_nacimiento || !puedeAccederPorEdad(p.fecha_nacimiento, p.consentimiento_papel === true)) throw redirect({ to: "/perfil" });
  if (!p.camino) throw redirect({ to: "/elegir-camino" });
  if (avance) {
    const temporal = avance;
    avance = null;
    cualidades.clear();
    actualizar((s) => {
      const pasos = { ...s.pasos };
      for (const [id, r] of Object.entries(temporal.pasos)) {
        const clave = id as keyof Estado["pasos"];
        if (r?.dirigido && !pasos[clave]?.dirigido) pasos[clave] = registrarPasoHecho(Boolean(s.mentorCodigo), r.fecha ?? new Date().toISOString());
      }
      return { ...s, pasos, leccionActual: temporal.leccionActual, ...(s.camino === "familia" && !s.grupoCasa ? { grupoCasa: temporal.grupoCasa, grupoCasaVisto: temporal.grupoCasaVisto } : {}) };
    });
  }
}