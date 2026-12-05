import { Download, Plus } from "lucide-react"
import { toast } from "sonner"

import { ApprovalQueue } from "./ApprovalQueue"
import { PaymentsTable } from "./PaymentsTable"
import { AgentSummaryPanel, DatedList, KpiStrip, Money, PageHeader, Panel, PanelHeader, type Kpi } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { Button } from "@/components/ui/button"
import { ottoNote, paymentKpis, paymentRuns } from "@/data/mock-data"
import { useApprovalQueue } from "@/lib/approval-queue"
import { gbp } from "@/lib/format"
import { cn } from "@/lib/utils"

const OTTO_STATS = [
  { label: "Released today", value: "6" },
  { label: "On hold", value: "1" },
  { label: "Next run", value: "Mon 7 Dec" },
]

function PaymentRuns() {
  return (
    <Panel>
      <PanelHeader as="h3" title="Payment runs" />
      <DatedList
        aria-label="Upcoming payment runs"
        className="[&>li]:py-3"
        items={paymentRuns.map((run) => ({
          key: run.date,
          date: run.date,
          title: `${run.count} payments`,
          detail: <span className={cn(run.warn && "text-warn")}>{run.note}</span>,
          value: <Money amount={run.amount} whole />,
        }))}
      />
    </Panel>
  )
}

export default function PaymentsPage() {
  const { rows } = useApprovalQueue()
  const waiting = rows.reduce((sum, row) => sum + row.amount, 0)
  // The first KPI follows the live queue, so approving or declining updates it.
  const kpis: Kpi[] = paymentKpis.map((kpi, index) =>
    index === 0 ? { ...kpi, value: gbp(waiting, { whole: true }), hint: `${rows.length} ${rows.length === 1 ? "payment" : "payments"}`, hintTone: rows.length ? "warn" : undefined } : kpi
  )

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Payments · run by Otto"
        title="Payments"
        description="Supplier payments prepared by Otto. Anything your policy allows goes out on its own; the rest waits here."
        actions={
          <>
            <Button variant="line" onClick={() => toast("Preparing the payments export…", { description: "In the real product this downloads a CSV." })}>
              <Download strokeWidth={1.9} />
              Export
            </Button>
            <Button onClick={() => toast("New payments aren’t part of the demo.", { description: "Otto prepares them from approved invoices." })}>
              <Plus strokeWidth={1.9} />
              New payment
            </Button>
          </>
        }
      />

      <KpiStrip items={kpis} aria-label="Payment figures" />

      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <ApprovalQueue className="lg:col-span-8" />
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-4">
          <AgentSummaryPanel agent="otto" note={ottoNote} recent={[]} stats={OTTO_STATS} />
          <PaymentRuns />
        </div>
      </section>

      <PaymentsTable />
    </PageContainer>
  )
}
