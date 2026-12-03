// Ported from MyUILibrary (FileDetailsInspectorPane) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  FileText,
  Image as ImageIcon,
  Video,
  Download,
  Share2,
} from "@/lib/icons";

export interface FileItem {
  id: string;
  name: string;
  type: 'image' | 'pdf' | 'video';
  fileFormat: string;
  size: string;
  version: string;
  dimensions?: string;
  owner: string;
  modified: string;
  location: string;
  sharedWith: {
    initials: string;
    name: string;
    role: string;
  }[];
}

export interface FileDetailsInspectorPaneProps {
  collectionTitle?: string;
  collectionStats?: string;
  initialFiles?: FileItem[];
  className?: string;
}

export const DEFAULT_INSPECTOR_FILES: FileItem[] = [
  {
    id: 'fi-1',
    name: 'Northwind key visual.png',
    type: 'image',
    fileFormat: 'PNG image',
    size: '12.4 MB',
    version: 'Version 4',
    dimensions: '4000 × 2500',
    owner: 'Priya Patel',
    modified: 'Today, 09:24',
    location: 'Client Deliverables',
    sharedWith: [
      { initials: 'PP', name: 'Priya Patel', role: 'Owner' },
      { initials: 'TP', name: 'Theo Park', role: 'Can edit' },
      { initials: 'NV', name: 'Nora Vale', role: 'Can view' },
    ],
  },
  {
    id: 'fi-2',
    name: 'Brand guidelines.pdf',
    type: 'pdf',
    fileFormat: 'PDF document',
    size: '8.1 MB',
    version: 'Version 2',
    owner: 'Theo Park',
    modified: 'Yesterday, 16:40',
    location: 'Client Deliverables',
    sharedWith: [
      { initials: 'TP', name: 'Theo Park', role: 'Owner' },
      { initials: 'PP', name: 'Priya Patel', role: 'Can edit' },
    ],
  },
  {
    id: 'fi-3',
    name: 'Launch film master.mp4',
    type: 'video',
    fileFormat: 'MP4 video',
    size: '1.2 GB',
    version: 'Version 1',
    dimensions: '3840 × 2160 (4K)',
    owner: 'Leo Grant',
    modified: 'Oct 12, 11:20',
    location: 'Client Deliverables',
    sharedWith: [
      { initials: 'LG', name: 'Leo Grant', role: 'Owner' },
      { initials: 'PP', name: 'Priya Patel', role: 'Can edit' },
    ],
  },
  {
    id: 'fi-4',
    name: 'Typography specimen.pdf',
    type: 'pdf',
    fileFormat: 'PDF document',
    size: '2.6 MB',
    version: 'Version 3',
    owner: 'Kenji Tan',
    modified: 'Sep 28, 14:15',
    location: 'Client Deliverables',
    sharedWith: [
      { initials: 'KT', name: 'Kenji Tan', role: 'Owner' },
    ],
  },
  {
    id: 'fi-5',
    name: 'Packaging mock.png',
    type: 'image',
    fileFormat: 'PNG image',
    size: '9.8 MB',
    version: 'Version 2',
    dimensions: '3000 × 2000',
    owner: 'Mira Stone',
    modified: 'Sep 22, 10:05',
    location: 'Client Deliverables',
    sharedWith: [
      { initials: 'MS', name: 'Mira Stone', role: 'Owner' },
    ],
  },
];

