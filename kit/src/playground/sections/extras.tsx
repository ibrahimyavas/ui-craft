import * as React from "react";
import {
  ArrowRight,
  ChartLineUp,
  CheckCircle,
  EnvelopeSimple,
  FilePlus,
  Folder,
  Gear,
  Moon,
  PaperPlaneTilt,
  Receipt,
  UserPlus,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  useHotkey,
} from "@/components/ui/command";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Timeline, TimelineItem } from "@/components/ui/timeline";
import { toast } from "@/components/ui/toast";
import { Demo } from "../demo";

export function CommandDemo() {
  const [open, setOpen] = React.useState(false);
  useHotkey("k", () => setOpen((o) => !o));

  const run = (label: string) => () => {
    setOpen(false);
    toast({ title: label });
  };

  return (
    <Demo id="command" title="Command palette" description="Search pages and actions from anywhere. Built on cmdk, with fuzzy matching and arrow-key navigation." files={["command"]}>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open palette
        <span className="ml-1 flex gap-0.5">
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </span>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search" />
        <CommandList>
          <CommandEmpty>No results. Try "invoice" or "client".</CommandEmpty>
          <CommandGroup heading="Create">
            <CommandItem onSelect={run("New invoice")}>
              <FilePlus weight="bold" /> New invoice
              <CommandShortcut>N I</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={run("Invite a client")}>
              <UserPlus weight="bold" /> Invite a client
            </CommandItem>
            <CommandItem onSelect={run("Send a reminder")}>
              <PaperPlaneTilt weight="bold" /> Send payment reminder
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Go to">
            <CommandItem onSelect={run("Projects")}>
              <Folder weight="bold" /> Projects
              <CommandShortcut>G P</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={run("Invoices")}>
              <Receipt weight="bold" /> Invoices
              <CommandShortcut>G I</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={run("Reports")}>
              <ChartLineUp weight="bold" /> Reports
            </CommandItem>
            <CommandItem onSelect={run("Inbox")}>
              <EnvelopeSimple weight="bold" /> Inbox
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem onSelect={run("Theme switched")}>
              <Moon weight="bold" /> Toggle dark theme
            </CommandItem>
            <CommandItem onSelect={run("Workspace settings")}>
              <Gear weight="bold" /> Workspace settings
              <ArrowRight weight="bold" className="ml-auto" />
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </Demo>
  );
}

const faq = [
  {
    q: "Can I change the components after copying them?",
    a: "Yes, that is the point. The add script copies source files into your project. Nothing is imported from a package, so edit them freely.",
  },
  {
    q: "How do I switch to the dark theme?",
    a: 'Set data-theme="dark" on the html element. Every color is a CSS variable, so components follow without extra classes.',
  },
  {
    q: "Which icon set does the kit use?",
    a: "Phosphor, mostly at the Bold weight. Its slightly thicker stroke fits the editorial type better than hairline icons.",
  },
  {
    q: "Does it work with Next.js?",
    a: 'Yes. Components that use state or Radix need "use client" at the top when used in the App Router.',
  },
];

export function AccordionDemo() {
  return (
    <Demo id="accordion" title="Accordion" description="No boxes, just hairlines. A sharp plus turns into a minus when open." files={["accordion"]} className="items-stretch">
      <Accordion type="single" collapsible defaultValue="q0" className="w-full max-w-2xl border-t border-line">
        {faq.map((f, i) => (
          <AccordionItem key={f.q} value={`q${i}`}>
            <AccordionTrigger>{f.q}</AccordionTrigger>
            <AccordionContent>{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Demo>
  );
}

export function TimelineDemo() {
  return (
    <Demo id="timeline" title="Timeline" description="Events in order, with optional icons and pastel markers." files={["timeline"]} className="items-start">
      <Timeline className="w-full max-w-lg">
        <TimelineItem title="Invoice paid" time="Oct 06 · 09:12" tone="green" icon={<CheckCircle weight="bold" />}>
          Kuzey Bakery paid €8,150.00 by bank transfer.
        </TimelineItem>
        <TimelineItem title="Reminder sent" time="Oct 03 · 10:00" icon={<PaperPlaneTilt weight="bold" />}>
          Automatic reminder, 7 days before the due date.
        </TimelineItem>
        <TimelineItem title="Invoice viewed" time="Sep 29 · 16:47" tone="blue">
          Opened twice by Defne Aksoy.
        </TimelineItem>
        <TimelineItem title="Invoice created" time="Sep 28 · 11:20" tone="solid" icon={<Receipt weight="bold" />} />
      </Timeline>
    </Demo>
  );
}
