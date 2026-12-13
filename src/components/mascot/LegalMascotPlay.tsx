import { useCallback } from "react";
import { attachLegalMascotPlay } from "./legalPlayController";

export function LegalMascotPlay() {
  const bindPlay = useCallback((el: HTMLSpanElement | null) => {
    if (!el) return;
    return attachLegalMascotPlay();
  }, []);

  return <span ref={bindPlay} className="hidden" aria-hidden="true" />;
}
