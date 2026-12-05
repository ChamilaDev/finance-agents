import type * as React from "react"

import { agentMeta, type AgentId } from "./agent-meta"
import { cn } from "@/lib/utils"

type AgentChipProps = Omit<React.ComponentProps<"span">, "children"> & {
  agent: AgentId
  /** Show only the initial circle (keeps the name for screen readers). */
  compact?: boolean
}

/** Lime pill marking something an agent did (DESIGN.md §4). */
export function AgentChip({ agent, compact = false, className, ...props }: AgentChipProps) {
  const { name, initial } = agentMeta(agent)
  return (
    <span
      className={cn(
        "inline-flex h-[22px] shrink-0 items-center gap-1.5 rounded-full bg-lime text-[11.5px] leading-none font-semibold whitespace-nowrap text-lime-ink",
        compact ? "w-[22px] justify-center" : "pr-2 pl-[3px]",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="grid size-4 place-items-center rounded-full bg-lime-ink text-[9px] leading-none font-bold text-lime"
      >
        {initial}
      </span>
      {compact ? <span className="sr-only">{name}</span> : name}
    </span>
  )
}
