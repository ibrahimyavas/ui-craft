// ui-craft: colour picker on the UI SDK behavior (beta), styled with kit tokens. Wraps @ui-sdk/react/color-picker (Apache-2.0, Vercel): 2D area, hue (and optional alpha) slider, hex input, presets.
import * as React from "react";
import {
  ColorPicker as SdkColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from "@ui-sdk/react/color-picker";
import { cn } from "@/lib/utils";
import { fieldBase } from "@/components/ui/input";

// Other parts (ColorPickerChannelInput, ColorPickerEyeDropper, …): import from "@ui-sdk/react/color-picker".
export { ColorPicker as ColorPickerRoot } from "@ui-sdk/react/color-picker";

type SdkProps = React.ComponentProps<typeof SdkColorPicker>;

export interface ColorFieldProps extends Omit<SdkProps, "children" | "className"> {
  className?: string;
  /** Preset colours shown under the picker. */
  presets?: string[];
  /** Adds an alpha slider. */
  alpha?: boolean;
  /** Accessible name for the hex field. */
  inputLabel?: string;
}

const thumb =
  "size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgb(0_0_0/0.25)] bg-[var(--color-picker-color)] outline-none focus-visible:ring-4 focus-visible:ring-ring";
const slider = "relative h-3 w-full rounded-full [background:var(--color-slider-background)]";

export function ColorField({
  className,
  presets = ["#C46A3C", "#3B6EF5", "#1F9D5C", "#86307A", "#111111"],
  alpha = false,
  inputLabel = "Hex",
  "aria-label": ariaLabel = "Renk",
  defaultValue = "#C46A3C",
  ...props
}: ColorFieldProps) {
  return (
    <SdkColorPicker aria-label={ariaLabel} defaultValue={defaultValue} className={cn("flex w-64 flex-col gap-3", className)} {...props}>
      <ColorPickerArea className="relative h-40 w-full rounded-lg [background:var(--color-area-background)]">
        <ColorPickerAreaThumb className={cn(thumb, "absolute")} />
      </ColorPickerArea>
      <ColorPickerSlider channel="hue" className={slider}>
        <ColorPickerSliderThumb className={cn(thumb, "absolute top-1/2")} />
      </ColorPickerSlider>
      {alpha ? (
        <ColorPickerSlider channel="alpha" className={slider}>
          <ColorPickerSliderThumb className={cn(thumb, "absolute top-1/2")} />
        </ColorPickerSlider>
      ) : null}
      <div className="flex items-center gap-2">
        <ColorPickerSwatch className="size-9 shrink-0 rounded-md border border-line bg-[var(--color-picker-color)]" />
        <ColorPickerInput aria-label={inputLabel} className={cn(fieldBase, "h-9 px-3 font-mono uppercase tabular-nums")} />
      </div>
      {presets.length ? (
        <ColorPickerSwatches aria-label="Hazır renkler" className="flex flex-wrap gap-1.5">
          {presets.map((c) => (
            <ColorPickerSwatchItem
              key={c}
              value={c}
              className="size-6 rounded-md border border-line bg-[var(--color-picker-color)] outline-none data-[selected]:ring-2 data-[selected]:ring-fg focus-visible:ring-2 focus-visible:ring-ring"
            />
          ))}
        </ColorPickerSwatches>
      ) : null}
    </SdkColorPicker>
  );
}
