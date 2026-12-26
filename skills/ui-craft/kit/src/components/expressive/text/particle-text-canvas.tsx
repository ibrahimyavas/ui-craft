// Ported from MyUILibrary (ParticleTextCanvas) onto kit tokens.
import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { Copy, Check, Search, RotateCw, Sliders, ChevronDown } from "@/lib/icons";
import { useTheme } from "@/lib/kit-config";

export interface ParticleTextCanvasProps {
  text?: string;
  trigger?: 'mount' | 'view' | 'hover';
  weight?: number;
  color?: string;
  highlight?: string;
  particleSize?: number;
  density?: number;
  scatter?: number;
  gather?: number;
  stagger?: number;
  repelStrength?: number;
  repelRadius?: number;
  idleDrift?: number;
  glow?: boolean;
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
  { property: 'text', type: 'string', default: "'Future Interfaces'", description: 'The text string rendered as interactive luminous particle matrix.' },
  { property: 'trigger', type: '"mount" | "view" | "hover"', default: "'mount'", description: 'When the particle explosion or assembly is triggered.' },
  { property: 'weight', type: 'number', default: '800', description: 'Font weight used when sampling text pixels.' },
  { property: 'color', type: 'string', default: "'#f8fafc'", description: 'Primary particle fill color.' },
  { property: 'highlight', type: 'string', default: "'#8b5cf6'", description: 'Secondary electric accent particle color.' },
  { property: 'particleSize', type: 'number', default: '2.2', description: 'Radius of each particle dot in pixels.' },
  { property: 'density', type: 'number', default: '4', description: 'Pixel sampling step interval (lower = higher density).' },
  { property: 'scatter', type: 'number', default: '190', description: 'Maximum dispersion distance when particles explode on reset.' },
  { property: 'gather', type: 'number', default: '1600', description: 'Duration in ms for particles to coalesce into letter shapes.' },
  { property: 'stagger', type: 'number', default: '420', description: 'Stagger delay across characters as particles lock in.' },
  { property: 'repelStrength', type: 'number', default: '42', description: 'Force with which the mouse cursor pushes particles.' },
  { property: 'repelRadius', type: 'number', default: '120', description: 'Interactive radius of cursor repulsion in pixels.' },
  { property: 'idleDrift', type: 'number', default: '0.8', description: 'Subtle organic floating motion when mouse is idle.' },
  { property: 'glow', type: 'boolean', default: 'false', description: 'Enables canvas shadow blur for neon luminous glow.' },
  { property: 'className', type: 'string', default: "''", description: 'Additional CSS class names.' },
  { property: 'style', type: 'object', default: '{}', description: 'Inline styles for the container.' },
];

interface Particle {
  originX: number;
  originY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  isHighlight: boolean;
  phase: number;
  charIndex: number;
}

