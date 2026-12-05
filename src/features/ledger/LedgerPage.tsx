import { PageHeader } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { ScreenPlaceholder } from "@/features/shared/ScreenPlaceholder"

export default function LedgerPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Ledger"
        title="Ledger"
        description="Every payment, expense and invoice in one place, with the agent that handled each one."
      />
      <ScreenPlaceholder reference="Ledger.dc.html" contents="Ledger KPIs and all transactions with search, filters, tabs and pagination." />
    </PageContainer>
  )
}
