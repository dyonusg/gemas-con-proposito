import { createFileRoute, redirect } from "@tanstack/react-router";
import { prepararCaminoPublico } from "@/lib/invitado";
import { actualizar } from "@/lib/store";

// Enlaces anteriores siguen funcionando sin volver a pedir datos de grupo.
export const Route = createFileRoute("/grupo-casa")({
  ssr: false,
  beforeLoad: async () => {
    await prepararCaminoPublico();
    actualizar((s) => ({ ...s, camino: "familia" }));
    throw redirect({ to: "/camino", replace: true });
  },
});
