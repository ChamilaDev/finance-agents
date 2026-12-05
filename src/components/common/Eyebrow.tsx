import type * as React from "react"

import { cn } from "@/lib/utils"

type EyebrowProps = React.HTMLAttributes<HTMLElement> & {
  as?: "p" | "span" | "div" | "h2" | "h3"
}

/** 11px / 600 / uppercase / +0.08em label in ink-3: above titles, KPI labels and small sections. */
export function Eyebrow({ as: Comp = "p", className, ...props }: EyebrowProps) {
  return <Comp className={cn("eyebrow", className)} {...props} />
}
