import { Download, Plus } from "lucide-react"
import { toast } from "sonner"

import { AgingPanel } from "./AgingPanel"
import { InvoicesTable } from "./InvoicesTable"
import { AgentSummaryPanel, KpiStrip, PageHeader } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { Button } from "@/components/ui/button"
import { invoiceKpis, irisNote, irisRecent } from "@/data/mock-data"

const IRIS_STATS = [
  { label: "Matched", value: "38 of 39" },
  { label: "Held", value: "1" },
  { label: "Reminders", value: "3" },
]

export default function InvoicesPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Invoices · run by Iris"
        title="Invoices"
        description="What customers owe you and what you owe suppliers, matched and chased automatically."
        actions={
          <>
            <Button variant="line" onClick={() => toast("Preparing the invoice export…", { description: "In the real product this downloads a CSV." })}>
              <Download strokeWidth={1.9} />
              Export
            </Button>
            <Button onClick={() => toast("New invoices aren’t part of the demo.", { description: "Iris drafts them from signed contracts." })}>
              <Plus strokeWidth={1.9} />
              New invoice
            </Button>
          </>
        }
      />

      <KpiStrip items={invoiceKpis} aria-label="Invoice figures" />

      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <AgingPanel className="lg:col-span-7" />
        <AgentSummaryPanel agent="iris" className="lg:col-span-5" note={irisNote} recent={irisRecent} stats={IRIS_STATS} />
      </section>

      <InvoicesTable />
    </PageContainer>
  )
}
