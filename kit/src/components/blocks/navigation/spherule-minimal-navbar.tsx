// Ported from MyUILibrary (SpheruleMinimalNavbar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Menu as MenuIcon, X } from "@/lib/icons";

export interface SpheruleMinimalNavbarProps {
  brandName?: string;
  links?: { label: string; href?: string }[];
  menuBtnText?: string;
  onMenuToggle?: (isOpen: boolean) => void;
  className?: string;
}

// Geometric Sphere Logo SVG
const SpheruleLogoIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)" />
  </svg>
);

export const SpheruleMinimalNavbar: React.FC<SpheruleMinimalNavbarProps> = ({
  brandName = 'Spherule',
  links = [
    { label: 'About', href: '#' },
    { label: 'Features', href: '#' },
    { label: 'Pricing', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  menuBtnText = 'Menu',
  onMenuToggle,
  className = '',
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    const next = !isMenuOpen;
    setIsMenuOpen(next);
    onMenuToggle?.(next);
  };

  return (
    <header
      className={`relative w-full rounded-2xl bg-[#090A0D] border border-surface/10 text-white px-6 sm:px-10 py-3.5 select-none shadow-xl transition-all ${className}`}
    >
      <div className="flex items-center justify-between">
        {/* Left: Geometric Sphere Logo & Brand Name */}
        <div className="flex items-center gap-2.5">
          <div className="text-white flex items-center justify-center">
            <SpheruleLogoIcon className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-sm sm:text-base text-white tracking-tight">
            {brandName}
          </span>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-fg-subtle">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href || '#'}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Solid White Pill "Menu" Button */}
        <div>
          <button
            type="button"
            onClick={toggleMenu}
            className="flex items-center gap-2 text-xs font-bold text-fg bg-surface hover:bg-line active:scale-95 px-4 py-2 rounded-full transition-all shadow-md cursor-pointer"
          >
            {isMenuOpen ? <X className="w-3.5 h-3.5" /> : <MenuIcon className="w-3.5 h-3.5" />}
            <span>{menuBtnText}</span>
          </button>
        </div>
      </div>

      {/* Interactive Mobile / Drawer Menu Dropdown */}
      {isMenuOpen && (
        <div className="mt-4 pt-4 border-t border-surface/10 flex flex-col gap-3 text-left md:hidden duration-200">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href || '#'}
              className="text-xs text-fg-subtle hover:text-white transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

