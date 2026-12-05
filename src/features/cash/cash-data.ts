import { cashDaily } from "@/data/mock-data"

export type CashDatum = {
  date: string
  /** Money in, £ (positive). */
  in: number
  /** Money out, £ (negative, so the bar points down). */
  out: number
  net: number
  forecast: boolean
  /** Net split into two series so the forecast part can be dashed; they share the last actual day. */
  netActual: number | null
  netForecast: number | null
}

export function buildCashData(): CashDatum[] {
  const lastActual = cashDaily.findLastIndex((day) => !day.forecast)
  return cashDaily.map((day, index) => {
    const net = (day.in - day.out) * 1000
    return {
      date: day.date,
      in: day.in * 1000,
      out: -day.out * 1000,
      net,
      forecast: day.forecast,
      netActual: index <= lastActual ? net : null,
      netForecast: index >= lastActual ? net : null,
    }
  })
}

/** Totals over the actual (non-forecast) days. */
export function cashTotals(data: CashDatum[]) {
  const actual = data.filter((day) => !day.forecast)
  const moneyIn = actual.reduce((sum, day) => sum + day.in, 0)
  const moneyOut = actual.reduce((sum, day) => sum - day.out, 0)
  return { in: moneyIn, out: moneyOut, net: moneyIn - moneyOut }
}
