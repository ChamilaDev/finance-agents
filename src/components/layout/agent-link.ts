import { useLocation, type To } from "react-router-dom"

import type { AgentId } from "@/lib/status"

/** The current query string with ?agent=<id> set, keeping any other params (search, filters). */
export function withAgent(search: string, id: AgentId): string {
  const params = new URLSearchParams(search)
  params.set("agent", id)
  return `?${params.toString()}`
}

/** Returns a function giving the link that opens an agent's panel over the current page. */
export function useAgentLink(): (id: AgentId) => To {
  const { pathname, search } = useLocation()
  return (id) => ({ pathname, search: withAgent(search, id) })
}
