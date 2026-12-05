import {
  BookOpen,
  Bot,
  FileText,
  LayoutDashboard,
  Receipt,
  Send,
  ShieldAlert,
  Wallet,
  type LucideIcon,
} from "lucide-react"

import { riskAlerts } from "@/data/mock-data"

export type NavItem = {
  to: string
  label: string
  icon: LucideIcon
  /** Count badge; `alert` renders it in red. `countLabel` is read out after the number. */
  count?: number
  /** Take the count from a live store instead of `count`. */
  liveCount?: "approvals"
  countLabel?: string
  alert?: boolean
}

export type NavGroup = { label: string; items: NavItem[] }

export const navGroups: NavGroup[] = [
  {
    label: "Workspace",
    items: [
      { to: "/", label: "Overview", icon: LayoutDashboard },
      { to: "/agents", label: "Agents", icon: Bot },
    ],
  },
  {
    label: "Money",
    items: [
      { to: "/invoices", label: "Invoices", icon: FileText },
      { to: "/expenses", label: "Expenses", icon: Receipt },
      { to: "/cash", label: "Cash", icon: Wallet },
      {
        to: "/payments",
        label: "Payments",
        icon: Send,
        liveCount: "approvals",
        countLabel: "waiting for approval",
      },
    ],
  },
  {
    label: "Control",
    items: [
      { to: "/risk", label: "Risk", icon: ShieldAlert, count: riskAlerts.length, countLabel: "open alerts", alert: true },
      { to: "/ledger", label: "Ledger", icon: BookOpen },
    ],
  },
]

export const navItems: NavItem[] = navGroups.flatMap((group) => group.items)
