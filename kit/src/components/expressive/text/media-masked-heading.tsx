// Ported from MyUILibrary (MediaMaskedHeading) onto kit tokens.
import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { Copy, Check, Search, RotateCw, Sliders, ChevronDown } from "@/lib/icons";

export type MediaType = 'image' | 'video';
export type RevealStyle = 'rise' | 'wipe' | 'fade' | 'none';
export type TriggerType = 'view' | 'mount' | 'hover';
export type TextAlign = 'left' | 'center' | 'right';

export interface MediaMaskedHeadingProps {
  text?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'div';
  mediaType?: MediaType;
  src?: string;
  poster?: string;
  fillScale?: number;
  parallax?: number;
  drift?: number;
  brightness?: number;
  saturation?: number;
  grayscale?: boolean;
  reveal?: RevealStyle;
  trigger?: TriggerType;
  duration?: number;
  stagger?: number;
  align?: TextAlign;
  tracking?: number;
  lineHeight?: number;
  textScale?: number;
  weight?: number;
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
  { property: 'text', type: 'string', default: "'Designed in the details'", description: 'Heading copy.' },
  { property: 'tag', type: 'string', default: "'h2'", description: 'Element the heading renders as, so it can carry the right semantics.' },
  { property: 'mediaType', type: '"image" | "video"', default: "'image'", description: 'Whether the source showing through the letters is an image or a looping muted video.' },
  { property: 'src', type: 'string', default: "''", description: 'Image or video URL.' },
  { property: 'poster', type: 'string', default: "''", description: 'Poster frame used while a video loads.' },
  { property: 'fillScale', type: 'number', default: '1.25', description: 'How far the media is zoomed past the heading. The overscan is what parallax travels into.' },
  { property: 'parallax', type: 'number', default: '26', description: 'How far the media slides under the letters as the pointer moves, in px.' },
  { property: 'drift', type: 'number', default: '18', description: 'Amplitude of the slow idle motion, in px. 0 holds the media still.' },
  { property: 'brightness', type: 'number', default: '1', description: 'Brightness of the media.' },
  { property: 'saturation', type: 'number', default: '1', description: 'Saturation of the media.' },
  { property: 'grayscale', type: 'boolean', default: 'false', description: 'Render the media in black and white.' },
  { property: 'reveal', type: '"rise" | "wipe" | "fade" | "none"', default: "'rise'", description: 'Entrance style: words rise into place, a wipe sweeps across, or the whole block fades up.' },
  { property: 'trigger', type: '"view" | "mount" | "hover"', default: "'view'", description: 'When the entrance runs.' },
  { property: 'duration', type: 'number', default: '1.1', description: 'Entrance duration, in seconds.' },
  { property: 'stagger', type: 'number', default: '0.09', description: 'Delay between words, in seconds. Used by the rise reveal.' },
  { property: 'align', type: '"left" | "center" | "right"', default: "'center'", description: 'Text alignment.' },
  { property: 'tracking', type: 'number', default: '-0.03', description: 'Letter spacing, in em.' },
  { property: 'lineHeight', type: 'number', default: '1.06', description: 'Line height multiplier.' },
  { property: 'textScale', type: 'number', default: '0.115', description: 'Type size as a fraction of container width, so the heading stays responsive.' },
  { property: 'weight', type: 'number', default: '700', description: 'Font weight of the letters.' },
  { property: 'className', type: 'string', default: "''", description: 'Additional class names.' },
  { property: 'style', type: 'object', default: '{}', description: 'Inline styles for the heading.' },
];

const SAMPLE_TEXT_OPTIONS = [
  { label: 'Details', value: 'Designed in\nthe details' },
  { label: 'Future', value: 'Crafting the\nfuture of UI' },
  { label: 'Elegance', value: 'Precision &\nelegant motion' },
];

const DEFAULT_VIDEO_URL = 'https://assets.mixkit.co/videos/preview/mixkit-white-cloud-particles-in-motion-41846-large.mp4';
const DEFAULT_IMAGE_URL = 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop';

