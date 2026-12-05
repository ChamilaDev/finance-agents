// Tessera mock data. Copy to src/data/mock-data.ts.
// Fictional company, people, customers, suppliers and banks. "Now" = Fri 4 Dec 2026. Currency GBP.
import type { AgentId, Tone } from "@/lib/status";

export const NOW = "2026-12-04T08:30:00+00:00";
export const company = { name: "Marlowe & Finch Ltd", short: "Marlowe & Finch", initials: "M&F", currency: "GBP", city: "London" };
export const user = { name: "Priya Raman", initials: "PR", role: "Head of Finance" };
export const team = [
  { name: "Priya Raman", team: "Finance" }, { name: "Tom Achebe", team: "Operations" }, { name: "Ana Lopes", team: "Marketing" },
  { name: "Sam Whitlock", team: "Digital" }, { name: "Josh Carter", team: "Workshop" },
];

// ---------- KPIs ----------
export const overviewKpis = [
  { label: "Cash on hand", value: "£3.18M", deltaText: "+5.2%", deltaTone: "pos", hint: "vs last 30 days" },
  { label: "Owed to us", value: "£968K", deltaText: "£212K", deltaTone: "warn", hint: "overdue" },
  { label: "We owe", value: "£412K", hint: "£88K due this week" },
  { label: "Spend this month", value: "£356K", deltaText: "−3.1%", deltaTone: "pos", hint: "vs November" },
  { label: "Net cash flow", value: "+£174K", valueTone: "pos", deltaText: "+9.8%", deltaTone: "pos", hint: "vs last 30 days" },
] as const;

