import * as React from "react";
import { ArrowLeft } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";

export interface NotFoundProps {
  code?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  homeHref?: string;
  /** Show a search field; called on submit. */
  onSearch?: (query: string) => void;
  suggestions?: { label: string; href: string }[];
}

/** Error page with a large serif numeral, search and a few useful links. */
export function NotFound({
  code = "404",
  title = "This page moved, or never existed.",
  description = "The link may be old, or there may be a typo in the address. Try searching, or start from one of these.",
  homeHref = "#",
  onSearch = () => {},
  suggestions = [
    { label: "Invoices", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Help center", href: "#" },
    { label: "Contact support", href: "#" },
  ],
}: NotFoundProps) {
  const [q, setQ] = React.useState("");
  return (
    <section className="@container w-full bg-canvas">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 @3xl:px-10 @3xl:py-28 @4xl:grid-cols-[1fr_1.1fr]">
        <span aria-hidden className="font-serif text-[38cqw] leading-[0.8] tracking-[-0.06em] text-line @4xl:text-[18cqw]">
          {code}
        </span>
        <div className="flex flex-col gap-6">
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-fg-subtle">Error {code}</span>
          <h1 className="font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-fg @3xl:text-5xl">{title}</h1>
          <p className="max-w-md text-fg-muted">{description}</p>
          {onSearch && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSearch(q);
              }}
              className="max-w-sm"
            >
              <SearchInput value={q} onValueChange={setQ} placeholder="Search the site" aria-label="Search the site" />
            </form>
          )}
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {suggestions.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <Button variant="secondary" className="mt-2 self-start" asChild>
            <a href={homeHref}>
              <ArrowLeft weight="bold" /> Back to home
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
