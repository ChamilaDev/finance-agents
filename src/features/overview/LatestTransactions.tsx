import { useState } from "react"
import { Link } from "react-router-dom"

import { AgentChip, Money, Num, Panel, StatusTag, UnderlineTabs } from "@/components/common"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { transactions } from "@/data/mock-data"

type Direction = "all" | "in" | "out"

const inDirection = (direction: Direction, amount: number) =>
  direction === "all" || (direction === "in" ? amount > 0 : amount < 0)

const TABS = [
  { value: "all" as const, label: "All", count: transactions.length },
  { value: "in" as const, label: "Money in", count: transactions.filter((tx) => tx.amount > 0).length },
  { value: "out" as const, label: "Money out", count: transactions.filter((tx) => tx.amount < 0).length },
]

export function LatestTransactions() {
  const [direction, setDirection] = useState<Direction>("all")
  const rows = transactions.filter((tx) => inDirection(direction, tx.amount))

  return (
    <Panel>
      <div className="flex items-end justify-between gap-3 px-5 pt-3.5">
        <h2 className="pb-2.5">Latest transactions</h2>
        <Link to="/ledger" className="mb-2.5 rounded-sm text-[12.5px] font-medium text-emerald-text hover:underline">
          Open ledger →
        </Link>
      </div>
      <div className="px-5">
        <UnderlineTabs
          aria-label="Transaction direction"
          tabs={TABS}
          value={direction}
          onValueChange={setDirection}
          controls="latest-transactions"
        />
      </div>
      <Table id="latest-transactions">
        <TableHeader>
          <TableRow>
            <TableHead>Counterparty</TableHead>
            <TableHead>Kind</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Handled by</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="text-right">Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((tx) => (
            <TableRow key={tx.ref}>
              <TableCell>
                <span className="font-semibold text-ink">{tx.party}</span>{" "}
                <Num className="text-[11.5px] text-ink-2">{tx.ref}</Num>
              </TableCell>
              <TableCell>{tx.kind}</TableCell>
              <TableCell className="text-ink-2">{tx.category}</TableCell>
              <TableCell>
                <AgentChip agent={tx.agent} />
              </TableCell>
              <TableCell>
                <StatusTag label={tx.status} />
              </TableCell>
              <TableCell className="text-right">
                <Money amount={tx.amount} signed whole />
              </TableCell>
              <TableCell className="text-right">
                <Num className="text-ink-2">{tx.date}</Num>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Panel>
  )
}
