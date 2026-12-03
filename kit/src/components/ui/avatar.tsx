import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const avatarVariants = cva(
  "relative inline-flex shrink-0 overflow-hidden rounded-full bg-canvas-subtle ring-1 ring-line",
  {
    variants: {
      size: {
        xs: "size-6 text-[10px]",
        sm: "size-8 text-xs",
        md: "size-10 text-sm",
        lg: "size-14 text-base",
      },
    },
    defaultVariants: { size: "md" },
  },
);

const tones = [
  "bg-tint-red text-ink-red",
  "bg-tint-blue text-ink-blue",
  "bg-tint-green text-ink-green",
  "bg-tint-yellow text-ink-yellow",
];

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/** Stable pastel per name so the same person always gets the same color. */
function toneFor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) | 0;
  return tones[Math.abs(h) % tones.length];
}

export interface AvatarProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>,
    VariantProps<typeof avatarVariants> {
  name: string;
  src?: string;
}

export const Avatar = React.forwardRef<React.ElementRef<typeof AvatarPrimitive.Root>, AvatarProps>(
  ({ className, size, name, src, ...props }, ref) => (
    <AvatarPrimitive.Root ref={ref} className={cn(avatarVariants({ size }), className)} {...props}>
      {src && (
        <AvatarPrimitive.Image src={src} alt={name} className="size-full object-cover grayscale-[15%]" />
      )}
      <AvatarPrimitive.Fallback
        delayMs={src ? 400 : 0}
        className={cn("grid size-full place-items-center font-medium", toneFor(name))}
      >
        <span aria-hidden>{initials(name)}</span>
        <span className="sr-only">{name}</span>
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  ),
);
Avatar.displayName = "Avatar";

/** Overlapping row of avatars with an overflow count. */
export function AvatarGroup({
  max = 4,
  size = "sm",
  className,
  people,
}: {
  people: { name: string; src?: string }[];
  max?: number;
  size?: AvatarProps["size"];
  className?: string;
}) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <div className={cn("flex items-center -space-x-2", className)}>
      {shown.map((p) => (
        <Avatar key={p.name} name={p.name} src={p.src} size={size} className="ring-2 ring-canvas" />
      ))}
      {rest > 0 && (
        <span
          className={cn(
            avatarVariants({ size }),
            "place-items-center font-mono text-fg-muted ring-2 ring-canvas [display:inline-grid]",
          )}
        >
          +{rest}
        </span>
      )}
    </div>
  );
}
