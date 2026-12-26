import * as React from "react";
import { List, Moon, Sun } from "@phosphor-icons/react";
import { Navbar, NavbarActions, NavbarBrand, NavbarLink, NavbarLinks } from "@/components/ui/navbar";
import { Sidebar, SidebarContent, SidebarItem, SidebarMobile, SidebarSection } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toast";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";
import { pages, type NavGroup, type PageDef } from "./pages";
import { href, useRoute, useScrollToRoute } from "./router";
import { FramePage } from "./preview";
import { Inspector } from "./inspector";
import { Smoke } from "./smoke";
import { ThemeProvider, useKitTheme } from "./theme-context";

/** Highlights the last demo whose top has passed just under the navbar. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = React.useState<string | undefined>(ids[0]);
  React.useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const update = () => {
      if (!els.length) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= 140) current = el.id;
      }
      setActive(atBottom ? els[els.length - 1].id : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [ids]);
  return active;
}

function NavItems({ page, nav, active, onNavigate }: { page: string; nav: NavGroup[]; active?: string; onNavigate?: () => void }) {
  return (
    <SidebarContent>
      {nav.map((group) => (
        <SidebarSection key={group.title} title={group.title}>
          {group.items.map(([id, label]) => (
            <SidebarItem key={id} href={href(page, id)} active={active === id} onClick={onNavigate}>
              {label}
            </SidebarItem>
          ))}
        </SidebarSection>
      ))}
    </SidebarContent>
  );
}

/** Keyed by page so the reveal observer re-binds on every page switch. */
function PageView({ page }: { page: PageDef }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("mx-auto w-full px-4 pb-32 sm:px-8", page.wide ? "max-w-7xl" : "max-w-5xl")}>
      <page.Component />
      <footer className="mt-32 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-[13px] text-fg-muted">
        <span className="font-serif text-lg text-fg">Kit</span>
        <span className="font-mono text-xs">src/components · copy, own, modify</span>
      </footer>
    </div>
  );
}

export function App() {
  const route = useRoute();
  return (
    <ThemeProvider>
      {route.page === "frame" ? (
        // A single component, for iframe previews at real viewport widths.
        <TooltipProvider delayDuration={300}>
          <FramePage id={route.anchor ?? ""} query={route.query} />
          <Toaster />
        </TooltipProvider>
      ) : (
        <Shell />
      )}
    </ThemeProvider>
  );
}

function Shell() {
  const { resolved: theme, toggleMode: toggleTheme } = useKitTheme();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const route = useRoute();
  const page = pages.find((p) => p.id === route.page) ?? pages[0];
  const inspector = page.id === "inspector";
  useScrollToRoute(route, !inspector);

  const ids = React.useMemo(() => page.nav.flatMap((g) => g.items.map(([id]) => id)), [page]);
  const active = useActiveSection(ids);

  return (
    <TooltipProvider delayDuration={300}>
      <div aria-hidden className="ambient" />
      <div className="relative z-10 flex min-h-dvh flex-col">
        <Navbar>
          <Button
            variant="ghost"
            size="icon-sm"
            className="-ml-1.5 lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <List weight="bold" />
          </Button>
          <NavbarBrand href={href(pages[0].id)}>
            Kit
            <Badge className="font-sans">v0.3</Badge>
          </NavbarBrand>
          <NavbarLinks className="ml-4">
            {pages.map((p) => (
              <NavbarLink key={p.id} href={href(p.id)} active={p.id === page.id}>
                {p.label}
              </NavbarLink>
            ))}
          </NavbarLinks>
          <NavbarActions>
            <Tooltip content={theme === "dark" ? "Light theme" : "Dark theme"}>
              <Button variant="ghost" size="icon-sm" onClick={toggleTheme} aria-label="Toggle theme">
                {theme === "dark" ? <Sun weight="bold" /> : <Moon weight="bold" />}
              </Button>
            </Tooltip>
          </NavbarActions>
        </Navbar>

        <SidebarMobile open={menuOpen} onOpenChange={setMenuOpen}>
          <div className="flex h-14 items-center px-5 font-serif text-xl text-fg">Kit</div>
          <SidebarContent className="pb-0">
            <SidebarSection title="Pages">
              {pages.map((p) => (
                <SidebarItem key={p.id} href={href(p.id)} active={p.id === page.id} onClick={() => setMenuOpen(false)}>
                  {p.label}
                </SidebarItem>
              ))}
            </SidebarSection>
          </SidebarContent>
          <NavItems page={page.id} nav={page.nav} active={active} onNavigate={() => setMenuOpen(false)} />
        </SidebarMobile>

        {route.page === "smoke" ? (
          <main className="min-w-0 flex-1">
            <Smoke />
          </main>
        ) : inspector ? (
          <main className="min-w-0 flex-1">
            <Inspector selectedId={route.anchor} />
          </main>
        ) : (
          <div className="flex flex-1">
            <Sidebar className="top-14 h-[calc(100dvh-3.5rem)] bg-transparent">
              <NavItems page={page.id} nav={page.nav} active={active} />
            </Sidebar>
            <main className="min-w-0 flex-1">
              <PageView key={page.id} page={page} />
            </main>
          </div>
        )}
      </div>
      <Toaster />
    </TooltipProvider>
  );
}
