// Ported from MyUILibrary (CloudDriveFileManagerLayout) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Folder,
  FolderPlus,
  Upload,
  Search,
  List,
  LayoutGrid,
  ChevronDown,
  ChevronRight,
  Users,
  Clock,
  Star,
  Trash2,
  FileText,
  FileCode,
  Image as ImageIcon,
  Video,
  MoreHorizontal,
} from "@/lib/icons";

export interface DriveItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  fileKind?: 'pdf' | 'json' | 'image' | 'video';
  size: string;
  itemCount?: string;
  modified: string;
  ownerInitials: string;
  ownerName: string;
  isStarred?: boolean;
}

export interface CloudDriveFileManagerLayoutProps {
  driveTitle?: string;
  driveSubtitle?: string;
  initialItems?: DriveItem[];
  className?: string;
}

export const DEFAULT_DRIVE_ITEMS: DriveItem[] = [
  {
    id: 'd-1',
    name: 'Brand Library',
    type: 'folder',
    size: '102.2 MB',
    itemCount: '8 items',
    modified: 'Last week',
    ownerInitials: 'TP',
    ownerName: 'Theo Park',
  },
  {
    id: 'd-2',
    name: 'brand-tokens.json',
    type: 'file',
    fileKind: 'json',
    size: '64.0 KB',
    modified: 'Last week',
    ownerInitials: 'KT',
    ownerName: 'Kenji Tan',
  },
  {
    id: 'd-3',
    name: 'Client Deliverables',
    type: 'folder',
    size: '482.2 MB',
    itemCount: '11 items',
    modified: 'Yesterday',
    ownerInitials: 'PP',
    ownerName: 'Priya Patel',
    isStarred: true,
  },
  {
    id: 'd-4',
    name: 'Harbor menu board.pdf',
    type: 'file',
    fileKind: 'pdf',
    size: '5.4 MB',
    modified: '2 days ago',
    ownerInitials: 'MS',
    ownerName: 'Mira Stone',
  },
  {
    id: 'd-5',
    name: 'New Hire Onboarding.pdf',
    type: 'file',
    fileKind: 'pdf',
    size: '16.0 MB',
    modified: '3 weeks ago',
    ownerInitials: 'MS',
    ownerName: 'Mira Stone',
  },
  {
    id: 'd-6',
    name: 'Northwind key visual.png',
    type: 'file',
    fileKind: 'image',
    size: '12.4 MB',
    modified: 'Today',
    ownerInitials: 'PP',
    ownerName: 'Priya Patel',
  },
  {
    id: 'd-7',
    name: 'Q3 Studio Plan.pdf',
    type: 'file',
    fileKind: 'pdf',
    size: '11.0 MB',
    modified: 'Today',
    ownerInitials: 'NV',
    ownerName: 'Nora Vale',
    isStarred: true,
  },
  {
    id: 'd-8',
    name: 'specimen-grotesk.pdf',
    type: 'file',
    fileKind: 'pdf',
    size: '3.1 MB',
    modified: 'Yesterday',
    ownerInitials: 'KT',
    ownerName: 'Kenji Tan',
  },
  {
    id: 'd-9',
    name: 'Spring Campaign',
    type: 'folder',
    size: '988.2 MB',
    itemCount: '10 items',
    modified: 'Today',
    ownerInitials: 'LG',
    ownerName: 'Leo Grant',
    isStarred: true,
  },
  {
    id: 'd-10',
    name: 'Studio Operations',
    type: 'folder',
    size: '246.0 MB',
    itemCount: '4 items',
    modified: '2 days ago',
    ownerInitials: 'NV',
    ownerName: 'Nora Vale',
  },
  {
    id: 'd-11',
    name: 'Studio Reel 2026.mp4',
    type: 'file',
    fileKind: 'video',
    size: '64.0 MB',
    modified: 'Today',
    ownerInitials: 'LG',
    ownerName: 'Leo Grant',
  },
];

