import * as React from "react";
import { Desktop, DeviceMobile, DeviceTablet } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Demo } from "./demo";

type Width = "full" | "tablet" | "phone";
const widths: Record<Width, string> = { full: "100%", tablet: "768px", phone: "390px" };

/**
 * Shows a block in a resizable frame. Blocks use container queries,
 * so shrinking the frame previews their tablet and phone layouts without an iframe.
 */
export function BlockFrame({
  id,
  title,
  description,
  files,
  children,
  center,
}: {
  id: string;
  title: string;
  description?: string;
  files: string[];
  children: React.ReactNode;
  /** Center the child (for cards like sign-in) on a subtle backdrop. */
  center?: boolean;
}) {
  const [width, setWidth] = React.useState<Width>("full");
  return (
    <Demo id={id} title={title} description={description} files={files} plain>
      <div className="flex justify-end">
        <SegmentedControl
          aria-label="Preview width"
          size="sm"
          value={width}
          onValueChange={setWidth}
          options={[
            { value: "full", label: "", icon: <Desktop weight="bold" />, "aria-label": "Full width" },
            { value: "tablet", label: "", icon: <DeviceTablet weight="bold" />, "aria-label": "Tablet, 768 pixels" },
            { value: "phone", label: "", icon: <DeviceMobile weight="bold" />, "aria-label": "Phone, 390 pixels" },
          ]}
        />
      </div>
      <div className="dot-grid overflow-hidden rounded-xl border border-line bg-surface-muted">
        <div
          className={cn(
            "mx-auto max-w-full overflow-hidden bg-canvas transition-[width] duration-300 ease-out-expo",
            width !== "full" && "border-x border-line",
            center && "flex items-center justify-center bg-canvas-subtle px-4 py-16",
          )}
          style={{ width: widths[width] }}
        >
          {children}
        </div>
      </div>
    </Demo>
  );
}
