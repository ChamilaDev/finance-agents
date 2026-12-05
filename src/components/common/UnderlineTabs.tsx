import type * as React from "react"

import { focusSibling, rovingIndex } from "./roving"
import { cn } from "@/lib/utils"

export type UnderlineTab<T extends string> = { value: T; label: React.ReactNode; count?: number }

type UnderlineTabsProps<T extends string> = {
  tabs: readonly UnderlineTab<T>[]
  value: T
  onValueChange: (value: T) => void
  "aria-label": string
  /** id of the element the tabs control, for aria-controls. */
  controls?: string
  className?: string
}

/** 20px-gap text tabs; active = ink text with a 2px ink underline; counts in mono ink-3. */
export function UnderlineTabs<T extends string>({
  tabs,
  value,
  onValueChange,
  controls,
  className,
  ...aria
}: UnderlineTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={aria["aria-label"]}
      className={cn("flex gap-5 overflow-x-auto border-b border-line", className)}
    >
      {tabs.map((tab, index) => {
        const selected = tab.value === value
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={controls}
            tabIndex={selected ? 0 : -1}
            onClick={() => onValueChange(tab.value)}
            onKeyDown={(event) => {
              const next = rovingIndex(event, index, tabs.length)
              if (next === null) return
              event.preventDefault()
              onValueChange(tabs[next].value)
              focusSibling(event, next)
            }}
            className={cn(
              "-mb-px flex shrink-0 cursor-pointer items-baseline border-b-2 py-2.5 text-[13.5px] leading-5 font-medium whitespace-nowrap transition-colors outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
              selected ? "border-ink text-ink" : "border-transparent text-ink-2 hover:text-ink"
            )}
          >
            {tab.label}
            {tab.count !== undefined ? (
              <span className="num ml-1 text-[11.5px] text-ink-3">{tab.count.toLocaleString("en-GB")}</span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
