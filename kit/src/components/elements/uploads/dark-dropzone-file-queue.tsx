// Ported from MyUILibrary (DarkDropzoneFileQueue) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { UploadCloud, FileText, X, FileArchive, FileSpreadsheet } from "@/lib/icons";

export interface UploadedFileItem {
  id: string;
  name: string;
  size: string;
  type?: 'pdf' | 'zip' | 'xlsx' | 'other';
}

export interface DarkDropzoneFileQueueProps {
  title?: string;
  subtitle?: string;
  hintText?: string;
  initialFiles?: UploadedFileItem[];
  onFilesChange?: (files: UploadedFileItem[]) => void;
  className?: string;
}

export const DEFAULT_DROPZONE_FILES: UploadedFileItem[] = [
  {
    id: 'f1',
    name: 'document.pdf',
    size: '34 byte',
    type: 'pdf',
  },
  {
    id: 'f2',
    name: 'showcase.zip',
    size: '66 byte',
    type: 'zip',
  },
  {
    id: 'f3',
    name: 'data.xlsx',
    size: '47 byte',
    type: 'xlsx',
  },
];

export const DarkDropzoneFileQueue: React.FC<DarkDropzoneFileQueueProps> = ({
  title = 'Upload files',
  subtitle = 'Drag & drop or click to browse',
  hintText = 'All files • Max 10 files • Up to 100MB',
  initialFiles = DEFAULT_DROPZONE_FILES,
  onFilesChange,
  className = '',
}) => {
  const [files, setFiles] = useState<UploadedFileItem[]>(initialFiles);
  const [isDragging, setIsDragging] = useState(false);

  const removeFile = (id: string) => {
    const updated = files.filter((f) => f.id !== id);
    setFiles(updated);
    onFilesChange?.(updated);
  };

  const removeAllFiles = () => {
    setFiles([]);
    onFilesChange?.([]);
  };

  const addSampleFile = () => {
    const newFile: UploadedFileItem = {
      id: `f-${Date.now()}`,
      name: `presentation_${files.length + 1}.pptx`,
      size: `${Math.floor(Math.random() * 80 + 20)} KB`,
      type: 'other',
    };
    const updated = [...files, newFile];
    setFiles(updated);
    onFilesChange?.(updated);
  };

  const renderFileIcon = (type?: string) => {
    switch (type) {
      case 'zip':
        return <FileArchive className="w-4 h-4 text-purple-400 shrink-0" />;
      case 'xlsx':
        return <FileSpreadsheet className="w-4 h-4 text-emerald-400 shrink-0" />;
      default:
        return <FileText className="w-4 h-4 text-blue-400 shrink-0" />;
    }
  };

  return (
    <div
      className={`w-full max-w-md mx-auto bg-[#07090E] p-6 sm:p-7 rounded-3xl border border-slate-800 shadow-2xl select-none font-sans ${className}`}
    >
      {/* 1. Drag & Drop Upload Zone (Görseldeki Koyu Mavi Çerçeveli Kesikli Alan) */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          addSampleFile();
        }}
        onClick={addSampleFile}
        className={`relative rounded-2xl border border-dashed transition-all duration-200 p-8 flex flex-col items-center justify-center text-center cursor-pointer group ${
          isDragging
            ? 'bg-[#15233D] border-blue-400 shadow-lg shadow-blue-500/10 scale-[0.99]'
            : 'bg-[#10192B] border-blue-500/30 hover:border-blue-500/50 hover:bg-[#131F36]'
        }`}
      >
        {/* Upload Circle Icon */}
        <div className="w-9 h-9 rounded-full bg-[#1A2846] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
          <UploadCloud className="w-4 h-4 text-blue-400" />
        </div>

        {/* Title */}
        <h4 className="text-xs sm:text-sm font-semibold text-white tracking-tight">
          {title}
        </h4>

        {/* Subtitle */}
        <p className="text-[11px] text-fg-subtle mt-1">
          {subtitle}
        </p>

        {/* File restrictions hint */}
        <span className="text-[9px] text-fg-muted mt-2 tracking-wide font-mono">
          {hintText}
        </span>
      </div>

      {/* 2. Uploaded Files Queue List (Görseldeki 3 Dosya Satırı) */}
      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((file) => (
            <div
              key={file.id}
              className="px-4 py-2.5 rounded-xl bg-[#0F1626] border border-slate-800/80 flex items-center justify-between gap-3 group hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                {renderFileIcon(file.type)}
                <div className="truncate">
                  <p className="text-xs font-medium text-slate-200 truncate">
                    {file.name}
                  </p>
                  <p className="text-[10px] text-fg-muted font-mono">
                    {file.size}
                  </p>
                </div>
              </div>

              {/* Remove file 'x' button */}
              <button
                type="button"
                onClick={() => removeFile(file.id)}
                aria-label={`Kaldır ${file.name}`}
                className="p-1 rounded-md text-fg-muted hover:text-slate-200 hover:bg-surface/10 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 3. Bottom 'Remove all files' or Reset button */}
      <div className="mt-4 flex items-center justify-between">
        {files.length > 0 ? (
          <button
            type="button"
            onClick={removeAllFiles}
            className="text-[11px] font-medium text-fg-subtle hover:text-rose-400 px-3 py-1.5 rounded-lg border border-slate-800 bg-[#0E131F] hover:border-rose-900/50 transition-colors cursor-pointer"
          >
            Remove all files
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setFiles(DEFAULT_DROPZONE_FILES)}
            className="text-[11px] font-medium text-blue-400 hover:text-blue-300 px-3 py-1.5 rounded-lg border border-blue-900/40 bg-[#0F1626] transition-colors cursor-pointer"
          >
            Varsayılan Dosyaları Yükle
          </button>
        )}

        <span className="text-[10px] text-fg-muted font-mono">
          {files.length} dosya yüklendi
        </span>
      </div>
    </div>
  );
};

