import type * as React from "react"

import { cn } from "@/lib/utils"

/** Surface panel: hairline border, 10px radius, no shadow. */
export function Panel({ className, ...props }: React.ComponentProps<"section">) {
  return <section className={cn("min-w-0 rounded-lg border border-line bg-surface", className)} {...props} />
}

type PanelHeaderProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  subtitle?: React.ReactNode
  /** A control or link on the right. */
  action?: React.ReactNode
  /** Bottom hairline (default true). */
  bordered?: boolean
  /** Heading level for the title (default h2). */
  as?: "h2" | "h3"
}

/** px-5 py-3.5 header: title + muted subtitle on the left, a control on the right. */
export function PanelHeader({
  title,
  subtitle,
  action,
  bordered = true,
  as: Heading = "h2",
  className,
  ...props
}: PanelHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 px-5 py-3.5",
        bordered && "border-b border-line",
        className
      )}
      {...props}
    >
      <div className="min-w-0">
        <Heading>{title}</Heading>
        {subtitle ? <p className="text-[12.5px] leading-[18px] text-ink-2">{subtitle}</p> : null}
      </div>
      {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
    </div>
  )
}
