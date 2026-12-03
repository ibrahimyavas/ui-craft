// Ported from MyUILibrary (ModernNewsletterLandscapeFooter) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Share2,
  Send,
  MessageCircle,
  Link as LinkIcon } from "@/lib/icons";

export interface ModernNewsletterLandscapeFooterProps {
  companyName?: string;
  onSubscribe?: (email: string) => void;
  className?: string;
}

export const ModernNewsletterLandscapeFooter: React.FC<ModernNewsletterLandscapeFooterProps> = ({
  companyName = 'Acme Inc.',
  onSubscribe,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    onSubscribe?.(email);
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3000);
  };

  return (
    <footer
      className={`relative w-full rounded-3xl overflow-hidden bg-surface text-fg border border-line/90 shadow-xl select-none p-8 sm:p-14 space-y-16 ${className}`}
    >
      {/* ========================================================================= */}
      {/* 1. TOP CTA & FLOATING TILTED LANDSCAPE CARD (Görseldeki Üst Bölüm) */}
      {/* ========================================================================= */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Headline & Newsletter Form (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-fg leading-tight">
            Stay ahead with {companyName}
          </h2>
          <p className="text-xs sm:text-sm text-fg-muted max-w-md leading-relaxed">
            Join thousands of professionals who trust {companyName} for innovative business solutions and engineering excellence.
          </p>

          {/* Email Input & Subscribe Button */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-2 max-w-md">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-line bg-surface-muted text-fg placeholder:text-fg-subtle focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-inverse hover:bg-inverse text-white text-xs font-bold transition-all shadow-md active:scale-95 shrink-0"
            >
              Subscribe Now
            </button>
          </form>

          {subscribed && (
            <span className="text-xs text-emerald-600 font-bold block animate-fade-in">
              ✓ Teşekkürler! Bültenimize başarıyla kaydoldunuz.
            </span>
          )}
        </div>

        {/* Right Floating Tilted Landscape Photo Card (Görseldeki Doğa/Dağ Kartı) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
          {/* Stacked Drop-Shadow Background Card */}
          <div className="absolute w-72 h-44 rounded-2xl bg-line rotate-3 translate-x-2 translate-y-2 opacity-60" />

          {/* Main Card with Mountain Landscape */}
          <div className="relative w-72 h-44 rounded-2xl overflow-hidden border border-line/80 shadow-2xl group cursor-pointer hover:rotate-0 transition-transform duration-500 -rotate-2">
            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop"
              alt="Nature Landscape"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. BOTTOM 4-COLUMN FOOTER LINKS */}
      {/* ========================================================================= */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 border-t border-line pt-12">
        {/* Brand & Description (4 Cols) */}
        <div className="md:col-span-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-inverse flex items-center justify-center text-white font-bold text-xs">
              ✦
            </div>
            <span className="font-bold text-sm text-fg">{companyName}</span>
          </div>
          <p className="text-xs text-fg-muted leading-relaxed max-w-xs">
            Empowering businesses with reliable, scalable, and innovative solutions.
          </p>

          {/* Social Icons Row */}
          <div className="flex items-center gap-3 pt-2 text-fg-subtle">
            <a href="#" className="hover:text-fg transition-colors" title="Instagram"><MessageCircle className="w-4 h-4" /></a>
            <a href="#" className="hover:text-fg transition-colors" title="Twitter"><Send className="w-4 h-4" /></a>
            <a href="#" className="hover:text-fg transition-colors" title="LinkedIn"><Share2 className="w-4 h-4" /></a>
            <a href="#" className="hover:text-fg transition-colors" title="Website"><LinkIcon className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Column 1: Solutions (3 Cols) */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs font-bold text-fg uppercase tracking-wider">Solutions</h4>
          <ul className="space-y-2 text-xs text-fg-muted">
            <li><a href="#" className="hover:text-fg transition-colors">Business Automation</a></li>
            <li><a href="#" className="hover:text-fg transition-colors">Cloud Services</a></li>
            <li><a href="#" className="hover:text-fg transition-colors">Analytics</a></li>
            <li><a href="#" className="hover:text-fg transition-colors">Integrations</a></li>
            <li><a href="#" className="hover:text-fg transition-colors">Support</a></li>
          </ul>
        </div>

        {/* Column 2: Resources (3 Cols) */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs font-bold text-fg uppercase tracking-wider">Resources</h4>
          <ul className="space-y-2 text-xs text-fg-muted">
            <li><a href="#" className="hover:text-fg transition-colors">Documentation</a></li>
            <li><a href="#" className="hover:text-fg transition-colors">Case Studies</a></li>
            <li><a href="#" className="hover:text-fg transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-fg transition-colors">Webinars</a></li>
            <li><a href="#" className="hover:text-fg transition-colors">Community</a></li>
          </ul>
        </div>

        {/* Column 3: Company (2 Cols) */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-xs font-bold text-fg uppercase tracking-wider">Company</h4>
          <ul className="space-y-2 text-xs text-fg-muted">
            <li><a href="#" className="hover:text-fg transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-fg transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-fg transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-fg transition-colors">Partners</a></li>
            <li><a href="#" className="hover:text-fg transition-colors">Press</a></li>
          </ul>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. BOTTOM LEGAL BAR */}
      {/* ========================================================================= */}
      <div className="max-w-6xl mx-auto border-t border-line pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-fg-subtle font-mono">
        <p>© 2026 {companyName}. All rights reserved.</p>
        <div className="flex items-center gap-4 text-[11px]">
          <a href="#" className="hover:underline">Terms of Service</a>
          <span>•</span>
          <a href="#" className="hover:underline">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:underline">Cookie Settings</a>
          <span>•</span>
          <a href="#" className="hover:underline">Accessibility</a>
        </div>
      </div>
    </footer>
  );
};
