// Ported from MyUILibrary (FileUploadStatusCards) onto kit tokens.
import * as React from "react";
import { useState, useEffect } from "react";
import {
  Upload,
  CheckCircle2,
  XCircle,
  X,
  Copy,
  Check,
  RotateCcw } from "@/lib/icons";

export type UploadCardState = 'uploading' | 'success' | 'error';

export interface FileUploadStatusCardsProps {
  initialState?: UploadCardState;
  uploadingTitle?: string;
  uploadingDescription?: string;
  successTitle?: string;
  successDescription?: string;
  errorTitle?: string;
  errorDescription?: string;
  cancelButtonText?: string;
  doneButtonText?: string;
  copyLinkButtonText?: string;
  retryButtonText?: string;
  autoSimulate?: boolean;
  onDone?: () => void;
  onCancel?: () => void;
  onRetry?: () => void;
  onCopyLink?: () => void;
  className?: string;
}

export const FileUploadStatusCards: React.FC<FileUploadStatusCardsProps> = ({
  initialState = 'uploading',
  uploadingTitle = 'Just a minute...',
  uploadingDescription = 'Your file is uploading right now. Just give us a second to finish your upload.',
  successTitle = 'Your file was uploaded!',
  successDescription = 'Your file was successfully uploaded. You can copy the link to your clipboard.',
  errorTitle = 'We are so sorry!',
  errorDescription = 'There was an error and your file could not be uploaded. Would you like to try again?',
  cancelButtonText = 'Cancel',
  doneButtonText = 'Done',
  copyLinkButtonText = 'Copy Link',
  retryButtonText = 'Retry',
  autoSimulate = true,
  onDone,
  onCancel,
  onRetry,
  onCopyLink,
  className = '',
}) => {
  const [activeState, setActiveState] = useState<UploadCardState>(initialState);
  const [progress, setProgress] = useState(68);
  const [copied, setCopied] = useState(false);

  // Auto simulate progress when in uploading state
  useEffect(() => {
    if (activeState !== 'uploading' || !autoSimulate) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setActiveState('success');
          return 100;
        }
        return prev + 4;
      });
    }, 400);
    return () => clearInterval(interval);
  }, [activeState, autoSimulate]);

  const handleCopy = () => {
    setCopied(true);
    onCopyLink?.();
    setTimeout(() => setCopied(false), 2500);
  };

  const handleRetry = () => {
    setProgress(15);
    setActiveState('uploading');
    onRetry?.();
  };

  return (
    <div className={`w-full max-w-md space-y-4 select-none ${className}`}>
      {/* State Switcher Tabs */}
      <div className="flex items-center justify-between p-1 bg-canvas-subtle border border-line rounded-2xl text-xs">
        <button
          type="button"
          onClick={() => {
            setProgress(68);
            setActiveState('uploading');
          }}
          className={`flex-1 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
            activeState === 'uploading'
              ? 'bg-surface text-blue-600 dark:text-blue-400 shadow-xs font-bold'
              : 'text-fg-muted hover:text-fg '
          }`}
        >
          1. Uploading (68%)
        </button>

        <button
          type="button"
          onClick={() => setActiveState('success')}
          className={`flex-1 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
            activeState === 'success'
              ? 'bg-surface text-emerald-600 dark:text-emerald-400 shadow-xs font-bold'
              : 'text-fg-muted hover:text-fg '
          }`}
        >
          2. Success
        </button>

        <button
          type="button"
          onClick={() => setActiveState('error')}
          className={`flex-1 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
            activeState === 'error'
              ? 'bg-surface text-rose-600 dark:text-rose-400 shadow-xs font-bold'
              : 'text-fg-muted hover:text-fg '
          }`}
        >
          3. Error
        </button>
      </div>

      {/* ========================================================================= */}
      {/* 1. STATE: UPLOADING (Görseldeki 1. Mavi Parıltılı Kart) */}
      {/* ========================================================================= */}
      {activeState === 'uploading' && (
        <div className="relative rounded-2xl overflow-hidden bg-[#10141E] border border-slate-700/80 p-6 text-white shadow-2xl space-y-4 animate-fade-in">
          {/* Top-Right Ambient Blue Glow */}
          <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-blue-500/25 blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            type="button"
            onClick={onCancel}
            className="absolute top-4 right-4 text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-3.5 pr-6">
            <div className="w-7 h-7 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-400 flex items-center justify-center shrink-0 mt-0.5 animate-pulse">
              <Upload className="w-3.5 h-3.5" />
            </div>

            <div className="space-y-1 min-w-0">
              <h4 className="text-sm font-bold text-white tracking-tight">{uploadingTitle}</h4>
              <p className="text-xs text-fg-subtle leading-relaxed">
                {uploadingDescription}
              </p>
            </div>
          </div>

          {/* Progress Bar & Cancel Button Row */}
          <div className="flex items-center gap-4 pt-1">
            <div className="flex-1 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-inverse overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full transition-all duration-300 shadow-[0_0_12px_rgba(59,130,246,0.8)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <span className="text-xs font-mono font-bold text-fg-subtle">{progress}%</span>

            <button
              type="button"
              onClick={onCancel || (() => alert('Yükleme iptal edildi'))}
              className="px-3.5 py-1.5 rounded-xl bg-inverse/80 hover:bg-inverse-hover border border-slate-700 text-xs font-semibold text-fg-subtle transition-all cursor-pointer"
            >
              {cancelButtonText}
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. STATE: SUCCESS (Görseldeki 2. Zümrüt Yeşili Parıltılı Kart) */}
      {/* ========================================================================= */}
      {activeState === 'success' && (
        <div className="relative rounded-2xl overflow-hidden bg-[#0C1518] border border-emerald-800/60 p-6 text-white shadow-2xl space-y-5 animate-fade-in">
          {/* Top-Right Ambient Emerald Glow */}
          <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-emerald-500/25 blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            type="button"
            onClick={onDone}
            className="absolute top-4 right-4 text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-3.5 pr-6">
            <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
              <CheckCircle2 className="w-4 h-4" />
            </div>

            <div className="space-y-1 min-w-0">
              <h4 className="text-sm font-bold text-white tracking-tight">{successTitle}</h4>
              <p className="text-xs text-fg-subtle leading-relaxed">
                {successDescription}
              </p>
            </div>
          </div>

          {/* Action Buttons: Copy Link & Done */}
          <div className="flex items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-inverse/80 hover:bg-inverse-hover border border-slate-700 text-xs font-semibold text-slate-200 transition-all cursor-pointer active:scale-95"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : copyLinkButtonText}</span>
            </button>

            <button
              type="button"
              onClick={onDone || (() => alert('İşlem tamamlandı'))}
              className="px-5 py-2 rounded-xl bg-inverse hover:bg-inverse border border-slate-700 text-xs font-bold text-white transition-all cursor-pointer active:scale-95"
            >
              {doneButtonText}
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. STATE: ERROR (Görseldeki 3. Mercan/Kırmızı Parıltılı Kart) */}
      {/* ========================================================================= */}
      {activeState === 'error' && (
        <div className="relative rounded-2xl overflow-hidden bg-[#181114] border border-rose-900/60 p-6 text-white shadow-2xl space-y-5 animate-fade-in">
          {/* Top-Right Ambient Rose Glow */}
          <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-rose-500/25 blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            type="button"
            onClick={onCancel}
            className="absolute top-4 right-4 text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-3.5 pr-6">
            <div className="w-7 h-7 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-400 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
              <XCircle className="w-4 h-4" />
            </div>

            <div className="space-y-1 min-w-0">
              <h4 className="text-sm font-bold text-white tracking-tight">{errorTitle}</h4>
              <p className="text-xs text-fg-subtle leading-relaxed">
                {errorDescription}
              </p>
            </div>
          </div>

          {/* Action Buttons: Retry & Cancel */}
          <div className="flex items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleRetry}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-inverse/80 hover:bg-inverse-hover border border-slate-700 text-xs font-semibold text-slate-200 transition-all cursor-pointer active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{retryButtonText}</span>
            </button>

            <button
              type="button"
              onClick={onCancel || (() => alert('İptal edildi'))}
              className="px-5 py-2 rounded-xl bg-inverse hover:bg-inverse border border-slate-700 text-xs font-bold text-white transition-all cursor-pointer active:scale-95"
            >
              {cancelButtonText}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

