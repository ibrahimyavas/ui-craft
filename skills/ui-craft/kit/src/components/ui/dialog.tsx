import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogPortal = DialogPrimitive.Portal;

export const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-overlay backdrop-blur-[2px]",
      "data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out",
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = "DialogOverlay";

const contentVariants = cva("fixed z-50 flex flex-col bg-surface text-fg-body outline-none", {
  variants: {
    side: {
      center: [
        "left-1/2 top-1/2 max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2",
        "rounded-xl border border-line shadow-overlay",
        "data-[state=open]:animate-pop-in data-[state=closed]:animate-pop-out",
      ],
      right: [
        "inset-y-0 right-0 h-dvh w-[min(24rem,calc(100vw-3rem))] border-l border-line",
        "data-[state=open]:animate-slide-in-right data-[state=closed]:animate-slide-out-right",
      ],
      left: [
        "inset-y-0 left-0 h-dvh w-[min(20rem,calc(100vw-3rem))] border-r border-line",
        "data-[state=open]:animate-slide-in-left data-[state=closed]:animate-slide-out-left",
      ],
    },
    size: {
      sm: "",
      md: "",
      lg: "",
      xl: "",
      full: "",
    },
  },
  compoundVariants: [
    { side: "center", size: "sm", className: "max-w-sm" },
    { side: "center", size: "md", className: "max-w-lg" },
    { side: "center", size: "lg", className: "max-w-2xl" },
    { side: "center", size: "xl", className: "max-w-4xl" },
    { side: "center", size: "full", className: "h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)]" },
  ],
  defaultVariants: { side: "center", size: "md" },
});

export interface DialogContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
    VariantProps<typeof contentVariants> {
  /** Hide the corner close button. */
  hideClose?: boolean;
}

/** Centered modal by default; `side="right" | "left"` turns it into a sheet. */
export const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>(({ className, children, side, size, hideClose, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content ref={ref} className={cn(contentVariants({ side, size }), className)} {...props}>
      {children}
      {!hideClose && (
        <DialogPrimitive.Close
          className={cn(
            "absolute right-4 top-4 grid size-7 place-items-center rounded-md text-fg-muted",
            "transition-colors hover:bg-surface-hover hover:text-fg",
          )}
        >
          <X weight="bold" className="size-3.5" />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
      )}
    </DialogPrimitive.Content>
  </DialogPortal>
));
DialogContent.displayName = "DialogContent";

export function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1.5 px-6 pb-2 pr-12 pt-6", className)} {...props} />;
}

export function DialogBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("min-h-0 flex-1 overflow-y-auto px-6 py-4", className)} {...props} />;
}

export function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-col-reverse gap-2 border-t border-line px-6 py-4 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}

export const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("font-serif text-2xl leading-tight tracking-[-0.02em] text-fg", className)}
    {...props}
  />
));
DialogTitle.displayName = "DialogTitle";

export const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description ref={ref} className={cn("text-sm text-fg-muted", className)} {...props} />
));
DialogDescription.displayName = "DialogDescription";

export interface ModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Alias of `open`. */
  isOpen?: boolean;
  /** Called when the dialog asks to close (alias style of onOpenChange). */
  onClose?: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons along the bottom. */
  footer?: React.ReactNode;
  size?: DialogContentProps["size"];
  className?: string;
  children?: React.ReactNode;
}

/** Shorthand for the common case: a titled dialog with body and footer. */
export function Modal({ open, onOpenChange, isOpen, onClose, title, description, footer, size, className, children }: ModalProps) {
  return (
    <Dialog
      open={open ?? isOpen ?? false}
      onOpenChange={(o) => {
        onOpenChange?.(o);
        if (!o) onClose?.();
      }}
    >
      <DialogContent size={size} className={className}>
        {(title || description) && (
          <DialogHeader>
            {title && <DialogTitle>{title}</DialogTitle>}
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
        )}
        {children && <DialogBody>{children}</DialogBody>}
        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}
