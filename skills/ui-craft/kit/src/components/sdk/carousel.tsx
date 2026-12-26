// ui-craft: carousel on the UI SDK behavior (beta), styled with kit tokens. Wraps @ui-sdk/react/carousel (Apache-2.0, Vercel): snap paging, swipe/drag, keyboard, indicators as a tablist, autoplay that pauses on hover and off-screen.
import * as React from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import {
  Carousel as SdkCarousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "@ui-sdk/react/carousel";
import { cn } from "@/lib/utils";

// Other parts (CarouselPlayToggle, …): import from "@ui-sdk/react/carousel".
export { Carousel as CarouselRoot } from "@ui-sdk/react/carousel";

type SdkProps = React.ComponentProps<typeof SdkCarousel>;

export interface SlidesProps extends Omit<SdkProps, "children" | "className"> {
  className?: string;
  /** Slide contents; each gets its own item. */
  slides?: { id: string; label: string; content: React.ReactNode }[];
  /** Slides per view (1, 2 or 3). */
  perView?: 1 | 2 | 3;
}

const DEMO = ["Sabah", "Öğle", "Akşam", "Gece"].map((label, i) => ({
  id: label,
  label,
  content: (
    <div className="flex h-48 items-end rounded-lg bg-canvas-subtle p-4 text-sm text-fg" style={{ backgroundColor: `var(--chart-${(i % 5) + 1})` }}>
      <span className="rounded-sm bg-canvas/80 px-2 py-0.5">{label}</span>
    </div>
  ),
}));

const nav =
  "inline-flex size-9 items-center justify-center rounded-md border border-line bg-surface text-fg transition-colors hover:bg-surface-hover outline-none focus-visible:ring-2 focus-visible:ring-ring data-[disabled]:opacity-40 data-[disabled]:pointer-events-none [&_svg]:size-4";

const BASIS = { 1: "basis-full", 2: "basis-[calc((100%-12px)/2)]", 3: "basis-[calc((100%-24px)/3)]" } as const;

export function Slides({ className, slides = DEMO, perView = 1, "aria-label": ariaLabel = "Öne çıkanlar", ...props }: SlidesProps) {
  return (
    <SdkCarousel aria-label={ariaLabel} className={cn("flex w-full flex-col gap-3", className)} {...props}>
      {/* The viewport is a native scroller; hide its bar (paging is via buttons, keys, swipe). */}
      <CarouselViewport className="overflow-hidden rounded-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <CarouselContent className="gap-3">
          {slides.map((s) => (
            <CarouselItem key={s.id} aria-label={s.label} className={cn("shrink-0", BASIS[perView])}>
              {s.content}
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
      <div className="flex items-center justify-between gap-3">
        <CarouselIndicatorGroup aria-label="Slayt seç" className="flex items-center gap-1.5">
          {slides.map((s, i) => (
            <CarouselIndicator
              key={s.id}
              page={i + 1}
              aria-label={s.label}
              className="h-1.5 w-4 rounded-full bg-line-strong outline-none transition-[width,background-color] duration-200 data-[selected]:w-6 data-[selected]:bg-fg focus-visible:ring-2 focus-visible:ring-ring"
            />
          ))}
        </CarouselIndicatorGroup>
        <div className="flex gap-2">
          <CarouselPrevious aria-label="Önceki" className={nav}>
            <CaretLeft weight="bold" />
          </CarouselPrevious>
          <CarouselNext aria-label="Sonraki" className={nav}>
            <CaretRight weight="bold" />
          </CarouselNext>
        </div>
      </div>
    </SdkCarousel>
  );
}
