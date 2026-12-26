// Ported from MyUILibrary (TextureLabStudioWorkspace) onto kit tokens.
import * as React from "react";
import { useState, useRef } from "react";
import {
  Sparkles,
  Upload,
  Image as ImageIcon,
  Link as LinkIcon,
  ChevronDown,
  ChevronUp,
  Info,
  Shuffle,
  Save,
  FolderOpen,
  Copy,
  RotateCcw,
  Download,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Eye,
  EyeOff,
  Columns,
  X,
  Sliders,
  Check,
} from "@/lib/icons";

export interface TexturePreset {
  id: string;
  name: string;
  iconName: string;
  filterStyle: string;
}

export interface TextureEffectItem {
  id: string;
  name: string;
  category: 'TEXTURE' | 'STYLIZE' | 'COLOR & LIGHT' | 'DISTORT' | 'OVERLAY';
  intensity: number; // 0 - 100
  enabled: boolean;
}

export interface TextureLabStudioWorkspaceProps {
  initialImage?: string | null;
  className?: string;
  onExport?: (format: string) => void;
}

export const PRESET_LIST: TexturePreset[] = [
  { id: 'p-1', name: 'Analog Film', iconName: 'film', filterStyle: 'sepia(0.35) contrast(1.15) brightness(0.95)' },
  { id: 'p-2', name: 'Film Noir', iconName: 'film', filterStyle: 'grayscale(1) contrast(1.4) brightness(0.9)' },
  { id: 'p-3', name: 'Lo-Fi', iconName: 'music', filterStyle: 'saturate(1.4) contrast(1.1) hue-rotate(-10deg)' },
  { id: 'p-4', name: 'Newsprint', iconName: 'newspaper', filterStyle: 'grayscale(0.9) contrast(1.8) brightness(1.1)' },
  { id: 'p-5', name: 'Retro CRT', iconName: 'tv', filterStyle: 'contrast(1.2) brightness(1.1) saturate(1.3)' },
  { id: 'p-6', name: 'Glitch', iconName: 'zap', filterStyle: 'hue-rotate(90deg) contrast(1.3) saturate(1.8)' },
  { id: 'p-7', name: 'Dreamy', iconName: 'cloud', filterStyle: 'brightness(1.1) saturate(1.2) blur(0.5px)' },
  { id: 'p-8', name: 'Risograph', iconName: 'layers', filterStyle: 'contrast(1.5) saturate(1.6) sepia(0.2)' },
  { id: 'p-9', name: 'Pixel Art', iconName: 'grid', filterStyle: 'contrast(1.3) saturate(1.4)' },
  { id: 'p-10', name: 'Oil Paint', iconName: 'brush', filterStyle: 'contrast(1.2) saturate(1.3) brightness(1.05)' },
];

export const EFFECT_CATALOG: { category: TextureEffectItem['category']; effects: string[] }[] = [
  {
    category: 'TEXTURE',
    effects: ['Grain', 'Film Grain', 'Dithering', 'Halftone', 'Dot Dither', 'Scan Lines'],
  },
  {
    category: 'STYLIZE',
    effects: ['ASCII', 'Pixelate', 'Posterize', 'Edge Detection', 'Oil Paint', 'Glitch Split', 'CRT Monitor', 'Duotone', 'Stained Glass'],
  },
  {
    category: 'COLOR & LIGHT',
    effects: ['Color Grading', 'Exposure', 'Vibrance', 'Chr. Aberration', 'Vignette', 'Light Leak', 'Bloom'],
  },
  {
    category: 'DISTORT',
    effects: ['Blur', 'Zoom Blur', 'Tilt Shift', 'Distortion', 'Barrel Distortion', 'Ripple', 'Displacement'],
  },
  {
    category: 'OVERLAY',
    effects: ['Texture Overlay'],
  },
];

export const SAMPLE_IMAGE_URL =
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop';

