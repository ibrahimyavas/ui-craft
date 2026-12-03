// Ported from MyUILibrary (CommandPaletteHero) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Search, FileText, GitPullRequest, User, ArrowRight,   ChevronDown } from "@/lib/icons";

export interface CommandPaletteHeroProps {
  badgeShortcut?: string;
  badgeText?: string;
  headlineLine1?: string;
  headlineLine2?: string;
  description?: string;
  initialSearchQuery?: string;
  onItemSelect?: (item: any) => void;
  className?: string;
}

export const CommandPaletteHero: React.FC<CommandPaletteHeroProps> = ({
  badgeShortcut = '⌘K',
  badgeText = 'Introducing AI actions',
  headlineLine1 = 'Every tool you use,',
  headlineLine2 = 'one keystroke away.',
  description = 'Waypoint indexes your docs, repos, people, and actions into a single command bar that answers before you finish typing.',
  initialSearchQuery = 'launch',
  onItemSelect,
  className = '',
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [activeFilter, setActiveFilter] = useState<'all' | 'docs' | 'actions' | 'people'>('all');
  const [selectedResultId, setSelectedResultId] = useState<string>('res-1');

  const filterTabs = [
    { id: 'all', label: 'All', count: 24 },
    { id: 'docs', label: 'Docs', count: 8 },
    { id: 'actions', label: 'Actions', count: 5 },
    { id: 'people', label: 'People', count: 3 },
  ];

  const results = [
    {
      id: 'res-1',
      category: 'docs',
      icon: <FileText className="w-4 h-4 text-blue-400" />,
      title: 'Q3 launch brief',
      source: 'Notion',
      action: 'Open',
    },
    {
      id: 'res-2',
      category: 'actions',
      icon: <GitPullRequest className="w-4 h-4 text-purple-400" />,
      title: 'payments-retry-9482 heads review',
      source: 'GitHub',
      tag: '0.14.0',
    },
    {
      id: 'res-3',
      category: 'people',
      icon: <User className="w-4 h-4 text-emerald-400" />,
      title: 'Platform on-call rotation',
      source: 'PagerDuty',
      tag: 'DevOps',
    },
  ];

  const filteredResults = results.filter((item) => {
    const matchesFilter = activeFilter === 'all' || item.category === activeFilter;
    const matchesQuery = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.source.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  return (
    <section
      className={`relative w-full rounded-3xl bg-[#090A0E] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-14 shadow-2xl flex flex-col items-center justify-center text-center select-none ${className}`}
    >
      {/* Top Left "NEW" Tag */}
      <div className="absolute top-4 left-4 z-20">
        <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 font-mono text-[10px] font-bold tracking-wider uppercase">
          NEW
        </span>
      </div>

      {/* Subtle background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-500/[0.04] blur-3xl rounded-full pointer-events-none" />

      {/* 1. Header Pill: [ ⌘K ] Introducing AI actions */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface/5 hover:bg-surface/10 border border-surface/10 text-xs text-fg-subtle transition-colors cursor-pointer mb-5">
        <span className="px-1.5 py-0.5 rounded bg-surface/15 text-[10px] font-mono font-bold text-white">
          {badgeShortcut}
        </span>
        <span className="font-medium">{badgeText}</span>
        <ArrowRight className="w-3 h-3 text-fg-subtle ml-0.5" />
      </div>

      {/* 2. Main Headline */}
      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] max-w-2xl">
        <span className="block">{headlineLine1}</span>
        <span className="block text-slate-200">{headlineLine2}</span>
      </h1>

      {/* 3. Description */}
      <p className="mt-3.5 text-xs sm:text-sm text-fg-subtle max-w-xl mx-auto font-normal leading-relaxed">
        {description}
      </p>

      {/* 4. Interactive Spotlight Command Palette Window */}
      <div className="w-full max-w-xl mt-8 bg-[#121318] border border-surface/10 rounded-2xl p-3 sm:p-4 shadow-2xl text-left overflow-hidden relative">
        {/* Search Bar Row */}
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-surface/10">
          <div className="flex items-center gap-2.5 flex-1">
            <Search className="w-4 h-4 text-fg-subtle shrink-0" />
            <div className="relative flex items-center flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search anything..."
                className="w-full bg-transparent text-white font-medium text-xs sm:text-sm outline-none placeholder:text-fg-muted"
              />
            </div>
          </div>

          <span className="px-1.5 py-0.5 rounded bg-surface/10 border border-surface/10 text-[10px] font-mono text-fg-subtle">
            Esc
          </span>
        </div>

        {/* Filter Category Pills */}
        <div className="flex items-center gap-1.5 py-2.5 overflow-x-auto no-scrollbar">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id as any)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                activeFilter === tab.id
                  ? 'bg-surface/15 text-white border border-surface/20'
                  : 'text-fg-subtle hover:text-slate-200 hover:bg-surface/5'
              }`}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] opacity-60">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Section Header: TOP RESULTS */}
        <div className="pt-2 pb-1.5 px-2">
          <span className="text-[10px] font-bold text-fg-muted uppercase tracking-wider">
            TOP RESULTS
          </span>
        </div>

        {/* Result Items List */}
        <div className="space-y-1">
          {filteredResults.length > 0 ? (
            filteredResults.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedResultId(item.id);
                  onItemSelect?.(item);
                }}
                className={`flex items-center justify-between p-2 sm:p-2.5 rounded-xl text-xs transition-colors cursor-pointer ${
                  selectedResultId === item.id
                    ? 'bg-blue-600/20 border border-blue-500/40 text-white'
                    : 'hover:bg-surface/5 text-fg-subtle border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-6 h-6 rounded-lg bg-surface/10 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <span className="font-semibold truncate">{item.title}</span>
                </div>

                <div className="flex items-center gap-2 shrink-0 ml-2">
                  <span className="text-[10px] text-fg-subtle font-medium">
                    {item.source}
                  </span>

                  {item.action ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-surface/10 hover:bg-surface/15 border border-surface/15 text-[10px] font-semibold text-white">
                      {item.action} <ChevronDown className="w-2.5 h-2.5" />
                    </span>
                  ) : item.tag ? (
                    <span className="px-1.5 py-0.5 rounded bg-surface/5 text-[10px] font-mono text-fg-subtle">
                      {item.tag}
                    </span>
                  ) : null}
                </div>
              </div>
            ))
          ) : (
            <p className="text-xs text-fg-muted py-4 text-center">Sonuç bulunamadı</p>
          )}
        </div>
      </div>
    </section>
  );
};

