import * as React from "react";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SiteFooterProps {
  /** Set very large across the bottom of the footer. */
  wordmark?: string;
  tagline?: React.ReactNode;
  columns?: FooterColumn[];
  /** Handles the newsletter field. Pass null to hide the field. */
  onSubscribe?: ((email: string) => void | Promise<void>) | null;
  legal?: { label: string; href: string }[];
  copyright?: React.ReactNode;
}

/** Link columns, a newsletter field and an oversized serif wordmark. */
export function SiteFooter({
  wordmark = "Ledger",
  tagline = "Invoicing for small studios. Made in Istanbul and Lisbon.",
  columns = [
    { title: "Product", links: [{ label: "Invoices", href: "#" }, { label: "Reminders", href: "#" }, { label: "Client portal", href: "#" }, { label: "Pricing", href: "#" }] },
    { title: "Company", links: [{ label: "About", href: "#" }, { label: "Customers", href: "#" }, { label: "Careers", href: "#" }, { label: "Press", href: "#" }] },
    { title: "Help", links: [{ label: "Guides", href: "#" }, { label: "Help center", href: "#" }, { label: "Status", href: "#" }, { label: "Contact", href: "#" }] },
  ],
  onSubscribe = () => new Promise((r) => setTimeout(r, 700)),
  legal = [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Cookies", href: "#" },
  ],
  copyright = `© ${new Date().getFullYear()} Ledger Studio Ltd.`,
}: SiteFooterProps) {
  const [email, setEmail] = React.useState("");
  const [state, setState] = React.useState<"idle" | "sending" | "done">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    await onSubscribe?.(email);
    setState("done");
  }

  return (
    <footer className="@container w-full overflow-hidden border-t border-line bg-canvas">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 pt-16 @3xl:px-10 @3xl:pt-20">
        <div className="grid gap-12 @4xl:grid-cols-[1.2fr_2fr]">
          <div className="flex max-w-sm flex-col gap-6">
            <p className="text-[15px] text-fg-body">{tagline}</p>
            {onSubscribe &&
              (state === "done" ? (
                <p className="flex items-center gap-2 text-sm text-fg">
                  <CheckCircle weight="fill" className="size-4 text-ink-green" /> Subscribed. One email a month, at most.
                </p>
              ) : (
                <form onSubmit={submit} className="flex flex-col gap-2">
                  <label htmlFor="footer-email" className="text-[13px] font-medium text-fg">
                    Monthly notes on getting paid
                  </label>
                  <div className="flex gap-2">
                    <Input id="footer-email" type="email" required placeholder="you@studio.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <Button type="submit" variant="secondary" size="icon" aria-label="Subscribe" loading={state === "sending"}>
                      {state !== "sending" && <ArrowRight weight="bold" />}
                    </Button>
                  </div>
                </form>
              ))}
          </div>
          <div className="grid grid-cols-2 gap-8 @xl:grid-cols-3">
            {columns.map((c) => (
              <nav key={c.title} aria-label={c.title} className="flex flex-col gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">{c.title}</span>
                {c.links.map((l) => (
                  <a key={l.label} href={l.href} className="text-sm text-fg-muted transition-colors hover:text-fg">
                    {l.label}
                  </a>
                ))}
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line pt-6 text-[13px] text-fg-muted @xl:flex-row @xl:items-center @xl:justify-between">
          <span>{copyright}</span>
          <div className="flex gap-5">
            {legal.map((l) => (
              <a key={l.label} href={l.href} className="hover:text-fg">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      {wordmark && (
        <div aria-hidden className="mx-auto max-w-7xl select-none px-3 @3xl:px-8">
          <span className="-mb-[0.1em] block font-serif text-[24cqw] leading-[0.9] tracking-[-0.05em] text-line @7xl:text-[17rem]">
            {wordmark}
          </span>
        </div>
      )}
    </footer>
  );
}
