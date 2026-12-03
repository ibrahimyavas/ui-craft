// Ported from MyUILibrary (DotGridCanvasTabs) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface DotGridTabItem {
  id: string;
  label: string;
  content?: React.ReactNode;
}

export interface DotGridCanvasTabsProps {
  tabs?: DotGridTabItem[];
  defaultActiveId?: string;
  onTabChange?: (id: string) => void;
  showCanvasGrid?: boolean;
  className?: string;
}

export const DEFAULT_CANVAS_TABS: DotGridTabItem[] = [
  {
    id: 'tab1',
    label: 'Tab 1',
    content: 'Content for Tab 1',
  },
  {
    id: 'tab2',
    label: 'Tab 2',
    content: 'Content for Tab 2',
  },
  {
    id: 'tab3',
    label: 'Tab 3',
    content: 'Content for Tab 3',
  },
];

export const DotGridCanvasTabs: React.FC<DotGridCanvasTabsProps> = ({
  tabs = DEFAULT_CANVAS_TABS,
  defaultActiveId = 'tab1',
  onTabChange,
  showCanvasGrid = true,
  className = '',
}) => {
  const [activeId, setActiveId] = useState<string>(defaultActiveId);

  const handleSelect = (id: string) => {
    setActiveId(id);
    onTabChange?.(id);
  };

  const activeTab = tabs.find((t) => t.id === activeId) || tabs[0];

  return (
    <div
      className={`relative w-full max-w-lg mx-auto min-h-[300px] flex flex-col items-center justify-center p-8 sm:p-12 rounded-3xl border border-line/90 bg-surface select-none ${className}`}
      style={
        showCanvasGrid
          ? {
              backgroundImage:
                'radial-gradient(circle, rgba(156, 163, 175, 0.35) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }
          : undefined
      }
    >
      {/* 1. Elevated Segmented Tabs Bar (Görseldeki 3’lü Sekme Barı) */}
      <div className="inline-flex items-center p-1.5 rounded-2xl bg-canvas-subtle border border-line/70 shadow-inner gap-1">
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelect(tab.id)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-sans transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-surface text-fg font-bold shadow-md shadow-slate-200/50 dark:shadow-none border border-line/50 '
                  : 'text-fg-muted font-medium hover:text-fg hover:bg-line/40 '
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 2. Active Tab Content (Görseldeki Ortalanmış Metin) */}
      <div className="mt-8 text-center text-xs sm:text-sm font-sans text-fg-body ">
        {activeTab?.content || `Content for ${activeTab?.label}`}
      </div>
    </div>
  );
};

