import { PageHeader } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { ScreenPlaceholder } from "@/features/shared/ScreenPlaceholder"

export default function OverviewPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Friday 4 December · Marlowe & Finch Ltd"
        title="Good morning, Priya"
        description="Five agents worked through the night. Three things need a decision from you."
      />
      <ScreenPlaceholder reference="Main.dc.html" contents="KPI strip, cash movement, waiting on you, agent activity, your agents and latest transactions." />
    </PageContainer>
  )
}
