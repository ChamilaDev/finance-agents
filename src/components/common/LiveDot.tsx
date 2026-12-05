import type * as React from "react"

import { cn } from "@/lib/utils"

type LiveDotProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** Accessible text, e.g. "Live". Omit when the status is written next to the dot. */
  label?: string
}

/** 7px emerald dot with a 3px emerald-soft ring (an outline, not a shadow). */
export function LiveDot({ label, className, ...props }: LiveDotProps) {
  return (
    <span
      className={cn("inline-block size-[7px] shrink-0 rounded-full bg-emerald outline-3 outline-emerald-soft", className)}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      {...props}
    />
  )
}
