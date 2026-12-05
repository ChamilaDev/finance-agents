import { PageHeader } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { ScreenPlaceholder } from "@/features/shared/ScreenPlaceholder"

export default function AgentsPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Agents"
        title="Your finance agents"
        description="Five agents, each with one job. You decide how much each can do on its own."
      />
      <ScreenPlaceholder reference="Agents.dc.html" contents="Agent KPIs, five agent cards, work handed to your team and team-wide limits." />
    </PageContainer>
  )
}
