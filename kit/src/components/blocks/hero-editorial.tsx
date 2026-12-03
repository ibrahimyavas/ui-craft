import * as React from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { BlockShell, Photo } from "./block-shell";

export interface HeroEditorialProps {
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  primaryAction?: { label: string; href?: string; onClick?: () => void };
  secondaryAction?: { label: string; href?: string; onClick?: () => void };
  image?: { src: string; alt: string };
  /** Small facts under the image, e.g. [["Founded", "2014"]]. */
  facts?: [label: string, value: string][];
}

/** Large serif headline, a wide photo and a row of facts. For studios and portfolios. */
export function HeroEditorial({
  eyebrow = "Halic Architecture · Istanbul",
  title = (
    <>
      Buildings for people <em className="text-fg-muted">who stay a while.</em>
    </>
  ),
  description = "A twelve-person studio designing homes, small hotels and public rooms along the Bosphorus since 2014.",
  primaryAction = { label: "See the work", href: "#" },
  secondaryAction = { label: "About the studio", href: "#" },
  image = { src: "https://picsum.photos/seed/halic-facade/1800/1000", alt: "A stone facade in late afternoon light" },
  facts = [
    ["Founded", "2014"],
    ["Projects built", "38"],
    ["Currently on site", "Kuzguncuk, Bebek"],
  ],
}: HeroEditorialProps) {
  return (
    <BlockShell as="header" spacing="md">
      <div className="flex flex-col gap-10 @3xl:gap-14">
        <div className="grid gap-8 @4xl:grid-cols-[1.4fr_1fr] @4xl:items-end">
          <div className="flex flex-col gap-6">
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-fg-subtle">{eyebrow}</span>
            <h1 className="font-serif text-5xl leading-[0.98] tracking-[-0.04em] text-fg @xl:text-6xl @4xl:text-7xl @6xl:text-8xl">
              {title}
            </h1>
          </div>
          <div className="flex flex-col gap-6 @4xl:pb-3">
            <p className="max-w-md text-[17px] leading-relaxed text-fg-muted">{description}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <a href={primaryAction.href} onClick={primaryAction.onClick}>
                  {primaryAction.label} <ArrowRight weight="bold" />
                </a>
              </Button>
              <Button size="lg" variant="ghost" asChild>
                <a href={secondaryAction.href} onClick={secondaryAction.onClick}>
                  {secondaryAction.label}
                </a>
              </Button>
            </div>
          </div>
        </div>
        <Photo src={image.src} alt={image.alt} frameClassName="aspect-[16/9] @3xl:aspect-[21/9]" />
        <dl className="grid grid-cols-1 divide-y divide-line border-y border-line @2xl:grid-cols-3 @2xl:divide-x @2xl:divide-y-0">
          {facts.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-4 py-4 @2xl:flex-col @2xl:gap-1 @2xl:px-6 @2xl:first:pl-0">
              <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">{label}</dt>
              <dd className="text-sm text-fg">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </BlockShell>
  );
}
