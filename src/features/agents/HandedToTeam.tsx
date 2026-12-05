import { AgentChip, Money, Num, Panel, PanelHeader } from "@/components/common"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { agentKpis, handedToTeam } from "@/data/mock-data"

// The "Waiting on a person" KPI is the total; the table shows the latest items.
const waitingTotal = agentKpis.find((kpi) => kpi.label === "Waiting on a person")?.value ?? String(handedToTeam.length)

export function HandedToTeam({ className }: { className?: string }) {
  return (
    <Panel className={className}>
      <PanelHeader
        title="Handed to your team"
        subtitle="Work an agent stopped on and passed to a person, last 7 days"
        action={<Num className="text-[12.5px] text-ink-2">{waitingTotal}</Num>}
      />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead>From</TableHead>
            <TableHead>Why it stopped</TableHead>
            <TableHead>With</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {handedToTeam.map((item) => (
            <TableRow key={item.ref}>
              <TableCell>
                <Num className="font-semibold text-ink">{item.ref}</Num>{" "}
                <span className="text-[11.5px] text-ink-2">{item.party}</span>
              </TableCell>
              <TableCell>
                <AgentChip agent={item.agent} />
              </TableCell>
              <TableCell className="min-w-[180px] py-2.5 text-[12.5px] leading-[18px] whitespace-normal">{item.why}</TableCell>
              <TableCell className="text-[12.5px]">{item.with}</TableCell>
              <TableCell className="text-right">
                <Money amount={item.amount} whole />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="border-t border-line px-5 py-3 text-[11.5px] leading-4 text-ink-2">
        Showing the latest {handedToTeam.length} of <Num>{waitingTotal}</Num>.
      </p>
    </Panel>
  )
}
