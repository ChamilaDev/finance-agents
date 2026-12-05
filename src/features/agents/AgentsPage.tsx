import { useNavigate } from "react-router-dom"
import { toast } from "sonner"

import { AddAgentCard } from "./AddAgentCard"
import { AgentCard } from "./AgentCard"
import { HandedToTeam } from "./HandedToTeam"
import { TeamLimits } from "./TeamLimits"
import { KpiStrip, PageHeader } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { Button } from "@/components/ui/button"
import { agentKpis, agents } from "@/data/mock-data"
import { setAllAgentsPaused, useAgentState } from "@/lib/agent-state"

export default function AgentsPage() {
  const navigate = useNavigate()
  const { paused } = useAgentState()
  const allPaused = paused.size === agents.length

  const toggleAll = () => {
    setAllAgentsPaused(!allPaused)
    if (allPaused) toast.success("All agents are running again.")
    else toast("All agents are paused.", { description: "New work goes to your team until you resume them." })
  }

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Agents"
        title="Your finance agents"
        description="Five agents, each with one job. You decide how much each can do on its own."
        actions={
          <>
            <Button variant="line" onClick={() => navigate("/ledger")}>
              Activity log
            </Button>
            <Button onClick={toggleAll}>{allPaused ? "Resume all agents" : "Pause all agents"}</Button>
          </>
        }
      />

      <KpiStrip items={agentKpis} aria-label="Agent performance, last 30 days" />

      <section aria-label="Agents" className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
        <AddAgentCard />
      </section>

      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <HandedToTeam className="lg:col-span-8" />
        <TeamLimits className="lg:col-span-4" />
      </section>
    </PageContainer>
  )
}
