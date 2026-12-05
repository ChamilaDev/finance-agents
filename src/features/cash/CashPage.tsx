import { PageHeader } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { ScreenPlaceholder } from "@/features/shared/ScreenPlaceholder"

export default function CashPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Cash · run by Nova"
        title="Cash"
        description="Where cash stands, where it’s heading and what will move it. Forecast refreshed every 30 minutes."
      />
      <ScreenPlaceholder reference="Cash.dc.html" contents="Cash KPIs, cash movement chart, Nova’s panel, bank accounts, scenarios and what’s coming up." />
    </PageContainer>
  )
}
