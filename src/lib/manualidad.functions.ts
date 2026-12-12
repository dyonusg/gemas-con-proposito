import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { contextoManualidad, esIdea, type IdeaManualidad } from "./manualidad";

const Entrada = z.object({ virtud: z.string().min(1).max(80), explicacion: z.string().max(1500).optional(), edades: z.array(z.enum(["5-6", "7-8", "9-11"])).max(3).default([]), base: z.string().max(6000).optional(), evitar: z.array(z.string().max(120)).max(20).optional() });

export const idearManualidad = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => Entrada.parse(d))
  .handler(async ({ data }): Promise<{ idea: IdeaManualidad } | { error: string }> => {
    const { streamResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    const evitar = data.evitar?.length ? `No repitas estas ideas: ${data.evitar.join("; ")}.` : "";
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        reasoning: { effort: "low" },
        instructions: "Eres una educadora que propone manualidades sencillas para grupos de niñas y niños de 5 a 11 años. Escribe en español de España, con frases cortas y cálidas. Materiales baratos y fáciles de encontrar en casa o en una papelería; nada peligroso (sin cúter, fuego ni pegamento caliente). Entre 4 y 7 pasos, que se puedan hacer en 20-30 minutos. No incluyas nombres de personas, oraciones ni referencias religiosas. Explica en 2-3 frases cómo la manualidad ayuda a los peques a vivir y recordar la cualidad.",
        input: `Cualidad de la sesión: ${data.virtud}. ${data.explicacion ? `Qué significa: ${data.explicacion}` : ""} ${contextoManualidad(data.edades, data.base)} Propón una manualidad original y distinta cada vez. ${evitar}`,
        text: { format: { type: "json_schema", name: "manualidad", strict: true, schema: {
          type: "object", additionalProperties: false, required: ["titulo", "materiales", "pasos", "como_refuerza"],
          properties: { titulo: { type: "string" }, materiales: { type: "array", items: { type: "string" } }, pasos: { type: "array", items: { type: "string" } }, como_refuerza: { type: "string" } },
        } } },
      });
      let texto = "";
      for await (const ev of stream) if (ev.type === "response.output_text.delta") texto += ev.delta;
      const idea: unknown = JSON.parse(texto);
      if (!esIdea(idea)) return { error: "La idea no ha llegado completa. Prueba otra vez." };
      return { idea };
    } catch (error) {
      if (error instanceof GatewayError) {
        console.error("idearManualidad", error.code, error.ids);
        if (error.httpStatus === 429) return { error: "Hay muchas peticiones ahora mismo. Espera un momento y prueba otra vez." };
        if (error.httpStatus === 402) return { error: "Las ideas con IA no están disponibles ahora mismo." };
      } else console.error("idearManualidad", error);
      return { error: "No hemos podido crear una idea. Prueba otra vez." };
    }
  });
