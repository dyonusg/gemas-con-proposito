import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/gemas/Shell";
import { Button } from "@/components/ui/button";
import { actualizar } from "@/lib/store";
import { prepararCaminoPublico } from "@/lib/invitado";
import { guardarIntencion } from "@/lib/intencion";

export const Route = createFileRoute("/empezar")({
  ssr: false,
  beforeLoad: prepararCaminoPublico,
  head: () => ({ meta: [{ title: "Empieza tu camino · Gemas" }, { name: "description", content: "Empieza a servir con niños o vive las sesiones en casa, sin cuenta." }, { property: "og:title", content: "Empieza tu camino · Gemas" }, { property: "og:description", content: "Dos caminos, a tu ritmo y con compañía opcional." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Empezar,
});

function Empezar() {
  return <Shell nav={false}>
    <h1 className="mt-5 text-3xl font-semibold">¿Cómo quieres acompañar a los peques?</h1>
    <p className="mt-3 text-sm">Puedes explorar la primera cualidad sin cuenta. Para acceder a las demás, completar los dos últimos pasos, compartir con las familias o guardar pensamientos y manualidades, te pediremos entrar con tu correo.</p>
    <div className="mt-5 space-y-4">
      <section className="rounded-lg bg-card p-5 shadow-card"><h2 className="text-xl">Quiero servir con niños</h2><p className="mt-2 text-sm">En un campus, en tu barrio o en un grupo que ya existe. Sin experiencia previa.</p><Button asChild className="mt-4 w-full"><Link to="/camino" onClick={() => { guardarIntencion("servir"); actualizar((s) => ({ ...s, camino: "servir" })); }}>Empezar a servir</Link></Button></section>
      <section className="rounded-lg bg-rubi-suave p-5 shadow-card"><h2 className="text-xl">Soy madre o padre y quiero hacerlo en casa</h2><p className="mt-2 text-sm">Con tus hijos y, si quieres, con sus amigos. A tu ritmo.</p><Button asChild variant="rubi" className="mt-4 w-full"><Link to="/camino" onClick={() => { guardarIntencion("familia"); actualizar((s) => ({ ...s, camino: "familia" })); }}>Empezar en casa</Link></Button></section>
    </div>
    <p className="mt-5 text-xs text-muted-foreground">Sin cuenta, el avance solo dura mientras mantengas esta página abierta; no se guarda al recargar.</p>
  </Shell>;
}