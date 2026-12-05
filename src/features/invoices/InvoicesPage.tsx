import { PageHeader } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { ScreenPlaceholder } from "@/features/shared/ScreenPlaceholder"

export default function InvoicesPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Invoices · run by Iris"
        title="Invoices"
        description="What customers owe you and what you owe suppliers, matched and chased automatically."
      />
      <ScreenPlaceholder reference="Invoices.dc.html" contents="Invoice KPIs, how late customers are, Iris’s panel and all invoices." />
    </PageContainer>
  )
}