// ---------- Agents ----------
export type Agent = {
  id: AgentId; name: string; initial: string; role: string; since: string; status: string;
  description: string; stats: { label: string; value: string }[]; autonomy: string; sidebarMetric: string; sidebarTone?: "neg";
  overviewLine: string; overviewMetric: string; overviewMetricTone?: "warn" | "neg"; coverage?: number; coverageNote?: string;
  readsFrom?: string; permissions?: { label: string; on: boolean }[];
};
export const agents: Agent[] = [
  { id: "iris", name: "Iris", initial: "I", role: "Receivables", since: "March 2025", status: "Watching",
    description: "Matches invoices to POs, catches duplicates and chases late payers.",
    stats: [{ label: "Watching", value: "1,140" }, { label: "Actions today", value: "4" }, { label: "Coverage", value: "99.4%" }],
    autonomy: "Acts alone", sidebarMetric: "4 today", overviewLine: "Watching 1,140 invoices", overviewMetric: "4 today",
    coverage: 99.4, coverageNote: "7 invoices last month needed a person, all with missing POs.",
    readsFrom: "Sales ledger, accounts inbox, purchase orders",
    permissions: [
      { label: "Match invoices to purchase orders", on: true }, { label: "Send payment reminders to customers", on: true },
      { label: "Hold invoices that look like duplicates", on: true }, { label: "Write off balances under £50", on: false },
    ] },
  { id: "milo", name: "Milo", initial: "M", role: "Spend", since: "March 2025", status: "Watching",
    description: "Codes card and expense spend, checks policy and asks for missing receipts.",
    stats: [{ label: "Watching", value: "790" }, { label: "Flags today", value: "6" }, { label: "Auto-coded", value: "97.2%" }],
    autonomy: "Acts alone", sidebarMetric: "6 flags", overviewLine: "Watching 790 expenses", overviewMetric: "6 flags", overviewMetricTone: "warn" },
  { id: "nova", name: "Nova", initial: "N", role: "Cash", since: "April 2025", status: "Forecasting",
    description: "Reconciles bank accounts and refreshes the cash forecast every 30 minutes.",
    stats: [{ label: "Monitoring", value: "£3.18M" }, { label: "Next forecast", value: "21 min" }, { label: "Accounts", value: "4 of 4" }],
    autonomy: "Advises only", sidebarMetric: "21 min", overviewLine: "Next forecast in 21 min", overviewMetric: "£3.18M" },
  { id: "otto", name: "Otto", initial: "O", role: "Payables", since: "April 2025", status: "Active",
    description: "Prepares supplier payments and releases what your policy allows.",
    stats: [{ label: "Paid, 30 days", value: "231" }, { label: "Awaiting you", value: "9" }, { label: "Auto-released", value: "88%" }],
    autonomy: "Asks above £2,500", sidebarMetric: "9 waiting", overviewLine: "9 waiting for approval", overviewMetric: "231 paid" },
  { id: "vera", name: "Vera", initial: "V", role: "Risk", since: "May 2025", status: "Watching",
    description: "Scores every outgoing payment and holds anything that looks wrong.",
    stats: [{ label: "Scored", value: "99.1%" }, { label: "Open alerts", value: "2" }, { label: "Blocked, 30 days", value: "£31,960" }],
    autonomy: "Holds, never pays", sidebarMetric: "2 alerts", sidebarTone: "neg", overviewLine: "99.1% of payments scored", overviewMetric: "2 alerts", overviewMetricTone: "neg" },
];
export const agentKpis = [
  { label: "Handled alone · 30 days", value: "93.8%", hint: "2,163 of 2,306 tasks" },
  { label: "Hours saved · 30 days", value: "412 h", hint: "about 2.6 people’s time" },
  { label: "Overruled by your team", value: "1.4%", deltaText: "−0.6 pts", deltaTone: "pos", hint: "vs October" },
  { label: "Waiting on a person", value: "31", valueTone: "warn", hint: "oldest 2 days" },
] as const;
export const automation = { handledPct: 93.8, handled: 2163, total: 2306, toTeam: 143 };
export const handedToTeam = [
  { ref: "PAY-6118", party: "Mossgrove Textiles", agent: "vera" as AgentId, why: "Bank details changed 2 days ago", with: "Priya Raman", amount: 21400 },
  { ref: "INV-88231", party: "Ferro Hardware", agent: "iris" as AgentId, why: "No purchase order on file", with: "Tom Achebe", amount: 4980 },
  { ref: "EXP-5512", party: "Pixelworks Ads", agent: "milo" as AgentId, why: "Two charges, same amount, 4 minutes apart", with: "Ana Lopes", amount: 2940 },
  { ref: "PAY-6124", party: "Tallis Leasing", agent: "otto" as AgentId, why: "Above the £2,500 auto-release limit", with: "Priya Raman", amount: 12500 },
];
export const teamLimits = [
  { label: "Never pay a new supplier on the first invoice", on: true },
  { label: "Ask before anything over £10,000", on: true },
  { label: "Quiet hours 20:00–07:00 for customer emails", on: true },
  { label: "Let agents learn from your corrections", on: true },
];

// ---------- Overview ----------
export const waitingOnYou = [
  { tag: "Risk score 89", tone: "neg" as Tone, amount: "£21,400", title: "Supplier bank details changed", context: "Mossgrove Textiles · PAY-6118 · held by Vera", action: "Review", to: "/risk", primary: true },
  { tag: "Approval", tone: "violet" as Tone, amount: "£65,160", title: "9 supplier payments", context: "Prepared by Otto · first one due Mon 7 Dec", action: "Open queue", to: "/payments" },
  { tag: "Overdue 38 days", tone: "warn" as Tone, amount: "£18,950", title: "Clerkenwell Lofts · INV-2139", context: "Two reminders sent by Iris, no reply", action: "View invoice", to: "/invoices" },
  { tag: "Forecast", tone: "blue" as Tone, amount: "in 26 days", title: "Cash could dip under £2.6M", context: "Only in the slow-payer scenario, around 30 Dec", action: "See scenarios", to: "/cash" },
];
export const agentActivity = [
  { agent: "vera" as AgentId, action: "Held a payment after a bank change", context: "Mossgrove Textiles · PAY-6118", amount: "£21,400", tag: "Held", time: "06:12", needsYou: true },
  { agent: "iris" as AgentId, action: "Matched invoice to purchase order", context: "Oakline Timber · INV-88214 ↔ PO-3310", amount: "£14,860", tag: "Matched", time: "05:48" },
  { agent: "otto" as AgentId, action: "Queued Monday’s payment run", context: "11 suppliers · run on 7 Dec", amount: "£38,240", tag: "Scheduled", time: "05:30" },
  { agent: "milo" as AgentId, action: "Coded 41 card transactions", context: "Design team cards · 2 sent back for receipts", amount: "£6,315", tag: "Done", time: "04:55" },
  { agent: "nova" as AgentId, action: "Reconciled four bank accounts", context: "All balances agree with the ledger", amount: "—", tag: "Updated", time: "04:00" },
];
export const novaOverviewNote = "Spend is 3.1% lower than November, but two hotel clients are paying slower than usual. If Harbourline Hotels settles INV-2207 by 11 Dec, cash stays above your £2.6M floor through January.";

