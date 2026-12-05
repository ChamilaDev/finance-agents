# Tessera design system

**Feel:** a precise, quiet finance instrument. Warm paper and ink, numbers in mono, hairline structure, no shadows. Colour is rare and meaningful: **emerald** = money in / healthy, **lime** = something an agent did, **red/amber/violet/blue** = status only.

Tessera is deliberately different from a typical shadcn or monday-style dashboard. Don’t add soft shadows, big rounded cards, gradients or filled colour pills.

Tokens: `design-system/globals.css`. Status tones: `design-system/status.ts`.

## 1. Colour
| Role | Light | Dark | Tailwind |
|---|---|---|---|
| Page | #f6f5f1 | #0c0e11 | `bg-bg` |
| Panel | #ffffff | #14171b | `bg-surface` |
| Sunken (inner boxes, hover) | #efeee8 | #101215 | `bg-sunken` |
| Hairline | #e3e1d9 | #24282e | `border-line` |
| Strong line (inputs, outline buttons) | #cfccc1 | #343941 | `border-line-strong` |
| Text | #16181b | #eceef0 | `text-ink` |
| Secondary text | #5f636a | #a0a6ae | `text-ink-2` |
| Eyebrow / table head | #6b6f76 | #8b919a | `text-ink-3` |
| Emerald (live, positive, switches) | #0b6e5a | #3dd9a9 | `bg-emerald`, `text-emerald-text` |
| Lime (agents) | #d6f45e on #1d2405 | same | `bg-lime text-lime-ink` |
| Primary button | ink #16181b / white | **lime** #d6f45e / #1d2405 | `bg-btn text-btn-text` |
| Money in | #0a6352 | #5ee3b9 | `text-pos` |
| Negative / alert | #b42318 | #ff8b7d | `text-neg` |
| Warning | #9a5b00 | #f5b955 | `text-warn` |

**Sidebar** is dark in both themes: #16181b (light) / #08090b (dark, with a #24282e right border). Text #c3c7cd, labels #8b919a, active item lime text on lime 12% tint.

## 2. Type
- **Geist** for all UI. H1 30/38 600 −0.02em · H2 18/26 600 · H3 15/22 600 · body 14/20 · small 12.5/18 · tiny 11.5/16.
- **Geist Mono, tabular** for every amount, ID, count, date number and KPI. KPI (“big”): 30/36, weight 500, −0.03em.
- **Eyebrow**: 11px, 600, uppercase, +0.08em, `text-ink-3` — above page titles, KPI labels, table headers, small section labels.
- Sentence case. Use real minus (−) for negatives and outflows.

## 3. Shape & structure
| Token | px | Use |
|---|---|---|
| `rounded-xs` | 5 | status tags, nav count badges |
| `rounded-sm` | 6 | buttons, inputs, nav items, segmented control |
| `rounded-md` | 8 | sunken boxes, mosaic tiles, agent note |
| `rounded-lg` | 10 | panels |
| `rounded-full` | — | agent chip, live dot, avatar |

- **No shadows.** Panels = `bg-surface border border-line rounded-lg`.
- **KPI strip**: one panel split into equal columns by 1px vertical hairlines (not separate cards).
- **Panel header**: `px-5 py-3.5 border-b border-line`, H2 + muted subtitle on the left, a control or link on the right.
- Page container: max-width 1360px, centered, `px-10 pt-8 pb-14`, 24px gaps.
- Grids: 12 columns, 24px gap. Typical split 8/4 or 7/5.

## 4. Components
- **Button** (h 34, radius 6, 13.5px/500, 7px gap): `main` = `bg-btn text-btn-text`; `line` = transparent + `border-line-strong`; `text` = muted text, hover `bg-sunken`; `sm` = h 28.
- **IconButton** 34×34, radius 6, muted, `aria-label` required.
- **StatusTag**: `inline-flex h-[22px] items-center gap-1.5 px-2 rounded-xs border text-[11.5px] font-medium` + `toneClasses[tone]`, with a 5×5 `rounded-[1px] bg-current` marker.
- **AgentChip**: lime pill, h 22, `pl-[3px] pr-2`, inner 16px circle in lime-ink with the initial in lime, name 11.5px/600.
- **AgentGlyph**: lime square (34px, radius 8; 44–48px on agent cards and the drawer) with the initial in bold lime-ink.
- **AgentNote**: dashed `border-line-strong` box, radius 8, padding 12–14, the agent’s chip on the left, plain-English summary, small actions + “Updated x min ago”.
- **Live dot**: 7px emerald circle with a 3px `emerald-soft` ring.
- **Segmented** (“pills”): bordered group, radius 6; options separated by hairlines; selected = `bg-ink text-bg`.
- **UnderlineTabs**: 20px gap, 13.5px/500 muted; active = ink text + 2px ink underline; counts in mono `text-ink-3`.
- **Table**: no outer border (sits inside a panel); header eyebrow style, `px-5`; rows 46px with a bottom hairline; hover `bg-sunken`; amounts right-aligned mono.
- **Meter**: 4px track `bg-sunken`, fill ink (or emerald / neg when meaningful).
- **Switch**: 32×18, off `bg-line-strong`, on `bg-emerald`.
- **Input/Select**: h 36, radius 6, `border-line-strong bg-surface`.
- **Drawer (agent panel)**: right Sheet 480px, `border-l border-line`, scrim `bg-[var(--scrim)]`, no shadow.
- **Risk score box**: 88×88, radius 10, 2px border in the score’s tone, score 32px mono 600 + “of 100”.
- **Mosaic** (Expenses): a 6-column grid of tiles sized by spend; the largest tile is ink with paper text, the second emerald-soft, the rest sunken.

## 5. Layout
- **AppShell**: Sidebar (232px, full height, dark) + content column. No top bar: each page starts with an eyebrow, H1, one-line description and actions on the right.
- **Sidebar**, top to bottom: logo (2×2 tile mark, one tile lime) + “Tessera”; workspace switcher (“Marlowe & Finch · GBP · London”); “Search or ask Tessera” (Ctrl K); groups **Workspace** (Overview, Agents), **Money** (Invoices, Expenses, Cash, Payments 9), **Control** (Risk 2, Ledger); **Agents running** list (lime initial tile, name, live metric); bottom buttons Theme / Notifications / Settings; user card (Priya Raman, Head of Finance).
- Sign in has no shell: form on the left, a dark mosaic panel of agent tiles on the right.

## 6. Charts
- Cash movement: daily bars, inflow up in `bar-in`, outflow down in `bar-out`, the 7-day forecast lighter on a `bg-sunken` band labelled FORECAST; net as a thin ink line; dashed hairline grid; mono axis labels.
- Aging: one stacked horizontal bar (emerald / warn / neg 75% / neg) with a 4-column legend below.
- Everything else: simple meters. No pie or donut charts.

## 7. Voice
Agents speak in first person, short and specific (“I held it.” “Please confirm by phone before releasing.”). The UI speaks plainly: “Waiting on you”, “Handed to your team”, “Money in / Money out”.
