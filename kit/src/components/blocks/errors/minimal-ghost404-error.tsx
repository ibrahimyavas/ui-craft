// Ported from MyUILibrary (MinimalGhost404Error) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Search, ArrowLeft } from "@/lib/icons";

export interface MinimalGhost404ErrorProps {
  watermarkText?: string;
  title?: string;
  subtitle?: string;
  searchPlaceholder?: string;
  searchButtonText?: string;
  goBackButtonText?: string;
  homeButtonText?: string;
  showSearch?: boolean;
  showWatermark?: boolean;
  onSearch?: (query: string) => void;
  onGoBack?: () => void;
  onGoHome?: () => void;
  className?: string;
}

export const MinimalGhost404Error: React.FC<MinimalGhost404ErrorProps> = ({
  watermarkText = '404',
  title = 'Page not found',
  subtitle = 'Lost, this page is. In another system, it may be.',
  searchPlaceholder = 'Search',
  searchButtonText = 'Search',
  goBackButtonText = 'Go back',
  homeButtonText = 'Take me home',
  showSearch = true,
  showWatermark = true,
  onSearch,
  onGoBack,
  onGoHome,
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [searchedNotice, setSearchedNotice] = useState<string | null>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch?.(query);
    setSearchedNotice(`"${query}" için arama yapılıyor...`);
    setTimeout(() => setSearchedNotice(null), 3000);
  };

  return (
    <section
      className={`relative w-full min-h-[500px] sm:min-h-[580px] bg-surface text-fg flex items-center justify-center p-6 sm:p-12 overflow-hidden select-none ${className}`}
    >
      {/* ========================================================================= */}
      {/* 1. GIANT WATERMARK '404' IN BACKGROUND (Görseldeki Dev Silik 404) */}
      {/* ========================================================================= */}
      {showWatermark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <span className="text-[180px] sm:text-[280px] md:text-[360px] font-black text-canvas leading-none tracking-tighter">
            {watermarkText}
          </span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. FOREGROUND CENTERED CONTENT (Görseldeki Metin, Arama ve Butonlar) */}
      {/* ========================================================================= */}
      <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col items-center text-center space-y-6">
        {/* Title & Subtitle */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-fg ">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-fg-muted max-w-md mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Search Bar & Search Button */}
        {showSearch && (
          <form
            onSubmit={handleSearchSubmit}
            className="w-full max-w-sm flex items-center gap-2 pt-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-fg-subtle" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-line bg-surface text-fg placeholder:text-fg-subtle focus:outline-none focus:border-line-strong transition-colors shadow-2xs"
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-semibold border border-line bg-surface hover:bg-surface-muted text-fg transition-all shadow-2xs hover:border-line-strong cursor-pointer shrink-0 active:scale-95"
            >
              {searchButtonText}
            </button>
          </form>
        )}

        {/* Search Feedback Notification */}
        {searchedNotice && (
          <div className="text-xs text-blue-600 dark:text-blue-400 animate-fade-in font-medium">
            {searchedNotice}
          </div>
        )}

        {/* Action Buttons: Go back (Ghost) & Take me home (Solid Black) */}
        <div className="flex items-center gap-3 pt-2">
          {/* Go back Button */}
          <button
            type="button"
            onClick={onGoBack}
            className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold border border-line bg-surface-muted hover:bg-canvas-subtle text-fg transition-all shadow-2xs cursor-pointer active:scale-95"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{goBackButtonText}</span>
          </button>

          {/* Take me home Button */}
          <button
            type="button"
            onClick={onGoHome}
            className="px-5 py-2 rounded-xl text-xs font-bold bg-fg hover:bg-fg/85 text-canvas transition-all shadow-sm cursor-pointer active:scale-95"
          >
            {homeButtonText}
          </button>
        </div>
      </div>
    </section>
  );
};

