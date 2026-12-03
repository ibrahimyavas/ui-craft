import * as React from "react";
import { ArrowLeft, ArrowRight, Sparkle } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";

/*
 * Expressive buttons: glow, glass and chrome. These deliberately step outside the
 * minimal core look; use them for one hero CTA, not for every action.
 * All of them respect prefers-reduced-motion (hover lifts use motion-safe:).
 */

export type FancySize = "sm" | "md" | "lg" | "xl";

const pad: Record<FancySize, string> = {
  sm: "h-8 px-5 text-xs gap-1.5 [&_svg]:size-3.5",
  md: "h-10 px-7 text-[13px] gap-2 [&_svg]:size-4",
  lg: "h-12 px-9 text-[15px] gap-2.5 [&_svg]:size-4",
  xl: "h-14 px-11 text-base gap-3 [&_svg]:size-5",
};

export interface FancyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: FancySize;
  loading?: boolean;
}

const base =
  "group relative inline-flex select-none items-center justify-center whitespace-nowrap font-semibold tracking-tight transition-[transform,box-shadow,background-color] duration-300 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 motion-safe:hover:-translate-y-0.5";

function Content({ loading, children }: { loading?: boolean; children: React.ReactNode }) {
  return (
    <span className="relative z-10 inline-flex items-center gap-[inherit]">
      {loading && <Spinner size="xs" className="text-current" />}
      {children}
    </span>
  );
}

/** Thin bright line along the top edge, shared by the dark buttons. */
function TopSheen({ className }: { className?: string }) {
  return <span aria-hidden className={cn("pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent", className)} />;
}

/* ---------------- Liquid glass ---------------- */

export const LiquidGlassButton = React.forwardRef<HTMLButtonElement, FancyButtonProps>(
  ({ size = "md", loading, className, children, disabled, ...props }, ref) => (
    <span className="group/liquid relative inline-flex p-2">
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-1.5 opacity-80 blur-[2px] transition-opacity duration-500 group-hover/liquid:opacity-100"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 40% at 35% 45%, rgb(37 99 235 / .85) 0%, rgb(59 130 246 / .4) 45%, transparent 70%), radial-gradient(circle at 75% 30%, rgb(99 102 241 / .6) 0%, transparent 55%)",
        }}
      />
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          base,
          pad[size],
          "overflow-hidden rounded-full border border-white/60 bg-white/45 text-slate-900 backdrop-blur-2xl hover:bg-white/55",
          "shadow-[0_12px_28px_-8px_rgb(0_0_0/.18),inset_0_1.5px_2px_rgb(255_255_255/.8),inset_0_-1.5px_2px_rgb(0_0_0/.12)]",
          "hover:shadow-[0_20px_35px_-10px_rgb(0_0_0/.25),inset_0_2px_3px_rgb(255_255_255/.9),inset_0_-2px_3px_rgb(0_0_0/.15)]",
          className,
        )}
        {...props}
      >
        <span aria-hidden className="pointer-events-none absolute inset-x-3 top-0 h-1/2 rounded-t-full bg-gradient-to-b from-white/70 to-transparent" />
        <span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 motion-safe:group-hover:translate-x-full" />
        <Content loading={loading}>{children}</Content>
      </button>
    </span>
  ),
);
LiquidGlassButton.displayName = "LiquidGlassButton";

/* ---------------- Rainbow aura ---------------- */

export interface RainbowAuraButtonProps extends FancyButtonProps {
  intensity?: "soft" | "vibrant" | "neon";
}

export const RainbowAuraButton = React.forwardRef<HTMLButtonElement, RainbowAuraButtonProps>(
  ({ size = "md", intensity = "vibrant", loading, className, children, disabled, ...props }, ref) => (
    <span className="group/aura relative inline-flex">
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-3 -bottom-2 h-5 rounded-full transition-[opacity,transform] duration-500",
          intensity === "soft" && "opacity-70 blur-md group-hover/aura:opacity-90",
          intensity === "vibrant" && "opacity-85 blur-lg group-hover/aura:opacity-100 motion-safe:group-hover/aura:scale-105",
          intensity === "neon" && "opacity-95 blur-xl motion-safe:group-hover/aura:scale-110",
        )}
        style={{ background: "linear-gradient(90deg,#3b82f6 0%,#6366f1 20%,#ec4899 40%,#f43f5e 60%,#f59e0b 80%,#10b981 100%)" }}
      />
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(base, pad[size], "rounded-2xl border border-slate-800/90 bg-[#0d1119] text-white shadow-md hover:bg-[#131926]", className)}
        {...props}
      >
        <TopSheen className="via-white/20" />
        <Content loading={loading}>{children}</Content>
      </button>
    </span>
  ),
);
RainbowAuraButton.displayName = "RainbowAuraButton";

/* ---------------- Chrome rim ---------------- */

