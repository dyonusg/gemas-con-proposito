import { useId, useState } from "react";
import { Check, ChevronDown, Gem, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useLecciones } from "@/lib/leccion";
import { actualizar, useGemas } from "@/lib/store";
import { useAcceso } from "./Acceso";
import { cambiarCualidadInvitado } from "@/lib/invitado";
import { propositoVirtud } from "@/lib/virtudes";
import { PedirCuenta } from "./PedirCuenta";

export function SelectorLeccion({ etiqueta = "Cualidad de esta semana", valor, onCambiar }: { etiqueta?: string; valor?: number; onCambiar?: (numero: number) => void }) {
  const { uid } = useAcceso();
  const { leccionActual } = useGemas();
  const seleccion = valor ?? leccionActual;
  const sesiones = useLecciones();
  const elegida = sesiones.find((l) => l.numero === seleccion);
  const [abierto, setAbierto] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const etiquetaId = useId();
  const normalizar = (texto: string) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const visibles = sesiones.filter((l) => normalizar(l.cualidad).includes(normalizar(busqueda.trim())));

  return (
    <div className="mt-3">
      <p id={etiquetaId} className="mb-1.5 text-sm font-bold text-muted-foreground">{etiqueta}</p>
      <Popover open={abierto} onOpenChange={(valor) => { setAbierto(valor); setBusqueda(""); }}>
        <PopoverTrigger asChild>
          <Button variant="soft" aria-labelledby={etiquetaId} disabled={!sesiones.length} className="h-auto min-h-28 w-full justify-start gap-3 whitespace-normal rounded-lg p-4 text-left">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-esmeralda-suave text-esmeralda"><Gem aria-hidden="true" /></span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-xl leading-tight">{elegida?.cualidad ?? "Cargando cualidades…"}</span>
              {elegida && <span className="mt-1 block text-sm font-normal leading-relaxed text-muted-foreground">{propositoVirtud(elegida.numero)}</span>}
            </span>
            <ChevronDown className="text-muted-foreground" aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] max-w-[calc(100vw-2rem)] rounded-lg p-2">
          <div className="relative mb-2">
            <Search className="absolute top-3 left-3 size-4 text-muted-foreground" aria-hidden="true" />
            <Input aria-label="Buscar cualidad" placeholder="Buscar cualidad" value={busqueda} onChange={(ev) => setBusqueda(ev.target.value)} className="pl-9" />
          </div>
          <div className="max-h-[min(22rem,var(--radix-popover-content-available-height))] space-y-1 overflow-y-auto" role="group" aria-label="Cualidades">
            {visibles.map((l) => (
              <Button key={l.numero} variant="ghost" aria-pressed={l.numero === seleccion} onClick={() => {
                if (onCambiar) onCambiar(l.numero);
                else actualizar((s) => uid ? ({ ...s, leccionActual: l.numero }) : cambiarCualidadInvitado(s, l.numero));
                setAbierto(false);
              }} className={`h-auto min-h-20 w-full justify-start gap-2 whitespace-normal rounded-xl px-3 py-3 text-left ${l.numero === seleccion ? "bg-esmeralda-suave" : ""}`}>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-bold">{l.cualidad}</span>
                  <span className="mt-1 block text-sm font-normal leading-relaxed text-muted-foreground">{propositoVirtud(l.numero)}</span>
                </span>
                {l.numero === seleccion && <Check className="text-esmeralda" aria-hidden="true" />}
              </Button>
            ))}
            {!visibles.length && <p className="p-3 text-sm text-muted-foreground" role="status">No encontramos esa cualidad.</p>}
          </div>
        </PopoverContent>
      </Popover>
      {!uid && <PedirCuenta motivo="Sin cuenta puedes explorar la primera cualidad. Entra con tu correo para acceder a las otras 23." />}
    </div>
  );
}