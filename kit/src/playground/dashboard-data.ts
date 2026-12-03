// Deterministic mock data for the dashboard demos (seeded, so it is stable across reloads).
import type { KanbanColumn } from "@/components/dashboard/kanban-board";
import type { ActivityEvent } from "@/components/dashboard/activity-feed";
import type { HeatmapDay } from "@/components/dashboard/activity-heatmap";

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r = rng(42);
const months = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];

export const monthly = months.map((m, i) => ({
  month: m,
  paid: Math.round(9000 + i * 650 + r() * 3800),
  outstanding: Math.round(2500 + r() * 4200),
}));

export const daily = Array.from({ length: 30 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (29 - i));
  return { day: `${d.getDate()}/${d.getMonth() + 1}`, revenue: Math.round(280 + i * 9 + r() * 420 + (d.getDay() % 6 === 0 ? -200 : 0)) };
});

export const hours = ["W36", "W37", "W38", "W39", "W40", "W41"].map((w) => ({
  week: w,
  billable: Math.round(22 + r() * 12),
  internal: Math.round(4 + r() * 6),
  admin: Math.round(2 + r() * 4),
}));

export const byClient = [
  { label: "Halic Architecture", value: 42100 },
  { label: "Kuzey Bakery", value: 26800 },
  { label: "Marlow Type Foundry", value: 18400 },
  { label: "Fennel & Co.", value: 9700 },
  { label: "Orbit Cycles", value: 6200 },
  { label: "Tessera Labs", value: 3900 },
];

const clients = byClient.map((c) => c.label);
const contacts = ["Defne Aksoy", "Mert Kaya", "Lena Vogel", "Sofia Marín", "Arjun Mehta", "Elif Demir"];
const statuses = ["paid", "paid", "paid", "sent", "sent", "overdue", "draft"] as const;

export type Invoice = {
  id: string;
  client: string;
  contact: string;
  issued: string;
  issuedAt: number;
  status: (typeof statuses)[number];
  amount: number;
};

export const invoices: Invoice[] = Array.from({ length: 48 }, (_, i) => {
  const c = Math.floor(r() * clients.length);
  const d = new Date();
  d.setDate(d.getDate() - i * 3 - Math.floor(r() * 3));
  return {
    id: `INV-${2042 - i}`,
    client: clients[c],
    contact: contacts[c],
    issued: d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
    issuedAt: d.getTime(),
    status: i === 0 ? "draft" : statuses[Math.floor(r() * statuses.length)],
    amount: Math.round((800 + r() * 11000) / 25) * 25,
  };
});

export const heatmap: HeatmapDay[] = Array.from({ length: 364 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (363 - i));
  const weekend = d.getDay() === 0 || d.getDay() === 6;
  const v = r();
  return { date: d.toISOString().slice(0, 10), count: weekend ? (v > 0.85 ? 1 : 0) : v < 0.18 ? 0 : Math.round(v * v * 9) };
});

const ago = (h: number) => new Date(Date.now() - h * 3600_000).toISOString();

export const events: ActivityEvent[] = [
  { id: "e1", actor: "Defne Aksoy", action: "paid", target: "INV-2041", at: ago(0.4), kind: "payments", detail: "€8,150.00 by bank transfer" },
  { id: "e2", actor: "Lena Vogel", action: "commented on", target: "Specimen site", at: ago(2), kind: "comments", detail: "“Can we try the italic on the pull quotes?”" },
  { id: "e3", actor: "Mert Kaya", action: "viewed", target: "INV-2040", at: ago(5), kind: "invoices" },
  { id: "e4", actor: "Arjun Mehta", action: "approved", target: "Proposal Q4", at: ago(26), kind: "comments" },
  { id: "e5", actor: "Sofia Marín", action: "paid", target: "INV-2038", at: ago(29), kind: "payments", detail: "€2,275.00 by card" },
  { id: "e6", actor: "Elif Demir", action: "was sent", target: "INV-2037", at: ago(52), kind: "invoices" },
];

export const board: KanbanColumn[] = [
  {
    id: "todo",
    title: "To do",
    cards: [
      { id: "k1", title: "Photograph finished staircase", tag: { label: "Halic", tone: "blue" }, assignee: "Elif Demir", due: "Oct 14", meta: "HAL-21" },
      { id: "k2", title: "Draft packaging copy for the rye loaf", tag: { label: "Kuzey", tone: "yellow" }, meta: "KUZ-8" },
    ],
  },
  {
    id: "doing",
    title: "In progress",
    limit: 3,
    cards: [
      { id: "k3", title: "Specimen page: italic pull quotes", tag: { label: "Marlow", tone: "green" }, assignee: "Lena Vogel", due: "Oct 9", meta: "MAR-14" },
      { id: "k4", title: "Facade elevations v4", tag: { label: "Halic", tone: "blue" }, assignee: "Defne Aksoy", meta: "HAL-19" },
    ],
  },
  {
    id: "review",
    title: "Client review",
    cards: [{ id: "k5", title: "Bike configurator wireframes", tag: { label: "Orbit", tone: "red" }, assignee: "Arjun Mehta", due: "Oct 8", meta: "ORB-3" }],
  },
  { id: "done", title: "Done", cards: [{ id: "k6", title: "Brand guidelines PDF", tag: { label: "Fennel", tone: "neutral" }, assignee: "Sofia Marín", meta: "FEN-11" }] },
];
