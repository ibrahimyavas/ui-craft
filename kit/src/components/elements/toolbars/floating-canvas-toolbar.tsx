// Ported from MyUILibrary (FloatingCanvasToolbar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Sun,
  Moon,
  Minus,
  Plus,
  RotateCw,
  Crop } from "@/lib/icons";

export interface FloatingCanvasToolbarProps {
  initialZoom?: number;
  minZoom?: number;
  maxZoom?: number;
  zoomStep?: number;
  initialTheme?: 'light' | 'dark';
  onZoomChange?: (zoom: number) => void;
  onThemeToggle?: (theme: 'light' | 'dark') => void;
  onFitScreen?: () => void;
  onReset?: () => void;
  className?: string;
}

export const FloatingCanvasToolbar: React.FC<FloatingCanvasToolbarProps> = ({
  initialZoom = 100,
  minZoom = 25,
  maxZoom = 250,
  zoomStep = 10,
  initialTheme = 'light',
  onZoomChange,
  onThemeToggle,
  onFitScreen,
  onReset,
  className = '',
}) => {
  const [zoom, setZoom] = useState<number>(initialZoom);
  const [mode, setMode] = useState<'light' | 'dark'>(initialTheme);
  const [isRotating, setIsRotating] = useState(false);

  const handleZoomIn = () => {
    const next = Math.min(maxZoom, zoom + zoomStep);
    setZoom(next);
    onZoomChange?.(next);
  };

  const handleZoomOut = () => {
    const next = Math.max(minZoom, zoom - zoomStep);
    setZoom(next);
    onZoomChange?.(next);
  };

  const handleToggleTheme = (selectedMode: 'light' | 'dark') => {
    setMode(selectedMode);
    onThemeToggle?.(selectedMode);
  };

  const handleReset = () => {
    setZoom(100);
    setIsRotating(true);
    setTimeout(() => setIsRotating(false), 500);
    onReset?.();
    onZoomChange?.(100);
  };

  return (
    <div
      className={`inline-flex items-center gap-1.5 p-1.5 bg-surface text-fg rounded-full border border-line/80 shadow-lg shadow-slate-200/50 dark:shadow-black/40 select-none transition-all ${className}`}
    >
      {/* 1. Theme Switcher Segment: Sun & Moon */}
      <div className="flex items-center gap-0.5 p-0.5 rounded-full bg-canvas-subtle border border-line/50 ">
        <button
          type="button"
          onClick={() => handleToggleTheme('light')}
          className={`p-1.5 rounded-full transition-all cursor-pointer ${
            mode === 'light'
              ? 'bg-surface text-amber-500 shadow-xs scale-105'
              : 'text-fg-subtle hover:text-fg-body '
          }`}
          title="Aydınlık Mod"
        >
          <Sun className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => handleToggleTheme('dark')}
          className={`p-1.5 rounded-full transition-all cursor-pointer ${
            mode === 'dark'
              ? 'bg-surface text-indigo-400 shadow-xs scale-105'
              : 'text-fg-subtle hover:text-fg-body '
          }`}
          title="Karanlık Mod"
        >
          <Moon className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Vertical Divider */}
      <div className="h-4 w-px bg-line mx-0.5" />

      {/* 2. Zoom Stepper Controls: Minus, 100%, Plus */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={handleZoomOut}
          disabled={zoom <= minZoom}
          className="p-1.5 rounded-full hover:bg-canvas-subtle text-fg-muted hover:text-fg disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          title="Küçült"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => setZoom(100)}
          className="min-w-[42px] px-1 text-center font-sans text-xs font-semibold text-fg hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          title="Yakınlaştırmayı Sıfırla (%100)"
        >
          {zoom}%
        </button>

        <button
          type="button"
          onClick={handleZoomIn}
          disabled={zoom >= maxZoom}
          className="p-1.5 rounded-full hover:bg-canvas-subtle text-fg-muted hover:text-fg disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          title="Büyüt"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 3. Fit to Screen / Fullscreen Icon */}
      <button
        type="button"
        onClick={onFitScreen}
        className="p-1.5 rounded-full hover:bg-canvas-subtle text-fg-muted hover:text-fg transition-colors cursor-pointer"
        title="Ekrana Sığdır"
      >
        <Crop className="w-3.5 h-3.5" />
      </button>

      {/* 4. Reset / Reload Rotate Icon */}
      <button
        type="button"
        onClick={handleReset}
        className={`p-1.5 rounded-full hover:bg-canvas-subtle text-fg-muted hover:text-fg transition-all cursor-pointer ${
          isRotating ? 'rotate-180 duration-500' : ''
        }`}
        title="Görünümü Sıfırla"
      >
        <RotateCw className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

