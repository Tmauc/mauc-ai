import { describe, expect, it } from "vitest";
import { detectMessageLocale } from "../../src/lib/agent/intent";

describe("detectMessageLocale", () => {
  it("does not mistake words shared by French and Spanish", () => {
    expect(detectMessageLocale("Es-tu disponible pour une mission freelance ?", "en")).toBe("fr");
    expect(detectMessageLocale("Thomas disponible ?", "fr")).toBe("fr");
    expect(detectMessageLocale("¿Está disponible Thomas?", "en")).toBe("es");
  });
});
