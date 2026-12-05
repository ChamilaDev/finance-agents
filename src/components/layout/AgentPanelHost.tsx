import { useSearchParams } from "react-router-dom"

import { Sheet, SheetContent } from "@/components/ui/sheet"
import { agents as agentProfiles } from "@/data/mock-data"
import { AgentPanel } from "@/features/agents/AgentPanel"

/** Opens the agent drawer (480px right Sheet) when the URL has ?agent=<id>, over whatever page is showing. */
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
        {agent ? <AgentPanel key={agent.id} agent={agent} /> : null}
      </SheetContent>
    </Sheet>
  )
}
