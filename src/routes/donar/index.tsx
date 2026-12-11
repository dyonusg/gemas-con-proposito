import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Shell } from "@/components/gemas/Shell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/donar/")({
  head: () => ({
    meta: [
      { title: "Apoyar Gemas" },
      { name: "description", content: "Gracias por querer apoyar Gemas. Muy pronto podrás hacerlo de otras formas." },
      { property: "og:title", content: "Apoyar Gemas" },
      { property: "og:description", content: "Gracias por querer apoyar Gemas. Muy pronto podrás hacerlo de otras formas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Donar,
});

function Donar() {
  return (
    <Shell nav={false}>
      <Button asChild variant="soft" size="sm" className="mt-4"><Link to="/"><ArrowLeft /> Volver al inicio</Link></Button>
      <h1 className="mt-3 text-3xl font-semibold">Apoyar Gemas</h1>
      <p className="mt-3 text-entradilla text-pizarra">Gracias por querer apoyar Gemas. Muy pronto podrás hacerlo de otras formas.</p>
    </Shell>
  );
}
