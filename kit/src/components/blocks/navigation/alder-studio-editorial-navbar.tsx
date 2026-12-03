// Ported from MyUILibrary (AlderStudioEditorialNavbar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Menu, X } from "@/lib/icons";

export interface AlderStudioEditorialNavbarProps {
  brandName?: string;
  leftLinks?: { label: string; active?: boolean; href?: string }[];
  rightLinks?: { label: string; href?: string }[];
  className?: string;
  onMenuToggle?: () => void;
}

export const DEFAULT_ALDER_LEFT_LINKS = [
  { label: 'Work', active: true, href: '#work' },
  { label: 'Studio', active: false, href: '#studio' },
  { label: 'Journal', active: false, href: '#journal' },
];

export const DEFAULT_ALDER_RIGHT_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
];

export const AlderStudioEditorialNavbar: React.FC<AlderStudioEditorialNavbarProps> = ({
  brandName = 'A L D E R',
  leftLinks = DEFAULT_ALDER_LEFT_LINKS,
  rightLinks = DEFAULT_ALDER_RIGHT_LINKS,
  className = '',
  onMenuToggle,
}) => {
  const [activeTab, setActiveTab] = useState('Work');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#08090C] text-slate-200 border border-surface/10 px-6 sm:px-8 py-3.5 select-none shadow-2xl relative z-40 ${className}`}
    >
      <div className="flex items-center justify-between">
        {/* ================= LEFT EDITORIAL LINKS ================= */}
        <div className="hidden sm:flex items-center gap-6 text-xs tracking-wide">
          {leftLinks.map((link) => {
            const isActive = activeTab === link.label;
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => setActiveTab(link.label)}
                className={`transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white font-bold'
                    : 'text-fg-muted hover:text-fg-subtle font-medium'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* ================= CENTER EDITORIAL MONOGRAM BRAND ================= */}
        <div className="text-sm sm:text-base font-extrabold text-white tracking-[0.28em] uppercase font-sans cursor-pointer hover:opacity-90 transition-opacity">
          {brandName}
        </div>

        {/* ================= RIGHT SERVICE & CONTACT LINKS ================= */}
        <div className="flex items-center gap-6 text-xs tracking-wide">
          <div className="hidden sm:flex items-center gap-6">
            {rightLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-fg-subtle hover:text-white transition-colors cursor-pointer font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Hamburger Menu Icon */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              if (onMenuToggle) onMenuToggle();
            }}
            className="p-1 text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU DRAWER ================= */}
      {mobileMenuOpen && (
        <div className="sm:hidden mt-4 pt-4 border-t border-surface/10 space-y-3 text-left">
          <div className="grid grid-cols-2 gap-2 text-xs">
            {leftLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => {
                  setActiveTab(link.label);
                  setMobileMenuOpen(false);
                }}
                className={`p-2 rounded-xl text-left ${
                  activeTab === link.label ? 'bg-surface/10 text-white font-bold' : 'text-fg-subtle'
                }`}
              >
                {link.label}
              </button>
            ))}
            {rightLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-xl text-fg-subtle hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

// Convenient Export Aliases
export const AlderCreativeAgencyNavbar = AlderStudioEditorialNavbar;
export const MinimalistStudioNavbarHeader = AlderStudioEditorialNavbar;
export const EditorialBrandHeaderBar = AlderStudioEditorialNavbar;

