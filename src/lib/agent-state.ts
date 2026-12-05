// Front-end-only agent state: which agents are paused and their "can do without asking" switches.
// A tiny external store so every component (sidebar, cards, panels) sees the same state.
import { useSyncExternalStore } from "react"

import { agentDetails } from "@/data/agent-details"
import { agents, type AgentId } from "@/lib/status"

type AgentState = {
  paused: ReadonlySet<AgentId>
  permissions: Readonly<Record<AgentId, readonly boolean[]>>
}

const AGENT_IDS = Object.keys(agents) as AgentId[]

let state: AgentState = {
  paused: new Set(),
  permissions: Object.fromEntries(
    AGENT_IDS.map((id) => [id, agentDetails[id].permissions.map((permission) => permission.on)])
  ) as Record<AgentId, boolean[]>,
}

const listeners = new Set<() => void>()

function update(next: AgentState) {
  state = next
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getState = () => state

export function useAgentState(): AgentState {
  return useSyncExternalStore(subscribe, getState, getState)
}

export function useAgentPaused(id: AgentId): boolean {
  return useAgentState().paused.has(id)
}

export function isAgentPaused(id: AgentId): boolean {
  return state.paused.has(id)
}

export function setAgentPaused(id: AgentId, paused: boolean) {
  const next = new Set(state.paused)
  if (paused) next.add(id)
  else next.delete(id)
  update({ ...state, paused: next })
}

export function setAllAgentsPaused(paused: boolean) {
  update({ ...state, paused: new Set(paused ? AGENT_IDS : []) })
}

export function setAgentPermission(id: AgentId, index: number, on: boolean) {
  const list = [...state.permissions[id]]
  list[index] = on
  update({ ...state, permissions: { ...state.permissions, [id]: list } })
}
