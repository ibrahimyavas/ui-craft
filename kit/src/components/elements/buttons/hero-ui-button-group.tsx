// Ported from MyUILibrary (HeroUIButtonGroup) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Globe, Plus, Trash2 } from "@/lib/icons";

export type HeroUIButtonVariant = 'solid' | 'bordered' | 'light' | 'flat';
export type HeroUIColor = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type HeroUISize = 'sm' | 'md' | 'lg';

export interface HeroUIButtonGroupProps {
  variant?: HeroUIButtonVariant;
  color?: HeroUIColor;
  size?: 'sm' | 'md' | 'lg';
  showAllShowcase?: boolean;
  onSearchClick?: () => void;
  onAddClick?: () => void;
  onDeleteClick?: () => void;
  className?: string;
}

export const HeroUIButtonGroup: React.FC<HeroUIButtonGroupProps> = ({
  variant: _variant = 'flat',
  color = 'primary',
  size = 'md',
  showAllShowcase = true,
  onSearchClick,
  onAddClick,
  onDeleteClick,
  className = '',
}) => {
  const [, setActiveButton] = useState<string | null>(null);

  const sizeClasses = {
    sm: {
      container: 'h-8 rounded-xl',
      button: 'px-3 py-1 text-xs gap-1.5',
      iconOnly: 'w-8 h-8',
      iconSize: 14,
    },
    md: {
      container: 'h-10 rounded-2xl',
      button: 'px-4 py-2 text-xs font-semibold gap-2',
      iconOnly: 'w-10 h-10',
      iconSize: 16,
    },
    lg: {
      container: 'h-12 rounded-2xl',
      button: 'px-5 py-2.5 text-sm font-semibold gap-2.5',
      iconOnly: 'w-12 h-12',
      iconSize: 18,
    },
  }[size];

  // Color mapping inspired by HeroUI / NextUI
  const colorTextClass = {
    default: 'text-fg ',
    primary: 'text-[#006FEE]', // HeroUI iconic vibrant blue
    secondary: 'text-[#7828C8]', // HeroUI purple
    success: 'text-[#17C964]', // HeroUI green
    warning: 'text-[#F5A524]', // HeroUI amber
    danger: 'text-[#F31260]', // HeroUI rose red
  }[color];

  const renderWithIcons = () => (
    <div
      role="group"
      className={`inline-flex items-center bg-[#F4F4F5] p-0.5 border border-line/80 shadow-xs ${sizeClasses.container} ${className}`}
    >
      {/* 1. Search */}
      <button
        type="button"
        onClick={() => {
          setActiveButton('search');
          onSearchClick?.();
        }}
        className={`flex items-center justify-center font-medium transition-colors hover:bg-fg/85 rounded-xl cursor-pointer ${sizeClasses.button} ${colorTextClass}`}
      >
        <Globe size={sizeClasses.iconSize} className="stroke-[2.2]" />
        <span>Search</span>
      </button>

      {/* Divider */}
      <div className="w-[1px] h-4 bg-line-strong/80 mx-0.5" />

      {/* 2. Add */}
      <button
        type="button"
        onClick={() => {
          setActiveButton('add');
          onAddClick?.();
        }}
        className={`flex items-center justify-center font-medium transition-colors hover:bg-fg/85 rounded-xl cursor-pointer ${sizeClasses.button} ${colorTextClass}`}
      >
        <Plus size={sizeClasses.iconSize} className="stroke-[2.5]" />
        <span>Add</span>
      </button>

      {/* Divider */}
      <div className="w-[1px] h-4 bg-line-strong/80 mx-0.5" />

      {/* 3. Delete */}
      <button
        type="button"
        onClick={() => {
          setActiveButton('delete');
          onDeleteClick?.();
        }}
        className={`flex items-center justify-center font-medium transition-colors hover:bg-fg/85 rounded-xl cursor-pointer ${sizeClasses.button} ${colorTextClass}`}
      >
        <Trash2 size={sizeClasses.iconSize} className="stroke-[2.2]" />
        <span>Delete</span>
      </button>
    </div>
  );

  const renderIconOnly = () => (
    <div
      role="group"
      className={`inline-flex items-center bg-[#F4F4F5] p-0.5 border border-line/80 shadow-xs ${sizeClasses.container} ${className}`}
    >
      {/* 1. Globe */}
      <button
        type="button"
        title="Search"
        onClick={() => {
          setActiveButton('search');
          onSearchClick?.();
        }}
        className={`flex items-center justify-center text-fg hover:bg-fg/85 rounded-xl transition-colors cursor-pointer ${sizeClasses.iconOnly}`}
      >
        <Globe size={sizeClasses.iconSize} className="stroke-[2]" />
      </button>

      {/* Divider */}
      <div className="w-[1px] h-4 bg-line-strong/80 mx-0.5" />

      {/* 2. Plus */}
      <button
        type="button"
        title="Add"
        onClick={() => {
          setActiveButton('add');
          onAddClick?.();
        }}
        className={`flex items-center justify-center text-fg hover:bg-fg/85 rounded-xl transition-colors cursor-pointer ${sizeClasses.iconOnly}`}
      >
        <Plus size={sizeClasses.iconSize} className="stroke-[2.4]" />
      </button>

      {/* Divider */}
      <div className="w-[1px] h-4 bg-line-strong/80 mx-0.5" />

      {/* 3. Delete */}
      <button
        type="button"
        title="Delete"
        onClick={() => {
          setActiveButton('delete');
          onDeleteClick?.();
        }}
        className={`flex items-center justify-center text-fg hover:bg-fg/85 rounded-xl transition-colors cursor-pointer ${sizeClasses.iconOnly}`}
      >
        <Trash2 size={sizeClasses.iconSize} className="stroke-[2]" />
      </button>
    </div>
  );

  if (!showAllShowcase) {
    return renderWithIcons();
  }

  // Exactly matching the left card in the user screenshot
  return (
    <div className="flex flex-col items-start gap-6 select-none font-sans p-6 bg-surface rounded-3xl border border-line/90 shadow-sm max-w-sm">
      {/* 1. With icons */}
      <div className="space-y-2.5">
        <span className="text-xs font-semibold text-fg-muted ">
          With icons
        </span>
        <div>{renderWithIcons()}</div>
      </div>

      {/* 2. Icon only buttons */}
      <div className="space-y-2.5">
        <span className="text-xs font-semibold text-fg-muted ">
          Icon only buttons
        </span>
        <div>{renderIconOnly()}</div>
      </div>
    </div>
  );
};

