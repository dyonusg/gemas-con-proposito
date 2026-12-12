import { createFileRoute, Navigate, Outlet, redirect, useLocation } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { sincronizar } from "@/lib/nube";
import { puedeAccederPorEdad, necesitaAvisoPermiso, AVISO_PERMISO_FAMILIAR, AVISO_CAMINO_NUEVO } from "@/lib/camino";
import { actualizar, useGemas } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { esperarGuardado } from "@/lib/nube";
import { useState } from "react";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth", replace: true });
    await sincronizar(data.user.id);
    const { data: perfil, error: perfilError } = await supabase.from("profiles").select("alias_normalizado, fecha_nacimiento, consentimiento_papel, camino").eq("id", data.user.id).single();
    if (perfilError) throw perfilError;
    if ((!perfil.alias_normalizado || !perfil.fecha_nacimiento || !puedeAccederPorEdad(perfil.fecha_nacimiento, perfil.consentimiento_papel === true)) && location.pathname !== "/perfil") throw redirect({ to: "/perfil", replace: true });
    if (!perfil.camino && location.pathname !== "/perfil" && location.pathname !== "/elegir-camino") throw redirect({ to: "/elegir-camino", replace: true });
    return { uid: data.user.id, perfilCompleto: Boolean(perfil.alias_normalizado && perfil.fecha_nacimiento && puedeAccederPorEdad(perfil.fecha_nacimiento, perfil.consentimiento_papel === true)) };
  },
  component: PantallasPrivadas,
});

function PantallasPrivadas() {
  const { perfilCompleto } = Route.useRouteContext();
  const e = useGemas();
  const [ocupado, setOcupado] = useState(false);
  const pathname = useLocation({ select: (l) => l.pathname });
  if (perfilCompleto && necesitaAvisoPermiso(e.fechaNacimiento ?? "", e.avisoPermisoVisto)) return <main className="mx-auto min-h-screen max-w-md px-6 py-12">
    <h1 className="text-2xl font-semibold">Antes de acompañar a un grupo</h1>
    <p className="mt-4">{AVISO_PERMISO_FAMILIAR}</p>
    <Button className="mt-6 w-full" disabled={ocupado} onClick={async () => {
      setOcupado(true);
      actualizar((s) => ({ ...s, avisoPermisoVisto: true }));
      await esperarGuardado();
      setOcupado(false);
    }}>Entendido</Button>
  </main>;
  if (perfilCompleto && e.camino === "familia" && !e.grupoCasaVisto && pathname !== "/grupo-casa" && pathname !== "/perfil") return <Navigate to="/grupo-casa" replace />;
  if (perfilCompleto && e.camino && !e.avisoCaminoVisto) return <main className="mx-auto min-h-screen max-w-md px-6 py-12">
    <h1 className="text-2xl font-semibold">Novedad en Gemas</h1>
    <p className="mt-4">{AVISO_CAMINO_NUEVO}</p>
    <Button className="mt-6 w-full" disabled={ocupado} onClick={async () => {
      setOcupado(true);
      actualizar((s) => ({ ...s, avisoCaminoVisto: true }));
      await esperarGuardado();
      setOcupado(false);
    }}>Entendido</Button>
  </main>;
  return <Outlet />;
}