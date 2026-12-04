// ui-craft: star rating on the UI SDK behavior (beta), styled with kit tokens. Wraps @ui-sdk/react/rating (Apache-2.0, Vercel); half stars, preview on hover, keyboard and form support come from the SDK.
import * as React from "react";
import { Star } from "@phosphor-icons/react";
import { Rating as SdkRating, RatingItem as SdkRatingItem } from "@ui-sdk/react/rating";
import { cn } from "@/lib/utils";

export { Rating as RatingRoot, RatingItem } from "@ui-sdk/react/rating";

type SdkProps = React.ComponentProps<typeof SdkRating>;

export interface StarRatingProps extends Omit<SdkProps, "children" | "className"> {
  className?: string;
  /** Star size in px. */
  size?: number;
}

/**
 * A row of stars. Name it with `aria-label` or put it in a Field.
 * `step={0.5}` gives half stars; `readOnly` shows a score.
 */
export function StarRating({ className, size = 20, "aria-label": ariaLabel = "Puan", defaultValue = 4, step = 0.5, ...props }: StarRatingProps) {
  return (
    <SdkRating aria-label={ariaLabel} defaultValue={defaultValue} step={step} className={cn("inline-flex items-center gap-0.5", className)} {...props}>
      <SdkRatingItem
        className={cn(
          "relative inline-flex text-line-strong outline-none",
          "data-[highlighted]:text-primary/70 [&:has(:focus-visible)]:rounded-sm [&:has(:focus-visible)]:ring-2 [&:has(:focus-visible)]:ring-ring",
          "data-[disabled]:opacity-50",
        )}
      >
        <Star aria-hidden weight="fill" style={{ width: size, height: size }} />
        {/* Filled layer clipped to --rating-fill (0–1) so half stars draw correctly. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden text-primary"
          style={{ width: "calc(var(--rating-fill, 0) * 100%)" }}
        >
          <Star weight="fill" style={{ width: size, height: size }} />
        </span>
      </SdkRatingItem>
    </SdkRating>
  );
}