export const ParticleTextCanvas: React.FC<ParticleTextCanvasProps> = ({
  text: initialText = 'Future Interfaces',
  trigger: initialTrigger = 'mount',
  weight: initialWeight = 800,
  color: initialColor,
  highlight: initialHighlight,
  particleSize: initialParticleSize = 2.2,
  density: initialDensity = 4,
  scatter: initialScatter = 190,
  gather: initialGather = 1600,
  stagger: initialStagger = 420,
  repelStrength: initialRepelStrength = 42,
  repelRadius: initialRepelRadius = 120,
  idleDrift: initialIdleDrift = 0.8,
  glow: initialGlow = false,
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

  const defaultColor = initialColor || (theme === 'dark' ? '#f8fafc' : '#0f172a');
  const defaultHighlight = initialHighlight || (theme === 'dark' ? '#8b5cf6' : '#7c3aed');

  // Live control states
  const [text, setText] = useState(initialText);
  const [trigger, setTrigger] = useState(initialTrigger);
  const [weight, setWeight] = useState(initialWeight);
  const [color, setColor] = useState(defaultColor);
  const [highlight, setHighlight] = useState(defaultHighlight);

  useEffect(() => {
    if (!initialColor) {
      setColor(theme === 'dark' ? '#f8fafc' : '#0f172a');
    }
    if (!initialHighlight) {
      setHighlight(theme === 'dark' ? '#8b5cf6' : '#7c3aed');
    }
  }, [theme, initialColor, initialHighlight]);
  const [particleSize, setParticleSize] = useState(initialParticleSize);
  const [density, setDensity] = useState(initialDensity);
  const [scatter, setScatter] = useState(initialScatter);
  const [gather, setGather] = useState(initialGather);
  const [stagger, setStagger] = useState(initialStagger);
  const [repelStrength, setRepelStrength] = useState(initialRepelStrength);
  const [repelRadius, setRepelRadius] = useState(initialRepelRadius);
  const [idleDrift, setIdleDrift] = useState(initialIdleDrift);
  const [glow, setGlow] = useState(initialGlow);

  const [copiedDep, setCopiedDep] = useState(false);
  const [searchProps, setSearchProps] = useState('');
  const [animTriggerKey, setAnimTriggerKey] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });
  const animFrameRef = useRef<number | null>(null);

  // Re-assemble / Explode particles
  const handleReset = () => {
    setAnimTriggerKey((prev) => prev + 1);
  };

  // Sample particles from text using offscreen canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.parentElement?.clientWidth || 900;
    const height = 360;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Create offscreen canvas for measuring and sampling
    const offCanvas = document.createElement('canvas');
    offCanvas.width = width;
    offCanvas.height = height;
    const offCtx = offCanvas.getContext('2d');
    if (!offCtx) return;

    // Font calculation to fit nicely
    const fontSize = Math.min(width / (text.length * 0.65), 78);
    offCtx.fillStyle = '#ffffff';
    offCtx.font = `${weight} ${fontSize}px ui-sans-serif, system-ui, -apple-system, sans-serif`;
    offCtx.textAlign = 'center';
    offCtx.textBaseline = 'middle';
    offCtx.fillText(text, width / 2, height / 2);

    const imgData = offCtx.getImageData(0, 0, width, height).data;
    const newParticles: Particle[] = [];
    const step = Math.max(2, Math.round(density));

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const index = (y * width + x) * 4;
        const alpha = imgData[index + 3];

        if (alpha > 128) {
          const isHighlight = Math.random() < 0.35; // ~35% highlight purple dots
          const angle = Math.random() * Math.PI * 2;
          const dist = Math.random() * scatter;

          // Initial scattered position
          const startX = x + Math.cos(angle) * dist;
          const startY = y + Math.sin(angle) * dist;

          // Estimate character position for stagger
          const charIndex = Math.floor((x / width) * text.length);

          newParticles.push({
            originX: x,
            originY: y,
            x: startX,
            y: startY,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            isHighlight,
            phase: Math.random() * Math.PI * 2,
            charIndex,
          });
        }
      }
    }

    particlesRef.current = newParticles;
  }, [text, weight, density, scatter, animTriggerKey]);

  // Main physics & rendering animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let startTime = performance.now();

    const render = (time: number) => {
      const elapsed = time - startTime;
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      const particles = particlesRef.current;
      const totalGatherTime = gather;

      // Glow setting
      if (glow) {
        ctx.shadowBlur = particleSize * 3;
        ctx.shadowColor = highlight;
      } else {
        ctx.shadowBlur = 0;
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Stagger assembly
        const charDelay = p.charIndex * (stagger / Math.max(1, text.length));
        const activeElapsed = Math.max(0, elapsed - charDelay);
        const progress = Math.min(1, activeElapsed / totalGatherTime);
        const ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic

        // Idle drift
        const driftX = Math.sin(time * 0.002 + p.phase) * idleDrift;
        const driftY = Math.cos(time * 0.003 + p.phase) * idleDrift;

        const targetX = p.originX + driftX;
        const targetY = p.originY + driftY;

        // Base attraction toward origin
        const dx = targetX - p.x;
        const dy = targetY - p.y;
        p.vx += dx * (0.04 * (ease + 0.1));
        p.vy += dy * (0.04 * (ease + 0.1));

        // Repel from mouse cursor
        if (mouse.x !== null && mouse.y !== null) {
          const mx = p.x - mouse.x;
          const my = p.y - mouse.y;
          const dist = Math.sqrt(mx * mx + my * my);

          if (dist < repelRadius && dist > 0) {
            const force = (1 - dist / repelRadius) * (repelStrength * 0.45);
            p.vx += (mx / dist) * force;
            p.vy += (my / dist) * force;
          }
        }

        // Friction / damping
        p.vx *= 0.85;
        p.vy *= 0.85;

        p.x += p.vx;
        p.y += p.vy;

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, particleSize, 0, Math.PI * 2);
        ctx.fillStyle = p.isHighlight ? highlight : color;
        ctx.fill();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [color, highlight, particleSize, repelRadius, repelStrength, idleDrift, glow, gather, stagger, text.length, animTriggerKey]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: null, y: null };
  };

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
      <div className="relative w-full h-[360px] sm:h-[400px] bg-canvas-subtle/90 rounded-2xl sm:rounded-3xl border border-line overflow-hidden shadow-xl dark:shadow-2xl flex items-center justify-center select-none transition-colors">
        {/* Reset / Re-explode button in top-right */}
        <button
          onClick={handleReset}
          className="absolute top-4 right-4 p-2 rounded-xl bg-surface/80 hover:bg-line border border-line text-fg-body hover:text-fg transition-all cursor-pointer z-20 shadow-xs"
          title="Reset / Re-explode particles"
        >
          <RotateCw className="w-4 h-4 transition-transform active:rotate-180 duration-500" />
        </button>

        {/* Ambient background glow */}
        <div
          className="absolute inset-0 pointer-events-none blur-3xl opacity-20 dark:opacity-25 transition-colors duration-700"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${highlight} 0%, transparent 60%)`,
          }}
        />

        {/* Interactive HTML5 Canvas */}
        <canvas
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="w-full h-full cursor-crosshair relative z-10"
        />

        {/* Subtle Hint on Canvas */}
        <div className="absolute bottom-3 left-4 text-[10px] text-fg-muted pointer-events-none">
          💡 İmleci harflerin üzerinde gezdirerek parçacıkları dağıtın
        </div>
      </div>

      {/* 2. CUSTOMIZE PANEL */}
      {showStudioControls && (
        <div className="w-full p-5 sm:p-6 bg-surface rounded-2xl border border-line shadow-lg dark:shadow-xl flex flex-col gap-5 transition-colors">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <h3 className="text-sm font-bold text-fg flex items-center gap-2 tracking-wide">
              <Sliders className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Customize
            </h3>
            <span className="text-[11px] text-fg-muted ">Canlı parçacık & fizik motoru kontrolleri</span>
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
                placeholder="Future Interfaces"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Trigger</label>
              <div className="relative">
                <select
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value as 'mount' | 'view' | 'hover')}
                  className="w-full appearance-none px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors pr-8 cursor-pointer"
                >
                  <option value="mount" className="bg-surface ">Mount</option>
                  <option value="view" className="bg-surface ">In View</option>
                  <option value="hover" className="bg-surface ">Hover</option>
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Weight</label>
              <div className="relative">
                <select
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full appearance-none px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors pr-8 cursor-pointer"
                >
                  <option value={700} className="bg-surface ">700</option>
                  <option value={800} className="bg-surface ">800</option>
                  <option value={900} className="bg-surface ">900</option>
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Row 2 */}
            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Color</label>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-surface-muted border border-line ">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-6 h-6 rounded-md bg-transparent border-none cursor-pointer"
                />
                <input
                  type="text"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full bg-transparent text-xs text-fg focus:outline-none uppercase font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Highlight</label>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-surface-muted border border-line ">
                <input
                  type="color"
                  value={highlight}
                  onChange={(e) => setHighlight(e.target.value)}
                  className="w-6 h-6 rounded-md bg-transparent border-none cursor-pointer"
                />
                <input
                  type="text"
                  value={highlight}
                  onChange={(e) => setHighlight(e.target.value)}
                  className="w-full bg-transparent text-xs text-fg focus:outline-none uppercase font-mono"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Particle Size</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{particleSize}px</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="0.2"
                value={particleSize}
                onChange={(e) => setParticleSize(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>
          </div>

          {/* Row 3: Density, Scatter, Gather */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Density</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{density}</span>
              </div>
              <input
                type="range"
                min="2"
                max="7"
                step="1"
                value={density}
                onChange={(e) => setDensity(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Scatter</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{scatter}px</span>
              </div>
              <input
                type="range"
                min="50"
                max="350"
                step="10"
                value={scatter}
                onChange={(e) => setScatter(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Gather</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{gather}ms</span>
              </div>
              <input
                type="range"
                min="500"
                max="3000"
                step="100"
                value={gather}
                onChange={(e) => setGather(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>
          </div>

          {/* Row 4: Stagger, Repel Strength, Repel Radius */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Stagger</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{stagger}ms</span>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                step="50"
                value={stagger}
                onChange={(e) => setStagger(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Repel Strength</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{repelStrength}</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                step="1"
                value={repelStrength}
                onChange={(e) => setRepelStrength(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Repel Radius</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{repelRadius}px</span>
              </div>
              <input
                type="range"
                min="40"
                max="240"
                step="5"
                value={repelRadius}
                onChange={(e) => setRepelRadius(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>
          </div>

          {/* Row 5: Idle Drift & Glow Switch */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-line items-center">
            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Idle Drift</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{idleDrift}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="3"
                step="0.1"
                value={idleDrift}
                onChange={(e) => setIdleDrift(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div className="pt-2 sm:pt-0">
              <label className="flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line cursor-pointer hover:bg-canvas-subtle transition-colors">
                <span className="text-xs font-medium text-fg ">Glow Effect</span>
                <input
                  type="checkbox"
                  checked={glow}
                  onChange={(e) => setGlow(e.target.checked)}
                  className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 accent-purple-600 cursor-pointer"
                />
              </label>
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
                <span className="text-xs font-normal text-fg-muted font-mono">14 properties</span>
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

export default ParticleTextCanvas;
