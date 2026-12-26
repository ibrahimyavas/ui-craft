// Ported from MyUILibrary (CreateAudioShowModal) onto kit tokens.
import * as React from "react";
import { useState, useRef } from "react";
import {
  Headphones,
  Upload,
  Link as LinkIcon,
  FolderOpen,
  X,
  Sparkles,
  ChevronDown,
  FileText,
  Play,
  Pause } from "@/lib/icons";
import { Badge } from "@/components/ui/badge";

export interface CreateAudioShowModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  onGenerate?: (data: AudioShowFormData) => void;
  standalone?: boolean;
  className?: string;
}

export interface AudioShowFormData {
  tab: 'upload' | 'url' | 'existing';
  fileName?: string;
  fileSize?: string;
  sourceUrl?: string;
  formatStyle: string;
  hostVoice: string;
  guestVoice: string;
  voiceEngine: string;
  language: string;
  audioQuality: string;
}

export const CreateAudioShowModal: React.FC<CreateAudioShowModalProps> = ({
  isOpen = true,
  onClose,
  onGenerate,
  standalone = false,
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'url' | 'existing'>('upload');
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string } | null>({
    name: 'Q3_Financial_Briefing.pdf',
    size: '2.4 MB',
  });
  const [sourceUrl, setSourceUrl] = useState('');
  const [formatStyle, setFormatStyle] = useState('Interview Mode');
  const [hostVoice, setHostVoice] = useState('Alex');
  const [guestVoice, setGuestVoice] = useState('Morgan');
  const [voiceEngine, setVoiceEngine] = useState('Eleven AI v2');
  const [language, setLanguage] = useState('Auto-detect');
  const [audioQuality, setAudioQuality] = useState('Studio Quality');

  // Generation simulated state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedAudioReady, setGeneratedAudioReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setUploadedFile({
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile({
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      });
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setGeneratedAudioReady(false);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedAudioReady(true);
      onGenerate?.({
        tab: activeTab,
        fileName: uploadedFile?.name,
        fileSize: uploadedFile?.size,
        sourceUrl,
        formatStyle,
        hostVoice,
        guestVoice,
        voiceEngine,
        language,
        audioQuality,
      });
    }, 2000);
  };

  if (!isOpen && !standalone) return null;

  const content = (
    <div
      className={`relative w-full max-w-lg bg-surface border border-line/90 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 select-none ${className}`}
    >
      {/* 1. HEADER: Icon, Title, Subtitle, Close Button */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-fg text-canvas flex items-center justify-center shrink-0 shadow-md">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-fg leading-snug">
              Create Your Audio Show
            </h3>
            <p className="text-xs text-fg-muted mt-1 leading-relaxed max-w-sm">
              Drop a document or paste a link — GenFM will instantly turn it into a fully voiced podcast you can preview, edit, and download.
            </p>
          </div>
        </div>

        {!standalone && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-canvas-subtle hover:bg-line text-fg-muted hover:text-fg flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 2. THREE SOURCE TABS (Görseldeki 3'lü Seçim Kapsülü) */}
      <div className="grid grid-cols-3 gap-1.5 p-1 bg-canvas-subtle border border-line rounded-2xl text-xs">
        <button
          type="button"
          onClick={() => setActiveTab('upload')}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl font-semibold transition-all cursor-pointer ${
            activeTab === 'upload'
              ? 'bg-surface text-fg shadow-xs font-bold'
              : 'text-fg-muted hover:text-fg '
          }`}
        >
          <Upload className="w-3.5 h-3.5" />
          <span className="truncate">Upload File</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('url')}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl font-semibold transition-all cursor-pointer ${
            activeTab === 'url'
              ? 'bg-surface text-fg shadow-xs font-bold'
              : 'text-fg-muted hover:text-fg '
          }`}
        >
          <LinkIcon className="w-3.5 h-3.5" />
          <span className="truncate">Import via URL</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('existing')}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl font-semibold transition-all cursor-pointer ${
            activeTab === 'existing'
              ? 'bg-surface text-fg shadow-xs font-bold'
              : 'text-fg-muted hover:text-fg '
          }`}
        >
          <FolderOpen className="w-3.5 h-3.5" />
          <span className="truncate">Choose Existing</span>
        </button>
      </div>

      {/* 3. TAB CONTENT AREA */}
      {activeTab === 'upload' && (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleFileDrop}
          className="border-2 border-dashed border-line hover:border-line-strong rounded-3xl p-6 sm:p-8 text-center space-y-3 bg-surface-muted/50 transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-line/80 text-fg-body flex items-center justify-center mx-auto">
            <Upload className="w-4 h-4" />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-bold text-fg ">
              Drop your file here
            </p>
            <p className="text-[11px] text-fg-muted">
              Support for PDF, DOCX, TXT files up to 10MB
            </p>
          </div>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept=".pdf,.docx,.txt"
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-1.5 rounded-xl border border-line bg-surface hover:bg-surface-muted text-xs font-semibold text-fg transition-all shadow-xs cursor-pointer"
          >
            Browse Files
          </button>

          {uploadedFile && (
            <div className="mt-2 pt-2 border-t border-line/60 flex items-center justify-between text-xs text-fg ">
              <div className="flex items-center gap-2 truncate">
                <FileText className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span className="font-bold truncate">{uploadedFile.name}</span>
                <span className="text-fg-subtle font-mono text-[10px]">({uploadedFile.size})</span>
              </div>
              <Badge tone="green" size="sm" casing="normal">Hazır</Badge>
            </div>
          )}
        </div>
      )}

      {activeTab === 'url' && (
        <div className="p-4 rounded-2xl bg-surface-muted border border-line space-y-2">
          <label className="text-xs font-bold text-fg block">
            Makale, Haber veya Doküman Linki:
          </label>
          <input
            type="url"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="https://example.com/article/ai-breakthroughs-2026"
            className="w-full px-3.5 py-2 text-xs rounded-xl border border-line bg-surface text-fg focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
      )}

      {activeTab === 'existing' && (
        <div className="p-4 rounded-2xl bg-surface-muted border border-line space-y-2 text-xs">
          <span className="font-bold text-fg block">Kayıtlı Projelerden Seç:</span>
          <div className="space-y-1.5">
            {['2026_Q2_Roadmap.pdf', 'Customer_Feedback_Notes.docx', 'Tech_Architecture_Spec.txt'].map((doc) => (
              <button
                key={doc}
                type="button"
                onClick={() => setUploadedFile({ name: doc, size: '1.8 MB' })}
                className="w-full flex items-center justify-between p-2 rounded-xl border border-line bg-surface hover:bg-surface-muted text-left transition-colors cursor-pointer"
              >
                <span className="font-semibold text-fg ">{doc}</span>
                <span className="text-[10px] text-fg-subtle">Seç</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. FORM SELECTORS: Format Style, Host/Guest Voices, Voice Engine, Language, Audio Quality */}
      <div className="space-y-3.5">
        {/* Format Style */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-fg ">Format Style</label>
          <div className="relative">
            <select
              value={formatStyle}
              onChange={(e) => setFormatStyle(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-2xl border border-line bg-surface text-fg font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer pr-16"
            >
              <option value="Interview Mode">Interview Mode</option>
              <option value="Solo Monologue">Solo Monologue</option>
              <option value="Debate Mode">Debate Mode</option>
              <option value="Storytelling">Storytelling & Narration</option>
            </select>
            <span className="absolute right-8 top-1/2 -translate-y-1/2 text-[10px] text-fg-subtle font-mono pointer-events-none">
              Default
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-fg-subtle absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* 2 Columns: Host Voice & Guest Voice */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-bold text-fg ">Host Voice</label>
            <div className="relative">
              <select
                value={hostVoice}
                onChange={(e) => setHostVoice(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-2xl border border-line bg-surface text-fg font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer pr-8"
              >
                <option value="Alex">Alex</option>
                <option value="Marcus">Marcus</option>
                <option value="Rachel">Rachel</option>
                <option value="Liam">Liam</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-fg-subtle absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-fg ">Guest Voice</label>
            <div className="relative">
              <select
                value={guestVoice}
                onChange={(e) => setGuestVoice(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-2xl border border-line bg-surface text-fg font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer pr-8"
              >
                <option value="Morgan">Morgan</option>
                <option value="Sophia">Sophia</option>
                <option value="Elena">Elena</option>
                <option value="David">David</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-fg-subtle absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* 2 Columns: Voice Engine & Language */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-bold text-fg ">Voice Engine</label>
            <div className="relative">
              <select
                value={voiceEngine}
                onChange={(e) => setVoiceEngine(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-2xl border border-line bg-surface text-fg font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer pr-24"
              >
                <option value="Eleven AI v2">Eleven AI v2</option>
                <option value="OpenAI Whisper HD">OpenAI Whisper HD</option>
                <option value="Google Gemini Voice">Google Gemini Voice</option>
              </select>
              <span className="absolute right-8 top-1/2 -translate-y-1/2 text-[9px] px-1.5 py-0.5 rounded-md bg-canvas-subtle text-fg-muted font-mono pointer-events-none">
                Multilingual
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-fg-subtle absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-fg ">Language</label>
            <div className="relative">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-2xl border border-line bg-surface text-fg font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer pr-8"
              >
                <option value="Auto-detect">Auto-detect</option>
                <option value="Turkish (TR)">Turkish (TR)</option>
                <option value="English (US)">English (US)</option>
                <option value="German (DE)">German (DE)</option>
                <option value="Spanish (ES)">Spanish (ES)</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-fg-subtle absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Audio Quality */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-fg ">Audio Quality</label>
          <div className="relative">
            <select
              value={audioQuality}
              onChange={(e) => setAudioQuality(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-2xl border border-line bg-surface text-fg font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer pr-8"
            >
              <option value="Studio Quality">Studio Quality (320kbps Lossless)</option>
              <option value="High Quality">High Quality (192kbps MP3)</option>
              <option value="Compressed Web">Compressed Web (128kbps Fast Stream)</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-fg-subtle absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* 5. GENERATED PREVIEW SIMULATION PLAYER (If generated) */}
      {generatedAudioReady && (
        <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-2 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-blue-950 dark:text-blue-200">
                Podcast Hazır: {uploadedFile?.name || 'Show'} ({formatStyle})
              </span>
            </div>
            <Badge tone="green" size="sm" casing="normal">03:42</Badge>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md active:scale-95 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <div className="flex-1 h-2 bg-blue-200 dark:bg-blue-900 rounded-full overflow-hidden">
              <div
                className={`h-full bg-blue-600 rounded-full transition-all duration-300 ${
                  isPlaying ? 'w-2/3 animate-pulse' : 'w-1/4'
                }`}
              />
            </div>
          </div>
        </div>
      )}

      {/* 6. BOTTOM ACTION BUTTONS: Presets / Recent Pill + Generate Button */}
      <div className="flex items-center justify-between pt-2 border-t border-line ">
        <button
          type="button"
          onClick={() => alert('Son kullanılan şablonlar açıldı')}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border border-line hover:bg-surface-muted text-xs font-semibold text-fg transition-all cursor-pointer shadow-xs"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-500" />
          <span>Recent</span>
          <ChevronDown className="w-3 h-3 text-fg-subtle" />
        </button>

        <button
          type="button"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="flex items-center gap-2 px-7 py-2.5 rounded-full bg-fg hover:bg-fg/85 text-canvas text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <span className="w-3.5 h-3.5 border-2 border-surface/60 border-t-surface rounded-full animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <span>Generate</span>
          )}
        </button>
      </div>
    </div>
  );

  if (standalone) {
    return content;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      {content}
    </div>
  );
};

