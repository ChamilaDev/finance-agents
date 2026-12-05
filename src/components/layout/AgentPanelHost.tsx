import { useSearchParams } from "react-router-dom"

import { AgentGlyph, LiveDot, Meter } from "@/components/common"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { agents as agentProfiles } from "@/data/mock-data"

/**
 * Opens the agent drawer when the URL has ?agent=<id>, over whatever page is showing.
 * Placeholder content until screen 3 (AgentPanel.dc.html) is built.
 */
export function AgentPanelHost() {
  const [searchParams, setSearchParams] = useSearchParams()
  const agentId = searchParams.get("agent")
  const agent = agentProfiles.find((profile) => profile.id === agentId)

  const close = () => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        next.delete("agent")
        return next
      },
      { replace: true }
    )
  }

  return (
    <Sheet open={agent !== undefined} onOpenChange={(open) => (open ? undefined : close())}>
      <SheetContent side="right">
        {agent ? (
          <>
            <SheetHeader className="flex-row items-center gap-3.5 pr-16">
              <AgentGlyph agent={agent.id} size={48} />
              <div className="min-w-0">
                <SheetTitle>{agent.name}</SheetTitle>
                <SheetDescription>
                  {agent.role} · since {agent.since}
                </SheetDescription>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] leading-4 font-semibold text-emerald-text">
                  <LiveDot />
                  {agent.status}
                </p>
              </div>
            </SheetHeader>
            <div className="flex flex-col gap-5 overflow-y-auto px-6 py-5">
              <p>{agent.description}</p>
              {agent.coverage !== undefined ? (
                <div>
                  <div className="flex justify-between text-[12.5px]">
                    <span>Coverage</span>
                    <span className="num">{agent.coverage}%</span>
                  </div>
                  <Meter className="mt-1.5" value={agent.coverage} tone="emerald" label={`${agent.name} coverage`} />
                </div>
              ) : null}
              <p className="rounded-md bg-sunken px-3.5 py-3 text-[12.5px] text-ink-2">
                The full agent panel (permissions, recent actions, pause) is coming with screen 3.
              </p>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
