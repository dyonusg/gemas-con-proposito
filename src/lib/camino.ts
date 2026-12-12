import { PASOS, type PasoId } from "./contenido";
import type { RegistroPaso } from "./store";

/** El siguiente paso es el primero del camino que aún no se ha dirigido. */
export function siguientePaso(pasos: Partial<Record<PasoId, RegistroPaso>>): PasoId | null {
  return PASOS.find((p) => !pasos[p.id]?.dirigido)?.id ?? null;
}

export function contarDirigidos(pasos: Partial<Record<PasoId, RegistroPaso>>) {
  return PASOS.filter((p) => pasos[p.id]?.dirigido).length;
}

export function necesitaCuentaParaPaso(pasos: Partial<Record<PasoId, RegistroPaso>>, tieneCuenta: boolean): boolean {
  return !tieneCuenta && PASOS.length - contarDirigidos(pasos) <= 2;
}

/** Edad mínima para crear una cuenta. Cámbiala solo aquí. */
export const MIN_AGE = 13;
export const textoEdadMinima = () => `Gemas es para personas de ${MIN_AGE} años en adelante. ¡Te esperamos dentro de poco! Mientras tanto, tu familia puede ver la gema de la semana sin cuenta.`;
export const AVISO_PERMISO_FAMILIAR = "Para acompañar a los peques en un grupo necesitas además el permiso de tu familia. Quien coordina tu grupo te lo pedirá.";
export const CONSENTIMIENTO_NO_DISPONIBLE = "Para empezar con 13 años necesitamos el consentimiento de tu familia por correo. Esta opción todavía no está disponible. No hemos enviado ningún correo de consentimiento.";

/** Edad en años cumplidos en la fecha de referencia. */
export function edad(fechaNacimiento: string, hoy: Date = new Date()): number {
  const n = new Date(`${fechaNacimiento}T00:00:00`);
  if (Number.isNaN(n.getTime())) return NaN;
  let a = hoy.getFullYear() - n.getFullYear();
  if (hoy.getMonth() < n.getMonth() || (hoy.getMonth() === n.getMonth() && hoy.getDate() < n.getDate())) a--;
  return a;
}
export const cumpleEdadMinima = (f: string, hoy: Date = new Date()) => edad(f, hoy) >= MIN_AGE;

/** Menor de edad = aún no ha cumplido 18 años en la fecha de referencia. */
export function esMenor(fechaNacimiento: string, hoy: Date = new Date()): boolean {
  const nacimiento = new Date(`${fechaNacimiento}T00:00:00`);
  if (Number.isNaN(nacimiento.getTime())) return false;
  const cumple18 = new Date(nacimiento);
  cumple18.setFullYear(cumple18.getFullYear() + 18);
  return hoy < cumple18;
}

/** A los 13 una casilla no sustituye la aceptación familiar verificada. */
export function puedeAccederPorEdad(fechaNacimiento: string, consentimiento: boolean, hoy: Date = new Date(), consentimientoFamiliarVerificado = false): boolean {
  return cumpleEdadMinima(fechaNacimiento, hoy)
    && (edad(fechaNacimiento, hoy) !== 13 || consentimientoFamiliarVerificado)
    && (!esMenor(fechaNacimiento, hoy) || consentimiento);
}

export function necesitaAvisoPermiso(fechaNacimiento: string, visto: boolean, hoy: Date = new Date()): boolean {
  const anos = edad(fechaNacimiento, hoy);
  return !visto && anos >= 13 && anos <= 15;
}

import type { Compartir } from "./store";
/** Quién puede leer una reflexión según lo que eligió el colaborador. */
export function puedeVer(compartir: Compartir | undefined, quien: "mentor" | "companero"): boolean {
  const c = compartir ?? "solo_yo";
  if (quien === "mentor") return c === "mentor" || c === "todos";
  return c === "todos";
}

/** Lenguaje del camino: quien guía es facilitador, no maestro. */
export const suavizar = (t: string) => t.replace(/\bmaestr[oa]s?\b/gi, (m) => (/s$/i.test(m) ? "facilitadores" : "facilitador")).replace(/^facilitador/, "Facilitador");

/** Convierte el texto de una dinámica o manualidad en pasos numerados. */
export function enPasos(texto: string | null | undefined): { titulo?: string | undefined; pasos: string[] } {
  if (!texto?.trim()) return { pasos: [] };
  const limpio = suavizar(texto.trim());
  const lineas = limpio.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  if (lineas.length > 1) return { pasos: lineas.map((l) => l.replace(/^\d+[.)]\s*/, "")) };
  let cuerpo = limpio;
  let titulo: string | undefined;
  const m = cuerpo.match(/^«([^»]+)»\s*:\s*/);
  if (m) {
    titulo = m[1];
    cuerpo = cuerpo.slice(m[0].length);
  }
  const pasos = cuerpo
    .split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«])/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1));
  return { titulo, pasos };
}

export type TipoUsuario = "formacion" | "mentor";
/** Navegación inferior según el tipo de usuario (sin elegir = facilitador en formación). */
export function navPara(tipo: TipoUsuario | null) {
  return tipo === "mentor"
    ? (["/", "/mentor", "/lecciones", "/reflexiones", "/tarjeta"] as const)
    : (["/", "/camino", "/gemas", "/tarjeta", "/cierre"] as const);
}
export const esCodigoMentor = (c: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(c.trim());

/** Los caminos con los que se puede acompañar a los peques. */
export type CaminoId = "servir" | "familia" | "mentor";
export const AVISO_CAMINO_NUEVO = "Ahora también puedes usar Gemas en casa con tus peques. Puedes cambiar tu camino en tu perfil.";
/** «En casa» solo para mayores de edad. */
export function caminosDisponibles(fechaNacimiento: string, hoy: Date = new Date()): CaminoId[] {
  const adulta = Boolean(fechaNacimiento) && !Number.isNaN(edad(fechaNacimiento, hoy)) && !esMenor(fechaNacimiento, hoy);
  return adulta ? ["servir", "familia", "mentor"] : ["servir", "mentor"];
}

/** Sin mentor, un paso hecho queda confirmado por la propia persona; con mentor, espera su confirmación. */
export function registrarPasoHecho(tieneMentor: boolean, fecha: string): RegistroPaso {
  return tieneMentor ? { dirigido: true, fecha } : { dirigido: true, fecha, confirmado: true, por: "propio" };
}
export function textoEstadoPaso(r: RegistroPaso | undefined, tieneMentor: boolean): string | null {
  if (!r?.dirigido) return null;
  if (r.confirmado) return r.por === "propio" ? "Lo has hecho" : "Confirmado por tu mentor";
  return tieneMentor ? "Pendiente de tu mentor" : "Lo has hecho";
}
