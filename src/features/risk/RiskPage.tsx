import { PageHeader } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { ScreenPlaceholder } from "@/features/shared/ScreenPlaceholder"

export default function RiskPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Risk · run by Vera"
        title="Risk"
        description="Every outgoing payment gets a risk score. Vera holds anything that looks wrong and leaves the decision to you."
      />
      <ScreenPlaceholder reference="Risk.dc.html" contents="Risk KPIs, two alert cards, Vera’s panel, signals seen, protection rules and risk events." />
    </PageContainer>
  )
}
