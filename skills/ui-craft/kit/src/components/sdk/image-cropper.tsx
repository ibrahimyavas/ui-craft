// ui-craft: image cropper on the UI SDK behavior (beta), styled with kit tokens. Wraps @ui-sdk/react/image-cropper (Apache-2.0, Vercel): drag/resize selection, keyboard nudging, zoom, rotate, flip.
import * as React from "react";
import { ArrowClockwise, ArrowsHorizontal } from "@phosphor-icons/react";
import {
  ImageCropper as SdkImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from "@ui-sdk/react/image-cropper";
import { cn } from "@/lib/utils";

// Other parts: import from "@ui-sdk/react/image-cropper".
export { ImageCropper as ImageCropperRoot } from "@ui-sdk/react/image-cropper";

type SdkProps = React.ComponentProps<typeof SdkImageCropper>;

export interface CropperProps extends Omit<SdkProps, "children" | "className"> {
  className?: string;
  /** Alt text for the image (required for real use). */
  alt?: string;
  /** Show zoom, rotate and flip controls. */
  controls?: boolean;
}

const HANDLES = ["nw", "ne", "sw", "se"] as const;
// Inline SVG placeholder so the playground renders without network; pass `src` in real use.
const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2B1D16"/><stop offset=".5" stop-color="#C46A3C"/><stop offset="1" stop-color="#EBCFB6"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/></svg>',
  );

const btn =
  "inline-flex size-8 items-center justify-center rounded-md border border-line bg-surface text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg focus-visible:ring-2 focus-visible:ring-ring outline-none [&_svg]:size-4";

export function Cropper({ className, alt = "Kırpılacak görsel", controls = true, src = PLACEHOLDER, aspectRatio = 1, "aria-label": ariaLabel = "Görseli kırp", ...props }: CropperProps) {
  return (
    <SdkImageCropper aria-label={ariaLabel} src={src} aspectRatio={aspectRatio} className={cn("group flex w-full max-w-md flex-col gap-3", className)} {...props}>
      <ImageCropperViewport className="w-full overflow-hidden rounded-lg bg-canvas-subtle [aspect-ratio:var(--image-cropper-aspect-ratio,3/2)]">
        <ImageCropperImage alt={alt} />
        <ImageCropperSelection className="shadow-[0_0_0_9999px_rgb(0_0_0/0.5)] outline-2 outline-white focus-visible:outline-primary data-[shape=circle]:rounded-full">
          <ImageCropperGrid className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-data-[dragging]:opacity-100 [background:linear-gradient(to_right,transparent_33.2%,rgb(255_255_255/0.5)_33.3%,transparent_33.4%,transparent_66.5%,rgb(255_255_255/0.5)_66.6%,transparent_66.7%),linear-gradient(to_bottom,transparent_33.2%,rgb(255_255_255/0.5)_33.3%,transparent_33.4%,transparent_66.5%,rgb(255_255_255/0.5)_66.6%,transparent_66.7%)]" />
        </ImageCropperSelection>
        {HANDLES.map((p) => (
          <ImageCropperHandle key={p} position={p} className="size-3 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-black/20 bg-white" />
        ))}
      </ImageCropperViewport>
      {controls ? (
        <div className="flex items-center gap-2">
          <ImageCropperZoom aria-label="Yakınlaştır" className="h-1.5 flex-1 accent-[var(--primary)]" />
          <ImageCropperRotate aria-label="Döndür" className={btn}>
            <ArrowClockwise />
          </ImageCropperRotate>
          <ImageCropperFlip aria-label="Yatay çevir" className={btn}>
            <ArrowsHorizontal />
          </ImageCropperFlip>
        </div>
      ) : null}
    </SdkImageCropper>
  );
}
