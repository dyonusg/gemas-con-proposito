import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/gemas/Shell";
import { ElegirCamino } from "@/components/gemas/ElegirCamino";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { caminosDisponibles, type CaminoId } from "@/lib/camino";
import { actualizar, useGemas } from "@/lib/store";
import { esperarGuardado } from "@/lib/nube";
import { leerIntencion } from "@/lib/intencion";

export const Route = createFileRoute("/_authenticated/elegir-camino")({
  head: () => ({ meta: [{ title: "Tu camino · Gemas" }, { name: "description", content: "Elige cómo quieres acompañar a los peques." }, { name: "robots", content: "noindex" }] }),
  component: ElegirCaminoPantalla,
});

function ElegirCaminoPantalla() {
  const e = useGemas(); const { uid } = Route.useRouteContext(); const navigate = useNavigate();
  const [camino, setCamino] = useState<CaminoId | null>(() => { const i = typeof window === "undefined" ? null : leerIntencion(); return i && caminosDisponibles(e.fechaNacimiento ?? "").some((o) => o === i) ? i : null; });
  const [ocupado, setOcupado] = useState(false); const [aviso, setAviso] = useState("");
  const guardar = async () => {
    if (!camino) return; setOcupado(true); setAviso("");
    const { error } = await supabase.from("profiles").update({ camino }).eq("id", uid);
    if (error) { setAviso("No se pudo guardar tu camino. Inténtalo de nuevo."); setOcupado(false); return; }
    actualizar((s) => ({ ...s, camino, avisoCaminoVisto: true }));
    await esperarGuardado(); setOcupado(false);
    await navigate({ to: e.tipo === "mentor" ? "/mentor" : "/camino" });
  };
  return <Shell nav={false}>
    <h1 className="mt-5 text-3xl font-semibold">¿Cómo quieres acompañar a los peques?</h1>
    <p className="mt-2 text-sm text-muted-foreground">Podrás cambiarlo cuando quieras desde tu perfil.</p>
    <div className="mt-5"><ElegirCamino opciones={caminosDisponibles(e.fechaNacimiento ?? "")} valor={camino} onChange={setCamino} /></div>
    {aviso && <p role="alert" className="mt-4 rounded-xl bg-ambar-suave p-3 text-sm">{aviso}</p>}
    <Button className="mt-5 w-full" disabled={!camino || ocupado} onClick={guardar}>{ocupado ? "Guardando…" : "Continuar"}</Button>
  </Shell>;
}
