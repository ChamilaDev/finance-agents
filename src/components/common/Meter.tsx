import type * as React from "react"

import { cn } from "@/lib/utils"

export type MeterTone = "ink" | "emerald" | "warn" | "neg"

const fillClasses: Record<MeterTone, string> = {
  ink: "bg-ink",
  emerald: "bg-emerald",
  warn: "bg-warn",
  neg: "bg-neg",
}

type MeterProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** 0–100. */
  value: number
  tone?: MeterTone
  /** What the meter measures, for screen readers. */
  label: string
}

/** 4px sunken track with an ink fill (emerald / warn / neg only when meaningful). */
export function Meter({ value, tone = "ink", label, className, ...props }: MeterProps) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      className={cn("h-1 overflow-hidden rounded-full bg-sunken", className)}
      {...props}
    >
      <div className={cn("h-full rounded-full", fillClasses[tone])} style={{ width: `${clamped}%` }} />
    </div>
  )
}
