// Ported from MyUILibrary (MinimalistDropzoneCard) onto kit tokens.
import * as React from "react";
import { useState, useRef } from "react";
import {
  Upload,
  RotateCw,
  FileText,
  X } from "@/lib/icons";

export interface MinimalistDropzoneCardProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  acceptedFormats?: string;
  maxSizeMB?: number;
  allowMultiple?: boolean;
  icon?: React.ReactNode;
  onFilesSelected?: (files: File[]) => void;
  className?: string;
}

export const MinimalistDropzoneCard: React.FC<MinimalistDropzoneCardProps> = ({
  title = 'Click to upload or drop files',
  subtitle,
  buttonText = 'Browse files',
  acceptedFormats = 'PDF, DOC/DOCX, XLSX, CSV, PNG, or JPG',
  maxSizeMB: _maxSizeMB = 25,
  allowMultiple = true,
  icon,
  onFilesSelected,
  className = '',
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<{ name: string; size: string }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const displaySubtitle = subtitle || acceptedFormats;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const filesArray = Array.from(e.dataTransfer.files);
      const mapped = filesArray.map((f) => ({
        name: f.name,
        size: `${(f.size / (1024 * 1024)).toFixed(1)} MB`,
      }));
      setSelectedFiles((prev) => [...prev, ...mapped]);
      onFilesSelected?.(filesArray);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files);
      const mapped = filesArray.map((f) => ({
        name: f.name,
        size: `${(f.size / (1024 * 1024)).toFixed(1)} MB`,
      }));
      setSelectedFiles((prev) => [...prev, ...mapped]);
      onFilesSelected?.(filesArray);
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div
      className={`w-full max-w-xl bg-surface border border-line/90 rounded-3xl p-6 sm:p-10 shadow-sm select-none ${className}`}
    >
      {/* Inner Rounded Dotted Dashed Border Box (Görseldeki Birebir Kesikli Çerçeveli Alan) */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative rounded-3xl border-2 border-dashed transition-all p-8 sm:p-14 flex flex-col items-center justify-center text-center space-y-4 ${
          isDragOver
            ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/30 scale-[1.01]'
            : 'border-line-strong bg-surface-muted/30 hover:border-line-strong '
        }`}
      >
        {/* Center Double Squircle Icon (Görseldeki Katmanlı Yuvarlak İkon) */}
        <div className="relative flex items-center justify-center mb-1">
          {/* Back Squircle Outline */}
          <div className="absolute w-14 h-14 rounded-2xl border border-line-strong rotate-6" />
          {/* Front Squircle Box */}
          <div className="relative w-14 h-14 rounded-2xl bg-surface border border-line-strong shadow-sm flex items-center justify-center text-fg ">
            {icon || <RotateCw className="w-5 h-5 stroke-[2]" />}
          </div>
        </div>

        {/* Primary & Subtitle Text */}
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-bold text-fg tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-fg-muted font-normal">
            {displaySubtitle}
          </p>
        </div>

        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          multiple={allowMultiple}
          accept=".pdf,.doc,.docx,.xlsx,.csv,.png,.jpg,.jpeg"
          className="hidden"
        />

        {/* Browse Files Pill Button (Görseldeki Kapsül Düğme) */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-line-strong bg-surface hover:bg-surface-muted text-xs sm:text-sm font-semibold text-fg transition-all shadow-xs active:scale-95 cursor-pointer mt-2"
        >
          <Upload className="w-4 h-4 text-fg-muted" />
          <span>{buttonText}</span>
        </button>
      </div>

      {/* Selected Uploaded Files List */}
      {selectedFiles.length > 0 && (
        <div className="mt-5 space-y-2 pt-4 border-t border-line animate-fade-in">
          <div className="flex items-center justify-between text-xs text-fg-muted">
            <span>Seçilen Dosyalar ({selectedFiles.length}):</span>
            <button
              type="button"
              onClick={() => setSelectedFiles([])}
              className="text-rose-500 hover:underline"
            >
              Tümünü Temizle
            </button>
          </div>

          <div className="space-y-1.5 max-h-40 overflow-y-auto">
            {selectedFiles.map((f, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-xl bg-surface-muted border border-line/80 text-xs"
              >
                <div className="flex items-center gap-2 truncate">
                  <FileText className="w-4 h-4 text-blue-500 shrink-0" />
                  <span className="font-bold text-fg truncate">{f.name}</span>
                  <span className="text-fg-subtle font-mono text-[10px]">({f.size})</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="text-fg-subtle hover:text-rose-500 transition-colors p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