const chrome = {
  background: "linear-gradient(135deg,#ffffff 0%,#94a3b8 25%,#475569 50%,#cbd5e1 75%,#ffffff 100%)",
  boxShadow: "0 20px 35px -10px rgb(0 0 0 / .45), 0 8px 16px -4px rgb(0 0 0 / .25)",
};

export interface ChromeRimButtonProps extends FancyButtonProps {
  /** Adds a round companion button (e.g. a sparkle action) beside the pill. */
  companion?: { icon?: React.ReactNode; label: string; onClick?: () => void };
}

export const ChromeRimButton = React.forwardRef<HTMLButtonElement, ChromeRimButtonProps>(
  ({ size = "md", loading, companion, className, children, disabled, ...props }, ref) => {
    const circle = { sm: "size-8", md: "size-10", lg: "size-12", xl: "size-14" }[size];
    return (
      <span className="inline-flex items-center gap-3">
        <button
          ref={ref}
          disabled={disabled || loading}
          className={cn(base, "rounded-full p-[1.5px]", className)}
          style={chrome}
          {...props}
        >
          <span className={cn("inline-flex size-full items-center justify-center rounded-full bg-[#0d111a] text-slate-200 transition-colors group-hover:bg-[#141b29] group-hover:text-white", pad[size])}>
            <Content loading={loading}>{children}</Content>
          </span>
        </button>
        {companion && (
          <button
            type="button"
            aria-label={companion.label}
            onClick={companion.onClick}
            className={cn("group/c inline-flex shrink-0 rounded-full p-[1.5px] transition-transform duration-300 active:scale-90 motion-safe:hover:scale-105", circle)}
            style={chrome}
          >
            <span className="grid size-full place-items-center rounded-full bg-[#0d111a] text-slate-200 transition-colors group-hover/c:bg-[#141b29] group-hover/c:text-white [&_svg]:size-4 [&_svg]:transition-transform motion-safe:group-hover/c:[&_svg]:rotate-12">
              {companion.icon ?? <Sparkle weight="fill" />}
            </span>
          </button>
        )}
      </span>
    );
  },
);
ChromeRimButton.displayName = "ChromeRimButton";

/* ---------------- Cyber glow outline ---------------- */

const glows = {
  cyan: { border: "rgb(56 189 248 / .6)", rest: "0 0 16px -2px rgb(14 165 233 / .4), inset 0 1px 1.5px rgb(186 230 253 / .7)", hover: "0 0 26px 0 rgb(14 165 233 / .65), inset 0 1px 2px rgb(255 255 255 / .9)" },
  violet: { border: "rgb(168 85 247 / .6)", rest: "0 0 16px -2px rgb(147 51 234 / .4), inset 0 1px 1.5px rgb(233 213 255 / .7)", hover: "0 0 26px 0 rgb(147 51 234 / .65), inset 0 1px 2px rgb(255 255 255 / .9)" },
  emerald: { border: "rgb(52 211 153 / .6)", rest: "0 0 16px -2px rgb(16 185 129 / .4), inset 0 1px 1.5px rgb(167 243 208 / .7)", hover: "0 0 26px 0 rgb(16 185 129 / .65), inset 0 1px 2px rgb(255 255 255 / .9)" },
};

export interface CyberGlowButtonProps extends FancyButtonProps {
  glow?: keyof typeof glows;
}

export const CyberGlowButton = React.forwardRef<HTMLButtonElement, CyberGlowButtonProps>(
  ({ size = "md", glow = "cyan", loading, className, style, children, disabled, ...props }, ref) => {
    const g = glows[glow];
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(base, pad[size], "rounded-full border bg-[#0a0e17] text-slate-100 [box-shadow:var(--glow-rest)] hover:bg-[#111726] hover:text-white hover:[box-shadow:var(--glow-hover)]", className)}
        style={{ borderColor: g.border, "--glow-rest": g.rest, "--glow-hover": g.hover, ...style } as React.CSSProperties}
        {...props}
      >
        <TopSheen />
        <Content loading={loading}>{children}</Content>
      </button>
    );
  },
);
CyberGlowButton.displayName = "CyberGlowButton";

/* ---------------- Aurora mesh ---------------- */

const auroras = {
  ruby: {
    background: "linear-gradient(135deg,#18030e 0%,#3b0722 50%,#15020c 100%)",
    glow: "radial-gradient(ellipse at 50% 0%, rgb(244 63 94 / .45) 0%, transparent 70%)",
    border: "rgb(244 63 94 / .3)",
    shadow: "0 10px 25px -5px rgb(225 29 72 / .3)",
  },
  lagoon: {
    background: "linear-gradient(135deg,#04202c 0%,#0d5061 60%,#854d0e 100%)",
    glow: "radial-gradient(ellipse at 80% 0%, rgb(250 204 21 / .5) 0%, rgb(20 184 166 / .35) 45%, transparent 75%)",
    border: "rgb(45 212 191 / .35)",
    shadow: "0 10px 25px -5px rgb(13 148 136 / .3)",
  },
};