// ---------- Cash ----------
// 30 days actuals (4 Nov – 3 Dec) + 7 days forecast. Values in £K. Totals: in 612, out 438, net +174.
export const cashDaily = (() => {
  const inflow = [18,20,14,23,26,15,13,64,11,23,20,12,18,26,21,18,15,13,18,16,10,18,58,16,15,19,19,21,12,20];
  const outflow = [14,18,9,7,9,17,10,4,11,4,11,52,18,9,16,16,12,16,17,8,10,61,11,4,5,4,17,11,19,18];
  const days: { date: string; in: number; out: number; forecast: boolean }[] = [];
  const start = new Date("2026-11-04");
  for (let i = 0; i < 37; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    const label = d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
    days.push(i < 30 ? { date: label, in: inflow[i], out: outflow[i], forecast: false }
      : { date: label, in: [40,44,38,46,41,43,39][i - 30], out: [30,34,52,28,31,36,30][i - 30], forecast: true });
  }
  return days;
})();
export const cashTotals = { in: 612000, out: 438000, net: 174000 };
export const cashKpis = [
  { label: "Cash on hand", value: "£3.18M", deltaText: "+5.2%", deltaTone: "pos", hint: "vs 30 days ago" },
  { label: "Net cash flow", value: "+£174K", valueTone: "pos", hint: "last 30 days" },
  { label: "Forecast · 31 Jan", value: "£3.06M", hint: "expected case" },
  { label: "Cash floor", value: "£2.60M", hint: "£580K headroom today" },
  { label: "Days above floor", value: "56", hint: "tightest on 30 Dec", hintTone: "warn" },
] as const;
export const novaCashNote = "The forecast rose £31K after Harbourline confirmed 9 Dec for INV-2207. In the expected case cash never touches the £2.6M floor. Only the slow-payer case dips under it, for four days around 30 Dec, after payroll and the VAT payment.";
export const bankAccounts = [
  { name: "Operating", bank: "Thamesbank ·· 2210", balance: 1846500 },
  { name: "Reserve", bank: "Kingsway Treasury ·· 0947", balance: 800000 },
  { name: "Payroll", bank: "Thamesbank ·· 5531", balance: 402300 },
  { name: "Card float", bank: "Payments wallet", balance: 131200 },
];
export const scenarios = [
  { name: "Expected", detail: "Customers keep paying at today’s pace", dec: "£2.94M", jan: "£3.06M", feb: "£3.21M", lowest: "£2.81M · 30 Dec", tone: "pos" as Tone },
  { name: "Slow payers", detail: "Overdue £212K slips another month", dec: "£2.71M", jan: "£2.79M", feb: "£2.95M", lowest: "£2.54M · 30 Dec", tone: "warn" as Tone },
  { name: "Strong December", detail: "Harbourline and Saltmarsh pay early", dec: "£3.08M", jan: "£3.24M", feb: "£3.39M", lowest: "£2.97M · 30 Dec", tone: "pos" as Tone },
];
export const comingUp = [
  { date: "7 Dec", title: "Supplier payment run", detail: "11 suppliers · 2 need approval", amount: -38240 },
  { date: "9 Dec", title: "Harbourline Hotels · INV-2207", detail: "Promised by their finance team", amount: 64300 },
  { date: "25 Dec", title: "December rent", detail: "Tallis Leasing", amount: -25000 },
  { date: "28 Dec", title: "Payroll", detail: "72 employees", amount: -172400 },
  { date: "30 Dec", title: "VAT payment", detail: "HMRC, quarter to November", amount: -118600 },
  { date: "2 Jan", title: "Fenwick Living · INV-2219", detail: "Usually pays 2 days early", amount: 22900 },
];

