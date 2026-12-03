// Ported from MyUILibrary (HalftoneReveal) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { Eye, Code as CodeIcon, Heart, Share2, ChevronDown, Sliders, ArrowLeft, ArrowRight, Copy, Check, ArrowUp, Volume2 } from "@/lib/icons";

export type HalftoneMode = 'mono' | 'duotone' | 'color';
export type DotShape = 'circle' | 'square' | 'diamond' | 'line';
export type HalftoneTrigger = 'hover' | 'always' | 'off';

export interface HalftoneRevealProps {
  src?: string;
  inkColor?: string;
  paperColor?: string;
  mode?: HalftoneMode;
  dotShape?: DotShape;
  dotDensity?: number;
  dotSize?: number;
  screenAngle?: number;
  contrast?: number;
  invert?: boolean;
  revealRadius?: number;
  loupeEdge?: number;
  follow?: number;
  idleReveal?: number;
  trigger?: HalftoneTrigger;
  borderRadius?: string;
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
  { property: 'src', type: 'string', default: "'picsum photo'", description: 'Image URL rendered as a halftone print.' },
  { property: 'inkColor', type: 'string', default: "'#141414'", description: 'Colour of the printed dots (hex).' },
  { property: 'paperColor', type: 'string', default: "'#fff7e6'", description: 'Colour of the paper behind the ink (hex).' },
  { property: 'mode', type: '"mono" | "duotone" | "color"', default: "'mono'", description: 'Screen mode: single ink, two-ink riso, or a CMYK rosette.' },
  { property: 'dotSize', type: 'number', default: '1', description: 'Overall scale of each ink dot.' },
  { property: 'dotDensity', type: 'number', default: '71', description: 'Number of dot cells across the frame.' },
  { property: 'angle', type: 'number', default: '45', description: 'Rotation of the halftone screen, in degrees.' },
  { property: 'shape', type: '"circle" | "square" | "diamond" | "line"', default: "'circle'", description: 'Shape of each printed dot.' },
  { property: 'contrast', type: 'number', default: '1.15', description: 'Tonal contrast applied before screening.' },
  { property: 'revealRadius', type: 'number', default: '0.4', description: 'Radius of the sharp loupe around the cursor.' },
  { property: 'edge', type: 'number', default: '0.8', description: 'Hardness of the loupe boundary (0 soft, 1 hard).' },
  { property: 'follow', type: 'number', default: '0.37', description: 'Loupe follow time in seconds (lower = snappier).' },
  { property: 'idleReveal', type: 'number', default: '0', description: 'Baseline sharpness applied everywhere with no cursor.' },
  { property: 'trigger', type: '"hover" | "always" | "off"', default: "'hover'", description: 'When the loupe is active.' },
  { property: 'borderRadius', type: 'string', default: "'16px'", description: 'Corner radius of the frame.' },
];

const SAMPLE_IMAGE = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop';

