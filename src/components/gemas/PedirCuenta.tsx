import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function PedirCuenta({ motivo }: { motivo: string }) {
  return <section className="mt-5 rounded-lg bg-card p-5 shadow-card" aria-label="Necesitas tu cuenta">
    <h2 className="text-xl font-semibold">Continúa con tu cuenta</h2>
    <p className="mt-2 text-sm">{motivo}</p>
    <Button asChild className="mt-4 w-full"><Link to="/auth">Entrar con mi correo</Link></Button>
  </section>;
}