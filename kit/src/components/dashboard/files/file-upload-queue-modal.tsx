// Ported from MyUILibrary (FileUploadQueueModal) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  UploadCloud,
  X,
  Play,
  Pause,
  Check,
  FileText,
  Image as ImageIcon,
  Video,
  Archive,
} from "@/lib/icons";

export type UploadStatus = 'uploaded' | 'uploading' | 'paused' | 'waiting' | 'error';

export interface QueueFileItem {
  id: string;
  name: string;
  type: 'image' | 'video' | 'archive' | 'pdf';
  size: string;
  status: UploadStatus;
  progressPercent: number;
}

export interface FileUploadQueueModalProps {
  modalTitle?: string;
  targetFolder?: string;
  totalTransferredSummary?: string;
  initialQueue?: QueueFileItem[];
  onClose?: () => void;
  className?: string;
}

export const DEFAULT_UPLOAD_QUEUE: QueueFileItem[] = [
  {
    id: 'uq-1',
    name: 'hero-still-a.png',
    type: 'image',
    size: '4.2 MB',
    status: 'uploaded',
    progressPercent: 100,
  },
  {
    id: 'uq-2',
    name: 'sizzle-30s.mp4',
    type: 'video',
    size: '164.0 MB',
    status: 'paused',
    progressPercent: 80,
  },
  {
    id: 'uq-3',
    name: 'press-kit.zip',
    type: 'archive',
    size: '240.0 MB',
    status: 'waiting',
    progressPercent: 0,
  },
  {
    id: 'uq-4',
    name: 'billboard-2400.png',
    type: 'image',
    size: '12.4 MB',
    status: 'waiting',
    progressPercent: 0,
  },
];

export const FileUploadQueueModal: React.FC<FileUploadQueueModalProps> = ({
  modalTitle = 'Upload to Spring Campaign',
  targetFolder: _targetFolder = 'Spring Campaign',
  totalTransferredSummary = '139.6 MB of 420.6 MB transferred',
  initialQueue = DEFAULT_UPLOAD_QUEUE,
  onClose,
  className = '',
}) => {
  const [queue, setQueue] = useState<QueueFileItem[]>(initialQueue);

  const completedCount = queue.filter((i) => i.status === 'uploaded').length;

  const togglePause = (id: string) => {
    setQueue((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.status === 'paused') {
          return { ...item, status: 'uploading' };
        } else if (item.status === 'uploading' || item.status === 'waiting') {
          return { ...item, status: 'paused' };
        }
        return item;
      })
    );
  };

  const removeItem = (id: string) => {
    setQueue((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCompleted = () => {
    setQueue((prev) => prev.filter((i) => i.status !== 'uploaded'));
  };

  const cancelAll = () => {
    setQueue([]);
  };

  const getItemIcon = (type: QueueFileItem['type']) => {
    switch (type) {
      case 'image':
        return <ImageIcon className="w-4 h-4 text-fg-subtle" />;
      case 'video':
        return <Video className="w-4 h-4 text-fg-subtle" />;
      case 'archive':
        return <Archive className="w-4 h-4 text-fg-subtle" />;
      case 'pdf':
        return <FileText className="w-4 h-4 text-fg-subtle" />;
    }
  };

  return (
    <div
      className={`w-full max-w-2xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/10 p-6 select-none shadow-2xl space-y-5 ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex items-start justify-between text-left pb-4 border-b border-surface/5">
        <div className="space-y-0.5">
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {modalTitle}
          </h3>
          <p className="text-xs text-fg-subtle font-mono">
            {completedCount} of {queue.length} complete · 420.6 MB total
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-7 h-7 rounded-lg bg-[#141620] hover:bg-[#1C1F2C] border border-surface/5 flex items-center justify-center text-fg-subtle hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* ================= DROPZONE AREA ================= */}
      <div className="border border-dashed border-surface/10 hover:border-surface/20 bg-[#0E1016]/60 hover:bg-[#12141C]/60 rounded-2xl p-7 text-center space-y-2.5 transition-all cursor-pointer group">
        <div className="w-10 h-10 rounded-2xl bg-[#161822] border border-surface/5 flex items-center justify-center mx-auto text-fg-subtle group-hover:text-white transition-colors">
          <UploadCloud className="w-5 h-5" />
        </div>
        <div className="space-y-0.5">
          <div className="text-xs sm:text-sm font-semibold text-white tracking-tight">
            Drop files here or click to browse
          </div>
          <p className="text-[11px] text-fg-subtle">
            Up to 2 GB per file. Images, video, PDF and archives.
          </p>
        </div>
      </div>

      {/* ================= QUEUE LIST ================= */}
      <div className="space-y-2.5 text-left">
        <h4 className="text-xs font-semibold text-fg-subtle tracking-tight">Queue</h4>

        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {queue.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#161822] border border-surface/5 flex items-center justify-center shrink-0">
                    {getItemIcon(item.type)}
                  </div>
                  <div>
                    <span className="font-semibold text-white text-xs">
                      {item.name}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-fg-subtle">
                    {item.size}
                  </span>

                  {item.status === 'uploaded' ? (
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="p-1 text-fg-muted hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => togglePause(item.id)}
                      className="p-1 text-fg-subtle hover:text-white transition-colors cursor-pointer"
                    >
                      {item.status === 'uploading' ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Progress bar or status text */}
              {item.status === 'uploaded' ? (
                <div className="flex items-center gap-1.5 text-[11px] text-fg-subtle">
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span>Uploaded</span>
                </div>
              ) : (
                <div className="space-y-1.5 pt-0.5">
                  <div className="w-full h-1 bg-inverse rounded-full overflow-hidden">
                    <div
                      className="h-full bg-surface transition-all duration-300 rounded-full"
                      style={{ width: `${item.progressPercent}%` }}
                    />
                  </div>
                  <div className="text-[10px] font-mono text-fg-muted">
                    {item.status === 'paused'
                      ? `Paused at ${item.progressPercent}%`
                      : item.status === 'uploading'
                      ? `Uploading ${item.progressPercent}%`
                      : 'Waiting'}
                  </div>
                </div>
              )}
            </div>
          ))}

          {queue.length === 0 && (
            <div className="py-8 text-center text-fg-muted text-xs">
              Upload queue is empty.
            </div>
          )}
        </div>
      </div>

      {/* ================= BOTTOM ACTION FOOTER ================= */}
      <div className="flex items-center justify-between pt-3 border-t border-surface/5 text-xs">
        <div className="font-mono text-[11px] text-fg-subtle">
          {totalTransferredSummary}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={cancelAll}
            className="px-3 py-1.5 font-semibold text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            Cancel all
          </button>

          <button
            type="button"
            onClick={clearCompleted}
            className="px-4 py-2 rounded-xl bg-surface hover:bg-line text-fg font-bold transition-all cursor-pointer shadow-xs active:scale-95"
          >
            Clear completed
          </button>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const StorageUploadProgressModal = FileUploadQueueModal;
export const CloudTransferQueueModal = FileUploadQueueModal;
export const BackgroundUploadManager = FileUploadQueueModal;

