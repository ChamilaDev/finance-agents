import { PageHeader } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { ScreenPlaceholder } from "@/features/shared/ScreenPlaceholder"

export default function PaymentsPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Payments · run by Otto"
        title="Payments"
        description="Supplier payments prepared by Otto. Anything your policy allows goes out on its own; the rest waits here."
      />
      <ScreenPlaceholder reference="Payments.dc.html" contents="Payment KPIs, the approval queue, Otto’s panel, payment runs and all payments." />
    </PageContainer>
  )
}
