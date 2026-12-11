import { createFileRoute } from "@tanstack/react-router";
import { PaginaLegal } from "@/components/legal/Legal";
import { cabecera } from "@/components/legal/head";

export const Route = createFileRoute("/centros")({
  head: () => cabecera("/centros", "Gemas para centros", "Gemas para colegios, centros y entidades."),
  component: Centros,
});

function Centros() {
  return <PaginaLegal titulo="Gemas para centros"><></></PaginaLegal>;
}
