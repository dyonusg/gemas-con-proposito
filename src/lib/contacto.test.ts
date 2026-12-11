import { describe, expect, it } from "vitest";

import { EMAIL_CONTACTO, mailtoContacto } from "./contacto";

describe("contacto", () => {
  it("usa el correo público de Gemas, sin marcadores pendientes", () => {
    expect(EMAIL_CONTACTO).toBe("hola@gemasconproposito.com");
    expect(EMAIL_CONTACTO).not.toMatch(/pendiente/i);
  });

  it("construye el enlace de correo con y sin asunto", () => {
    expect(mailtoContacto()).toBe("mailto:hola@gemasconproposito.com");
    expect(mailtoContacto("Centro fundador Gemas")).toBe(
      "mailto:hola@gemasconproposito.com?subject=Centro%20fundador%20Gemas",
    );
  });
});
