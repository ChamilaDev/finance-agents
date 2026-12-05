import { useState } from "react"

import { FilterSelect, Money, Num, Panel, SearchField, StatusTag, TableEmpty, UnderlineTabs } from "@/components/common"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { payments } from "@/data/mock-data"
import { useApprovalQueue, type Decision } from "@/lib/approval-queue"
import { matchesQuery, useUrlParam } from "@/lib/use-url-param"

const STATUS_TABS = ["All", "Waiting", "Scheduled", "Paid", "On hold"] as const
type StatusTab = (typeof STATUS_TABS)[number]

const ALL = "all"
const METHODS = [
  { value: ALL, label: "All methods" },
  ...[...new Set(payments.map((payment) => payment.method))].sort().map((method) => ({ value: method, label: method })),
]

// A payment approved or declined in the queue above moves on here too.
const AFTER_DECISION: Record<Decision, string> = { approved: "Scheduled", declined: "Declined" }

export function PaymentsTable() {
  const { decisions } = useApprovalQueue()
  const [query, setQuery] = useUrlParam("q")
  const [method, setMethod] = useState<string>(ALL)
  const [tab, setTab] = useState<StatusTab>("All")

  const withStatus = payments.map((payment) => {
    const decision = payment.status === "Waiting" ? decisions[payment.supplier] : undefined
    return decision ? { ...payment, status: AFTER_DECISION[decision] } : payment
  })
  const filtered = withStatus.filter(
    (payment) => (method === ALL || payment.method === method) && matchesQuery(query, payment.supplier, payment.ref)
  )
  const inTab = (value: StatusTab, status: string) => value === "All" || status === value
  const rows = filtered.filter((payment) => inTab(tab, payment.status))
  const tabs = STATUS_TABS.map((value) => ({ value, label: value, count: filtered.filter((payment) => inTab(value, payment.status)).length }))

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-3.5 pb-1">
        <h2>All payments</h2>
        <div className="flex flex-wrap items-center gap-2">
          <SearchField
            label="Search payments"
            placeholder="Search supplier or number"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full sm:w-[240px]"
          />
          <FilterSelect label="Method" value={method} onValueChange={setMethod} options={METHODS} className="w-[150px]" />
        </div>
      </div>
      <div className="px-5">
        <UnderlineTabs aria-label="Payment status" tabs={tabs} value={tab} onValueChange={setTab} controls="payments-table" />
      </div>
      <Table id="payments-table" aria-label="Payments">
        <TableHeader>
          <TableRow>
            <TableHead>Payment</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Due</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Otto’s check</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableEmpty colSpan={7}>No payments match these filters.</TableEmpty>
          ) : (
            rows.map((payment) => (
              <TableRow key={payment.ref}>
                <TableCell>
                  <span className="font-semibold text-ink">{payment.supplier}</span>{" "}
                  <Num className="text-[11.5px] text-ink-2">{payment.ref}</Num>
                </TableCell>
                <TableCell className="text-ink-2">{payment.category}</TableCell>
                <TableCell className="text-ink-2">{payment.method}</TableCell>
                <TableCell>
                  <Num className="text-ink-2">{payment.due}</Num>
                </TableCell>
                <TableCell>
                  <StatusTag label={payment.status} />
                </TableCell>
                <TableCell className="min-w-[180px] text-[12.5px] leading-[18px] whitespace-normal">{payment.check}</TableCell>
                <TableCell className="text-right">
                  <Money amount={payment.amount} whole />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </Panel>
  )
}
