import type * as React from "react"

import { Eyebrow } from "./Eyebrow"
import { textToneClasses, type TextTone } from "./tone"
import { cn } from "@/lib/utils"

export type Kpi = {
  label: string
  /** Pre-formatted value, e.g. "£3.18M" or "93.8%". */
  value: string
  valueTone?: TextTone
  /** Coloured figure at the start of the hint line, e.g. "+5.2%". */
  deltaText?: string
  deltaTone?: TextTone
  hint?: string
  hintTone?: TextTone
}

type KpiStripProps = Omit<React.ComponentProps<"section">, "children"> & {
  items: readonly Kpi[]
}

/**
 * One panel split into equal columns by 1px vertical hairlines (not separate cards).
 * Stacks with horizontal hairlines below 768px.
 */
export function KpiStrip({ items, className, style, ...props }: KpiStripProps) {
  return (
    <section
      className={cn(
        "flex flex-col divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface md:grid md:divide-x md:divide-y-0",
        className
      )}
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`, ...style }}
      {...props}
    >
      {items.map((kpi) => (
        <div key={kpi.label} className="min-w-0 px-5 py-4">
          <Eyebrow className="truncate">{kpi.label}</Eyebrow>
          <p
            className={cn(
              "num mt-2 truncate text-[30px] leading-9 font-medium tracking-[-0.03em]",
              kpi.valueTone ? textToneClasses[kpi.valueTone] : "text-ink"
            )}
          >
            {kpi.value}
          </p>
          {kpi.deltaText || kpi.hint ? (
            <p className="mt-1 truncate text-[12.5px] leading-[18px]">
              {kpi.deltaText ? (
                <span className={cn("num", kpi.deltaTone ? textToneClasses[kpi.deltaTone] : "text-ink")}>
                  {kpi.deltaText}
                </span>
              ) : null}
              {kpi.deltaText && kpi.hint ? " " : null}
              {kpi.hint ? (
                <span className={kpi.hintTone ? textToneClasses[kpi.hintTone] : "text-ink-2"}>{kpi.hint}</span>
              ) : null}
            </p>
          ) : null}
        </div>
      ))}
    </section>
  )
}
