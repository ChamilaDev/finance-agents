// Extra detail for the agent panel (AgentPanel.dc.html). Extends `agents` in mock-data.ts, which only
// carries coverage, sources and permissions for Iris. Fictional, consistent with the rest of the mock data.
import { agents } from "@/data/mock-data"
import type { AgentId } from "@/lib/status"

export type AgentDetail = {
  /** Longer description shown in the panel. */
  description: string
  watching: string
  actionsToday: string
  lastRun: string
  readsFrom: string
  permissions: { label: string; on: boolean }[]
}

const iris = agents.find((agent) => agent.id === "iris")

export const agentDetails: Record<AgentId, AgentDetail> = {
  iris: {
    description:
      "Matches incoming invoices to purchase orders, catches duplicates, and chases customers who pay late, in your tone, on your schedule.",
    watching: "1,140 invoices",
    actionsToday: "4",
    lastRun: "3 min ago",
    readsFrom: iris?.readsFrom ?? "Sales ledger, accounts inbox, purchase orders",
    permissions: iris?.permissions ?? [],
  },
  milo: {
    description:
      "Codes every card and expense transaction, checks it against policy and each team’s usual pattern, and asks for missing receipts.",
    watching: "790 expenses",
    actionsToday: "6 flags",
    lastRun: "6 min ago",
    readsFrom: "Card feeds, expense claims, receipts inbox",
    permissions: [
      { label: "Code card and expense transactions", on: true },
      { label: "Ask people for missing receipts", on: true },
      { label: "Flag spend that breaks policy", on: true },
      { label: "Approve claims under £100", on: false },
    ],
  },
  nova: {
    description:
      "Reconciles every bank account against the ledger and refreshes the cash forecast every 30 minutes. Nova advises only: it never moves money.",
    watching: "4 bank accounts",
    actionsToday: "2",
    lastRun: "9 min ago",
    readsFrom: "Bank feeds, ledger, invoices and payment runs",
    permissions: [
      { label: "Reconcile bank accounts", on: true },
      { label: "Refresh the forecast every 30 minutes", on: true },
      { label: "Alert you when cash nears the £2.6M floor", on: true },
      { label: "Move cash between accounts", on: false },
    ],
  },
  otto: {
    description:
      "Prepares supplier payments from approved invoices and releases what your policy allows. Anything above £2,500 waits for you.",
    watching: "34 bills",
    actionsToday: "7",
    lastRun: "Today, 05:30",
    readsFrom: "Approved invoices, supplier records, payment policy",
    permissions: [
      { label: "Prepare payment runs", on: true },
      { label: "Release matched payments under £2,500", on: true },
      { label: "Release matched payments over £2,500", on: false },
      { label: "Add new suppliers", on: false },
    ],
  },
  vera: {
    description:
      "Scores every outgoing payment before it leaves and holds anything that looks wrong. Vera never pays anything: the decision stays with you.",
    watching: "Every outgoing payment",
    actionsToday: "2 alerts",
    lastRun: "2 min ago",
    readsFrom: "Payments, supplier bank details, email headers",
    permissions: [
      { label: "Hold payments that score over 70", on: true },
      { label: "Flag duplicate card charges", on: true },
      { label: "Check new bank details against the sender’s domain", on: true },
      { label: "Block payments outright", on: false },
    ],
  },
}
