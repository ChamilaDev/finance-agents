import { useState } from "react"
import { Download, Sparkles } from "lucide-react"
import { toast } from "sonner"

import { AgentActivity } from "./AgentActivity"
import { CashMovementPanel } from "./CashMovementPanel"
import { LatestTransactions } from "./LatestTransactions"
import { WaitingOnYou } from "./WaitingOnYou"
import { YourAgents } from "./YourAgents"
import { KpiStrip, PageHeader, Segmented } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { useShell } from "@/components/layout/shell-context"
import { Button } from "@/components/ui/button"
import { NOW, company, overviewKpis, user, waitingOnYou } from "@/data/mock-data"

const PERIODS = ["30 days", "Quarter", "Year"] as const
type Period = (typeof PERIODS)[number]

const NUMBER_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"]

const today = new Date(NOW).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/London" })
const decisions = waitingOnYou.filter((item) => item.tone !== "blue").length
const decisionText = `${NUMBER_WORDS[decisions] ?? decisions} ${decisions === 1 ? "thing needs" : "things need"} a decision from you.`
const firstName = user.name.split(" ")[0]

export default function OverviewPage() {
  const { openSearch } = useShell()
  const [period, setPeriod] = useState<Period>("30 days")

  const changePeriod = (next: Period) => {
    if (next === "30 days") return setPeriod(next)
    toast("The demo only has the last 30 days.")
  }

  return (
    <PageContainer>
      <PageHeader
        eyebrow={`${today} · ${company.name}`}
        title={`Good morning, ${firstName}`}
        description={`Five agents worked through the night. ${decisionText}`}
        actions={
          <>
            <Segmented aria-label="Reporting period" options={PERIODS} value={period} onValueChange={changePeriod} />
            <Button variant="line" onClick={() => toast("Preparing the overview export…", { description: "In the real product this downloads a CSV." })}>
              <Download strokeWidth={1.9} />
              Export
            </Button>
            <Button onClick={openSearch}>
              <Sparkles strokeWidth={1.9} />
              Ask Tessera
            </Button>
          </>
        }
      />

      <KpiStrip items={overviewKpis} aria-label="Key figures, last 30 days" />

      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <CashMovementPanel className="lg:col-span-8" />
        <WaitingOnYou className="lg:col-span-4" />
      </section>

      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <AgentActivity className="lg:col-span-8" />
        <YourAgents className="lg:col-span-4" />
      </section>

      <LatestTransactions />
    </PageContainer>
  )
}
