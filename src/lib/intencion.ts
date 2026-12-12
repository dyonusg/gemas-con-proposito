import type { CaminoId } from "./camino";

/** Intención elegida en la web pública antes de entrar; solo preselecciona, nunca guarda nada. */
const CLAVE = "gemas_intencion_camino";

export function guardarIntencion(c: CaminoId) {
  try { sessionStorage.setItem(CLAVE, c); } catch { /* sin almacenamiento */ }
}

export function leerIntencion(): CaminoId | null {
  try {
    const v = sessionStorage.getItem(CLAVE);
    return v === "servir" || v === "familia" || v === "mentor" ? v : null;
  } catch { return null; }
}
