// Ported from MyUILibrary (DriveFolderAssetsGrid) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Folder,
  FileText,
  Image as ImageIcon,
  Video,
  ArrowUpDown,
  Share2,
  Trash2,
  MoreHorizontal,
  X,
} from "@/lib/icons";

export interface FolderItem {
  id: string;
  name: string;
  itemCount: string;
}

export interface AssetItem {
  id: string;
  name: string;
  type: 'image' | 'pdf' | 'video';
  fileFormat: string;
  size: string;
}

export interface DriveFolderAssetsGridProps {
  folderTitle?: string;
  breadcrumb?: string;
  folderStats?: string;
  initialFolders?: FolderItem[];
  initialFiles?: AssetItem[];
  className?: string;
}

export const DEFAULT_ASSET_FOLDERS: FolderItem[] = [
  { id: 'f-1', name: 'Key art', itemCount: '3 items' },
  { id: 'f-2', name: 'Social cutdowns', itemCount: '2 items' },
  { id: 'f-3', name: 'Print exports', itemCount: '3 items' },
];

export const DEFAULT_ASSET_FILES: AssetItem[] = [
  { id: 'fa-1', name: 'billboard-2400.png', type: 'image', fileFormat: 'PNG', size: '12.4 MB' },
  { id: 'fa-2', name: 'campaign-brief.pdf', type: 'pdf', fileFormat: 'PDF', size: '1.1 MB' },
  { id: 'fa-3', name: 'hero-still-a.png', type: 'image', fileFormat: 'PNG', size: '4.2 MB' },
  { id: 'fa-4', name: 'hero-still-b.png', type: 'image', fileFormat: 'PNG', size: '3.9 MB' },
  { id: 'fa-5', name: 'social-reel-01.mp4', type: 'video', fileFormat: 'MP4', size: '84.0 MB' },
  { id: 'fa-6', name: 'brand-manifesto.pdf', type: 'pdf', fileFormat: 'PDF', size: '3.4 MB' },
  { id: 'fa-7', name: 'packaging-flat.png', type: 'image', fileFormat: 'PNG', size: '18.1 MB' },
  { id: 'fa-8', name: 'outro-animation.mp4', type: 'video', fileFormat: 'MP4', size: '45.0 MB' },
];

