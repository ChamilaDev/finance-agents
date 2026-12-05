import { Link, useLocation } from "react-router-dom"

import { AgentGlyph, LiveDot, Meter, Num, Panel, PanelHeader, textToneClasses } from "@/components/common"
import { withAgent } from "@/components/layout/agent-link"
import { agents, automation } from "@/data/mock-data"
import { formatNumber } from "@/lib/format"
import { cn } from "@/lib/utils"

export function YourAgents({ className }: { className?: string }) {
  const { pathname, search } = useLocation()

  return (
    <Panel className={className}>
      <PanelHeader
        title="Your agents"
        action={
          <Link to="/agents" className="rounded-sm text-[12.5px] font-medium text-emerald-text hover:underline">
            Manage
          </Link>
        }
      />
      <ul>
        {agents.map((agent) => (
          <li key={agent.id} className="border-b border-line">
            <Link
              to={{ pathname, search: withAgent(search, agent.id) }}
              className="flex items-center gap-3 px-5 py-3 text-ink outline-none hover:bg-sunken focus-visible:bg-sunken"
            >
              <AgentGlyph agent={agent.id} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">
                  {agent.name} <span className="font-normal text-ink-2">· {agent.role}</span>
                </p>
                <p className="flex items-center gap-1.5 truncate text-[11.5px] leading-4 text-ink-2">
                  <LiveDot />
                  {agent.overviewLine}
                </p>
              </div>
              <Num
                className={cn(
                  "shrink-0 text-[12.5px]",
                  agent.overviewMetricTone ? textToneClasses[agent.overviewMetricTone] : "text-ink"
                )}
              >
                {agent.overviewMetric}
              </Num>
            </Link>
          </li>
        ))}
      </ul>
      <div className="px-5 py-4">
        <div className="flex items-center justify-between gap-3 text-[12.5px] leading-[18px]">
          <span className="text-ink-2">Handled without a person, 30 days</span>
          <Num className="font-semibold text-ink">{automation.handledPct}%</Num>
        </div>
        <Meter className="mt-2" value={automation.handledPct} tone="emerald" label="Handled without a person, 30 days" />
        <p className="mt-2 text-[11.5px] leading-4 text-ink-2">
          <Num>{formatNumber(automation.handled)}</Num> of <Num>{formatNumber(automation.total)}</Num> items. The other{" "}
          <Num>{automation.toTeam}</Num> came to your team.
        </p>
      </div>
    </Panel>
  )
}
