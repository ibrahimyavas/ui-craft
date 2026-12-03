import * as React from "react";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BlockShell } from "./block-shell";

export interface CtaBannerProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** With onSubmit, shows an email field. Without it, shows `action` as a button. */
  onSubmit?: (email: string) => void | Promise<void>;
  action?: { label: string; href?: string; onClick?: () => void };
  buttonLabel?: string;
  fineprint?: React.ReactNode;
}

/** Closing call to action in a framed panel, with an optional email capture. */
export function CtaBanner({
  title = (
    <>
      Send your next invoice <em className="text-fg-muted">in a minute.</em>
    </>
  ),
  description = "Free for your first three clients. No card, no sales call.",
  onSubmit,
  action = { label: "Create an account", href: "#" },
  buttonLabel = "Get started",
  fineprint = "We send one email when your account is ready. Nothing else.",
}: CtaBannerProps) {
  const [email, setEmail] = React.useState("");
  const [state, setState] = React.useState<"idle" | "sending" | "done">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!onSubmit) return;
    setState("sending");
    await onSubmit(email);
    setState("done");
  }

  return (
    <BlockShell spacing="md">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-canvas-subtle px-6 py-14 @3xl:px-14 @3xl:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(var(--line-strong)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
        <div className="relative grid items-end gap-10 @4xl:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-4">
            <h2 className="font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-fg @3xl:text-6xl">{title}</h2>
            <p className="max-w-md text-[17px] text-fg-muted">{description}</p>
          </div>
          {onSubmit ? (
            state === "done" ? (
              <p className="flex items-center gap-2 text-sm text-fg">
                <CheckCircle weight="fill" className="size-4 text-ink-green" /> Check your inbox at {email}.
              </p>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-3">
                <div className="flex flex-col gap-2 @xl:flex-row">
                  <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@studio.com" aria-label="Email address" className="h-11" />
                  <Button size="lg" type="submit" loading={state === "sending"}>
                    {buttonLabel} {state !== "sending" && <ArrowRight weight="bold" />}
                  </Button>
                </div>
                {fineprint && <p className="text-xs text-fg-muted">{fineprint}</p>}
              </form>
            )
          ) : (
            <div className="flex @4xl:justify-end">
              <Button size="lg" asChild>
                <a href={action.href} onClick={action.onClick}>
                  {action.label} <ArrowRight weight="bold" />
                </a>
              </Button>
            </div>
          )}
        </div>
      </div>
    </BlockShell>
  );
}
