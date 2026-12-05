import type * as React from "react"

import { cn } from "@/lib/utils"
import { toneClasses, toneFor, type Tone } from "@/lib/status"

type StatusTagProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** The status word. Its tone comes from `statusTone` unless `tone` overrides it. */
  label: string
  tone?: Tone
}

/** Outlined, faintly tinted status tag with a 5px square marker (DESIGN.md §4). */
export function StatusTag({ label, tone, className, ...props }: StatusTagProps) {
  return (
    <span
      className={cn(
        "inline-flex h-[22px] shrink-0 items-center gap-1.5 rounded-xs border px-2 text-[11.5px] leading-none font-medium whitespace-nowrap",
        toneClasses[tone ?? toneFor(label)],
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className="size-[5px] shrink-0 rounded-[1px] bg-current" />
      {label}
    </span>
  )
}
