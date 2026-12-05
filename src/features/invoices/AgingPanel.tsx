import { Eyebrow, Money, Num, Panel, PanelHeader } from "@/components/common"
import { aging, largestOverdue } from "@/data/mock-data"
import { gbp, gbpCompact } from "@/lib/format"
import { cn } from "@/lib/utils"

type AgingTone = (typeof aging)[number]["tone"]

const SEGMENT: Record<AgingTone, string> = {
  emerald: "bg-emerald",
  warn: "bg-warn",
  "neg-soft": "bg-neg opacity-75",
  neg: "bg-neg",
}

const owed = aging.reduce((sum, bucket) => sum + bucket.amount, 0)

/** "How late are customers?": one stacked aging bar, a 4-column legend and the largest overdue invoices. */
export function AgingPanel({ className }: { className?: string }) {
  const description = aging.map((bucket) => `${bucket.label} ${gbp(bucket.amount, { whole: true })} (${bucket.pct}%)`).join(", ")

  return (
    <Panel className={className}>
      <PanelHeader title="How late are customers?" action={<Num className="text-[12.5px] text-ink-2">{gbpCompact(owed)} owed</Num>} />
      <div className="flex flex-col gap-[18px] p-5">
        <div role="img" aria-label={`Money owed by age: ${description}.`} className="flex h-9 gap-0.5 overflow-hidden rounded-sm">
          {aging.map((bucket) => (
            <div key={bucket.label} className={cn("min-w-1", SEGMENT[bucket.tone])} style={{ flexGrow: bucket.amount, flexBasis: 0 }} />
          ))}
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
          {aging.map((bucket) => (
            <li key={bucket.label} className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11.5px] leading-4 text-ink-2">
                <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-[2px]", SEGMENT[bucket.tone])} />
                <span className="truncate">{bucket.label}</span>
              </div>
              <Money amount={bucket.amount} whole className="mt-1 block font-medium" />
              <Num className="block text-[11.5px] leading-4 text-ink-2">{bucket.pct.toFixed(1)}%</Num>
            </li>
          ))}
        </ul>

        <div className="border-t border-line pt-4">
          <Eyebrow as="h3">Largest overdue</Eyebrow>
          <ul className="mt-1">
            {largestOverdue.map((item) => (
              <li key={item.ref} className="flex items-center justify-between gap-4 border-b border-line py-2 last:border-b-0">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink">{item.customer}</p>
                  <p className="text-[11.5px] leading-4 text-ink-2">
                    <Num>{item.ref}</Num> · {item.late}
                  </p>
                </div>
                <Money amount={item.amount} whole />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Panel>
  )
}
