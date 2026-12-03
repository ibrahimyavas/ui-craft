// Ported from MyUILibrary (LuxuryEditorialProductDetail) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ArrowUpLeft, Check } from "@/lib/icons";

export interface LuxuryColorOption {
  id: string;
  name: string;
  hex: string;
}

export interface LuxuryEditorialProductDetailProps {
  titleLine1?: string;
  titleLine2?: string;
  price?: string;
  installmentText?: string;
  selectedColorName?: string;
  colors?: LuxuryColorOption[];
  leftImage1?: string;
  leftImage2?: string;
  detailsParagraph?: string;
  detailsBullets?: string[];
  materialsText?: string;
  shippingText?: string;
  onBack?: () => void;
  onAddToCart?: (product: { name: string; price: string; color: string }) => void;
  className?: string;
}

export const DEFAULT_LUXURY_COLORS: LuxuryColorOption[] = [
  { id: 'dune', name: 'DUNE', hex: '#FDE68A' },
  { id: 'rose', name: 'ROSE', hex: '#F472B6' },
  { id: 'violet', name: 'ROYAL VIOLET', hex: '#7C3AED' },
  { id: 'noir', name: 'NOIR', hex: '#18181B' },
  { id: 'mint', name: 'SEAFOAM', hex: '#A7F3D0' },
  { id: 'emerald', name: 'EMERALD', hex: '#10B981' },
];

