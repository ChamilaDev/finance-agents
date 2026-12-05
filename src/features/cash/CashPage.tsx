import { Download, Landmark } from "lucide-react"
import { Link } from "react-router-dom"
import { toast } from "sonner"

import { CashMovementPanel } from "./CashMovementPanel"
import {
  AgentSummaryPanel,
  DatedList,
  KpiStrip,
  Meter,
  Money,
  Num,
  PageHeader,
  Panel,
  PanelHeader,
  StatusTag,
} from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { bankAccounts, cashKpis, comingUp, novaCashNote, scenarios } from "@/data/mock-data"

const NOVA_STATS = [
  { label: "Last run", value: "9 min ago" },
  { label: "Next run", value: "in 21 min" },
  { label: "Accounts", value: `${bankAccounts.length} of ${bankAccounts.length}` },
]

const bankTotal = bankAccounts.reduce((sum, account) => sum + account.balance, 0)

function BankAccounts() {
  return (
    <Panel>
      <PanelHeader as="h3" title="Bank accounts" action={<Money amount={bankTotal} whole className="text-[12.5px] text-ink-2" />} />
      <ul className="px-5 pt-1 pb-3">
        {bankAccounts.map((account) => {
          const share = (account.balance / bankTotal) * 100
          return (
            <li key={account.name} className="border-b border-line py-2.5 last:border-b-0">
              <div className="flex items-baseline justify-between gap-3 text-[13px] leading-5">
                <span className="min-w-0">
                  <span className="font-semibold text-ink">{account.name}</span>{" "}
                  <span className="text-[11.5px] whitespace-nowrap text-ink-2">{account.bank}</span>
                </span>
                <Money amount={account.balance} whole />
              </div>
              <Meter value={share} label={`${account.name}: ${Math.round(share)}% of cash`} className="mt-1.5" />
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}

function Scenarios({ className }: { className?: string }) {
  return (
    <Panel className={className}>
      <PanelHeader title="Scenarios" action={<span className="text-[12.5px] text-ink-2">against the £2.6M floor</span>} />
      <Table aria-label="Cash scenarios">
        <TableHeader>
          <TableRow>
            <TableHead>Scenario</TableHead>
            <TableHead className="text-right">31 Dec</TableHead>
            <TableHead className="text-right">31 Jan</TableHead>
            <TableHead className="text-right">28 Feb</TableHead>
            <TableHead>Lowest point</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {scenarios.map((scenario) => (
            <TableRow key={scenario.name}>
              <TableCell className="min-w-[200px] py-2.5 whitespace-normal">
                <span className="block font-semibold text-ink">{scenario.name}</span>
                <span className="block text-[11.5px] leading-4 text-ink-2">{scenario.detail}</span>
              </TableCell>
              <TableCell className="text-right">
                <Num>{scenario.dec}</Num>
              </TableCell>
              <TableCell className="text-right">
                <Num>{scenario.jan}</Num>
              </TableCell>
              <TableCell className="text-right">
                <Num>{scenario.feb}</Num>
              </TableCell>
              <TableCell>
                <StatusTag label={scenario.lowest} tone={scenario.tone} className="num" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3.5">
        <p className="min-w-0 flex-1 text-[12.5px] leading-[18px] text-ink-2">
          Only “Slow payers” crosses the floor. Collecting <Num>INV-2152</Num> from Saltmarsh Retail removes the dip.
        </p>
        <Button asChild variant="line" size="sm">
          <Link to="/invoices">Overdue invoices</Link>
        </Button>
      </div>
    </Panel>
  )
}

function ComingUp({ className }: { className?: string }) {
  return (
    <Panel className={className}>
      <PanelHeader title="Coming up" action={<span className="text-[12.5px] text-ink-2">next 30 days</span>} />
      <DatedList
        aria-label="Expected cash movements, next 30 days"
        items={comingUp.map((item) => ({
          key: `${item.date}-${item.title}`,
          date: item.date,
          title: item.title,
          detail: item.detail,
          value: <Money amount={item.amount} signed whole />,
        }))}
      />
    </Panel>
  )
}

export default function CashPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Cash · run by Nova"
        title="Cash"
        description="Where cash stands, where it’s heading and what will move it. Forecast refreshed every 30 minutes."
        actions={
          <>
            <Button variant="line" onClick={() => toast("Preparing the cash export…", { description: "In the real product this downloads a CSV." })}>
              <Download strokeWidth={1.9} />
              Export
            </Button>
            <Button onClick={() => toast("Your cash floor is £2.60M.", { description: "Changing it isn’t part of the demo." })}>
              <Landmark strokeWidth={1.9} />
              Set cash floor
            </Button>
          </>
        }
      />

      <KpiStrip items={cashKpis} aria-label="Cash figures" />

      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <CashMovementPanel className="lg:col-span-8" subtitle="Daily in and out, with the 7-day forecast" />
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-4">
          <AgentSummaryPanel agent="nova" note={novaCashNote} recent={[]} stats={NOVA_STATS} />
          <BankAccounts />
        </div>
      </section>

      {/* Stacks below 1280px so the scenarios table keeps all five columns. */}
      <section className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        <Scenarios className="xl:col-span-7" />
        <ComingUp className="xl:col-span-5" />
      </section>
    </PageContainer>
  )
}
