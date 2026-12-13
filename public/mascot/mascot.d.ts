// Public types of the standalone `mascot.js` (<mascot-view>, <mascot-stage>), with no dependency on
// the engine's packages: copy this file next to mascot.js. elements.ts implements it (checked by tsc).

/** Details of the events a <mascot-view> dispatches. `instance` is the engine's live mascot. */
export interface MascotViewEventDetails {
  /** The mascot is loaded and plays. */
  "mascot-ready": { readonly instance: unknown };
  /** A clip event crossed (e.g. "land"); `state` is the machine state at that time. */
  "mascot-event": {
    readonly instance: unknown;
    readonly name: string;
    readonly clip: string;
    readonly state: string | null;
  };
  /** The state machine changed state (e.g. idle -> tap). */
  "mascot-state": {
    readonly instance: unknown;
    readonly from: string | null;
    readonly to: string | null;
    readonly clip: string;
  };
  /** Loading failed (bundle, skin, WebGL): the poster stays. */
  "mascot-error": { readonly instance?: unknown; readonly error: unknown };
}

export type MascotViewEventMap = {
  [K in keyof MascotViewEventDetails]: CustomEvent<MascotViewEventDetails[K]>;
};

/**
 * `<mascot-view>`: one mascot, fitted into the element, on a transparent background.
 *
 * Attributes: `src` (bundle URL, defaults to the bundle exported with mascot.js), `form`, `skin`,
 * `clip` (a state or clip to play, e.g. "idle"), `facing` ("right" | "left"), `paused` (boolean),
 * `interactive="false"` (a click no longer sends "tap"), `motion="always"` (animate even when the
 * visitor prefers reduced motion; otherwise only the poster shows), `follow="pointer"` (also on the
 * stage: the mascot flies after the pointer and lands on it, when its skin paints a flight; inside a
 * <mascot-stage> it may fly over the whole page, alone it stays within its own box).
 */
export interface MascotViewElement extends HTMLElement {
  /** Sends a trigger to the state machine (e.g. "tap", "joy", "surprise"); queued until the mascot exists. */
  trigger(name: string): void;
  /** Plays a state or a clip (e.g. "idle", "joy"); queued until the mascot exists. */
  play(name: string): void;
  /** Flies to a point of the page (client px) and lands there, when the skin paints a flight. */
  follow(clientX: number, clientY: number): void;
  /** Stops following: the mascot lands where it is. */
  stopFollowing(): void;
  /** Current state of the state machine (null before it is ready). */
  readonly state: string | null;

  addEventListener<K extends keyof MascotViewEventMap>(
    type: K,
    listener: (this: MascotViewElement, event: MascotViewEventMap[K]) => void,
    options?: boolean | AddEventListenerOptions,
  ): void;
  addEventListener(
    type: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | AddEventListenerOptions,
  ): void;
  removeEventListener<K extends keyof MascotViewEventMap>(
    type: K,
    listener: (this: MascotViewElement, event: MascotViewEventMap[K]) => void,
    options?: boolean | EventListenerOptions,
  ): void;
  removeEventListener(
    type: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | EventListenerOptions,
  ): void;
}

/** `<mascot-stage src>`: one viewport-sized canvas shared by every <mascot-view> inside it. */
export type MascotStageElement = HTMLElement;

declare global {
  interface HTMLElementTagNameMap {
    "mascot-view": MascotViewElement;
    "mascot-stage": MascotStageElement;
  }
}
