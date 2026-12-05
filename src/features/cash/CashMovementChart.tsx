import { useMemo } from "react"
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ReferenceArea,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts"

import { StatusTag } from "@/components/common"
import { ChartContainer, ChartTooltip, type ChartConfig } from "@/components/ui/chart"
import type { CashDatum } from "./cash-data"
import { gbp, gbpCompact, signedGbp } from "@/lib/format"
import { cn } from "@/lib/utils"

// Daily cash movement (DESIGN.md §6): inflow bars up, outflow bars down, the forecast lighter on a
// sunken band labelled FORECAST, net as a thin ink line, dashed hairline grid, mono axis labels.
// All colours are theme tokens, so the chart follows light/dark without extra code.

const chartConfig = {
  in: { label: "Money in", color: "var(--bar-in)" },
  out: { label: "Money out", color: "var(--bar-out)" },
  net: { label: "Net", color: "var(--ink)" },
} satisfies ChartConfig

const AXIS_TICK = { fill: "var(--ink-3)", fontSize: 10, fontFamily: "var(--font-mono)" }

function axisMoney(value: number): string {
  return value === 0 ? "0" : gbpCompact(value)
}

type CashTooltipProps = {
  active?: boolean
  payload?: ReadonlyArray<{ payload?: unknown }>
}

function CashTooltip({ active, payload }: CashTooltipProps) {
  const datum = payload?.[0]?.payload as CashDatum | undefined
  if (!active || !datum) return null
  const rows = [
    { label: "In", value: signedGbp(datum.in, { whole: true }), swatch: datum.forecast ? "bg-bar-forecast" : "bg-bar-in" },
    { label: "Out", value: signedGbp(datum.out, { whole: true }), swatch: "bg-bar-out" },
  ]
  return (
    <div className="min-w-44 rounded-md border border-line bg-surface px-3 py-2.5 text-[12.5px] leading-[18px]">
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <span className="num font-medium text-ink">{datum.date}</span>
        {datum.forecast ? <StatusTag label="Forecast" /> : null}
      </div>
      {rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-ink-2">
            <span aria-hidden="true" className={cn("size-2 rounded-[2px]", row.swatch)} />
            {row.label}
          </span>
          <span className="num text-ink">{row.value}</span>
        </div>
      ))}
      <div className="mt-1 flex items-center justify-between gap-4 border-t border-line pt-1">
        <span className="flex items-center gap-1.5 text-ink-2">
          <span aria-hidden="true" className="h-0.5 w-2.5 bg-ink" />
          Net
        </span>
        <span className={cn("num font-medium", datum.net > 0 ? "text-pos" : "text-ink")}>
          {signedGbp(datum.net, { whole: true })}
        </span>
      </div>
    </div>
  )
}

type CashMovementChartProps = {
  data: CashDatum[]
  className?: string
}

export function CashMovementChart({ data, className }: CashMovementChartProps) {
  const { top, ticks, xTicks, forecastStart, forecastEnd } = useMemo(() => {
    const maxAbs = Math.max(...data.map((day) => Math.max(day.in, -day.out)))
    const step = 45_000
    const top = Math.ceil(maxAbs / step) * step
    const half = top / 2
    const lastActual = data.findLastIndex((day) => !day.forecast)
    // A tick every 7 days from the start, plus the last actual day and the last forecast day.
    const tickIndexes = new Set<number>([0, 7, 14, 21, lastActual, data.length - 1])
    const forecastDays = data.filter((day) => day.forecast)
    return {
      top,
      ticks: [-top, -half, 0, half, top],
      xTicks: [...tickIndexes].sort((a, b) => a - b).map((index) => data[index].date),
      forecastStart: forecastDays[0]?.date,
      forecastEnd: forecastDays.at(-1)?.date,
    }
  }, [data])

  return (
    <figure className={className}>
      <figcaption className="sr-only">
        Daily money in and out for the last 30 days, with a 7-day forecast. Money in is drawn above the line,
        money out below it. The table after the chart lists every day.
      </figcaption>
      <ChartContainer config={chartConfig} className="aspect-auto h-[240px] w-full">
        <ComposedChart data={data} stackOffset="sign" barCategoryGap="30%" margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
          {forecastStart && forecastEnd ? (
            <ReferenceArea
              x1={forecastStart}
              x2={forecastEnd}
              y1={-top}
              y2={top}
              fill="var(--sunken)"
              fillOpacity={1}
              stroke="none"
              ifOverflow="extendDomain"
              label={{ value: "FORECAST", position: "insideTopLeft", offset: 8, ...AXIS_TICK }}
            />
          ) : null}
          <CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="2 4" />
          <ReferenceLine y={0} stroke="var(--line-strong)" />
          <XAxis
            dataKey="date"
            ticks={xTicks}
            interval={0}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tick={AXIS_TICK}
          />
          <YAxis
            domain={[-top, top]}
            ticks={ticks}
            tickFormatter={axisMoney}
            tickLine={false}
            axisLine={false}
            width={48}
            tick={AXIS_TICK}
          />
          <ChartTooltip cursor={{ fill: "var(--sunken)", opacity: 0.7 }} content={(props) => <CashTooltip active={props.active} payload={props.payload} />} />
          <Bar dataKey="in" name="Money in" stackId="day" maxBarSize={14} radius={[2, 2, 0, 0]} animationDuration={400}>
            {data.map((day) => (
              <Cell key={day.date} fill={day.forecast ? "var(--bar-forecast)" : "var(--bar-in)"} />
            ))}
          </Bar>
          <Bar dataKey="out" name="Money out" stackId="day" maxBarSize={14} radius={[0, 0, 2, 2]} animationDuration={400}>
            {data.map((day) => (
              <Cell key={day.date} fill="var(--bar-out)" fillOpacity={day.forecast ? 0.55 : 1} />
            ))}
          </Bar>
          <Line
            dataKey="netActual"
            name="Net"
            type="linear"
            stroke="var(--ink)"
            strokeWidth={1.5}
            dot={false}
            activeDot={{ r: 3, fill: "var(--ink)", stroke: "var(--surface)", strokeWidth: 2 }}
            connectNulls={false}
            animationDuration={400}
          />
          <Line
            dataKey="netForecast"
            name="Net (forecast)"
            type="linear"
            stroke="var(--ink)"
            strokeWidth={1.5}
            strokeDasharray="3 3"
            strokeOpacity={0.6}
            dot={false}
            activeDot={false}
            connectNulls={false}
            animationDuration={400}
          />
        </ComposedChart>
      </ChartContainer>

      {/* Table view of the same data, for screen readers. */}
      <table className="sr-only">
        <caption>Daily cash movement</caption>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Money in</th>
            <th scope="col">Money out</th>
            <th scope="col">Net</th>
          </tr>
        </thead>
        <tbody>
          {data.map((day) => (
            <tr key={day.date}>
              <th scope="row">
                {day.date}
                {day.forecast ? " (forecast)" : ""}
              </th>
              <td>{gbp(day.in, { whole: true })}</td>
              <td>{gbp(-day.out, { whole: true })}</td>
              <td>{signedGbp(day.net, { whole: true })}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
