// Tessera status tones. Copy to src/lib/status.ts.
// StatusTag = outlined, faintly tinted, 5px square marker, 5px radius, 11.5px/500 text.

export type Tone = "pos" | "neg" | "warn" | "violet" | "blue" | "mute";

export const toneClasses: Record<Tone, string> = {
  pos: "text-s-pos bg-s-pos-bg border-s-pos/35",
  neg: "text-s-neg bg-s-neg-bg border-s-neg/35",
  warn: "text-s-warn bg-s-warn-bg border-s-warn/35",
  violet: "text-s-violet bg-s-violet-bg border-s-violet/35",
  blue: "text-s-blue bg-s-blue-bg border-s-blue/35",
  mute: "text-s-mute bg-s-mute-bg border-s-mute/30",
};

// One map for every status word used in the product, so a label always gets the same tone.
export const statusTone: Record<string, Tone> = {
  // invoices
  Open: "blue", Overdue: "warn", Paid: "pos", Draft: "mute", Approved: "pos", "On hold": "violet",
  // expenses
  Flagged: "neg", Review: "warn", "Receipt due": "warn", Rejected: "mute", Coded: "mute", Done: "pos",
  // payments
  Waiting: "violet", Scheduled: "blue", Held: "neg", Settled: "pos", Matched: "pos", Updated: "mute",
  // risk
  Blocked: "violet", Cleared: "pos",
  // agents / autonomy
  "Acts alone": "pos", "Advises only": "blue", "Asks above £2,500": "violet", "Holds, never pays": "warn",
  // misc
  Approval: "violet", Forecast: "blue", New: "warn", "No sign-up": "pos",
};

export const toneFor = (label: string): Tone => statusTone[label] ?? "mute";

export type AgentId = "iris" | "milo" | "nova" | "otto" | "vera";
export const agents: Record<AgentId, { name: string; initial: string; role: string }> = {
  iris: { name: "Iris", initial: "I", role: "Receivables" },
  milo: { name: "Milo", initial: "M", role: "Spend" },
  nova: { name: "Nova", initial: "N", role: "Cash" },
  otto: { name: "Otto", initial: "O", role: "Payables" },
  vera: { name: "Vera", initial: "V", role: "Risk" },
};