// ---------- Invoices ----------
export const invoiceKpis = [
  { label: "Owed to us", value: "£968K", hint: "42 open invoices" },
  { label: "Overdue", value: "£212K", valueTone: "warn", hint: "oldest 52 days" },
  { label: "We owe", value: "£412K", hint: "34 bills" },
  { label: "Due this week", value: "£88K", hint: "11 bills by 11 Dec" },
  { label: "Days to collect", value: "31", deltaText: "−4 days", deltaTone: "pos", hint: "vs last quarter" },
] as const;
export const aging = [
  { label: "Not due yet", amount: 756400, pct: 78.1, tone: "emerald" },
  { label: "1–30 days late", amount: 118620, pct: 12.3, tone: "warn" },
  { label: "31–60 days late", amount: 74030, pct: 7.6, tone: "neg-soft" },
  { label: "Over 60 days", amount: 18950, pct: 2.0, tone: "neg" },
] as const;
export const largestOverdue = [
  { customer: "Saltmarsh Retail", ref: "INV-2152", late: "30 days late", amount: 41780 },
  { customer: "Arden Hospitality", ref: "INV-2161", late: "22 days late", amount: 37200 },
  { customer: "Wren Office Group", ref: "INV-2170", late: "17 days late", amount: 29640 },
];
export const irisNote = "Matched 38 of 39 new supplier invoices to their purchase orders. One from Brightwire Freight is a duplicate of INV-88160, so I held it. Harbourline Hotels promised to pay INV-2207 on 9 Dec, which clears about a third of what’s overdue.";
export const irisRecent = [
  { text: "Held INV-88197 as a duplicate", time: "2 min ago" }, { text: "Sent a reminder for INV-2139", time: "38 min ago" },
  { text: "Matched INV-88214 to PO-3310", time: "1 h ago" }, { text: "Applied a £58,000 payment from Harbourline", time: "3 h ago" },
];
export type Invoice = { party: string; ref: string; direction: "Receivable" | "Payable"; po: string; issued: string; due: string; late?: string; amount: number; status: string };
export const invoices: Invoice[] = [
  { party: "Clerkenwell Lofts", ref: "INV-2139", direction: "Receivable", po: "CTR-0118", issued: "22 Oct", due: "27 Oct", late: "38 days late", amount: 18950, status: "Overdue" },
  { party: "Harbourline Hotels", ref: "INV-2207", direction: "Receivable", po: "CTR-0124", issued: "9 Nov", due: "9 Dec", amount: 64300, status: "Open" },
  { party: "Saltmarsh Retail", ref: "INV-2152", direction: "Receivable", po: "CTR-0109", issued: "20 Oct", due: "4 Nov", late: "30 days late", amount: 41780, status: "Overdue" },
  { party: "Arden Hospitality", ref: "INV-2161", direction: "Receivable", po: "CTR-0121", issued: "28 Oct", due: "12 Nov", late: "22 days late", amount: 37200, status: "Overdue" },
  { party: "Wren Office Group", ref: "INV-2170", direction: "Receivable", po: "CTR-0130", issued: "2 Nov", due: "17 Nov", late: "17 days late", amount: 29640, status: "Overdue" },
  { party: "Kiln Studios", ref: "INV-2214", direction: "Receivable", po: "CTR-0133", issued: "16 Nov", due: "16 Dec", amount: 12480, status: "Open" },
  { party: "Fenwick Living", ref: "INV-2219", direction: "Receivable", po: "CTR-0127", issued: "20 Nov", due: "20 Dec", amount: 22900, status: "Open" },
  { party: "Juniper & Co Interiors", ref: "INV-2221", direction: "Receivable", po: "CTR-0140", issued: "1 Dec", due: "31 Dec", amount: 9600, status: "Draft" },
  { party: "Harbourline Hotels", ref: "INV-2188", direction: "Receivable", po: "CTR-0124", issued: "12 Oct", due: "11 Nov", amount: 58000, status: "Paid" },
  { party: "Oakline Timber", ref: "INV-88214", direction: "Payable", po: "PO-3310", issued: "28 Nov", due: "12 Dec", amount: 14860, status: "Approved" },
  { party: "Brightwire Freight", ref: "INV-88197", direction: "Payable", po: "PO-3302", issued: "26 Nov", due: "10 Dec", amount: 3420, status: "On hold" },
];
export const invoiceTabs = { All: 76, Open: 29, Overdue: 13, "On hold": 1, Paid: 33 };

