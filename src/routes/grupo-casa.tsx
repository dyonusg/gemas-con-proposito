import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/gemas/Shell";
import { Button } from "@/components/ui/button";
import { actualizar, useGemas } from "@/lib/store";
import { prepararCaminoPublico } from "@/lib/invitado";
import { useAcceso } from "@/components/gemas/Acceso";
import { esperarGuardado } from "@/lib/nube";
import { AVISO_DATOS_PEQUES, DIAS, FRANJAS, limpiarGrupo, type FranjaEdad } from "@/lib/familia";

export const Route = createFileRoute("/grupo-casa")({
  ssr: false,
  beforeLoad: prepararCaminoPublico,
  head: () => ({ meta: [{ title: "Tu grupo en casa · Gemas" }, { name: "description", content: "Ajusta las sesiones para tu grupo en casa, sin datos personales de los peques." }, { property: "og:title", content: "Tu grupo en casa · Gemas" }, { property: "og:description", content: "Un formulario opcional para vivir las sesiones en casa." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: GrupoCasaPantalla,
});

function GrupoCasaPantalla() {
  const { uid } = useAcceso();
  const e = useGemas(); const navigate = useNavigate(); const g = e.grupoCasa;
  const [nombre, setNombre] = useState(g?.nombre ?? ""); const [peques, setPeques] = useState(g?.peques ? String(g.peques) : "");
  const [edades, setEdades] = useState<FranjaEdad[]>(g?.edades ?? []); const [dia, setDia] = useState(g?.dia ?? "");
  const [ocupado, setOcupado] = useState(false);
  const terminar = async (guardar: boolean) => {
    setOcupado(true);
    actualizar((s) => ({ ...s, grupoCasaVisto: true, ...(!uid ? { camino: "familia" as const } : {}), ...(guardar ? { grupoCasa: limpiarGrupo({ nombre, peques: peques ? Number(peques) : null, edades, dia }) } : {}) }));
    await esperarGuardado(); setOcupado(false);
    await navigate({ to: "/camino" });
  };
  const campo = "mt-1 w-full rounded-[8px] border-2 border-input bg-card p-3 font-normal";
  return <Shell nav={Boolean(g)}>
    <p className="mt-5 text-xs font-bold uppercase tracking-wider text-rubi">Gemas en casa</p>
    <h1 className="text-3xl font-semibold">Tu grupo en casa</h1>
    <p className="mt-2 text-sm text-muted-foreground">Todo es opcional. Nos sirve para adaptar las sesiones a tus peques.</p>
    {!uid && <p className="mt-2 text-xs text-muted-foreground">Sin cuenta, estos ajustes solo duran mientras mantengas la página abierta.</p>}
    <p className="mt-3 rounded-lg bg-rubi-suave p-3 text-sm font-bold text-rubi">{AVISO_DATOS_PEQUES}</p>
    <form className="mt-5 space-y-4" onSubmit={(ev) => { ev.preventDefault(); void terminar(true); }}>
      <label className="block text-sm font-bold">Nombre del grupo<input value={nombre} maxLength={40} onChange={(ev) => setNombre(ev.target.value)} placeholder="Por ejemplo: Los sábados en casa" className={campo} /></label>
      <label className="block text-sm font-bold">Número aproximado de peques<select value={peques} onChange={(ev) => setPeques(ev.target.value)} className={campo}><option value="">Sin indicar</option>{Array.from({ length: 12 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}</select></label>
      <fieldset><legend className="text-sm font-bold">Edades</legend><div className="mt-2 flex flex-wrap gap-3">{FRANJAS.map((f) => <label key={f.id} className="flex items-center gap-2 text-sm"><input type="checkbox" className="size-5 accent-rubi" checked={edades.includes(f.id)} onChange={(ev) => setEdades((x) => ev.target.checked ? [...x, f.id] : x.filter((y) => y !== f.id))} />{f.label}</label>)}</div></fieldset>
      <label className="block text-sm font-bold">Día habitual<select value={dia} onChange={(ev) => setDia(ev.target.value)} className={campo}><option value="">Sin indicar</option>{DIAS.map((d) => <option key={d}>{d}</option>)}</select></label>
      <Button type="submit" className="w-full bg-rubi text-blanco hover:bg-rubi/90" disabled={ocupado}>{uid ? "Guardar" : "Usar en esta sesión"}</Button>
      {!g && <Button type="button" variant="ghost" className="w-full" disabled={ocupado} onClick={() => terminar(false)}>Ahora no</Button>}
    </form>
  </Shell>;
}
