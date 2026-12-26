// Ported from MyUILibrary (AgentCommandPalette) onto kit tokens.
import * as React from "react";
import { useState, useEffect, useRef } from "react";
import {
  Search,
  Plane,
  FileText,
  Video,
  Mic,
  Globe,
  Check,
  Zap } from "@/lib/icons";
import { useKitConfig } from "@/lib/kit-config";

export interface CommandItem {
  id: string;
  title: string;
  model: string;
  category: 'Agent' | 'Command' | 'Application';
  icon: React.ReactNode;
  iconBg: string;
  shortcut?: string;
  status?: string;
}

export const DEFAULT_COMMANDS: CommandItem[] = [
  {
    id: 'book-tickets',
    title: 'Book tickets',
    model: 'Operator',
    category: 'Agent',
    icon: <Plane className="w-4 h-4 text-blue-500" />,
    iconBg: 'bg-blue-50 dark:bg-blue-950/60',
    shortcut: '⌘K',
  },
  {
    id: 'summarize',
    title: 'Summarize',
    model: 'gpt-4o',
    category: 'Command',
    icon: <FileText className="w-4 h-4 text-amber-500" />,
    iconBg: 'bg-amber-50 dark:bg-amber-950/60',
    shortcut: '⌘cmd+p',
  },
  {
    id: 'screen-studio',
    title: 'Screen Studio',
    model: 'gpt-4o',
    category: 'Application',
    icon: <Video className="w-4 h-4 text-purple-500" />,
    iconBg: 'bg-purple-50 dark:bg-purple-950/60',
  },
  {
    id: 'talk-to-jarvis',
    title: 'Talk to Jarvis',
    model: 'gpt-4o voice',
    category: 'Agent',
    icon: <Mic className="w-4 h-4 text-emerald-500" />,
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/60',
    status: 'Active',
  },
  {
    id: 'translate',
    title: 'Translate',
    model: 'gpt-4o',
    category: 'Command',
    icon: <Globe className="w-4 h-4 text-blue-500" />,
    iconBg: 'bg-blue-50 dark:bg-blue-950/60',
  },
];

export interface AgentCommandPaletteProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSelectCommand?: (cmd: CommandItem) => void;
  commands?: CommandItem[];
  standalone?: boolean;
  className?: string;
}

export const AgentCommandPalette: React.FC<AgentCommandPaletteProps> = ({
  isOpen = true,
  onClose,
  onSelectCommand,
  commands = DEFAULT_COMMANDS,
  standalone = false,
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lastExecuted, setLastExecuted] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { getBorderRadiusClass: _getBorderRadiusClass } = useKitConfig();

  // Filter commands by title, model, or category
  const filteredCommands = commands.filter((cmd) => {
    const q = query.toLowerCase();
    return (
      cmd.title.toLowerCase().includes(q) ||
      cmd.model.toLowerCase().includes(q) ||
      cmd.category.toLowerCase().includes(q)
    );
  });

  // Handle Keyboard Navigation (Up / Down / Enter / Esc)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length));
      } else if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
        e.preventDefault();
        handleExecute(filteredCommands[selectedIndex]);
      } else if (e.key === 'Escape' && onClose) {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredCommands, selectedIndex, onClose]);

  const handleExecute = (cmd: CommandItem) => {
    setLastExecuted(cmd.title);
    onSelectCommand?.(cmd);
    setTimeout(() => setLastExecuted(null), 2500);
  };

  const paletteContent = (
    <div
      className={`w-full max-w-lg bg-surface border border-line/90 shadow-2xl rounded-3xl overflow-hidden text-fg select-none transition-all ${className}`}
    >
      {/* Top Header / Input Area */}
      <div className="p-5 pb-3 space-y-2">
        <label className="text-xs font-semibold text-fg-muted block tracking-tight">
          Search Commands
        </label>

        <div className="relative flex items-center">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="What's up?"
            className="w-full px-4 py-2.5 pr-10 text-sm font-medium rounded-xl border border-line/90 bg-surface text-fg placeholder:text-fg-subtle focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner"
            autoFocus
          />
          <Search className="w-4 h-4 text-fg-subtle absolute right-3.5 pointer-events-none" />
        </div>
      </div>

      {/* Commands List */}
      <div className="px-3 py-2 max-h-[320px] overflow-y-auto space-y-1">
        {filteredCommands.length > 0 ? (
          filteredCommands.map((cmd, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <div
                key={cmd.id}
                onClick={() => handleExecute(cmd)}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl cursor-pointer transition-all duration-150 ${
                  isSelected
                    ? 'bg-canvas-subtle shadow-xs'
                    : 'hover:bg-surface-muted '
                }`}
              >
                {/* Left: Icon, Title, Model */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`p-2 rounded-xl shrink-0 ${cmd.iconBg}`}>
                    {cmd.icon}
                  </div>

                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-bold text-fg truncate">
                      {cmd.title}
                    </span>
                    <span className="text-[11px] text-fg-subtle font-normal truncate">
                      {cmd.model}
                    </span>
                  </div>
                </div>

                {/* Right: Shortcut / Status / Category */}
                <div className="flex items-center gap-2 shrink-0 ml-2">
                  {cmd.shortcut && (
                    <span className="text-[11px] font-mono text-fg-subtle font-medium tracking-tight">
                      {cmd.shortcut}
                    </span>
                  )}

                  {cmd.status === 'Active' ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Active
                    </span>
                  ) : (
                    <span className="text-[11px] text-fg-subtle font-medium">
                      {cmd.category}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-8 text-center space-y-1.5 text-xs text-fg-subtle">
            <Search className="w-5 h-5 mx-auto text-fg-subtle " />
            <p>"{query}" ile eşleşen komut bulunamadı</p>
          </div>
        )}
      </div>

      {/* Execution Feedback Notification */}
      {lastExecuted && (
        <div className="mx-3 my-1 p-2 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 flex items-center justify-between text-xs text-blue-700 dark:text-blue-300 animate-fade-in font-semibold">
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-blue-500" /> Komut Çalıştırıldı: {lastExecuted}
          </span>
          <Check className="w-3.5 h-3.5 text-emerald-500" />
        </div>
      )}

      {/* Bottom Footer Info Bar */}
      <div className="px-5 py-3 border-t border-line flex items-center justify-between text-[11px] text-fg-subtle font-mono">
        <div className="flex items-center gap-1.5">
          <span>Press</span>
          <kbd className="px-1.5 py-0.5 rounded bg-canvas-subtle border border-line font-semibold text-fg-body ">
            ⌘K
          </kbd>
          <span>to open commands</span>
        </div>

        <div className="flex items-center gap-1.5">
          <kbd className="px-1.5 py-0.5 rounded bg-canvas-subtle border border-line font-semibold text-fg-body ">
            ESC
          </kbd>
          <span>to cancel</span>
        </div>
      </div>
    </div>
  );

  if (standalone) {
    return paletteContent;
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg animate-scale-up" onClick={(e) => e.stopPropagation()}>
        {paletteContent}
      </div>
    </div>
  );
};

