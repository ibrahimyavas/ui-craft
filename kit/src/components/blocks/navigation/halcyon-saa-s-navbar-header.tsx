// Ported from MyUILibrary (HalcyonSaaSNavbarHeader) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Layers, ChevronDown,   Menu, X } from "@/lib/icons";

export interface NavItem {
  label: string;
  href?: string;
  hasDropdown?: boolean;
  dropdownItems?: { title: string; desc?: string; href?: string }[];
}

export interface HalcyonSaaSNavbarHeaderProps {
  brandName?: string;
  signInLabel?: string;
  ctaLabel?: string;
  navItems?: NavItem[];
  className?: string;
  onSignInClick?: () => void;
  onCtaClick?: () => void;
}

export const DEFAULT_HALCYON_NAV_ITEMS: NavItem[] = [
  {
    label: 'Product',
    hasDropdown: true,
    dropdownItems: [
      { title: 'Drive & Storage', desc: 'Secure cloud assets for design & dev studios' },
      { title: 'Workspaces', desc: 'Collaborative channels & real-time canvas' },
      { title: 'Observability', desc: 'Live telemetry, error tracking & incident response' },
    ],
  },
  {
    label: 'Company',
    hasDropdown: true,
    dropdownItems: [
      { title: 'About Us', desc: 'Our mission and team culture' },
      { title: 'Careers', desc: 'We are hiring across engineering & design' },
      { title: 'Press Kit', desc: 'Brand assets and guidelines' },
    ],
  },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Changelog', href: '#changelog' },
];

export const HalcyonSaaSNavbarHeader: React.FC<HalcyonSaaSNavbarHeaderProps> = ({
  brandName = 'Halcyon',
  signInLabel = 'Sign in',
  ctaLabel = 'Get started',
  navItems = DEFAULT_HALCYON_NAV_ITEMS,
  className = '',
  onSignInClick,
  onCtaClick,
}) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/10 px-5 py-3 select-none shadow-2xl relative z-40 ${className}`}
    >
      <div className="flex items-center justify-between">
        {/* ================= LEFT BRAND & MENU ================= */}
        <div className="flex items-center gap-6">
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="w-8 h-8 rounded-xl bg-surface text-fg flex items-center justify-center shadow-md transition-transform group-hover:scale-105">
              <Layers className="w-4 h-4" />
            </div>
            <span className="text-base font-bold text-white tracking-tight">
              {brandName}
            </span>
          </div>

          {/* Subtle Vertical Divider */}
          <div className="hidden md:block w-px h-5 bg-surface/10" />

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6 text-xs font-medium">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.label)}
                onMouseLeave={() => item.hasDropdown && setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className="flex items-center gap-1 text-fg-subtle hover:text-white transition-colors cursor-pointer py-1.5"
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <ChevronDown
                      className={`w-3 h-3 text-fg-muted transition-transform duration-200 ${
                        openDropdown === item.label ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Dropdown Menu Flyout */}
                {item.hasDropdown && openDropdown === item.label && item.dropdownItems && (
                  <div className="absolute top-full left-0 mt-2 w-64 rounded-2xl bg-[#0E1016] border border-surface/10 p-2 shadow-2xl z-50 text-left space-y-1 duration-150">
                    {item.dropdownItems.map((subItem) => (
                      <a
                        key={subItem.title}
                        href={subItem.href || '#'}
                        className="block p-2.5 rounded-xl hover:bg-surface/5 transition-colors group"
                      >
                        <div className="text-xs font-semibold text-white group-hover:text-slate-200">
                          {subItem.title}
                        </div>
                        {subItem.desc && (
                          <div className="text-[11px] text-fg-subtle mt-0.5 font-sans leading-snug">
                            {subItem.desc}
                          </div>
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ================= RIGHT ACTIONS ================= */}
        <div className="hidden md:flex items-center gap-5">
          <button
            type="button"
            onClick={onSignInClick}
            className="text-xs font-medium text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            {signInLabel}
          </button>

          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-surface hover:bg-line text-fg text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <span>{ctaLabel}</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg border border-surface/10 bg-[#12141C] text-fg-subtle hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU DRAWER ================= */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-surface/10 space-y-4 text-left">
          <div className="space-y-2">
            {navItems.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="text-xs font-semibold text-white py-1">
                  {item.label}
                </div>
                {item.dropdownItems && (
                  <div className="pl-3 space-y-1 border-l border-surface/10">
                    {item.dropdownItems.map((sub) => (
                      <div key={sub.title} className="text-[11px] text-fg-subtle py-0.5">
                        {sub.title}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-surface/10 flex items-center justify-between">
            <button
              type="button"
              onClick={onSignInClick}
              className="text-xs font-medium text-fg-subtle hover:text-white"
            >
              {signInLabel}
            </button>
            <button
              type="button"
              onClick={onCtaClick}
              className="px-4 py-2 rounded-xl bg-surface text-fg text-xs font-bold"
            >
              {ctaLabel}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

// Convenient Export Aliases
export const HalcyonHeaderNavbar = HalcyonSaaSNavbarHeader;
export const ModernSaaSProductNavbar = HalcyonSaaSNavbarHeader;
export const SleekStudioNavbarHeader = HalcyonSaaSNavbarHeader;

