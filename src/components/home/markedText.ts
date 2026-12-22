export interface TextSegment {
  readonly text: string;
  readonly marked: boolean;
}

/** Splits "plain [marked] plain": translations put square brackets around the words to mark. */
export function splitMarkedText(source: string): readonly TextSegment[] {
  return source.split(/[[\]]/).map((text, idx) => ({ text, marked: idx % 2 === 1 }));
}
