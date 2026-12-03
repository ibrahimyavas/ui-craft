import * as React from "react";
import {
  ChartLineUp,
  Folder,
  Gear,
  House,
  Receipt,
  Tray,
  Users,
  Lightning,
  Clock,
  Stack as StackIcon,
} from "@phosphor-icons/react";
import { Navbar, NavbarActions, NavbarBrand, NavbarLink, NavbarLinks } from "@/components/ui/navbar";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarItem, SidebarSection } from "@/components/ui/sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Stack, HStack, Divider } from "@/components/ui/stack";
import { BentoGrid, BentoItem } from "@/components/ui/bento-grid";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/kbd";
import { AccordionDemo } from "./extras";
import { DemoGroup, Demo } from "../demo";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-line bg-canvas shadow-soft">
      <div className="flex h-8 items-center gap-1.5 border-b border-line bg-surface px-3">
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
      </div>
      {children}
    </div>
  );
}

function DemoSidebarItems() {
  return (
    <>
      <SidebarContent>
        <SidebarSection>
          <SidebarItem icon={<House weight="bold" />} active>
            Overview
          </SidebarItem>
          <SidebarItem icon={<Tray weight="bold" />} trailing="4">
            Inbox
          </SidebarItem>
          <SidebarItem icon={<Receipt weight="bold" />} trailing="12">
            Invoices
          </SidebarItem>
        </SidebarSection>
        <SidebarSection title="Workspace">
          <SidebarItem icon={<Folder weight="bold" />}>Projects</SidebarItem>
          <SidebarItem icon={<Users weight="bold" />}>Clients</SidebarItem>
          <SidebarItem icon={<ChartLineUp weight="bold" />}>Reports</SidebarItem>
        </SidebarSection>
      </SidebarContent>
      <SidebarFooter>
        <SidebarItem icon={<Gear weight="bold" />}>Settings</SidebarItem>
      </SidebarFooter>
    </>
  );
}

