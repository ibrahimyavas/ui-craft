// Ported from Tremor BarList v1.0.0 (Apache-2.0, https://github.com/tremorlabs/tremor) onto kit tokens.
// Changes: kit tokens instead of fixed blue/gray; neutral bars with one optional highlight;
// bars grow with transform (scaleX) instead of animating width; locale number formatting; list semantics.
import * as React from "react";
import { cn } from "@/lib/utils";

export interface BarListItem {
  name: string;
  value: number;
  /** Stable key; defaults to `name`. */
  key?: string;
  /** Makes the label a link. */
  href?: string;
}

export interface BarListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  data?: BarListItem[];
  /** Formats the value column. Defaults to Intl.NumberFormat for `locale`. */
  valueFormatter?: (value: number) => string;
  locale?: string;
  sortOrder?: "ascending" | "descending" | "none";
  /** Key (or name) of the one row to draw in the accent colour. */
  highlight?: string;
  /** Rows become buttons and report clicks. */
  onValueChange?: (item: BarListItem) => void;
  /** Bars grow in once on mount (transform only; skipped under reduced motion). */
  animate?: boolean;
}

const DEFAULT_DATA: BarListItem[] = [
  { name: "/fiyatlar", value: 2412 },
  { name: "/", value: 1836, key: "home" },
  { name: "/blog/tasarim-sistemi", value: 921 },
  { name: "/iletisim", value: 488 },
  { name: "/hakkimizda", value: 213 },
];

export const BarList = React.forwardRef<HTMLDivElement, BarListProps>(
  (
    {
      data = DEFAULT_DATA,
      valueFormatter,
      locale = "tr-TR",
      sortOrder = "descending",
      highlight = "/fiyatlar",
      onValueChange,
      animate = true,
      className,
      ...props
    },
    ref,
  ) => {
    const format = React.useMemo(() => {
      const nf = new Intl.NumberFormat(locale);
      // Fall back to locale formatting if a custom formatter returns nothing usable.
      return (v: number) => {
        const out = valueFormatter?.(v);
        return typeof out === "string" && out !== "" ? out : nf.format(v);
      };
    }, [valueFormatter, locale]);
    const rows = React.useMemo(() => {
      if (sortOrder === "none") return data;
      return [...data].sort((a, b) => (sortOrder === "ascending" ? a.value - b.value : b.value - a.value));
    }, [data, sortOrder]);
    const max = Math.max(0, ...rows.map((r) => r.value));

    return (
      <div ref={ref} role="list" className={cn("flex flex-col gap-1.5", className)} {...props}>
        {rows.map((item) => {
          const key = item.key ?? item.name;
          const width = item.value <= 0 || max === 0 ? 0 : Math.max((item.value / max) * 100, 2);
          const isHighlight = highlight !== undefined && (highlight === key || highlight === item.name);
          const Row = onValueChange ? "button" : "div";
          return (
            <div role="listitem" key={key}>
              <Row
                {...(onValueChange ? { type: "button" as const, onClick: () => onValueChange(item) } : {})}
                className={cn(
                  "group grid w-full grid-cols-[1fr_auto] items-center gap-6 rounded-md text-left",
                  onValueChange && "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring",
                )}
              >
                <span className="relative flex h-8 min-w-0 items-center">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-y-0 left-0 origin-left rounded-md",
                      isHighlight ? "bg-primary/20" : "bg-fg/[0.07]",
                      onValueChange && (isHighlight ? "group-hover:bg-primary/25" : "group-hover:bg-fg/10"),
                      animate && "transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] starting:scale-x-0",
                    )}
                    style={{ width: `${width}%` }}
                  />
                  {item.href ? (
                    <a
                      href={item.href}
                      onClick={(e) => e.stopPropagation()}
                      className="relative truncate px-2.5 text-sm text-fg underline-offset-2 hover:underline"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <span className="relative truncate px-2.5 text-sm text-fg">{item.name}</span>
                  )}
                </span>
                <span className="text-sm tabular-nums text-fg-muted">{format(item.value)}</span>
              </Row>
            </div>
          );
        })}
      </div>
    );
  },
);
BarList.displayName = "BarList";
