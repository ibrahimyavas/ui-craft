// ui-craft: resizable panel group on the UI SDK behavior (beta), styled with kit tokens. Wraps @ui-sdk/react/resizable (Apache-2.0, Vercel): pointer and keyboard resizing, collapsible panels, persistence.
import * as React from "react";
import { Resizable as SdkResizable, ResizableHandle as SdkHandle, ResizablePanel as SdkPanel } from "@ui-sdk/react/resizable";
import { cn } from "@/lib/utils";

export { Resizable as ResizableRoot, ResizablePanel as ResizablePanelRoot, ResizableHandle as ResizableHandleRoot } from "@ui-sdk/react/resizable";

/** Panel group. Without children it renders a two-panel demo (files | editor) so it previews alone. */
export function ResizableGroup({ className, children, ...props }: Omit<React.ComponentProps<typeof SdkResizable>, "className"> & { className?: string }) {
  if (children === undefined) return <ResizableDemo />;
  return (
    <SdkResizable className={cn("h-full w-full", className)} {...props}>
      {children}
    </SdkResizable>
  );
}

export function ResizablePanel({ className, ...props }: Omit<React.ComponentProps<typeof SdkPanel>, "className"> & { className?: string }) {
  return <SdkPanel className={cn("min-w-0 overflow-auto", className)} {...props} />;
}

/** A hairline that thickens on hover/drag; its hit area is wider than what you see. */
export function ResizableHandle({ className, "aria-label": ariaLabel = "Paneli yeniden boyutlandır", ...props }: Omit<React.ComponentProps<typeof SdkHandle>, "className"> & { className?: string }) {
  return (
    <SdkHandle
      aria-label={ariaLabel}
      className={cn(
        "relative flex shrink-0 items-center justify-center bg-line outline-none transition-colors",
        "data-[orientation=horizontal]:w-px data-[orientation=vertical]:h-px",
        "data-[hovering]:bg-line-strong data-[dragging]:bg-primary focus-visible:bg-primary",
        "after:absolute after:content-[''] data-[orientation=horizontal]:after:inset-y-0 data-[orientation=horizontal]:after:-inset-x-1.5 data-[orientation=vertical]:after:inset-x-0 data-[orientation=vertical]:after:-inset-y-1.5",
        className,
      )}
      {...props}
    />
  );
}

/** Demo layout so the component renders alone: files | editor. */
export function ResizableDemo() {
  return (
    <div className="h-64 w-full overflow-hidden rounded-lg border border-line bg-surface">
      <SdkResizable className="h-full w-full">
        <ResizablePanel defaultSize={30} className="p-4 text-sm text-fg-muted">Dosyalar</ResizablePanel>
        <ResizableHandle aria-label="Dosyalar panelini yeniden boyutlandır" />
        <ResizablePanel className="p-4 text-sm text-fg">Düzenleyici</ResizablePanel>
      </SdkResizable>
    </div>
  );
}