// ---------- Expenses ----------
export const expenseKpis = [
  { label: "Spend this month", value: "£356K", deltaText: "−3.1%", deltaTone: "pos", hint: "vs November" },
  { label: "Needs review", value: "6", valueTone: "warn", hint: "£9,870 in total" },
  { label: "Outside policy", value: "4", hint: "2 still missing a receipt" },
  { label: "Coded automatically", value: "97.2%", hint: "768 of 790 expenses" },
] as const;
// Mosaic tiles: col/row spans in a 6-column grid with 84px rows.
export const spendMosaic = [
  { label: "Payroll", amount: 172400, note: "48% of spend · −0.8%", cols: 3, rows: 3, style: "ink" },
  { label: "Raw materials", amount: 68900, note: "19% · +14% timber prices", noteTone: "neg", cols: 3, rows: 2, style: "emerald" },
  { label: "Marketing", amount: 38200, change: "+27%", changeTone: "neg", cols: 2, rows: 1, style: "sunken" },
  { label: "Rent", amount: 25000, cols: 1, rows: 1, style: "sunken" },
  { label: "Freight", amount: 21600, change: "−9%", changeTone: "pos", cols: 2, rows: 1, style: "sunken" },
  { label: "Software", amount: 14300, change: "−12%", changeTone: "pos", cols: 2, rows: 1, style: "sunken" },
  { label: "Travel & other", amount: 15600, change: "−31%", changeTone: "pos", cols: 2, rows: 1, style: "sunken" },
] as const;
export const miloNote = "Marketing is up 27%, almost all from one £9,200 trade-show booking that matches the brief Ana shared. Timber is up 14% on price, not volume. Two people still owe receipts after a reminder on Tuesday.";
export const expenses = [
  { merchant: "Pixelworks Ads", ref: "EXP-5512", holder: "Ana Lopes", team: "Marketing", category: "Marketing", date: "3 Dec", status: "Flagged", note: "Same amount charged twice, 4 min apart", amount: 2940 },
  { merchant: "Design Week London", ref: "EXP-5509", holder: "Ana Lopes", team: "Marketing", category: "Marketing", date: "2 Dec", status: "Review", note: "Above £5,000 card limit; matches campaign brief", amount: 9200 },
  { merchant: "Great Western Rail", ref: "EXP-5504", holder: "Tom Achebe", team: "Operations", category: "Travel", date: "1 Dec", status: "Receipt due", note: "Reminder sent Tuesday", amount: 186 },
  { merchant: "Cloudhaven", ref: "EXP-5498", holder: "Sam Whitlock", team: "Digital", category: "Software", date: "1 Dec", status: "Approved", note: "Annual plan, matches last year", amount: 2140 },
  { merchant: "Ferro Hardware", ref: "EXP-5490", holder: "Josh Carter", team: "Workshop", category: "Raw materials", date: "30 Nov", status: "Approved", note: "Within the workshop’s usual range", amount: 1320 },
  { merchant: "The Ivy Market Grill", ref: "EXP-5486", holder: "Priya Raman", team: "Finance", category: "Entertainment", date: "28 Nov", status: "Rejected", note: "Personal card used by mistake, refunded", amount: 214 },
];

