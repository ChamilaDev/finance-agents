import { toast } from "sonner"

import { isAgentPaused, setAgentPaused } from "@/lib/agent-state"
import { agents, type AgentId } from "@/lib/status"

/** Pause or resume an agent and say what that means. */
export function toggleAgentPaused(id: AgentId) {
  const { name } = agents[id]
  if (isAgentPaused(id)) {
    setAgentPaused(id, false)
    toast.success(`${name} is running again.`)
  } else {
    setAgentPaused(id, true)
    toast(`${name} is paused.`, { description: "New work goes to your team until you resume it." })
  }
}
