import type * as React from "react"

import { amountTone, gbp, gbpCompact, signedGbp } from "@/lib/format"
import { cn } from "@/lib/utils"

type MoneyProps = Omit<React.ComponentProps<"span">, "children"> & {
  amount: number
  /** Show direction: money in "+£…" in text-pos, money out "−£…" in ink. */
  signed?: boolean
  /** Compact form: £3.18M, £968K. */
  compact?: boolean
  /** Drop the pence. */
  whole?: boolean
}

/** Money in Geist Mono with tabular figures. Negatives always use a real minus sign. */
export function Money({ amount, signed = false, compact = false, whole = false, className, ...props }: MoneyProps) {
  const text = signed
    ? signedGbp(amount, { compact, whole })
    : compact
      ? gbpCompact(amount)
      : gbp(amount, { whole })
  return (
    <span className={cn("num whitespace-nowrap", signed && amountTone(amount), className)} {...props}>
      {text}
    </span>
  )
}

/** Any other number, ID or date-as-number in Geist Mono with tabular figures. */
export function Num({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("num", className)} {...props} />
}
