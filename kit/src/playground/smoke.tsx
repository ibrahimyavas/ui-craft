import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { CATALOG, loadComponent, type AnyComponent, type CatalogItem } from "./catalog";
import { ErrorBoundary } from "./error-boundary";
import { Stateful, exampleFor } from "./examples";
import { href } from "./router";

/*
 * Smoke test: mounts every component with no props and records whether it threw,
 * rendered nothing, or rendered fine. Results also land on window.__smoke for scripts.
 */

type Result = { id: string; status: "ok" | "error" | "blank"; height: number; detail?: string };

declare global {
  interface Window {
    __smoke?: { done: boolean; results: Result[] };
  }
}

const BATCH = 12;

function Probe({ item, onResult }: { item: CatalogItem; onResult: (r: Result) => void }) {
  const [Comp, setComp] = React.useState<AnyComponent | null>(null);
  const ref = React.useRef<HTMLDivElement>(null);
  const reported = React.useRef(false);
  const report = React.useCallback(
    (r: Result) => {
      if (reported.current) return;
      reported.current = true;
      onResult(r);
    },
    [onResult],
  );

  // a component that never settles shouldn't stall the run
  React.useEffect(() => {
    const t = window.setTimeout(() => report({ id: item.id, status: "error", height: 0, detail: "timed out" }), 8000);
    return () => window.clearTimeout(t);
  }, [item, report]);

  React.useEffect(() => {
    loadComponent(item)
      .then((c) => (c ? setComp(() => c) : report({ id: item.id, status: "error", height: 0, detail: "export not found" })))
      .catch((e) => report({ id: item.id, status: "error", height: 0, detail: String(e) }));
  }, [item, report]);

  React.useEffect(() => {
    if (!Comp) return;
    // give effects and lazy content a moment, then measure
    const t = window.setTimeout(() => {
      const el = ref.current;
      if (!el) return;
      const h = Math.round(el.getBoundingClientRect().height);
      const hasContent = h > 8 && (el.innerText.trim().length > 0 || el.querySelector("svg, canvas, img, input, button, video") !== null);
      report({ id: item.id, status: hasContent ? "ok" : "blank", height: h });
    }, 600);
    return () => window.clearTimeout(t);
  }, [Comp, item, report]);

  return (
    <div ref={ref} className="relative max-h-[400px] overflow-hidden [transform:translateZ(0)]">
      {Comp && (
        <ErrorBoundary label={item.title} onError={(e) => report({ id: item.id, status: "error", height: 0, detail: e.message })}>
          {(() => {
            const ex = exampleFor(item.id, item.components[0].export);
            const props = ex?.props?.() ?? {};
            return ex?.state ? <Stateful Comp={Comp} example={ex} props={props} /> : <Comp {...props} />;
          })()}
        </ErrorBoundary>
      )}
    </div>
  );
}

export function Smoke() {
  const [results, setResults] = React.useState<Result[]>([]);
  const [cursor, setCursor] = React.useState(BATCH);
  const [filter, setFilter] = React.useState<"problems" | "all">("problems");
  const done = results.length >= CATALOG.length;

  const onResult = React.useCallback((r: Result) => setResults((list) => [...list, r]), []);

  // Mount the next batch once the current one has reported.
  React.useEffect(() => {
    if (results.length >= cursor && cursor < CATALOG.length) setCursor((c) => Math.min(c + BATCH, CATALOG.length));
  }, [results.length, cursor]);

  React.useEffect(() => {
    window.__smoke = { done, results };
  }, [done, results]);

  const counts = { ok: 0, error: 0, blank: 0 };
  results.forEach((r) => counts[r.status]++);
  const shown = results.filter((r) => filter === "all" || r.status !== "ok").sort((a, b) => a.status.localeCompare(b.status) || a.id.localeCompare(b.id));
  const mounting = CATALOG.slice(Math.max(0, cursor - BATCH), cursor).filter((i) => !results.some((r) => r.id === i.id));

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="font-serif text-4xl tracking-[-0.02em] text-fg">Smoke test</h1>
        <p className="text-fg-muted">
          Mounts all {CATALOG.length} components with no props.{" "}
          {done ? "Done." : `Checked ${results.length} of ${CATALOG.length}…`}
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge tone="success">{counts.ok} ok</Badge>
          <Badge tone="danger">{counts.error} errors</Badge>
          <Badge tone="warning">{counts.blank} blank</Badge>
        </div>
      </header>
      <SegmentedControl aria-label="Filter" size="sm" value={filter} onValueChange={setFilter} options={[{ value: "problems", label: "Problems" }, { value: "all", label: "All" }]} className="self-start" />
      <ul className="divide-y divide-line rounded-xl border border-line bg-surface text-sm">
        {shown.map((r) => (
          <li key={r.id} className="flex items-center gap-3 px-4 py-2.5">
            <span className={cn("size-2 shrink-0 rounded-full", r.status === "ok" ? "bg-ink-green" : r.status === "error" ? "bg-ink-red" : "bg-ink-yellow")} />
            <a href={href("inspector", r.id)} className="min-w-0 flex-1 truncate font-mono text-xs text-fg hover:underline">
              {r.id}
            </a>
            <span className="font-mono text-[11px] text-fg-subtle">{r.height}px</span>
            {r.detail && <span className="max-w-[50%] truncate font-mono text-[11px] text-ink-red">{r.detail}</span>}
          </li>
        ))}
        {!shown.length && <li className="px-4 py-6 text-center text-fg-muted">{done ? "No problems." : "Nothing yet."}</li>}
      </ul>
      {/* the current batch, rendered off to the side */}
      <div aria-hidden className="pointer-events-none fixed left-0 top-0 -z-10 w-[1200px] opacity-0">
        {mounting.map((item) => (
          <Probe key={item.id} item={item} onResult={onResult} />
        ))}
      </div>
    </div>
  );
}
