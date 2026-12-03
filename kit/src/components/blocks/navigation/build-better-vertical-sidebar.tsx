// Ported from MyUILibrary (BuildBetterVerticalSidebar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Home, Briefcase, User, Mail, type LucideIcon } from "@/lib/icons";

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  href?: string;
  badge?: string;
}

export interface BuildBetterVerticalSidebarProps {
  logoUrl?: string;
  logoFallback?: string;
  brandLine1?: string;
  brandLine2?: string;
  items?: NavItem[];
  defaultActiveId?: string;
  onItemSelect?: (id: string) => void;
  className?: string;
}

export const BuildBetterVerticalSidebar: React.FC<BuildBetterVerticalSidebarProps> = ({
  logoUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  logoFallback = 'BB',
  brandLine1 = 'Build',
  brandLine2 = 'Better',
  items = [
    { id: 'home', label: 'Home', icon: Home, href: '#' },
    { id: 'portfolio', label: 'Work', icon: Briefcase, href: '#' },
    { id: 'profile', label: 'Profile', icon: User, href: '#' },
    { id: 'contact', label: 'Contact', icon: Mail, href: '#' },
  ],
  defaultActiveId = 'home',
  onItemSelect,
  className = '',
}) => {
  const [activeId, setActiveId] = useState(defaultActiveId);

  const handleSelect = (id: string) => {
    setActiveId(id);
    onItemSelect?.(id);
  };

  return (
    <aside
      className={`relative w-20 sm:w-24 h-[580px] sm:h-[640px] rounded-[32px] bg-[#0A0A0C] border border-surface/10 text-white flex flex-col items-center justify-between py-8 px-3 shadow-2xl select-none transition-all ${className}`}
    >
      {/* Top Logo / Avatar */}
      <div className="relative group cursor-pointer">
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-surface border-2 border-surface/20 shadow-md flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt="Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                // fallback to initials if image fails
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          ) : (
            <span className="text-fg font-black text-xs font-mono">{logoFallback}</span>
          )}
        </div>
        {/* Subtle Online Ring */}
        <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0A0A0C]" />
      </div>

      {/* Middle Vertical Icon Dock */}
      <nav className="flex flex-col items-center gap-3.5 my-auto w-full">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          return (
            <div key={item.id} className="relative group w-full flex justify-center">
              <button
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-12 h-12 sm:w-13 sm:h-13 rounded-2xl flex items-center justify-center transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-surface/20 text-white shadow-inner border border-surface/30 scale-105'
                    : 'bg-[#18191E] text-fg-subtle hover:text-white hover:bg-surface/10 border border-surface/5 hover:border-surface/15'
                }`}
                title={item.label}
              >
                <Icon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
              </button>

              {/* Hover Tooltip to the right */}
              <div className="absolute left-full ml-3.5 px-3 py-1.5 rounded-lg bg-[#18191E] border border-surface/10 text-white text-[11px] font-medium tracking-wide whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-30 shadow-xl flex items-center gap-1.5">
                <span>{item.label}</span>
                {item.badge && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] bg-surface/10 text-fg-subtle">
                    {item.badge}
                  </span>
                )}
                {/* Arrow Pointer */}
                <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#18191E]" />
              </div>
            </div>
          );
        })}
      </nav>

      {/* Bottom Brand Typography */}
      <div className="text-left w-full px-2">
        <div className="font-extrabold text-xs sm:text-sm tracking-tight text-white leading-tight font-sans">
          <span className="block">{brandLine1}</span>
          <span className="block text-fg-subtle">{brandLine2}</span>
        </div>
      </div>
    </aside>
  );
};

