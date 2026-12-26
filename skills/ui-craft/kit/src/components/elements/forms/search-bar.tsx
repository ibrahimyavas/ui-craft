// Ported from MyUILibrary (SearchBar) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useKitConfig } from "@/lib/kit-config";
import { Search, X, Command, Clock, ArrowRight, Sparkles } from "@/lib/icons";
import { Badge } from "@/components/ui/badge";

export type SearchBarPosition = 'top-center' | 'header' | 'toolbar' | 'inline';

export interface SearchResultItem {
  id: string;
  title: string;
  category: string;
  description?: string;
  icon?: React.ReactNode;
}

export interface SearchBarProps {
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (term: string) => void;
  placeholder?: string;
  position?: SearchBarPosition;
  showSuggestions?: boolean;
  suggestions?: SearchResultItem[];
  recentSearches?: string[];
  onSelectSuggestion?: (item: SearchResultItem) => void;
  onOpenCommandPalette?: () => void;
  className?: string;
  shortcutText?: string;
  isLoading?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value: controlledValue,
  onChange,
  onSearch,
  placeholder = 'Dashboard içinde ara (Siparişler, Kullanıcılar, Raporlar)...',
  position = 'toolbar',
  showSuggestions = true,
  suggestions = [
    { id: '1', title: 'Son 30 Günün Gelir Raporu', category: 'Finans', description: '₺1.24M Toplam Ciro' },
    { id: '2', title: 'Sipariş #ORD-8942 - Tamamlandı', category: 'Sipariş', description: 'Ahmet Yılmaz • ₺4,850' },
    { id: '3', title: 'SaaS Bulut Altyapı Metrikleri', category: 'Sistem', description: 'CPU: %38 • RAM: %62' },
    { id: '4', title: 'Kullanıcı İzinleri & 2FA Güvenlik', category: 'Ayarlar', description: '14 Yönetici aktif' },
  ],
  recentSearches = ['Gelir analitiği', 'Sipariş #ORD-8942', 'Bulut sunucu', 'İptal iade'],
  onSelectSuggestion,
  onOpenCommandPalette,
  className,
  shortcutText = 'Ctrl + K',
  isLoading = false,
}) => {
  const [internalValue, setInternalValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const { getBorderRadiusClass, contrastMode } = useKitConfig();

  const value = controlledValue !== undefined ? controlledValue : internalValue;
  const radiusClass = getBorderRadiusClass('input');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (controlledValue === undefined) setInternalValue(val);
    onChange?.(val);
  };

  const handleClear = () => {
    if (controlledValue === undefined) setInternalValue('');
    onChange?.('');
    onSearch?.('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch?.(value);
      setIsFocused(false);
    }
  };

  // Close suggestions on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter suggestions based on input
  const filteredSuggestions = suggestions.filter(
    (item) =>
      item.title.toLowerCase().includes(value.toLowerCase()) ||
      item.category.toLowerCase().includes(value.toLowerCase())
  );

  const isTopCenter = position === 'top-center';
  const isHeader = position === 'header';

  return (
    <div
      ref={searchRef}
      className={cn(
        'relative',
        isTopCenter && 'w-full max-w-2xl mx-auto',
        isHeader && 'w-full max-w-sm',
        position === 'toolbar' && 'w-full max-w-md',
        className
      )}
    >
      <div
        className={cn(
          'relative flex items-center transition-all duration-200',
          radiusClass,
          isTopCenter
            ? 'p-1.5 bg-surface/95 backdrop-blur-2xl border shadow-xl'
            : 'bg-surface border shadow-xs',
          contrastMode === 'high'
            ? 'border-2 border-slate-900 bg-surface '
            : isFocused
            ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-md'
            : 'border-line hover:border-line-strong '
        )}
      >
        <Search
          className={cn(
            'shrink-0 text-fg-subtle ml-3',
            isTopCenter ? 'w-5 h-5 text-blue-500' : 'w-4 h-4',
            isFocused && 'text-blue-500'
          )}
        />

        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={cn(
            'w-full bg-transparent px-3 py-1.5 focus:outline-none placeholder:text-fg-subtle text-fg ',
            isTopCenter ? 'text-sm font-medium py-2' : 'text-xs'
          )}
        />

        <div className="flex items-center gap-1.5 mr-2 shrink-0">
          {isLoading && (
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          )}

          {value && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 rounded-full text-fg-subtle hover:text-fg-body hover:bg-canvas-subtle transition-colors"
              title="Aramayı Temizle"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {shortcutText && !value && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-canvas-subtle border border-line text-[10px] font-mono text-fg-muted hover:bg-line transition-colors select-none"
              title="Komut Paletini Aç (Ctrl + K)"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>
          )}
        </div>
      </div>

      {/* Auto-suggest Popover Dropdown */}
      {showSuggestions && isFocused && (
        <div
          className={cn(
            'absolute left-0 right-0 mt-2 p-2 shadow-2xl border z-50 animate-slide-up',
            radiusClass,
            contrastMode === 'high'
              ? 'bg-surface border-2 border-slate-900 '
              : 'bg-surface/95 backdrop-blur-xl border-line '
          )}
        >
          {/* Recent Searches (when input is empty) */}
          {!value && recentSearches.length > 0 && (
            <div className="p-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-fg-subtle flex items-center gap-1.5 mb-2">
                <Clock className="w-3 h-3" /> Son Aramalar
              </span>
              <div className="flex flex-wrap gap-1.5">
                {recentSearches.map((term, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      if (controlledValue === undefined) setInternalValue(term);
                      onChange?.(term);
                      onSearch?.(term);
                    }}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-canvas-subtle text-xs text-fg-body hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-600 transition-colors"
                  >
                    <span>{term}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Filtered suggestions list */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-fg-subtle px-2 py-1 flex items-center justify-between">
              <span>{value ? 'Eşleşen Sonuçlar' : 'Önerilen Aramalar'}</span>
              <span className="text-[10px] text-fg-subtle font-normal">Seçmek için tıklayın</span>
            </span>

            {filteredSuggestions.length > 0 ? (
              filteredSuggestions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectSuggestion?.(item);
                    if (controlledValue === undefined) setInternalValue(item.title);
                    onChange?.(item.title);
                    setIsFocused(false);
                  }}
                  className="w-full flex items-center justify-between p-2 rounded-xl text-left hover:bg-canvas-subtle transition-colors group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-semibold text-fg truncate">
                        {item.title}
                      </p>
                      {item.description && (
                        <p className="text-[10px] text-fg-subtle truncate">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-2">
                    <Badge size="sm" tone="accent" casing="normal">
                      {item.category}
                    </Badge>
                    <ArrowRight className="w-3.5 h-3.5 text-fg-subtle opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))
            ) : (
              <div className="p-4 text-center text-xs text-fg-subtle">
                "{value}" için eşleşen sonuç bulunamadı.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
