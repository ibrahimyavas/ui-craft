import * as React from "react";
import { Copy, DeviceMobile, DeviceTablet, Desktop, SlidersHorizontal } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { toast } from "@/components/ui/toast";
import { type CatalogItem } from "./catalog";
import { LivePreview, PreviewFrame } from "./preview";
import { href } from "./router";

type Width = "full" | "tablet" | "phone";

/** Mounts children only once scrolled near, so hundreds of previews stay cheap. */
function WhenVisible({ children, minHeight = 240 }: { children: React.ReactNode; minHeight?: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={shown ? undefined : { minHeight }}>
      {shown ? children : null}
    </div>
  );
}

export function GalleryItem({ item }: { item: CatalogItem }) {
  const [width, setWidth] = React.useState<Width>("full");
  const command = `npm run add -- ${item.id} --to ../app/src`;
  const anchor = `x-${item.id.replace(/\//g, "-")}`;

  return (
    <article id={anchor} className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h4 className="text-[15px] font-semibold text-fg">{item.title}</h4>
          <code className="truncate font-mono text-[11px] text-fg-subtle">components/{item.id}.tsx</code>
        </div>
        <div className="flex items-center gap-1">
          <SegmentedControl
            aria-label="Preview width"
            size="sm"
            value={width}
            onValueChange={setWidth}
            options={[
              { value: "full", label: "", icon: <Desktop weight="bold" />, "aria-label": "Inline, full width" },
              { value: "tablet", label: "", icon: <DeviceTablet weight="bold" />, "aria-label": "Tablet, 768 pixels" },
              { value: "phone", label: "", icon: <DeviceMobile weight="bold" />, "aria-label": "Phone, 390 pixels" },
            ]}
          />
          <Tooltip content="Open in the inspector">
            <Button variant="ghost" size="icon-sm" asChild>
              <a href={href("inspector", item.id)} aria-label={`Inspect ${item.title}`}>
                <SlidersHorizontal weight="bold" />
              </a>
            </Button>
          </Tooltip>
          <Tooltip content="Copy add command">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Copy add command"
              onClick={() => navigator.clipboard.writeText(command).then(() => toast.success("Command copied", { description: command }), () => toast.error("Clipboard is blocked"))}
            >
              <Copy weight="bold" />
            </Button>
          </Tooltip>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface-muted dot-grid">
        <WhenVisible>
          {width === "full" ? (
            // translateZ makes position:fixed children (toolbars, modals) stay inside the frame
            <div className="relative max-h-[880px] overflow-auto bg-canvas [transform:translateZ(0)]">
              <LivePreview item={item} />
            </div>
          ) : (
            <div className="py-4">
              <PreviewFrame id={item.id} width={width === "tablet" ? 768 : 390} />
            </div>
          )}
        </WhenVisible>
      </div>
    </article>
  );
}

export function GalleryGroup({ id, title, items, description }: { id: string; title: string; items: CatalogItem[]; description?: string }) {
  return (
    <section id={id} className="flex flex-col gap-10 pt-16">
      <header data-reveal className="flex flex-col gap-2">
        <span className="font-mono text-xs text-fg-subtle">{items.length} components</span>
        <h3 className="font-serif text-3xl tracking-[-0.02em] text-fg sm:text-4xl">{title}</h3>
        {description && <p className="max-w-2xl text-fg-muted">{description}</p>}
      </header>
      {items.map((item) => (
        <GalleryItem key={item.id} item={item} />
      ))}
    </section>
  );
}