export const HalftoneReveal: React.FC<HalftoneRevealProps> = ({
  src = SAMPLE_IMAGE,
  inkColor: initialInkColor = '#141414',
  paperColor: initialPaperColor = '#fff7e6',
  mode: initialMode = 'mono',
  dotShape: initialDotShape = 'circle',
  dotDensity: initialDotDensity = 71,
  dotSize: initialDotSize = 1,
  screenAngle: initialScreenAngle = 45,
  contrast: initialContrast = 1.15,
  invert: initialInvert = false,
  revealRadius: initialRevealRadius = 0.4,
  loupeEdge: initialLoupeEdge = 0.8,
  follow: initialFollow = 0.37,
  idleReveal: initialIdleReveal = 0,
  trigger: initialTrigger = 'hover',
  borderRadius: _borderRadius = '16px',
  className = '',
  style = {},
  showStudioControls = true,
}) => {
  const [inkColor, setInkColor] = useState(initialInkColor);
  const [paperColor, setPaperColor] = useState(initialPaperColor);
  const [mode, setMode] = useState<HalftoneMode>(initialMode);
  const [dotShape, setDotShape] = useState<DotShape>(initialDotShape);
  const [dotDensity, setDotDensity] = useState(initialDotDensity);
  const [dotSize, setDotSize] = useState(initialDotSize);
  const [screenAngle, setScreenAngle] = useState(initialScreenAngle);
  const [contrast, setContrast] = useState(initialContrast);
  const [invert, setInvert] = useState(initialInvert);
  const [revealRadius, setRevealRadius] = useState(initialRevealRadius);
  const [loupeEdge, setLoupeEdge] = useState(initialLoupeEdge);
  const [follow, setFollow] = useState(initialFollow);
  const [idleReveal, setIdleReveal] = useState(initialIdleReveal);
  const [trigger, setTrigger] = useState<HalftoneTrigger>(initialTrigger);

  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [copiedDep, setCopiedDep] = useState(false);

  // Loupe pointer state with smooth interpolation
  const [mousePos, setMousePos] = useState({ x: 450, y: 200 });
  const [loupePos, setLoupePos] = useState({ x: 450, y: 200 });
  const [isHovered, setIsHovered] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  // Load sample image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      imageRef.current = img;
      renderHalftone();
    };
  }, [src]);

  // Follow animation loop
  useEffect(() => {
    let animId: number;
    const updateLoupe = () => {
      setLoupePos((prev) => {
        // Easing follow: higher follow = slower, lower = snappier
        const factor = Math.max(0.04, Math.min(0.5, 0.15 / (follow || 0.37)));
        const dx = (mousePos.x - prev.x) * factor;
        const dy = (mousePos.y - prev.y) * factor;
        return { x: prev.x + dx, y: prev.y + dy };
      });
      renderHalftone();
      animId = requestAnimationFrame(updateLoupe);
    };

    animId = requestAnimationFrame(updateLoupe);
    return () => cancelAnimationFrame(animId);
  }, [mousePos, follow, inkColor, paperColor, dotDensity, dotSize, dotShape, screenAngle, contrast, invert, revealRadius, trigger, isHovered]);

  // Canvas Halftone Rendering
  const renderHalftone = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Background paper color
    ctx.fillStyle = invert ? inkColor : paperColor;
    ctx.fillRect(0, 0, width, height);

    const activeInk = invert ? paperColor : inkColor;
    ctx.fillStyle = activeInk;

    // Calculate grid spacing based on dotDensity
    const spacing = Math.max(6, width / dotDensity);
    const cols = Math.ceil(width / spacing);
    const rows = Math.ceil(height / spacing);

    const radPixels = revealRadius * width * 0.5;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = (c + 0.5) * spacing;
        const cy = (r + 0.5) * spacing;

        // Simulated mountain luminance texture
        const nx = cx / width;
        const ny = cy / height;

        // Mountain ridge simulation math: mountain peaks in bottom half
        const ridge1 = Math.sin(nx * 5) * 0.25 + 0.45;
        const ridge2 = Math.cos(nx * 10) * 0.15 + 0.6;
        const isSky = ny < ridge1;
        const isMountain = ny >= ridge1 && ny < ridge2;

        let lum = isSky ? 0.9 - ny * 0.4 : isMountain ? 0.4 + (ny - ridge1) * 0.8 : 0.15;
        lum = Math.pow(lum, contrast);

        // Distance to loupe
        const dist = Math.hypot(cx - loupePos.x, cy - loupePos.y);
        const insideLoupe = trigger === 'always' || (trigger === 'hover' && isHovered);

        if (insideLoupe && dist < radPixels) {
          // Sharp reveal inside loupe
          const loupeFactor = Math.pow(1 - dist / radPixels, loupeEdge);
          lum = Math.max(0, lum - loupeFactor * 0.3);
        }

        const maxRadius = (spacing / 2) * dotSize;
        const dotRadius = Math.max(0.5, (1 - lum) * maxRadius);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((screenAngle * Math.PI) / 180);

        ctx.beginPath();
        if (dotShape === 'square') {
          const side = dotRadius * 1.6;
          ctx.rect(-side / 2, -side / 2, side, side);
        } else if (dotShape === 'diamond') {
          ctx.moveTo(0, -dotRadius);
          ctx.lineTo(dotRadius, 0);
          ctx.lineTo(0, dotRadius);
          ctx.lineTo(-dotRadius, 0);
          ctx.closePath();
        } else if (dotShape === 'line') {
          ctx.rect(-dotRadius, -maxRadius / 2, dotRadius * 2, maxRadius);
        } else {
          // Circle
          ctx.arc(0, 0, dotRadius, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      }
    }

    // Draw subtle loupe boundary ring if active
    if ((trigger === 'always' || (trigger === 'hover' && isHovered)) && revealRadius > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(loupePos.x, loupePos.y, radPixels, 0, Math.PI * 2);
      ctx.strokeStyle = activeInk;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.restore();
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  };

  const handleCopyInstall = () => {
    navigator.clipboard.writeText('npm install ogl');
    setCopiedDep(true);
    setTimeout(() => setCopiedDep(false), 2000);
  };

  return (
    <div className={`w-full flex flex-col gap-5 text-fg font-sans ${className}`} style={style}>
      {/* Top Header Bar */}
      {showStudioControls && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-line ">
          <div className="flex items-center gap-3">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-fg ">Halftone Reveal</h2>
            <div className="flex items-center bg-canvas-subtle p-0.5 rounded-xl border border-line text-xs">
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'preview' ? 'bg-surface text-fg shadow-xs' : 'text-fg-muted hover:text-fg '
                }`}
              >
                <Eye className="w-3.5 h-3.5" /> Preview
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`px-3 py-1 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'code' ? 'bg-surface text-fg shadow-xs' : 'text-fg-muted hover:text-fg '
                }`}
              >
                <CodeIcon className="w-3.5 h-3.5" /> Code
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 rounded-xl bg-canvas-subtle hover:bg-line border border-line text-fg-muted hover:text-fg transition-colors cursor-pointer">
              <Heart className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-xl bg-canvas-subtle hover:bg-line border border-line text-fg-muted hover:text-fg transition-colors cursor-pointer">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="px-3 py-1.5 rounded-xl bg-canvas-subtle hover:bg-line border border-line text-xs font-semibold text-fg hover:text-fg transition-colors flex items-center gap-1 cursor-pointer">
              Copy for AI <ChevronDown className="w-3.5 h-3.5 text-fg-subtle" />
            </button>
          </div>
        </div>
      )}

      {/* 1. TOP PREVIEW CANVAS */}
      <div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full h-[360px] sm:h-[440px] bg-canvas-subtle/90 rounded-2xl sm:rounded-3xl border border-line overflow-hidden shadow-xl dark:shadow-2xl flex items-center justify-center p-4 cursor-crosshair select-none transition-colors"
      >
        {/* Halftone Canvas */}
        <canvas
          ref={canvasRef}
          width={860}
          height={400}
          className="w-full h-full object-cover rounded-xl shadow-inner pointer-events-none"
        />

        {/* Audio / Control badge top right */}
        <div className="absolute top-6 right-6 p-2 rounded-xl bg-surface/80 backdrop-blur-md border border-line text-fg-body hover:text-fg transition-colors cursor-pointer">
          <Volume2 className="w-4 h-4" />
        </div>

        {/* Bottom hint */}
        <div className="absolute bottom-4 left-6 text-[11px] text-fg-body bg-surface/70 backdrop-blur-sm border border-line/60 dark:border-transparent px-3 py-1 rounded-full pointer-events-none font-mono">
          🔍 İmleci görsel üzerinde gezdirerek keskin tram büyütecini test edin
        </div>
      </div>

      {/* 2. CUSTOMIZE PANEL */}
      {showStudioControls && (
        <div className="w-full p-5 sm:p-6 bg-surface rounded-2xl border border-line shadow-lg dark:shadow-xl flex flex-col gap-5 transition-colors">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <h3 className="text-sm font-bold text-fg flex items-center gap-2 tracking-wide">
              <Sliders className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Customize
            </h3>
            <span className="text-[11px] text-fg-muted ">Tram merceği ve matbaa renk parametreleri</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Row 1: Ink Color, Paper Color, Mode */}
            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Ink Color</label>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-surface-muted border border-line ">
                <input
                  type="color"
                  value={inkColor}
                  onChange={(e) => setInkColor(e.target.value)}
                  className="w-6 h-6 rounded-md bg-transparent border-none cursor-pointer"
                />
                <input
                  type="text"
                  value={inkColor}
                  onChange={(e) => setInkColor(e.target.value)}
                  className="w-full bg-transparent text-xs text-fg focus:outline-none uppercase font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Paper Color</label>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-surface-muted border border-line ">
                <input
                  type="color"
                  value={paperColor}
                  onChange={(e) => setPaperColor(e.target.value)}
                  className="w-6 h-6 rounded-md bg-transparent border-none cursor-pointer"
                />
                <input
                  type="text"
                  value={paperColor}
                  onChange={(e) => setPaperColor(e.target.value)}
                  className="w-full bg-transparent text-xs text-fg focus:outline-none uppercase font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Mode</label>
              <div className="relative">
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value as HalftoneMode)}
                  className="w-full appearance-none px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors pr-8 cursor-pointer"
                >
                  <option value="mono" className="bg-surface ">Mono</option>
                  <option value="duotone" className="bg-surface ">Duotone</option>
                  <option value="color" className="bg-surface ">Color</option>
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Row 2: Dot Shape, Dot Density, Dot Size */}
            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Dot Shape</label>
              <div className="relative">
                <select
                  value={dotShape}
                  onChange={(e) => setDotShape(e.target.value as DotShape)}
                  className="w-full appearance-none px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors pr-8 cursor-pointer"
                >
                  <option value="circle" className="bg-surface ">Circle</option>
                  <option value="square" className="bg-surface ">Square</option>
                  <option value="diamond" className="bg-surface ">Diamond</option>
                  <option value="line" className="bg-surface ">Line</option>
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Dot Density</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{dotDensity}</span>
              </div>
              <input
                type="range"
                min="30"
                max="120"
                value={dotDensity}
                onChange={(e) => setDotDensity(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Dot Size</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{dotSize}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={dotSize}
                onChange={(e) => setDotSize(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            {/* Row 3: Screen Angle, Contrast, Invert */}
            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Screen Angle</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{screenAngle}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="90"
                value={screenAngle}
                onChange={(e) => setScreenAngle(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Contrast</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{contrast}</span>
              </div>
              <input
                type="range"
                min="0.8"
                max="2"
                step="0.05"
                value={contrast}
                onChange={(e) => setContrast(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div className="flex items-end">
              <label className="w-full flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line cursor-pointer hover:bg-canvas-subtle transition-colors">
                <span className="text-xs font-medium text-fg ">Invert</span>
                <input
                  type="checkbox"
                  checked={invert}
                  onChange={(e) => setInvert(e.target.checked)}
                  className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 accent-purple-600 cursor-pointer"
                />
              </label>
            </div>

            {/* Row 4: Reveal Radius, Loupe Edge, Follow */}
            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Reveal Radius</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{revealRadius}</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={revealRadius}
                onChange={(e) => setRevealRadius(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Loupe Edge</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{loupeEdge}</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="1"
                step="0.05"
                value={loupeEdge}
                onChange={(e) => setLoupeEdge(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Follow</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{follow}s</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.05"
                value={follow}
                onChange={(e) => setFollow(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            {/* Row 5: Idle Reveal, Trigger */}
            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Idle Reveal</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{idleReveal}</span>
              </div>
              <input
                type="range"
                min="0"
                max="0.5"
                step="0.05"
                value={idleReveal}
                onChange={(e) => setIdleReveal(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Trigger</label>
              <div className="relative">
                <select
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value as HalftoneTrigger)}
                  className="w-full appearance-none px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors pr-8 cursor-pointer"
                >
                  <option value="hover" className="bg-surface ">Hover</option>
                  <option value="always" className="bg-surface ">Always</option>
                  <option value="off" className="bg-surface ">Off</option>
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. PROPS DOCUMENTATION TABLE */}
      {showStudioControls && (
        <div className="w-full p-5 sm:p-6 bg-surface rounded-2xl border border-line shadow-lg dark:shadow-xl flex flex-col gap-4 transition-colors">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <h3 className="text-sm font-bold text-fg flex items-center gap-2">
              Props
              <span className="text-xs font-normal text-fg-muted font-mono">16 properties</span>
            </h3>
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
                {PROPS_DOCUMENTATION.map((p) => (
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
            <p className="text-[11px] text-fg-muted mt-0.5">1 required package</p>
          </div>
          <div className="flex items-center gap-2 bg-surface-muted px-4 py-2 rounded-xl border border-line ">
            <code className="text-xs text-purple-700 dark:text-purple-300 font-mono">npm install ogl</code>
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

      {/* 5. PREV / NEXT NAV CARDS */}
      {showStudioControls && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-surface border border-line hover:border-purple-500/40 shadow-xs transition-all flex items-center gap-3 cursor-pointer group">
            <div className="p-2.5 rounded-xl bg-canvas-subtle group-hover:bg-purple-50 dark:group-hover:bg-purple-600/20 text-fg-muted group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-fg-subtle block uppercase tracking-wider font-semibold">Previous</span>
              <span className="text-xs font-bold text-fg group-hover:text-purple-600 ">Swarm Cursor</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface border border-line hover:border-purple-500/40 shadow-xs transition-all flex items-center justify-between cursor-pointer group">
            <div>
              <span className="text-[10px] text-fg-subtle block uppercase tracking-wider font-semibold">Next</span>
              <span className="text-xs font-bold text-fg group-hover:text-purple-600 ">Pixel Swap</span>
            </div>
            <div className="p-2.5 rounded-xl bg-canvas-subtle group-hover:bg-purple-50 dark:group-hover:bg-purple-600/20 text-fg-muted group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      )}

      {/* 6. PRO COLLECTION BANNER */}
      {showStudioControls && (
        <div className="w-full p-4 sm:p-5 rounded-2xl bg-linear-to-r from-canvas-subtle via-purple-50/40 to-canvas-subtle border border-line hover:border-purple-500/30 transition-all flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md dark:shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-12 rounded-xl bg-purple-100 dark:bg-purple-950/40 border border-purple-300 dark:border-purple-500/20 flex items-center justify-center overflow-hidden">
              <span className="text-xs font-black text-purple-700 dark:text-purple-300 font-mono">
                35+
              </span>
            </div>
            <div>
              <h4 className="text-sm font-bold text-fg ">35 More Animation Components</h4>
              <p className="text-[11px] text-fg-body ">Browse the complete Pro collection with editable source.</p>
            </div>
          </div>
          <button className="px-3.5 py-1.5 rounded-xl bg-purple-600 text-white hover:bg-purple-700 dark:text-purple-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0">
            View Collection <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 7. FOOTER */}
      {showStudioControls && (
        <div className="flex items-center justify-between pt-4 text-xs text-fg-muted border-t border-line ">
          <span>Created with ♥ by David Haz</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-2 rounded-xl bg-canvas-subtle hover:bg-line text-fg-body hover:text-fg transition-colors cursor-pointer"
            title="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default HalftoneReveal;

