// Front-end-only approval queue for /payments. A tiny external store so the sidebar badge,
// the KPI strip and the queue all see the same rows after an approve or decline.
import { useSyncExternalStore } from "react"

import { approvalQueue } from "@/data/mock-data"

export type ApprovalItem = (typeof approvalQueue)[number]

type QueueState = {
  rows: readonly ApprovalItem[]
  /** Selected suppliers (supplier names are unique in the queue). */
  selected: ReadonlySet<string>
  /** What happened to rows that left the queue, so other lists can reflect it. */
  decisions: Readonly<Record<string, Decision>>
}

export type Decision = "approved" | "declined"

let state: QueueState = {
  rows: approvalQueue,
  selected: new Set(approvalQueue.filter((row) => row.preselected).map((row) => row.supplier)),
  decisions: {},
}

const listeners = new Set<() => void>()

function update(next: QueueState) {
  state = next
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getState = () => state

export function useApprovalQueue(): QueueState {
  return useSyncExternalStore(subscribe, getState, getState)
}

export function setRowSelected(supplier: string, selected: boolean) {
  const next = new Set(state.selected)
  if (selected) next.add(supplier)
  else next.delete(supplier)
  update({ ...state, selected: next })
}

export function setAllSelected(selected: boolean) {
  update({ ...state, selected: new Set(selected ? state.rows.map((row) => row.supplier) : []) })
}

/** Removes the selected rows from the queue, records the decision and returns the rows. */
export function resolveSelected(decision: Decision): ApprovalItem[] {
  const resolved = state.rows.filter((row) => state.selected.has(row.supplier))
  update({
    rows: state.rows.filter((row) => !state.selected.has(row.supplier)),
    selected: new Set(),
    decisions: { ...state.decisions, ...Object.fromEntries(resolved.map((row) => [row.supplier, decision])) },
  })
  return resolved
}
