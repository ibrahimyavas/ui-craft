import * as React from "react";
import { ArrowCounterClockwise, ArrowSquareOut, Copy, Desktop, DeviceMobile, DeviceTablet, Lightning } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { SearchInput } from "@/components/ui/search-input";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { CATALOG, byId, type CatalogItem, type ComponentSpec, type PropSpec } from "./catalog";
import { LivePreview, PreviewFrame, frameHref, type PropValues } from "./preview";
import { href } from "./router";

const DEFAULT = "__default__";
const unquote = (s?: string) => s?.replace(/^['"`](.*)['"`]$/s, "$1");

/* ---------------- left: component list ---------------- */

function ItemList({ selected, onSelect }: { selected?: string; onSelect: (id: string) => void }) {
  const [q, setQ] = React.useState("");
  const list = CATALOG.filter((i) => !q || i.id.toLowerCase().includes(q.toLowerCase()) || i.title.toLowerCase().includes(q.toLowerCase()));
  const groups = new Map<string, CatalogItem[]>();
  for (const i of list) {
    const key = [i.collection, i.group].filter(Boolean).join(" / ");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(i);
  }
  const activeRef = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    // braces matter: scrollIntoView returns a Promise in newer browsers, and effects must not return one
    activeRef.current?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="border-b border-line p-3">
        <SearchInput value={q} onValueChange={setQ} placeholder={`Search ${CATALOG.length} components`} aria-label="Search components" inputSize="sm" />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-2 [scrollbar-width:thin]">
        {[...groups].map(([g, items]) => (
          <div key={g} className="mb-3">
            <div className="px-2 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.06em] text-fg-subtle">{g}</div>
            {items.map((i) => (
              <button
                key={i.id}
                ref={i.id === selected ? activeRef : undefined}
                type="button"
                onClick={() => onSelect(i.id)}
                className={cn(
                  "flex w-full items-center rounded-md px-2 py-1.5 text-left text-[13px] transition-colors",
                  i.id === selected ? "bg-surface text-fg ring-1 ring-line" : "text-fg-muted hover:bg-surface-hover hover:text-fg",
                )}
              >
                <span className="truncate">{i.title}</span>
              </button>
            ))}
          </div>
        ))}
        {!list.length && <p className="p-4 text-center text-sm text-fg-muted">Nothing matches "{q}".</p>}
      </div>
    </div>
  );
}

/* ---------------- right: generated controls ---------------- */

function Control({ prop, value, onChange }: { prop: PropSpec; value: unknown; onChange: (v: unknown) => void }) {
  const id = `prop-${prop.name}`;
  const label = (
    <div className="flex items-baseline justify-between gap-2">
      <Label htmlFor={id} className="font-mono text-xs">
        {prop.name}
        {prop.required && <span className="text-ink-red">*</span>}
      </Label>
      {value !== undefined && (
        <button type="button" className="text-[11px] text-fg-subtle hover:text-fg" onClick={() => onChange(undefined)}>
          reset
        </button>
      )}
    </div>
  );
  const doc = prop.doc && <p className="text-[11px] leading-snug text-fg-subtle">{prop.doc}</p>;

  switch (prop.kind) {
    case "boolean": {
      const def = prop.default === "true";
      return (
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor={id} className="font-mono text-xs">
              {prop.name}
            </Label>
            <Switch id={id} size="sm" checked={value === undefined ? def : Boolean(value)} onCheckedChange={(v) => onChange(v)} />
          </div>
          {doc}
        </div>
      );
    }
    case "enum":
      return (
        <div className="flex flex-col gap-1.5">
          {label}
          <Select value={value === undefined ? DEFAULT : String(value)} onValueChange={(v) => onChange(v === DEFAULT ? undefined : v)}>
            <SelectTrigger id={id} className="h-8 text-[13px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={DEFAULT}>default{prop.default ? ` (${unquote(prop.default)})` : ""}</SelectItem>
              {prop.options!.map((o) => (
                <SelectItem key={o} value={o}>
                  {o}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {doc}
        </div>
      );
    case "number":
      return (
        <div className="flex flex-col gap-1.5">
          {label}
          <Input id={id} type="number" inputSize="sm" value={value === undefined ? "" : String(value)} placeholder={prop.default ?? ""} onChange={(e) => onChange(e.target.value === "" ? undefined : Number(e.target.value))} />
          {doc}
        </div>
      );
    case "json":
      return (
        <div className="flex flex-col gap-1.5">
          {label}
          <Textarea
            id={id}
            rows={3}
            className="font-mono text-[11px]"
            value={value === undefined ? "" : String(value)}
            placeholder={prop.default ? `default: ${prop.default.slice(0, 120)}` : prop.type ?? "JSON"}
            onChange={(e) => onChange(e.target.value === "" ? undefined : e.target.value)}
          />
          <p className="text-[11px] text-fg-subtle">JSON · {prop.type}</p>
        </div>
      );
    case "function":
      return (
        <div className="flex items-center justify-between gap-2 py-0.5">
          <span className="font-mono text-xs text-fg-body">{prop.name}</span>
          <span className="flex items-center gap-1 text-[11px] text-fg-subtle">
            <Lightning weight="fill" className="size-3" />
            {prop.default ? "has default" : "logs a toast"}
          </span>
        </div>
      );
    default:
      return (
        <div className="flex flex-col gap-1.5">
          {label}
          <Input id={id} inputSize="sm" value={value === undefined ? "" : String(value)} placeholder={unquote(prop.default) ?? ""} onChange={(e) => onChange(e.target.value === "" ? undefined : e.target.value)} />
          {doc}
        </div>
      );
  }
}

/* ---------------- code ---------------- */

function jsxFor(item: CatalogItem, spec: ComponentSpec, values: PropValues) {
  const attrs = spec.props
    .filter((p) => values[p.name] !== undefined && p.kind !== "function")
    .map((p) => {
      const v = values[p.name];
      if (p.kind === "boolean") return v ? p.name : `${p.name}={false}`;
      if (p.kind === "number" || (p.kind === "enum" && p.numeric)) return `${p.name}={${v}}`;
      if (p.kind === "json") return `${p.name}={${String(v)}}`;
      return /["\n]/.test(String(v)) ? `${p.name}={${JSON.stringify(v)}}` : `${p.name}="${v}"`;
    });
  const open = attrs.length > 2 ? `<${spec.export}\n  ${attrs.join("\n  ")}\n/>` : `<${spec.export}${attrs.length ? " " + attrs.join(" ") : ""} />`;
  return `import { ${spec.export} } from "@/components/${item.id}";\n\n${open}`;
}

/* ---------------- page ---------------- */

export function Inspector({ selectedId }: { selectedId?: string }) {
  const item = (selectedId && byId(selectedId)) || byId("ui/button") || CATALOG[0];
  const [exportName, setExportName] = React.useState(item.components[0].export);
  const [values, setValues] = React.useState<PropValues>({});
  const [width, setWidth] = React.useState<"full" | "tablet" | "phone">("full");

  React.useEffect(() => {
    setExportName(item.components[0].export);
    setValues({});
  }, [item]);

  const spec = item.components.find((c) => c.export === exportName) ?? item.components[0];
  const code = jsxFor(item, spec, values);
  const select = (id: string) => (window.location.hash = href("inspector", id));
  const props = [...spec.props].sort((a, b) => Number(a.kind === "function") - Number(b.kind === "function"));
  const add = `npm run add -- ${item.id} --to ../app/src`;
  const copy = (text: string, what: string) => navigator.clipboard.writeText(text).then(() => toast.success(`${what} copied`), () => toast.error("Clipboard is blocked"));

  return (
    <div className="grid h-[calc(100dvh-3.5rem)] grid-cols-1 lg:grid-cols-[15rem_minmax(0,1fr)_19rem]">
      <aside className="hidden min-h-0 border-r border-line lg:block">
        <ItemList selected={item.id} onSelect={select} />
      </aside>

      <section className="flex min-h-0 min-w-0 flex-col">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-3">
          <div className="mr-auto min-w-0">
            <h1 className="truncate text-[15px] font-semibold text-fg">{item.title}</h1>
            <code className="font-mono text-[11px] text-fg-subtle">components/{item.id}.tsx</code>
          </div>
          {item.components.length > 1 && (
            <Select value={exportName} onValueChange={(v) => (setExportName(v), setValues({}))}>
              <SelectTrigger className="h-8 w-auto min-w-40 text-[13px]" aria-label="Export">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {item.components.map((c) => (
                  <SelectItem key={c.export} value={c.export}>
                    {c.export}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <SegmentedControl
            aria-label="Preview width"
            size="sm"
            value={width}
            onValueChange={setWidth}
            options={[
              { value: "full", label: "", icon: <Desktop weight="bold" />, "aria-label": "Full width" },
              { value: "tablet", label: "", icon: <DeviceTablet weight="bold" />, "aria-label": "Tablet" },
              { value: "phone", label: "", icon: <DeviceMobile weight="bold" />, "aria-label": "Phone" },
            ]}
          />
          <Button variant="ghost" size="icon-sm" asChild>
            <a href={frameHref(item.id, exportName, values)} target="_blank" rel="noreferrer" aria-label="Open alone in a new tab">
              <ArrowSquareOut weight="bold" />
            </a>
          </Button>
        </div>

        <div className="dot-grid min-h-0 flex-1 overflow-auto bg-surface-muted">
          {width === "full" ? (
            <div className="relative min-h-full bg-canvas [transform:translateZ(0)]">
              <LivePreview key={item.id + exportName} item={item} exportName={exportName} values={values} />
            </div>
          ) : (
            <div className="py-6">
              <PreviewFrame key={item.id + exportName + JSON.stringify(values)} id={item.id} exportName={exportName} values={values} width={width === "tablet" ? 768 : 390} />
            </div>
          )}
        </div>

        <Tabs defaultValue="code" className="max-h-[40%] min-h-0 shrink-0 overflow-auto border-t border-line px-5">
          <TabsList>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="props">Props ({spec.props.length})</TabsTrigger>
            <TabsTrigger value="install">Install</TabsTrigger>
          </TabsList>
          <TabsContent value="code" className="pb-4 pt-3">
            <div className="relative">
              <pre className="overflow-x-auto rounded-lg border border-line bg-canvas-subtle p-3 font-mono text-xs leading-relaxed text-fg">{code}</pre>
              <Button variant="ghost" size="icon-sm" className="absolute right-1.5 top-1.5" aria-label="Copy code" onClick={() => copy(code, "Code")}>
                <Copy weight="bold" />
              </Button>
            </div>
          </TabsContent>
          <TabsContent value="props" className="pb-4 pt-1">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Prop</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Default</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {spec.props.map((p) => (
                  <TableRow key={p.name}>
                    <TableCell className="h-auto py-2 font-mono text-xs text-fg">
                      {p.name}
                      {p.doc && <span className="mt-0.5 block font-sans text-[11px] text-fg-muted">{p.doc}</span>}
                    </TableCell>
                    <TableCell className="h-auto py-2 font-mono text-[11px] text-fg-muted">{p.options ? p.options.map((o) => `"${o}"`).join(" | ") : p.type ?? p.kind}</TableCell>
                    <TableCell className="h-auto max-w-56 truncate py-2 font-mono text-[11px] text-fg-muted">{p.default ?? "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="install" className="flex flex-col gap-2 pb-4 pt-3">
            <div className="flex items-center gap-2 rounded-lg border border-line bg-canvas-subtle py-1 pl-3 pr-1">
              <code className="flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-fg">{add}</code>
              <Button variant="ghost" size="icon-sm" aria-label="Copy add command" onClick={() => copy(add, "Command")}>
                <Copy weight="bold" />
              </Button>
            </div>
            <p className="text-[13px] text-fg-muted">Copies this file and everything it imports, then prints the npm install line.</p>
          </TabsContent>
        </Tabs>
      </section>

      <aside className="hidden min-h-0 flex-col border-l border-line xl:flex">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="text-[13px] font-medium text-fg">Props</span>
          <div className="flex items-center gap-2">
            {Object.keys(values).length > 0 && <Badge tone="accent">{Object.keys(values).length} changed</Badge>}
            <Button variant="ghost" size="icon-sm" aria-label="Reset all props" onClick={() => setValues({})}>
              <ArrowCounterClockwise weight="bold" />
            </Button>
          </div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 [scrollbar-width:thin]">
          {props.length === 0 && <p className="text-sm text-fg-muted">This component takes no props.</p>}
          {props.map((p) => (
            <Control
              key={p.name}
              prop={p}
              value={values[p.name]}
              onChange={(v) =>
                setValues((s) => {
                  const n = { ...s };
                  if (v === undefined) delete n[p.name];
                  else n[p.name] = v;
                  return n;
                })
              }
            />
          ))}
        </div>
      </aside>
    </div>
  );
}
