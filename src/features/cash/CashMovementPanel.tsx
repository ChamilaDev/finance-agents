import type * as React from "react"
import { useMemo, useState } from "react"
import { toast } from "sonner"

import { CashMovementChart } from "./CashMovementChart"
import { buildCashData, cashTotals } from "./cash-data"
import { Money, Panel, PanelHeader, Segmented } from "@/components/common"

const RANGES = ["30D", "90D", "6M", "1Y"] as const
type Range = (typeof RANGES)[number]

type CashMovementPanelProps = {
  subtitle: string
  className?: string
  /** Shown under the chart, e.g. Nova's note on the overview. */
  children?: React.ReactNode
}

/** "Cash movement" panel used on the overview and on /cash: range switch, totals legend and the chart. */
export function CashMovementPanel({ subtitle, className, children }: CashMovementPanelProps) {
  const [range, setRange] = useState<Range>("30D")
  const data = useMemo(() => buildCashData(), [])
  const totals = useMemo(() => cashTotals(data), [data])

  const changeRange = (next: Range) => {
    if (next === "30D") return setRange(next)
    toast("The demo only has the last 30 days of cash data.")
  }

  return (
    <Panel className={className}>
      <PanelHeader
        title="Cash movement"
        subtitle={subtitle}
        action={<Segmented aria-label="Chart range" options={RANGES} value={range} onValueChange={changeRange} />}
      />
      <div className="px-5 pt-4 pb-2">
        <ul className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] leading-[18px]" aria-label="Totals, last 30 days">
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-2.5 rounded-[2px] bg-bar-in" />
            In <Money amount={totals.in} compact className="font-semibold" />
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-2.5 rounded-[2px] bg-bar-out" />
            Out <Money amount={totals.out} compact className="font-semibold" />
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-0.5 w-3.5 bg-ink" />
            Net <Money amount={totals.net} signed compact className="font-semibold" />
          </li>
          <li className="flex items-center gap-1.5 text-ink-2">
            <span aria-hidden="true" className="size-2.5 rounded-[2px] bg-bar-forecast" />
            Forecast
          </li>
        </ul>
        <CashMovementChart data={data} />
      </div>
      {children}
    </Panel>
  )
}
