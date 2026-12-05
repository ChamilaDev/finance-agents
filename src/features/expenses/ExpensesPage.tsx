import { Download, FileText } from "lucide-react"
import { toast } from "sonner"

import { ExpensesTable } from "./ExpensesTable"
import { SpendMosaic } from "./SpendMosaic"
import { AgentSummaryPanel, KpiStrip, PageHeader } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { Button } from "@/components/ui/button"
import { expenseKpis, miloNote } from "@/data/mock-data"

// Not in the mock data; copied from reference/Expenses.dc.html.
const MILO_RECENT = [
  { text: "Flagged a duplicate charge, EXP-5512", time: "6 min ago" },
  { text: "Coded 41 card transactions", time: "05:00" },
  { text: "Asked two cardholders for receipts", time: "Tuesday" },
]

const MILO_STATS = [
  { label: "Reviewed", value: "58" },
  { label: "Flags", value: "6" },
  { label: "Receipts due", value: "2" },
]

export default function ExpensesPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Expenses · run by Milo"
        title="Expenses"
        description="Card and reimbursed spend, coded and checked against policy and each team’s usual pattern."
        actions={
          <>
            <Button variant="line" onClick={() => toast("Preparing the expense export…", { description: "In the real product this downloads a CSV." })}>
              <Download strokeWidth={1.9} />
              Export
            </Button>
            <Button onClick={() => toast("The expense policy isn’t part of the demo.", { description: "Milo checks every expense against it." })}>
              <FileText strokeWidth={1.9} />
              Expense policy
            </Button>
          </>
        }
      />

      <KpiStrip items={expenseKpis} aria-label="Expense figures" />

      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <SpendMosaic className="lg:col-span-7" />
        <AgentSummaryPanel agent="milo" className="lg:col-span-5" note={miloNote} recent={MILO_RECENT} stats={MILO_STATS} />
      </section>

      <ExpensesTable />
    </PageContainer>
  )
}
