// Ported from MyUILibrary (StackedSectionPanels) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronDown,       ShieldCheck, Database, Sliders } from "@/lib/icons";
import { Badge } from "@/components/ui/badge";

export interface StackedSectionItem {
  id: string;
  title: string;
  description?: string;
  badge?: string;
  badgeVariant?: 'brand' | 'success' | 'warning' | 'info' | 'neutral';
  icon?: React.ReactNode;
  content?: React.ReactNode;
  disabled?: boolean;
}

export interface StackedSectionPanelsProps {
  headerTitle?: string;
  headerDescription?: string;
  sections?: StackedSectionItem[];
  defaultOpenId?: string | null;
  allowMultiple?: boolean;
  onSectionToggle?: (sectionId: string, isOpen: boolean) => void;
  className?: string;
}

export const DEFAULT_STACKED_SECTIONS: StackedSectionItem[] = [
  {
    id: 'panel-1',
    title: 'Stacked panel',
    description: 'Section description and configurable settings',
    badge: 'Yapılandırıldı',
    badgeVariant: 'success',
    icon: <Database className="w-4 h-4 text-blue-500" />,
    content: (
      <div className="space-y-3 pt-2 text-xs text-fg-body ">
        <p>Bu panel içinde form alanları, filtreleme kriterleri veya veri tabloları barındırılabilir.</p>
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="p-2.5 rounded-xl bg-surface-muted border border-line/80 ">
            <span className="text-[10px] uppercase font-bold text-fg-subtle block">Durum</span>
            <span className="font-semibold text-fg ">Aktif & Senkron</span>
          </div>
          <div className="p-2.5 rounded-xl bg-surface-muted border border-line/80 ">
            <span className="text-[10px] uppercase font-bold text-fg-subtle block">Son Güncelleme</span>
            <span className="font-semibold text-fg ">Az önce</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'panel-2',
    title: 'Stacked panel',
    description: 'Section description and security policies',
    badge: 'Opsiyonel',
    badgeVariant: 'neutral',
    icon: <ShieldCheck className="w-4 h-4 text-emerald-500" />,
    content: (
      <div className="space-y-2 pt-2 text-xs text-fg-body ">
        <p>Erişim izinleri, API anahtarları ve şifreleme protokolleri bu katmanda yönetilir.</p>
        <div className="flex items-center justify-between p-2 rounded-xl bg-surface-muted border border-line/80 ">
          <span className="text-fg-body font-medium">SSL / TLS 1.3 Zorunlu</span>
          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">Aktif</span>
        </div>
      </div>
    ),
  },
  {
    id: 'panel-3',
    title: 'Stacked panel',
    description: 'Section description and integration webhooks',
    badge: '3 Webhook',
    badgeVariant: 'brand',
    icon: <Sliders className="w-4 h-4 text-purple-500" />,
    content: (
      <div className="space-y-2 pt-2 text-xs text-fg-body ">
        <p>Harici sistemlerle iki yönlü bildirim ve senkronizasyon kanalları.</p>
      </div>
    ),
  },
];

export const StackedSectionPanels: React.FC<StackedSectionPanelsProps> = ({
  headerTitle = 'Section header',
  headerDescription = 'Description for the section',
  sections = DEFAULT_STACKED_SECTIONS,
  defaultOpenId = 'panel-1',
  allowMultiple = true,
  onSectionToggle,
  className = '',
}) => {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenId ? [defaultOpenId] : []);

  const toggleSection = (id: string) => {
    let nextOpenIds: string[];
    const isCurrentlyOpen = openIds.includes(id);

    if (allowMultiple) {
      nextOpenIds = isCurrentlyOpen
        ? openIds.filter((item) => item !== id)
        : [...openIds, id];
    } else {
      nextOpenIds = isCurrentlyOpen ? [] : [id];
    }

    setOpenIds(nextOpenIds);
    onSectionToggle?.(id, !isCurrentlyOpen);
  };

  return (
    <div
      className={`w-full max-w-xl mx-auto bg-surface border border-line/90 rounded-2xl shadow-xs overflow-hidden select-none divide-y divide-line ${className}`}
    >
      {/* 1. TOP HEADER PANEL (Görseldeki "Section header / Description for the section") */}
      <div className="p-4 sm:p-5 bg-surface-muted/60 ">
        <div className="space-y-0.5">
          <h3 className="text-sm font-bold text-fg tracking-tight">
            {headerTitle}
          </h3>
          <p className="text-xs text-fg-muted font-normal">
            {headerDescription}
          </p>
        </div>
      </div>

      {/* 2. STACKED PANELS (Görseldeki "Stacked panel / Section description" Katmanları) */}
      {sections.map((section) => {
        const isOpen = openIds.includes(section.id);

        return (
          <div
            key={section.id}
            className={`transition-colors duration-200 ${
              isOpen ? 'bg-surface ' : 'hover:bg-surface-muted/40 '
            }`}
          >
            {/* Panel Clickable Header Row */}
            <button
              type="button"
              disabled={section.disabled}
              onClick={() => toggleSection(section.id)}
              className="w-full p-4 sm:p-4.5 flex items-center justify-between text-left cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              <div className="flex items-start gap-3 min-w-0 pr-4">
                {section.icon && (
                  <div className="mt-0.5 shrink-0 text-fg-body group-hover:scale-105 transition-transform">
                    {section.icon}
                  </div>
                )}
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold text-fg tracking-tight">
                      {section.title}
                    </span>
                    {section.badge && (
                      <Badge tone={section.badgeVariant || 'neutral'} size="sm" casing="normal">
                        {section.badge}
                      </Badge>
                    )}
                  </div>
                  {section.description && (
                    <p className="text-xs text-fg-muted truncate">
                      {section.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Expand/Collapse Chevron Indicator */}
              <div className="shrink-0 p-1 rounded-lg text-fg-subtle group-hover:text-fg transition-colors">
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-blue-500' : ''
                  }`}
                />
              </div>
            </button>

            {/* Expandable Body Content */}
            {isOpen && section.content && (
              <div className="px-4 sm:px-5 pb-4.5 pt-1 animate-fade-in border-t border-line ">
                {section.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

