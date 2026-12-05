/** Text tones for values, deltas and hints. */
export type TextTone = "pos" | "neg" | "warn"

export const textToneClasses: Record<TextTone, string> = {
  pos: "text-pos",
  neg: "text-neg",
  warn: "text-warn",
}