export const FileDetailsInspectorPane: React.FC<FileDetailsInspectorPaneProps> = ({
  collectionTitle = 'Client Deliverables',
  collectionStats = '5 files · 1.24 GB',
  initialFiles = DEFAULT_INSPECTOR_FILES,
  className = '',
}) => {
  const [selectedFileId, setSelectedFileId] = useState<string>('fi-1');

  const selectedFile =
    initialFiles.find((f) => f.id === selectedFileId) || initialFiles[0];

  const getFileIcon = (type: FileItem['type']) => {
    switch (type) {
      case 'image':
        return <ImageIcon className="w-4 h-4 text-fg-subtle" />;
      case 'pdf':
        return <FileText className="w-4 h-4 text-fg-subtle" />;
      case 'video':
        return <Video className="w-4 h-4 text-fg-subtle" />;
    }
  };

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        {/* ================= LEFT FILE LIST (lg:col-span-7) ================= */}
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-0.5 border-b border-surface/5 pb-4">
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {collectionTitle}
            </h3>
            <p className="text-xs text-fg-subtle font-mono">
              {collectionStats}
            </p>
          </div>

          <div className="space-y-2">
            {initialFiles.map((file) => {
              const isSelected = file.id === selectedFileId;
              return (
                <div
                  key={file.id}
                  onClick={() => setSelectedFileId(file.id)}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#141722] border-surface/20 shadow-md'
                      : 'bg-[#0E1016] border-surface/5 hover:border-surface/10 hover:bg-[#12141C]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#181B26] border border-surface/5 flex items-center justify-center shrink-0">
                      {getFileIcon(file.type)}
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-xs sm:text-sm font-semibold text-white tracking-tight">
                        {file.name}
                      </div>
                      <div className="text-[11px] text-fg-muted font-mono">
                        {file.type.toUpperCase()} · {file.size}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= RIGHT DETAILS INSPECTOR PANEL (lg:col-span-5) ================= */}
        <div className="lg:col-span-5 space-y-6 border-t lg:border-t-0 lg:border-l border-surface/5 pt-6 lg:pt-0 lg:pl-8">
          {/* File Preview Canvas */}
          <div className="w-full aspect-video rounded-2xl bg-[#12141C] border border-surface/5 flex items-center justify-center text-fg-body shadow-inner">
            <ImageIcon className="w-12 h-12 text-fg-body opacity-60" />
          </div>

          {/* Title & Version */}
          <div className="space-y-1 text-left">
            <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
              {selectedFile.name}
            </h4>
            <p className="text-xs text-fg-subtle font-mono">
              {selectedFile.version} · {selectedFile.size}
            </p>
          </div>

          {/* Action Buttons: Download + Share */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-surface hover:bg-line text-fg text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>

            <button
              type="button"
              className="p-2.5 rounded-xl border border-surface/10 hover:border-surface/20 bg-[#12141C] text-fg-subtle hover:text-white transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {/* Details Metadata List */}
          <div className="space-y-3 pt-2">
            <h5 className="text-xs font-semibold text-fg-subtle">Details</h5>
            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between text-fg-subtle">
                <span>Type</span>
                <span className="text-white font-sans">{selectedFile.fileFormat}</span>
              </div>
              <div className="flex items-center justify-between text-fg-subtle">
                <span>Size</span>
                <span className="text-white">{selectedFile.size}</span>
              </div>
              {selectedFile.dimensions && (
                <div className="flex items-center justify-between text-fg-subtle">
                  <span>Dimensions</span>
                  <span className="text-white">{selectedFile.dimensions}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-fg-subtle">
                <span>Owner</span>
                <span className="text-white font-sans">{selectedFile.owner}</span>
              </div>
              <div className="flex items-center justify-between text-fg-subtle">
                <span>Modified</span>
                <span className="text-white font-sans">{selectedFile.modified}</span>
              </div>
              <div className="flex items-center justify-between text-fg-subtle">
                <span>Location</span>
                <span className="text-white font-sans">{selectedFile.location}</span>
              </div>
            </div>
          </div>

          {/* Shared With */}
          <div className="space-y-3 pt-2">
            <h5 className="text-xs font-semibold text-fg-subtle">Shared with</h5>
            <div className="space-y-2">
              {selectedFile.sharedWith.map((user) => (
                <div key={user.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-[#181B26] border border-surface/5 flex items-center justify-center font-mono text-[9px] font-bold text-fg-subtle">
                      {user.initials}
                    </div>
                    <span className="font-semibold text-white">{user.name}</span>
                  </div>
                  <span className="text-fg-muted font-mono text-[11px]">{user.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const AssetDetailsInspector = FileDetailsInspectorPane;
export const DocumentMetadataDrawer = FileDetailsInspectorPane;
export const FilePropertiesSidebar = FileDetailsInspectorPane;

