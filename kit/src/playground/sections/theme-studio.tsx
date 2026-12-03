import * as React from "react";
import { ArrowCounterClockwise, Check, Copy, Desktop, DownloadSimple, Moon, Sun } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { ACCENTS, CANVASES, FONT_PAIRINGS, buildThemeCss, themeFontsUrl } from "@/lib/theme";
import { fontStack, loadFont } from "@/lib/fonts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Field, Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert } from "@/components/ui/alert";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardBody, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { StatCard } from "@/components/ui/stat-card";
import { Progress } from "@/components/ui/progress";
import { FontPicker } from "@/components/ui/font-picker";
import { Sparkline } from "@/components/dashboard/sparkline";
import { toast } from "@/components/ui/toast";
import { useKitTheme } from "../theme-context";

const ok = (l: number, c: number, h: number) => `oklch(${l} ${c} ${h})`;

function Control({ label, children, hint }: { label: string; children: React.ReactNode; hint?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">{label}</span>
      {children}
      {hint && <span className="text-[13px] text-fg-muted">{hint}</span>}
    </div>
  );
}

function Swatch({ color, label, selected, onClick, ring }: { color: string; label: string; selected: boolean; onClick: () => void; ring?: boolean }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={label}
      title={label}
      onClick={onClick}
      className={cn(
        "grid size-8 place-items-center rounded-full ring-offset-2 ring-offset-surface transition-shadow",
        selected ? "ring-2 ring-fg" : ring ? "ring-1 ring-line-strong hover:ring-fg-subtle" : "ring-1 ring-black/10 hover:ring-line-strong",
      )}
      style={{ background: color }}
    >
      {selected && <Check weight="bold" className={cn("size-3.5", ring ? "text-fg" : "text-white mix-blend-difference")} />}
    </button>
  );
}

