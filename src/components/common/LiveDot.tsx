import type * as React from "react"

import { cn } from "@/lib/utils"

type LiveDotProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** Accessible text, e.g. "Live". Omit when the status is written next to the dot. */
  label?: string
  /** Grey dot for a paused agent. */
  paused?: boolean
}

/** 7px emerald dot with a 3px emerald-soft ring (an outline, not a shadow); grey when paused. */
export function LiveDot({ label, paused = false, className, ...props }: LiveDotProps) {
  return (
    <span
      className={cn(
        "inline-block size-[7px] shrink-0 rounded-full outline-3",
        paused ? "bg-ink-3 outline-sunken" : "bg-emerald outline-emerald-soft",
        className
      )}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      {...props}
    />
  )
}
