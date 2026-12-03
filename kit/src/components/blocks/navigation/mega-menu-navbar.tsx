// Ported from MyUILibrary (MegaMenuNavbar) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  LayoutDashboard,
  BarChart3,
  Settings,
  Puzzle,
  HardDrive,
  HelpCircle,
  Menu,
  X } from "@/lib/icons";
import { Button } from "@/components/ui/button";

export interface MegaMenuItem {
  title: string;
  description: string;
  href?: string;
  icon?: React.ReactNode;
  badge?: string;
}

export interface MegaMenuNavbarProps {
  brandName?: string;
  brandLogo?: React.ReactNode;
  featuresLabel?: string;
  megaItems?: MegaMenuItem[];
  navLinks?: { label: string; href: string }[];
  signInText?: string;
  ctaText?: string;
  defaultOpen?: boolean;
  onSignIn?: () => void;
  onStartForFree?: () => void;
  onItemSelect?: (item: MegaMenuItem) => void;
  className?: string;
}

export const DEFAULT_NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Resources', href: '#resources' },
  { label: 'Contact', href: '#contact' },
];

export const DEFAULT_MEGA_ITEMS: MegaMenuItem[] = [
  {
    title: 'Dashboard',
    description: 'Overview of your activity',
    href: '#dashboard',
    icon: <LayoutDashboard className="w-4 h-4 text-blue-500" />,
  },
  {
    title: 'Analytics',
    description: 'Track your performance',
    href: '#analytics',
    icon: <BarChart3 className="w-4 h-4 text-emerald-500" />,
  },
  {
    title: 'Settings',
    description: 'Configure your preferences',
    href: '#settings',
    icon: <Settings className="w-4 h-4 text-fg-muted" />,
  },
  {
    title: 'Integrations',
    description: 'Connect with other tools',
    href: '#integrations',
    icon: <Puzzle className="w-4 h-4 text-purple-500" />,
    badge: 'Yeni',
  },
  {
    title: 'Storage',
    description: 'Manage your files',
    href: '#storage',
    icon: <HardDrive className="w-4 h-4 text-amber-500" />,
  },
  {
    title: 'Support',
    description: 'Get help when needed',
    href: '#support',
    icon: <HelpCircle className="w-4 h-4 text-rose-500" />,
  },
];

export const MegaMenuNavbar: React.FC<MegaMenuNavbarProps> = ({
  brandName = 'Shadcnblocks.com',
  brandLogo: _brandLogo,
  featuresLabel: _featuresLabel = 'Features',
  megaItems = DEFAULT_MEGA_ITEMS,
  navLinks: _navLinks = DEFAULT_NAV_LINKS,
  signInText = 'Sign in',
  ctaText = 'Start for free',
  defaultOpen = true,
  onSignIn,
  onStartForFree,
  onItemSelect: _onItemSelect,
  className = '',
}) => {
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(defaultOpen);
  const [activeItem, setActiveItem] = useState(megaItems[0]?.title || 'Dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsFeaturesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`w-full max-w-6xl mx-auto rounded-3xl border border-line/90 bg-surface/95 backdrop-blur-md shadow-sm relative select-none ${className}`}
    >
      <div className="px-6 py-3.5 flex items-center justify-between">
        {/* ========================================================================= */}
        {/* 1. BRAND LOGO & TITLE (Görseldeki Sol Logo Alanı) */}
        {/* ========================================================================= */}
        <div className="flex items-center gap-2.5 cursor-pointer">
          {/* Geometric Faceted Hexagon Icon */}
          <div className="w-7 h-7 rounded-lg bg-fg flex items-center justify-center text-canvas shadow-xs">
            <svg
              className="w-4 h-4 fill-current"
              viewBox="0 0 24 24"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="font-bold text-sm tracking-tight text-fg ">
            {brandName}
          </span>
        </div>

        {/* ========================================================================= */}
        {/* 2. CENTER NAV LINKS & MEGA MENU TRIGGER (Görseldeki Orta Menü) */}
        {/* ========================================================================= */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-fg-body ">
          {/* Features Dropdown Menu Trigger */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsFeaturesOpen(!isFeaturesOpen)}
              className={`flex items-center gap-1.5 py-1.5 px-2 rounded-lg transition-colors cursor-pointer ${
                isFeaturesOpen
                  ? 'text-fg font-bold'
                  : 'hover:text-fg '
              }`}
            >
              <span>Features</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isFeaturesOpen ? 'rotate-180 text-fg ' : 'text-fg-subtle'
                }`}
              />
            </button>

            {/* ========================================================================= */}
            {/* 3. FLOATING MEGA DROPDOWN PANEL (Görseldeki 2 Sütunlu 6'lı Menü Kartı) */}
            {/* ========================================================================= */}
            {isFeaturesOpen && (
              <div className="absolute top-full left-0 mt-3 w-[460px] p-3 rounded-2xl bg-surface border border-line/90 shadow-2xl z-50 animate-scale-in">
                <div className="grid grid-cols-2 gap-1.5">
                  {DEFAULT_MEGA_ITEMS.map((item) => {
                    const isSelected = activeItem === item.title;

                    return (
                      <div
                        key={item.title}
                        onClick={() => {
                          setActiveItem(item.title);
                          console.log('Seçilen Menü:', item.title);
                        }}
                        onMouseEnter={() => setActiveItem(item.title)}
                        className={`p-3 rounded-xl cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-canvas-subtle/90 text-fg shadow-2xs'
                            : 'hover:bg-surface-muted text-fg '
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold leading-tight">
                            {item.title}
                          </h4>
                          {item.badge && (
                            <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
                              {item.badge}
                            </span>
                          )}
                        </div>

                        <p className="text-[11px] text-fg-muted mt-0.5 leading-snug">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <a href="#products" className="hover:text-fg transition-colors">
            Products
          </a>
          <a href="#resources" className="hover:text-fg transition-colors">
            Resources
          </a>
          <a href="#contact" className="hover:text-fg transition-colors">
            Contact
          </a>
        </nav>

        {/* ========================================================================= */}
        {/* 4. RIGHT ACTIONS: Sign in & Start for free (Görseldeki Sağ Butonlar) */}
        {/* ========================================================================= */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            type="button"
            onClick={onSignIn || (() => alert('Giriş Yap modali açılıyor...'))}
            className="px-3.5 py-2 text-xs font-bold text-fg hover:text-fg transition-colors cursor-pointer"
          >
            Sign in
          </button>

          <button
            type="button"
            onClick={onStartForFree || (() => alert('Kayıt formu başlatıldı'))}
            className="px-4 py-2 rounded-xl bg-fg hover:bg-fg/85 text-canvas text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            Start for free
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 rounded-lg text-fg-body hover:bg-canvas-subtle "
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-line p-4 space-y-3 bg-surface rounded-b-3xl animate-fade-in">
          <div className="space-y-1">
            <span className="text-xs font-bold text-fg-subtle uppercase tracking-wider block px-2">
              Features
            </span>
            <div className="grid grid-cols-1 gap-1 pt-1">
              {DEFAULT_MEGA_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="p-2.5 rounded-xl hover:bg-canvas-subtle cursor-pointer"
                >
                  <span className="text-xs font-bold text-fg block">
                    {item.title}
                  </span>
                  <span className="text-[11px] text-fg-muted">{item.description}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-line flex flex-col gap-2">
            <Button variant="outline" size="sm" className="w-full" onClick={onSignIn}>
              {signInText}
            </Button>
            <Button variant="primary" size="sm" className="w-full" onClick={onStartForFree}>
              {ctaText}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

