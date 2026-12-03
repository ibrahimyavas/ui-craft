// Ported from MyUILibrary (HomepageHeader) onto kit tokens.
import * as React from "react";
import { Button } from "@/components/ui/button";
import { useKitConfig } from "@/lib/kit-config";
import { useTheme } from "@/lib/kit-config";
import { Sun, Moon,  ArrowRight } from "@/lib/icons";

export const HomepageHeader: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { getBorderRadiusClass: _getBorderRadiusClass } = useKitConfig();

  return (
    <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-xl border-b border-line/80 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white font-black text-xs shadow-md">
            UI
          </div>
          <span className="font-extrabold text-sm tracking-tight text-fg ">
            EVERY UI
          </span>
        </div>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-fg-body ">
          <a href="#features" className="hover:text-blue-600 transition-colors">Özellikler</a>
          <a href="#solutions" className="hover:text-blue-600 transition-colors">Çözümler</a>
          <a href="#pricing" className="hover:text-blue-600 transition-colors">Fiyatlandırma</a>
          <a href="#faq" className="hover:text-blue-600 transition-colors">SSS</a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-fg-muted hover:bg-canvas-subtle "
            title="Karanlık / Aydınlık Mod"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-fg-body" />}
          </button>
          <Button size="sm" variant="outline" onClick={() => alert('Giriş yapılıyor...')}>
            Giriş Yap
          </Button>
          <Button size="sm" variant="primary" onClick={() => alert('Ücretsiz kayıt başlatıldı!')}>
            Kayıt Ol <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Button>
        </div>
      </div>
    </header>
  );
};

