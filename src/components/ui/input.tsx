import * as React from "react"

import { cn } from "@/lib/utils"

// Tessera input (DESIGN.md §4): h 36, radius 6, border-line-strong, bg-surface, no shadow.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-sm border border-line-strong bg-surface px-3 text-sm text-ink transition-colors outline-none placeholder:text-ink-3 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-ink focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-sunken disabled:opacity-60 aria-invalid:border-neg aria-invalid:ring-2 aria-invalid:ring-neg/20",
        className
      )}
      {...props}
    />
  )
}

export { Input }
