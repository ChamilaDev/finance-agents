import type { AgentId } from "@/lib/status"

/** The current query string with ?agent=<id> set, keeping any other params (search, filters). */
export function withAgent(search: string, id: AgentId): string {
  const params = new URLSearchParams(search)
  params.set("agent", id)
  return `?${params.toString()}`
}
