# Dashboards

## Layouts (ask which one; show the preview)

| Layout | Use for | Kit starting points |
|---|---|---|
| Sidebar + topbar | Multi-section apps, settings, admin | `dashboard/layouts/*`, `blocks/navigation/*sidebar*`, `dashboard/layouts/dashboard-header` |
| Topbar only | Few pages, wide content, analytics summaries | `blocks/navigation/*navbar*`, `dashboard/layouts/dashboard-header` |
| Bento KPI grid | Executive overview, landing-page product demo | `ui/bento-grid`, `dashboard/charts/kpi-stat-card`, `dashboard/widgets/*` |
| Dense table | Ops, CRM, finance, inventory | `dashboard/tables/*`, `elements/search/*` (filter bar) |

Search the catalog by these group names; `dashboard/charts/*`, `dashboard/monitoring/*`, `dashboard/kanban/*`, `dashboard/scheduling/*`, `dashboard/chat/*` and `dashboard/files/*` cover the rest.

## Rules

- Lead with the answer: the 3–5 numbers that matter on top, each with its comparison (vs last period) and a sparkline only if trend matters.
- One chart type per question. Bars for comparing categories, lines for time, donut only for ≤ 4 parts of a whole. No 3D, no pie with 9 slices.
- Series colours come from `chart-1..5` in order; single-series charts use `chart-ink` or `primary`. Status colours (`ink-red`, `ink-green`) are for status, not series.
- Every chart and table has empty, loading (sized skeleton) and error states.
- Numbers: `tabular-nums`, right-aligned, units in the header not every cell, locale formatting (`Intl.NumberFormat("tr-TR")` for Turkish).
- Filters persist in the URL. Date range is a first-class control at the top right.
- Density: 13–14px table text, 40–44px rows; give a compact toggle rather than shrinking everything.
- Motion: none on data. Only transitions on panels, sheets and tab switches (see motion mode enter/exit). Numbers can count up once on first load, never on refresh.
- Mobile: KPI cards stack, tables become cards or scroll horizontally inside their own container (never the page).