export const CloudDriveFileManagerLayout: React.FC<CloudDriveFileManagerLayoutProps> = ({
  driveTitle = 'Halcyon Drive',
  driveSubtitle = 'Shared studio files and folders',
  initialItems = DEFAULT_DRIVE_ITEMS,
  className = '',
}) => {
  const [items, setItems] = useState<DriveItem[]>(initialItems);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === items.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(items.map((i) => i.id));
    }
  };

  const toggleStar = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isStarred: !item.isStarred } : item
      )
    );
  };

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.ownerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getItemIcon = (item: DriveItem) => {
    if (item.type === 'folder') {
      return <Folder className="w-4 h-4 text-fg-subtle" />;
    }
    switch (item.fileKind) {
      case 'pdf':
        return <FileText className="w-4 h-4 text-fg-subtle" />;
      case 'json':
        return <FileCode className="w-4 h-4 text-fg-subtle" />;
      case 'image':
        return <ImageIcon className="w-4 h-4 text-fg-subtle" />;
      case 'video':
        return <Video className="w-4 h-4 text-fg-subtle" />;
      default:
        return <FileText className="w-4 h-4 text-fg-subtle" />;
    }
  };

  return (
    <div
      className={`w-full max-w-7xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP APPLICATION HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left pb-4 border-b border-surface/5">
        <div className="space-y-0.5">
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {driveTitle}
          </h2>
          <p className="text-xs text-fg-subtle">
            {driveSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-surface/10 hover:border-surface/20 bg-[#12141C] text-xs font-semibold text-white transition-all cursor-pointer"
          >
            <FolderPlus className="w-3.5 h-3.5" />
            <span>New folder</span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface hover:bg-line text-fg text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload</span>
          </button>
        </div>
      </div>

      {/* ================= MAIN 2-COLUMN EXPLORER ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        {/* ================= LEFT TREE SIDEBAR (lg:col-span-3) ================= */}
        <div className="lg:col-span-3 space-y-6 text-xs flex flex-col justify-between">
          <div className="space-y-4">
            {/* Tree Section */}
            <div className="p-3 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-1">
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-surface/5 font-semibold text-white">
                <ChevronDown className="w-3.5 h-3.5 text-fg-subtle" />
                <Folder className="w-4 h-4 text-fg-subtle" />
                <span>My Drive</span>
              </div>

              {/* Sub-tree */}
              <div className="pl-6 space-y-1 pt-1">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 px-2 py-1 text-fg-subtle hover:text-white cursor-pointer">
                    <ChevronDown className="w-3 h-3 text-fg-muted" />
                    <Folder className="w-3.5 h-3.5 text-fg-subtle" />
                    <span>Client Deliverables</span>
                  </div>
                  <div className="pl-6 space-y-1 text-fg-subtle">
                    <div className="flex items-center gap-2 px-2 py-1 hover:text-white cursor-pointer">
                      <Folder className="w-3 h-3 text-fg-muted" />
                      <span>Northwind Rebrand</span>
                    </div>
                    <div className="flex items-center gap-2 px-2 py-1 hover:text-white cursor-pointer">
                      <Folder className="w-3 h-3 text-fg-muted" />
                      <span>Harbor Coffee</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-2 py-1 text-fg-subtle hover:text-white cursor-pointer">
                  <ChevronRight className="w-3 h-3 text-fg-muted" />
                  <Folder className="w-3.5 h-3.5 text-fg-subtle" />
                  <span>Brand Library</span>
                </div>

                <div className="flex items-center gap-2 px-2 py-1 text-fg-subtle hover:text-white cursor-pointer">
                  <ChevronRight className="w-3 h-3 text-fg-muted" />
                  <Folder className="w-3.5 h-3.5 text-fg-subtle" />
                  <span>Spring Campaign</span>
                </div>

                <div className="flex items-center gap-2 px-2 py-1 text-fg-subtle hover:text-white cursor-pointer">
                  <Folder className="w-3.5 h-3.5 text-fg-subtle ml-4" />
                  <span>Studio Operations</span>
                </div>
              </div>
            </div>

            {/* Nav links */}
            <div className="space-y-1 px-1">
              <button
                type="button"
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
              >
                <Users className="w-4 h-4" />
                <span>Shared with me</span>
              </button>
              <button
                type="button"
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
              >
                <Clock className="w-4 h-4" />
                <span>Recent</span>
              </button>
              <button
                type="button"
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
              >
                <Star className="w-4 h-4" />
                <span>Starred</span>
              </button>
              <button
                type="button"
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Bin</span>
              </button>
            </div>
          </div>

          {/* Storage Meter Card at Bottom */}
          <div className="p-4 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-2 mt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">Storage</span>
              <span className="font-mono text-fg-subtle">88% full</span>
            </div>
            <div className="w-full h-1.5 bg-inverse rounded-full overflow-hidden">
              <div className="w-[88%] h-full bg-surface rounded-full" />
            </div>
            <p className="text-[11px] text-fg-muted font-mono">
              1.77 TB of 2.00 TB used
            </p>
          </div>
        </div>

        {/* ================= RIGHT MAIN FILES BROWSER (lg:col-span-9) ================= */}
        <div className="lg:col-span-9 space-y-4">
          {/* Sub-Header with search & view switch */}
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-sm font-bold text-white tracking-tight">
              My Drive
            </h3>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-fg-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search files"
                  className="pl-8 pr-3 py-1.5 rounded-xl bg-[#12141C] border border-surface/5 text-xs text-white placeholder-fg-subtle focus:outline-none focus:border-surface/20 transition-all w-48 sm:w-56"
                />
              </div>

              {/* View Switch */}
              <div className="flex items-center bg-[#12141C] p-0.5 rounded-xl border border-surface/5">
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'list' ? 'bg-[#1C1F2B] text-white' : 'text-fg-subtle hover:text-white'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'grid' ? 'bg-[#1C1F2B] text-white' : 'text-fg-subtle hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Table File List */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-surface/5 text-fg-muted font-mono text-[11px]">
                  <th className="py-2.5 px-3 w-8">
                    <input
                      type="checkbox"
                      checked={selectedIds.length === items.length && items.length > 0}
                      onChange={toggleSelectAll}
                      className="rounded border-surface/20 bg-transparent text-white focus:ring-0 cursor-pointer"
                    />
                  </th>
                  <th className="py-2.5 px-3 font-medium">Name ↑</th>
                  <th className="py-2.5 px-4 font-medium">Size</th>
                  <th className="py-2.5 px-4 font-medium">Modified</th>
                  <th className="py-2.5 px-4 font-medium">Owner</th>
                  <th className="py-2.5 px-2 w-8"></th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => {
                  const isSelected = selectedIds.includes(item.id);
                  return (
                    <tr
                      key={item.id}
                      className={`border-b border-surface/[0.03] transition-colors ${
                        isSelected ? 'bg-surface/[0.04]' : 'hover:bg-surface/[0.02]'
                      }`}
                    >
                      {/* Checkbox */}
                      <td className="py-3 px-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelect(item.id)}
                          className="rounded border-surface/20 bg-transparent text-white focus:ring-0 cursor-pointer"
                        />
                      </td>

                      {/* Name with Icon & Star */}
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2.5">
                          {getItemIcon(item)}
                          <span className="font-semibold text-white tracking-tight">
                            {item.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleStar(item.id)}
                            className={`p-0.5 transition-colors cursor-pointer ${
                              item.isStarred ? 'text-amber-400 fill-amber-400' : 'text-fg-body hover:text-fg-subtle'
                            }`}
                          >
                            <Star className="w-3 h-3" />
                          </button>
                        </div>
                      </td>

                      {/* Size */}
                      <td className="py-3 px-4 font-mono text-fg-subtle text-[11px]">
                        {item.size}
                        {item.itemCount && (
                          <div className="text-[10px] text-fg-muted font-sans">
                            {item.itemCount}
                          </div>
                        )}
                      </td>

                      {/* Modified */}
                      <td className="py-3 px-4 text-fg-subtle font-sans text-[11px]">
                        {item.modified}
                      </td>

                      {/* Owner */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-[#181B26] border border-surface/5 flex items-center justify-center font-mono text-[9px] font-bold text-fg-subtle">
                            {item.ownerInitials}
                          </div>
                          <span className="text-fg-subtle text-xs">
                            {item.ownerName}
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-2 text-right">
                        <button
                          type="button"
                          className="p-1 text-fg-muted hover:text-white cursor-pointer"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const HalcyonDriveFileManager = CloudDriveFileManagerLayout;
export const StudioCloudStorageDashboard = CloudDriveFileManagerLayout;
export const WorkspaceFileManager = CloudDriveFileManagerLayout;

