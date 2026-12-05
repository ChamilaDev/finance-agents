import type * as React from "react"

import { AgentChip } from "./AgentChip"
import type { AgentId } from "./agent-meta"
import { cn } from "@/lib/utils"

type AgentNoteProps = Omit<React.ComponentProps<"div">, "children"> & {
  agent: AgentId
  /** The plain-English summary, in the agent's first-person voice. */
  children: React.ReactNode
  /** Small buttons under the text (use size="sm"). */
  actions?: React.ReactNode
  /** Shown as "Updated {updated}", e.g. "9 min ago". */
  updated?: string
  /** Hide the chip when the agent is already named nearby (e.g. inside AgentSummaryPanel). */
  showChip?: boolean
}

/** Dashed note box where an agent explains what it found (DESIGN.md §4). */
export function AgentNote({ agent, children, actions, updated, showChip = true, className, ...props }: AgentNoteProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-3.5 rounded-md border border-dashed border-line-strong px-4 py-3.5",
        !showChip && "px-3.5 py-3",
        className
      )}
      {...props}
    >
      {showChip ? <AgentChip agent={agent} className="mt-px" /> : null}
      <div className="min-w-0 flex-1">
        <div className={cn("text-ink", showChip ? "text-sm" : "text-[12.5px] leading-[18px]")}>{children}</div>
        {actions || updated ? (
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            {actions}
            {updated ? <span className="ml-auto text-[11.5px] leading-4 text-ink-2">Updated {updated}</span> : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}
