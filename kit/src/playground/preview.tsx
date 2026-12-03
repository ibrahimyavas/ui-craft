import * as React from "react";
import { toast } from "@/components/ui/toast";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { byId, loadComponent, type AnyComponent, type CatalogItem, type ComponentSpec } from "./catalog";
import { ErrorBoundary } from "./error-boundary";
import { Stateful, exampleFor } from "./examples";

/** Raw values the inspector edits: strings for text/json, booleans, numbers. */
export type PropValues = Record<string, unknown>;

export function useLoadedComponent(item: CatalogItem | undefined, exportName?: string) {
  const [Comp, setComp] = React.useState<AnyComponent | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  React.useEffect(() => {
    let live = true;
    setComp(null);
    setError(null);
    if (!item) return;
    loadComponent(item, exportName)
      .then((c) => live && (c ? setComp(() => c) : setError(`No export "${exportName}"`)))
      .catch((e) => live && setError(String(e)));
    return () => {
      live = false;
    };
  }, [item, exportName]);
  return { Comp, error };
}

/** Turns edited values into real props. Function props become logged events. */
export function materializeProps(spec: ComponentSpec | undefined, values: PropValues, onEvent?: (name: string, args: unknown[]) => void) {
  const props: Record<string, unknown> = {};
  for (const p of spec?.props ?? []) {
    const v = values[p.name];
    if (p.kind === "function") {
      if (onEvent && p.default === undefined) props[p.name] = (...args: unknown[]) => onEvent(p.name, args);
      continue;
    }
    if (v === undefined || v === "") continue;
    if (p.kind === "json") {
      try {
        props[p.name] = JSON.parse(String(v));
      } catch {
        /* invalid JSON: keep the component default */
      }
    } else if (p.kind === "enum" && p.numeric) props[p.name] = Number(v);
    else props[p.name] = v;
  }
  return props;
}

export const logEvent = (name: string, args: unknown[]) => {
  const preview = args
    .map((a) => (a && typeof a === "object" && "nativeEvent" in (a as object) ? "event" : JSON.stringify(a)))
    .filter(Boolean)
    .join(", ")
    .slice(0, 120);
  toast({ title: `${name}()`, description: preview || "called" });
};

export function LivePreview({
  item,
  exportName,
  values = {},
  className,
}: {
  item: CatalogItem;
  exportName?: string;
  values?: PropValues;
  className?: string;
}) {
  const spec = item.components.find((c) => c.export === exportName) ?? item.components[0];
  const { Comp, error } = useLoadedComponent(item, spec?.export);
  const example = spec ? exampleFor(item.id, spec.export) : undefined;
  const props = React.useMemo(() => ({ ...example?.props?.(), ...materializeProps(spec, values, logEvent) }), [example, spec, values]);
  if (error) return <p className="p-4 font-mono text-xs text-ink-red">{error}</p>;
  if (!Comp)
    return (
      <div className={cn("grid min-h-40 place-items-center", className)}>
        <Spinner />
      </div>
    );
  return (
    <ErrorBoundary label={item.title} resetKey={JSON.stringify(values)}>
      {/* Remount on every edit: many components copy props into state once, on mount. */}
      {example?.state ? (
        <Stateful key={JSON.stringify(values)} Comp={Comp} example={example} props={props} />
      ) : (
        <Comp key={JSON.stringify(values)} {...props} />
      )}
    </ErrorBoundary>
  );
}

/* ---------------- iframe previews (true viewport widths) ---------------- */

const encode = (v: PropValues) => btoa(unescape(encodeURIComponent(JSON.stringify(v))));
const decode = (s: string): PropValues => {
  try {
    return JSON.parse(decodeURIComponent(escape(atob(s))));
  } catch {
    return {};
  }
};

export const frameHref = (id: string, exportName?: string, values?: PropValues) =>
  `#/frame/${id}?${new URLSearchParams({ ...(exportName ? { export: exportName } : {}), ...(values && Object.keys(values).length ? { p: encode(values) } : {}) })}`;

/** Renders the component at a real viewport width, sized to its content. */
export function PreviewFrame({ id, exportName, values, width }: { id: string; exportName?: string; values?: PropValues; width: number }) {
  const ref = React.useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = React.useState(480);
  React.useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.source === ref.current?.contentWindow && e.data?.kitFrameHeight) setHeight(Math.min(Math.max(e.data.kitFrameHeight, 120), 2400));
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);
  return (
    <iframe
      ref={ref}
      title={`${id} at ${width}px`}
      src={`${location.pathname}${frameHref(id, exportName, values)}`}
      className="mx-auto block border-0 bg-canvas"
      style={{ width, height, maxWidth: "100%" }}
    />
  );
}

/** The page an iframe loads: one component, nothing else. */
export function FramePage({ id, query }: { id: string; query: URLSearchParams }) {
  const item = byId(id);
  const values = React.useMemo(() => (query.get("p") ? decode(query.get("p")!) : {}), [query]);
  React.useEffect(() => {
    const post = () => parent.postMessage({ kitFrameHeight: document.documentElement.scrollHeight }, "*");
    const ro = new ResizeObserver(post);
    ro.observe(document.body);
    post();
    return () => ro.disconnect();
  }, []);
  if (!item) return <p className="p-6 text-sm text-fg-muted">Unknown component: {id}</p>;
  return (
    <div className="min-h-full bg-canvas">
      <LivePreview item={item} exportName={query.get("export") ?? undefined} values={values} />
    </div>
  );
}
