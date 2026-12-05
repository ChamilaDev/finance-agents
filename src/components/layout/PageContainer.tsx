import type * as React from "react"

import { cn } from "@/lib/utils"

/** Page column: max-width 1360px, centred, px-10 pt-8 pb-14, 24px gaps (DESIGN.md §3). */
export function PageContainer({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-5 pt-6 pb-14 md:px-10 md:pt-8", className)}
      {...props}
    />
  )
}
