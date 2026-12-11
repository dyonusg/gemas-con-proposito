const BASE = "https://gemas-con-proposito.lovable.app";
export function cabecera(ruta: string, titulo: string, desc: string) {
  const t = `${titulo} · Gemas`;
  return {
    meta: [
      { title: t }, { name: "description", content: desc },
      { property: "og:title", content: t }, { property: "og:description", content: desc },
      { property: "og:url", content: `${BASE}${ruta}` },
    ],
    links: [{ rel: "canonical", href: `${BASE}${ruta}` }],
  };
}