// ---------- Payments ----------
export const paymentKpis = [
  { label: "Waiting for approval", value: "£65,160", hint: "9 payments", hintTone: "warn" },
  { label: "Scheduled", value: "£186K", hint: "14 payments by 18 Dec" },
  { label: "Paid · 30 days", value: "£341K", hint: "231 payments" },
  { label: "Released by policy", value: "88%", hint: "203 of 231, no person needed" },
] as const;
export const approvalQueue = [
  { supplier: "Tallis Leasing", why: "Rent, matches lease schedule", category: "Facilities", due: "7 Dec", amount: 12500, preselected: true },
  { supplier: "Oakline Timber", why: "Matches PO-3318, price +4%", category: "Raw materials", due: "7 Dec", amount: 9840, preselected: true },
  { supplier: "Brightwire Freight", why: "3 deliveries, all signed for", category: "Freight", due: "8 Dec", amount: 6120, preselected: true },
  { supplier: "Mossgrove Textiles", why: "Held by Vera, bank details changed", category: "Fabrics", due: "8 Dec", amount: 21400, preselected: false, flag: "Held" },
  { supplier: "Quaystone Insurance", why: "Annual renewal, +6% on last year", category: "Insurance", due: "9 Dec", amount: 4860, preselected: true },
  { supplier: "Pennant Payroll", why: "Monthly service, unchanged", category: "Payroll services", due: "9 Dec", amount: 2980, preselected: true },
  { supplier: "Ferro Hardware", why: "Matches PO-3322", category: "Raw materials", due: "10 Dec", amount: 3140, preselected: true },
  { supplier: "Cloudhaven", why: "Usage up 11%, within contract", category: "Software", due: "10 Dec", amount: 2760, preselected: true },
  { supplier: "Kestle Signage", why: "New supplier, first invoice", category: "Marketing", due: "11 Dec", amount: 1560, preselected: false, flag: "New" },
]; // total £65,160 · preselected £42,200
export const ottoNote = "Nine payments are over the £2,500 auto-release limit or need a second look. I pre-selected the seven that match a purchase order, a contract or last month’s amount. I left the Mossgrove payment for Vera’s check and the new Kestle Signage supplier for you.";
export const paymentRuns = [
  { date: "7 Dec", count: 11, note: "2 still need approval", amount: 38240, warn: true },
  { date: "9 Dec", count: 4, note: "2 still need approval", amount: 14610, warn: true },
  { date: "11 Dec", count: 6, note: "3 still need approval", amount: 19880, warn: true },
  { date: "18 Dec", count: 3, note: "All approved", amount: 113300, warn: false },
];
export const payments = [
  { supplier: "Tallis Leasing", ref: "PAY-6124", category: "Facilities", method: "Faster Payment", due: "7 Dec", status: "Waiting", check: "Matches lease schedule", amount: 12500 },
  { supplier: "Mossgrove Textiles", ref: "PAY-6118", category: "Fabrics", method: "Faster Payment", due: "8 Dec", status: "On hold", check: "Bank details changed 2 days ago", amount: 21400 },
  { supplier: "Pennant Payroll", ref: "PAY-6112", category: "Payroll services", method: "Direct Debit", due: "9 Dec", status: "Scheduled", check: "Recurring, unchanged", amount: 2980 },
  { supplier: "Oakline Timber", ref: "PAY-6105", category: "Raw materials", method: "Faster Payment", due: "4 Dec", status: "Paid", check: "Matched PO-3310", amount: 14860 },
];

