import { useState } from "react"

import { FilterSelect, Money, Num, Panel, SearchField, StatusTag, TableEmpty, UnderlineTabs } from "@/components/common"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { expenses } from "@/data/mock-data"
import { matchesQuery, useUrlParam } from "@/lib/use-url-param"

type Expense = (typeof expenses)[number]

const STATUS_TABS = ["All", "Needs review", "Approved", "Rejected"] as const
type StatusTab = (typeof STATUS_TABS)[number]

// Anything Milo has stopped on (a flag, a review or a missing receipt) waits for a person.
const NEEDS_REVIEW = new Set(["Flagged", "Review", "Receipt due"])

const inTab = (tab: StatusTab, expense: Expense) =>
  tab === "All" || (tab === "Needs review" ? NEEDS_REVIEW.has(expense.status) : expense.status === tab)

const ALL = "all"
const uniqueOptions = (values: string[], allLabel: string) => [
  { value: ALL, label: allLabel },
  ...[...new Set(values)].sort((a, b) => a.localeCompare(b)).map((value) => ({ value, label: value })),
]
const CATEGORIES = uniqueOptions(expenses.map((expense) => expense.category), "All categories")
const TEAMS = uniqueOptions(expenses.map((expense) => expense.team), "All teams")

export function ExpensesTable() {
  const [query, setQuery] = useUrlParam("q")
  const [category, setCategory] = useState<string>(ALL)
  const [team, setTeam] = useState<string>(ALL)
  const [tab, setTab] = useState<StatusTab>("All")

  const filtered = expenses.filter(
    (expense) =>
      (category === ALL || expense.category === category) &&
      (team === ALL || expense.team === team) &&
      matchesQuery(query, expense.merchant, expense.ref, expense.holder)
  )
  const rows = filtered.filter((expense) => inTab(tab, expense))
  const tabs = STATUS_TABS.map((value) => ({ value, label: value, count: filtered.filter((expense) => inTab(value, expense)).length }))

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-3.5 pb-1">
        <h2>All expenses</h2>
        <div className="flex flex-wrap items-center gap-2">
          <SearchField
            label="Search expenses"
            placeholder="Search merchant or person"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full sm:w-[240px]"
          />
          <FilterSelect label="Category" value={category} onValueChange={setCategory} options={CATEGORIES} className="w-[160px]" />
          <FilterSelect label="Team" value={team} onValueChange={setTeam} options={TEAMS} className="w-[140px]" />
        </div>
      </div>
      <div className="px-5">
        <UnderlineTabs aria-label="Expense status" tabs={tabs} value={tab} onValueChange={setTab} controls="expenses-table" />
      </div>
      <Table id="expenses-table" aria-label="Expenses">
        <TableHeader>
          <TableRow>
            <TableHead>Merchant</TableHead>
            <TableHead>Cardholder</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Milo’s note</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableEmpty colSpan={7}>No expenses match these filters.</TableEmpty>
          ) : (
            rows.map((expense) => (
              <TableRow key={expense.ref}>
                <TableCell>
                  <span className="block font-semibold text-ink">{expense.merchant}</span>
                  <Num className="block text-[11.5px] leading-4 text-ink-2">{expense.ref}</Num>
                </TableCell>
                <TableCell>
                  <span className="block text-ink">{expense.holder}</span>
                  <span className="block text-[11.5px] leading-4 text-ink-2">{expense.team}</span>
                </TableCell>
                <TableCell className="text-ink-2">{expense.category}</TableCell>
                <TableCell>
                  <Num className="text-ink-2">{expense.date}</Num>
                </TableCell>
                <TableCell>
                  <StatusTag label={expense.status} />
                </TableCell>
                <TableCell className="min-w-[200px] text-[12.5px] leading-[18px] whitespace-normal text-ink-2">{expense.note}</TableCell>
                <TableCell className="text-right">
                  <Money amount={expense.amount} whole />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </Panel>
  )
}
