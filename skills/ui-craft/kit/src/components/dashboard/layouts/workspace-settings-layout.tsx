// Ported from MyUILibrary (WorkspaceSettingsLayout) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronDown } from "@/lib/icons";

export interface WorkspaceConfigData {
  name: string;
  urlSlug: string;
  primaryRegion: string;
  description: string;
  language: string;
  timeZone: string;
  dateFormat: string;
}

export interface WorkspaceSettingsLayoutProps {
  workspaceTitle?: string;
  initialData?: WorkspaceConfigData;
  onSave?: (data: WorkspaceConfigData) => void;
  onCancel?: () => void;
  className?: string;
}

export const DEFAULT_WORKSPACE_DATA: WorkspaceConfigData = {
  name: 'Northwind Labs',
  urlSlug: 'northwind',
  primaryRegion: 'US East (N. Virginia)',
  description: 'Internal tools and dashboards for the operations team. Shared with 24 people.',
  language: 'English',
  timeZone: 'New York, GMT–05:00',
  dateFormat: 'Aug 5, 2026',
};

export const SETTINGS_TABS = [
  'Workspace',
  'Billing',
  'Notifications',
  'Security',
  'Advanced',
];

export const REGIONS = [
  'US East (N. Virginia)',
  'US West (Oregon)',
  'EU West (Ireland)',
  'EU Central (Frankfurt)',
  'Asia Pacific (Tokyo)',
];

export const LANGUAGES = [
  'English',
  'German (Deutsch)',
  'French (Français)',
  'Spanish (Español)',
  'Turkish (Türkçe)',
];

export const TIME_ZONES = [
  'New York, GMT–05:00',
  'San Francisco, GMT–08:00',
  'London, GMT+00:00',
  'Berlin, GMT+01:00',
  'Istanbul, GMT+03:00',
  'Tokyo, GMT+09:00',
];

export const DATE_FORMATS = [
  'Aug 5, 2026',
  '5 Aug 2026',
  '2026-08-05',
  '08/05/2026',
];

