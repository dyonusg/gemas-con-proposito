import { createFileRoute, Link } from "@tanstack/react-router";
import { useAcceso } from "@/components/gemas/Acceso";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/gemas-logo.svg.asset.json";
import { Hero, Rutas, AsiEsUnaSesion, GemQuiz, PathMap, ImpactChain, Empezando, NeverAlone, GemCollection, FinalCTA, SupportBlock, CtaFlotante } from "@/components/home/Secciones";

const TITULO = "Gemas · Espacios donde los peques descubren sus virtudes";
const DESC = "Acompaña a niñas y niños de 5 a 11 años a descubrir y cultivar sus virtudes. Paso a paso, gratis y nunca solo.";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [ { title: TITULO }, { name: "description", content: DESC }, { property: "og:title", content: TITULO }, { property: "og:description", content: DESC }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { property: "og:image", content: "https://gemas-con-proposito.lovable.app/og-gemas.png" }, { name: "twitter:image", content: "https://gemas-con-proposito.lovable.app/og-gemas.png" } ] }),
  component: Inicio,
});

function Inicio() {
  const { uid } = useAcceso();
  const destino = uid ? "/perfil" : "/auth";
  const [menu, setMenu] = useState(false);
  const cerrar = () => setMenu(false);
  return <div className="min-h-screen bg-background pb-24 md:pb-0">
    <header className="sticky top-0 z-20 border-b border-border/60 bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 md:px-8">
        <Link to="/" aria-label="Gemas, inicio"><img src={logo.url} alt="Gemas" className="h-9 w-auto md:h-10" /></Link>
        <nav className="hidden gap-6 text-sm font-semibold md:flex"><a href="#sesion">Cómo es una sesión</a><Link to="/familias">Familias</Link><a href="#quienes-somos">Quiénes somos</a></nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm"><Link to={destino}>{uid ? "Mi espacio" : "Entrar"}<ArrowRight /></Link></Button>
          <button type="button" className="inline-flex size-9 items-center justify-center rounded-md border border-border md:hidden" aria-label={menu ? "Cerrar menú" : "Abrir menú"} aria-expanded={menu} aria-controls="menu-movil" onClick={() => setMenu(!menu)}>{menu ? <X className="size-5" /> : <Menu className="size-5" />}</button>
        </div>
      </div>
      {menu && <nav id="menu-movil" className="flex flex-col border-t border-border/60 px-5 py-2 text-base font-semibold md:hidden">
        <a href="#sesion" onClick={cerrar} className="py-3">Cómo es una sesión</a>
        <Link to="/familias" onClick={cerrar} className="py-3">Familias</Link>
        <a href="#quienes-somos" onClick={cerrar} className="py-3">Quiénes somos</a>
      </nav>}
    </header>
    <main>
      <Hero destino={destino} />
      <Rutas destino={destino} />
      <AsiEsUnaSesion />
      <GemQuiz destino={destino} />
      <PathMap />
      <ImpactChain />
      <Empezando destino={destino} />
      <NeverAlone />
      <GemCollection />
      <FinalCTA destino={destino} />
      <SupportBlock />
    </main>
    <footer id="pie" className="border-t border-border px-6 pt-6 pb-6 text-center text-xs leading-relaxed text-muted-foreground"><p className="mx-auto max-w-2xl">Gemas es un apoyo independiente y sin ánimo de lucro: acompaña, no sustituye la formación. Las sesiones se inspiran en programas educativos con años de experiencia en todo el mundo, como el del Instituto Ruhí. Citamos y enlazamos siempre las fuentes originales.</p><Link to="/fuentes" className="mt-2 inline-block font-bold underline underline-offset-4">Fuentes y créditos</Link></footer>
    <CtaFlotante destino={destino} />
  </div>;
}
