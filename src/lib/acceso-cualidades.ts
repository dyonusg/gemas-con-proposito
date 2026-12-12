export const PRIMERA_CUALIDAD = 1;

export function cualidadesAccesibles<T extends { numero: number }>(sesiones: T[], conCuenta: boolean): T[] {
  return conCuenta ? sesiones : sesiones.filter((s) => s.numero === PRIMERA_CUALIDAD);
}