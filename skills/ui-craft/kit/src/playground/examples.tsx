import * as React from "react";
import { Archive, ChartLineUp, Compass, Folder, Gear, Heart, House, PencilSimple, Receipt, ShareNetwork, Trash, Users, VideoCamera } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CardBody, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { SidebarContent, SidebarItem, SidebarSection } from "@/components/ui/sidebar";
import { NavbarActions, NavbarBrand, NavbarLink, NavbarLinks } from "@/components/ui/navbar";
import { TimelineItem } from "@/components/ui/timeline";
import { BentoItem } from "@/components/ui/bento-grid";
import { TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { INITIAL_KPIS } from "@/components/dashboard/_shared/dashboard.data";
import { board, byClient, events, heatmap, invoices, monthly } from "./dashboard-data";

/*
 * Example props for components that need data, children or state to show anything.
 * The inspector, iframe previews and the smoke test layer edited props on top of these.
 *   props: static props (may include JSX)
 *   state: a value/onChange pair kept in React state, for controlled components
 */
export interface Example {
  props?: () => Record<string, unknown>;
  state?: { value: string; onChange: string; initial: unknown };
}

const box = (h = "h-80") => ({ className: `${h} rounded-xl` });

const options = [
  { value: "brand", label: "Brand identity" },
  { value: "web", label: "Web design" },
  { value: "product", label: "Product design" },
  { value: "motion", label: "Motion" },
];

const oldOptions = [
  { value: "tr", label: "Türkiye", description: "İstanbul ofisi" },
  { value: "de", label: "Almanya", description: "Berlin ofisi" },
  { value: "pt", label: "Portekiz", description: "Lizbon ofisi" },
  { value: "nl", label: "Hollanda" },
];

export const EXAMPLES: Record<string, Record<string, Example>> = {
  // ---------------- ui ----------------
  "ui/accordion": {
    Accordion: {
      props: () => ({
        type: "single",
        collapsible: true,
        defaultValue: "a",
        className: "max-w-xl border-t border-line",
        children: [
          ["a", "Can I change the components after copying them?", "Yes. They are your files now."],
          ["b", "How do I switch to dark mode?", 'Set data-theme="dark" on the html element.'],
        ].map(([v, q, a]) => (
          <AccordionItem key={v} value={v}>
            <AccordionTrigger>{q}</AccordionTrigger>
            <AccordionContent>{a}</AccordionContent>
          </AccordionItem>
        )),
      }),
    },
  },
  "ui/avatar": { Avatar: { props: () => ({ name: "Defne Aksoy" }) } },
  "ui/badge": { Badge: { props: () => ({ children: "Paid", tone: "green", dot: true }) } },
  "ui/button": { Button: { props: () => ({ children: "Send invoice" }) } },
  "ui/kbd": { Kbd: { props: () => ({ children: "Ctrl K" }) } },
  "ui/label": { Label: { props: () => ({ children: "Billing email" }) } },
  "ui/skeleton": { Skeleton: { props: () => ({ className: "h-24 w-72" }) } },
  "ui/progress": { Progress: { props: () => ({ value: 62, label: "Storage", showValue: true }) } },
  "ui/slider": { Slider: { props: () => ({ defaultValue: [40, 70], thumbLabels: ["Min", "Max"] }) } },
  "ui/stat-card": { StatCard: { props: () => ({ label: "Revenue · October", value: "€18,425", delta: 12.4, deltaLabel: "vs Sep" }) } },
  "ui/empty-state": { EmptyState: { props: () => ({ title: "No invoices yet", description: "Invoices you create show up here.", icon: <Receipt weight="bold" />, actions: <Button>New invoice</Button> }) } },
  "ui/card": {
    Card: {
      props: () => ({
        className: "max-w-sm",
        children: (
          <>
            <CardHeader>
              <CardTitle>Halic Architecture</CardTitle>
              <CardDescription>Website and portfolio CMS</CardDescription>
            </CardHeader>
            <CardBody>12 tasks, due Oct 24.</CardBody>
            <CardFooter>
              <Button size="sm">Open</Button>
            </CardFooter>
          </>
        ),
      }),
    },
  },
  "ui/dialog": {
    Dialog: {
      props: () => ({
        children: (
          <>
            <DialogTrigger asChild>
              <Button variant="secondary">Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Archive project?</DialogTitle>
                <DialogDescription>You can restore it any time.</DialogDescription>
              </DialogHeader>
              <DialogFooter className="mt-4">
                <Button>Archive</Button>
              </DialogFooter>
            </DialogContent>
          </>
        ),
      }),
    },
  },
  "ui/dropdown-menu": {
    DropdownMenu: {
      props: () => ({
        children: (
          <>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary">Actions</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <PencilSimple weight="bold" /> Rename
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Archive weight="bold" /> Archive
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem destructive>
                <Trash weight="bold" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </>
        ),
      }),
    },
  },
  "ui/popover": {
    Popover: {
      props: () => ({
        children: (
          <>
            <PopoverTrigger asChild>
              <Button variant="secondary">Share</Button>
            </PopoverTrigger>
            <PopoverContent>Anyone with the link can view.</PopoverContent>
          </>
        ),
      }),
    },
  },
  "ui/select": {
    Select: {
      props: () => ({
        defaultValue: "eur",
        children: (
          <>
            <SelectTrigger className="w-56" aria-label="Currency">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="eur">EUR · Euro</SelectItem>
              <SelectItem value="usd">USD · US dollar</SelectItem>
              <SelectItem value="try">TRY · Turkish lira</SelectItem>
            </SelectContent>
          </>
        ),
      }),
    },
  },
  "ui/tabs": {
    Tabs: {
      props: () => ({
        defaultValue: "a",
        children: (
          <>
            <TabsList>
              <TabsTrigger value="a">Activity</TabsTrigger>
              <TabsTrigger value="b">Files</TabsTrigger>
              <TabsTrigger value="c">Invoices</TabsTrigger>
            </TabsList>
            <TabsContent value="a">Defne uploaded facade-v3.pdf</TabsContent>
            <TabsContent value="b">14 files</TabsContent>
            <TabsContent value="c">3 invoices</TabsContent>
          </>
        ),
      }),
    },
  },
  "ui/tooltip": { Tooltip: { props: () => ({ content: "Archive", children: <Button variant="secondary">Hover me</Button> }) }, TooltipRoot: { props: () => ({ children: <><TooltipTrigger asChild><Button variant="secondary">Hover</Button></TooltipTrigger><TooltipContent>Hi</TooltipContent></> }) } },
  "ui/table": {
    Table: {
      props: () => ({
        children: (
          <>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Client</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.slice(0, 4).map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="font-mono text-xs">{i.id}</TableCell>
                  <TableCell>{i.client}</TableCell>
                  <TableCell className="text-right font-mono">€{i.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </>
        ),
      }),
    },
  },
  "ui/command": {
    Command: {
      props: () => ({
        className: "max-w-md rounded-xl border border-line",
        children: (
          <>
            <CommandInput placeholder="Type a command" />
            <CommandList>
              <CommandEmpty>No results.</CommandEmpty>
              <CommandGroup heading="Go to">
                <CommandItem>
                  <Folder weight="bold" /> Projects
                </CommandItem>
                <CommandItem>
                  <Receipt weight="bold" /> Invoices
                </CommandItem>
                <CommandItem>
                  <Gear weight="bold" /> Settings
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </>
        ),
      }),
    },
  },
  "ui/sidebar": {
    Sidebar: {
      props: () => ({
        className: "static flex h-96",
        children: (
          <SidebarContent>
            <SidebarSection title="Workspace">
              <SidebarItem icon={<House weight="bold" />} active>
                Overview
              </SidebarItem>
              <SidebarItem icon={<Receipt weight="bold" />} trailing="12">
                Invoices
              </SidebarItem>
              <SidebarItem icon={<Users weight="bold" />}>Clients</SidebarItem>
            </SidebarSection>
          </SidebarContent>
        ),
      }),
    },
  },
  "ui/navbar": {
    Navbar: {
      props: () => ({
        className: "static",
        children: (
          <>
            <NavbarBrand href="#">Halic</NavbarBrand>
            <NavbarLinks>
              <NavbarLink href="#" active>
                Work
              </NavbarLink>
              <NavbarLink href="#">Studio</NavbarLink>
            </NavbarLinks>
            <NavbarActions>
              <Button size="sm">Start a project</Button>
            </NavbarActions>
          </>
        ),
      }),
    },
  },
  "ui/timeline": {
    Timeline: {
      props: () => ({
        className: "max-w-md",
        children: (
          <>
            <TimelineItem title="Invoice paid" time="Oct 06" tone="green" />
            <TimelineItem title="Reminder sent" time="Oct 03" />
            <TimelineItem title="Invoice created" time="Sep 28" tone="solid" />
          </>
        ),
      }),
    },
  },
  "ui/bento-grid": {
    BentoGrid: {
      props: () => ({
        children: (
          <>
            <BentoItem span={4} rows={2}>
              Studio notes
            </BentoItem>
            <BentoItem span={2}>31h tracked</BentoItem>
            <BentoItem span={2} tone="inverted">
              Quick capture
            </BentoItem>
          </>
        ),
      }),
    },
  },
  "ui/stack": { Stack: { props: () => ({ children: ["Halic Architecture", "Kuzey Bakery", "Marlow Type Foundry"].map((t) => <div key={t} className="rounded-lg border border-line bg-surface p-4 text-sm">{t}</div>) }) } },
  "ui/container": { Container: { props: () => ({ children: <div className="rounded-lg border border-dashed border-line-strong p-8 text-center text-sm text-fg-muted">Content width</div> }) } },
  "ui/stepper": { Stepper: { props: () => ({ steps: [{ title: "Studio details" }, { title: "Invite team" }, { title: "Connect bank" }], current: 1 }) } },
  "ui/segmented-control": { SegmentedControl: { props: () => ({ options: [{ value: "list", label: "List" }, { value: "board", label: "Board" }, { value: "grid", label: "Grid" }] }), state: { value: "value", onChange: "onValueChange", initial: "board" } } },
  "ui/multi-select": { MultiSelect: { props: () => ({ options }), state: { value: "value", onChange: "onChange", initial: ["brand"] } } },
  "ui/otp-input": { OtpInput: { state: { value: "value", onChange: "onChange", initial: "12" } } },
  "ui/search-input": { SearchInput: { state: { value: "value", onChange: "onValueChange", initial: "" } } },
  "ui/date-picker": { DatePicker: { state: { value: "value", onChange: "onChange", initial: null } } },
  "ui/font-picker": { FontPicker: { state: { value: "value", onChange: "onChange", initial: "fraunces" } } },
  "ui/dropzone": { Dropzone: { props: () => ({ accept: ".pdf,image/*", maxSize: 25 * 1024 * 1024 }) } },
  "ui/toast": { Toaster: { props: () => ({}) } },

  // ---------------- kit dashboard ----------------
  "dashboard/area-chart-card": { AreaChartCard: { props: () => ({ title: "Revenue", data: monthly, xKey: "month", series: [{ key: "paid", label: "Paid" }, { key: "outstanding", label: "Outstanding" }] }) } },
  "dashboard/bar-chart-card": { BarChartCard: { props: () => ({ title: "Invoiced per month", data: monthly.slice(-6), xKey: "month", series: [{ key: "paid", label: "Paid" }] }) } },
  "dashboard/donut-card": { DonutCard: { props: () => ({ title: "Revenue by client", data: byClient }) } },
  "dashboard/sparkline": { Sparkline: { props: () => ({ values: monthly.map((m) => m.paid), className: "max-w-xs" }) } },
  "dashboard/activity-heatmap": { ActivityHeatmap: { props: () => ({ days: heatmap, unit: "invoices" }) } },
  "dashboard/activity-feed": { ActivityFeed: { props: () => ({ events, kinds: [{ value: "payments", label: "Payments" }, { value: "comments", label: "Comments" }] }) } },
  "dashboard/usage-card": { UsageCard: { props: () => ({ plan: "Studio", renews: "Renews Nov 1", metrics: [{ label: "Storage", used: 21.6, limit: 25, unit: "GB" }, { label: "Seats", used: 5, limit: 5 }] }) } },
  "dashboard/data-table": {
    DataTable: {
      props: () => ({
        data: invoices,
        getRowId: (r: { id: string }) => r.id,
        searchText: (r: { id: string; client: string }) => `${r.id} ${r.client}`,
        columns: [
          { id: "id", header: "Invoice", cell: (r: { id: string }) => r.id, sortValue: (r: { id: string }) => r.id },
          { id: "client", header: "Client", cell: (r: { client: string }) => r.client, sortValue: (r: { client: string }) => r.client },
          { id: "amount", header: "Amount", align: "right", cell: (r: { amount: number }) => `€${r.amount}`, sortValue: (r: { amount: number }) => r.amount },
        ],
        pageSize: 6,
      }),
    },
  },
  "dashboard/kanban-board": { KanbanBoard: { state: { value: "columns", onChange: "onChange", initial: board } } },
  "dashboard/dashboard-shell": {
    DashboardShell: {
      props: () => ({
        title: "Overview",
        user: { name: "Defne Aksoy", email: "defne@halic.design" },
        nav: [{ items: [{ label: "Overview", icon: <House weight="bold" />, active: true }, { label: "Invoices", icon: <Receipt weight="bold" /> }, { label: "Reports", icon: <ChartLineUp weight="bold" /> }] }],
        notifications: [{ id: "1", title: "Kuzey Bakery paid INV-2041", time: "12 min ago", unread: true }],
        children: <div className="grid h-60 place-items-center rounded-xl border border-dashed border-line-strong text-sm text-fg-muted">Page content</div>,
      }),
    },
  },
  "dashboard/chart": { ChartCard: { props: () => ({ title: "Chart card", description: "Wraps any chart", children: <div className="h-32 rounded-lg bg-canvas-subtle" /> }) } },

  // ---------------- kit expressive ----------------
  "expressive/rotating-text": { RotatingText: { props: () => ({ words: ["architects", "bakers", "studios"], className: "font-serif text-5xl" }) } },
  "expressive/staggered-text": { StaggeredText: { props: () => ({ text: "Fewer things, done well.", className: "font-serif text-5xl", onView: false }) } },
  "expressive/scroll-reveal-text": { ScrollRevealText: { props: () => ({ text: "Words light up one after another as the paragraph scrolls through the screen.", className: "font-serif text-3xl" }) } },
  "expressive/gradient-text": { GradientText: { props: () => ({ children: "Made with patience.", className: "font-serif text-6xl" }) } },
  "expressive/highlight-text": { HighlightText: { props: () => ({ children: "nine days", className: "font-serif text-5xl", reveal: false }) } },
  "expressive/circular-text": { CircularText: { props: () => ({ text: "Scroll down · See the work · " }) } },
  "expressive/aurora-background": { AuroraBackground: { props: () => box() } },
  "expressive/spotlight-background": { SpotlightBackground: { props: () => box() } },
  "expressive/mesh-gradient": { MeshGradient: { props: () => box() } },
  "expressive/dither-wave": { DitherWave: { props: () => box() } },
  "expressive/ascii-waves": { AsciiWaves: { props: () => box() } },
  "expressive/fancy-buttons": {
    LiquidGlassButton: { props: () => ({ children: "Liquid glass" }) },
    RainbowAuraButton: { props: () => ({ children: "Get unlimited access" }) },
    ChromeRimButton: { props: () => ({ children: "Get started", companion: { label: "Assistant" } }) },
    CyberGlowButton: { props: () => ({ children: "Deploy" }) },
    AuroraMeshButton: { props: () => ({ children: "Reserve a table" }) },
    ElectricGlassButton: { props: () => ({ children: "Start free trial" }) },
    ArrowPillButton: { props: () => ({ children: "Continue" }) },
    NeonPillDock: {
      props: () => ({
        primary: { id: "home", label: "Home" },
        items: [
          { id: "video", label: "Video", icon: <VideoCamera weight="bold" /> },
          { id: "explore", label: "Explore", icon: <Compass weight="bold" /> },
          { id: "share", label: "Share", icon: <ShareNetwork weight="bold" /> },
          { id: "like", label: "Like", icon: <Heart weight="bold" /> },
        ],
      }),
      state: { value: "value", onChange: "onValueChange", initial: "home" },
    },
  },

  // ---------------- ported components that expect data ----------------
  "dashboard/charts/kpi-stat-card": { StatCard: { props: () => ({ data: INITIAL_KPIS[0] }) } },
  "dashboard/widgets/widget-manager-modal": {
    WidgetManagerModal: {
      props: () => ({ isOpen: true, onClose: () => {} }),
      state: {
        value: "visibility",
        onChange: "onChangeVisibility",
        initial: { kpiCards: true, revenueChart: true, categoryDonut: true, recentOrders: false, activityFeed: true, serverMetrics: false, quickActions: true },
      },
    },
  },
  "elements/forms/dropdown-menu": { DropdownMenu: { props: () => ({ options: oldOptions }) } },
  "elements/search/search-dropdown-menu": { DropdownMenu: { props: () => ({ options: oldOptions }) } },
  "elements/forms/multi-select": { MultiSelect: { props: () => ({ options: oldOptions }), state: { value: "selectedValues", onChange: "onChange", initial: ["tr"] } } },
  "elements/search/search-multi-select": { MultiSelect: { props: () => ({ options: oldOptions }), state: { value: "selectedValues", onChange: "onChange", initial: ["tr"] } } },
  "elements/modals/create-audio-show-modal": { CreateAudioShowModal: { props: () => ({ standalone: true }) } },
  "elements/modals/terms-and-conditions-modal": { TermsAndConditionsModal: { props: () => ({ standalone: true }) } },
  "elements/search/agent-command-palette": { AgentCommandPalette: { props: () => ({ standalone: true }) } },
  "elements/search/command-palette-modal": { CommandPaletteModal: { props: () => ({ isOpen: true, onClose: () => {} }) } },
};

/** Base props (and state wrapping) for a component, merged under edited props. */
export function exampleFor(id: string, exportName: string): Example | undefined {
  return EXAMPLES[id]?.[exportName];
}

/** Holds `value` in state for controlled components, so the preview is interactive. */
export function Stateful({ Comp, example, props }: { Comp: React.ComponentType<Record<string, unknown>>; example: Example; props: Record<string, unknown> }) {
  const s = example.state!;
  const [value, setValue] = React.useState<unknown>(s.initial);
  return <Comp {...props} {...{ [s.value]: value, [s.onChange]: (v: unknown) => setValue(v) }} />;
}

