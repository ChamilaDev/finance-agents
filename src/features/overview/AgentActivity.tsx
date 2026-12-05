import { useState } from "react"

import { AgentChip, LiveDot, Num, Panel, PanelHeader, Segmented, StatusTag } from "@/components/common"
import { agentActivity } from "@/data/mock-data"
import { cn } from "@/lib/utils"

const FILTERS = ["All", "Needs you", "Done"] as const
type Filter = (typeof FILTERS)[number]

const matches = (filter: Filter, needsYou: boolean) =>
  filter === "All" || (filter === "Needs you" ? needsYou : !needsYou)

export function AgentActivity({ className }: { className?: string }) {
  const [filter, setFilter] = useState<Filter>("All")
  const rows = agentActivity.filter((row) => matches(filter, row.needsYou === true))

  return (
    <Panel className={className}>
      <PanelHeader
        title={
          <span className="flex items-center gap-3">
            Agent activity
            <span className="flex items-center gap-1.5 text-[11.5px] leading-4 font-normal tracking-normal text-ink-2">
              <LiveDot />
              Live
            </span>
          </span>
        }
        action={<Segmented aria-label="Filter agent activity" options={FILTERS} value={filter} onValueChange={setFilter} />}
      />
      <div className="overflow-x-auto">
        <ul className="min-w-[560px]" aria-live="polite">
          {rows.map((row) => (
            <li
              key={row.action}
              className="grid grid-cols-[96px_minmax(0,1fr)_96px_104px_48px] items-center gap-3 xl:grid-cols-[96px_minmax(0,1fr)_110px_110px_64px] xl:gap-4 border-b border-line px-5 py-3.5 last:border-b-0"
            >
              <span>
                <AgentChip agent={row.agent} />
              </span>
              <div className="min-w-0">
                <p className="font-medium text-ink">{row.action}</p>
                <p className="text-[11.5px] leading-4 text-ink-2">{row.context}</p>
              </div>
              <Num className={cn("text-right", row.amount === "—" ? "text-ink-3" : "text-ink")}>
                {row.amount === "—" ? <span aria-label="No amount">—</span> : row.amount}
              </Num>
              <span>
                <StatusTag label={row.tag} />
              </span>
              <Num className="text-right text-[11.5px] text-ink-2">{row.time}</Num>
            </li>
          ))}
          {rows.length === 0 ? (
            <li className="px-5 py-10 text-center text-[12.5px] text-ink-2">Nothing here right now.</li>
          ) : null}
        </ul>
      </div>
    </Panel>
  )
}
