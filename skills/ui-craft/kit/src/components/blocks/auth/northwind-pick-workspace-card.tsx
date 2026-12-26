// Ported from MyUILibrary (NorthwindPickWorkspaceCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Search, Check, ArrowRight } from "@/lib/icons";

export interface WorkspaceItem {
  id: string;
  code: string;
  name: string;
  memberCount: string;
  role: string;
  isInvitation?: boolean;
}

export interface NorthwindPickWorkspaceCardProps {
  userName?: string;
  userEmail?: string;
  userInitials?: string;
  workspaces?: WorkspaceItem[];
  defaultSelectedId?: string;
  className?: string;
  onSelectWorkspace?: (workspace: WorkspaceItem) => void;
  onSignOut?: () => void;
}

export const DEFAULT_WORKSPACES: WorkspaceItem[] = [
  {
    id: 'ws-1',
    code: 'NO',
    name: 'Northwind Operations',
    memberCount: '412 members',
    role: 'Admin',
  },
  {
    id: 'ws-2',
    code: 'ND',
    name: 'Northwind Design',
    memberCount: '38 members',
    role: 'Editor',
  },
  {
    id: 'ws-3',
    code: 'AF',
    name: 'Ardent Freight',
    memberCount: '1,284 members',
    role: 'Contractor',
  },
  {
    id: 'ws-4',
    code: 'KD',
    name: 'Kestrel Data Platform',
    memberCount: '96 members',
    role: 'Viewer',
  },
  {
    id: 'ws-5',
    code: 'AP',
    name: 'Aurelia Product Studio',
    memberCount: '12 members',
    role: 'Designer',
    isInvitation: true,
  },
];

export const NorthwindPickWorkspaceCard: React.FC<NorthwindPickWorkspaceCardProps> = ({
  userName = 'Dana Whitfield',
  userEmail = 'dana.whitfield@northwind.com',
  userInitials = 'DW',
  workspaces = DEFAULT_WORKSPACES,
  defaultSelectedId = 'ws-1',
  className = '',
  onSelectWorkspace,
  onSignOut,
}) => {
  const [selectedId, setSelectedId] = useState(defaultSelectedId);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredWorkspaces = workspaces.filter((ws) =>
    ws.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ws.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeWorkspace = workspaces.find((w) => w.id === selectedId) || workspaces[0];

  const handleOpenWorkspace = () => {
    if (activeWorkspace) {
      onSelectWorkspace?.(activeWorkspace);
    }
  };

  return (
    <div className={`w-full max-w-lg mx-auto space-y-4 font-sans text-left ${className}`}>
      <div className="w-full rounded-2xl bg-surface border border-line p-6 sm:p-8 shadow-xl dark:shadow-2xl space-y-5 select-none transition-colors">
        {/* User Account Header Bar */}
        <div className="flex items-center justify-between pb-2 border-b border-line ">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-canvas-subtle border border-line flex items-center justify-center text-[11px] font-bold text-fg font-mono shadow-xs">
              {userInitials}
            </div>
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-fg tracking-tight leading-none">
                {userName}
              </div>
              <div className="text-[11px] text-fg-muted font-sans leading-none">
                {userEmail}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            className="px-3 py-1.5 rounded-lg bg-canvas-subtle hover:bg-line border border-line text-xs text-fg hover:text-fg transition-colors cursor-pointer"
          >
            Sign out
          </button>
        </div>

        {/* Heading & Subtitle */}
        <div className="space-y-1 pt-1">
          <h2 className="text-xl font-bold text-fg tracking-tight">Pick a workspace</h2>
          <p className="text-xs text-fg-muted ">
            You belong to four workspaces and have two open invitations.
          </p>
        </div>

        {/* Search Workspaces Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-fg-subtle ">
            <Search className="w-3.5 h-3.5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search workspaces"
            className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-surface-muted border border-line text-xs text-fg placeholder-fg-subtle focus:outline-none focus:border-line-strong transition-all shadow-inner"
          />
        </div>

        {/* Workspace Cards List */}
        <div className="space-y-2 max-h-[320px] overflow-y-auto pr-0.5">
          {filteredWorkspaces.map((ws) => {
            const isSelected = ws.id === selectedId;

            return (
              <div
                key={ws.id}
                onClick={() => setSelectedId(ws.id)}
                className={`p-3 sm:p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-canvas-subtle border-line-strong shadow-sm'
                    : 'bg-surface-muted/70 border-line hover:border-line-strong '
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Monogram Box */}
                  <div className="w-8 h-8 rounded-lg bg-surface border border-line flex items-center justify-center text-xs font-bold text-fg font-mono shrink-0">
                    {ws.code}
                  </div>

                  {/* Title & Metadata */}
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-fg tracking-tight">
                        {ws.name}
                      </span>
                      {ws.isInvitation && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-[10px] text-amber-600 dark:text-amber-400 font-medium">
                          Invitation
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-fg-muted ">
                      {ws.memberCount} · {ws.role}
                    </div>
                  </div>
                </div>

                {/* Selected Checkmark */}
                {isSelected && (
                  <Check className="w-4 h-4 text-fg shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={handleOpenWorkspace}
          className="w-full py-2.5 px-4 rounded-xl bg-fg hover:bg-fg/85 text-canvas text-xs sm:text-sm font-bold shadow-md transition-all active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
        >
          <span>Open {activeWorkspace?.name || 'Workspace'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Remember Caption */}
        <p className="text-[11px] text-fg-muted text-center">
          Your last workspace opens automatically next time.
        </p>
      </div>
    </div>
  );
};

// Convenient Aliases
export const WorkspaceSelectorModal = NorthwindPickWorkspaceCard;
export const OrganizationSwitchList = NorthwindPickWorkspaceCard;
