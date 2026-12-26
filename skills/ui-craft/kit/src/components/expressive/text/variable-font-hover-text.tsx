// Ported from MyUILibrary (VariableFontHoverText) onto kit tokens.
import * as React from "react";
import { useState, useRef } from "react";
import { RotateCw, Sliders } from "@/lib/icons";
import { useTheme } from "@/lib/kit-config";

export interface VariableFontHoverTextProps {
  text?: string;
  textColor?: string;
  strokeColor?: string;
  enableFlex?: boolean;
  enableAlpha?: boolean;
  enableStroke?: boolean;
  enableWidth?: boolean;
  enableWeight?: boolean;
  enableItalic?: boolean;
  className?: string;
  style?: React.CSSProperties;
  showStudioControls?: boolean;
}

export const VariableFontHoverText: React.FC<VariableFontHoverTextProps> = ({
  text: initialText = 'Hello!',
  textColor,
  strokeColor: initialStrokeColor = '#5227ff',
  enableFlex: initialFlex = false,
  enableAlpha: initialAlpha = false,
  enableStroke: initialStroke = false,
  enableWidth: initialWidth = true,
  enableWeight: initialWeight = true,
  enableItalic: initialItalic = true,
  className = '',
  style = {},
  showStudioControls = true,
}) => {
  let theme: 'dark' | 'light' = 'dark';
  try {
    const themeCtx = useTheme();
    theme = themeCtx.theme;
  } catch {
    // Fallback if rendered outside ThemeProvider
  }

  const [text, setText] = useState(initialText);
  const resolvedTextColor = textColor || (theme === 'dark' ? '#ffffff' : '#0f172a');
  const [activeTextColor, setActiveTextColor] = useState<string | null>(null);
  const displayTextColor = activeTextColor || resolvedTextColor;
  const [strokeColor, setStrokeColor] = useState(initialStrokeColor);

  const [flex, setFlex] = useState(initialFlex);
  const [alpha, setAlpha] = useState(initialAlpha);
  const [stroke, setStroke] = useState(initialStroke);
  const [width, setWidth] = useState(initialWidth);
  const [weight, setWeight] = useState(initialWeight);
  const [italic, setItalic] = useState(initialItalic);

  const [, setHoveredIndex] = useState<number | null>(null);
  const [mouseProximity, setMouseProximity] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const letters = Array.from(text);

  // Mouse move proximity tracking
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;

    // Calculate proximity for each letter
    const childWidth = rect.width / Math.max(1, letters.length);
    const proximities = letters.map((_, i) => {
      const charCenterX = (i + 0.5) * childWidth;
      const dist = Math.abs(mouseX - charCenterX);
      const norm = Math.max(0, 1 - dist / (childWidth * 2.5));
      return norm; // 0 to 1
    });

    setMouseProximity(proximities);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    setMouseProximity([]);
  };

  const handleReset = () => {
    setHoveredIndex(null);
    setMouseProximity([]);
  };

  return (
    <div className={`w-full flex flex-col gap-6 text-fg font-sans ${className}`} style={style}>
      {/* 1. TOP PREVIEW CANVAS */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full min-h-[360px] sm:min-h-[420px] bg-canvas-subtle/90 rounded-2xl sm:rounded-3xl border border-line overflow-hidden shadow-xl dark:shadow-2xl flex items-center justify-center p-6 select-none transition-colors"
      >
        {/* Reset button in top-right */}
        <button
          onClick={handleReset}
          className="absolute top-4 right-4 p-2 rounded-xl bg-surface/80 hover:bg-surface border border-line text-fg-muted hover:text-fg transition-all cursor-pointer z-20 shadow-sm"
          title="Reset font positions"
        >
          <RotateCw className="w-4 h-4 transition-transform active:rotate-180 duration-500" />
        </button>

        {/* Ambient background glow */}
        <div className="absolute inset-0 bg-radial from-purple-500/10 dark:from-purple-950/20 via-transparent to-transparent pointer-events-none" />

        {/* Variable Letters Row */}
        <div
          className={`relative z-10 w-full flex items-center justify-center ${
            flex ? 'justify-between px-8' : 'gap-2 sm:gap-6'
          } transition-all duration-300`}
        >
          {letters.map((char, index) => {
            const prox = mouseProximity[index] || 0;

            // Compute variable axes based on proximity & active toggles
            // Default varying values to replicate the initial look in screenshot
            const baseWeight = index === 0 ? 900 : index === 1 ? 200 : 100;
            const targetWeight = weight ? Math.round(baseWeight + prox * 700) : baseWeight;

            const baseScaleX = index === 0 ? 1 : index === 4 ? 0.45 : 1;
            const targetScaleX = width ? baseScaleX + prox * 0.6 : baseScaleX;

            const baseSkew = italic ? (prox > 0 ? (index % 2 === 0 ? -12 : 12) * prox : 0) : 0;

            const targetOpacity = alpha ? 0.3 + prox * 0.7 : 1;

            const isStrokeMode = stroke || (index > 0 && index !== 4 && prox < 0.2);

            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                className="flex items-center justify-center cursor-pointer transition-transform duration-200"
                style={{
                  transform: `scaleX(${targetScaleX}) skewX(${baseSkew}deg)`,
                  opacity: targetOpacity,
                }}
              >
                <span
                  className="font-sans leading-none uppercase select-none transition-all duration-150 inline-block text-center"
                  style={{
                    fontSize: 'clamp(5rem, 14vw, 11rem)',
                    fontWeight: targetWeight,
                    color: isStrokeMode ? 'transparent' : displayTextColor,
                    WebkitTextStroke: isStrokeMode ? `2px ${strokeColor}` : 'none',
                    textShadow: prox > 0.4 ? `0 0 30px ${strokeColor}66` : 'none',
                  }}
                >
                  {char}
                </span>
              </div>
            );
          })}
        </div>

        {/* Hint footer */}
        <div className="absolute bottom-3 left-4 text-[10px] text-fg-muted pointer-events-none">
          💡 İmleci harflerin üzerinde gezdirerek değişken font parametrelerini test edin
        </div>
      </div>

      {/* 2. CUSTOMIZE PANEL */}
      {showStudioControls && (
        <div className="w-full p-5 sm:p-6 bg-surface rounded-2xl border border-line shadow-lg dark:shadow-xl flex flex-col gap-5 transition-colors">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <h3 className="text-sm font-bold text-fg flex items-center gap-2 tracking-wide">
              <Sliders className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Customize
            </h3>
            <span className="text-[11px] text-fg-muted ">Değişken font eksenleri</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Row 1: Text Color, Stroke Color, Text */}
            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Text Color</label>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-surface-muted border border-line ">
                <input
                  type="color"
                  value={displayTextColor}
                  onChange={(e) => setActiveTextColor(e.target.value)}
                  className="w-6 h-6 rounded-md bg-transparent border-none cursor-pointer"
                />
                <input
                  type="text"
                  value={displayTextColor}
                  onChange={(e) => setActiveTextColor(e.target.value)}
                  className="w-full bg-transparent text-xs text-fg focus:outline-none uppercase font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Stroke Color</label>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-surface-muted border border-line ">
                <input
                  type="color"
                  value={strokeColor}
                  onChange={(e) => setStrokeColor(e.target.value)}
                  className="w-6 h-6 rounded-md bg-transparent border-none cursor-pointer"
                />
                <input
                  type="text"
                  value={strokeColor}
                  onChange={(e) => setStrokeColor(e.target.value)}
                  className="w-full bg-transparent text-xs text-fg focus:outline-none uppercase font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Text</label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors font-mono"
                placeholder="Hello!"
              />
            </div>
          </div>

          {/* Row 2: Toggles - Flex, Alpha, Stroke */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-line ">
            <label className="flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line cursor-pointer hover:bg-canvas-subtle transition-colors">
              <span className="text-xs font-medium text-fg ">Flex</span>
              <input
                type="checkbox"
                checked={flex}
                onChange={(e) => setFlex(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 accent-purple-600 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line cursor-pointer hover:bg-canvas-subtle transition-colors">
              <span className="text-xs font-medium text-fg ">Alpha</span>
              <input
                type="checkbox"
                checked={alpha}
                onChange={(e) => setAlpha(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 accent-purple-600 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line cursor-pointer hover:bg-canvas-subtle transition-colors">
              <span className="text-xs font-medium text-fg ">Stroke</span>
              <input
                type="checkbox"
                checked={stroke}
                onChange={(e) => setStroke(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 accent-purple-600 cursor-pointer"
              />
            </label>
          </div>

          {/* Row 3: Toggles - Width, Weight, Italic */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line cursor-pointer hover:bg-canvas-subtle transition-colors">
              <span className="text-xs font-medium text-fg ">Width</span>
              <input
                type="checkbox"
                checked={width}
                onChange={(e) => setWidth(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 accent-purple-600 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line cursor-pointer hover:bg-canvas-subtle transition-colors">
              <span className="text-xs font-medium text-fg ">Weight</span>
              <input
                type="checkbox"
                checked={weight}
                onChange={(e) => setWeight(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 accent-purple-600 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line cursor-pointer hover:bg-canvas-subtle transition-colors">
              <span className="text-xs font-medium text-fg ">Italic</span>
              <input
                type="checkbox"
                checked={italic}
                onChange={(e) => setItalic(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 accent-purple-600 cursor-pointer"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
};

export default VariableFontHoverText;

