// Ported from MyUILibrary (FontFamilyShowcaseMatrix) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { FONTS, FONT_CATEGORIES, fontStack, googleFontsUrl } from "@/lib/fonts";
import {
  Type,
  Copy,
  Check,
  Sparkles,
  Search } from "@/lib/icons";
import { Button } from "@/components/ui/button";

export interface FontFamilyShowcaseMatrixProps {
  /** Font id shown as "in use". */
  activeId?: string;
  /** Called by the "Uygula" (apply) button. Without it, the button is hidden. */
  onSelect?: (fontId: string) => void;
  className?: string;
}

let previewsLoaded = false;

export const FontFamilyShowcaseMatrix: React.FC<FontFamilyShowcaseMatrixProps> = ({
  activeId,
  onSelect,
  className = '',
}) => {
  React.useEffect(() => {
    if (previewsLoaded) return;
    previewsLoaded = true;
    const url = googleFontsUrl(FONTS.map((f) => f.id));
    if (!url) return;
    const link = Object.assign(document.createElement("link"), { rel: "stylesheet", href: url });
    document.head.appendChild(link);
  }, []);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sampleText, setSampleText] = useState<string>(
    'Müstakil UI Modülleriyle Işık Hızında Geliştirin 2026'
  );
  const [fontSize, setFontSize] = useState<number>(22);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: `Tüm Fontlar (${FONTS.length})` },
    ...FONT_CATEGORIES.map((c) => ({ id: c.id, label: `${c.label} (${FONTS.filter((f) => f.category === c.id).length})` })),
  ];

  const filteredPresets = FONTS.filter((font) => {
    const matchesCategory = selectedCategory === 'all' || font.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    return matchesCategory && (font.family.toLowerCase().includes(q) || font.id.includes(q) || font.category.includes(q));
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const samplePresets = [
    'Müstakil UI Modülleriyle Işık Hızında Geliştirin 2026',
    'Şekerli çay, ılık süt ve yağmurlu bir öğleden sonra (Türkçe)',
    'Next-Gen Architecture for Autonomous AI Agents & Developers',
    'RETRO ARCADE 1984 — INSERT COIN TO PLAY',
    'With love & highest regards, Founder Signature',
    '0123456789 — $49.99 / mo { status: "verified" }',
  ];

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-surface border border-line/90 shadow-xl overflow-hidden font-sans select-none ${className}`}
    >
      {/* 1. Header Toolbar */}
      <div className="p-6 sm:p-8 border-b border-line bg-surface-muted/50 ">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/10 dark:bg-blue-400/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Type className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-fg tracking-tight">
                Tipografi & Font Matrisi ({FONTS.length} font, {FONT_CATEGORIES.length} kategori)
              </h2>
              <p className="text-xs text-fg-muted ">
                SaaS, El Yazısı, 8-Bit Piksel, Lüks Serif, Kalın Manşet, Web3 ve Monospace font çeşitleri. Tek tıkla Tailwind classını veya CSS kodunu kopyalayın.
              </p>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-fg-subtle" />
            <input
              type="text"
              placeholder="Font ara (ör: geist, serif)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface border border-line rounded-xl pl-9 pr-3 py-1.5 text-xs text-fg placeholder-fg-subtle focus:outline-hidden focus:border-blue-500"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5 mb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-fg text-canvas shadow-xs'
                  : 'bg-surface text-fg-body border border-line/80 hover:bg-canvas-subtle '
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Live Controls: Sample Text & Font Size Slider */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 border-t border-line/60 ">
          <div className="flex-1">
            <input
              type="text"
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              placeholder="Canlı önizleme metnini yazın..."
              className="w-full bg-surface border border-line rounded-xl px-3.5 py-2 text-xs text-fg focus:outline-hidden focus:border-blue-500"
            />
          </div>

          {/* Preset Buttons */}
          <div className="flex items-center gap-1 shrink-0 overflow-x-auto">
            {samplePresets.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSampleText(preset)}
                className="px-2.5 py-1 rounded-lg bg-line/70 text-[11px] font-medium text-fg-body hover:bg-line-strong transition-colors shrink-0 cursor-pointer"
              >
                {idx === 0 ? 'Varsayılan' : idx === 1 ? 'Türkçe' : idx === 2 ? 'SaaS' : 'Kod/Rakam'}
              </button>
            ))}
          </div>

          {/* Size Slider */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-bold text-fg-muted">{fontSize}px</span>
            <input
              type="range"
              min="14"
              max="40"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-24 accent-blue-600 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* 2. Font Cards Grid */}
      <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[640px] overflow-y-auto">
        {filteredPresets.map((font) => {
          const isCurrentActive = activeId === font.id;
          const stack = fontStack(font.id);
          const twClass = `font-[${font.family.replace(/ /g, "_")}]`;

          return (
            <div
              key={font.id}
              className={`p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-4 ${
                isCurrentActive
                  ? 'border-blue-500 bg-blue-50/20 dark:bg-blue-950/20 shadow-md ring-1 ring-blue-500/40'
                  : 'border-line/90 bg-surface hover:border-line-strong shadow-2xs'
              }`}
            >
              {/* Card Header: Name + Category */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-fg tracking-tight">
                      {font.family}
                    </h4>
                    {isCurrentActive && (
                      <span className="px-2 py-0.5 rounded-full bg-blue-500 text-white text-[10px] font-bold">
                        Aktif
                      </span>
                    )}
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-canvas-subtle text-[10px] font-mono text-fg-muted ">
                    {font.category}
                  </span>
                </div>
                <p className="text-[11px] text-fg-muted line-clamp-2">
                  {font.bundled ? "Kit ile birlikte gelir (fontsource)." : "Google Fonts üzerinden ihtiyaç anında yüklenir."}
                </p>
              </div>

              {/* Live Rendered Sample Box using exact font */}
              <div
                className="p-4 rounded-xl bg-surface-muted/80 border border-line overflow-hidden"
                style={{ fontFamily: stack }}
              >
                <p
                  className="text-fg leading-snug break-words"
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {sampleText}
                </p>
              </div>

              {/* Action Buttons under each font variant */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-line ">
                <div className="flex items-center gap-1.5">
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => handleCopy(font.id + '-tw', twClass)}
                  >
                    {copiedId === font.id + '-tw' ? (
                      <>
                        <Check className="w-3 h-3 mr-1 text-emerald-500" /> Kopyalandı!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 mr-1" /> Tailwind
                      </>
                    )}
                  </Button>

                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => handleCopy(font.id + '-css', `font-family: ${stack};`)}
                  >
                    {copiedId === font.id + '-css' ? (
                      <>
                        <Check className="w-3 h-3 mr-1 text-emerald-500" /> Kopyalandı!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 mr-1" /> CSS Kopyala
                      </>
                    )}
                  </Button>
                </div>

                {/* Apply Button */}
                {onSelect && (
                <Button
                  size="xs"
                  variant={isCurrentActive ? 'secondary' : 'primary'}
                  onClick={() => onSelect(font.id)}
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  {isCurrentActive ? 'Kullanımda' : 'Uygula'}
                </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
