// Ported from MyUILibrary (FileTypeIconMatrix) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export type FileCategory = 'all' | 'documents' | 'data-code' | 'media' | 'archives';

export interface FileFormatItem {
  id: string;
  ext: string;
  badgeBg: string;
  badgeTextColor?: string;
  category: 'documents' | 'data-code' | 'media' | 'archives';
  typeLabel: string;
}

export const FILE_FORMAT_LIST: FileFormatItem[] = [
  // Row 1: Documents & Sheets
  { id: 'txt', ext: 'TXT', badgeBg: 'bg-[#4B5563]', category: 'documents', typeLabel: 'Text Document' },
  { id: 'doc', ext: 'DOC', badgeBg: 'bg-[#2563EB]', category: 'documents', typeLabel: 'Word Document' },
  { id: 'pdf', ext: 'PDF', badgeBg: 'bg-[#DC2626]', category: 'documents', typeLabel: 'PDF Document' },
  { id: 'md', ext: 'MD', badgeBg: 'bg-[#374151]', category: 'documents', typeLabel: 'Markdown File' },
  { id: 'mdx', ext: 'MDX', badgeBg: 'bg-[#1F2937]', category: 'documents', typeLabel: 'MDX Component Doc' },
  { id: 'xls', ext: 'XLS', badgeBg: 'bg-[#059669]', category: 'documents', typeLabel: 'Excel Spreadsheet' },

  // Row 2: Data, Archives & Slides
  { id: 'csv', ext: 'CSV', badgeBg: 'bg-[#047857]', category: 'data-code', typeLabel: 'CSV Data Sheet' },
  { id: 'zip', ext: 'ZIP', badgeBg: 'bg-[#9333EA]', category: 'archives', typeLabel: 'Zip Archive' },
  { id: 'tar', ext: 'TAR', badgeBg: 'bg-[#D97706]', category: 'archives', typeLabel: 'Tarball Archive' },
  { id: 'ppt', ext: 'PPT', badgeBg: 'bg-[#EA580C]', category: 'documents', typeLabel: 'PowerPoint Presentation' },
  { id: 'pptx', ext: 'PPTX', badgeBg: 'bg-[#F97316]', category: 'documents', typeLabel: 'PowerPoint XML' },
  { id: 'json', ext: 'JSON', badgeBg: 'bg-[#EAB308]', badgeTextColor: 'text-fg', category: 'data-code', typeLabel: 'JSON Object Data' },

  // Row 3: Code & Media
  { id: 'css', ext: 'CSS', badgeBg: 'bg-[#2563EB]', category: 'data-code', typeLabel: 'CSS Stylesheet' },
  { id: 'code', ext: 'CODE', badgeBg: 'bg-[#EA580C]', category: 'data-code', typeLabel: 'Source Code' },
  { id: 'png', ext: 'PNG', badgeBg: 'bg-[#4B5563]', category: 'media', typeLabel: 'PNG Raster Image' },
  { id: 'jpg', ext: 'JPG', badgeBg: 'bg-[#059669]', category: 'media', typeLabel: 'JPEG Image' },
  { id: 'img', ext: 'IMG', badgeBg: 'bg-[#DB2777]', category: 'media', typeLabel: 'Vector / Graphic' },
  { id: 'video', ext: 'VIDEO', badgeBg: 'bg-[#059669]', category: 'media', typeLabel: 'Video File' },
];

export interface FileTypeIconCardProps {
  item: FileFormatItem;
  size?: 'sm' | 'md' | 'lg';
  onClick?: (item: FileFormatItem) => void;
  className?: string;
}

