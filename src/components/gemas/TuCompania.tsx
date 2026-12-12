import { useState } from "react";
import { Copy, HeartHandshake, UserPlus, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { esCodigoMentor } from "@/lib/camino";
import { actualizar, useGemas } from "@/lib/store";
import { esperarGuardado } from "@/lib/nube";
import { useAcceso } from "@/components/gemas/Acceso";

type Vinculo = "mentor" | "companero";

/** Compañía opcional: compañero de camino y mentor se vinculan con el código de cuenta de la otra persona. */
export function TuCompania() {
  const e = useGemas(); const { uid } = useAcceso();
  const [abierto, setAbierto] = useState<Vinculo | null>(null);
  const [codigo, setCodigo] = useState(""); const [ocupado, setOcupado] = useState(false);

  const guardar = async (tipo: Vinculo, valor: string | null) => {
    if (!uid) return;
    if (valor && (!esCodigoMentor(valor) || valor === uid)) { toast.error("Ese código no es válido."); return; }
    setOcupado(true);
    const { error } = await supabase.from("profiles").update(tipo === "mentor" ? { mentor_id: valor } : { companero_id: valor }).eq("id", uid);
    setOcupado(false);
    if (error) { toast.error("No se pudo guardar. Inténtalo de nuevo."); return; }
    actualizar((s) => tipo === "mentor" ? { ...s, mentorCodigo: valor ?? "" } : { ...s, companeroCodigo: valor ?? "" });
    await esperarGuardado();
    setAbierto(null); setCodigo("");
    toast.success(valor ? "Vinculado" : "Desvinculado");
  };

  const copiar = async () => { if (uid) { await navigator.clipboard.writeText(uid); toast.success("Código copiado"); } };

  return (
    <section className="mt-5 rounded-lg bg-card p-5 shadow-card" aria-labelledby="tu-compania">
      <h2 id="tu-compania" className="font-display text-xl font-semibold">Tu compañía (opcional)</h2>
      <p className="mt-1 text-sm text-muted-foreground">Puedes hacerlo por tu cuenta o acompañado. Tener a alguien al lado ayuda, pero no es obligatorio.</p>
      <div className="mt-4 space-y-3">
        {([
          ["companero", "Compañero de camino", e.companeroCodigo, "Invitar a un compañero de camino", Users],
          ["mentor", "Mentor", e.mentorCodigo, "Vincular a un mentor con su código", HeartHandshake],
        ] as const).map(([tipo, nombre, actual, accion, Icono]) => (
          <div key={tipo} className="rounded-lg border border-border p-3">
            {actual ? (
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <span className="flex min-w-0 items-center gap-2 text-sm"><Icono className="size-5 shrink-0 text-esmeralda" /><span className="truncate"><strong>{nombre}</strong> vinculado</span></span>
                <Button size="sm" variant="outline" disabled={ocupado} onClick={() => guardar(tipo, null)}>Desvincular</Button>
              </div>
            ) : abierto === tipo ? (
              <div className="space-y-2">
                {tipo === "companero" && <div className="text-sm"><p>Comparte tu código con tu compañero de camino para que lo escriba en su cuenta:</p>
                  <Button size="sm" variant="soft" className="mt-2" onClick={copiar}><Copy /> Copiar mi código</Button></div>}
                <label className="block text-sm font-bold">{tipo === "mentor" ? "Código de tu mentor" : "Código de tu compañero de camino"}
                  <input value={codigo} onChange={(ev) => setCodigo(ev.target.value.trim())} className="mt-1 w-full rounded-[8px] border-2 border-input bg-card p-2 text-xs font-normal" /></label>
                <p className="text-xs text-muted-foreground">{tipo === "mentor" ? "Tu mentor podrá ver tus avances y solo las reflexiones que compartas con él." : "Tu compañero podrá ver tus avances y las reflexiones que compartas con todos."}</p>
                <div className="flex gap-2"><Button size="sm" disabled={ocupado || !codigo} onClick={() => guardar(tipo, codigo)}>Vincular</Button><Button size="sm" variant="ghost" onClick={() => { setAbierto(null); setCodigo(""); }}>Cancelar</Button></div>
              </div>
            ) : (
              <Button variant="soft" className="h-auto w-full justify-start whitespace-normal py-2 text-left" onClick={() => setAbierto(tipo)}>{tipo === "mentor" ? <Icono /> : <UserPlus />} {accion}</Button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
