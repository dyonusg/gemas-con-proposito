import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Map, Gem, Mail, Flag, HeartHandshake, BookOpen, House, NotebookPen, LogOut, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAcceso } from "@/components/gemas/Acceso";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useGemas } from "@/lib/store";
import { navPara } from "@/lib/camino";
export { SelectorLeccion } from "./SelectorVirtud";
import logo from "@/assets/gemas-logo.svg.asset.json";

const ITEMS = {
  "/": { label: "Inicio", icon: House },
  "/camino": { label: "Camino", icon: Map },
  "/gemas": { label: "Mis gemas", icon: Gem },
  "/tarjeta": { label: "Tarjeta", icon: Mail },
  "/cierre": { label: "Cierre", icon: Flag },
  "/mentor": { label: "Acompañar", icon: HeartHandshake },
  "/lecciones": { label: "Sesiones", icon: BookOpen },
  "/reflexiones": { label: "Reflexiones", icon: NotebookPen },
} as const;

export function Shell({ children, nav = true }: { children: ReactNode; nav?: boolean }) {
  const { tipo } = useGemas();
  const { uid, salir } = useAcceso();
  const conCuenta = Boolean(uid);
  const esAdmin = useQuery({ queryKey: ["es-admin", uid], enabled: Boolean(uid), staleTime: 60_000, queryFn: async () => (await supabase.rpc("has_role", { _user_id: uid!, _role: "responsable" })).data === true }).data;
  const [saliendo, setSaliendo] = useState(false);
  const cerrarSesion = async () => {
    setSaliendo(true);
    try { await salir(); toast.success("Sesión cerrada."); }
    catch { toast.error("No hemos podido cerrar sesión. Inténtalo de nuevo."); }
    finally { setSaliendo(false); }
  };
  const rutas = navPara(tipo);
  const NAV = rutas.map((to) => ({ to, ...ITEMS[to] }));
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-background">
      <header className="flex items-center justify-between px-5 pt-5 pb-2">
        <Link to="/" aria-label="Gemas, inicio">
          <img src={logo.url} alt="Gemas" className="h-9 w-auto" />
        </Link>
        <div className="flex items-center gap-1">
        {!conCuenta && <Button asChild variant="outline" size="sm"><Link to="/auth">Entrar</Link></Button>}
        {conCuenta && <span className="rounded-full bg-muted px-3 py-1.5 text-xs font-bold text-muted-foreground">
          {tipo === "mentor" ? "Facilitador mentor" : "Facilitador en formación"}
        </span>}
        {esAdmin && <Button asChild variant="soft" size="icon" title="Administración" aria-label="Administración"><Link to="/admin"><ShieldCheck className="size-4" /></Link></Button>}
        {conCuenta && <Button variant="soft" size="icon" title="Cerrar sesión" aria-label="Cerrar sesión" disabled={saliendo} onClick={cerrarSesion}><LogOut className="size-4" /></Button>}
        </div>
      </header>
      <main className={`flex-1 px-5 ${nav ? "pb-28" : "pb-10"}`}>{children}</main>
      {nav && (
        <nav className="fixed inset-x-0 bottom-0 z-10 mx-auto max-w-md px-4 pb-4">
          <ul style={{ gridTemplateColumns: `repeat(${NAV.length}, minmax(0, 1fr))` }} className="grid rounded-3xl bg-mina p-2 shadow-card">
            {NAV.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <Link
                  to={to}
                  {...(to === "/" ? { activeOptions: { exact: true } } : {})}
                  className="flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-bold text-perla/70"
                  activeProps={{ className: "bg-perla/10 text-ambar" }}
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

export function Destello({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden>
      <path d="M14,0 Q16,12 28,14 Q16,16 14,28 Q12,16 0,14 Q12,12 14,0 Z" className="fill-ambar" />
    </svg>
  );
}

export function Seccion({ titulo, children, extra }: { titulo: string; children: ReactNode; extra?: ReactNode }) {
  return (
    <section className="mt-7">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xl font-semibold">{titulo}</h2>
        {extra}
      </div>
      {children}
    </section>
  );
}
