// Number and money formatting. GBP, en-GB. Negatives use a real minus sign (U+2212), never a hyphen.
// Render the results in Geist Mono with tabular figures (the `.num` class / `Money` component).

export const MINUS = "−"

const gbpFormatter = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" })
const gbpWholeFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})
const numberFormatter = new Intl.NumberFormat("en-GB")

/** Swap every ASCII hyphen-minus for a real minus sign. */
export function withMinus(text: string): string {
  return text.replace(/-/g, MINUS)
}

export type GbpOptions = {
  /** Drop the pence: £1,240 rather than £1,240.00. */
  whole?: boolean
}

/** £1,240.50 · −£86.00 (or £1,240 / −£86 with `whole`). */
export function gbp(value: number, { whole = false }: GbpOptions = {}): string {
  const formatter = whole ? gbpWholeFormatter : gbpFormatter
  return withMinus(formatter.format(value))
}

const COMPACT_STEPS = [
  { size: 1e9, suffix: "B" },
  { size: 1e6, suffix: "M" },
  { size: 1e3, suffix: "K" },
] as const

/** Up to three significant figures, trailing zeros trimmed: 3.18, 968, 88, 1.2. */
function threeFigures(n: number): string {
  const digits = n >= 100 ? 0 : n >= 10 ? 1 : 2
  return String(Number(n.toFixed(digits)))
}

/** Compact KPI money: £3.18M · £968K · £88K · £412 · −£1.2M. */
export function gbpCompact(value: number): string {
  const sign = value < 0 ? MINUS : ""
  const abs = Math.abs(value)

  for (let i = 0; i < COMPACT_STEPS.length; i++) {
    const { size, suffix } = COMPACT_STEPS[i]
    if (abs < size) continue
    const scaled = threeFigures(abs / size)
    // Rounding can carry over (999,600 → "1000K"); step up to the next unit instead.
    if (Number(scaled) >= 1000 && i > 0) {
      const up = COMPACT_STEPS[i - 1]
      return `${sign}£${threeFigures(abs / up.size)}${up.suffix}`
    }
    return `${sign}£${scaled}${suffix}`
  }
  return `${sign}£${Math.round(abs)}`
}

export type SignedOptions = GbpOptions & {
  /** Use the compact form (+£174K) instead of the full amount. */
  compact?: boolean
}

/**
 * Money with an explicit direction: money in "+£1,240.00", money out "−£1,240.00", zero "£0.00".
 * Pair with `amountTone` so money in renders in `text-pos`.
 */
export function signedGbp(value: number, { compact = false, whole = false }: SignedOptions = {}): string {
  const body = compact ? gbpCompact(Math.abs(value)) : gbp(Math.abs(value), { whole })
  if (value > 0) return `+${body}`
  if (value < 0) return `${MINUS}${body}`
  return body
}

/** Tailwind class for a signed amount: money in = text-pos, money out / zero = default ink. */
export function amountTone(value: number): "text-pos" | "text-ink" {
  return value > 0 ? "text-pos" : "text-ink"
}

/** Plain grouped number with a real minus: 1,140 · −42. */
export function formatNumber(value: number): string {
  return withMinus(numberFormatter.format(value))
}

/** Percentage from a 0–100 value: 93.8% · −0.6%. */
export function percent(value: number, digits = 1): string {
  return withMinus(`${value.toFixed(digits)}%`)
}
