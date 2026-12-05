import { Link } from "react-router-dom"

import { toggleAgentPaused } from "./agent-actions"
import { AgentGlyph, AgentStatus, StatusTag } from "@/components/common"
import { useAgentLink } from "@/components/layout/agent-link"
import { Button } from "@/components/ui/button"
import type { Agent } from "@/data/mock-data"
import { useAgentPaused } from "@/lib/agent-state"

export function AgentCard({ agent }: { agent: Agent }) {
  const paused = useAgentPaused(agent.id)
  const agentLink = useAgentLink()

  return (
    <article
      aria-labelledby={`agent-card-${agent.id}`}
      className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-5"
    >
      <div className="flex items-start gap-3">
        <AgentGlyph agent={agent.id} size={44} />
        <div className="min-w-0 flex-1">
          <h2 id={`agent-card-${agent.id}`}>{agent.name}</h2>
          <p className="text-[12.5px] leading-[18px] text-ink-2">{agent.role} agent</p>
        </div>
        <AgentStatus agent={agent.id} className="mt-1 shrink-0" />
      </div>
      <p className="text-[12.5px] leading-[18px]">{agent.description}</p>
      <dl className="grid grid-cols-3 gap-3 rounded-md bg-sunken px-3.5 py-3">
        {agent.stats.map((stat) => (
          <div key={stat.label} className="min-w-0">
            <dt className="truncate text-[11.5px] leading-4 text-ink-2">{stat.label}</dt>
            <dd className="num mt-0.5 truncate font-medium text-ink">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto flex items-center justify-between gap-2">
        <StatusTag label={agent.autonomy} />
        <div className="flex items-center gap-1">
          <Button size="sm" variant="text" onClick={() => toggleAgentPaused(agent.id)} aria-label={`${paused ? "Resume" : "Pause"} ${agent.name}`}>
            {paused ? "Resume" : "Pause"}
          </Button>
          <Button asChild size="sm" variant="line">
            <Link to={agentLink(agent.id)} aria-label={`Open ${agent.name}`}>
              Open
            </Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
