import * as React from "react";
import { Kbd } from "@/components/ui/kbd";
import { Foundations } from "./sections/foundations";
import { Core } from "./sections/core";
import { Forms } from "./sections/forms";
import { Feedback } from "./sections/feedback";
import { Overlays } from "./sections/overlays";
import { Layout } from "./sections/layout";
import { Data } from "./sections/data";
import { Blocks } from "./sections/blocks";
import { Dashboard } from "./sections/dashboard";
import { ThemeStudio } from "./sections/theme-studio";
import { Expressive } from "./sections/expressive";
import { Collection, collectionNav, collectionCount } from "./sections/collection";

export type NavGroup = { title: string; items: [id: string, label: string][] };

export interface PageDef {
  id: string;
  label: string;
  nav: NavGroup[];
  Component: React.ComponentType;
  /** Use the wide content column (for full-width previews). */
  wide?: boolean;
}

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="flex flex-col gap-6 pb-4 pt-20 sm:pt-28">
      <span data-reveal className="font-mono text-xs text-fg-subtle">
        {eyebrow}
      </span>
      <h1
        data-reveal
        style={{ "--index": 1 } as React.CSSProperties}
        className="max-w-3xl font-serif text-6xl leading-[1] tracking-[-0.04em] sm:text-7xl lg:text-8xl"
      >
        {title}
      </h1>
      {children && (
        <div data-reveal style={{ "--index": 2 } as React.CSSProperties} className="flex max-w-xl flex-col gap-6 text-lg text-fg-muted">
          {children}
        </div>
      )}
    </header>
  );
}

function ComponentsPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${componentCount} components · React 19 · Tailwind v4 · Radix`}
        title={
          <>
            A quiet kit for <em className="text-fg-muted">building</em> things.
          </>
        }
      >
        <p>
          My own components, in warm monochrome and editorial type. Copy the files into a project and change them however
          you like.
        </p>
        <div id="install" className="flex w-full flex-col gap-3 rounded-xl border border-line bg-surface p-5">
          <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-fg-subtle">Add to a project</span>
          <code className="overflow-x-auto whitespace-nowrap font-mono text-[13px] text-fg">
            npm run add -- button dialog table --to ../app/src
          </code>
          <span className="text-[13px] text-fg-muted">
            Copies the files plus their dependencies, then prints the <Kbd>npm i</Kbd> line you need.
          </span>
        </div>
      </PageHeader>
      <Foundations />
      <Core />
      <Forms />
      <Feedback />
      <Overlays />
      <Layout />
      <Data />
    </>
  );
}

const componentsNav: NavGroup[] = [
  { title: "Foundations", items: [["color", "Color"], ["type", "Typography"]] },
  { title: "Core", items: [["button", "Button"], ["inputs", "Inputs"], ["badge", "Badge"], ["card", "Card"], ["kbd", "Kbd"]] },
  {
    title: "Forms",
    items: [["date-picker", "Date picker"], ["slider", "Slider"], ["multi-select", "Multi-select"], ["search-input", "Search input"], ["dropzone", "Dropzone"], ["segmented-control", "Segmented control"]],
  },
  { title: "Feedback", items: [["alert", "Alert"], ["progress", "Progress"], ["spinner", "Spinner"], ["stepper", "Stepper"]] },
  {
    title: "Overlays",
    items: [["dialog", "Dialog"], ["dropdown-menu", "Dropdown menu"], ["tooltip", "Tooltip"], ["popover", "Popover"], ["command", "Command palette"], ["toast", "Toast"]],
  },
  {
    title: "Layout",
    items: [["navbar", "Navbar"], ["sidebar", "Sidebar"], ["tabs", "Tabs"], ["stack", "Stack & Container"], ["accordion", "Accordion"], ["bento-grid", "Bento grid"]],
  },
  {
    title: "Data",
    items: [["stat-card", "Stat card"], ["table", "Table"], ["avatar", "Avatar"], ["timeline", "Timeline"], ["skeleton", "Skeleton"], ["empty-state", "Empty state"]],
  },
];

/** Counted from the files, so it stays right as components are added. */
const componentCount = Object.keys(import.meta.glob("/src/components/ui/*.tsx")).length;

function BlocksPage() {
  return (
    <>
      <PageHeader eyebrow={`${blockCount} blocks · container queries`} title={<>Whole sections, <em className="text-fg-muted">ready to drop in.</em></>}>
        <p>
          Page sections built from the components. They respond to the width of their container, so the preview toggle
          shows phone and tablet layouts right here.
        </p>
      </PageHeader>
      <Blocks />
      <section className="mt-28 border-t border-line pt-16">
        <span className="font-mono text-xs text-fg-subtle">{collectionCount("blocks")} more, from MyUILibrary</span>
        <h2 className="mt-3 font-serif text-5xl tracking-[-0.03em] text-fg">The collection</h2>
        <p className="mt-3 max-w-2xl text-fg-muted">Every section from the old library, moved onto kit tokens: they follow the theme studio, dark mode included. Each keeps its own character. Previews load as you scroll.</p>
      </section>
      <Collection collection="blocks" />
    </>
  );
}

const blockCount = Object.keys(import.meta.glob("/src/components/blocks/*.tsx")).length - 1; // minus block-shell

const blocksNav: NavGroup[] = [
  {
    title: "Marketing",
    items: [["site-header", "Site header"], ["hero-editorial", "Hero: editorial"], ["hero-split", "Hero: split"], ["logo-cloud", "Logo cloud"], ["feature-grid", "Feature grid"], ["stats-band", "Stats band"], ["testimonials", "Testimonials"], ["cta-banner", "Call to action"]],
  },
  { title: "Pricing & support", items: [["pricing-tiers", "Pricing tiers"], ["pricing-comparison", "Plan comparison"], ["faq-section", "FAQ"], ["contact-split", "Contact"]] },
  { title: "Auth & system", items: [["auth-sign-in", "Sign in"], ["auth-verify", "Verify code"], ["site-footer", "Site footer"], ["not-found", "404"]] },
];

function DashboardPage() {
  return (
    <>
      <PageHeader eyebrow={`${widgetCount} widgets · recharts`} title={<>Numbers, <em className="text-fg-muted">quietly.</em></>}>
        <p>
          Charts, tables and boards for the inside of an app. Ink for a single series, a colorblind-checked palette for
          more, and the numbers always in text as well as in color.
        </p>
      </PageHeader>
      <Dashboard />
      <section className="mt-28 border-t border-line pt-16">
        <span className="font-mono text-xs text-fg-subtle">{collectionCount("dashboard")} more, from MyUILibrary</span>
        <h2 className="mt-3 font-serif text-5xl tracking-[-0.03em] text-fg">The collection</h2>
        <p className="mt-3 max-w-2xl text-fg-muted">Tables, charts, chat, files, kanban and calendars from the old library, now on kit tokens.</p>
      </section>
      <Collection collection="dashboard" />
    </>
  );
}

const widgetCount = Object.keys(import.meta.glob("/src/components/dashboard/*.tsx")).length - 1; // minus chart helpers

const dashboardNav: NavGroup[] = [
  { title: "Composed", items: [["overview", "Overview"]] },
  { title: "Charts", items: [["area-chart", "Area chart"], ["bar-chart", "Bar chart"], ["donut", "Donut"], ["sparkline", "Sparkline"], ["heatmap", "Heatmap"]] },
  { title: "Data & workflow", items: [["data-table", "Data table"], ["kanban", "Kanban board"], ["activity-feed", "Activity feed"], ["usage", "Usage card"]] },
];

function ThemePage() {
  return (
    <>
      <PageHeader eyebrow="Accent · type · corners · canvas" title={<>Same kit, <em className="text-fg-muted">your voice.</em></>}>
        <p>
          A thin layer on top of the tokens. Pick an accent, a type pairing, corner style and canvas tone. Changes
          apply to the whole playground and are saved in this browser.
        </p>
      </PageHeader>
      <ThemeStudio />
    </>
  );
}

function ExpressivePage() {
  return (
    <>
      <PageHeader eyebrow="Glow · motion · canvas" title={<>The <em className="text-fg-muted">loud</em> drawer.</>}>
        <p>
          Everything the core kit refuses to do: glass buttons, gradient type, animated backgrounds. Kept separate on
          purpose, so a page gets one moment of spectacle and stays calm everywhere else.
        </p>
      </PageHeader>
      <Expressive />
      <section className="mt-28 border-t border-line pt-16">
        <span className="font-mono text-xs text-fg-subtle">{collectionCount("expressive")} more, from MyUILibrary</span>
        <h2 className="mt-3 font-serif text-5xl tracking-[-0.03em] text-fg">The collection</h2>
        <p className="mt-3 max-w-2xl text-fg-muted">More text effects, canvas backgrounds and skeleton loaders from the old library.</p>
      </section>
      <Collection collection="expressive" />
    </>
  );
}

const expressiveNav: NavGroup[] = [
  { title: "Buttons", items: [["glow-buttons", "Glow & glass"], ["chrome-buttons", "Chrome & aurora"], ["liquid", "Liquid & dock"]] },
  { title: "Text", items: [["gradient-text", "Gradient"], ["rotating-text", "Rotating"], ["staggered-text", "Staggered"], ["highlight-text", "Highlight"], ["circular-text", "Circular"], ["scroll-reveal-text", "Scroll reveal"]] },
  { title: "Backgrounds", items: [["aurora", "Aurora"], ["spotlight", "Spotlight"], ["mesh", "Mesh gradient"], ["dither", "Dither wave"], ["ascii", "ASCII waves"]] },
  { title: "Loaders", items: [["loaders", "Terminal, orb & dots"]] },
];

const themeNav: NavGroup[] = [{ title: "Theme", items: [["studio", "Studio"], ["snippet", "Use it"]] }];

function ElementsPage() {
  return (
    <>
      <PageHeader eyebrow={`${collectionCount("elements")} components · ported`} title={<>Elements, <em className="text-fg-muted">every variant.</em></>}>
        <p>
          The composite pieces from the old library: steppers, timelines, badges, toolbars, uploads, pickers and more. All
          on kit tokens, so the theme studio restyles them. Use the slider icon on any of them to open it in the inspector.
        </p>
      </PageHeader>
      <Collection collection="elements" />
    </>
  );
}

function InspectorPage() {
  return null; // rendered full-bleed by the shell
}

export const pages: PageDef[] = [
  { id: "components", label: "Components", nav: componentsNav, Component: ComponentsPage },
  { id: "elements", label: "Elements", nav: collectionNav("elements", "Elements"), Component: ElementsPage, wide: true },
  { id: "blocks", label: "Blocks", nav: [...blocksNav, ...collectionNav("blocks")], Component: BlocksPage, wide: true },
  { id: "dashboard", label: "Dashboard", nav: [...dashboardNav, ...collectionNav("dashboard")], Component: DashboardPage, wide: true },
  { id: "expressive", label: "Expressive", nav: [...expressiveNav, ...collectionNav("expressive")], Component: ExpressivePage, wide: true },
  { id: "theme", label: "Theme", nav: themeNav, Component: ThemePage, wide: true },
  { id: "inspector", label: "Inspector", nav: [], Component: InspectorPage, wide: true },
];
