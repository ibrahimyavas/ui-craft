import * as React from "react";
import { Clock, CurrencyEur, DotsThree, Plus, Receipt, Timer } from "@phosphor-icons/react";
import { StatCard } from "@/components/ui/stat-card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Skeleton, SkeletonText } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";
import { TimelineDemo } from "./extras";
import { DemoGroup, Demo } from "../demo";

type Status = "paid" | "sent" | "overdue" | "draft";

const statusTone: Record<Status, BadgeProps["tone"]> = {
  paid: "green",
  sent: "blue",
  overdue: "red",
  draft: "neutral",
};

const invoices: { id: string; client: string; contact: string; issued: string; status: Status; amount: number }[] = [
  { id: "INV-2041", client: "Kuzey Bakery", contact: "Defne Aksoy", issued: "Oct 02", status: "sent", amount: 8150 },
  { id: "INV-2040", client: "Halic Architecture", contact: "Mert Kaya", issued: "Sep 28", status: "paid", amount: 12400 },
  { id: "INV-2039", client: "Marlow Type Foundry", contact: "Lena Vogel", issued: "Sep 15", status: "overdue", amount: 3600 },
  { id: "INV-2038", client: "Fennel & Co.", contact: "Sofia Marín", issued: "Sep 09", status: "paid", amount: 2275 },
  { id: "INV-2042", client: "Orbit Cycles", contact: "Arjun Mehta", issued: "Not sent", status: "draft", amount: 5900 },
];

const eur = (n: number) =>
  n.toLocaleString("en-IE", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });

const team = [
  { name: "Defne Aksoy" },
  { name: "Mert Kaya" },
  { name: "Lena Vogel" },
  { name: "Arjun Mehta" },
  { name: "Sofia Marín" },
  { name: "Tomás Rivera" },
  { name: "Elif Demir" },
];

export function Data() {
  const [loading, setLoading] = React.useState(true);

  return (
    <DemoGroup
      id="data"
      index="06"
      title="Data display"
      description="Numbers in serif, metadata in mono, status in pastel. Tables drop the grid lines and keep only hairline row dividers."
    >
      <Demo id="stat-card" title="Stat card" description="One number with its change. Set invertDelta when going down is good news." files={["stat-card"]} plain>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Revenue · October" value="€18,425" delta={12.4} deltaLabel="vs Sep" icon={<CurrencyEur weight="bold" />} />
          <StatCard label="Outstanding" value="€9,500" delta={-8} deltaLabel="vs Sep" invertDelta icon={<Receipt weight="bold" />} />
          <StatCard label="Billable hours" value="118" delta={-3.5} deltaLabel="vs plan" icon={<Timer weight="bold" />} />
          <StatCard label="Avg. reply time" value="2.4h" delta={-21} deltaLabel="vs Sep" invertDelta icon={<Clock weight="bold" />} />
        </div>
      </Demo>

      <Demo id="table" title="Table" description="Mono for IDs and money, tabular numbers, actions at the end of each row. Scrolls sideways on phones." files={["table"]} plain>
        <div className="rounded-xl border border-line bg-surface px-6 py-4 sm:px-8">
          <Table>
            <TableCaption>Showing 5 of 48 invoices from the last 90 days.</TableCaption>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Invoice</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Issued</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="w-10"><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-mono text-xs text-fg-muted">{inv.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar name={inv.contact} size="sm" />
                      <div className="flex flex-col leading-tight">
                        <span className="whitespace-nowrap font-medium text-fg">{inv.client}</span>
                        <span className="whitespace-nowrap text-xs text-fg-muted">{inv.contact}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-fg-muted">{inv.issued}</TableCell>
                  <TableCell>
                    <Badge tone={statusTone[inv.status]} dot={inv.status !== "draft"}>{inv.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono tabular-nums text-fg">{eur(inv.amount)}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${inv.id}`}>
                          <DotsThree weight="bold" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => toast({ title: `Opening ${inv.id}` })}>Open</DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => toast.info("Reminder sent", { description: inv.client })}>Send reminder</DropdownMenuItem>
                        <DropdownMenuItem>Download PDF</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={4}>Total</TableCell>
                <TableCell className="text-right font-mono tabular-nums">
                  {eur(invoices.reduce((s, i) => s + i.amount, 0))}
                </TableCell>
                <TableCell />
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      </Demo>

      <Demo id="avatar" title="Avatar" description="Pass src for a photo. Until it loads, or without one, it shows initials on a pastel that stays the same for each name." files={["avatar"]}>
        <div className="flex w-full flex-wrap items-center justify-between gap-6">
          <div className="flex items-end gap-3">
            <Avatar name="Defne Aksoy" size="xs" />
            <Avatar name="Mert Kaya" size="sm" />
            <Avatar name="Lena Vogel" size="md" />
            <Avatar name="Arjun Mehta" size="lg" />
          </div>
          <div className="flex items-center gap-3">
            <AvatarGroup people={team} max={4} />
            <span className="text-sm text-fg-muted">7 people on this project</span>
          </div>
        </div>
      </Demo>

      <TimelineDemo />

      <Demo id="skeleton" title="Skeleton" description="Warm placeholder blocks that pulse gently while content loads." files={["skeleton"]} className="flex-col items-stretch">
        <div className="flex items-center gap-2.5">
          <Switch id="loading" checked={loading} onCheckedChange={setLoading} />
          <Label htmlFor="loading" className="font-normal text-fg-body">Loading</Label>
        </div>
        <div className="w-full max-w-md rounded-xl border border-line bg-surface p-6">
          {loading ? (
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <Skeleton className="size-10 rounded-full" />
                <div className="flex flex-1 flex-col gap-2">
                  <Skeleton className="h-3 w-1/3" />
                  <Skeleton className="h-3 w-1/4" />
                </div>
              </div>
              <SkeletonText lines={3} />
            </div>
          ) : (
            <div className="flex animate-fade-in flex-col gap-5">
              <div className="flex items-center gap-3">
                <Avatar name="Lena Vogel" />
                <div className="flex flex-col leading-tight">
                  <span className="font-medium text-fg">Lena Vogel</span>
                  <span className="text-xs text-fg-muted">Marlow Type Foundry</span>
                </div>
              </div>
              <p className="text-sm">
                The specimen pages look great. Can we try the italic on the pull quotes before Thursday's review?
              </p>
            </div>
          )}
        </div>
      </Demo>

      <Demo id="empty-state" title="Empty state" description="A serif headline, one sentence of help and a clear next step." files={["empty-state"]} plain>
        <div className="rounded-xl border border-line bg-surface">
          <EmptyState
            icon={<Receipt weight="bold" />}
            title="No invoices yet"
            description="Invoices you create or import will show up here, sorted by due date."
            actions={
              <>
                <Button>
                  <Plus weight="bold" /> New invoice
                </Button>
                <Button variant="secondary">Import CSV</Button>
              </>
            }
          />
        </div>
      </Demo>
    </DemoGroup>
  );
}
