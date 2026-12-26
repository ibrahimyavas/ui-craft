import * as React from "react";
import { Copy } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { toast } from "@/components/ui/toast";

/** A group of demos, e.g. "Core primitives". */
export function DemoGroup({
  id,
  index,
  title,
  description,
  children,
}: {
  id: string;
  index: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="flex flex-col gap-14 pt-20 sm:pt-28">
      <header data-reveal className="flex max-w-2xl flex-col gap-3">
        <span className="font-mono text-xs text-fg-subtle">{index}</span>
        <h2 className="font-serif text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl">{title}</h2>
        <p className="text-fg-muted">{description}</p>
      </header>
      {children}
    </section>
  );
}

/** One component showcase: heading, add command, preview frame. */
export function Demo({
  id,
  title,
  description,
  files,
  children,
  className,
  plain,
}: {
  id: string;
  title: string;
  description?: string;
  /** Registry names passed to the add script. */
  files: string[];
  children: React.ReactNode;
  className?: string;
  /** Render children without the framed preview. */
  plain?: boolean;
}) {
  const command = `npm run add -- ${files.join(" ")} --to ../app/src`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      toast.success("Command copied", { description: command });
    } catch {
      toast.error("Clipboard is blocked in this browser");
    }
  }

  return (
    <article id={id} data-reveal className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold tracking-[-0.01em]">{title}</h3>
          {description && <p className="max-w-xl text-sm text-fg-muted">{description}</p>}
        </div>
        <div className="flex items-center gap-1">
          <code className="hidden rounded-md border border-line bg-canvas-subtle px-2 py-1 text-[11px] text-fg-muted sm:block">
            {files.map((f) => (f === "tokens" ? "tokens.css" : `${f}.tsx`)).join("  ")}
          </code>
          <Tooltip content="Copy add command">
            <Button variant="ghost" size="icon-sm" onClick={copy} aria-label="Copy add command">
              <Copy weight="bold" />
            </Button>
          </Tooltip>
        </div>
      </div>
      {plain ? (
        children
      ) : (
        <div
          className={cn(
            "dot-grid relative flex min-h-40 flex-wrap items-center gap-4 rounded-xl border border-line bg-surface-muted p-6 sm:p-10",
            className,
          )}
        >
          {children}
        </div>
      )}
    </article>
  );
}

export function Row({ label, children, className }: { label?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex w-full flex-col gap-3", className)}>
      {label && <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-fg-subtle">{label}</span>}
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}
