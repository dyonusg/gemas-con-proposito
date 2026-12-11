import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";
import logo from "@/assets/gemas-logo.svg.asset.json";

const FUENTES = [
  { nombre: "Instituto Ruhí", url: "https://www.ruhi.org/es/", nota: "Programa educativo que inspira la estructura de las sesiones." },
  { nombre: "Children's Class Resources (Parksville)", url: "https://childrensclass.parksvillebahai.org/lessons", nota: "Recursos para sesiones con niñas y niños: canciones, juegos y dibujos." },
];

export const Route = createFileRoute("/fuentes")({
  head: () => ({ meta: [
    { title: "Fuentes y créditos · Gemas" },
    { name: "description", content: "Materiales y programas en los que se inspiran las sesiones de Gemas." },
    { property: "og:title", content: "Fuentes y créditos · Gemas" },
    { property: "og:description", content: "Materiales y programas en los que se inspiran las sesiones de Gemas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Fuentes,
});

function Fuentes() {
  return (
    <div className="mx-auto min-h-screen max-w-2xl px-6 py-8">
      <Link to="/" aria-label="Gemas, inicio"><img src={logo.url} alt="Gemas" className="h-9 w-auto" /></Link>
      <Link to="/" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-pizarra"><ArrowLeft className="size-4" /> Volver al inicio</Link>
      <h1 className="mt-4">Fuentes y créditos</h1>
      <p className="text-entradilla mt-3 text-pizarra">Gemas es independiente y horizontal: no está vinculada a ninguna institución ni comunidad.</p>
      <p className="text-entradilla mt-3 text-pizarra">Las sesiones de Gemas se inspiran en estos programas y recursos.</p>
      <p className="mt-3 text-sm text-pizarra">Estos materiales pertenecen a sus autores. Gemas los enlaza solo desde su parte gratuita y no los usa con fines comerciales.</p>
      <ul className="mt-8 space-y-3">
        {FUENTES.map((f) => (
          <li key={f.url}>
            <a href={f.url} target="_blank" rel="noreferrer" className="flex items-start justify-between gap-4 rounded-lg border border-border bg-card p-5 shadow-card">
              <span className="min-w-0"><span className="block font-semibold">{f.nombre}</span><span className="mt-1 block text-sm text-pizarra">{f.nota}</span></span>
              <ExternalLink className="size-4 shrink-0 text-esmeralda" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
