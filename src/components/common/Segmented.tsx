import type * as React from "react"

import { focusSibling, rovingIndex } from "./roving"
import { cn } from "@/lib/utils"

export type SegmentedOption<T extends string> = T | { value: T; label: React.ReactNode }

type SegmentedProps<T extends string> = {
  options: readonly SegmentedOption<T>[]
  value: T
  onValueChange: (value: T) => void
  /** Required: names the choice for screen readers, e.g. "Period". */
  "aria-label": string
  size?: "default" | "sm"
  className?: string
}

const normalise = <T extends string>(option: SegmentedOption<T>) =>
  typeof option === "string" ? { value: option, label: option } : option

/** Bordered pill group; options split by hairlines; the selected one is ink on paper. */
export function Segmented<T extends string>({
  options,
  value,
  onValueChange,
  size = "default",
  className,
  ...aria
}: SegmentedProps<T>) {
  const items = options.map(normalise)

  return (
    <div
      role="radiogroup"
      aria-label={aria["aria-label"]}
      className={cn("inline-flex shrink-0 overflow-hidden rounded-sm border border-line-strong", className)}
    >
      {items.map((item, index) => {
        const selected = item.value === value
        return (
          <button
            key={item.value}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onValueChange(item.value)}
            onKeyDown={(event) => {
              const next = rovingIndex(event, index, items.length)
              if (next === null) return
              event.preventDefault()
              onValueChange(items[next].value)
              focusSibling(event, next)
            }}
            className={cn(
              "cursor-pointer border-l border-line-strong font-medium whitespace-nowrap transition-colors outline-none first:border-l-0 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
              size === "sm" ? "px-2 py-[3px] text-[11.5px]" : "px-[11px] py-[5px] text-[12.5px] leading-[18px]",
              selected ? "bg-ink text-bg" : "text-ink-2 hover:bg-sunken hover:text-ink"
            )}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
