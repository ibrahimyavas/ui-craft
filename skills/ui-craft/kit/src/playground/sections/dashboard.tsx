import * as React from "react";
import { ChartLine, DownloadSimple, Folder, Gear, House, Kanban, PaperPlaneTilt, Plus, Receipt, Users } from "@phosphor-icons/react";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { StatCard } from "@/components/ui/stat-card";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { toast } from "@/components/ui/toast";
import { AreaChartCard } from "@/components/dashboard/area-chart-card";
import { BarChartCard } from "@/components/dashboard/bar-chart-card";
import { DonutCard } from "@/components/dashboard/donut-card";
import { Sparkline } from "@/components/dashboard/sparkline";
import { DataTable, type Column } from "@/components/dashboard/data-table";
import { KanbanBoard } from "@/components/dashboard/kanban-board";
import { ActivityHeatmap } from "@/components/dashboard/activity-heatmap";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { UsageCard } from "@/components/dashboard/usage-card";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ChartCard } from "@/components/dashboard/chart";
import { DemoGroup, Demo } from "../demo";
import { BlockFrame } from "../block-frame";
import { board as initialBoard, byClient, daily, events, heatmap, hours, invoices, monthly, type Invoice } from "../dashboard-data";

const d = (name: string) => `dashboard/${name}`;
const eur = (v: number) => `€${v >= 10000 ? `${(v / 1000).toFixed(1)}k` : v.toLocaleString("en-IE")}`;
const eurFull = (v: number) => v.toLocaleString("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

const statusTone: Record<Invoice["status"], BadgeProps["tone"]> = { paid: "green", sent: "blue", overdue: "red", draft: "neutral" };

const invoiceColumns: Column<Invoice>[] = [
  { id: "id", header: "Invoice", cell: (r) => <span className="font-mono text-xs text-fg-muted">{r.id}</span>, sortValue: (r) => r.id, hideable: false },
  {
    id: "client",
    header: "Client",
    cell: (r) => (
      <span className="flex items-center gap-2.5">
        <Avatar name={r.contact} size="xs" />
        <span className="whitespace-nowrap text-fg">{r.client}</span>
      </span>
    ),
    sortValue: (r) => r.client,
  },
  { id: "issued", header: "Issued", cell: (r) => <span className="whitespace-nowrap text-fg-muted">{r.issued}</span>, sortValue: (r) => r.issuedAt },
  { id: "status", header: "Status", cell: (r) => <Badge tone={statusTone[r.status]} dot={r.status !== "draft"}>{r.status}</Badge>, sortValue: (r) => r.status },
  { id: "amount", header: "Amount", align: "right", cell: (r) => <span className="font-mono tabular-nums text-fg">{eurFull(r.amount)}</span>, sortValue: (r) => r.amount },
];

function Overview() {
  const [range, setRange] = React.useState<"30d" | "12m">("12m");
  return (
    <DashboardShell
      title="Overview"
      user={{ name: "Defne Aksoy", email: "defne@halic.design" }}
      nav={[
        {
          items: [
            { label: "Overview", icon: <House weight="bold" />, active: true },
            { label: "Invoices", icon: <Receipt weight="bold" />, trailing: "48" },
            { label: "Clients", icon: <Users weight="bold" /> },
            { label: "Projects", icon: <Folder weight="bold" /> },
          ],
        },
        { title: "Insights", items: [{ label: "Reports", icon: <ChartLine weight="bold" /> }, { label: "Board", icon: <Kanban weight="bold" /> }] },
      ]}
      footerNav={[{ label: "Settings", icon: <Gear weight="bold" /> }]}
      notifications={[
        { id: "n1", title: "Kuzey Bakery paid INV-2041", time: "12 min ago", unread: true },
        { id: "n2", title: "INV-2039 is 6 days overdue", time: "2 h ago", unread: true },
        { id: "n3", title: "Lena commented on Specimen site", time: "Yesterday" },
      ]}
      actions={
        <Button size="sm" className="mr-1 hidden @xl:inline-flex" onClick={() => toast({ title: "New invoice" })}>
          <Plus weight="bold" /> New invoice
        </Button>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-4">
          <StatCard label="Paid · October" value="€14,675" delta={12.4} deltaLabel="vs Sep" footer={<Sparkline values={monthly.map((m) => m.paid)} label="Paid per month, rising" />} />
          <StatCard label="Outstanding" value="€11,750" delta={-8} deltaLabel="vs Sep" invertDelta footer={<Sparkline values={monthly.map((m) => m.outstanding)} label="Outstanding per month" />} />
          <StatCard label="Billable hours" value="118" delta={-3.5} deltaLabel="vs plan" />
          <StatCard label="Avg. days to pay" value="11.2" delta={-21} deltaLabel="vs Sep" invertDelta />
        </div>
        <div className="grid gap-4 @5xl:grid-cols-[1.7fr_1fr]">
          <AreaChartCard<Record<string, string | number>>
            title="Revenue"
            description={range === "12m" ? "Paid and outstanding, last 12 months" : "Paid per day, last 30 days"}
            data={range === "12m" ? monthly : daily}
            xKey={range === "12m" ? "month" : "day"}
            series={range === "12m" ? [{ key: "paid", label: "Paid" }, { key: "outstanding", label: "Outstanding" }] : [{ key: "revenue", label: "Paid" }]}
            formatValue={eur}
            actions={
              <SegmentedControl
                aria-label="Range"
                size="sm"
                value={range}
                onValueChange={setRange}
                options={[
                  { value: "30d", label: "30 days" },
                  { value: "12m", label: "12 months" },
                ]}
              />
            }
          />
          <DonutCard title="Revenue by client" description="This year" data={byClient} formatValue={eur} centerLabel="this year" />
        </div>
        <DataTable data={invoices.slice(0, 12)} columns={invoiceColumns} getRowId={(r) => r.id} pageSize={5} searchText={(r) => `${r.id} ${r.client}`} searchPlaceholder="Search invoices" />
      </div>
    </DashboardShell>
  );
}

export function Dashboard() {
  const [board, setBoard] = React.useState(initialBoard);

  return (
    <>
      <DemoGroup id="app-overview" index="01" title="Composed" description="The pieces below, assembled into one screen. Toggle the width to see the sidebar fold away.">
        <BlockFrame id="overview" title="Dashboard overview" description="DashboardShell with stat cards, charts and a table." files={[d("dashboard-shell"), d("area-chart-card"), d("donut-card"), d("data-table"), d("sparkline")]}>
          <Overview />
        </BlockFrame>
      </DemoGroup>

      <DemoGroup
        id="charts"
        index="02"
        title="Charts"
        description="Built on recharts. One series draws in ink; more than one uses a colorblind-checked order and always carries a legend with values."
      >
        <Demo id="area-chart" title="Area chart" description="Change over time, with a crosshair tooltip." files={[d("area-chart-card")]} plain>
          <div className="grid gap-4 md:grid-cols-2">
            <AreaChartCard title="Paid per day" value="€14,675" description="Last 30 days" data={daily} xKey="day" series={[{ key: "revenue", label: "Paid" }]} formatValue={eur} />
            <AreaChartCard title="Paid vs outstanding" description="Stacked, last 12 months" data={monthly} xKey="month" stacked series={[{ key: "paid", label: "Paid" }, { key: "outstanding", label: "Outstanding" }]} formatValue={eur} />
          </div>
        </Demo>
        <Demo id="bar-chart" title="Bar chart" description="Grouped or stacked. Stacks get 2px gaps and one rounded end." files={[d("bar-chart-card")]} plain>
          <div className="grid gap-4 md:grid-cols-2">
            <BarChartCard title="Hours per week" description="Stacked by kind" data={hours} xKey="week" stacked series={[{ key: "billable", label: "Billable" }, { key: "internal", label: "Internal" }, { key: "admin", label: "Admin" }]} formatValue={(v) => `${v}h`} />
            <BarChartCard title="Invoiced per month" description="Single series" data={monthly.slice(-6)} xKey="month" series={[{ key: "paid", label: "Paid" }]} formatValue={eur} />
          </div>
        </Demo>
        <Demo id="donut" title="Donut" description="Parts of a whole. Past four slices, the rest folds into Other." files={[d("donut-card")]} plain>
          <div className="grid gap-4 md:grid-cols-2">
            <DonutCard title="Revenue by client" description="This year, six clients" data={byClient} formatValue={eur} />
            <DonutCard title="Hours by activity" description="October" data={[{ label: "Design", value: 46 }, { label: "Site visits", value: 18 }, { label: "Meetings", value: 14 }, { label: "Admin", value: 9 }]} centerLabel="hours" formatValue={(v) => `${v}h`} />
          </div>
        </Demo>
        <Demo id="sparkline" title="Sparkline" description="A trend without axes. Pairs with StatCard's footer slot." files={[d("sparkline")]} plain>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Paid · October" value="€14,675" delta={12.4} footer={<Sparkline values={monthly.map((m) => m.paid)} />} />
            <StatCard label="New clients" value="4" delta={33} footer={<Sparkline values={[1, 2, 1, 3, 2, 2, 4, 3, 4]} color="var(--chart-1)" />} />
            <StatCard label="Days to pay" value="11.2" delta={-21} invertDelta footer={<Sparkline values={[19, 18, 17, 17, 15, 14, 13, 12, 11]} area={false} />} />
          </div>
        </Demo>
        <Demo id="heatmap" title="Activity heatmap" description="A year of daily counts in one hue. Hover a day for the number." files={[d("activity-heatmap")]} plain>
          <ChartCard title="Invoices sent" description="Last 12 months">
            <ActivityHeatmap days={heatmap} unit="invoices" />
          </ChartCard>
        </Demo>
      </DemoGroup>

      <DemoGroup id="data-widgets" index="03" title="Data & workflow" description="Tables, boards and feeds for the parts of an app where work happens.">
        <Demo id="data-table" title="Data table" description="Search, a status filter, sortable columns, row selection with bulk actions, column toggles and pagination." files={[d("data-table")]} plain>
          <DataTable
            data={invoices}
            columns={invoiceColumns}
            getRowId={(r) => r.id}
            searchText={(r) => `${r.id} ${r.client} ${r.contact}`}
            searchPlaceholder="Search invoices"
            facets={[{ id: "status", label: "Statuses", value: (r) => r.status, options: [{ value: "paid", label: "Paid" }, { value: "sent", label: "Sent" }, { value: "overdue", label: "Overdue" }, { value: "draft", label: "Draft" }] }]}
            selectable
            bulkActions={(rows, clear) => (
              <>
                <Button size="sm" variant="secondary" onClick={() => toast({ title: `Exported ${rows.length} invoices` })}>
                  <DownloadSimple weight="bold" /> Export
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    toast.success(`Reminders sent for ${rows.length} invoices`);
                    clear();
                  }}
                >
                  <PaperPlaneTilt weight="bold" /> Send reminders
                </Button>
              </>
            )}
          />
        </Demo>
        <Demo id="kanban" title="Kanban board" description="Drag cards between columns, or use the card menu to move them with the keyboard. Columns can have a WIP limit." files={[d("kanban-board")]} plain>
          <KanbanBoard
            columns={board}
            onChange={setBoard}
            onAddCard={(col) =>
              setBoard((b) => b.map((c) => (c.id === col ? { ...c, cards: [...c.cards, { id: `k${Date.now()}`, title: "New card" }] } : c)))
            }
          />
        </Demo>
        <Demo id="activity-feed" title="Activity feed" description="Events grouped by day with relative times." files={[d("activity-feed")]} plain>
          <div className="rounded-xl border border-line bg-surface p-6">
            <ActivityFeed
              events={events}
              kinds={[
                { value: "payments", label: "Payments" },
                { value: "invoices", label: "Invoices" },
                { value: "comments", label: "Comments" },
              ]}
            />
          </div>
        </Demo>
        <Demo id="usage" title="Usage card" description="Plan limits. Colors change near the limit, and a sentence says so too." files={[d("usage-card")]} plain>
          <div className="grid gap-4 md:grid-cols-2">
            <UsageCard
              plan="Studio"
              renews="Renews Nov 1"
              onUpgrade={() => toast({ title: "Upgrade" })}
              metrics={[
                { label: "Active clients", used: 18, limit: 50 },
                { label: "Storage", used: 21.6, limit: 25, unit: "GB" },
                { label: "Seats", used: 5, limit: 5 },
              ]}
            />
            <UsageCard
              plan="Practice"
              renews="Renews Mar 14"
              metrics={[
                { label: "Active clients", used: 64, limit: 500 },
                { label: "Storage", used: 41, limit: 200, unit: "GB" },
              ]}
            />
          </div>
        </Demo>
      </DemoGroup>
    </>
  );
}

