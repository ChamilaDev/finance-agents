import { useId } from "react"
import { Link } from "react-router-dom"
import { toast } from "sonner"

import { toggleAgentPaused } from "./agent-actions"
import { AgentGlyph, AgentStatus, Eyebrow, Meter, Num } from "@/components/common"
import { Button } from "@/components/ui/button"
import { SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { agentDetails } from "@/data/agent-details"
import { agentRecent, type Agent } from "@/data/mock-data"
import { setAgentPermission, useAgentPaused, useAgentState } from "@/lib/agent-state"

const startsWithNumber = (text: string) => /^[\d£+−-]/.test(text)

/** Contents of the agent drawer (AgentPanel.dc.html). Rendered inside a right Sheet by AgentPanelHost. */
export function AgentPanel({ agent }: { agent: Agent }) {
  const detail = agentDetails[agent.id]
  const paused = useAgentPaused(agent.id)
  const permissions = useAgentState().permissions[agent.id]
  const recent = agentRecent[agent.id]
  const switchId = useId()

  const definitions = [
    { term: "Watching", value: detail.watching, mono: startsWithNumber(detail.watching) },
    { term: "Actions today", value: detail.actionsToday, mono: startsWithNumber(detail.actionsToday) },
    { term: "Last run", value: paused ? "Paused" : detail.lastRun, mono: false },
    { term: "Reads from", value: detail.readsFrom, mono: false },
  ]

  return (
    <>
      <SheetHeader className="flex-row items-start gap-3.5 p-6 pr-16">
        <AgentGlyph agent={agent.id} size={48} />
        <div className="min-w-0 flex-1">
          <SheetTitle>{agent.name}</SheetTitle>
          <SheetDescription className="text-[12.5px] leading-[18px]">
            {agent.role} agent · since {agent.since}
          </SheetDescription>
          <AgentStatus agent={agent.id} className="mt-1.5" />
        </div>
      </SheetHeader>

      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-6">
        <p>{detail.description}</p>

        {agent.coverage !== undefined ? (
          <div>
            <div className="flex items-center justify-between text-[12.5px]">
              <Eyebrow as="span">Coverage</Eyebrow>
              <Num className="font-semibold text-ink">{agent.coverage}%</Num>
            </div>
            <Meter className="mt-2" value={agent.coverage} tone="emerald" label={`${agent.name} coverage`} />
            {agent.coverageNote ? (
              <p className="mt-1.5 text-[11.5px] leading-4 text-ink-2">{agent.coverageNote}</p>
            ) : null}
          </div>
        ) : null}

        <dl className="grid grid-cols-[auto_minmax(0,1fr)] rounded-md bg-sunken px-4 py-1 text-[12.5px] leading-[18px]">
          {definitions.map((row, index) => {
            const last = index === definitions.length - 1
            const rule = last ? "" : " border-b border-line"
            return (
              <div key={row.term} className="contents">
                <dt className={`py-2.5 pr-4 text-ink-2${rule}`}>{row.term}</dt>
                <dd className={`py-2.5 text-right text-ink${row.mono ? " num" : ""}${rule}`}>{row.value}</dd>
              </div>
            )
          })}
        </dl>

        <section aria-labelledby={`${switchId}-title`}>
          <Eyebrow as="h3" id={`${switchId}-title`} className="mb-2.5">
            What {agent.name} can do without asking
          </Eyebrow>
          <ul className="flex flex-col gap-3">
            {detail.permissions.map((permission, index) => {
              const id = `${switchId}-${index}`
              const on = permissions[index] ?? permission.on
              return (
                <li key={permission.label} className="flex items-center justify-between gap-4">
                  <label htmlFor={id} className="cursor-pointer text-[12.5px] leading-[18px]">
                    {permission.label}
                  </label>
                  <Switch
                    id={id}
                    checked={on}
                    onCheckedChange={(next) => {
                      setAgentPermission(agent.id, index, next)
                      toast(next ? `${agent.name} can now do this without asking.` : `${agent.name} will ask first.`, {
                        description: permission.label,
                      })
                    }}
                  />
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-labelledby={`${switchId}-recent`}>
          <Eyebrow as="h3" id={`${switchId}-recent`} className="mb-1.5">
            Recent
          </Eyebrow>
          <ul>
            {recent.map((item) => (
              <li key={item.title} className="flex justify-between gap-3 border-b border-line py-2.5 last:border-b-0">
                <div className="min-w-0">
                  <p className="text-[12.5px] leading-[18px] font-medium text-ink">{item.title}</p>
                  <p className="text-[11.5px] leading-4 text-ink-2">{item.context}</p>
                </div>
                <span className="shrink-0 text-[11.5px] leading-4 whitespace-nowrap text-ink-2">{item.time}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <SheetFooter className="mt-0 flex-row flex-wrap items-center gap-2 px-6 py-4">
        <Button variant="line" onClick={() => toggleAgentPaused(agent.id)}>
          {paused ? `Resume ${agent.name}` : `Pause ${agent.name}`}
        </Button>
        <Button asChild variant="text">
          <Link to={`/ledger?agent=${agent.id}`}>Full activity log</Link>
        </Button>
        <span className="ml-auto text-[11.5px] leading-4 text-ink-2">
          {paused ? "Work is going to your team." : "Pausing sends work to your team."}
        </span>
      </SheetFooter>
    </>
  )
}
