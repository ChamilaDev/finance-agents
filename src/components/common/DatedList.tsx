import type * as React from "react"

import { Num } from "./Money"
import { cn } from "@/lib/utils"

export type DatedItem = {
  key: string
  date: string
  title: React.ReactNode
  detail?: React.ReactNode
  /** Right-hand figure, already formatted (use Money). */
  value: React.ReactNode
}

/** 56px date column, title + detail, figure on the right; rows split by hairlines. */
export function DatedList({ items, className, ...props }: Omit<React.ComponentProps<"ul">, "children"> & { items: readonly DatedItem[] }) {
  return (
    <ul className={cn("px-5", className)} {...props}>
      {items.map((item) => (
        <li
          key={item.key}
          className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-baseline gap-3 border-b border-line py-2.5 last:border-b-0"
        >
          <Num className="text-[11.5px] leading-4 text-ink-2">{item.date}</Num>
          <div className="min-w-0">
            <p className="text-[13px] leading-5 font-medium text-ink">{item.title}</p>
            {item.detail ? <div className="text-[11.5px] leading-4 text-ink-2">{item.detail}</div> : null}
          </div>
          <div className="text-[13px] leading-5">{item.value}</div>
        </li>
      ))}
    </ul>
  )
}