export const WorkspaceSettingsLayout: React.FC<WorkspaceSettingsLayoutProps> = ({
  workspaceTitle = 'Northwind Labs',
  initialData = DEFAULT_WORKSPACE_DATA,
  onSave,
  onCancel,
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState('Workspace');
  const [formData, setFormData] = useState<WorkspaceConfigData>(initialData);
  const [isChanged, setIsChanged] = useState(true);

  const handleSave = () => {
    onSave?.(formData);
    setIsChanged(false);
  };

  const handleCancel = () => {
    setFormData(initialData);
    setIsChanged(false);
    onCancel?.();
  };

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
        {/* ================= LEFT COLUMN: SETTINGS SIDEBAR (md:col-span-3) ================= */}
        <div className="md:col-span-3 space-y-6">
          {/* Header */}
          <div className="space-y-0.5">
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Settings
            </h2>
            <p className="text-xs text-fg-subtle font-medium">
              {workspaceTitle}
            </p>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1">
            {SETTINGS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`w-full px-3.5 py-2 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#181B26] text-white shadow-xs'
                    : 'text-fg-subtle hover:text-white hover:bg-surface/[0.02]'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* ================= RIGHT COLUMN: WORKSPACE FORM (md:col-span-9) ================= */}
        <div className="md:col-span-9 rounded-2xl bg-[#0E1017] border border-surface/5 p-6 sm:p-7 space-y-6 shadow-xl">
          {/* Header */}
          <div className="space-y-1 pb-4 border-b border-surface/5">
            <h3 className="text-sm font-bold text-white tracking-tight">
              Workspace
            </h3>
            <p className="text-xs text-fg-subtle">
              Details, defaults, and formats people use across the workspace.
            </p>
          </div>

          {/* Form Fields Stack */}
          <div className="space-y-5 text-xs">
            {/* Field 1: Name */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <label className="font-semibold text-white">Name</label>
                {isChanged && (
                  <span className="px-1.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] font-bold">
                    Changed
                  </span>
                )}
              </div>
              <p className="text-[11px] text-fg-subtle">
                Shown in sidebars, invitations, and reports.
              </p>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  setIsChanged(true);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#141620] border border-surface/5 text-white font-medium focus:outline-none focus:border-surface/20 transition-all"
              />
            </div>

            {/* Field 2: Workspace URL */}
            <div className="space-y-1.5">
              <label className="font-semibold text-white">Workspace URL</label>
              <p className="text-[11px] text-fg-subtle">
                Lowercase letters, numbers, and hyphens only.
              </p>
              <div className="flex items-center px-3.5 py-2.5 rounded-xl bg-[#141620] border border-surface/5 text-white font-mono text-xs">
                <span className="text-fg-muted">northwind.app/ </span>
                <input
                  type="text"
                  value={formData.urlSlug}
                  onChange={(e) => {
                    setFormData({ ...formData, urlSlug: e.target.value });
                    setIsChanged(true);
                  }}
                  className="bg-transparent border-none text-white focus:outline-none pl-1 font-mono font-medium flex-1"
                />
              </div>
            </div>

            {/* Field 3: Primary region */}
            <div className="space-y-1.5">
              <label className="font-semibold text-white">Primary region</label>
              <p className="text-[11px] text-fg-subtle">
                Where new projects store data by default.
              </p>
              <div className="relative">
                <select
                  value={formData.primaryRegion}
                  onChange={(e) => {
                    setFormData({ ...formData, primaryRegion: e.target.value });
                    setIsChanged(true);
                  }}
                  className="w-full appearance-none px-3.5 py-2.5 rounded-xl bg-[#141620] border border-surface/5 text-white font-medium focus:outline-none focus:border-surface/20 transition-all cursor-pointer pr-10"
                >
                  {REGIONS.map((r) => (
                    <option key={r} value={r} className="bg-[#141620] text-white">
                      {r}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Field 4: Description */}
            <div className="space-y-1.5">
              <label className="font-semibold text-white">Description</label>
              <p className="text-[11px] text-fg-subtle">
                A short note for people joining the workspace.
              </p>
              <textarea
                rows={3}
                value={formData.description}
                onChange={(e) => {
                  setFormData({ ...formData, description: e.target.value });
                  setIsChanged(true);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#141620] border border-surface/5 text-white font-medium focus:outline-none focus:border-surface/20 transition-all resize-none leading-relaxed"
              />
            </div>

            {/* Field 5: Language */}
            <div className="space-y-1.5">
              <label className="font-semibold text-white">Language</label>
              <p className="text-[11px] text-fg-subtle">
                The default language for shared workspace screens.
              </p>
              <div className="relative">
                <select
                  value={formData.language}
                  onChange={(e) => {
                    setFormData({ ...formData, language: e.target.value });
                    setIsChanged(true);
                  }}
                  className="w-full appearance-none px-3.5 py-2.5 rounded-xl bg-[#141620] border border-surface/5 text-white font-medium focus:outline-none focus:border-surface/20 transition-all cursor-pointer pr-10"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l} value={l} className="bg-[#141620] text-white">
                      {l}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Field 6: Time zone */}
            <div className="space-y-1.5">
              <label className="font-semibold text-white">Time zone</label>
              <p className="text-[11px] text-fg-subtle">
                Used for timestamps in reports and exports.
              </p>
              <div className="relative">
                <select
                  value={formData.timeZone}
                  onChange={(e) => {
                    setFormData({ ...formData, timeZone: e.target.value });
                    setIsChanged(true);
                  }}
                  className="w-full appearance-none px-3.5 py-2.5 rounded-xl bg-[#141620] border border-surface/5 text-white font-medium focus:outline-none focus:border-surface/20 transition-all cursor-pointer pr-10"
                >
                  {TIME_ZONES.map((tz) => (
                    <option key={tz} value={tz} className="bg-[#141620] text-white">
                      {tz}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Field 7: Date format */}
            <div className="space-y-1.5">
              <label className="font-semibold text-white">Date format</label>
              <p className="text-[11px] text-fg-subtle">
                How dates appear in shared workspace screens.
              </p>
              <div className="relative">
                <select
                  value={formData.dateFormat}
                  onChange={(e) => {
                    setFormData({ ...formData, dateFormat: e.target.value });
                    setIsChanged(true);
                  }}
                  className="w-full appearance-none px-3.5 py-2.5 rounded-xl bg-[#141620] border border-surface/5 text-white font-medium focus:outline-none focus:border-surface/20 transition-all cursor-pointer pr-10"
                >
                  {DATE_FORMATS.map((df) => (
                    <option key={df} value={df} className="bg-[#141620] text-white">
                      {df}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-fg-subtle absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Bottom Footer Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-surface/5">
            <div className="flex items-center gap-2 text-xs">
              {isChanged ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="text-amber-300 font-medium">Unsaved changes in Workspace</span>
                </>
              ) : (
                <span className="text-fg-muted font-mono text-[11px]">All changes saved</span>
              )}
            </div>

            <div className="flex items-center gap-2.5 self-end sm:self-auto">
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 rounded-xl text-fg-subtle hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-4 py-2 rounded-xl bg-surface hover:bg-line text-fg text-xs font-bold transition-all cursor-pointer shadow-md shadow-white/5 active:scale-95"
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const WorkspaceConfigLayout = WorkspaceSettingsLayout;
export const EnterpriseSettingsDashboard = WorkspaceSettingsLayout;
export const OrganizationGeneralSettings = WorkspaceSettingsLayout;

