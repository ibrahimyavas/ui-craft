// Ported from MyUILibrary (SearchNoResultsWithSuggestions) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Search, X } from "@/lib/icons";

export interface ActiveFilterItem {
  id: string;
  category: string;
  value: string;
}

export interface SuggestedQueryItem {
  id: string;
  query: string;
  matchCount: number;
}

export interface SearchNoResultsWithSuggestionsProps {
  initialQuery?: string;
  initialFilters?: ActiveFilterItem[];
  suggestedQueries?: SuggestedQueryItem[];
  footerNote?: string;
  className?: string;
  onSearchChange?: (query: string) => void;
  onFilterRemove?: (filterId: string) => void;
  onClearAllFilters?: () => void;
  onSelectSuggestion?: (query: string) => void;
}

export const DEFAULT_ACTIVE_FILTERS: ActiveFilterItem[] = [
  { id: 'f-1', category: 'Owner', value: 'Priya Nandakumar' },
  { id: 'f-2', category: 'Status', value: 'Archived' },
  { id: 'f-3', category: 'Created', value: 'Last 7 days' },
  { id: 'f-4', category: 'Tag', value: 'Finance' },
];

export const DEFAULT_SUGGESTED_QUERIES: SuggestedQueryItem[] = [
  { id: 'sq-1', query: 'quarterly revenue', matchCount: 46 },
  { id: 'sq-2', query: 'revenue by region', matchCount: 12 },
  { id: 'sq-3', query: 'revenue forecast', matchCount: 8 },
];

export const SearchNoResultsWithSuggestions: React.FC<SearchNoResultsWithSuggestionsProps> = ({
  initialQuery = 'quaterly revenu',
  initialFilters = DEFAULT_ACTIVE_FILTERS,
  suggestedQueries = DEFAULT_SUGGESTED_QUERIES,
  footerNote = 'Searches cover report titles, descriptions and column names.',
  className = '',
  onSearchChange,
  onFilterRemove,
  onClearAllFilters,
  onSelectSuggestion,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [filters, setFilters] = useState<ActiveFilterItem[]>(initialFilters);

  const handleQueryChange = (val: string) => {
    setSearchQuery(val);
    onSearchChange?.(val);
  };

  const removeFilter = (id: string) => {
    const updated = filters.filter((f) => f.id !== id);
    setFilters(updated);
    onFilterRemove?.(id);
  };

  const clearAll = () => {
    setFilters([]);
    onClearAllFilters?.();
  };

  const pickSuggestion = (query: string) => {
    setSearchQuery(query);
    onSelectSuggestion?.(query);
  };

  return (
    <div className={`w-full max-w-3xl mx-auto space-y-3 font-sans text-left ${className}`}>
      {/* ================= SEARCH INPUT BAR ================= */}
      <div className="relative w-full">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-fg-subtle">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleQueryChange(e.target.value)}
          placeholder="Search reports, metrics and docs..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0F1117] border border-surface/10 text-xs sm:text-sm text-white placeholder-fg-subtle focus:outline-none focus:border-surface/30 transition-all shadow-inner"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => handleQueryChange('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-fg-muted hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* ================= ACTIVE FILTERS BAR ================= */}
      {filters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          {filters.map((filter) => (
            <div
              key={filter.id}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141620] border border-surface/10 text-xs text-fg-subtle"
            >
              <span className="text-fg-muted">{filter.category}</span>
              <span className="font-semibold text-white">{filter.value}</span>
              <button
                type="button"
                onClick={() => removeFilter(filter.id)}
                className="text-fg-muted hover:text-white transition-colors cursor-pointer ml-0.5"
                title={`Remove ${filter.category} filter`}
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={clearAll}
            className="text-xs text-fg-subtle hover:text-white underline-offset-2 hover:underline transition-colors px-1 cursor-pointer font-medium ml-1"
          >
            Clear all
          </button>
        </div>
      )}

      {/* ================= EMPTY RESULTS SUGGESTIONS CARD ================= */}
      <div className="w-full rounded-2xl bg-[#0B0C10] border border-surface/10 p-8 sm:p-12 flex flex-col items-center justify-center text-center shadow-2xl space-y-6">
        {/* Top Search Glass Icon Circle */}
        <div className="w-10 h-10 rounded-full bg-[#161822] border border-surface/10 flex items-center justify-center text-fg-subtle shadow-sm">
          <Search className="w-4 h-4" />
        </div>

        {/* Heading & Filter Notice */}
        <div className="max-w-md space-y-2">
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            No reports match {searchQuery ? `“${searchQuery}”` : 'your query'}
          </h2>
          <p className="text-xs sm:text-[13px] text-fg-subtle leading-relaxed">
            {filters.length > 0
              ? `${filters.length} ${filters.length === 1 ? 'filter is' : 'filters are'} narrowing this search. Removing one usually brings results back.`
              : 'Try checking for typos or searching for a different keyword.'}
          </p>
        </div>

        {/* Suggested Queries List */}
        {suggestedQueries.length > 0 && (
          <div className="w-full max-w-sm space-y-1.5 pt-2 text-left">
            {suggestedQueries.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => pickSuggestion(item.query)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-[#141622] transition-colors group cursor-pointer text-xs"
              >
                <div className="flex items-center gap-2.5 text-fg-subtle group-hover:text-white transition-colors">
                  <Search className="w-3.5 h-3.5 text-fg-muted group-hover:text-fg-subtle" />
                  <span className="font-medium">{item.query}</span>
                </div>
                <span className="text-fg-muted text-[11px] font-mono group-hover:text-fg-subtle">
                  {item.matchCount}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ================= FOOTER NOTE ================= */}
      <div className="text-[11px] text-fg-muted text-center sm:text-left px-1">
        {footerNote}
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const NoResultsSearchSuggestions = SearchNoResultsWithSuggestions;
export const DidYouMeanSearchCard = SearchNoResultsWithSuggestions;
export const FilterNarrowedSearchEmptyState = SearchNoResultsWithSuggestions;

