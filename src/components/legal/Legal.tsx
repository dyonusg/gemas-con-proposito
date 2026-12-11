import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import logo from "@/assets/gemas-logo.svg.asset.json";

/** Marca un dato que falta; se rellena más adelante, nunca se inventa. */
export function Pendiente({ children }: { children: ReactNode }) {
  return <mark className="rounded bg-ambar-suave px-1 py-0.5 font-semibold text-mina">[PENDIENTE: {children}]</mark>;
}

export function PaginaLegal({ titulo, entradilla, children }: { titulo: string; entradilla?: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-8">
      <Link to="/" aria-label="Gemas, inicio"><img src={logo.url} alt="Gemas" className="h-9 w-auto" /></Link>
      <Link to="/" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-pizarra"><ArrowLeft className="size-4" /> Volver al inicio</Link>
      <h1 className="mt-4">{titulo}</h1>
      {entradilla && <p className="text-entradilla mt-3 text-pizarra">{entradilla}</p>}
      <div className="legal mt-8 space-y-6 text-[15px] leading-relaxed">{children}</div>
    </div>
  );
}

export function Apartado({ titulo, children }: { titulo: string; children: ReactNode }) {
  return <section className="space-y-2"><h2 className="text-xl">{titulo}</h2>{children}</section>;
}

const ENLACES = [
  { to: "/quienes-somos", label: "Quiénes somos" },
  { to: "/preguntas-frecuentes", label: "Preguntas frecuentes" },
  { to: "/fuentes", label: "Fuentes y créditos" },
  { to: "/privacidad", label: "Privacidad" },
  { to: "/aviso-legal", label: "Aviso legal" },
  { to: "/cookies", label: "Cookies" },
] as const;

export function PiePagina() {
  return (
    <footer id="pie" className="border-t border-border px-6 pt-6 pb-28 text-center text-xs leading-relaxed text-muted-foreground">
      <p className="mx-auto max-w-2xl">Gemas es un proyecto educativo e independiente. Lo esencial es gratis para siempre para familias y para quien empieza, sin publicidad y sin vender datos. Gemas acompaña, no sustituye la formación. Las sesiones se inspiran en programas educativos con años de experiencia en todo el mundo, como el del Instituto Ruhí. Citamos y enlazamos siempre las fuentes originales.</p>
      <nav aria-label="Información legal" className="mx-auto mt-3 flex max-w-2xl flex-wrap justify-center gap-x-4 gap-y-2 font-semibold">
        {ENLACES.map((e) => <Link key={e.to} to={e.to} className="underline-offset-4 hover:underline">{e.label}</Link>)}
      </nav>
    </footer>
  );
}
