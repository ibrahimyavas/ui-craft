// Ported from MyUILibrary (StayConnectedFooter) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ArrowRight, Sun, Moon, Globe, Send, Share2, MessageCircle } from "@/lib/icons";
import { useTheme } from "@/lib/kit-config";

export interface StayConnectedFooterProps {
  companyName?: string;
  onNewsletterSubmit?: (email: string) => void;
  className?: string;
}

export const StayConnectedFooter: React.FC<StayConnectedFooterProps> = ({
  companyName = 'Your Company',
  onNewsletterSubmit,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    onNewsletterSubmit?.(email);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
    }, 3000);
  };

  return (
    <footer
      className={`relative w-full rounded-3xl overflow-hidden border border-line/90 bg-surface text-fg p-8 sm:p-14 select-none shadow-sm ${className}`}
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(148, 163, 184, 0.2) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Column 1: Stay Connected (Newsletter) */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-lg font-bold text-fg ">
              Stay Connected
            </h3>
            <p className="text-xs text-fg-muted leading-relaxed max-w-sm">
              Join our newsletter for the latest updates, design insights and exclusive product releases.
            </p>

            <form onSubmit={handleSubmit} className="relative max-w-sm flex items-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full text-xs px-3.5 py-2.5 pr-10 rounded-xl border border-line bg-surface-muted/80 text-fg placeholder:text-fg-subtle focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
              />
              <button
                type="submit"
                className="absolute right-1.5 p-1.5 rounded-lg bg-fg text-canvas hover:opacity-90 transition-opacity"
                title="Bültene Katıl"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            {submitted && (
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold block animate-fade-in">
                ✓ Teşekkürler! Bültenimize başarıyla katıldınız.
              </span>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-fg ">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-fg-muted ">
              <li><a href="#home" className="hover:text-fg transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-fg transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-fg transition-colors">Services</a></li>
              <li><a href="#products" className="hover:text-fg transition-colors">Products</a></li>
              <li><a href="#contact" className="hover:text-fg transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-fg ">
              Contact Us
            </h4>
            <div className="space-y-1.5 text-xs text-fg-muted ">
              <p>123 Innovation Street</p>
              <p>Tech City, TC 12345</p>
              <p className="pt-1">Phone: (123) 456-7890</p>
              <p>Email: hello@example.com</p>
            </div>
          </div>

          {/* Column 4: Follow Us & Theme Toggle Switch */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-fg ">
              Follow Us
            </h4>

            {/* Social Icons Row */}
            <div className="flex items-center gap-2 text-fg-muted ">
              <a href="#" className="p-1.5 rounded-lg hover:bg-canvas-subtle hover:text-fg transition-colors" title="Website"><Globe className="w-3.5 h-3.5" /></a>
              <a href="#" className="p-1.5 rounded-lg hover:bg-canvas-subtle hover:text-fg transition-colors" title="Send"><Send className="w-3.5 h-3.5" /></a>
              <a href="#" className="p-1.5 rounded-lg hover:bg-canvas-subtle hover:text-fg transition-colors" title="Share"><Share2 className="w-3.5 h-3.5" /></a>
              <a href="#" className="p-1.5 rounded-lg hover:bg-canvas-subtle hover:text-fg transition-colors" title="Community"><MessageCircle className="w-3.5 h-3.5" /></a>
            </div>

            {/* Theme Pill Switcher */}
            <div className="pt-1">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-line bg-canvas-subtle/70 text-xs font-semibold text-fg hover:border-line-strong transition-colors shadow-2xs"
              >
                {theme === 'dark' ? <Moon className="w-3.5 h-3.5 text-blue-400" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
                <span className="text-[11px]">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Row */}
        <div className="pt-8 border-t border-line/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-fg-subtle font-mono">
          <p>© 2026 {companyName}. All rights reserved.</p>

          <div className="flex items-center gap-4 text-[11px]">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:underline">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:underline">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
