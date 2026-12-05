import { useState } from "react"
import type * as React from "react"
import { ArrowRight, Download, Moon, Sparkles, Sun, X } from "lucide-react"
import { toast } from "sonner"

import {
  AgentChip,
  AgentGlyph,
  AgentNote,
  AgentSummaryPanel,
  Eyebrow,
  KpiStrip,
  LiveDot,
  Meter,
  Money,
  Num,
  PageHeader,
  Panel,
  PanelHeader,
  Segmented,
  StatusTag,
  UnderlineTabs,
  type AgentGlyphSize,
  type MeterTone,
} from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { agentKpis, invoiceTabs, irisNote, irisRecent, novaOverviewNote, overviewKpis } from "@/data/mock-data"
import { agents, statusTone, type AgentId, type Tone } from "@/lib/status"
import { useTheme, type Theme } from "@/lib/theme"

const TONES: Tone[] = ["pos", "neg", "warn", "violet", "blue", "mute"]
const AGENT_IDS = Object.keys(agents) as AgentId[]
const GLYPH_SIZES: AgentGlyphSize[] = [20, 28, 34, 44, 48]
const METERS: { tone: MeterTone; value: number; label: string }[] = [
  { tone: "ink", value: 64, label: "Operating account share" },
  { tone: "emerald", value: 93.8, label: "Handled without a person" },
  { tone: "warn", value: 43, label: "Receipts outstanding" },
  { tone: "neg", value: 29, label: "Impersonation signals" },
]

// Token swatches use Tailwind classes only (no hex), so they follow the theme.
const SWATCHES: { name: string; className: string }[] = [
  { name: "bg", className: "bg-bg" },
  { name: "surface", className: "bg-surface" },
  { name: "sunken", className: "bg-sunken" },
  { name: "line", className: "bg-line" },
  { name: "line-strong", className: "bg-line-strong" },
  { name: "ink", className: "bg-ink" },
  { name: "ink-2", className: "bg-ink-2" },
  { name: "ink-3", className: "bg-ink-3" },
  { name: "emerald", className: "bg-emerald" },
  { name: "emerald-soft", className: "bg-emerald-soft" },
  { name: "lime", className: "bg-lime" },
  { name: "btn", className: "bg-btn" },
  { name: "pos", className: "bg-pos" },
  { name: "neg", className: "bg-neg" },
  { name: "warn", className: "bg-warn" },
  { name: "violet", className: "bg-violet" },
  { name: "blue", className: "bg-blue" },
  { name: "bar-in", className: "bg-bar-in" },
  { name: "bar-out", className: "bg-bar-out" },
  { name: "bar-forecast", className: "bg-bar-forecast" },
]

const STATUS_GROUPS: { title: string; labels: string[] }[] = [
  { title: "Invoices", labels: ["Open", "Overdue", "Paid", "Draft", "Approved", "On hold"] },
  { title: "Expenses", labels: ["Flagged", "Review", "Receipt due", "Rejected", "Coded", "Done"] },
  { title: "Payments", labels: ["Waiting", "Scheduled", "Held", "Settled", "Matched", "Updated"] },
  { title: "Risk", labels: ["Blocked", "Cleared"] },
  { title: "Autonomy", labels: ["Acts alone", "Advises only", "Asks above £2,500", "Holds, never pays"] },
  { title: "Other", labels: ["Approval", "Forecast", "New", "No sign-up"] },
]

type InvoiceTab = keyof typeof invoiceTabs
const INVOICE_TAB_LIST = (Object.entries(invoiceTabs) as [InvoiceTab, number][]).map(([value, count]) => ({
  value,
  label: value,
  count,
}))

function KitSection({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <Panel>
      <PanelHeader title={title} subtitle={description} />
      <div className="flex flex-col gap-5 px-5 py-5">{children}</div>
    </Panel>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 md:grid-cols-[140px_minmax(0,1fr)] md:items-center md:gap-4">
      <Eyebrow>{label}</Eyebrow>
      <div className="flex flex-wrap items-center gap-2.5">{children}</div>
    </div>
  )
}

