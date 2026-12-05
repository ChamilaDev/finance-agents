# Tessera — project rules for Claude Code

Tessera is a **front-end-only** UI for AI-run finance operations: five agents (Iris, Milo, Nova, Otto, Vera) handle invoices, expenses, cash, payments and risk for a London company, Marlowe & Finch Ltd.
There is **no backend**. All data comes from typed mock data in `src/data/`. Do not add APIs, auth, databases or servers.

## Read these first
- `DESIGN.md` — the design system. Follow it exactly. Tessera must NOT look like a generic shadcn dashboard: hairlines, no shadows, tight corners, mono numbers, outlined status tags, lime for agents.
- `SCREENS.md` — every screen, its route and its content.
- `design-system/globals.css` — the theme (light + dark). Copy it to `src/index.css`.
- `design-system/status.ts` — status tones. Copy to `src/lib/status.ts`.
- `mock-data/mock-data.ts` — the sample data. Copy to `src/data/mock-data.ts`.
- `reference/*.dc.html` — the approved designs as HTML. Open the matching file before building a screen and match its layout, content and copy. They use plain CSS classes from `reference/tessera-theme.css`; rebuild them with Tailwind + shadcn, don’t copy the HTML.

## Stack
- Vite + React 18+ + TypeScript (strict)
- Tailwind CSS v4 + shadcn/ui (follow https://ui.shadcn.com/docs/installation/vite)
- React Router
- lucide-react icons (stroke 1.9, size 14–16)
- Recharts (via the shadcn `chart` component) for charts
- Fonts: Geist (UI, 400–700) and Geist Mono (all numbers, IDs, amounts) from Google Fonts

## Folder structure
```
src/
  components/ui/        shadcn components (generated, then restyled to DESIGN.md)
  components/layout/    AppShell, Sidebar, PageHeader
  components/common/    StatusTag, AgentChip, AgentGlyph, KpiStrip, Panel, AgentNote, Meter, Segmented, UnderlineTabs, DataTable helpers, Money
  features/<area>/      overview, agents, invoices, expenses, cash, payments, risk, ledger, auth
  data/                 mock-data.ts (+ helpers)
  lib/                  utils.ts, theme.ts, status.ts, format.ts
  routes.tsx
```

## Rules
- Theme tokens only (`bg-surface`, `text-ink-2`, `border-line`, `text-pos`…). No hex in components — the one exception is the Sidebar, which is always dark and uses the `sidebar-*` tokens.
- Every screen must look right in **light and dark**. Theme toggle (in the sidebar) sets `.dark` on `<html>` and remembers it in localStorage.
- Every number, amount, date-as-number and ID renders in Geist Mono with tabular figures (use the `Money`/`num` helpers).
- Money: GBP. Format with `Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" })`; compact KPIs as `£3.18M`, `£968K`. Money in = `text-pos` with a `+`; money out = default ink with `−` (U+2212).
- Statuses render through `StatusTag` (outlined, tinted, 5px square marker, 5px radius). Anything an agent did shows an `AgentChip` (lime pill with the agent’s initial).
- No drop shadows anywhere. Separation comes from 1px hairlines (`border-line`).
- Accessible: real buttons/links/labels, `aria-label` on icon buttons, contrast ≥ 4.5:1.
- Responsive to 1024px: the sidebar collapses to a 64px icon rail below 1280px and becomes a Sheet below 768px; tables scroll inside their panel.
- Interactions are local state only. Actions that would reach a server show a toast (sonner).
- No `any`. After each screen run `npm run build` and `npm run lint` and fix every error.