export function Layout() {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <DemoGroup
      id="layout"
      index="05"
      title="Layout & navigation"
      description="The page scaffolding: a sticky navbar, a sidebar that collapses to an icon rail, tabs, and the spacing helpers that keep sections consistent."
    >
      <Demo id="navbar" title="Navbar" description="Sticky, with a faint backdrop blur. Links are hidden below md, so put a menu button in the actions." files={["navbar"]} className="p-0 sm:p-0">
        <Frame>
          <Navbar className="static">
            <NavbarBrand href="#navbar">Halic</NavbarBrand>
            <NavbarLinks>
              <NavbarLink href="#navbar" active>Work</NavbarLink>
              <NavbarLink href="#navbar">Studio</NavbarLink>
              <NavbarLink href="#navbar">Journal</NavbarLink>
            </NavbarLinks>
            <NavbarActions>
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex">Sign in</Button>
              <Button size="sm">Start a project</Button>
            </NavbarActions>
          </Navbar>
          <div className="px-6 py-12 sm:px-10">
            <p className="max-w-md font-serif text-3xl leading-[1.1] tracking-[-0.02em] text-fg">
              Buildings and brands for people who stay a while.
            </p>
          </div>
        </Frame>
      </Demo>

      <Demo id="sidebar" title="Sidebar" description="Desktop rail from lg up. Collapse it to icons, and reuse the same children inside SidebarMobile on phones." files={["sidebar"]} className="flex-col items-stretch p-0 sm:p-0">
        <div className="flex items-center gap-2.5 border-b border-line px-6 py-3">
          <Switch id="collapse" checked={collapsed} onCheckedChange={setCollapsed} />
          <Label htmlFor="collapse" className="font-normal text-fg-body">Collapsed</Label>
        </div>
        <div className="flex h-96 overflow-hidden">
          <Sidebar collapsed={collapsed} className="static flex h-full">
            <SidebarHeader>
              <span className="grid size-7 place-items-center rounded-md bg-primary font-serif text-base text-primary-fg">H</span>
              {!collapsed && <span className="font-medium text-fg">Halic Studio</span>}
            </SidebarHeader>
            <DemoSidebarItems />
          </Sidebar>
          <div className="flex-1 p-8">
            <p className="text-sm text-fg-muted">Page content sits here.</p>
          </div>
        </div>
      </Demo>

      <Demo id="tabs" title="Tabs" description="Underline tabs for page sections, segmented tabs for switching views." files={["tabs"]} className="flex-col items-stretch">
        <Tabs defaultValue="activity">
          <TabsList>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="files">Files</TabsTrigger>
            <TabsTrigger value="invoices">Invoices</TabsTrigger>
            <TabsTrigger value="settings" disabled>Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="activity" className="text-sm">
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-3">
                <Avatar name="Defne Aksoy" size="xs" />
                <span>Defne uploaded <span className="font-mono text-xs">facade-v3.pdf</span></span>
                <span className="ml-auto font-mono text-xs text-fg-subtle">2h</span>
              </li>
              <li className="flex items-center gap-3">
                <Avatar name="Lena Vogel" size="xs" />
                <span>Lena approved the site plan</span>
                <span className="ml-auto font-mono text-xs text-fg-subtle">yesterday</span>
              </li>
            </ul>
          </TabsContent>
          <TabsContent value="files" className="text-sm text-fg-muted">14 files, 212 MB. Last upload two hours ago.</TabsContent>
          <TabsContent value="invoices" className="text-sm text-fg-muted">3 invoices, one due this week.</TabsContent>
        </Tabs>
        <Divider className="my-2" />
        <Tabs defaultValue="week" variant="segmented">
          <TabsList>
            <TabsTrigger value="day">Day</TabsTrigger>
            <TabsTrigger value="week">Week</TabsTrigger>
            <TabsTrigger value="month">Month</TabsTrigger>
          </TabsList>
          <TabsContent value="day" className="text-sm text-fg-muted">6h 20m tracked today.</TabsContent>
          <TabsContent value="week" className="text-sm text-fg-muted">31h 05m tracked this week, 4h over plan.</TabsContent>
          <TabsContent value="month" className="text-sm text-fg-muted">118h tracked in October so far.</TabsContent>
        </Tabs>
      </Demo>

      <Demo id="stack" title="Stack & Container" description="Container caps the reading width (max-w-5xl by default) and Section adds the large vertical rhythm. Stack and HStack handle the gaps in between." files={["stack", "container"]} className="items-stretch">
        <Stack gap={3} className="w-full">
          <HStack justify="between" className="rounded-lg border border-line bg-surface p-4">
            <HStack gap={3}>
              <Avatar name="Arjun Mehta" size="sm" />
              <Stack gap={0}>
                <span className="text-sm font-medium text-fg">Arjun Mehta</span>
                <span className="text-xs text-fg-muted">Structural engineer</span>
              </Stack>
            </HStack>
            <Badge tone="blue">Contractor</Badge>
          </HStack>
          <HStack justify="between" className="rounded-lg border border-line bg-surface p-4">
            <HStack gap={3}>
              <Avatar name="Sofia Marín" size="sm" />
              <Stack gap={0}>
                <span className="text-sm font-medium text-fg">Sofia Marín</span>
                <span className="text-xs text-fg-muted">Copywriter</span>
              </Stack>
            </HStack>
            <Badge>Freelance</Badge>
          </HStack>
        </Stack>
      </Demo>

      <AccordionDemo />

      <Demo id="bento-grid" title="Bento grid" description="Six columns with asymmetric spans and dense packing. It collapses to a single column on phones." files={["bento-grid"]} plain>
        <BentoGrid>
          <BentoItem span={4} rows={2} className="justify-between gap-10">
            <Badge tone="yellow" className="self-start">Studio notes</Badge>
            <div className="flex flex-col gap-3">
              <h3 className="max-w-md font-serif text-4xl leading-[1.05] tracking-[-0.03em]">
                One review a week, with the whole team in the room.
              </h3>
              <p className="max-w-md text-sm text-fg-muted">
                Thursdays at 10. Drawings go up on the wall, comments go in the doc, decisions get made before lunch.
              </p>
            </div>
          </BentoItem>
          <BentoItem span={2} tone="muted" className="justify-between">
            <Clock weight="bold" className="size-5 text-fg-muted" />
            <div>
              <p className="font-serif text-4xl tracking-[-0.03em] text-fg">31h</p>
              <p className="text-sm text-fg-muted">tracked this week</p>
            </div>
          </BentoItem>
          <BentoItem span={2} tone="inverted" className="justify-between">
            <Lightning weight="fill" className="size-5" />
            <div>
              <p className="font-medium">Quick capture</p>
              <p className="flex items-center gap-1 text-sm opacity-70">
                Press <Kbd className="border-transparent bg-primary-fg/15 text-primary-fg">N</Kbd> anywhere
              </p>
            </div>
          </BentoItem>
          <BentoItem span={3} className="justify-between gap-6">
            <StackIcon weight="bold" className="size-5 text-fg-muted" />
            <div>
              <p className="font-medium text-fg">Versioned drawings</p>
              <p className="text-sm text-fg-muted">Every upload keeps its history. Compare two versions side by side.</p>
            </div>
          </BentoItem>
          <BentoItem span={3} tone="muted" className="justify-between gap-6">
            <Users weight="bold" className="size-5 text-fg-muted" />
            <div>
              <p className="font-medium text-fg">Client portal</p>
              <p className="text-sm text-fg-muted">Clients see progress, approve stages and pay invoices in one place.</p>
            </div>
          </BentoItem>
        </BentoGrid>
      </Demo>
    </DemoGroup>
  );
}