// ---------- Risk ----------
export const riskKpis = [
  { label: "Open alerts", value: "2", valueTone: "neg", hint: "highest score 89" },
  { label: "Payments scored", value: "99.1%", hint: "2,285 of 2,306" },
  { label: "Blocked · 30 days", value: "£31,960", hint: "4 payments" },
  { label: "Time to review", value: "14 min", deltaText: "−5 min", deltaTone: "pos", hint: "vs last 30 days" },
] as const;
export const riskAlerts = [
  { score: 89, tone: "neg" as Tone, title: "Possible supplier impersonation", ref: "PAY-6118", party: "Mossgrove Textiles", caught: "3 Dec, 06:12", amount: 21400,
    reasons: ["Bank account changed 2 days ago, by email, not through the supplier portal", "Amount is 3.8× this supplier’s 90-day average", "The request came from a look-alike domain: mossgrove-textile.co (missing “s”)"],
    actions: ["Keep it held", "Call supplier on file number", "Release anyway"] },
  { score: 72, tone: "warn" as Tone, title: "Duplicate card charge", ref: "EXP-5512", party: "Pixelworks Ads", caught: "3 Dec, 16:40", amount: 2940,
    reasons: ["Two charges for the same amount, 4 minutes apart", "First time this card has been used with this merchant"],
    actions: ["Dispute second charge", "Mark as fine"] },
];
export const veraNote = "I’m holding the Mossgrove payment. The new bank details came by email from a domain one letter off the real one. Please confirm by phone on the number we already have before releasing anything.";
export const riskSignals = [
  { label: "New counterparty", count: 14 }, { label: "Unusual amount", count: 9 }, { label: "Duplicate charge", count: 6 },
  { label: "Bank details changed", count: 4, alert: true }, { label: "Out-of-hours request", count: 3 },
];
export const protectionRules = [
  { label: "Hold payments after a bank change in the last 7 days", note: "Caught 4 in November", on: true },
  { label: "Hold payments over 3× a supplier’s 90-day average", note: "Caught 7, 6 released after review", on: true },
  { label: "Flag duplicate charges within 10 minutes", note: "Caught 6 card charges", on: true },
  { label: "Flag requests outside 07:00–20:00", note: "Raises the score; doesn’t hold on its own", on: true },
  { label: "Block suppliers without a verified VAT number", note: "Off: these are held for review instead", on: false },
];
export const riskEvents = [
  { event: "Supplier impersonation", ref: "RSK-0418", party: "Mossgrove Textiles", score: 89, status: "Open", amount: 21400 },
  { event: "Duplicate charge", ref: "RSK-0417", party: "Pixelworks Ads", score: 72, status: "Open", amount: 2940 },
  { event: "Card used abroad", ref: "RSK-0412", party: "Unknown merchant, Tallinn", score: 93, status: "Blocked", amount: 1680 },
  { event: "New supplier", ref: "RSK-0409", party: "Kestle Signage", score: 61, status: "Cleared", amount: 1560 },
];

