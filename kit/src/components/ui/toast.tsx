import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { CheckCircle, Info, Warning, WarningCircle, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
 * Imperative API: mount <Toaster /> once, then call toast() anywhere.
 *   toast({ title: "Invoice sent", description: "INV-2041 to Moda Studio" })
 *   toast.success("Saved")   toast.error("Upload failed")
 * ------------------------------------------------------------------ */

export type ToastTone = "neutral" | "success" | "info" | "warning" | "error";

export interface ToastOptions {
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: ToastTone;
  /** Milliseconds before auto-dismiss. Default 4500. */
  duration?: number;
  action?: { label: string; onClick: () => void };
}

interface ToastItem extends ToastOptions {
  id: number;
  open: boolean;
}

let items: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function setOpen(id: number, open: boolean) {
  items = items.map((t) => (t.id === id ? { ...t, open } : t));
  emit();
  if (!open) {
    // Let the exit animation finish before unmounting.
    window.setTimeout(() => {
      items = items.filter((t) => t.id !== id);
      emit();
    }, 300);
  }
}

export function toast(options: ToastOptions) {
  const id = nextId++;
  items = [...items, { ...options, id, open: true }].slice(-4);
  emit();
  return { id, dismiss: () => setOpen(id, false) };
}

type Shorthand = (title: React.ReactNode, options?: Omit<ToastOptions, "title" | "tone">) => {
  id: number;
  dismiss: () => void;
};

toast.success = ((title, options) => toast({ ...options, title, tone: "success" })) as Shorthand;
toast.info = ((title, options) => toast({ ...options, title, tone: "info" })) as Shorthand;
toast.warning = ((title, options) => toast({ ...options, title, tone: "warning" })) as Shorthand;
toast.error = ((title, options) => toast({ ...options, title, tone: "error" })) as Shorthand;

function useToasts() {
  return React.useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => items,
    () => items,
  );
}

const toneIcon: Record<ToastTone, React.ReactNode> = {
  neutral: null,
  success: <CheckCircle weight="fill" className="size-4 text-ink-green" />,
  info: <Info weight="fill" className="size-4 text-ink-blue" />,
  warning: <Warning weight="fill" className="size-4 text-ink-yellow" />,
  error: <WarningCircle weight="fill" className="size-4 text-ink-red" />,
};

export function Toaster({ className }: { className?: string }) {
  const toasts = useToasts();

  return (
    <ToastPrimitive.Provider swipeDirection="right">
      {toasts.map((t) => (
        <ToastPrimitive.Root
          key={t.id}
          open={t.open}
          onOpenChange={(open) => setOpen(t.id, open)}
          duration={t.duration ?? 4500}
          className={cn(
            "group pointer-events-auto relative flex w-full items-start gap-3 rounded-lg border border-line bg-surface p-4 pr-10 shadow-overlay",
            "data-[state=open]:animate-pop-in data-[state=closed]:animate-fade-out",
            "data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:transition-[translate]",
            "data-[swipe=end]:animate-slide-out-right",
          )}
        >
          {toneIcon[t.tone ?? "neutral"] && (
            <span className="mt-0.5 shrink-0">{toneIcon[t.tone ?? "neutral"]}</span>
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <ToastPrimitive.Title className="text-sm font-medium text-fg">{t.title}</ToastPrimitive.Title>
            {t.description && (
              <ToastPrimitive.Description className="text-[13px] leading-5 text-fg-muted">
                {t.description}
              </ToastPrimitive.Description>
            )}
            {t.action && (
              <ToastPrimitive.Action
                altText={t.action.label}
                onClick={t.action.onClick}
                className="mt-2 self-start text-[13px] font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg"
              >
                {t.action.label}
              </ToastPrimitive.Action>
            )}
          </div>
          <ToastPrimitive.Close
            className="absolute right-3 top-3 grid size-6 place-items-center rounded-md text-fg-subtle transition-colors hover:bg-surface-hover hover:text-fg"
            aria-label="Dismiss"
          >
            <X weight="bold" className="size-3" />
          </ToastPrimitive.Close>
        </ToastPrimitive.Root>
      ))}
      <ToastPrimitive.Viewport
        className={cn(
          "fixed bottom-0 right-0 z-[100] flex w-full max-w-[24rem] flex-col gap-2 p-4 outline-none sm:bottom-2 sm:right-2",
          className,
        )}
      />
    </ToastPrimitive.Provider>
  );
}