export interface AuroraMeshButtonProps extends FancyButtonProps {
  variant?: keyof typeof auroras;
}

export const AuroraMeshButton = React.forwardRef<HTMLButtonElement, AuroraMeshButtonProps>(
  ({ size = "md", variant = "ruby", loading, className, style, children, disabled, ...props }, ref) => {
    const a = auroras[variant];
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(base, pad[size], "overflow-hidden rounded-2xl border text-white", className)}
        style={{ background: a.background, borderColor: a.border, boxShadow: a.shadow, ...style }}
        {...props}
      >
        <span aria-hidden className="pointer-events-none absolute inset-0 opacity-80 transition-opacity duration-500 group-hover:opacity-100" style={{ backgroundImage: a.glow }} />
        <TopSheen className="inset-x-3" />
        <Content loading={loading}>{children}</Content>
      </button>
    );
  },
);
AuroraMeshButton.displayName = "AuroraMeshButton";

/* ---------------- Electric glass ---------------- */

export const ElectricGlassButton = React.forwardRef<HTMLButtonElement, FancyButtonProps>(
  ({ size = "md", loading, className, children, disabled, ...props }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        base,
        pad[size],
        "overflow-hidden rounded-full border border-blue-500/50 bg-[linear-gradient(180deg,#0a1936_0%,#030c24_100%)] text-white",
        "shadow-[0_12px_28px_-6px_rgb(37_99_235/.45),inset_0_1px_2px_rgb(147_197_253/.6),inset_0_-4px_8px_rgb(30_58_138/.5)]",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,rgb(6_182_212/.4)_0%,transparent_70%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
      <TopSheen className="via-cyan-300/60" />
      <Content loading={loading}>{children}</Content>
    </button>
  ),
);
ElectricGlassButton.displayName = "ElectricGlassButton";

/* ---------------- Dark pill with arrow ---------------- */

export interface ArrowPillButtonProps extends FancyButtonProps {
  arrow?: "left" | "right";
}

export const ArrowPillButton = React.forwardRef<HTMLButtonElement, ArrowPillButtonProps>(
  ({ size = "md", arrow = "right", loading, className, children, disabled, ...props }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(base, pad[size], "rounded-full border border-slate-700/60 bg-[#0b0f19] text-white shadow-md hover:bg-[#121826] hover:shadow-xl", className)}
      {...props}
    >
      <span aria-hidden className="pointer-events-none absolute -inset-0.5 rounded-full bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-purple-500/0 opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100" />
      <Content loading={loading}>
        {arrow === "left" && <ArrowLeft weight="bold" className="transition-transform duration-300 motion-safe:group-hover:-translate-x-1" />}
        {children}
        {arrow === "right" && <ArrowRight weight="bold" className="transition-transform duration-300 motion-safe:group-hover:translate-x-1.5" />}
      </Content>
    </button>
  ),
);
ArrowPillButton.displayName = "ArrowPillButton";

/* ---------------- Neon pill dock ---------------- */

export interface NeonDockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface NeonPillDockProps {
  /** The glowing primary pill. */
  primary: { id: string; label: string };
  items: NeonDockItem[];
  value: string;
  onValueChange: (id: string) => void;
  className?: string;
}

/** A neon capsule plus round icon buttons; works as a single-select toolbar. */
export function NeonPillDock({ primary, items, value, onValueChange, className }: NeonPillDockProps) {
  return (
    <div role="toolbar" className={cn("inline-flex items-center gap-2.5 rounded-full p-1.5", className)}>
      <button
        type="button"
        aria-pressed={value === primary.id}
        onClick={() => onValueChange(primary.id)}
        className="relative inline-flex h-10 items-center rounded-full px-6 text-xs font-black uppercase tracking-wider text-white transition-transform duration-300 active:scale-95"
        style={{
          background: "linear-gradient(90deg,#a855f7 0%,#d946ef 50%,#ec4899 100%)",
          boxShadow: value === primary.id ? "0 10px 25px -4px rgb(217 70 239 / .6), 0 0 15px 0 rgb(168 85 247 / .4)" : "0 6px 14px -6px rgb(217 70 239 / .5)",
        }}
      >
        {primary.label}
      </button>
      {items.map((it) => {
        const on = value === it.id;
        return (
          <button
            key={it.id}
            type="button"
            aria-label={it.label}
            aria-pressed={on}
            title={it.label}
            onClick={() => onValueChange(it.id)}
            className={cn(
              "grid size-10 place-items-center rounded-full shadow-md transition-[transform,background-color,color] duration-300 active:scale-90 [&_svg]:size-4",
              on ? "scale-105 bg-purple-100 text-purple-600" : "border border-slate-100 bg-white text-slate-500 hover:text-slate-900 motion-safe:hover:scale-105 dark:border-slate-700/60 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white",
            )}
          >
            {it.icon}
          </button>
        );
      })}
    </div>
  );
}