export const FileTypeIconCard: React.FC<FileTypeIconCardProps> = ({
  item,
  size = 'md',
  onClick,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-14 h-18 p-1.5',
    md: 'w-18 h-22 p-2.5',
    lg: 'w-24 h-30 p-3.5',
  };

  const renderInnerGraphic = () => {
    switch (item.id) {
      // 1. Text lines
      case 'txt':
      case 'doc':
      case 'pdf':
        return (
          <div className="w-full flex flex-col space-y-1.5 pt-1">
            <div className="w-7/12 h-1 bg-line-strong rounded-xs" />
            <div className="w-full h-1 bg-line rounded-xs" />
            <div className="w-10/12 h-1 bg-line rounded-xs" />
            <div className="w-8/12 h-1 bg-line rounded-xs" />
          </div>
        );

      // 2. Markdown / Docs with icon / title
      case 'md':
      case 'mdx':
        return (
          <div className="w-full flex flex-col space-y-1 pt-1">
            <div className="flex items-center gap-1 mb-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-fg-subtle " />
              <div className="w-5 h-1 bg-line-strong rounded-xs" />
            </div>
            <div className="w-full h-0.5 bg-line rounded-xs" />
            <div className="w-9/12 h-0.5 bg-line rounded-xs" />
            <div className="w-11/12 h-0.5 bg-line rounded-xs" />
          </div>
        );

      // 3. Spreadsheet table (XLS)
      case 'xls':
        return (
          <div className="w-full grid grid-cols-2 gap-1 pt-1">
            <div className="h-2.5 bg-line-strong rounded-xs" />
            <div className="h-2.5 bg-line-strong rounded-xs" />
            <div className="h-2 bg-line rounded-xs" />
            <div className="h-2 bg-line rounded-xs" />
            <div className="h-2 bg-canvas-subtle rounded-xs" />
            <div className="h-2 bg-canvas-subtle rounded-xs" />
          </div>
        );

      // 4. CSV pills + rows
      case 'csv':
        return (
          <div className="w-full flex flex-col space-y-1.5 pt-1">
            <div className="flex items-center justify-between gap-0.5">
              <div className="w-3.5 h-1 rounded-full bg-line-strong " />
              <div className="w-3.5 h-1 rounded-full bg-line-strong " />
              <div className="w-3.5 h-1 rounded-full bg-line-strong " />
            </div>
            <div className="w-full h-1 bg-line rounded-xs" />
            <div className="w-10/12 h-1 bg-line rounded-xs" />
            <div className="w-8/12 h-1 bg-canvas-subtle rounded-xs" />
          </div>
        );

      // 5. ZIP & TAR Zipper teeth pattern
      case 'zip':
      case 'tar':
        return (
          <div className="w-full h-full flex flex-col items-center justify-center space-y-1 py-1">
            <div className="w-2.5 h-1 rounded-xs bg-line-strong " />
            <div className="w-2 h-1 rounded-xs bg-fg-subtle translate-x-1" />
            <div className="w-2 h-1 rounded-xs bg-fg-subtle -translate-x-1" />
            <div className="w-2 h-1 rounded-xs bg-fg-subtle translate-x-1" />
            <div className="w-2.5 h-1 rounded-xs bg-line-strong " />
          </div>
        );

      // 6. Presentation slide layout (PPT, PPTX)
      case 'ppt':
      case 'pptx':
        return (
          <div className="w-full flex flex-col items-center pt-1 space-y-1">
            {/* Orange circular media thumbnail */}
            <div className="w-3.5 h-3.5 rounded-full bg-orange-300 dark:bg-orange-600/60 mb-0.5" />
            <div className="w-8/12 h-0.5 bg-line-strong rounded-xs" />
            <div className="w-10/12 h-0.5 bg-line rounded-xs" />
          </div>
        );

      // 7. JSON data brackets
      case 'json':
        return (
          <div className="w-full flex items-center justify-between text-[11px] font-mono font-bold text-fg-subtle px-0.5 pt-1">
            <span>{'{'}</span>
            <div className="flex flex-col space-y-1 flex-1 mx-1">
              <div className="w-6 h-0.5 bg-line-strong " />
              <div className="w-4 h-0.5 bg-line-strong ml-1" />
            </div>
            <span>{'}'}</span>
          </div>
        );

      // 8. CSS styling brackets
      case 'css':
        return (
          <div className="w-full flex items-center justify-between text-[11px] font-mono font-bold text-blue-400 dark:text-blue-500 px-0.5 pt-1">
            <span>{'{'}</span>
            <div className="flex flex-col space-y-1 flex-1 mx-1">
              <div className="w-5 h-0.5 bg-blue-300 dark:bg-blue-600" />
              <div className="w-5 h-0.5 bg-blue-200 dark:bg-blue-700" />
            </div>
            <span>{'}'}</span>
          </div>
        );

      // 9. Source code tags < >
      case 'code':
        return (
          <div className="w-full flex items-center justify-between text-[10px] font-mono font-bold text-orange-400 dark:text-orange-500 px-0.5 pt-1">
            <span>{'<'}</span>
            <div className="flex flex-col space-y-1 flex-1 mx-1">
              <div className="w-4 h-0.5 bg-emerald-400 dark:bg-emerald-500" />
              <div className="w-5 h-0.5 bg-cyan-400 dark:bg-cyan-500" />
            </div>
            <span>{'>'}</span>
          </div>
        );

      // 10. Photo raster images (PNG, JPG, IMG)
      case 'png':
      case 'jpg':
      case 'img':
        return (
          <div className="w-full flex flex-col items-center justify-center pt-1.5">
            {/* Sun circle */}
            <div className="w-3 h-3 rounded-full bg-amber-300 dark:bg-amber-500/80 mb-1 shadow-2xs" />
            {/* Horizon bar */}
            <div className="w-8/12 h-1 bg-line rounded-xs" />
          </div>
        );

      // 11. Video media player
      case 'video':
        return (
          <div className="w-full flex flex-col items-center justify-center pt-1.5">
            {/* Play triangle */}
            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[7px] border-l-emerald-500 dark:border-l-emerald-400 ml-0.5 mb-1.5" />
            <div className="w-9/12 h-1 bg-line rounded-xs" />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      onClick={() => onClick?.(item)}
      className={`relative ${sizeClasses[size]} bg-surface rounded-xl border border-line/80 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between cursor-pointer group select-none ${className}`}
    >
      {/* Top subtle wireframe content */}
      <div className="flex-1 w-full overflow-hidden flex items-start justify-center">
        {renderInnerGraphic()}
      </div>

      {/* Bottom right overlapping file extension badge */}
      <div className="flex justify-end mt-1">
        <span
          className={`px-1.5 py-0.5 rounded-md text-[9px] font-mono font-black tracking-wider leading-none uppercase shadow-2xs ${item.badgeBg} ${
            item.badgeTextColor || 'text-white'
          }`}
        >
          {item.ext}
        </span>
      </div>
    </div>
  );
};

export interface FileTypeIconMatrixProps {
  items?: FileFormatItem[];
  selectedCategory?: FileCategory;
  showFilters?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onSelectFileFormat?: (item: FileFormatItem) => void;
  className?: string;
}

export const FileTypeIconMatrix: React.FC<FileTypeIconMatrixProps> = ({
  items = FILE_FORMAT_LIST,
  selectedCategory: initialCategory = 'all',
  showFilters = true,
  size = 'md',
  onSelectFileFormat,
  className = '',
}) => {
  const [activeCategory, setActiveCategory] = useState<FileCategory>(initialCategory);
  const [selectedItem, setSelectedItem] = useState<FileFormatItem | null>(null);

  const filteredItems = activeCategory === 'all'
    ? items
    : items.filter((it) => it.category === activeCategory);

  const handleCardClick = (item: FileFormatItem) => {
    setSelectedItem(item);
    onSelectFileFormat?.(item);
  };

  return (
    <div className={`w-full max-w-3xl mx-auto flex flex-col items-center select-none py-6 ${className}`}>
      {/* 1. Optional Filter Pills */}
      {showFilters && (
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8 p-1 bg-canvas-subtle rounded-2xl border border-line/60 ">
          {(
            [
              { id: 'all', label: 'Tüm Formatlar (18)' },
              { id: 'documents', label: 'Belgeler (DOC, PDF, MD...)' },
              { id: 'data-code', label: 'Veri & Kod (JSON, CSV, CSS...)' },
              { id: 'media', label: 'Medya (PNG, JPG, VIDEO...)' },
              { id: 'archives', label: 'Arşivler (ZIP, TAR)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-surface text-fg shadow-xs'
                  : 'text-fg-muted hover:text-fg '
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* 2. Responsive 6-Column Grid matching User Screenshot */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 p-6 sm:p-8 bg-surface-muted/70 rounded-3xl border border-line/70 shadow-inner">
        {filteredItems.map((item) => (
          <div key={item.id} className="flex flex-col items-center">
            <FileTypeIconCard
              item={item}
              size={size}
              onClick={handleCardClick}
            />
          </div>
        ))}
      </div>

      {/* 3. Selected File Format Feedback Bar */}
      {selectedItem && (
        <div className="mt-6 px-4 py-2 rounded-2xl bg-surface border border-line flex items-center gap-3 shadow-xs">
          <span className={`px-2 py-0.5 rounded-md text-xs font-mono font-bold text-white ${selectedItem.badgeBg}`}>
            {selectedItem.ext}
          </span>
          <span className="text-xs text-fg font-medium">
            Seçilen Format: <strong>{selectedItem.typeLabel}</strong> (.{selectedItem.ext.toLowerCase()})
          </span>
        </div>
      )}
    </div>
  );
};

