import type * as React from "react"

import { agentMeta, type AgentId } from "./agent-meta"
import { cn } from "@/lib/utils"

export type AgentGlyphSize = 20 | 28 | 34 | 44 | 48

const sizeClasses: Record<AgentGlyphSize, string> = {
  20: "size-5 rounded-xs text-[10px]",
  28: "size-7 rounded-[7px] text-xs",
  34: "size-[34px] rounded-md text-[13px]",
  44: "size-11 rounded-lg text-lg",
  48: "size-12 rounded-xl text-xl",
}

type AgentGlyphProps = Omit<React.ComponentProps<"span">, "children"> & {
  agent: AgentId
  size?: AgentGlyphSize
  /** Hide from assistive tech when the name is already shown next to it (the default). */
  decorative?: boolean
}

/** Lime square with the agent's initial (DESIGN.md §4). 34 in lists, 44 on cards, 48 in the drawer. */
export function AgentGlyph({ agent, size = 34, decorative = true, className, ...props }: AgentGlyphProps) {
  const { name, initial } = agentMeta(agent)
  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center bg-lime leading-none font-bold text-lime-ink",
        sizeClasses[size],
        className
      )}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": name })}
      {...props}
    >
      {initial}
    </span>
  )
}
