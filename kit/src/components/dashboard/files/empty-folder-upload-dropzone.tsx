// Ported from MyUILibrary (EmptyFolderUploadDropzone) onto kit tokens.
import * as React from "react";
import { useState, useRef } from "react";
import {
  Folder,
  Upload,
  Link2,
  ChevronRight,
  CheckCircle2,
} from "@/lib/icons";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  active?: boolean;
}

export interface EmptyFolderUploadDropzoneProps {
  breadcrumbs?: BreadcrumbItem[];
  title?: string;
  description?: string;
  storageInfo?: string;
  allowedFormats?: string[];
  className?: string;
  onUpload?: (files: FileList) => void;
  onImportLink?: (url: string) => void;
}

export const DEFAULT_BREADCRUMBS: BreadcrumbItem[] = [
  { label: 'Northwind' },
  { label: 'Brand' },
  { label: '2025 refresh', active: true },
];

export const DEFAULT_FORMATS: string[] = ['PDF', 'PNG', 'JPG', 'SVG', 'FIG', 'MP4'];

export const EmptyFolderUploadDropzone: React.FC<EmptyFolderUploadDropzoneProps> = ({
  breadcrumbs = DEFAULT_BREADCRUMBS,
  title = 'This folder is empty',
  description = 'Drag files anywhere in this area, or add them from your computer. Everything here is shared with the Brand team.',
  storageInfo = 'Up to 2 GB per file · 46 GB of 100 GB used in this workspace',
  allowedFormats = DEFAULT_FORMATS,
  className = '',
  onUpload,
  onImportLink,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [linkInput, setLinkInput] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFiles = (files: FileList) => {
    onUpload?.(files);
    setUploadSuccess(`${files.length} file(s) queued for upload`);
    setTimeout(() => setUploadSuccess(null), 3500);
  };

  const handleLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (linkInput.trim()) {
      onImportLink?.(linkInput.trim());
      setUploadSuccess(`Import started from ${linkInput.trim()}`);
      setLinkInput('');
      setIsLinkModalOpen(false);
      setTimeout(() => setUploadSuccess(null), 3500);
    }
  };

  return (
    <div className={`w-full max-w-4xl mx-auto space-y-3 font-sans text-left ${className}`}>
      {/* ================= BREADCRUMBS ================= */}
      <nav aria-label="Breadcrumbs" className="flex items-center gap-1.5 text-xs text-fg-subtle select-none">
        {breadcrumbs.map((item, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-fg-body shrink-0" />}
            <span
              className={
                item.active
                  ? 'font-bold text-white'
                  : 'hover:text-slate-200 transition-colors cursor-pointer'
              }
            >
              {item.label}
            </span>
          </React.Fragment>
        ))}
      </nav>

      {/* ================= DROPZONE CARD ================= */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative w-full rounded-2xl bg-[#0C0D12] border-2 border-dashed transition-all p-8 sm:p-14 flex flex-col items-center justify-center text-center select-none min-h-[380px] sm:min-h-[440px] shadow-2xl overflow-hidden ${
          isDragging
            ? 'border-indigo-500/80 bg-indigo-950/10'
            : 'border-surface/10 hover:border-surface/20'
        }`}
      >
        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              handleFiles(e.target.files);
            }
          }}
        />

        {/* Upload Success Toast Alert */}
        {uploadSuccess && (
          <div className="absolute top-4 inset-x-4 max-w-md mx-auto py-2 px-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center justify-center gap-2 shadow-lg backdrop-blur-md duration-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-medium truncate">{uploadSuccess}</span>
          </div>
        )}

        <div className="max-w-md space-y-4 flex flex-col items-center">
          {/* Centered Folder Icon Box */}
          <div className="w-12 h-12 rounded-xl bg-[#181B26] border border-surface/10 flex items-center justify-center shadow-md text-fg-subtle">
            <Folder className="w-5 h-5" />
          </div>

          {/* Heading */}
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {title}
          </h2>

          {/* Subtitle / Description */}
          <p className="text-xs sm:text-[13px] text-fg-subtle leading-relaxed font-sans">
            {description}
          </p>

          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 rounded-xl bg-surface hover:bg-canvas-subtle text-fg text-xs font-semibold flex items-center gap-2 shadow-md transition-transform active:scale-95 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload files
            </button>

            <button
              type="button"
              onClick={() => setIsLinkModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-[#181B26] hover:bg-[#202434] text-slate-200 hover:text-white border border-surface/10 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-xs"
            >
              <Link2 className="w-3.5 h-3.5" />
              Import from a link
            </button>
          </div>

          {/* Allowed File Format Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-3">
            {allowedFormats.map((format) => (
              <span
                key={format}
                className="px-2 py-0.5 rounded-md bg-[#161822] border border-surface/10 text-[10px] font-mono text-fg-subtle"
              >
                {format}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ================= FOOTER WORKSPACE STORAGE INFO ================= */}
      <div className="text-[11px] text-fg-muted font-sans px-1">
        {storageInfo}
      </div>

      {/* ================= IMPORT LINK MODAL ================= */}
      {isLinkModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#12141C] border border-surface/15 p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">Import from a link</h3>
              <button
                type="button"
                onClick={() => setIsLinkModalOpen(false)}
                className="text-xs text-fg-subtle hover:text-white"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleLinkSubmit} className="space-y-3">
              <input
                type="url"
                required
                placeholder="https://example.com/asset.png"
                value={linkInput}
                onChange={(e) => setLinkInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#090A0E] border border-surface/15 text-xs text-slate-200 placeholder-fg-subtle focus:outline-none focus:border-surface/40"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsLinkModalOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-fg-subtle hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-surface text-fg text-xs font-semibold hover:bg-canvas-subtle"
                >
                  Import
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Convenient Export Aliases
export const BrandFolderEmptyState = EmptyFolderUploadDropzone;
export const WorkspaceUploadDropzone = EmptyFolderUploadDropzone;
export const FileVaultEmptyFolder = EmptyFolderUploadDropzone;

