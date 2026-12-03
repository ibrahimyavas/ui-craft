// Ported from MyUILibrary (FooterSection) onto kit tokens.
import * as React from "react";
import { useKitConfig } from "@/lib/kit-config";
import { Globe, Mail, MessageSquare, Share2 } from "@/lib/icons";

export const FooterSection: React.FC = () => {
  const { getBorderRadiusClass: _getBorderRadiusClass } = useKitConfig();

  return (
    <footer className="border-t border-line/80 bg-surface pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 space-y-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white font-black text-xs shadow-md">
                UI
              </div>
              <span className="font-extrabold text-sm tracking-tight text-fg ">
                EVERY UI PLATFORM
              </span>
            </div>
            <p className="text-xs text-fg-muted max-w-sm leading-relaxed">
              Müstakil ve modüler UI bileşenleriyle modern SaaS, kurumsal ve e-ticaret uygulamaları geliştirmek için tasarlanmış bağımsız kod kütüphanesi.
            </p>
            <div className="flex items-center gap-3 text-fg-subtle">
              <button className="p-2 rounded-lg hover:text-blue-600 hover:bg-canvas-subtle "><Globe className="w-4 h-4" /></button>
              <button className="p-2 rounded-lg hover:text-blue-600 hover:bg-canvas-subtle "><MessageSquare className="w-4 h-4" /></button>
              <button className="p-2 rounded-lg hover:text-blue-600 hover:bg-canvas-subtle "><Share2 className="w-4 h-4" /></button>
              <button className="p-2 rounded-lg hover:text-blue-600 hover:bg-canvas-subtle "><Mail className="w-4 h-4" /></button>
            </div>
          </div>

          {/* Column 1 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-fg ">Modüller</h4>
            <ul className="space-y-2 text-xs text-fg-muted ">
              <li><a href="#" className="hover:text-blue-600">Dashboard Sistemi</a></li>
              <li><a href="#" className="hover:text-blue-600">Arama & Filtreler</a></li>
              <li><a href="#" className="hover:text-blue-600">Anasayfa Şablonları</a></li>
              <li><a href="#" className="hover:text-blue-600">Bento Paneller</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-fg ">Kaynaklar</h4>
            <ul className="space-y-2 text-xs text-fg-muted ">
              <li><a href="#" className="hover:text-blue-600">Dokümantasyon</a></li>
              <li><a href="#" className="hover:text-blue-600">Bileşen Rehberi</a></li>
              <li><a href="#" className="hover:text-blue-600">Figma UI Kit</a></li>
              <li><a href="#" className="hover:text-blue-600">Sürüm Notları</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-fg ">Şirket</h4>
            <ul className="space-y-2 text-xs text-fg-muted ">
              <li><a href="#" className="hover:text-blue-600">Hakkımızda</a></li>
              <li><a href="#" className="hover:text-blue-600">Kariyer</a></li>
              <li><a href="#" className="hover:text-blue-600">Gizlilik Politikası</a></li>
              <li><a href="#" className="hover:text-blue-600">İletişim</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-fg-subtle">
          <p>© {new Date().getFullYear()} Every UI Module Inc. Tüm hakları saklıdır.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Güvenlik</a>
            <a href="#" className="hover:underline">Kullanım Şartları</a>
            <a href="#" className="hover:underline">Çerez Tercihleri</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

