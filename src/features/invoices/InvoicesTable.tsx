import { useState } from "react"

import { FilterSelect, Money, Num, Panel, SearchField, StatusTag, TableEmpty, UnderlineTabs } from "@/components/common"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { invoices, type Invoice } from "@/data/mock-data"
import { matchesQuery, useUrlParam } from "@/lib/use-url-param"

const STATUS_TABS = ["All", "Open", "Overdue", "On hold", "Paid"] as const
type StatusTab = (typeof STATUS_TABS)[number]

type DirectionFilter = "all" | Invoice["direction"]
const DIRECTIONS = [
  { value: "all", label: "Money in and out" },
  { value: "Receivable", label: "Money in" },
  { value: "Payable", label: "Money out" },
] as const satisfies readonly { value: DirectionFilter; label: string }[]

const inTab = (tab: StatusTab, invoice: Invoice) => tab === "All" || invoice.status === tab

export function InvoicesTable() {
  const [query, setQuery] = useUrlParam("q")
  const [direction, setDirection] = useState<DirectionFilter>("all")
  const [tab, setTab] = useState<StatusTab>("All")

  // Search and direction narrow the list; the tabs then split it by status, with counts that follow.
  const filtered = invoices.filter(
    (invoice) =>
      (direction === "all" || invoice.direction === direction) && matchesQuery(query, invoice.party, invoice.ref, invoice.po)
  )
  const rows = filtered.filter((invoice) => inTab(tab, invoice))
  const tabs = STATUS_TABS.map((value) => ({ value, label: value, count: filtered.filter((invoice) => inTab(value, invoice)).length }))

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-3.5 pb-1">
        <h2>All invoices</h2>
        <div className="flex flex-wrap items-center gap-2">
          <SearchField
            label="Search invoices"
            placeholder="Search customer, supplier or number"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full sm:w-[284px]"
          />
          <FilterSelect label="Direction" value={direction} onValueChange={setDirection} options={DIRECTIONS} className="w-[190px]" />
        </div>
      </div>
      <div className="px-5">
        <UnderlineTabs aria-label="Invoice status" tabs={tabs} value={tab} onValueChange={setTab} controls="invoices-table" />
      </div>
      <Table id="invoices-table" aria-label="Invoices">
        <TableHeader>
          <TableRow>
            <TableHead>Customer / supplier</TableHead>
            <TableHead>Direction</TableHead>
            <TableHead>Reference</TableHead>
            <TableHead>Issued</TableHead>
            <TableHead>Due</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableEmpty colSpan={7}>No invoices match these filters.</TableEmpty>
          ) : (
            rows.map((invoice) => (
              <TableRow key={invoice.ref}>
                <TableCell>
                  <span className="block font-semibold text-ink">{invoice.party}</span>
                  <Num className="block text-[11.5px] leading-4 text-ink-2">{invoice.ref}</Num>
                </TableCell>
                <TableCell className="text-ink-2">{invoice.direction}</TableCell>
                <TableCell>
                  <Num className="text-[12.5px]">{invoice.po}</Num>
                </TableCell>
                <TableCell>
                  <Num className="text-ink-2">{invoice.issued}</Num>
                </TableCell>
                <TableCell>
                  <Num className="block">{invoice.due}</Num>
                  {invoice.late ? <span className="block text-[11.5px] leading-4 text-warn">{invoice.late}</span> : null}
                </TableCell>
                <TableCell>
                  <StatusTag label={invoice.status} />
                </TableCell>
                <TableCell className="text-right">
                  <Money amount={invoice.amount} whole />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </Panel>
  )
}
