// ui-craft: scroll area with themed overlay scrollbars and edge fades on the UI SDK behavior (beta). Wraps @ui-sdk/react/scroll-area (Apache-2.0, Vercel); the viewport stays a native scroller (keyboard, touch, find-in-page).
import * as React from "react";
import {
  ScrollArea as SdkScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ui-sdk/react/scroll-area";
import { cn } from "@/lib/utils";

// Other parts (ScrollAreaCorner, ScrollAreaScrollToEnd, …): import from "@ui-sdk/react/scroll-area".
export { ScrollArea as ScrollAreaRoot } from "@ui-sdk/react/scroll-area";

export interface ScrollBoxProps {
  className?: string;
  /** Accessible name of the scrolling region. */
  label?: string;
  /** Soft fades at the edges that grow with the hidden content. */
  fades?: boolean;
  children?: React.ReactNode;
}

const bar =
  "flex touch-none select-none p-0.5 opacity-0 transition-opacity duration-150 data-[visible]:opacity-100 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:h-2.5";

const DEMO = Array.from({ length: 18 }, (_, i) => (
  <p key={i} className="py-1.5 text-sm text-fg-body">
    Sürüm notu {18 - i}: küçük düzeltmeler ve performans iyileştirmeleri.
  </p>
));

export function ScrollBox({ className, label = "Sürüm notları", fades = true, children = DEMO }: ScrollBoxProps) {
  return (
    <SdkScrollArea className={cn("relative h-64 w-full overflow-hidden rounded-lg border border-line bg-surface", className)}>
      <ScrollAreaViewport
        role="region"
        aria-label={label}
        tabIndex={0}
        className={cn(
          "h-full w-full rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
          fades &&
            "[mask-image:linear-gradient(to_bottom,transparent,black_min(24px,var(--scroll-area-overflow-y-start,0px)),black_calc(100%-min(24px,var(--scroll-area-overflow-y-end,0px))),transparent)]",
        )}
      >
        <ScrollAreaContent className="px-4 py-3">{children}</ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar orientation="vertical" className={bar}>
        <ScrollAreaThumb className="w-full rounded-full bg-line-strong hover:bg-fg-subtle" />
      </ScrollAreaScrollbar>
    </SdkScrollArea>
  );
}
