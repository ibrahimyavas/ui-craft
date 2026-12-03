// Ported from MyUILibrary (CurvedLoopingTextRibbon) onto kit tokens.
import * as React from "react";
import { useState, useEffect, useRef, useId } from "react";
import { Copy, Check, Search,  Sliders, ChevronDown } from "@/lib/icons";
import { useTheme } from "@/lib/kit-config";

export type CurveShape = 'wave' | 'circle' | 'infinity' | 'arch' | 'line';
export type ScrollDirection = 'forward' | 'reverse';

export interface CurvedLoopingTextRibbonProps {
  text?: string;
  shape?: CurveShape;
  path?: string;
  speed?: number;
  direction?: ScrollDirection;
  separator?: string;
  curviness?: number;
  fontSize?: number;
  fontWeight?: number;
  letterSpacing?: number;
  uppercase?: boolean;
  color?: string;
  ribbon?: boolean;
  ribbonColor?: string;
  ribbonWidth?: number;
  pauseOnHover?: boolean;
  className?: string;
  style?: React.CSSProperties;
  showStudioControls?: boolean;
}

interface PropDoc {
  property: string;
  type: string;
  default: string;
  description: string;
}

const PROPS_DOCUMENTATION: PropDoc[] = [
  { property: 'text', type: 'string', default: "'React ✦ Bits'", description: 'The phrase repeated along the curve.' },
  { property: 'shape', type: '"wave" | "circle" | "infinity" | "arch" | "line"', default: "'wave'", description: 'Built-in curve the text flows along.' },
  { property: 'path', type: 'string', default: 'undefined', description: 'Custom SVG path data, drawn in a 1200x400 viewBox. Overrides shape when provided.' },
  { property: 'speed', type: 'number', default: '90', description: 'Travel speed along the path, in units per second.' },
  { property: 'direction', type: '"forward" | "reverse"', default: "'forward'", description: 'Direction the text scrolls around the curve.' },
  { property: 'separator', type: 'string', default: "'✦'", description: 'Glyph placed between each repetition.' },
  { property: 'curviness', type: 'number', default: '90', description: 'Amplitude of the wave, or the radius of the closed shapes.' },
  { property: 'fontSize', type: 'number', default: '46', description: 'Font size of the looping text.' },
  { property: 'fontWeight', type: 'number', default: '800', description: 'Font weight of the looping text.' },
  { property: 'letterSpacing', type: 'number', default: '2', description: 'Extra tracking between letters in pixels.' },
  { property: 'uppercase', type: 'boolean', default: 'true', description: 'Renders the phrase in uppercase.' },
  { property: 'color', type: 'string', default: "'#ffffff'", description: 'Fill color of the text.' },
  { property: 'ribbon', type: 'boolean', default: 'true', description: 'Draws a solid band behind the text along the path.' },
  { property: 'ribbonColor', type: 'string', default: "'#5227ff'", description: 'Solid fill or stroke color of the ribbon band.' },
  { property: 'ribbonWidth', type: 'number', default: '86', description: 'Thickness of the band behind the text in px.' },
  { property: 'pauseOnHover', type: 'boolean', default: 'true', description: 'Pauses the loop while the pointer is over it.' },
  { property: 'className', type: 'string', default: "''", description: 'Additional CSS classes for the wrapper.' },
  { property: 'style', type: 'object', default: '{}', description: 'Inline styles for the wrapper.' },
];

