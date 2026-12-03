// Ported from MyUILibrary (SearchFilterBar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { DropdownMenu } from "@/components/elements/search/search-dropdown-menu";
import { MultiSelect } from "@/components/elements/search/search-multi-select";
import { SearchBar } from "@/components/elements/search/search-filter-search-bar";
import { Button } from "@/components/ui/button";
import { useKitConfig } from "@/lib/kit-config";
import { FilterState, SearchBarPlacement } from "@/components/elements/search/search.types";
import {
  DATE_RANGE_OPTIONS,
  SORT_OPTIONS,
  STATUS_OPTIONS,
  CATEGORY_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
} from "@/components/elements/search/search.data";
import { CommandPaletteModal } from "@/components/elements/search/command-palette-modal";
import {
  Filter,
  RotateCcw,
  Calendar,
  ArrowUpDown,
  Tag,
  CheckCircle2,
  CreditCard,
  X,
  Search } from "@/lib/icons";

export interface SearchFilterBarProps {
  initialState?: Partial<FilterState>;
  onFilterChange?: (state: FilterState) => void;
  defaultPlacement?: SearchBarPlacement;
  showPlacementSwitcher?: boolean;
}

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  initialState,
  onFilterChange,
  defaultPlacement = 'toolbar',
  showPlacementSwitcher = true,
}) => {
  const { contrastMode, getBorderRadiusClass } = useKitConfig();
  const [placement, setPlacement] = useState<SearchBarPlacement>(defaultPlacement);
  const [isCommandModalOpen, setIsCommandModalOpen] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    searchTerm: initialState?.searchTerm || '',
    dateRange: initialState?.dateRange || '30d',
    sortBy: initialState?.sortBy || 'newest',
    statuses: initialState?.statuses || ['completed', 'shipped'],
    categories: initialState?.categories || ['saas', 'cloud'],
    paymentMethods: initialState?.paymentMethods || [],
  });

  const updateFilters = (newPartial: Partial<FilterState>) => {
    const updated = { ...filters, ...newPartial };
    setFilters(updated);
    onFilterChange?.(updated);
  };

  const resetAllFilters = () => {
    const defaultState: FilterState = {
      searchTerm: '',
      dateRange: 'all',
      sortBy: 'newest',
      statuses: [],
      categories: [],
      paymentMethods: [],
    };
    setFilters(defaultState);
    onFilterChange?.(defaultState);
  };

  const activeTags: { id: string; type: keyof FilterState; value: string; label: string; group: string }[] = [];

  if (filters.dateRange && filters.dateRange !== 'all') {
    const opt = DATE_RANGE_OPTIONS.find((d) => d.value === filters.dateRange);
    if (opt) activeTags.push({ id: `date-${opt.value}`, type: 'dateRange', value: opt.value, label: opt.label, group: 'Tarih' });
  }

  filters.statuses.forEach((st) => {
    const opt = STATUS_OPTIONS.find((s) => s.value === st);
    if (opt) activeTags.push({ id: `st-${st}`, type: 'statuses', value: st, label: opt.label, group: 'Durum' });
  });

  filters.categories.forEach((cat) => {
    const opt = CATEGORY_OPTIONS.find((c) => c.value === cat);
    if (opt) activeTags.push({ id: `cat-${cat}`, type: 'categories', value: cat, label: opt.label, group: 'Kategori' });
  });

  filters.paymentMethods.forEach((pm) => {
    const opt = PAYMENT_METHOD_OPTIONS.find((p) => p.value === pm);
    if (opt) activeTags.push({ id: `pm-${pm}`, type: 'paymentMethods', value: pm, label: opt.label, group: 'Ödeme' });
  });

  const removeTag = (tag: typeof activeTags[0]) => {
    if (tag.type === 'dateRange') {
      updateFilters({ dateRange: 'all' });
    } else if (tag.type === 'statuses') {
      updateFilters({ statuses: filters.statuses.filter((s) => s !== tag.value) });
    } else if (tag.type === 'categories') {
      updateFilters({ categories: filters.categories.filter((c) => c !== tag.value) });
    } else if (tag.type === 'paymentMethods') {
      updateFilters({ paymentMethods: filters.paymentMethods.filter((p) => p !== tag.value) });
    }
  };

  const totalActiveCount = activeTags.length + (filters.searchTerm ? 1 : 0);
  const radiusClass = getBorderRadiusClass('card');

  return (
    <div className="space-y-4">
      {/* 1. YUKARIDA ORTADA ARAMA ÇUBUĞU */}
      {placement === 'top-center' && (
        <div className="pt-2 pb-2 text-center">
          <SearchBar
            position="top-center"
            value={filters.searchTerm}
            onChange={(val) => updateFilters({ searchTerm: val })}
            onOpenCommandPalette={() => setIsCommandModalOpen(true)}
            placeholder="Tüm sistemde ara (Sipariş No, Müşteri Adı, Raporlar)... [Ctrl + K]"
          />
        </div>
      )}

      {/* 2. ANA FİLTRE VE ARAÇ ÇUBUĞU */}
      <div
        className={`p-4 bg-surface border transition-all ${radiusClass} ${
          contrastMode === 'high'
            ? 'border-2 border-slate-900 bg-surface text-fg shadow-none'
            : 'border-line/90 shadow-sm'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 flex-1">
            {placement === 'toolbar' && (
              <div className="w-full sm:w-64 shrink-0">
                <SearchBar
                  position="toolbar"
                  value={filters.searchTerm}
                  onChange={(val) => updateFilters({ searchTerm: val })}
                  onOpenCommandPalette={() => setIsCommandModalOpen(true)}
                  placeholder="Hızlı ara... [Ctrl+K]"
                />
              </div>
            )}

            <DropdownMenu
              placeholder="Tarih Aralığı"
              value={filters.dateRange}
              onChange={(val) => updateFilters({ dateRange: val })}
              options={DATE_RANGE_OPTIONS}
              icon={<Calendar className="w-3.5 h-3.5" />}
              clearable={filters.dateRange !== 'all'}
              width="w-56"
            />

            <DropdownMenu
              placeholder="Sıralama"
              value={filters.sortBy}
              onChange={(val) => updateFilters({ sortBy: val })}
              options={SORT_OPTIONS}
              icon={<ArrowUpDown className="w-3.5 h-3.5" />}
              width="w-52"
            />

            <MultiSelect
              placeholder="Sipariş Durumu"
              selectedValues={filters.statuses}
              onChange={(vals) => updateFilters({ statuses: vals })}
              options={STATUS_OPTIONS}
              icon={<CheckCircle2 className="w-3.5 h-3.5" />}
              width="w-60"
            />

            <MultiSelect
              placeholder="Ürün Kategorisi"
              selectedValues={filters.categories}
              onChange={(vals) => updateFilters({ categories: vals })}
              options={CATEGORY_OPTIONS}
              icon={<Tag className="w-3.5 h-3.5" />}
              width="w-60"
            />

            <MultiSelect
              placeholder="Ödeme Türü"
              selectedValues={filters.paymentMethods}
              onChange={(vals) => updateFilters({ paymentMethods: vals })}
              options={PAYMENT_METHOD_OPTIONS}
              icon={<CreditCard className="w-3.5 h-3.5" />}
              width="w-56"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0 self-end lg:self-center">
            {showPlacementSwitcher && (
              <div className="flex items-center p-1 bg-canvas-subtle rounded-xl border border-line/60 ">
                <button
                  type="button"
                  onClick={() => setPlacement('top-center')}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all ${
                    placement === 'top-center'
                      ? 'bg-surface text-blue-600 dark:text-blue-400 shadow-xs font-bold'
                      : 'text-fg-muted hover:text-fg '
                  }`}
                  title="Arama çubuğunu yukarıda ve ortada konumlandır"
                >
                  Yukarıda Ortada
                </button>
                <button
                  type="button"
                  onClick={() => setPlacement('toolbar')}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all ${
                    placement === 'toolbar'
                      ? 'bg-surface text-blue-600 dark:text-blue-400 shadow-xs font-bold'
                      : 'text-fg-muted hover:text-fg '
                  }`}
                  title="Arama çubuğunu araç çubuğuna entegre et"
                >
                  Menüde / Toolbar
                </button>
              </div>
            )}

            {totalActiveCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={resetAllFilters}
                className="text-fg-muted hover:text-rose-600 dark:hover:text-rose-400 text-xs h-10 px-3"
              >
                <RotateCcw className="w-3.5 h-3.5 mr-1" />
                Sıfırla
              </Button>
            )}
          </div>
        </div>

        {/* 3. AKTİF FİLTRE ROZETLERİ - Uyumlu & Düzgün Akış */}
        {totalActiveCount > 0 && (
          <div className="mt-3.5 pt-3 border-t border-line flex flex-wrap items-center gap-2 animate-fade-in">
            <span className="text-[11px] font-bold text-fg-subtle uppercase tracking-wider flex items-center gap-1 shrink-0">
              <Filter className="w-3 h-3 text-blue-500" />
              Aktif Filtreler ({totalActiveCount}):
            </span>

            {filters.searchTerm && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-800">
                <Search className="w-3 h-3" />
                <span>Arama: "{filters.searchTerm}"</span>
                <button
                  type="button"
                  onClick={() => updateFilters({ searchTerm: '' })}
                  className="p-0.5 rounded-full hover:bg-blue-200 dark:hover:bg-blue-800 text-blue-500"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {activeTags.map((tag) => (
              <span
                key={tag.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-canvas-subtle text-fg border border-line/80 hover:border-line-strong transition-all"
              >
                <span className="text-fg-subtle font-normal">{tag.group}:</span>
                <span className="font-bold">{tag.label}</span>
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="p-0.5 rounded-full hover:bg-line text-fg-subtle hover:text-fg "
                  title={`${tag.label} filtresini kaldır`}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}

            <button
              type="button"
              onClick={resetAllFilters}
              className="text-[11px] font-bold text-rose-500 hover:text-rose-700 hover:underline ml-1"
            >
              Tümünü Temizle
            </button>
          </div>
        )}
      </div>

      <CommandPaletteModal
        isOpen={isCommandModalOpen}
        onClose={() => setIsCommandModalOpen(false)}
      />
    </div>
  );
};
