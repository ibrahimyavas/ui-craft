// Ported from MyUILibrary (FloatingDocumentToolbar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Pencil, Eye, MessageSquare, Clock, MoreHorizontal, Share2 } from "@/lib/icons";

export interface FloatingDocumentToolbarProps {
  documentTitle?: string;
  initialMode?: 'edit' | 'preview';
  onModeChange?: (mode: 'edit' | 'preview') => void;
  onShareClick?: () => void;
  onCommentsClick?: () => void;
  onHistoryClick?: () => void;
  className?: string;
}

export const FloatingDocumentToolbar: React.FC<FloatingDocumentToolbarProps> = ({
  documentTitle = 'Product Roadmap Q3',
  initialMode = 'edit',
  onModeChange,
  onShareClick,
  onCommentsClick,
  onHistoryClick,
  className = '',
}) => {
  const [mode, setMode] = useState<'edit' | 'preview'>(initialMode);

  const handleModeToggle = (next: 'edit' | 'preview') => {
    setMode(next);
    onModeChange?.(next);
  };

  return (
    <div
      className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-surface border border-line/90 shadow-xl select-none ${className}`}
    >
      {/* 1. Document Title */}
      <span className="text-xs sm:text-sm font-bold text-fg px-2">
        {documentTitle}
      </span>

      {/* 2. Edit / Preview Segmented Switcher */}
      <div className="flex items-center p-0.5 bg-canvas-subtle rounded-full border border-line/50 ">
        <button
          type="button"
          onClick={() => handleModeToggle('edit')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            mode === 'edit'
              ? 'bg-surface text-fg shadow-2xs'
              : 'text-fg-muted hover:text-fg '
          }`}
        >
          <Pencil className="w-3 h-3" />
          <span>Edit</span>
        </button>

        <button
          type="button"
          onClick={() => handleModeToggle('preview')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            mode === 'preview'
              ? 'bg-surface text-fg shadow-2xs'
              : 'text-fg-muted hover:text-fg '
          }`}
        >
          <Eye className="w-3 h-3" />
          <span>Preview</span>
        </button>
      </div>

      {/* 3. Divider Line */}
      <div className="h-4 w-px bg-line " />

      {/* 4. Action Icons: Comments, History, More */}
      <div className="flex items-center gap-1 text-fg-muted ">
        <button
          type="button"
          onClick={onCommentsClick}
          className="p-1.5 rounded-full hover:bg-canvas-subtle hover:text-fg transition-colors cursor-pointer"
          title="Yorumlar"
        >
          <MessageSquare className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onHistoryClick}
          className="p-1.5 rounded-full hover:bg-canvas-subtle hover:text-fg transition-colors cursor-pointer"
          title="Sürüm Geçmişi"
        >
          <Clock className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          className="p-1.5 rounded-full hover:bg-canvas-subtle hover:text-fg transition-colors cursor-pointer"
          title="Diğer Seçenekler"
        >
          <MoreHorizontal className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 5. Solid Black Share Button */}
      <button
        type="button"
        onClick={onShareClick}
        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-fg text-canvas hover:bg-fg/85 text-xs font-semibold transition-all cursor-pointer shadow-xs active:scale-95 ml-1"
      >
        <Share2 className="w-3 h-3" />
        <span>Share</span>
      </button>
    </div>
  );
};