// ---------- Ledger ----------
export const ledgerKpis = [
  { label: "Transactions", value: "2,306", hint: "4 Nov – 3 Dec" },
  { label: "Money in", value: "£612K", valueTone: "pos", deltaText: "+7.4%", deltaTone: "pos", hint: "vs prior 30 days" },
  { label: "Money out", value: "£438K", deltaText: "−3.1%", deltaTone: "pos", hint: "vs prior 30 days" },
  { label: "Net", value: "+£174K", valueTone: "pos", deltaText: "+9.8%", deltaTone: "pos", hint: "vs prior 30 days" },
] as const;
export const ledgerTabs = { All: 2306, Payments: 231, Expenses: 1694, Invoices: 381 };
export const transactions = [
  { party: "Harbourline Hotels", ref: "TX-40219", kind: "Invoice paid", category: "Contract sales", agent: "iris" as AgentId, status: "Settled", amount: 46200, date: "4 Dec" },
  { party: "Oakline Timber", ref: "TX-40216", kind: "Supplier payment", category: "Raw materials", agent: "otto" as AgentId, status: "Paid", amount: -14860, date: "4 Dec" },
  { party: "Cloudhaven", ref: "TX-40211", kind: "Card", category: "Software", agent: "milo" as AgentId, status: "Coded", amount: -2140, date: "3 Dec" },
  { party: "Mossgrove Textiles", ref: "TX-40207", kind: "Supplier payment", category: "Fabrics", agent: "vera" as AgentId, status: "Held", amount: -21400, date: "3 Dec" },
  { party: "Saltmarsh Retail", ref: "TX-40203", kind: "Invoice", category: "Retail sales", agent: "iris" as AgentId, status: "Overdue", amount: 41780, date: "3 Dec" },
  { party: "Pennant Payroll", ref: "TX-40198", kind: "Direct Debit", category: "Payroll services", agent: "otto" as AgentId, status: "Scheduled", amount: -2980, date: "2 Dec" },
  { party: "Pixelworks Ads", ref: "TX-40194", kind: "Card", category: "Marketing", agent: "vera" as AgentId, status: "Flagged", amount: -2940, date: "2 Dec" },
  { party: "Fenwick Living", ref: "TX-40190", kind: "Invoice paid", category: "Contract sales", agent: "iris" as AgentId, status: "Settled", amount: 18300, date: "2 Dec" },
  { party: "Tallis Leasing", ref: "TX-40186", kind: "Supplier payment", category: "Facilities", agent: "otto" as AgentId, status: "Waiting", amount: -12500, date: "1 Dec" },
  { party: "Brightwire Freight", ref: "TX-40181", kind: "Supplier payment", category: "Freight", agent: "otto" as AgentId, status: "Paid", amount: -6120, date: "1 Dec" },
];

// ---------- Agent panel recent actions ----------
export const agentRecent: Record<AgentId, { title: string; context: string; time: string }[]> = {
  iris: [
    { title: "Matched INV-88214 to PO-3310", context: "Oakline Timber · £14,860 · three-way match passed", time: "05:48" },
    { title: "Sent second reminder for INV-2139", context: "Clerkenwell Lofts · £18,950 · 38 days late", time: "Yesterday" },
    { title: "Held INV-88197 as a duplicate", context: "Brightwire Freight · £3,420 · same as INV-88160", time: "Yesterday" },
  ],
  milo: [{ title: "Flagged a duplicate charge, EXP-5512", context: "Pixelworks Ads · £2,940", time: "6 min ago" }, { title: "Coded 41 card transactions", context: "Design team cards", time: "05:00" }],
  nova: [{ title: "Reconciled four bank accounts", context: "All balances agree with the ledger", time: "04:00" }, { title: "Refreshed the forecast", context: "+£31K after Harbourline confirmed 9 Dec", time: "9 min ago" }],
  otto: [{ title: "Queued Monday’s payment run", context: "11 suppliers · £38,240", time: "05:30" }, { title: "Released 6 payments by policy", context: "All under £2,500 and matched", time: "Today" }],
  vera: [{ title: "Held PAY-6118", context: "Mossgrove Textiles · £21,400 · score 89", time: "06:12" }, { title: "Cleared Kestle Signage", context: "New supplier, verified by phone", time: "Yesterday" }],
};

// ---------- formatting ----------
export const gbp = (n: number, opts: { sign?: boolean } = {}) => {
  const s = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(Math.abs(n));
  if (n < 0) return `−${s}`;
  return opts.sign ? `+${s}` : s;
};
export const agentById = (id: AgentId) => agents.find((a) => a.id === id)!;
