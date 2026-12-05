# Tessera screens

Each screen has a reference design in `reference/` (open it before building). Data: `src/data/mock-data.ts`.
Persona: **Priya Raman**, Head of Finance at **Marlowe & Finch Ltd** (London furniture & interiors). “Now” is **Friday 4 December 2026**. Reporting period: last 30 days (4 Nov – 3 Dec). Currency GBP.

| # | Screen | Route | Reference |
|---|---|---|---|
| 1 | Sign in (with demo entry) | `/login` | Login.dc.html |
| 2 | Overview | `/` | Main.dc.html |
| 3 | Agent panel (drawer over any page) | `/?agent=iris` (any agent id) | AgentPanel.dc.html |
| 4 | Agents | `/agents` | Agents.dc.html |
| 5 | Invoices | `/invoices` | Invoices.dc.html |
| 6 | Expenses | `/expenses` | Expenses.dc.html |
| 7 | Cash | `/cash` | Cash.dc.html |
| 8 | Payments | `/payments` | Payments.dc.html |
| 9 | Risk | `/risk` | Risk.dc.html |
| 10 | Ledger | `/ledger` | Ledger.dc.html |

Shared part: `Sidebar.dc.html`. Dark versions are the same screens with `.dark`; there are no separate dark designs.

## Screen notes

**1 Sign in** — no sidebar. Left: logo, eyebrow “Finance operations”, H1 “Sign in to Tessera”, email, password (+ forgot), stay signed in, Sign in (main), single sign-on (line), hairline, **Explore the demo** panel (“No sign-up” tag, Priya Raman description, “Open demo workspace →” → `/`), create workspace link, footer with live “All systems normal”. Right: always-dark mosaic panel — headline “Every invoice, payment and receipt, handled piece by piece.”, agent tiles (Iris, Vera, Nova, Otto) and a lime tile “Handled without a person 93.8%”.

**2 Overview** — eyebrow date + company, H1 “Good morning, Priya”, subtitle; Segmented (30 days/Quarter/Year), Export, **Ask Tessera** (main). KPI strip ×5 (Cash on hand, Owed to us, We owe, Spend this month, Net cash flow). Row 8/4: Cash movement panel (legend + chart + Nova AgentNote) | “Waiting on you” (4 items: tag + amount, title, context, action). Row 8/4: Agent activity feed (agent chip, action + context, amount, tag, time; Segmented All/Needs you/Done) | Your agents (glyph, name · role, live line, metric; footer “Handled without a person” meter 93.8%). Latest transactions table with UnderlineTabs.

**3 Agent panel** — right drawer 480px over a dimmed page. Header: 48px glyph, name, role · since, live status, close. Body: description; coverage meter; definition list (Watching, Actions today, Last run, Reads from); “What <agent> can do without asking” switches; Recent actions. Footer: Pause, Full activity log, “Pausing sends work to your team.” Opens from the sidebar’s Agents running list, agent cards and “Open agent” buttons.

**4 Agents** — header with Activity log + “Pause all agents”; KPI strip ×4; 3-column grid of 5 agent cards + a dashed “Add an agent” card (glyph, name, role, live status, description, 3 stats in a sunken box, autonomy tag, Pause/Open); row 8/4: “Handed to your team” table | “Team-wide limits” switches.

**5 Invoices** — KPI strip ×5; row 7/5: “How late are customers?” (stacked aging bar, 4-column legend, largest overdue list) | Iris panel (note, recent actions, 3 stat cells); All invoices (search, direction select, UnderlineTabs All/Open/Overdue/On hold/Paid, table).

**6 Expenses** — KPI strip ×4; row 7/5: “Where the money went” mosaic | Milo panel; All expenses (search, category, team, tabs, table with “Milo’s note” column).

**7 Cash** — KPI strip ×5; row 8/4: Cash movement chart | Nova panel + Bank accounts (meters); row 7/5: Scenarios table (Expected / Slow payers / Strong December, lowest-point tags, footer hint) | Coming up (dated list of in/out).

**8 Payments** — KPI strip ×4; row 8/4: “Waiting for you” selectable table (7 of 9 pre-selected; Held and New rows left unselected; header shows selected total; Approve/Decline) | Otto panel + Payment runs; All payments table.

**9 Risk** — KPI strip ×4; row 8/4: two alert cards with risk score boxes (89 impersonation, 72 duplicate), reasons, actions | Vera panel + Signals seen meters; row 5/7: Protection rules (switches) | Risk events table with score meters.

**10 Ledger** — header with Segmented + Export CSV; KPI strip ×4; All transactions (search, status, agent, tabs, table, pagination).
