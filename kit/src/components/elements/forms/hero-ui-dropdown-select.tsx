// Ported from MyUILibrary (HeroUIDropdownSelect) onto kit tokens.
import * as React from "react";
import { useState, useRef } from "react";
import { ChevronDown, Check } from "@/lib/icons";

export interface SelectGroupItem {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface SelectGroup {
  name: string;
  items: SelectGroupItem[];
}

export interface HeroUIDropdownSelectProps {
  label?: string;
  placeholder?: string;
  groups?: SelectGroup[];
  value?: string;
  defaultValue?: string;
  onChange?: (val: string) => void;
  initiallyOpen?: boolean;
  className?: string;
}

export const DEFAULT_TECH_GROUPS: SelectGroup[] = [
  {
    name: 'JS',
    items: [
      { id: 'react', label: 'React' },
      { id: 'solid', label: 'Solid' },
      { id: 'vue', label: 'Vue' },
      { id: 'svelte', label: 'Svelte' },
    ],
  },
  {
    name: 'CSS',
    items: [
      { id: 'tailwind', label: 'Tailwind CSS' },
      { id: 'bootstrap', label: 'Bootstrap' },
    ],
  },
];

export const HeroUIDropdownSelect: React.FC<HeroUIDropdownSelectProps> = ({
  label = 'Technology',
  placeholder = 'Select a technology...',
  groups = DEFAULT_TECH_GROUPS,
  value,
  defaultValue,
  onChange,
  initiallyOpen = true,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const [selectedId, setSelectedId] = useState<string | null>(
    value ?? defaultValue ?? null
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const currentSelection = value ?? selectedId;

  // Find selected label if any
  let selectedLabel = '';
  for (const g of groups) {
    const found = g.items.find((i) => i.id === currentSelection);
    if (found) {
      selectedLabel = found.label;
      break;
    }
  }

  const handleSelect = (id: string) => {
    setSelectedId(id);
    onChange?.(id);
  };

  return (
    <div
      ref={containerRef}
      className={`w-full max-w-xs select-none font-sans space-y-2 ${className}`}
    >
      {/* Label */}
      {label && (
        <label className="text-xs font-semibold text-fg-subtle block">
          {label}
        </label>
      )}

      {/* Select Box Trigger */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-3.5 py-2.5 rounded-xl text-xs flex items-center justify-between cursor-pointer transition-all duration-200 ${
          isOpen
            ? 'bg-[#181B26] border-2 border-[#006FEE] text-slate-100 shadow-sm shadow-blue-500/20'
            : 'bg-[#181B26] border border-slate-700/80 text-fg-subtle hover:border-slate-600'
        }`}
      >
        <span className={selectedLabel ? 'text-white font-medium' : 'text-fg-subtle'}>
          {selectedLabel || placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-fg-subtle transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#006FEE]' : ''
          }`}
        />
      </div>

      {/* Dropdown Menu Panel (Grouped items matching user screenshot) */}
      {isOpen && (
        <div
          className="w-full bg-[#181B26] border border-slate-800 rounded-2xl p-2 shadow-2xl space-y-3 animate-fade-in"
          style={{
            boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.05)',
          }}
        >
          {groups.map((group) => (
            <div key={group.name} className="space-y-1">
              {/* Group Name Header */}
              <div className="px-2.5 pt-1 text-[11px] font-mono uppercase tracking-wider text-fg-subtle">
                {group.name}
              </div>

              {/* Group Item List */}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isSelected = item.id === currentSelection;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`w-full px-2.5 py-2 rounded-xl text-xs font-medium text-left flex items-center justify-between transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#006FEE]/20 text-[#006FEE] font-semibold'
                          : 'text-slate-200 hover:bg-surface/5 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#006FEE]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

