import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Heart, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAcceso } from "@/components/gemas/Acceso";
import { ChecklistMateriales } from "@/components/gemas/ChecklistMateriales";
import { idearManualidad } from "@/lib/manualidad.functions";
import type { IdeaManualidad } from "@/lib/manualidad";
import { FRANJAS, type FranjaEdad } from "@/lib/familia";

type Guardada = IdeaManualidad & { id: string; virtud: string };

function Ficha({ idea, accion }: { idea: IdeaManualidad; accion: React.ReactNode }) {
  return (
    <article className="rounded-lg border border-border bg-card p-5 shadow-card">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <h3 className="min-w-0">{idea.titulo}</h3>{accion}
      </div>
      <p className="mt-3 rounded-lg bg-amatista-suave p-4 text-sm"><span className="font-semibold">Cómo refuerza la cualidad: </span>{idea.como_refuerza}</p>
      <p className="mt-4 text-sm font-semibold">Materiales</p>
      <ChecklistMateriales items={idea.materiales} vacio="Esta idea no necesita materiales." />
      <p className="mt-4 text-sm font-semibold">Paso a paso</p>
      <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm">{idea.pasos.map((p) => <li key={p}>{p}</li>)}</ol>
    </article>
  );
}

export function ManualidadIA({ virtud, explicacion, leccion, edades = [], base }: { virtud: string; explicacion: string | null; leccion: number; edades?: FranjaEdad[]; base?: string }) {
  const { uid } = useAcceso();
  const idear = useServerFn(idearManualidad);
  const [idea, setIdea] = useState<IdeaManualidad | null>(null);
  const [vistas, setVistas] = useState<string[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [guardadas, setGuardadas] = useState<Guardada[]>([]);

  useEffect(() => {
    if (!uid) return;
    void supabase.from("manualidades_guardadas").select("id, virtud, titulo, materiales, pasos, como_refuerza").order("created_at", { ascending: false })
      .then(({ data }) => setGuardadas(data ?? []));
  }, [uid]);

  const pedir = async () => {
    setCargando(true); setError("");
    try {
      const r = await idear({ data: { virtud, ...(explicacion ? { explicacion } : {}), edades, ...(base ? { base } : {}), evitar: vistas } });
      if ("error" in r) setError(r.error);
      else { setIdea(r.idea); setVistas((v) => [...v, r.idea.titulo].slice(-20)); }
    } catch { setError("No hemos podido crear una idea. Prueba otra vez."); }
    finally { setCargando(false); }
  };

  const guardadaDe = (i: IdeaManualidad) => guardadas.find((g) => g.titulo === i.titulo && g.virtud === virtud);

  const alternar = async (i: IdeaManualidad) => {
    if (!uid) return;
    const ya = guardadaDe(i);
    if (ya) { await quitar(ya.id); return; }
    const { data, error: e } = await supabase.from("manualidades_guardadas")
      .insert({ user_id: uid, leccion_numero: leccion, virtud, titulo: i.titulo, materiales: i.materiales, pasos: i.pasos, como_refuerza: i.como_refuerza })
      .select("id, virtud, titulo, materiales, pasos, como_refuerza").single();
    if (e || !data) { setError("No se ha podido guardar. Prueba otra vez."); return; }
    setGuardadas((g) => [data, ...g]);
  };

  const quitar = async (id: string) => {
    const { error: e } = await supabase.from("manualidades_guardadas").delete().eq("id", id);
    if (e) { setError("No se ha podido quitar. Prueba otra vez."); return; }
    setGuardadas((g) => g.filter((x) => x.id !== id));
  };

  const megusta = idea ? !!guardadaDe(idea) : false;

  return (
    <div className="space-y-4">
      <Button variant="esmeralda" className="w-full" disabled={cargando} onClick={() => void pedir()}>
        <Sparkles />{cargando ? "Pensando una manualidad…" : idea ? "Otra idea de manualidad" : "Dame una idea de manualidad"}
      </Button>
      <p className="text-xs text-muted-foreground">La manualidad de la sesión es la base. Esta alternativa con IA se adapta {edades.length ? `a ${FRANJAS.filter((f) => edades.includes(f.id)).map((f) => f.label).join(" y ")}` : "a las tres franjas de edad"} y explica cómo refuerza la cualidad. Revísala antes de hacerla con los peques.</p>
      {error && <p role="alert" className="rounded-lg bg-ambar-suave p-3 text-sm">{error}</p>}
      {idea && <Ficha idea={idea} accion={
        <Button variant={megusta ? "rubi" : "outline"} size="sm" aria-pressed={megusta} onClick={() => void alternar(idea)}>
          <Heart className={megusta ? "fill-current" : ""} />{megusta ? "Guardada" : "Me gusta"}
        </Button>} />}
      {guardadas.length > 0 && (
        <div>
          <h3 className="mt-6">Tus manualidades guardadas</h3>
          <div className="mt-3 space-y-3">
            {[...guardadas].sort((a, b) => Number(b.virtud === virtud) - Number(a.virtud === virtud)).map((g) => (
              <div key={g.id}>
                <p className="mb-1 text-xs font-semibold text-pizarra">{g.virtud}</p>
                <Ficha idea={g} accion={<Button variant="ghost" size="icon" aria-label={`Quitar ${g.titulo}`} onClick={() => void quitar(g.id)}><Trash2 /></Button>} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