function Controls() {
  const { settings: s, update, patch, reset } = useKitTheme();
  const [tab, setTab] = React.useState("color");

  // The pairing cards preview each pair in its own fonts, so fetch them once the tab opens.
  React.useEffect(() => {
    if (tab === "type") FONT_PAIRINGS.forEach((p) => [p.display, p.body].forEach(loadFont));
  }, [tab]);

  return (
    <div className="flex flex-col rounded-xl border border-line bg-surface">
      <div className="p-5 pb-0">
        <SegmentedControl
          aria-label="Color mode"
          fullWidth
          value={s.mode}
          onValueChange={(v) => update("mode", v)}
          options={[
            { value: "light", label: "Light", icon: <Sun weight="bold" /> },
            { value: "dark", label: "Dark", icon: <Moon weight="bold" /> },
            { value: "system", label: "System", icon: <Desktop weight="bold" /> },
          ]}
        />
      </div>
      <Tabs value={tab} onValueChange={setTab} className="px-5">
        <TabsList>
          <TabsTrigger value="color">Color</TabsTrigger>
          <TabsTrigger value="type">Type</TabsTrigger>
          <TabsTrigger value="shape">Shape</TabsTrigger>
          <TabsTrigger value="export">Export</TabsTrigger>
        </TabsList>

        <TabsContent value="color" className="flex flex-col gap-7 pb-6">
          <Control label="Accent" hint={s.accent === "custom" ? "Hover, text and dark-mode shades are worked out from your color." : ACCENTS.find((a) => a.id === s.accent)?.label}>
            <div role="radiogroup" aria-label="Accent" className="flex flex-wrap gap-2">
              {ACCENTS.map((a) => (
                <Swatch key={a.id} color={a.hex} label={a.label} selected={s.accent === a.id} onClick={() => update("accent", a.id)} />
              ))}
              <label
                className={cn(
                  "relative grid size-8 cursor-pointer place-items-center overflow-hidden rounded-full ring-offset-2 ring-offset-surface",
                  s.accent === "custom" ? "ring-2 ring-fg" : "ring-1 ring-line-strong",
                )}
                style={{ background: "conic-gradient(#ef4444,#eab308,#22c55e,#06b6d4,#6366f1,#d946ef,#ef4444)" }}
                title="Custom color"
              >
                <input
                  type="color"
                  value={s.accentHex}
                  aria-label="Custom accent color"
                  onChange={(e) => patch({ accent: "custom", accentHex: e.target.value })}
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
              </label>
            </div>
            {s.accent === "custom" && (
              <Input
                value={s.accentHex}
                onChange={(e) => /^#[0-9a-fA-F]{6}$/.test(e.target.value) && update("accentHex", e.target.value)}
                className="font-mono text-xs"
                aria-label="Accent hex"
                leftIcon={<span className="size-3 rounded-full" style={{ background: s.accentHex }} />}
              />
            )}
          </Control>

          <Control label="Canvas" hint="Background, surfaces and borders, tinted in both light and dark.">
            <div role="radiogroup" aria-label="Canvas tone" className="grid grid-cols-5 gap-2">
              {CANVASES.map((c) => {
                const on = s.canvas === c.id;
                const color = c.hue === null ? "#f7f6f3" : ok(0.955, c.chroma * 2.5, c.hue);
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => update("canvas", c.id)}
                    className={cn("flex flex-col items-center gap-1.5 rounded-lg border p-2 text-[11px] transition-colors", on ? "border-fg text-fg" : "border-line text-fg-muted hover:border-line-strong")}
                  >
                    <span className="h-5 w-full rounded-[4px] ring-1 ring-inset ring-black/10" style={{ background: color }} />
                    {c.label}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-col gap-3 rounded-lg border border-line p-3">
              <div className="flex items-center justify-between">
                <Label className="text-xs">Custom tint</Label>
                <Switch size="sm" checked={s.canvas === "custom"} onCheckedChange={(v) => update("canvas", v ? "custom" : "warm")} aria-label="Use custom tint" />
              </div>
              <div className={cn("flex flex-col gap-3", s.canvas !== "custom" && "pointer-events-none opacity-40")}>
                <div className="flex items-center gap-3">
                  <span className="w-12 text-xs text-fg-muted">Hue</span>
                  <Slider value={[s.canvasHue]} onValueChange={([v]) => update("canvasHue", v)} min={0} max={360} step={1} thumbLabels={["Tint hue"]} />
                  <span className="h-4 w-6 shrink-0 rounded-[3px]" style={{ background: ok(0.75, 0.12, s.canvasHue) }} />
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-12 text-xs text-fg-muted">Strength</span>
                  <Slider value={[s.canvasChroma * 1000]} onValueChange={([v]) => update("canvasChroma", v / 1000)} min={0} max={50} step={1} thumbLabels={["Tint strength"]} />
                  <span className="w-6 shrink-0 text-right font-mono text-[11px] text-fg-muted">{Math.round(s.canvasChroma * 1000)}</span>
                </div>
              </div>
            </div>
          </Control>
        </TabsContent>

        <TabsContent value="type" className="flex flex-col gap-7 pb-6">
          <Control label="Pairings">
            <div role="radiogroup" aria-label="Type pairing" className="grid grid-cols-3 gap-2">
              {FONT_PAIRINGS.map((p) => {
                const on = s.fontDisplay === p.display && s.fontBody === p.body && s.fontMono === p.mono;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => patch({ fontDisplay: p.display, fontBody: p.body, fontMono: p.mono })}
                    className={cn("flex flex-col items-start gap-1 rounded-lg border p-2.5 text-left transition-colors", on ? "border-fg" : "border-line hover:border-line-strong")}
                  >
                    <span className="text-2xl leading-none text-fg" style={{ fontFamily: fontStack(p.display) }}>
                      Aa
                    </span>
                    <span className="text-[11px] text-fg-muted" style={{ fontFamily: fontStack(p.body) }}>
                      {p.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </Control>
          <Field label="Display (headlines)" htmlFor="font-display">
            <FontPicker id="font-display" value={s.fontDisplay} onChange={(v) => update("fontDisplay", v)} categories={["serif", "display", "sans", "script", "pixel", "mono"]} />
          </Field>
          <Field label="Body and UI" htmlFor="font-body">
            <FontPicker id="font-body" value={s.fontBody} onChange={(v) => update("fontBody", v)} categories={["sans", "serif", "display", "mono"]} />
          </Field>
          <Field label="Mono (data, code)" htmlFor="font-mono">
            <FontPicker id="font-mono" value={s.fontMono} onChange={(v) => update("fontMono", v)} categories={["mono", "pixel"]} />
          </Field>
        </TabsContent>

        <TabsContent value="shape" className="flex flex-col gap-7 pb-6">
          <Control label="Corner radius" hint={`${s.radius.toFixed(2)}× the default radius`}>
            <SegmentedControl
              aria-label="Corner preset"
              fullWidth
              size="sm"
              value={s.radius === 0 ? "square" : s.radius === 0.4 ? "sharp" : s.radius === 1 ? "default" : s.radius === 1.8 ? "round" : "custom"}
              onValueChange={(v) => v !== "custom" && update("radius", { square: 0, sharp: 0.4, default: 1, round: 1.8 }[v] ?? 1)}
              options={[
                { value: "square", label: "Square" },
                { value: "sharp", label: "Sharp" },
                { value: "default", label: "Default" },
                { value: "round", label: "Round" },
              ]}
            />
            <Slider value={[s.radius]} onValueChange={([v]) => update("radius", v)} min={0} max={2.5} step={0.05} thumbLabels={["Radius scale"]} />
            <div className="flex gap-2">
              {["rounded-md", "rounded-lg", "rounded-xl"].map((r) => (
                <span key={r} className={cn("h-10 flex-1 border border-line-strong bg-canvas-subtle", r)} />
              ))}
            </div>
          </Control>
        </TabsContent>

        <TabsContent value="export" className="pb-6">
          <Export />
        </TabsContent>
      </Tabs>
      <div className="border-t border-line p-4">
        <Button variant="ghost" size="sm" onClick={reset}>
          <ArrowCounterClockwise weight="bold" /> Reset to defaults
        </Button>
      </div>
    </div>
  );
}

function Export() {
  const { settings } = useKitTheme();
  const css = buildThemeCss(settings);
  const fonts = themeFontsUrl(settings);
  const file = `/* Kit theme. Import after tokens.css. */\n${fonts ? `@import url("${fonts}");\n\n` : ""}${css}`;

  const copy = () => navigator.clipboard.writeText(file).then(() => toast.success("Theme CSS copied"), () => toast.error("Clipboard is blocked"));
  const download = () => {
    const url = URL.createObjectURL(new Blob([file], { type: "text/css" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "kit-theme.css" });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div id="snippet" className="flex flex-col gap-3">
      <p className="text-[13px] text-fg-muted">
        A complete theme file. Put it after <code className="font-mono text-xs text-fg">tokens.css</code> in a project and every component picks it up.
      </p>
      <pre className="max-h-72 overflow-auto rounded-lg border border-line bg-canvas-subtle p-3 font-mono text-[11px] leading-relaxed text-fg-body [scrollbar-width:thin]">{file}</pre>
      <div className="flex gap-2">
        <Button size="sm" onClick={copy}>
          <Copy weight="bold" /> Copy CSS
        </Button>
        <Button size="sm" variant="secondary" onClick={download}>
          <DownloadSimple weight="bold" /> Download kit-theme.css
        </Button>
      </div>
    </div>
  );
}

function Preview() {
  const [notify, setNotify] = React.useState(true);
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl border border-line bg-canvas-subtle p-6 sm:p-8">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">Preview</span>
        <h2 className="mt-3 font-serif text-5xl leading-[1] tracking-[-0.03em] text-fg">
          Make it <em className="text-fg-muted">yours.</em>
        </h2>
        <p className="mt-4 max-w-md text-fg-muted">Every component reads the same variables, so one theme file changes all of them at once.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button>Send invoice</Button>
          <Button variant="secondary">Save draft</Button>
          <Button variant="soft">Preview</Button>
          <Button variant="ghost">Cancel</Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Choose what reaches your inbox.</CardDescription>
          </CardHeader>
          <CardBody className="flex flex-col gap-4">
            <Field label="Digest email" htmlFor="ts-email">
              <Input id="ts-email" defaultValue="defne@halic.design" />
            </Field>
            <div className="flex items-center justify-between">
              <Label htmlFor="ts-notify" className="font-normal text-fg-body">
                Payment received
              </Label>
              <Switch id="ts-notify" checked={notify} onCheckedChange={setNotify} />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="ts-weekly" defaultChecked />
              <Label htmlFor="ts-weekly" className="font-normal text-fg-body">
                Weekly summary
              </Label>
            </div>
          </CardBody>
          <CardFooter className="justify-end">
            <Button size="sm">Save</Button>
          </CardFooter>
        </Card>

        <div className="flex flex-col gap-4">
          <StatCard label="Paid · October" value="€14,675" delta={12.4} deltaLabel="vs Sep" footer={<Sparkline values={[8, 9, 8.5, 10, 11, 10.4, 12, 13, 14.6]} />} />
          <div className="flex flex-wrap gap-2 rounded-xl border border-line bg-surface p-5">
            <Badge tone="success" dot>
              Paid
            </Badge>
            <Badge tone="info">Sent</Badge>
            <Badge tone="accent">Accent</Badge>
            <Badge tone="danger" dot>
              Overdue
            </Badge>
            <Badge tone="solid">New</Badge>
            <Progress className="mt-3" label="Storage" value={18} max={25} showValue />
          </div>
        </div>
      </div>

      <Tabs defaultValue="all" variant="pills">
        <TabsList>
          <TabsTrigger value="all">All projects</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <Alert tone="info" title="Themes apply everywhere">
            Switch pages with the navbar: the theme stays, so you can check every component in it.
          </Alert>
        </TabsContent>
        <TabsContent value="active" className="text-sm text-fg-muted">
          Four projects in progress.
        </TabsContent>
        <TabsContent value="archived" className="text-sm text-fg-muted">
          Nothing archived yet.
        </TabsContent>
      </Tabs>
      <code className="block rounded-lg border border-line bg-surface p-4 font-mono text-[13px] text-fg-body">const total = invoices.reduce((s, i) =&gt; s + i.amount, 0);</code>
    </div>
  );
}

export function ThemeStudio() {
  return (
    <section id="studio" className="grid gap-6 pt-14 lg:grid-cols-[24rem_1fr]">
      <div className="lg:sticky lg:top-20 lg:self-start">
        <Controls />
      </div>
      <Preview />
    </section>
  );
}
