// Ported from MyUILibrary (CommandPaletteModal) onto kit tokens.
import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { useKitConfig } from "@/lib/kit-config";
import {
  Search,
  ArrowRight,
  Layers,
  ShoppingBag,
  TrendingUp,
  Settings,
  Users,
  FileText,
  X } from "@/lib/icons";

export interface CommandItem {
  id: string;
  title: string;
  category: 'Sayfalar' | 'Siparişler' | 'Raporlar' | 'Aksiyonlar';
  icon: React.ReactNode;
  shortcut?: string;
  action: () => void;
}

export interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { contrastMode, getBorderRadiusClass } = useKitConfig();

  const commands: CommandItem[] = [
    {
      id: 'cmd-dash',
      title: 'Genel Bakış Dashboarduna Git',
      category: 'Sayfalar',
      icon: <Layers className="w-4 h-4 text-blue-500" />,
      shortcut: 'G D',
      action: () => alert('Dashboard sayfasına yönlendiriliyorsunuz...'),
    },
    {
      id: 'cmd-rev',
      title: 'Gelir & Ciro Grafiğini Aç',
      category: 'Raporlar',
      icon: <TrendingUp className="w-4 h-4 text-emerald-500" />,
      shortcut: 'G R',
      action: () => alert('Gelir analitiği açıldı.'),
    },
    {
      id: 'cmd-ord',
      title: 'Son Siparişleri Listele (#ORD-8942)',
      category: 'Siparişler',
      icon: <ShoppingBag className="w-4 h-4 text-purple-500" />,
      shortcut: 'G O',
      action: () => alert('Sipariş listesi filtrelendi.'),
    },
    {
      id: 'cmd-users',
      title: 'Müşteri & Kullanıcı Yönetimi',
      category: 'Sayfalar',
      icon: <Users className="w-4 h-4 text-amber-500" />,
      shortcut: 'G U',
      action: () => alert('Müşteri yönetimi açıldı.'),
    },
    {
      id: 'cmd-invoice',
      title: 'Yeni E-Fatura Oluştur & İndir',
      category: 'Aksiyonlar',
      icon: <FileText className="w-4 h-4 text-rose-500" />,
      shortcut: 'N F',
      action: () => alert('Fatura oluşturma sihirbazı başlatıldı.'),
    },
    {
      id: 'cmd-settings',
      title: 'Sistem & Güvenlik Ayarları (2FA)',
      category: 'Sayfalar',
      icon: <Settings className="w-4 h-4 text-fg-muted" />,
      shortcut: 'G S',
      action: () => alert('Ayarlar açıldı.'),
    },
  ];

  const filteredCommands = commands.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  // Global Ctrl+K hotkey
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose(); // toggle or trigger
      }
      if (isOpen) {
        if (e.key === 'Escape') onClose();
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev < filteredCommands.length - 1 ? prev + 1 : 0));
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredCommands.length - 1));
        }
        if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
          e.preventDefault();
          filteredCommands[selectedIndex].action();
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const radiusClass = getBorderRadiusClass('card');

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-inverse/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div
        className={`relative w-full max-w-2xl bg-surface shadow-2xl border overflow-hidden z-10 animate-scale-in ${radiusClass} ${
          contrastMode === 'high'
            ? 'border-2 border-slate-900 bg-surface text-fg '
            : 'border-line '
        }`}
      >
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-line ">
          <Search className="w-5 h-5 text-blue-500 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Bir komut yazın veya arama yapın (örn: Fatura, Gelir, Sipariş)..."
            className="w-full bg-transparent text-sm text-fg placeholder:text-fg-subtle focus:outline-none font-medium"
          />
          <div className="flex items-center gap-2 shrink-0 ml-2">
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono text-fg-subtle bg-canvas-subtle rounded border border-line ">
              ESC
            </kbd>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-fg-subtle hover:text-fg-body "
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={cmd.id}
                  onClick={() => {
                    cmd.action();
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 font-bold'
                      : 'text-fg hover:bg-surface-muted '
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-surface shadow-xs shrink-0 border border-line/50 ">
                      {cmd.icon}
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-semibold text-fg truncate">
                        {cmd.title}
                      </p>
                      <span className="text-[10px] text-fg-subtle font-normal">
                        {cmd.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    {cmd.shortcut && (
                      <kbd className="px-1.5 py-0.5 text-[10px] font-mono text-fg-subtle bg-surface rounded border border-line shadow-xs">
                        {cmd.shortcut}
                      </kbd>
                    )}
                    <ArrowRight
                      className={`w-4 h-4 text-blue-500 transition-transform ${
                        isSelected ? 'translate-x-0.5 opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-8 text-center text-xs text-fg-subtle">
              "{query}" ile eşleşen bir komut veya sayfa bulunamadı.
            </div>
          )}
        </div>

        {/* Footer Navigation Hints */}
        <div className="px-4 py-2.5 bg-surface-muted border-t border-line flex items-center justify-between text-[11px] text-fg-muted">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="font-mono bg-surface px-1 py-0.5 rounded border border-line ">↑↓</kbd> Gezin
            </span>
            <span>
              <kbd className="font-mono bg-surface px-1 py-0.5 rounded border border-line ">↵</kbd> Seç
            </span>
          </div>
          <span>Komut Paleti</span>
        </div>
      </div>
    </div>
  );
};
