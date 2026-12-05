import { Route, Routes } from "react-router-dom"

import { AppShell } from "@/components/layout/AppShell"
import AgentsPage from "@/features/agents/AgentsPage"
import LoginPage from "@/features/auth/LoginPage"
import CashPage from "@/features/cash/CashPage"
import ExpensesPage from "@/features/expenses/ExpensesPage"
import InvoicesPage from "@/features/invoices/InvoicesPage"
import KitPage from "@/features/kit/KitPage"
import LedgerPage from "@/features/ledger/LedgerPage"
import OverviewPage from "@/features/overview/OverviewPage"
import PaymentsPage from "@/features/payments/PaymentsPage"
import RiskPage from "@/features/risk/RiskPage"
import NotFoundPage from "@/features/shared/NotFoundPage"

// Screen 3 (agent panel) is not a route: any page opens it with ?agent=<id> (see AgentPanelHost).
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<AppShell />}>
        <Route index element={<OverviewPage />} />
        <Route path="agents" element={<AgentsPage />} />
        <Route path="invoices" element={<InvoicesPage />} />
        <Route path="expenses" element={<ExpensesPage />} />
        <Route path="cash" element={<CashPage />} />
        <Route path="payments" element={<PaymentsPage />} />
        <Route path="risk" element={<RiskPage />} />
        <Route path="ledger" element={<LedgerPage />} />
        <Route path="kit" element={<KitPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