export default function KitPage() {
  const { theme, setTheme, toggleTheme } = useTheme()
  const [period, setPeriod] = useState<"30 days" | "Quarter" | "Year">("30 days")
  const [range, setRange] = useState<"30D" | "90D" | "6M" | "1Y">("30D")
  const [feed, setFeed] = useState<"All" | "Needs you" | "Done">("All")
  const [invoiceTab, setInvoiceTab] = useState<InvoiceTab>("All")
  const [switchOn, setSwitchOn] = useState(true)
  const [checked, setChecked] = useState(true)

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Design system · Tessera"
        title="Component kit"
        description="Every shared component and tone. Switch the theme to compare light and dark."
        actions={
          <>
            <Segmented<Theme>
              aria-label="Theme"
              options={[
                { value: "light", label: "Light" },
                { value: "dark", label: "Dark" },
              ]}
              value={theme}
              onValueChange={setTheme}
            />
            <Button variant="line" onClick={toggleTheme}>
              {theme === "dark" ? <Sun strokeWidth={1.9} /> : <Moon strokeWidth={1.9} />}
              Toggle theme
            </Button>
          </>
        }
      />

      <KitSection title="Tokens" description="Theme colours as Tailwind classes">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-10">
          {SWATCHES.map((swatch) => (
            <div key={swatch.name} className="min-w-0">
              <div className={`h-12 rounded-md border border-line ${swatch.className}`} />
              <p className="num mt-1.5 truncate text-[11.5px] text-ink-2">{swatch.name}</p>
            </div>
          ))}
        </div>
      </KitSection>

      <KitSection title="Status tags" description="Outlined, tinted, 5px marker. One tone per status word.">
        <Row label="Tones">
          {TONES.map((tone) => (
            <StatusTag key={tone} label={tone} tone={tone} />
          ))}
        </Row>
        {STATUS_GROUPS.map((group) => (
          <Row key={group.title} label={group.title}>
            {group.labels.map((label) => (
              <StatusTag key={label} label={label} title={`tone: ${statusTone[label] ?? "mute"}`} />
            ))}
          </Row>
        ))}
        <Row label="Custom">
          <StatusTag label="Risk score 89" tone="neg" />
          <StatusTag label="Risk score 72" tone="warn" />
          <StatusTag label="Unknown word" />
        </Row>
      </KitSection>

      <KitSection title="Agents" description="Lime always means an agent did it">
        <Row label="AgentChip">
          {AGENT_IDS.map((id) => (
            <AgentChip key={id} agent={id} />
          ))}
          <span className="text-ink-3" aria-hidden="true">
            ·
          </span>
          {AGENT_IDS.map((id) => (
            <AgentChip key={`${id}-compact`} agent={id} compact />
          ))}
        </Row>
        {GLYPH_SIZES.map((size) => (
          <Row key={size} label={`AgentGlyph ${size}`}>
            {AGENT_IDS.map((id) => (
              <AgentGlyph key={id} agent={id} size={size} />
            ))}
          </Row>
        ))}
        <Row label="LiveDot">
          <span className="flex items-center gap-1.5 text-[11.5px] leading-4 font-semibold text-emerald-text">
            <LiveDot />
            Watching
          </span>
          <span className="flex items-center gap-1.5 text-[12.5px] text-ink-2">
            <LiveDot />
            All systems normal
          </span>
        </Row>
      </KitSection>

      <KitSection title="Type, money and numbers" description="Geist for UI; Geist Mono with tabular figures for every number">
        <Row label="Headings">
          <div className="flex flex-col gap-1">
            <Eyebrow>Eyebrow · Friday 4 December</Eyebrow>
            <h1>H1 Good morning, Priya</h1>
            <h2>H2 Cash movement</h2>
            <h3>H3 Iris</h3>
            <p>Body 14/20: Five agents worked through the night.</p>
            <p className="text-[12.5px] leading-[18px] text-ink-2">Small 12.5/18: Money in and out each day</p>
            <p className="text-[11.5px] leading-4 text-ink-2">Tiny 11.5/16: Updated 9 min ago</p>
          </div>
        </Row>
        <Row label="KPI big">
          <span className="num text-[30px] leading-9 font-medium tracking-[-0.03em]">£3.18M</span>
          <span className="num text-[30px] leading-9 font-medium tracking-[-0.03em] text-pos">+£174K</span>
        </Row>
        <Row label="Money">
          <Money amount={21400} />
          <Money amount={1240.5} />
          <Money amount={65160} whole />
          <Money amount={3180000} compact />
          <Money amount={968000} compact />
        </Row>
        <Row label="Signed">
          <Money amount={18300} signed />
          <Money amount={-12500} signed />
          <Money amount={174000} signed compact />
          <Money amount={-438000} signed compact />
          <Money amount={0} signed />
        </Row>
        <Row label="Num">
          <Num>INV-2207</Num>
          <Num>PAY-6118</Num>
          <Num>1,140</Num>
          <Num>93.8%</Num>
          <Num className="text-ink-3">04:00</Num>
        </Row>
      </KitSection>

      <KitSection title="Controls" description="Buttons, inputs, switches and selectors">
        <Row label="Button">
          <Button onClick={() => toast("Ask Tessera is a demo: nothing was sent.")}>
            <Sparkles strokeWidth={1.9} />
            Ask Tessera
          </Button>
          <Button variant="line">
            <Download strokeWidth={1.9} />
            Export
          </Button>
          <Button variant="text">Why this matters</Button>
          <Button disabled>Disabled</Button>
        </Row>
        <Row label="Button sm">
          <Button size="sm">Review</Button>
          <Button size="sm" variant="line">
            Open agent
          </Button>
          <Button size="sm" variant="text">
            Call supplier
          </Button>
          <Button size="sm" variant="line">
            See all
            <ArrowRight strokeWidth={1.9} />
          </Button>
        </Row>
        <Row label="Icon button">
          <Button size="icon" variant="text" aria-label="Close">
            <X strokeWidth={1.9} />
          </Button>
          <Button size="icon" variant="line" aria-label="Download">
            <Download strokeWidth={1.9} />
          </Button>
          <Button size="icon-sm" variant="text" aria-label="Close">
            <X strokeWidth={1.9} />
          </Button>
        </Row>
        <Row label="Input / select">
          <Input aria-label="Search invoices" placeholder="Search customer, supplier or number" className="max-w-[300px]" />
          <Select defaultValue="both">
            <SelectTrigger aria-label="Invoice direction" className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="both">Money in and out</SelectItem>
              <SelectItem value="in">Money in</SelectItem>
              <SelectItem value="out">Money out</SelectItem>
            </SelectContent>
          </Select>
        </Row>
        <Row label="Switch / checkbox">
          <label className="flex items-center gap-2.5 text-sm">
            <Switch checked={switchOn} onCheckedChange={setSwitchOn} />
            Send payment reminders
          </label>
          <label className="flex items-center gap-2.5 text-sm text-ink-2">
            <Switch disabled />
            Write off balances under £50
          </label>
          <label className="flex items-center gap-2.5 text-sm">
            <Checkbox checked={checked} onCheckedChange={(value) => setChecked(value === true)} />
            Select PAY-6121
          </label>
          <label className="flex items-center gap-2.5 text-sm">
            <Checkbox checked="indeterminate" />
            Some selected
          </label>
        </Row>
        <Row label="Segmented">
          <Segmented aria-label="Period" options={["30 days", "Quarter", "Year"] as const} value={period} onValueChange={setPeriod} />
          <Segmented aria-label="Chart range" options={["30D", "90D", "6M", "1Y"] as const} value={range} onValueChange={setRange} />
          <Segmented
            aria-label="Activity filter"
            size="sm"
            options={["All", "Needs you", "Done"] as const}
            value={feed}
            onValueChange={setFeed}
          />
        </Row>
        <Row label="UnderlineTabs">
          <UnderlineTabs
            aria-label="Invoice status"
            tabs={INVOICE_TAB_LIST}
            value={invoiceTab}
            onValueChange={setInvoiceTab}
            className="w-full"
          />
        </Row>
        <Row label="Meter">
          <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {METERS.map((meter) => (
              <div key={meter.tone}>
                <div className="flex justify-between text-[12.5px] leading-[18px]">
                  <span>{meter.label}</span>
                  <Num className="text-ink-2">{meter.value}%</Num>
                </div>
                <Meter className="mt-1.5" value={meter.value} tone={meter.tone} label={meter.label} />
              </div>
            ))}
          </div>
        </Row>
      </KitSection>

      <div className="flex flex-col gap-2">
        <Eyebrow>KpiStrip · 5 and 4 columns</Eyebrow>
        <KpiStrip items={overviewKpis} />
      </div>
      <KpiStrip items={agentKpis} />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <Panel className="lg:col-span-7">
          <PanelHeader
            title="Cash movement"
            subtitle="Money in and out each day, with Nova’s 7-day forecast"
            action={
              <Segmented aria-label="Chart range" options={["30D", "90D", "6M", "1Y"] as const} value={range} onValueChange={setRange} />
            }
          />
          <div className="px-5 py-5">
            <div className="grid h-40 place-items-center rounded-md bg-sunken text-[12.5px] text-ink-3">Chart goes here</div>
          </div>
          <AgentNote
            agent="nova"
            className="mx-5 mb-5"
            updated="9 min ago"
            actions={
              <>
                <Button size="sm" variant="line">
                  See the forecast
                </Button>
                <Button size="sm" variant="text">
                  Why this matters
                </Button>
              </>
            }
          >
            {novaOverviewNote}
          </AgentNote>
        </Panel>

        <AgentSummaryPanel
          className="lg:col-span-5"
          agent="iris"
          note={irisNote}
          recent={irisRecent}
          stats={[
            { label: "Matched", value: "38 of 39" },
            { label: "Held", value: "1" },
            { label: "Reminders", value: "3" },
          ]}
        />
      </div>

      <Panel>
        <PanelHeader title="Panel header, no border" subtitle="Used above UnderlineTabs" bordered={false} action={<Button size="sm" variant="line">Action</Button>} />
        <div className="px-5">
          <UnderlineTabs aria-label="Invoice status" tabs={INVOICE_TAB_LIST} value={invoiceTab} onValueChange={setInvoiceTab} />
        </div>
        <p className="px-5 py-4 text-[12.5px] text-ink-2">
          Showing <span className="text-ink">{invoiceTab}</span>: <Num>{invoiceTabs[invoiceTab]}</Num> invoices.
        </p>
      </Panel>
    </PageContainer>
  )
}
