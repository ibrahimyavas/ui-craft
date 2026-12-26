// Ported from MyUILibrary (CaptionedActionButton) onto kit tokens.
import * as React from "react";
import {
  Download,
  CloudDownload,
  Save,
  UploadCloud,
  Check,
} from "@/lib/icons";

export type CaptionedButtonVariant = 'solid-black' | 'white-outline' | 'ghost';

export interface CaptionedActionButtonProps {
  title: string;
  caption: string;
  icon?: React.ElementType;
  variant?: CaptionedButtonVariant;
  badge?: string;
  onClick?: () => void;
  className?: string;
}

export const CaptionedActionButton: React.FC<CaptionedActionButtonProps> = ({
  title,
  caption,
  icon: Icon,
  variant = 'solid-black',
  badge,
  onClick,
  className = '',
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'solid-black':
        return 'bg-fg text-canvas hover:bg-fg/85 border border-transparent shadow-xs';
      case 'white-outline':
        return 'bg-surface text-fg border border-line hover:border-line-strong shadow-2xs';
      case 'ghost':
        return 'bg-transparent text-fg hover:bg-canvas-subtle border border-transparent';
    }
  };

  const getCaptionColor = () => {
    switch (variant) {
      case 'solid-black':
        return 'text-fg-subtle ';
      case 'white-outline':
      case 'ghost':
        return 'text-fg-subtle ';
    }
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={onClick}
        className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl transition-all duration-150 active:scale-95 cursor-pointer text-left select-none ${getVariantStyles()} ${className}`}
      >
        {/* Left Icon */}
        {Icon && (
          <div className="shrink-0">
            <Icon className="w-4 h-4 stroke-[2]" />
          </div>
        )}

        {/* Title & Micro-Caption Stack */}
        <div className="flex flex-col leading-none">
          <span className="text-xs font-bold tracking-tight mb-1">{title}</span>
          <span className={`text-[10px] font-normal tracking-tight ${getCaptionColor()}`}>
            {caption}
          </span>
        </div>
      </button>

      {/* Floating Corner Badge (e.g. 'NEW') */}
      {badge && (
        <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full bg-fg text-canvas text-[9px] font-black tracking-wider uppercase shadow-xs ring-1 ring-surface ">
          {badge}
        </span>
      )}
    </div>
  );
};

export interface CaptionedActionButtonGroupProps {
  className?: string;
}

export const CaptionedActionButtonGroup: React.FC<CaptionedActionButtonGroupProps> = ({
  className = '',
}) => {
  return (
    <div
      className={`w-full max-w-xl mx-auto flex flex-col items-center justify-center p-8 sm:p-12 bg-surface rounded-3xl border border-line/90 shadow-xs font-sans select-none ${className}`}
    >
      {/* Buttons Grid exactly matching user screenshot */}
      <div className="flex flex-col items-start gap-4 mb-8">
        {/* Top Row: Download, Export CSV (NEW), Save */}
        <div className="flex flex-wrap items-center gap-3.5">
          <CaptionedActionButton
            title="Download"
            caption="File size: 12MB"
            icon={Download}
            variant="solid-black"
          />

          <CaptionedActionButton
            title="Export CSV"
            caption="Rows: 12,341"
            icon={CloudDownload}
            variant="white-outline"
            badge="NEW"
          />

          <CaptionedActionButton
            title="Save"
            caption="Auto-save enabled"
            icon={Save}
            variant="ghost"
          />
        </div>

        {/* Bottom Row: Upload, Sent */}
        <div className="flex flex-wrap items-center gap-3.5">
          <CaptionedActionButton
            title="Upload"
            caption=".png, .jpg only"
            icon={UploadCloud}
            variant="solid-black"
          />

          <CaptionedActionButton
            title="Sent"
            caption="Delivered"
            icon={Check}
            variant="solid-black"
          />
        </div>
      </div>

      {/* Footnote matching user screenshot */}
      <p className="text-[11px] text-fg-subtle text-center max-w-md leading-relaxed">
        Use cases: downloads, uploads, attachments, contextual actions (e.g., &quot;Add — 3 items&quot;), or any place where a short caption helps reduce ambiguity.
      </p>
    </div>
  );
};

