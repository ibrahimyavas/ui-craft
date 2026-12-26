import { DemoGroup, Demo } from "../demo";

const neutrals = [
  { name: "canvas", cls: "bg-canvas" },
  { name: "canvas-subtle", cls: "bg-canvas-subtle" },
  { name: "surface", cls: "bg-surface" },
  { name: "line", cls: "bg-line" },
  { name: "line-strong", cls: "bg-line-strong" },
  { name: "fg-subtle", cls: "bg-fg-subtle" },
  { name: "fg-muted", cls: "bg-fg-muted" },
  { name: "fg", cls: "bg-fg" },
];

const pastels = [
  { name: "red", tint: "bg-tint-red", ink: "text-ink-red" },
  { name: "blue", tint: "bg-tint-blue", ink: "text-ink-blue" },
  { name: "green", tint: "bg-tint-green", ink: "text-ink-green" },
  { name: "yellow", tint: "bg-tint-yellow", ink: "text-ink-yellow" },
];

export function Foundations() {
  return (
    <DemoGroup
      id="foundations"
      index="00"
      title="Foundations"
      description="Warm monochrome with four washed-out accents. Every color is a CSS variable, so the dark theme is just a different set of values."
    >
      <Demo id="color" title="Color" files={["tokens"]} plain>
        <div className="grid gap-4 md:grid-cols-5">
          <div className="grid grid-cols-4 overflow-hidden rounded-xl border border-line md:col-span-3">
            {neutrals.map((c) => (
              <div key={c.name} className="flex flex-col">
                <div className={`h-24 ${c.cls} border-b border-line`} />
                <div className="bg-surface px-3 py-2.5 font-mono text-[11px] text-fg-muted">{c.name}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 md:col-span-2">
            {pastels.map((p) => (
              <div key={p.name} className={`flex flex-col justify-between rounded-xl p-4 ${p.tint}`}>
                <span className={`font-serif text-3xl ${p.ink}`}>Aa</span>
                <span className={`font-mono text-[11px] ${p.ink}`}>tint / ink-{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </Demo>

      <Demo id="type" title="Typography" files={["tokens"]} plain>
        <div className="flex flex-col divide-y divide-line rounded-xl border border-line bg-surface">
          <div className="grid gap-2 p-6 sm:grid-cols-[10rem_1fr] sm:p-8">
            <span className="font-mono text-[11px] text-fg-subtle">serif / display</span>
            <p className="font-serif text-5xl leading-[1.05] tracking-[-0.03em] text-fg sm:text-6xl">
              Fewer things, done well.
            </p>
          </div>
          <div className="grid gap-2 p-6 sm:grid-cols-[10rem_1fr] sm:p-8">
            <span className="font-mono text-[11px] text-fg-subtle">sans / body</span>
            <p className="max-w-xl">
              Geist carries the interface. Body text sits at 1.6 line-height in charcoal, never pure black,
              and secondary copy drops to a warm gray.
            </p>
          </div>
          <div className="grid gap-2 p-6 sm:grid-cols-[10rem_1fr] sm:p-8">
            <span className="font-mono text-[11px] text-fg-subtle">mono / meta</span>
            <p className="font-mono text-sm text-fg-muted">INV-2041 · 2026-10-06 · 14:32 UTC+3</p>
          </div>
        </div>
      </Demo>
    </DemoGroup>
  );
}
