import { useState } from "react";
import { Check } from "lucide-react";

export function ChecklistMateriales({ items, vacio = "No necesita materiales." }: { items: string[]; vacio?: string }) {
  const [marcados, setMarcados] = useState<Set<number>>(new Set());
  if (!items.length) return <p className="rounded-lg bg-ambar-suave p-4 text-sm">{vacio}</p>;
  const toggle = (i: number) =>
    setMarcados((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  return (
    <div>
      <ul className="space-y-2">
        {items.map((t, i) => {
          const hecho = marcados.has(i);
          return (
            <li key={i}>
              <button onClick={() => toggle(i)} aria-pressed={hecho} className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left text-sm shadow-card transition-colors ${hecho ? "bg-esmeralda-suave" : "bg-card"}`}>
                <span className={`grid size-6 shrink-0 place-items-center rounded-full border-2 ${hecho ? "border-esmeralda bg-esmeralda text-primary-foreground" : "border-border bg-card"}`}>
                  {hecho && <Check className="size-4" strokeWidth={3} />}
                </span>
                <span className={hecho ? "text-muted-foreground line-through" : ""}>{t}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-xs text-muted-foreground">{marcados.size}/{items.length} listos · toca cada material cuando lo tengas</p>
    </div>
  );
}
