import { differenceInDays, parseISO } from "date-fns";

/**
 * Calcula la diferencia en días entre dos fechas.
 * @param fechaInicio - Fecha de inicio en formato ISO (ej: "2024-01-01")
 * @param fechaFin - Fecha de fin en formato ISO (ej: "2024-03-15")
 * @returns Número de días entre las dos fechas
 */
export function calcularDiferenciaEnDias(
  fechaInicio: string,
  fechaFin: string
): number {
  const inicio: Date = parseISO(fechaInicio);
  const fin: Date = parseISO(fechaFin);
  return differenceInDays(fin, inicio);
}