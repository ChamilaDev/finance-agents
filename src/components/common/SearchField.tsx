import type * as React from "react"
import { Search } from "lucide-react"

import { cn } from "@/lib/utils"

type SearchFieldProps = Omit<React.ComponentProps<"input">, "type"> & {
  /** Accessible name, e.g. "Search invoices". */
  label: string
}

/** 34px search box with a leading icon, used in table panel headers. */
export function SearchField({ label, className, ...props }: SearchFieldProps) {
  return (
    <label
      className={cn(
        "flex h-[34px] items-center gap-1.5 rounded-sm border border-line-strong bg-surface px-2.5 text-ink-3 transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/25",
        className
      )}
    >
      <Search className="size-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
      <span className="sr-only">{label}</span>
      <input
        type="search"
        className="w-full min-w-0 bg-transparent text-[13.5px] text-ink outline-none placeholder:text-ink-3"
        {...props}
      />
    </label>
  )
}
