// Ported from MyUILibrary (SocialProofLogos) onto kit tokens.
import * as React from "react";
import { HOMEPAGE_LOGOS } from "@/components/blocks/_shared/homepage.data";

export const SocialProofLogos: React.FC = () => {
  return (
    <section className="py-8 border-y border-line/60 bg-surface-muted/50 ">
      <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
        <p className="text-xs font-bold uppercase tracking-wider text-fg-subtle ">
          500+ Küresel Teknoloji ve Girişim Şirketi Tarafından Güvenle Kullanılıyor
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
          {HOMEPAGE_LOGOS.map((item, idx) => (
            <div
              key={idx}
              className="text-sm sm:text-base font-black tracking-wider text-fg-body hover:text-blue-600 dark:hover:text-blue-400 transition-colors select-none"
            >
              {item.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

