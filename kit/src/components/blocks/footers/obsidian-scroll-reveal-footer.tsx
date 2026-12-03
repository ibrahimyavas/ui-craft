// Ported from MyUILibrary (ObsidianScrollRevealFooter) onto kit tokens.
import * as React from "react";
import {
  Hash,
  ArrowDown,
  Globe,
  Share2,
  MessageCircle,
  Video } from "@/lib/icons";

export interface ObsidianScrollRevealFooterProps {
  companyName?: string;
  year?: number;
  className?: string;
}

export const ObsidianScrollRevealFooter: React.FC<ObsidianScrollRevealFooterProps> = ({
  companyName = 'Acme',
  year = 2026,
  className = '',
}) => {
  return (
    <div
      className={`relative w-full rounded-3xl overflow-hidden bg-black text-white select-none border border-slate-800/80 shadow-2xl flex flex-col justify-between ${className}`}
    >
      {/* 1. TOP SCROLL DOWN PROMPT SECTION */}
      <div className="py-20 flex flex-col items-center justify-center text-center space-y-3">
        <span className="font-mono text-sm sm:text-base font-bold tracking-widest text-fg-subtle animate-pulse">
          Scroll Down!
        </span>
        <ArrowDown className="w-4 h-4 text-fg-muted animate-bounce" />
      </div>

      {/* 2. GLOWING DOCK FOOTER CONTAINER (Görseldeki Kavisli ve Üst Işıltılı Koyu Alt Panel) */}
      <div className="relative border-t border-slate-800/90 bg-[#080B11] p-8 sm:p-12 rounded-t-3xl shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
        {/* Subtle Top Border Glow Line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-slate-400/40 to-transparent" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand & Copyright */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-inverse border border-slate-700/80 flex items-center justify-center text-white">
                <Hash className="w-4 h-4" />
              </div>
            </div>
            <p className="text-xs text-fg-subtle font-mono">
              © {year} {companyName}. All rights reserved.
            </p>
          </div>

          {/* Column 1: Product */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white tracking-wider">Product</h4>
            <ul className="space-y-2 text-xs text-fg-subtle">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#integration" className="hover:text-white transition-colors">Integration</a></li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white tracking-wider">Company</h4>
            <ul className="space-y-2 text-xs text-fg-subtle">
              <li><a href="#faqs" className="hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-white transition-colors">Terms of Services</a></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white tracking-wider">Resources</h4>
            <ul className="space-y-2 text-xs text-fg-subtle">
              <li><a href="#blog" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#changelog" className="hover:text-white transition-colors">Changelog</a></li>
              <li><a href="#brand" className="hover:text-white transition-colors">Brand</a></li>
              <li><a href="#help" className="hover:text-white transition-colors">Help</a></li>
            </ul>
          </div>

          {/* Column 4: Social Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white tracking-wider">Social Links</h4>
            <ul className="space-y-2 text-xs text-fg-subtle">
              <li>
                <a href="#facebook" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a href="#instagram" className="flex items-center gap-2 hover:text-white transition-colors">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a href="#youtube" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Video className="w-3.5 h-3.5" />
                  <span>Youtube</span>
                </a>
              </li>
              <li>
                <a href="#linkedin" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Share2 className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
