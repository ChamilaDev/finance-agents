import { agents, type AgentId } from "@/lib/status"

export type { AgentId }

/** Name, initial and role for an agent id. */
export function agentMeta(id: AgentId) {
  return agents[id]
}
