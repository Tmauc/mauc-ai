import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "mascot-view": DetailedHTMLProps<
        HTMLAttributes<HTMLElement> & {
          skin?: string;
          form?: string;
          clip?: string;
          facing?: "left" | "right";
          interactive?: "true" | "false";
          motion?: "always" | "auto";
          paused?: boolean;
          src?: string;
        },
        HTMLElement
      >;
    }
  }
}

export {};
