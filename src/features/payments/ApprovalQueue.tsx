import { toast } from "sonner"

import { Money, Num, Panel, StatusTag, TableEmpty } from "@/components/common"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { resolveSelected, setAllSelected, setRowSelected, useApprovalQueue, type Decision } from "@/lib/approval-queue"
import { gbp } from "@/lib/format"

const plural = (count: number) => `${count} ${count === 1 ? "payment" : "payments"}`

/** "Waiting for you": payments over Otto's auto-release limit, with selection and approve / decline. */
export function ApprovalQueue({ className }: { className?: string }) {
  const { rows, selected } = useApprovalQueue()
  const chosen = rows.filter((row) => selected.has(row.supplier))
  const total = chosen.reduce((sum, row) => sum + row.amount, 0)
  const allState = chosen.length === 0 ? false : chosen.length === rows.length ? true : "indeterminate"

  const decide = (decision: Decision) => {
    const resolved = resolveSelected(decision)
    const sum = gbp(resolved.reduce((acc, row) => acc + row.amount, 0), { whole: true })
    if (decision === "approved") {
      toast.success(`Approved ${plural(resolved.length)} · ${sum}`, { description: "Otto adds them to the next payment run." })
    } else {
      toast(`Declined ${plural(resolved.length)} · ${sum}`, { description: "Otto will tell the suppliers’ contacts and keep the invoices on file." })
    }
  }

  return (
    <Panel className={className}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div className="min-w-0">
          <h2>Waiting for you</h2>
          <p className="text-[12.5px] leading-[18px] text-ink-2" aria-live="polite">
            {chosen.length} selected · <Num>{gbp(total, { whole: true })}</Num>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="text" size="sm" disabled={chosen.length === 0} onClick={() => decide("declined")}>
            Decline
          </Button>
          <Button size="sm" disabled={chosen.length === 0} onClick={() => decide("approved")}>
            Approve {plural(chosen.length)}
          </Button>
        </div>
      </div>
      <Table aria-label="Payments waiting for approval">
        <TableHeader>
          <TableRow>
            <TableHead className="w-11 pr-0">
              <Checkbox
                aria-label="Select all"
                checked={allState}
                disabled={rows.length === 0}
                onCheckedChange={(checked) => setAllSelected(checked === true)}
              />
            </TableHead>
            <TableHead>Supplier</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Due</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="text-right">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableEmpty colSpan={6}>Nothing is waiting. Otto releases everything your policy allows on its own.</TableEmpty>
          ) : (
            rows.map((row) => {
              const isSelected = selected.has(row.supplier)
              return (
                <TableRow key={row.supplier} data-state={isSelected ? "selected" : undefined}>
                  <TableCell className="w-11 pr-0">
                    <Checkbox
                      aria-label={`Select ${row.supplier}`}
                      checked={isSelected}
                      onCheckedChange={(checked) => setRowSelected(row.supplier, checked === true)}
                    />
                  </TableCell>
                  <TableCell className="py-2">
                    <span className="flex items-center gap-2">
                      <span className="font-semibold text-ink">{row.supplier}</span>
                      {row.flag ? <StatusTag label={row.flag} /> : null}
                    </span>
                    <span className="block text-[11.5px] leading-4 text-ink-2">{row.why}</span>
                  </TableCell>
                  <TableCell className="text-ink-2">{row.category}</TableCell>
                  <TableCell>
                    <Num className="text-ink-2">{row.due}</Num>
                  </TableCell>
                  <TableCell className="text-right">
                    <Money amount={row.amount} whole />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="text"
                      size="sm"
                      aria-label={`Details for ${row.supplier}`}
                      onClick={() => toast(`${row.supplier} · ${gbp(row.amount, { whole: true })}`, { description: `${row.why}. Due ${row.due}.` })}
                    >
                      Details
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </Panel>
  )
}
