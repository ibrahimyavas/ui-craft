// Ported from MyUILibrary (SettingsTabVariants) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { User, Shield, Bell } from "@/lib/icons";

export type TabStyleVariant = 'pill-container' | 'bold-minimal' | 'underline-bar';

export interface SettingsTabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface SettingsTabVariantsProps {
  variant?: TabStyleVariant;
  activeId?: string;
  onTabChange?: (tabId: string) => void;
  showAllVariantsShowcase?: boolean;
  className?: string;
}

export const DEFAULT_TABS: SettingsTabItem[] = [
  { id: 'profile', label: 'Profile', icon: <User className="w-3.5 h-3.5" /> },
  { id: 'security', label: 'Security', icon: <Shield className="w-3.5 h-3.5" /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell className="w-3.5 h-3.5" /> },
];

export const SettingsTabVariants: React.FC<SettingsTabVariantsProps> = ({
  variant = 'pill-container',
  activeId: controlledActiveId,
  onTabChange,
  showAllVariantsShowcase = false,
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState<string>(controlledActiveId || 'profile');

  const handleSelect = (id: string) => {
    setActiveTab(id);
    onTabChange?.(id);
  };

  const renderVariant = (style: TabStyleVariant) => {
    switch (style) {
      case 'pill-container':
        return (
          <div className="inline-flex items-center gap-1 p-1 bg-canvas-subtle rounded-2xl border border-line/60 ">
            {DEFAULT_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelect(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-surface text-fg shadow-xs'
                      : 'text-fg-muted hover:text-fg '
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        );

      case 'bold-minimal':
        return (
          <div className="inline-flex items-center gap-4">
            {DEFAULT_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelect(tab.id)}
                  className={`flex items-center gap-2 px-2 py-1 text-xs transition-colors cursor-pointer ${
                    isActive
                      ? 'font-bold text-fg '
                      : 'font-medium text-fg-muted hover:text-fg'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        );

      case 'underline-bar':
        return (
          <div className="flex items-center gap-6 border-b border-line pb-2">
            {DEFAULT_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelect(tab.id)}
                  className={`relative flex items-center gap-2 text-xs pb-1 transition-all cursor-pointer ${
                    isActive
                      ? 'font-bold text-fg '
                      : 'font-medium text-fg-muted hover:text-fg'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  {isActive && (
                    <span className="absolute -bottom-[9px] left-0 right-0 h-0.5 bg-fg rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        );
    }
  };

  if (showAllVariantsShowcase) {
    return (
      <div className={`w-full max-w-xl mx-auto flex flex-col space-y-8 select-none py-6 ${className}`}>
        {/* Style 1 */}
        <div>
          <span className="text-[10px] font-bold text-fg-subtle uppercase tracking-wider block mb-2">
            Varyant 1: Kapsül Konteyner (Pill Tab)
          </span>
          {renderVariant('pill-container')}
        </div>

        {/* Style 2 */}
        <div>
          <span className="text-[10px] font-bold text-fg-subtle uppercase tracking-wider block mb-2">
            Varyant 2: Kalın Minimalist (Bold Minimal)
          </span>
          {renderVariant('bold-minimal')}
        </div>

        {/* Style 3 */}
        <div>
          <span className="text-[10px] font-bold text-fg-subtle uppercase tracking-wider block mb-2">
            Varyant 3: Alt Çizgili (Underline Bar)
          </span>
          {renderVariant('underline-bar')}
        </div>
      </div>
    );
  }

  return <div className={`select-none ${className}`}>{renderVariant(variant)}</div>;
};
