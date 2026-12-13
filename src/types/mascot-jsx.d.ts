import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "mascot-stage": DetailedHTMLProps<
        HTMLAttributes<HTMLElement> & {
          src?: string;
          follow?: "pointer";
        },
        HTMLElement
      >;
      "mascot-view": DetailedHTMLProps<
        HTMLAttributes<HTMLElement> & {
          skin?: string;
          form?: string;
          clip?: string;
          facing?: "left" | "right";
          interactive?: "true" | "false";
          motion?: "always" | "auto";
          follow?: "pointer";
          paused?: boolean;
          src?: string;
        },
        HTMLElement
      >;
    }
  }
}

export {};