export const DriveFolderAssetsGrid: React.FC<DriveFolderAssetsGridProps> = ({
  folderTitle = 'Assets',
  breadcrumb = 'Halcyon Drive > Spring Campaign > Assets',
  folderStats = '3 folders · 8 files · 520.3 MB',
  initialFolders = DEFAULT_ASSET_FOLDERS,
  initialFiles = DEFAULT_ASSET_FILES,
  className = '',
}) => {
  const [filterType, setFilterType] = useState<'All' | 'Images' | 'Video' | 'Documents'>('All');
  const [selectedFileIds, setSelectedFileIds] = useState<string[]>(['fa-3', 'fa-7']);

  const toggleSelectFile = (id: string) => {
    setSelectedFileIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFiles = initialFiles.filter((file) => {
    if (filterType === 'Images') return file.type === 'image';
    if (filterType === 'Video') return file.type === 'video';
    if (filterType === 'Documents') return file.type === 'pdf';
    return true;
  });

  const getFileIcon = (type: AssetItem['type']) => {
    switch (type) {
      case 'image':
        return <ImageIcon className="w-6 h-6 text-fg-muted" />;
      case 'video':
        return <Video className="w-6 h-6 text-fg-muted" />;
      case 'pdf':
        return <FileText className="w-6 h-6 text-fg-muted" />;
    }
  };

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 relative ${className}`}
    >
      {/* ================= BREADCRUMB & HEADER ================= */}
      <div className="space-y-1.5 text-left border-b border-surface/5 pb-4">
        <p className="text-xs text-fg-muted font-mono tracking-tight">
          {breadcrumb}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <div className="space-y-0.5">
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {folderTitle}
            </h2>
            <p className="text-xs text-fg-subtle font-mono">
              {folderStats}
            </p>
          </div>

          {/* Right Controls: Filter tabs & Sort */}
          <div className="flex items-center gap-3">
            {/* Filter Pills */}
            <div className="flex items-center bg-[#12141C] p-1 rounded-xl border border-surface/5">
              {(['All', 'Images', 'Video', 'Documents'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilterType(t)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    filterType === t
                      ? 'bg-[#1C1F2B] text-white font-bold shadow-xs'
                      : 'text-fg-subtle hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Sort Button */}
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface/10 hover:border-surface/20 bg-[#12141C] text-xs font-semibold text-white transition-all cursor-pointer"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Name</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= FOLDERS SECTION ================= */}
      <div className="space-y-3 text-left">
        <h4 className="text-xs font-semibold text-fg-subtle tracking-tight">Folders</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {initialFolders.map((folder) => (
            <div
              key={folder.id}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#0E1016] border border-surface/5 hover:border-surface/15 hover:bg-[#12141C] transition-all cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#161822] border border-surface/5 flex items-center justify-center text-fg-subtle shrink-0 group-hover:text-white">
                <Folder className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-white tracking-tight">
                  {folder.name}
                </div>
                <div className="text-[11px] text-fg-muted font-mono">
                  {folder.itemCount}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= FILES GRID ================= */}
      <div className="space-y-3 text-left pt-2">
        <h4 className="text-xs font-semibold text-fg-subtle tracking-tight">Files</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredFiles.map((file) => {
            const isSelected = selectedFileIds.includes(file.id);
            return (
              <div
                key={file.id}
                onClick={() => toggleSelectFile(file.id)}
                className={`group rounded-2xl bg-[#0E1016] border overflow-hidden transition-all cursor-pointer ${
                  isSelected
                    ? 'border-surface ring-1 ring-surface/20 shadow-lg'
                    : 'border-surface/5 hover:border-surface/20 hover:bg-[#12141C]'
                }`}
              >
                {/* Preview Thumbnail Box */}
                <div className="w-full aspect-video bg-[#141620] flex items-center justify-center border-b border-surface/5 relative">
                  {getFileIcon(file.type)}
                </div>

                {/* File Details */}
                <div className="p-3 text-left space-y-0.5">
                  <div className="font-semibold text-white text-xs truncate group-hover:text-slate-200">
                    {file.name}
                  </div>
                  <div className="text-[11px] text-fg-muted font-mono">
                    {file.fileFormat} · {file.size}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= FLOATING SELECTION DOCK ================= */}
      {selectedFileIds.length > 0 && (
        <div className="sticky bottom-2 w-full max-w-2xl mx-auto rounded-2xl bg-[#12141C]/95 backdrop-blur-md border border-surface/10 p-3 flex items-center justify-between shadow-2xl z-20">
          <div className="text-xs font-mono font-bold text-white px-2">
            {selectedFileIds.length} selected
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface/10 hover:border-surface/20 bg-[#1A1D28] text-xs font-semibold text-fg-subtle hover:text-white transition-all cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>

            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface/10 hover:border-surface/20 bg-[#1A1D28] text-xs font-semibold text-red-400 hover:text-red-300 transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>

            <button
              type="button"
              className="p-1.5 rounded-xl border border-surface/10 hover:border-surface/20 bg-[#1A1D28] text-xs text-fg-subtle hover:text-white transition-all cursor-pointer"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setSelectedFileIds([])}
              className="p-1.5 text-fg-subtle hover:text-white transition-colors cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Convenient Export Aliases
export const AssetsDirectoryGrid = DriveFolderAssetsGrid;
export const CampaignFolderAssetsGrid = DriveFolderAssetsGrid;
export const CreativeFilesGrid = DriveFolderAssetsGrid;