export const TextureLabStudioWorkspace: React.FC<TextureLabStudioWorkspaceProps> = ({
  initialImage = null,
  className = '',
  onExport,
}) => {
  const [currentImage, setCurrentImage] = useState<string | null>(initialImage);
  const [urlInput, setUrlInput] = useState('');
  const [isPresetsOpen, setIsPresetsOpen] = useState(true);
  const [isAddEffectOpen, setIsAddEffectOpen] = useState(false);
  const [isExportSettingsOpen, setIsExportSettingsOpen] = useState(false);
  const [activeEffects, setActiveEffects] = useState<TextureEffectItem[]>([]);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [isPreviewOriginal, setIsPreviewOriginal] = useState(false);
  const [isSplitCompare, setIsSplitCompare] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [exportFormat, setExportFormat] = useState<'PNG' | 'JPG' | 'WEBP'>('PNG');
  const [exportScale, setExportScale] = useState<'1x' | '2x' | '4x'>('2x');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCurrentImage(url);
      showToast('Image uploaded successfully');
    }
  };

  const handleLoadSample = () => {
    setCurrentImage(SAMPLE_IMAGE_URL);
    showToast('Loaded sample artwork');
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (urlInput.trim()) {
      setCurrentImage(urlInput.trim());
      showToast('Loaded image from URL');
      setUrlInput('');
    }
  };

  const handleSelectPreset = (preset: TexturePreset) => {
    setActivePresetId(preset.id);
    showToast(`Applied preset: ${preset.name}`);
  };

  const handleAddEffect = (effectName: string, category: TextureEffectItem['category']) => {
    const newEffect: TextureEffectItem = {
      id: `eff-${Date.now()}-${Math.random()}`,
      name: effectName,
      category,
      intensity: 70,
      enabled: true,
    };
    setActiveEffects((prev) => [...prev, newEffect]);
    setIsAddEffectOpen(false);
    showToast(`Added effect: ${effectName}`);
  };

  const handleRemoveEffect = (id: string) => {
    setActiveEffects((prev) => prev.filter((eff) => eff.id !== id));
  };

  const handleToggleEffect = (id: string) => {
    setActiveEffects((prev) =>
      prev.map((eff) => (eff.id === id ? { ...eff, enabled: !eff.enabled } : eff))
    );
  };

  const handleIntensityChange = (id: string, val: number) => {
    setActiveEffects((prev) =>
      prev.map((eff) => (eff.id === id ? { ...eff, intensity: val } : eff))
    );
  };

  const handleShuffleEffects = () => {
    const randomCategory = EFFECT_CATALOG[Math.floor(Math.random() * EFFECT_CATALOG.length)];
    const randomName =
      randomCategory.effects[Math.floor(Math.random() * randomCategory.effects.length)];
    handleAddEffect(randomName, randomCategory.category);
  };

  const handleReset = () => {
    setActiveEffects([]);
    setActivePresetId(null);
    setZoomLevel(100);
    setIsPreviewOriginal(false);
    setIsSplitCompare(false);
    showToast('Reset all effects and adjustments');
  };

  const handleCopySettings = () => {
    const settings = {
      preset: activePresetId,
      effects: activeEffects,
    };
    navigator.clipboard?.writeText(JSON.stringify(settings, null, 2));
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
    showToast('Copied effect configuration');
  };

  const handleExportPNG = () => {
    onExport?.(exportFormat);
    showToast(`Rendering & Exporting ${exportFormat} (${exportScale})...`);
  };

  // Compute composite CSS filter based on active preset & enabled effects
  const activePreset = PRESET_LIST.find((p) => p.id === activePresetId);
  let filterString = activePreset ? activePreset.filterStyle : '';

  if (activeEffects.length > 0) {
    activeEffects.forEach((eff) => {
      if (!eff.enabled) return;
      const ratio = eff.intensity / 100;
      if (eff.name === 'Grain' || eff.name === 'Film Grain') {
        filterString += ` contrast(${1 + ratio * 0.25})`;
      } else if (eff.name === 'Vibrance') {
        filterString += ` saturate(${1 + ratio * 0.8})`;
      } else if (eff.name === 'Exposure') {
        filterString += ` brightness(${1 + (ratio - 0.5) * 0.5})`;
      } else if (eff.name === 'Blur') {
        filterString += ` blur(${ratio * 4}px)`;
      } else if (eff.name === 'Glitch Split') {
        filterString += ` hue-rotate(${ratio * 90}deg) contrast(${1 + ratio * 0.4})`;
      } else if (eff.name === 'Duotone') {
        filterString += ` sepia(${ratio * 0.8}) hue-rotate(180deg)`;
      }
    });
  }

  const effectiveFilter = isPreviewOriginal ? 'none' : filterString || 'none';

  return (
    <div
      className={`w-full min-h-[700px] h-[780px] rounded-3xl bg-surface text-fg border border-line flex flex-col md:flex-row overflow-hidden select-none shadow-xl dark:shadow-2xl font-sans relative transition-colors ${className}`}
    >
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* Top Floating Toast Notification */}
      {toastMessage && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 py-2 px-4 rounded-xl bg-purple-900/90 dark:bg-purple-950/90 border border-purple-400 dark:border-purple-500/40 text-white dark:text-purple-200 text-xs font-semibold shadow-2xl backdrop-blur-md duration-150">
          {toastMessage}
        </div>
      )}

      {/* ================= LEFT CONTROLS SIDEBAR ================= */}
      <div className="w-full md:w-[320px] lg:w-[340px] bg-surface-muted border-r border-line flex flex-col justify-between shrink-0 h-full overflow-y-auto transition-colors">
        <div className="p-4 space-y-4">
          {/* Studio Brand Header */}
          <div className="flex items-center justify-between p-2 rounded-2xl bg-surface border border-purple-200 dark:border-purple-500/30 shadow-sm dark:shadow-lg dark:shadow-purple-950/20">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-fg tracking-tight">
                Texture Lab
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                className="w-7 h-7 rounded-lg hover:bg-canvas-subtle flex items-center justify-center text-fg-muted hover:text-fg cursor-pointer transition-colors"
                title="About Texture Lab"
              >
                <Info className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                className="w-7 h-7 rounded-lg hover:bg-canvas-subtle flex items-center justify-center text-fg-muted hover:text-fg cursor-pointer transition-colors"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* MEDIA SOURCE SECTION */}
          <div className="space-y-2">
            <div className="text-[10px] font-bold text-fg-muted tracking-wider uppercase font-mono">
              Media Source
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="py-2 px-3 rounded-xl bg-surface hover:bg-canvas-subtle border border-line text-xs font-semibold text-fg hover:text-fg flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload
              </button>

              <button
                type="button"
                onClick={handleLoadSample}
                className="py-2 px-3 rounded-xl bg-surface hover:bg-canvas-subtle border border-line text-xs font-semibold text-fg hover:text-fg flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Sample
              </button>
            </div>

            {/* URL Paste Input */}
            <form onSubmit={handleUrlSubmit} className="relative">
              <input
                type="url"
                placeholder="Paste image or video URL..."
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="w-full pl-3 pr-8 py-2 rounded-xl bg-surface border border-line text-[11px] text-fg placeholder-fg-subtle focus:outline-none focus:border-purple-500/50 transition-colors shadow-xs"
              />
              <button
                type="submit"
                className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-fg-subtle hover:text-fg-body cursor-pointer"
              >
                <LinkIcon className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* PRESETS ACCORDION */}
          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={() => setIsPresetsOpen(!isPresetsOpen)}
              className="w-full flex items-center justify-between text-[11px] font-bold text-fg-body hover:text-fg transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>Presets</span>
              </div>
              {isPresetsOpen ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            {isPresetsOpen && (
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                {PRESET_LIST.map((preset) => {
                  const isSelected = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className={`p-2 rounded-xl border text-[11px] font-medium flex items-center gap-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-purple-100 dark:bg-purple-950/60 border-purple-400 dark:border-purple-500/60 text-purple-900 dark:text-purple-200 shadow-xs'
                          : 'bg-surface border-line text-fg-body hover:text-fg hover:bg-canvas-subtle shadow-xs'
                      }`}
                    >
                      <Sparkles className="w-3 h-3 text-purple-500 shrink-0" />
                      <span className="truncate">{preset.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* EFFECTS ACCORDION / STACK */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-fg-muted tracking-wider uppercase font-mono">
                Effects ({activeEffects.length})
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleShuffleEffects}
                  className="w-6 h-6 rounded-lg hover:bg-line flex items-center justify-center text-fg-muted hover:text-fg cursor-pointer transition-colors"
                  title="Randomize / Shuffle Effect"
                >
                  <Shuffle className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Add Effect Button */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsAddEffectOpen(!isAddEffectOpen)}
                className="w-full py-2 px-3 rounded-xl bg-surface hover:bg-canvas-subtle border border-line text-xs font-semibold text-fg hover:text-fg flex items-center justify-between transition-colors cursor-pointer shadow-xs"
              >
                <span>+ Add Effect</span>
                <ChevronDown className="w-3.5 h-3.5 text-fg-subtle" />
              </button>

              {/* Full Effects Picker Drawer / Modal */}
              {isAddEffectOpen && (
                <div className="absolute top-11 inset-x-0 z-40 max-h-[380px] overflow-y-auto rounded-2xl bg-surface border border-line p-3.5 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between pb-1 border-b border-line ">
                    <span className="text-xs font-bold text-fg ">Select Effect</span>
                    <button
                      type="button"
                      onClick={() => setIsAddEffectOpen(false)}
                      className="text-fg-subtle hover:text-fg text-xs cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>

                  {EFFECT_CATALOG.map((cat) => (
                    <div key={cat.category} className="space-y-1.5">
                      <div className="text-[10px] font-bold text-purple-600 dark:text-purple-400 tracking-wider font-mono">
                        {cat.category}
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {cat.effects.map((effName) => (
                          <button
                            key={effName}
                            type="button"
                            onClick={() => handleAddEffect(effName, cat.category)}
                            className="p-2 rounded-xl bg-surface-muted hover:bg-purple-50 dark:hover:bg-purple-900/40 border border-line hover:border-purple-300 dark:hover:border-purple-500/40 text-[11px] font-medium text-fg hover:text-purple-900 transition-all text-left truncate cursor-pointer"
                          >
                            {effName}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Active Effects Stack or Empty State */}
            {activeEffects.length === 0 ? (
              <div className="p-4 rounded-xl bg-surface border border-line text-center text-xs text-fg-muted font-sans shadow-xs">
                No effects added. Click &quot;Add Effect&quot; to get started.
              </div>
            ) : (
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-0.5">
                {activeEffects.map((eff) => (
                  <div
                    key={eff.id}
                    className="p-2.5 rounded-xl bg-surface border border-line space-y-2 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-fg ">{eff.name}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleEffect(eff.id)}
                          className={`w-6 h-6 rounded-md flex items-center justify-center text-xs cursor-pointer ${
                            eff.enabled ? 'text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300' : 'text-fg-subtle '
                          }`}
                        >
                          {eff.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveEffect(eff.id)}
                          className="w-6 h-6 rounded-md flex items-center justify-center text-fg-subtle hover:text-red-500 text-xs cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Intensity Slider */}
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={eff.intensity}
                        onChange={(e) => handleIntensityChange(eff.id, Number(e.target.value))}
                        className="w-full h-1 bg-line rounded-lg appearance-none cursor-pointer accent-purple-600"
                      />
                      <span className="text-[10px] font-mono text-fg-muted w-6 text-right">
                        {eff.intensity}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM SIDEBAR UTILITIES */}
        <div className="p-4 border-t border-line space-y-2.5 bg-canvas-subtle/80 transition-colors">
          {/* Save / Load Preset */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => showToast('Preset saved to browser storage')}
              className="py-2 px-2.5 rounded-xl bg-surface hover:bg-surface-muted border border-line text-[11px] font-medium text-fg hover:text-fg flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <Save className="w-3 h-3 text-fg-muted " />
              Save Preset
            </button>

            <button
              type="button"
              onClick={() => showToast('Loaded presets dialog')}
              className="py-2 px-2.5 rounded-xl bg-surface hover:bg-surface-muted border border-line text-[11px] font-medium text-fg hover:text-fg flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <FolderOpen className="w-3 h-3 text-fg-muted " />
              Load Preset
            </button>
          </div>

          {/* Export Settings Dropdown */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setIsExportSettingsOpen(!isExportSettingsOpen)}
              className="w-full flex items-center justify-between text-xs font-bold text-fg hover:text-fg py-1 cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>Export Settings</span>
              </div>
              {isExportSettingsOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {isExportSettingsOpen && (
              <div className="p-3 rounded-xl bg-surface border border-line space-y-2.5 text-xs shadow-md">
                {/* Format selection */}
                <div className="flex items-center justify-between">
                  <span className="text-fg-body ">Format:</span>
                  <div className="flex gap-1">
                    {(['PNG', 'JPG', 'WEBP'] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setExportFormat(fmt)}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono cursor-pointer transition-colors ${
                          exportFormat === fmt ? 'bg-purple-600 text-white font-bold' : 'bg-canvas-subtle text-fg-body hover:bg-line '
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scale selection */}
                <div className="flex items-center justify-between">
                  <span className="text-fg-body ">Scale:</span>
                  <div className="flex gap-1">
                    {(['1x', '2x', '4x'] as const).map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => setExportScale(sc)}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono cursor-pointer transition-colors ${
                          exportScale === sc ? 'bg-purple-600 text-white font-bold' : 'bg-canvas-subtle text-fg-body hover:bg-line '
                        }`}
                      >
                        {sc}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Copy & Reset Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleCopySettings}
              className="py-2 px-2.5 rounded-xl bg-surface hover:bg-surface-muted border border-line text-xs font-semibold text-fg hover:text-fg flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              {copiedNotification ? <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedNotification ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="py-2 px-2.5 rounded-xl bg-surface hover:bg-surface-muted border border-line text-xs font-semibold text-fg hover:text-fg flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* Primary Export PNG Button */}
          <button
            type="button"
            onClick={handleExportPNG}
            className="w-full py-2.5 px-4 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-purple-900/20 dark:shadow-purple-950/40 transition-all active:scale-[0.99] cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export {exportFormat}</span>
          </button>
        </div>
      </div>

      {/* ================= CENTER CANVAS PREVIEW WORKSPACE ================= */}
      <div className="flex-1 bg-canvas-subtle/90 relative flex flex-col items-center justify-center p-6 overflow-hidden transition-colors">
        {/* Subtle Background Grid Pattern */}
        <div
          className="absolute inset-0 opacity-15 dark:opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(100,116,139,0.3) 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Empty Canvas or Rendered Media Artwork */}
        {!currentImage ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-3 text-center p-8 rounded-3xl border border-dashed border-line-strong hover:border-purple-500/40 bg-surface/60 hover:bg-purple-50/50 dark:hover:bg-purple-950/[0.04] transition-all cursor-pointer max-w-sm shadow-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-canvas-subtle border border-line flex items-center justify-center text-fg-muted ">
              <Upload className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-fg ">
                Upload an image/video to get started
              </p>
              <p className="text-[11px] text-fg-muted font-sans">
                Drag and drop your asset or click to browse
              </p>
            </div>
          </div>
        ) : (
          <div
            className="relative transition-transform duration-200 max-w-full max-h-[85%] flex items-center justify-center"
            style={{ transform: `scale(${zoomLevel / 100})` }}
          >
            {isSplitCompare ? (
              /* Split Comparison View */
              <div className="relative flex rounded-2xl overflow-hidden border border-line-strong shadow-xl dark:shadow-2xl">
                {/* Left Side: Original */}
                <div className="w-1/2 overflow-hidden border-r border-line-strong relative">
                  <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded bg-black/70 text-[10px] font-mono text-white">
                    Original
                  </span>
                  <img
                    src={currentImage}
                    alt="Original"
                    className="max-h-[500px] w-auto object-contain pointer-events-none"
                  />
                </div>
                {/* Right Side: Processed */}
                <div className="w-1/2 overflow-hidden relative">
                  <span className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded bg-purple-900/80 text-[10px] font-mono text-purple-200">
                    Processed
                  </span>
                  <img
                    src={currentImage}
                    alt="Processed"
                    style={{ filter: effectiveFilter }}
                    className="max-h-[500px] w-auto object-contain pointer-events-none"
                  />
                </div>
              </div>
            ) : (
              /* Standard Full View */
              <div className="rounded-2xl overflow-hidden border border-line-strong shadow-xl dark:shadow-2xl relative group">
                <img
                  src={currentImage}
                  alt="Canvas Artwork"
                  style={{ filter: effectiveFilter }}
                  className="max-h-[520px] max-w-full w-auto object-contain transition-all duration-150 rounded-xl"
                />

                {/* Status Overlay Badge */}
                {isPreviewOriginal && (
                  <span className="absolute top-3 left-3 px-2 py-1 rounded-md bg-black/80 border border-surface/20 text-[10px] font-mono text-amber-300">
                    Previewing Original (Filters Bypassed)
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* BOTTOM FLOATING CANVAS TOOLBAR */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface/90 border border-line shadow-xl dark:shadow-2xl backdrop-blur-md text-fg text-xs transition-colors">
            {/* Zoom Out */}
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(z - 10, 40))}
              className="w-7 h-7 rounded-full hover:bg-canvas-subtle flex items-center justify-center cursor-pointer transition-colors"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>

            {/* Current Zoom Percentage */}
            <span className="font-mono text-[11px] px-1 text-fg ">
              {zoomLevel}%
            </span>

            {/* Zoom In */}
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(z + 10, 200))}
              className="w-7 h-7 rounded-full hover:bg-canvas-subtle flex items-center justify-center cursor-pointer transition-colors"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>

            {/* Divider */}
            <div className="w-px h-3.5 bg-line-strong mx-0.5" />

            {/* Fit to screen */}
            <button
              type="button"
              onClick={() => setZoomLevel(100)}
              className="w-7 h-7 rounded-full hover:bg-canvas-subtle flex items-center justify-center cursor-pointer transition-colors"
              title="Fit to 100%"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>

            {/* Original Preview Toggle */}
            <button
              type="button"
              onClick={() => setIsPreviewOriginal(!isPreviewOriginal)}
              className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                isPreviewOriginal ? 'bg-purple-600 text-white' : 'hover:bg-canvas-subtle text-fg-body '
              }`}
              title="Toggle preview original"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>

            {/* Split Screen Compare */}
            <button
              type="button"
              onClick={() => setIsSplitCompare(!isSplitCompare)}
              className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                isSplitCompare ? 'bg-purple-600 text-white' : 'hover:bg-canvas-subtle text-fg-body '
              }`}
              title="Toggle split view comparison"
            >
              <Columns className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Right Workspace Tip */}
        <div className="absolute bottom-3 right-5 text-[10px] text-fg-subtle font-mono hidden lg:block select-none">
          Scroll to zoom · Space + Drag to pan
        </div>
      </div>
    </div>
  );
};

// Convenient Aliases
export const CreativeImageEditor = TextureLabStudioWorkspace;
export const TextureEffectStudio = TextureLabStudioWorkspace;
export const FilterLabCanvasEditor = TextureLabStudioWorkspace;