export const LuxuryEditorialProductDetail: React.FC<LuxuryEditorialProductDetailProps> = ({
  titleLine1 = 'Nylon Loaf',
  titleLine2 = 'Bag',
  price = '$54',
  installmentText = 'or 4 interest-free payments of $13.50',
  colors = DEFAULT_LUXURY_COLORS,
  leftImage1 = 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=80',
  leftImage2 = 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80',
  detailsParagraph = 'A soft, rounded silhouette inspired by a fresh-baked loaf. Roomy enough for your essentials, structured enough to keep its shape through the day.',
  detailsBullets = [
    'Interior zip pocket',
    'Interior key leash',
    'Charm loop & brushed-metal charm',
    '39" adjustable webbing strap',
    'Fits a 13" laptop sleeve',
  ],
  materialsText = 'Water-resistant Japanese recycled nylon with Italian full-grain leather trims. Custom brushed palladium hardware and YKK Excella zippers.',
  shippingText = 'Complimentary worldwide express shipping on all orders over $150. Signature gift packaging included. Free returns within 30 days.',
  onBack,
  onAddToCart,
  className = '',
}) => {
  const [activeColor, setActiveColor] = useState<LuxuryColorOption>(colors[0] || DEFAULT_LUXURY_COLORS[0]);
  const [activeTab, setActiveTab] = useState<'details' | 'materials' | 'shipping'>('details');
  const [isAdded, setIsAdded] = useState<boolean>(false);

  const handleAdd = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
    onAddToCart?.({
      name: `${titleLine1} ${titleLine2}`,
      price,
      color: activeColor.name,
    });
  };

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-white p-4 sm:p-6 lg:p-8 select-none shadow-2xl border border-surface/5 ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* ================= LEFT EDITORIAL DUAL PHOTO SPLIT (7 COLS) ================= */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 h-full min-h-[420px] sm:min-h-[520px]">
          {/* Left Photo 1: Macro Texture Detail */}
          <div className="relative w-full h-full min-h-[300px] rounded-2xl overflow-hidden bg-inverse border border-surface/5 group">
            <img
              src={leftImage1}
              alt="Luxury bag macro detail"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Left Photo 2: Editorial In-Hand Portrait */}
          <div className="relative w-full h-full min-h-[300px] rounded-2xl overflow-hidden bg-inverse border border-surface/5 group">
            <img
              src={leftImage2}
              alt="Luxury handbag editorial styling"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* ================= RIGHT EDITORIAL DETAILS & PURCHASE (5 COLS) ================= */}
        <div className="lg:col-span-5 flex flex-col justify-between text-left p-2 sm:p-4 space-y-6">
          <div className="space-y-6">
            {/* Top Back Link */}
            <div>
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-fg-subtle hover:text-white transition-colors cursor-pointer"
              >
                <ArrowUpLeft className="w-3.5 h-3.5" />
                <span>BACK</span>
              </button>
            </div>

            {/* Product Title in High-Fashion Serif */}
            <div className="space-y-1">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif tracking-tight text-white leading-tight font-medium">
                {titleLine1}
                <br />
                {titleLine2}
              </h1>
            </div>

            {/* Price & Installment Note */}
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="text-2xl sm:text-3xl font-bold font-serif text-white">
                {price}
              </span>
              <span className="text-[11px] text-fg-subtle font-sans">
                {installmentText}
              </span>
            </div>

            {/* Color Swatches */}
            <div className="space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-fg-subtle">
                COLOR: <span className="text-white font-bold">{activeColor.name}</span>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                {colors.map((c) => {
                  const isSelected = activeColor.id === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveColor(c)}
                      title={c.name}
                      className={`w-7 h-7 rounded-full transition-all cursor-pointer relative ${
                        isSelected
                          ? 'ring-2 ring-surface ring-offset-2 ring-offset-[#090A0E] scale-110'
                          : 'opacity-80 hover:opacity-100 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Large White Add to Cart Pill Button */}
            <div>
              <button
                type="button"
                onClick={handleAdd}
                className={`w-full py-4 px-6 rounded-full font-sans font-bold text-xs sm:text-sm uppercase tracking-widest transition-all cursor-pointer shadow-xl flex items-center justify-center gap-2 ${
                  isAdded
                    ? 'bg-emerald-400 text-fg'
                    : 'bg-surface text-fg hover:bg-line active:scale-98'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>ADDED TO CART</span>
                  </>
                ) : (
                  <span>ADD TO CART</span>
                )}
              </button>
            </div>
          </div>

          {/* Tabbed Editorial Information */}
          <div className="pt-4 border-t border-surface/10 space-y-4">
            {/* Tabs Row */}
            <div className="flex items-center gap-6 text-xs font-mono uppercase tracking-widest text-fg-subtle">
              <button
                type="button"
                onClick={() => setActiveTab('details')}
                className={`pb-1 border-b-2 transition-all cursor-pointer ${
                  activeTab === 'details'
                    ? 'border-surface text-white font-bold'
                    : 'border-transparent hover:text-white'
                }`}
              >
                DETAILS
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('materials')}
                className={`pb-1 border-b-2 transition-all cursor-pointer ${
                  activeTab === 'materials'
                    ? 'border-surface text-white font-bold'
                    : 'border-transparent hover:text-white'
                }`}
              >
                MATERIALS
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('shipping')}
                className={`pb-1 border-b-2 transition-all cursor-pointer ${
                  activeTab === 'shipping'
                    ? 'border-surface text-white font-bold'
                    : 'border-transparent hover:text-white'
                }`}
              >
                SHIPPING
              </button>
            </div>

            {/* Tab Panels */}
            <div className="text-xs text-fg-subtle font-sans leading-relaxed min-h-[140px]">
              {activeTab === 'details' && (
                <div className="space-y-3">
                  <p className="text-fg-subtle">{detailsParagraph}</p>
                  <ul className="space-y-1.5 text-fg-subtle">
                    {detailsBullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="text-fg-muted">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'materials' && (
                <div className="space-y-3">
                  <p className="text-fg-subtle leading-relaxed">{materialsText}</p>
                </div>
              )}

              {activeTab === 'shipping' && (
                <div className="space-y-3">
                  <p className="text-fg-subtle leading-relaxed">{shippingText}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const LuxuryProductDetail = LuxuryEditorialProductDetail;
export const HandbagProductShowcase = LuxuryEditorialProductDetail;
export const EditorialSplitProductDetail = LuxuryEditorialProductDetail;