export const MediaMaskedHeading: React.FC<MediaMaskedHeadingProps> = ({
  text: initialText = 'Designed in\nthe details',
  tag: Tag = 'h2',
  mediaType: initialMediaType = 'video',
  src: initialSrc = '',
  poster: initialPoster = '',
  fillScale: initialFillScale = 1.25,
  parallax: initialParallax = 26,
  drift: initialDrift = 18,
  brightness: initialBrightness = 1,
  saturation: initialSaturation = 1,
  grayscale: initialGrayscale = false,
  reveal: initialReveal = 'rise',
  trigger: initialTrigger = 'mount',
  duration: initialDuration = 1.1,
  stagger: initialStagger = 0.09,
  align: initialAlign = 'center',
  tracking: initialTracking = -0.03,
  lineHeight: initialLineHeight = 1.06,
  textScale: initialTextScale = 0.115,
  weight: initialWeight = 700,
  className = '',
  style = {},
  showStudioControls = true,
}) => {
  // Live control states
  const [selectedTextPreset, setSelectedTextPreset] = useState('Details');
  const [rawText, setRawText] = useState(initialText);
  const [mediaType, setMediaType] = useState<MediaType>(initialMediaType);
  const [reveal, setReveal] = useState<RevealStyle>(initialReveal);
  const [trigger, setTrigger] = useState<TriggerType>(initialTrigger);
  const [align, setAlign] = useState<TextAlign>(initialAlign);
  const [fillScale, setFillScale] = useState(initialFillScale);
  const [parallax, setParallax] = useState(initialParallax);
  const [drift, setDrift] = useState(initialDrift);
  const [brightness, setBrightness] = useState(initialBrightness);
  const [saturation, setSaturation] = useState(initialSaturation);
  const [grayscale, setGrayscale] = useState(initialGrayscale);
  const [duration, setDuration] = useState(initialDuration);
  const [stagger, setStagger] = useState(initialStagger);
  const [textScale, setTextScale] = useState(initialTextScale);
  const [weight, setWeight] = useState(initialWeight);
  const [tracking, setTracking] = useState(initialTracking);
  const [lineHeightVal, setLineHeightVal] = useState(initialLineHeight);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [idleOffset, setIdleOffset] = useState({ x: 0, y: 0 });
  const [animKey, setAnimKey] = useState(0);
  const [searchProps, setSearchProps] = useState('');
  const [copiedDep, setCopiedDep] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Replay entrance
  const handleReplay = () => {
    setAnimKey((prev) => prev + 1);
  };

  // Idle drift animation
  useEffect(() => {
    if (drift <= 0) return;
    let animId: number;
    let start = performance.now();

    const loop = (now: number) => {
      const elapsed = (now - start) / 1000;
      // Smooth sinusoidal idle floating
      const driftX = Math.sin(elapsed * 0.8) * drift;
      const driftY = Math.cos(elapsed * 0.6) * (drift * 0.6);
      setIdleOffset({ x: driftX, y: driftY });
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [drift]);

  // Mouse move parallax calculation
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || parallax === 0) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5

    setMousePos({
      x: nx * parallax * -1.5,
      y: ny * parallax * -1.5,
    });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const handleTextPresetChange = (presetName: string) => {
    setSelectedTextPreset(presetName);
    const found = SAMPLE_TEXT_OPTIONS.find((opt) => opt.label === presetName);
    if (found) {
      setRawText(found.value);
    }
  };

  const handleCopyInstall = () => {
    navigator.clipboard.writeText('npm install gsap');
    setCopiedDep(true);
    setTimeout(() => setCopiedDep(false), 2000);
  };

  // Split lines and words for the entrance reveal animation
  const lines = rawText.split('\n');

  // Combined translate for background media
  const totalOffsetX = mousePos.x + idleOffset.x;
  const totalOffsetY = mousePos.y + idleOffset.y;

  const currentMediaSrc = initialSrc
    ? initialSrc
    : mediaType === 'video'
    ? DEFAULT_VIDEO_URL
    : DEFAULT_IMAGE_URL;

  const filterStyle = `brightness(${brightness}) saturate(${saturation}) ${grayscale ? 'grayscale(1)' : 'grayscale(0)'}`;

  const filteredProps = PROPS_DOCUMENTATION.filter((p) =>
    p.property.toLowerCase().includes(searchProps.toLowerCase()) ||
    p.description.toLowerCase().includes(searchProps.toLowerCase())
  );

  return (
    <div className={`w-full flex flex-col gap-6 text-fg font-sans ${className}`} style={style}>
      {/* 1. TOP PREVIEW CANVAS */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full min-h-[380px] sm:min-h-[440px] bg-canvas-subtle/90 rounded-2xl sm:rounded-3xl border border-line overflow-hidden shadow-xl dark:shadow-2xl flex flex-col items-center justify-center p-6 sm:p-12 select-none group transition-colors"
      >
        {/* Restart / Replay button in top right */}
        <button
          onClick={handleReplay}
          className="absolute top-4 right-4 p-2 rounded-xl bg-surface/80 hover:bg-line border border-line text-fg-body hover:text-fg transition-all cursor-pointer z-20 shadow-xs"
          title="Replay entrance animation"
        >
          <RotateCw className="w-4 h-4 transition-transform active:rotate-180 duration-500" />
        </button>

        {/* Ambient background glow */}
        <div className="absolute inset-0 bg-radial from-purple-900/10 via-transparent to-transparent pointer-events-none" />

        {/* Masked Heading Container */}
        <div
          key={animKey}
          className={`relative z-10 w-full flex flex-col items-${
            align === 'center' ? 'center' : align === 'right' ? 'end' : 'start'
          } text-${align}`}
        >
          {lines.map((line, lineIdx) => {
            const words = line.split(' ');
            return (
              <div key={lineIdx} className="overflow-hidden flex flex-wrap gap-x-4">
                {words.map((word, wordIdx) => {
                  const globalIdx = lineIdx * 4 + wordIdx;
                  const delay = globalIdx * stagger;

                  return (
                    <div
                      key={wordIdx}
                      style={{
                        animation:
                          reveal === 'rise'
                            ? `riseUp ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s both`
                            : reveal === 'wipe'
                            ? `wipeIn ${duration}s ease ${delay}s both`
                            : reveal === 'fade'
                            ? `fadeIn ${duration}s ease ${delay}s both`
                            : 'none',
                      }}
                      className="overflow-hidden"
                    >
                      <Tag
                        className="relative tracking-tight font-black uppercase inline-block cursor-default"
                        style={{
                          fontSize: `clamp(2.4rem, ${textScale * 70}vw, 6.2rem)`,
                          fontWeight: weight,
                          letterSpacing: `${tracking}em`,
                          lineHeight: lineHeightVal,
                          backgroundImage: `url(${mediaType === 'image' ? currentMediaSrc : DEFAULT_IMAGE_URL})`,
                          backgroundSize: `${fillScale * 100}%`,
                          backgroundPosition: `calc(50% + ${totalOffsetX}px) calc(50% + ${totalOffsetY}px)`,
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                          color: 'transparent',
                          filter: filterStyle,
                          textShadow: '0 10px 40px rgba(0,0,0,0.8)',
                          transition: 'background-position 0.1s ease-out',
                        }}
                      >
                        {/* Video Texture Overlay with text masking */}
                        {mediaType === 'video' ? (
                          <span className="relative inline-block">
                            {word}
                            {/* Inner video masked element */}
                            <span
                              className="absolute inset-0 pointer-events-none overflow-hidden"
                              style={{
                                mixBlendMode: 'screen',
                              }}
                            >
                              <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                poster={initialPoster}
                                src={currentMediaSrc}
                                className="absolute w-full h-full object-cover"
                                style={{
                                  transform: `scale(${fillScale}) translate(${totalOffsetX * 0.5}px, ${totalOffsetY * 0.5}px)`,
                                  filter: filterStyle,
                                  transition: 'transform 0.1s ease-out',
                                }}
                              />
                            </span>
                          </span>
                        ) : (
                          word
                        )}
                      </Tag>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Global Keyframe definitions for Reveal */}
        <style>{`
          @keyframes riseUp {
            from {
              transform: translateY(110%);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          @keyframes wipeIn {
            from {
              clip-path: inset(0 100% 0 0);
              opacity: 0;
            }
            to {
              clip-path: inset(0 0 0 0);
              opacity: 1;
            }
          }
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
        `}</style>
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
              <div className="relative">
                <select
                  value={selectedTextPreset}
                  onChange={(e) => handleTextPresetChange(e.target.value)}
                  className="w-full appearance-none px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors pr-8 cursor-pointer"
                >
                  <option value="Details" className="bg-surface ">Details</option>
                  <option value="Future" className="bg-surface ">Future</option>
                  <option value="Elegance" className="bg-surface ">Elegance</option>
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Media</label>
              <div className="relative">
                <select
                  value={mediaType}
                  onChange={(e) => setMediaType(e.target.value as MediaType)}
                  className="w-full appearance-none px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors pr-8 cursor-pointer"
                >
                  <option value="video" className="bg-surface ">Video</option>
                  <option value="image" className="bg-surface ">Image</option>
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Reveal</label>
              <div className="relative">
                <select
                  value={reveal}
                  onChange={(e) => setReveal(e.target.value as RevealStyle)}
                  className="w-full appearance-none px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors pr-8 cursor-pointer"
                >
                  <option value="rise" className="bg-surface ">Rise</option>
                  <option value="wipe" className="bg-surface ">Wipe</option>
                  <option value="fade" className="bg-surface ">Fade</option>
                  <option value="none" className="bg-surface ">None</option>
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Row 2 */}
            <div>
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Trigger</label>
              <div className="relative">
                <select
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value as TriggerType)}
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
              <label className="text-[11px] font-semibold text-fg-body block mb-1.5">Align</label>
              <div className="relative">
                <select
                  value={align}
                  onChange={(e) => setAlign(e.target.value as TextAlign)}
                  className="w-full appearance-none px-3 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg focus:outline-none focus:border-purple-500 transition-colors pr-8 cursor-pointer"
                >
                  <option value="center" className="bg-surface ">Center</option>
                  <option value="left" className="bg-surface ">Left</option>
                  <option value="right" className="bg-surface ">Right</option>
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Fill Scale</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{fillScale}</span>
              </div>
              <input
                type="range"
                min="1"
                max="2.5"
                step="0.05"
                value={fillScale}
                onChange={(e) => setFillScale(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>
          </div>

          {/* Row 3: Parallax, Drift, Brightness */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Parallax</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{parallax}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                value={parallax}
                onChange={(e) => setParallax(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Drift</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{drift}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={drift}
                onChange={(e) => setDrift(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Brightness</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{brightness}</span>
              </div>
              <input
                type="range"
                min="0.3"
                max="2"
                step="0.1"
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>
          </div>

          {/* Row 4: Saturation, Duration, Stagger */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Saturation</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{saturation}</span>
              </div>
              <input
                type="range"
                min="0"
                max="2.5"
                step="0.1"
                value={saturation}
                onChange={(e) => setSaturation(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Duration</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{duration}s</span>
              </div>
              <input
                type="range"
                min="0.4"
                max="3"
                step="0.1"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Stagger</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{stagger}s</span>
              </div>
              <input
                type="range"
                min="0"
                max="0.4"
                step="0.01"
                value={stagger}
                onChange={(e) => setStagger(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>
          </div>

          {/* Row 5: Text Size, Weight, Tracking */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Text Size</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{textScale}</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.2"
                step="0.005"
                value={textScale}
                onChange={(e) => setTextScale(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Weight</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{weight}</span>
              </div>
              <input
                type="range"
                min="400"
                max="900"
                step="100"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Tracking</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{tracking}em</span>
              </div>
              <input
                type="range"
                min="-0.1"
                max="0.2"
                step="0.01"
                value={tracking}
                onChange={(e) => setTracking(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>
          </div>

          {/* Row 6: Line Height & Grayscale */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-line items-center">
            <div>
              <div className="flex justify-between text-[11px] text-fg-body mb-1.5">
                <span>Line Height</span>
                <span className="font-mono text-purple-600 dark:text-purple-300">{lineHeightVal}</span>
              </div>
              <input
                type="range"
                min="0.9"
                max="1.5"
                step="0.02"
                value={lineHeightVal}
                onChange={(e) => setLineHeightVal(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer h-1.5 bg-line rounded-lg"
              />
            </div>

            <div className="pt-2 sm:pt-0">
              <label className="flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line cursor-pointer hover:bg-canvas-subtle transition-colors">
                <span className="text-xs font-medium text-fg ">Grayscale Mode</span>
                <input
                  type="checkbox"
                  checked={grayscale}
                  onChange={(e) => setGrayscale(e.target.checked)}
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
                <span className="text-xs font-normal text-fg-muted font-mono">22 properties</span>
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
            <p className="text-[11px] text-fg-muted mt-0.5">1 required package (optional for custom viewport observers)</p>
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

export default MediaMaskedHeading;
