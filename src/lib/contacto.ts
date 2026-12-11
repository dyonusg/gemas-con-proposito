/**
 * Dirección de contacto pública de Gemas. Un solo origen para que ninguna
 * pantalla vuelva a mostrar un correo pendiente.
 */
export const EMAIL_CONTACTO = "hola@gemasconproposito.com";

/** Enlace de correo, con asunto opcional ya codificado. */
export function mailtoContacto(asunto?: string): string {
  return asunto
    ? `mailto:${EMAIL_CONTACTO}?subject=${encodeURIComponent(asunto)}`
    : `mailto:${EMAIL_CONTACTO}`;
}
