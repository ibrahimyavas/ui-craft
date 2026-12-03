// Ported from MyUILibrary (PermissionsDropdownSelect) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "@/lib/icons";

export interface PermissionOption {
  id: string;
  title: string;
  description: string;
}

export const DEFAULT_PERMISSION_OPTIONS: PermissionOption[] = [
  {
    id: 'read_only',
    title: 'Read only',
    description: 'Read only',
  },
  {
    id: 'write',
    title: 'Write',
    description: 'Read and write only',
  },
  {
    id: 'admin',
    title: 'Admin',
    description: 'Full access',
  },
];

export interface PermissionsDropdownSelectProps {
  label?: string;
  placeholder?: string;
  options?: PermissionOption[];
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  defaultOpen?: boolean;
  theme?: 'dark' | 'light';
  className?: string;
}

export const PermissionsDropdownSelect: React.FC<PermissionsDropdownSelectProps> = ({
  label = 'Permissions',
  placeholder = 'Select an item',
  options = DEFAULT_PERMISSION_OPTIONS,
  defaultValue,
  value,
  onChange,
  defaultOpen = true, // Görseldeki gibi açık menü önizlemesi
  theme = 'dark',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [selectedId, setSelectedId] = useState<string | undefined>(
    value !== undefined ? value : defaultValue
  );
  const [hoveredId, setHoveredId] = useState<string>('read_only');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value !== undefined) {
      setSelectedId(value);
    }
  }, [value]);

  const selectedOption = options.find((opt) => opt.id === selectedId);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (onChange) onChange(id);
    setIsOpen(false);
  };

  const isDark = theme === 'dark';

  return (
    <div
      ref={dropdownRef}
      className={`w-full max-w-[280px] font-sans select-none ${className}`}
    >
      {/* 1. Label */}
      {label && (
        <label
          className={`block text-xs font-semibold mb-2 ${
            isDark ? 'text-white' : 'text-fg'
          }`}
        >
          {label}
        </label>
      )}

      {/* 2. Select Trigger Box */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 border cursor-pointer ${
            isDark
              ? 'bg-[#18181B] border-neutral-800 text-fg-subtle hover:border-neutral-700 focus:border-fg-subtle'
              : 'bg-surface border-line text-fg-body hover:border-line-strong focus:border-line-strong shadow-xs'
          }`}
        >
          <span className={selectedOption ? (isDark ? 'text-white' : 'text-fg') : 'text-fg-subtle'}>
            {selectedOption ? selectedOption.title : placeholder}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-fg-subtle transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-white' : ''
            }`}
          />
        </button>

        {/* 3. Popover Options Menu */}
        {isOpen && (
          <div
            className={`mt-1.5 w-full rounded-2xl p-1.5 shadow-2xl border transition-all z-50 ${
              isDark
                ? 'bg-[#18181B] border-neutral-800/90 text-white'
                : 'bg-surface border-line text-fg'
            }`}
          >
            <div className="flex flex-col gap-0.5">
              {options.map((opt) => {
                const isSelected = selectedId === opt.id;
                const isHovered = hoveredId === opt.id;

                return (
                  <div
                    key={opt.id}
                    onMouseEnter={() => setHoveredId(opt.id)}
                    onClick={() => handleSelect(opt.id)}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl transition-all duration-150 cursor-pointer ${
                      isDark
                        ? isHovered
                          ? 'bg-[#27272A] text-white'
                          : 'text-fg-subtle hover:text-white'
                        : isHovered
                        ? 'bg-canvas-subtle text-fg'
                        : 'text-fg-body hover:text-fg'
                    }`}
                  >
                    <div className="flex flex-col text-left min-w-0">
                      <span className="text-xs font-semibold leading-tight truncate">
                        {opt.title}
                      </span>
                      <span
                        className={`text-[11px] leading-tight mt-0.5 truncate ${
                          isDark ? 'text-fg-subtle' : 'text-fg-muted'
                        }`}
                      >
                        {opt.description}
                      </span>
                    </div>

                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-blue-500 shrink-0 ml-2" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

