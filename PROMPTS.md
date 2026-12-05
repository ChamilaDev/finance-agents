# Tessera: prompts for Claude Code

## Before you start
1. Unzip this pack into `E:\work\PORTFOLIO-PROJECTS\`, then rename the folder from `tessera-handoff` to `tessera`.
2. Make sure `CLAUDE.md` sits directly inside `tessera` (not one folder deeper).
3. Open a terminal there and run `claude`. Claude Code reads `CLAUDE.md` automatically.
4. Paste the prompts **one at a time**, in order. After each one, check it in the browser (`npm run dev`) before pasting the next.
5. Don’t rename `design-system`, `mock-data` or `reference`; the prompts look for them by name.

Tip: switch to plan mode (Shift+Tab twice) for prompt 1, approve the plan, then let it run.

---

## Prompt 1: Project setup and theme
```
Read CLAUDE.md, DESIGN.md and SCREENS.md first.

Set up the project in this folder (keep the existing docs and folders):
- Vite + React + TypeScript, following the official shadcn/ui Vite guide (https://ui.shadcn.com/docs/installation/vite) with Tailwind CSS v4 and the "@/" alias.
- Install react-router-dom, lucide-react, recharts, sonner and tw-animate-css.
- Replace src/index.css with design-system/globals.css.
- Copy design-system/status.ts to src/lib/status.ts and mock-data/mock-data.ts to src/data/mock-data.ts. Fix import paths.
- Add shadcn components: button, input, select, checkbox, switch, tabs, table, sheet, dialog, dropdown-menu, tooltip, separator, scroll-area, sonner, chart, popover, command.
- Restyle them to DESIGN.md: no shadows anywhere, hairline borders, button h-34 radius 6 with variants main / line / text / sm, input h-36 radius 6, switch 32×18 with an emerald "on" state, sheet with a hairline left border and the scrim colour.
- Add src/lib/theme.ts (light/dark toggle on <html>, saved to localStorage, defaults to the system setting) and src/lib/format.ts (gbp, compact GBP like £3.18M / £968K, signed amounts with a real minus sign).

Run npm run build and npm run lint, fix every error, and show me the folder tree.
```

## Prompt 2: Shared components and a kit page
```
Build src/components/common per DESIGN.md section 4:
StatusTag (uses toneFor from src/lib/status.ts), AgentChip, AgentGlyph (sizes 20 / 34 / 44 / 48), LiveDot, KpiStrip (one panel split by vertical hairlines; each cell has an eyebrow label, a mono "big" value with an optional tone, and a hint line with an optional coloured delta), Panel and PanelHeader, AgentNote (dashed box with the agent chip, text, actions and an "Updated …" stamp), AgentSummaryPanel (glyph header, note, recent list, 3 stat cells), Meter, Segmented, UnderlineTabs (with mono counts), Money (mono, tabular, coloured for money in), Eyebrow, PageHeader (eyebrow, H1, description, actions slot).

Then add a /kit route showing every component and every tone, with a theme toggle, so I can compare light and dark. Tokens only: no hex values in components.
Run build and lint, then fix everything.
```

## Prompt 3: App shell with the dark sidebar
```
Build the AppShell and Sidebar from reference/Sidebar.dc.html:
- The sidebar is 232px wide, full height, and dark in BOTH themes (sidebar-* tokens). Top to bottom: logo (2×2 tile mark with one lime tile) + "Tessera"; workspace switcher (dropdown: Marlowe & Finch · GBP · London); "Search or ask Tessera" button that opens a command palette (shadcn command) searching invoices, payments, expenses and agents from mock data; nav groups Workspace / Money / Control with icons and count badges (Payments 9, Risk 2 in red); "Agents running" list (lime initial tile, name, live metric; clicking opens the agent panel); bottom buttons Theme (works), Notifications (popover) and Settings (toast); user card.
- Active item: lime text on a lime 12% tint.
- Content column: no top bar. Pages use PageHeader.
- Below 1280px the sidebar collapses to a 64px icon rail with tooltips; below 768px it becomes a Sheet with a menu button.
- Add every route from SCREENS.md with a placeholder page. /login has no shell.
Run build and lint, then fix everything.
```

## Prompt 4: Overview
```
Build "/" to match reference/Main.dc.html using mock data:
PageHeader (eyebrow date + company, "Good morning, Priya", subtitle; Segmented, Export, "Ask Tessera"); KpiStrip from overviewKpis; an 8/4 row with the Cash movement panel (legend with totals, chart, Nova AgentNote) and "Waiting on you"; an 8/4 row with the Agent activity feed (Segmented All / Needs you / Done filters it) and "Your agents" with the 93.8% meter; then Latest transactions with UnderlineTabs (All / Money in / Money out, filtering the table).
Cash chart: Recharts bars from cashDaily. Inflow goes up, outflow goes down (negative values), forecast days are lighter on a sunken band labelled FORECAST, net is a thin ink line, dashed hairline grid, mono axis labels and a tooltip. It must work in dark mode.
Run build and lint, then fix everything.
```

## Prompt 5: Agent panel and the Agents page
```
Build the agent panel (reference/AgentPanel.dc.html) as a right Sheet, 480px, that opens for any agent via ?agent=<id> on any page, from the sidebar, agent cards and every "Open agent" button. Contents: header, description, coverage meter (where the agent has one), definition list, permission switches (local state), recent actions from agentRecent, and footer actions. "Pause" turns the agent's live dot grey everywhere and shows a toast.
Then build /agents (reference/Agents.dc.html): KpiStrip, the 5 agent cards plus the dashed "Add an agent" card, "Handed to your team" table and "Team-wide limits" switches.
Run build and lint, then fix everything.
```

## Prompt 6: Invoices and Expenses
```
Build /invoices (reference/Invoices.dc.html): KpiStrip, a 7/5 row with "How late are customers?" (one stacked aging bar with a 4-column legend and the largest overdue list) and the Iris summary panel; then All invoices with working search, a direction select, UnderlineTabs that filter by status, and the table (late days in warn colour under the due date).
Build /expenses (reference/Expenses.dc.html): KpiStrip; the "Where the money went" mosaic, a 6-column CSS grid with 84px rows built from spendMosaic spans (the ink, emerald and sunken tile styles); the Milo panel; All expenses with search, category and team selects, tabs and the "Milo's note" column.
Run build and lint, then fix everything.
```

## Prompt 7: Cash and Payments
```
Build /cash (reference/Cash.dc.html): KpiStrip; an 8/4 row with the same cash chart component and a right column holding the Nova panel plus Bank accounts (balances with meters); a 7/5 row with the Scenarios table (lowest-point StatusTags, footer hint and link) and "Coming up" (dated list, money in shown in pos colour).
Build /payments (reference/Payments.dc.html): KpiStrip; an 8/4 row with the approval queue (checkbox per row, preselected from data, select-all, a live selected total in the header, and Approve/Decline that remove rows with a toast; rows flagged Held or New show their tag) and the Otto panel plus Payment runs; then All payments with tabs.
Run build and lint, then fix everything.
```

## Prompt 8: Risk, Ledger and Sign in
```
Build /risk (reference/Risk.dc.html): KpiStrip; alert cards with the 88×88 score box in the score's tone, reasons and actions ("Keep it held" and the others show toasts; "Release anyway" opens a confirm dialog first); the Vera panel and Signals seen meters; Protection rules (switches) and the Risk events table with small score meters.
Build /ledger (reference/Ledger.dc.html): header Segmented + Export CSV (toast), KpiStrip, a filterable table (search, status, agent, tabs) and simple pagination over the transactions.
Build /login (reference/Login.dc.html): form on the left and the always-dark mosaic on the right. "Sign in" and "Open demo workspace" both go to "/". No real authentication.
Run build and lint, then fix everything.
```

## Prompt 9: Polish and QA
```
Do a QA pass over every route in SCREENS.md:
1. Compare each screen with its reference file and fix layout, spacing, radius, type and copy differences.
2. Dark mode: check every screen. No hard-coded colours outside the sidebar, no unreadable text, and the primary button turns lime.
3. Make sure every amount, ID and KPI uses Geist Mono with tabular figures, and that no shadows remain anywhere.
4. Responsive at 1440, 1280, 1024 and 768: the sidebar rail and sheet work, tables scroll inside their panels, and headers and toolbars wrap.
5. Accessibility: visible focus, labelled icon buttons, focus trapped in the sheet and dialogs, contrast at least 4.5:1.
6. Remove dead code and `any` types, then run build and lint until both are clean.
Give me a short list of what you changed.
```

## Optional prompt 10: Deploy
```
Prepare this for static hosting on Vercel: add a vercel.json rewrite so client-side routes work, check that npm run build outputs to dist, and write a short README with how to run and deploy it.
```