export const CurvedLoopingTextRibbon: React.FC<CurvedLoopingTextRibbonProps> = ({
  text: initialText = 'React ✦ Bits',
  shape: initialShape = 'wave',
  path: customPath,
  speed: initialSpeed = 90,
  direction: initialDirection = 'forward',
  separator: initialSeparator = '✦',
  curviness: initialCurviness = 90,
  fontSize: initialFontSize = 46,
  fontWeight: initialFontWeight = 800,
  letterSpacing: initialLetterSpacing = 2,
  uppercase: initialUppercase = true,
  color: initialColor,
  ribbon: initialRibbon = true,
  ribbonColor: initialRibbonColor = '#5227ff',
  ribbonWidth: initialRibbonWidth = 86,
  pauseOnHover: initialPauseOnHover = true,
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

  const defaultTextColor = initialColor || (initialRibbon ? '#ffffff' : (theme === 'dark' ? '#ffffff' : '#0f172a'));

  // Live state
  const [text, setText] = useState(initialText);
  const [separator, setSeparator] = useState(initialSeparator);
  const [shape, setShape] = useState<CurveShape>(initialShape);
  const [direction, setDirection] = useState<ScrollDirection>(initialDirection);
  const [textColor, setTextColor] = useState(defaultTextColor);
  const [ribbonColor, setRibbonColor] = useState(initialRibbonColor);
  const [hasRibbon, setHasRibbon] = useState(initialRibbon);
  const [isUppercase, setIsUppercase] = useState(initialUppercase);
  const [pauseOnHover, setPauseOnHover] = useState(initialPauseOnHover);
  const [speed, setSpeed] = useState(initialSpeed);
  const [curviness, setCurviness] = useState(initialCurviness);
  const [ribbonWidth, setRibbonWidth] = useState(initialRibbonWidth);
  const [fontSize, setFontSize] = useState(initialFontSize);
  const [fontWeight, setFontWeight] = useState(initialFontWeight);
  const [letterSpacing, setLetterSpacing] = useState(initialLetterSpacing);

  const [isHovered, setIsHovered] = useState(false);
  const [copiedDep, setCopiedDep] = useState(false);
  const [searchProps, setSearchProps] = useState('');

  const pathId = useId().replace(/:/g, '_');
  const [offset, setOffset] = useState(0);
  const animRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  // Generate path data based on shape and curviness
  const getSvgPath = (): string => {
    if (customPath) return customPath;

    // ViewBox: 1200 x 400
    const amp = curviness * 1.5; // amplitude
    switch (shape) {
      case 'circle': {
        const cx = 600;
        const cy = 200;
        const r = Math.max(70, Math.min(170, curviness * 1.6));
        return `M ${cx - r}, ${cy} a ${r},${r} 0 1,0 ${r * 2},0 a ${r},${r} 0 1,0 -${r * 2},0`;
      }
      case 'infinity': {
        // Smooth figure 8 / lemniscate
        const cx = 600;
        const cy = 200;
        const w = 320;
        const h = Math.max(50, curviness * 1.1);
        return `M ${cx},${cy} C ${cx + w / 2},${cy - h} ${cx + w},${cy - h / 2} ${cx + w},${cy} C ${cx + w},${cy + h / 2} ${cx + w / 2},${cy + h} ${cx},${cy} C ${cx - w / 2},${cy - h} ${cx - w},${cy - h / 2} ${cx - w},${cy} C ${cx - w},${cy + h / 2} ${cx - w / 2},${cy + h} ${cx},${cy}`;
      }
      case 'arch': {
        const topY = Math.max(40, 260 - amp);
        return `M -100, 360 Q 600, ${topY} 1300, 360`;
      }
      case 'line': {
        return `M -100, 200 L 1300, 200`;
      }
      case 'wave':
      default: {
        // Sinusoidal flowing ribbon across the screen
        const midY = 200;
        const p1Y = midY - amp;
        const p2Y = midY + amp;
        return `M -200,${midY} C 150,${p1Y} 350,${p2Y} 600,${midY} C 850,${p1Y} 1050,${p2Y} 1400,${midY}`;
      }
    }
  };

  // Continuous animation loop
  useEffect(() => {
    const animate = (time: number) => {
      const delta = (time - lastTimeRef.current) / 1000;
      lastTimeRef.current = time;

      if (!(isHovered && pauseOnHover)) {
        const dirFactor = direction === 'forward' ? 1 : -1;
        // Travel speed: scaled so speed=90 produces visually appealing velocity
        const step = (speed * 0.05 * dirFactor * delta);
        setOffset((prev) => {
          let next = prev + step;
          if (next > 100) next -= 100;
          if (next < -100) next += 100;
          return next;
        });
      }

      animRef.current = requestAnimationFrame(animate);
    };

    lastTimeRef.current = performance.now();
    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [speed, direction, isHovered, pauseOnHover]);

  // Repeated phrase text along the ribbon
  const rawPhrase = `${text.trim()} ${separator} `;
  const phrase = isUppercase ? rawPhrase.toUpperCase() : rawPhrase;
  // Repeat enough times to loop seamlessly along the SVG curve
  const repeatedText = phrase.repeat(16);

  const handleCopyInstall = () => {
    navigator.clipboard.writeText('npm install gsap');
    setCopiedDep(true);
    setTimeout(() => setCopiedDep(false), 2000);
  };

  const filteredProps = PROPS_DOCUMENTATION.filter((p) =>
    p.property.toLowerCase().includes(searchProps.toLowerCase()) ||
    p.description.toLowerCase().includes(searchProps.toLowerCase())
  );

  return (
    <div className={`w-full flex flex-col gap-6 text-fg font-sans ${className}`} style={style}>
      {/* 1. TOP PREVIEW CANVAS */}
      <div
        className="relative w-full h-[360px] sm:h-[420px] bg-canvas-subtle/90 rounded-2xl sm:rounded-3xl border border-line overflow-hidden shadow-xl dark:shadow-2xl flex items-center justify-center select-none transition-colors"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Subtle background glow effect */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none blur-3xl transition-colors duration-700"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${ribbonColor} 0%, transparent 60%)`,
          }}
        />

        {/* SVG Curve & Ribbon Canvas */}
        <svg
          viewBox="0 0 1200 400"
          className="w-full h-full object-contain pointer-events-none"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <path id={`curve_${pathId}`} d={getSvgPath()} fill="none" />
          </defs>

          {/* Solid Ribbon Band behind text */}
          {hasRibbon && (
            <use
              href={`#curve_${pathId}`}
              stroke={ribbonColor}
              strokeWidth={ribbonWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              className="transition-all duration-300"
            />
          )}

          {/* Looping Text Path */}
          <text
            fill={textColor}
            style={{
              fontSize: `${fontSize}px`,
              fontWeight,
              letterSpacing: `${letterSpacing}px`,
              dominantBaseline: 'central',
            }}
            className="transition-all duration-150"
          >
            <textPath
              href={`#curve_${pathId}`}
              startOffset={`${offset}%`}
              textAnchor="start"
            >
              {repeatedText}
            </textPath>
          </text>
        </svg>

        {/* Live Hover Status Badge */}
        {pauseOnHover && isHovered && (
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-surface/80 backdrop-blur-md border border-line text-[11px] font-semibold text-purple-700 dark:text-purple-300 flex items-center gap-1.5 animate-fade-in shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 dark:bg-purple-400 animate-pulse" />
            Paused on hover
          </div>
        )}
      </div>

      {/* 2. CUSTOMIZE PANEL */}
      {showStudioControls && (
        <div className="w-full p-5 sm:p-6 bg-surface rounded-2xl border border-line shadow-lg dark:shadow-xl flex flex-col gap-5 transition-colors">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <h3 className="text-sm font-bold text-fg flex items-center gap-2 tracking-wide">
              <Sliders className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Customize
            </h3>
            <span className="text-[11px] text-fg-muted ">Canlı interaktif ayarlar</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Row 1 */}
            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Text</label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="React ✦ Bits"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Separator</label>
              <input
                type="text"
                value={separator}
                onChange={(e) => setSeparator(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="✦"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Shape</label>
              <div className="relative">
                <select
                  value={shape}
                  onChange={(e) => setShape(e.target.value as CurveShape)}
                  className="w-full appearance-none px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors pr-8 cursor-pointer"
                >
                  <option value="wave" className="bg-surface ">Wave</option>
                  <option value="circle" className="bg-surface ">Circle</option>
                  <option value="infinity" className="bg-surface ">Infinity</option>
                  <option value="arch" className="bg-surface ">Arch</option>
                  <option value="line" className="bg-surface ">Line</option>
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Row 2 */}
            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Direction</label>
              <div className="relative">
                <select
                  value={direction}
                  onChange={(e) => setDirection(e.target.value as ScrollDirection)}
                  className="w-full appearance-none px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors pr-8 cursor-pointer"
                >
                  <option value="forward" className="bg-surface ">Forward</option>
                  <option value="reverse" className="bg-surface ">Reverse</option>
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Text Color</label>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-surface-muted border border-line ">
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  className="w-6 h-6 rounded-md bg-transparent border-none cursor-pointer"
                />
                <input
                  type="text"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  className="w-full bg-transparent text-xs text-fg focus:outline-none uppercase font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Ribbon Color</label>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-surface-muted border border-line ">
                <input
                  type="color"
                  value={ribbonColor}
                  onChange={(e) => setRibbonColor(e.target.value)}
                  className="w-6 h-6 rounded-md bg-transparent border-none cursor-pointer"
                />
                <input
                  type="text"
                  value={ribbonColor}
                  onChange={(e) => setRibbonColor(e.target.value)}
                  className="w-full bg-transparent text-xs text-fg focus:outline-none uppercase font-mono"
                />
              </div>
            </div>
          </div>

          {/* Row 3: Toggle Switches */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-line ">
            <label className="flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line cursor-pointer hover:bg-canvas-subtle transition-colors">
              <span className="text-xs font-medium text-fg ">Ribbon</span>
              <input
                type="checkbox"
                checked={hasRibbon}
                onChange={(e) => setHasRibbon(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 accent-purple-600 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line cursor-pointer hover:bg-canvas-subtle transition-colors">
              <span className="text-xs font-medium text-fg ">Uppercase</span>
              <input
                type="checkbox"
                checked={isUppercase}
                onChange={(e) => setIsUppercase(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 accent-purple-600 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line cursor-pointer hover:bg-canvas-subtle transition-colors">
              <span className="text-xs font-medium text-fg ">Pause On Hover</span>
              <input
                type="checkbox"
                checked={pauseOnHover}
                onChange={(e) => setPauseOnHover(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 accent-purple-600 cursor-pointer"
              />
            </label>
          </div>

          {/* Row 4: Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Speed</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{speed}</span>
              </div>
              <input
                type="range"
                min="10"
                max="240"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Curviness</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{curviness}</span>
              </div>
              <input
                type="range"
                min="10"
                max="160"
                value={curviness}
                onChange={(e) => setCurviness(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Ribbon Width</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{ribbonWidth}px</span>
              </div>
              <input
                type="range"
                min="30"
                max="160"
                value={ribbonWidth}
                onChange={(e) => setRibbonWidth(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>
          </div>

          {/* Row 5: Typography Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Font Size</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{fontSize}px</span>
              </div>
              <input
                type="range"
                min="18"
                max="72"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Font Weight</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{fontWeight}</span>
              </div>
              <input
                type="range"
                min="300"
                max="900"
                step="100"
                value={fontWeight}
                onChange={(e) => setFontWeight(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Letter Spacing</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{letterSpacing}px</span>
              </div>
              <input
                type="range"
                min="-2"
                max="12"
                value={letterSpacing}
                onChange={(e) => setLetterSpacing(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. PROPS DOCUMENTATION TABLE */}
      {showStudioControls && (
        <div className="w-full p-5 sm:p-6 bg-surface rounded-2xl border border-line shadow-lg dark:shadow-xl flex flex-col gap-4 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-3">
            <div>
              <h3 className="text-sm font-bold text-fg flex items-center gap-2">
                Props
                <span className="text-xs font-normal text-fg-muted font-mono">18 properties</span>
              </h3>
            </div>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-fg-subtle absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search..."
                value={searchProps}
                onChange={(e) => setSearchProps(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs rounded-xl bg-surface-muted border border-line text-fg placeholder:text-fg-subtle focus:outline-none focus:border-purple-500 w-full sm:w-48"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-line text-fg-body text-[11px] font-semibold uppercase tracking-wider">
                  <th className="py-2.5 px-3">Property</th>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Default</th>
                  <th className="py-2.5 px-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line font-mono">
                {filteredProps.map((p) => (
                  <tr key={p.property} className="hover:bg-surface-muted transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-purple-700 dark:text-purple-300">{p.property}</td>
                    <td className="py-2.5 px-3 text-fg-body ">{p.type}</td>
                    <td className="py-2.5 px-3 text-amber-700 dark:text-amber-200/90">{p.default}</td>
                    <td className="py-2.5 px-3 font-sans text-fg-body max-w-md">{p.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. DEPENDENCIES BOX */}
      {showStudioControls && (
        <div className="w-full p-5 sm:p-6 bg-surface rounded-2xl border border-line shadow-lg dark:shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors">
          <div>
            <h4 className="text-xs font-bold text-fg ">Dependencies</h4>
            <p className="text-[11px] text-fg-muted mt-0.5">1 required package (optional for custom ticker engines)</p>
          </div>
          <div className="flex items-center gap-2 bg-surface-muted px-4 py-2 rounded-xl border border-line ">
            <code className="text-xs text-purple-700 dark:text-purple-300 font-mono">npm install gsap</code>
            <button
              onClick={handleCopyInstall}
              className="ml-2 p-1.5 rounded-lg text-fg-muted hover:text-fg hover:bg-line transition-colors cursor-pointer"
              title="Copy to clipboard"
            >
              {copiedDep ? <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CurvedLoopingTextRibbon;
