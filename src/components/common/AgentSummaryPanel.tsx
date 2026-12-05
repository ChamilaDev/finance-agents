import type * as React from "react"
import { Link } from "react-router-dom"

import { AgentGlyph } from "./AgentGlyph"
import { AgentNote } from "./AgentNote"
import { LiveDot } from "./LiveDot"
import { Panel } from "./Panel"
import { agentMeta, type AgentId } from "./agent-meta"
import { Button } from "@/components/ui/button"
import { agents as agentProfiles } from "@/data/mock-data"
import { cn } from "@/lib/utils"

type AgentSummaryPanelProps = Omit<React.ComponentProps<"section">, "children"> & {
  agent: AgentId
  /** Live status next to the dot. Defaults to the agent's status in the mock data. */
  status?: string
  note: React.ReactNode
  noteUpdated?: string
  recent: readonly { text: React.ReactNode; time: string }[]
  /** Exactly three cells read best; more or fewer still work. */
  stats: readonly { label: string; value: React.ReactNode }[]
  /** Extra content under the stats. */
  children?: React.ReactNode
}

/** Agent panel used on Invoices, Expenses, Cash, Payments and Risk: glyph header, note, recent actions, stats. */
export function AgentSummaryPanel({
  agent,
  status,
  note,
  noteUpdated,
  recent,
  stats,
  children,
  className,
  ...props
}: AgentSummaryPanelProps) {
  const { name } = agentMeta(agent)
  const liveStatus = status ?? agentProfiles.find((profile) => profile.id === agent)?.status ?? "Watching"

  return (
    <Panel className={cn("flex flex-col", className)} aria-label={`${name}, agent summary`} {...props}>
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <AgentGlyph agent={agent} size={28} />
          <div className="min-w-0">
            <h3>{name}</h3>
            <p className="flex items-center gap-1.5 text-[11.5px] leading-4 font-semibold text-emerald-text">
              <LiveDot />
              {liveStatus}
            </p>
          </div>
        </div>
        <Button asChild variant="line" size="sm">
          <Link to={{ search: `?agent=${agent}` }}>Open agent</Link>
        </Button>
      </div>

      <div className="px-5 py-4">
        <AgentNote agent={agent} showChip={false} updated={noteUpdated}>
          {note}
        </AgentNote>
      </div>

      {recent.length > 0 ? (
        <ul className="px-5" aria-label={`What ${name} did recently`}>
          {recent.map((item, index) => (
            <li
              key={index}
              className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 text-[12.5px] leading-[18px] last:border-b-0"
            >
              <span className="min-w-0">{item.text}</span>
              <span className="shrink-0 text-[11.5px] leading-4 whitespace-nowrap text-ink-2">{item.time}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {stats.length > 0 ? (
        <dl
          className="mt-2 grid divide-x divide-line border-t border-line"
          style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="min-w-0 px-5 py-3">
              <dt className="truncate text-[11.5px] leading-4 text-ink-2">{stat.label}</dt>
              <dd className="num truncate font-medium text-ink">{stat.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {children}
    </Panel>
  )
}
