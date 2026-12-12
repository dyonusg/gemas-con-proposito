import { queryOptions, useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { useAcceso } from "@/components/gemas/Acceso";
import { cualidadesAccesibles, PRIMERA_CUALIDAD } from "./acceso-cualidades";

export type Leccion = Tables<"lecciones">;

export const sesionesQuery = queryOptions({
  queryKey: ["lecciones-completas"],
  queryFn: async () => {
    const { data } = await supabase.from("lecciones").select("*").order("numero");
    return (data ?? []) as Leccion[];
  },
  staleTime: Infinity,
});

export function useLecciones() {
  const { uid } = useAcceso();
  const conCuenta = Boolean(uid);
  const { data } = useQuery({
    ...sesionesQuery,
    queryKey: ["lecciones", conCuenta ? "completas" : "primera"],
    queryFn: async () => {
      const consulta = supabase.from("lecciones").select("*").order("numero");
      const { data, error } = await (conCuenta ? consulta : consulta.eq("numero", PRIMERA_CUALIDAD));
      if (error) throw error;
      return data ?? [];
    },
  });
  return cualidadesAccesibles(data ?? [], conCuenta);
}

export function useLeccion(numero: number) {
  return useLecciones().find((l) => l.numero === numero);
}
