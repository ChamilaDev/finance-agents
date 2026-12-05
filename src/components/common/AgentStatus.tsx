import type * as React from "react"

import { LiveDot } from "./LiveDot"
import type { AgentId } from "./agent-meta"
import { agents as agentProfiles } from "@/data/mock-data"
import { useAgentPaused } from "@/lib/agent-state"
import { cn } from "@/lib/utils"

type AgentStatusProps = Omit<React.ComponentProps<"p">, "children"> & {
  agent: AgentId
  /** Text next to the dot. Defaults to the agent's status ("Watching", "Forecasting"…). */
  label?: React.ReactNode
  /** "status": emerald, semibold (headers, cards) · "line": muted body text (lists). */
  variant?: "status" | "line"
  as?: "p" | "span"
}

/** Live dot + status for an agent. Turns grey and reads "Paused" while the agent is paused. */
export function AgentStatus({ agent, label, variant = "status", as: Comp = "p", className, ...props }: AgentStatusProps) {
  const paused = useAgentPaused(agent)
  const text = paused ? "Paused" : (label ?? agentProfiles.find((profile) => profile.id === agent)?.status ?? "Watching")
  return (
    <Comp
      className={cn(
        "flex min-w-0 items-center gap-1.5 text-[11.5px] leading-4",
        variant === "status" && "font-semibold",
        paused ? "text-ink-3" : variant === "status" ? "text-emerald-text" : "text-ink-2",
        className
      )}
      {...props}
    >
      <LiveDot paused={paused} />
      <span className="truncate">{text}</span>
    </Comp>
  )
}
