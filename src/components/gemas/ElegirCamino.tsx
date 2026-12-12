import { CheckCircle2, HeartHandshake, Home, Sprout } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CaminoId } from "@/lib/camino";

export const CAMINOS: Record<CaminoId, { titulo: string; texto: string; icon: typeof Sprout }> = {
  servir: { titulo: "Quiero servir con niños", texto: "En un campus, en tu barrio o en un grupo que ya existe. Sin experiencia previa.", icon: Sprout },
  familia: { titulo: "Soy madre o padre y quiero hacerlo en casa", texto: "Con tus hijos y, si quieres, con sus amigos. A tu ritmo.", icon: Home },
  mentor: { titulo: "Acompaño a otras personas", texto: "Mentores y coordinadores que siguen el avance de quien empieza.", icon: HeartHandshake },
};

export function ElegirCamino({ opciones, valor, onChange }: { opciones: CaminoId[]; valor: CaminoId | null; onChange: (c: CaminoId) => void }) {
  return (
    <div className="grid gap-3" role="radiogroup" aria-label="¿Cómo quieres acompañar a los peques?">
      {opciones.map((id) => {
        const { titulo, texto, icon: Icon } = CAMINOS[id];
        const activo = valor === id;
        return (
          <button key={id} type="button" role="radio" aria-checked={activo} onClick={() => onChange(id)}
            className={cn("flex w-full items-start gap-3 rounded-2xl border-2 p-4 text-left transition-colors", activo ? "border-esmeralda bg-esmeralda-suave" : "border-border bg-card hover:border-esmeralda")}>
            <span className={cn("grid size-11 shrink-0 place-items-center rounded-full", activo ? "bg-esmeralda text-blanco" : "bg-muted text-esmeralda")}><Icon className="size-5" aria-hidden /></span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2"><span className="font-bold">{titulo}</span>{activo && <CheckCircle2 className="size-4 shrink-0 text-esmeralda" aria-hidden />}</span>
              <span className="mt-1 block text-sm leading-snug text-muted-foreground">{texto}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
