// Ported from MyUILibrary (SneakerProductDetailView) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronLeft, ChevronDown, ChevronUp, Heart, Check, ShoppingBag, Sparkles } from "@/lib/icons";

export interface ColorwayOption {
  id: string;
  name: string;
  bgColor: string;
  imageUrl: string;
}

export interface ThumbnailItem {
  id: string;
  imageUrl: string;
  alt: string;
}

export interface SneakerProductDetailViewProps {
  productName?: string;
  brandName?: string;
  price?: string;
  stockStatus?: string;
  deliveryTime?: string;
  colorways?: ColorwayOption[];
  thumbnails?: ThumbnailItem[];
  materialsText?: string;
  descriptionText?: string;
  onBack?: () => void;
  onAddToBag?: (product: { name: string; price: string; color: string; size: string }) => void;
  className?: string;
}

export const DEFAULT_COLORWAYS: ColorwayOption[] = [
  {
    id: 'red',
    name: 'Crimson Ember',
    bgColor: '#991B1B',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&auto=format&fit=crop&q=80',
  },
  {
    id: 'white',
    name: 'Phantom White',
    bgColor: '#334155',
    imageUrl: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=1000&auto=format&fit=crop&q=80',
  },
  {
    id: 'lime',
    name: 'Volt Lime',
    bgColor: '#84CC16',
    imageUrl: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1000&auto=format&fit=crop&q=80',
  },
  {
    id: 'gray',
    name: 'Ash Shadow',
    bgColor: '#1E293B',
    imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&auto=format&fit=crop&q=80',
  },
];

export const DEFAULT_THUMBNAILS: ThumbnailItem[] = [
  {
    id: 't1',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop&q=80',
    alt: 'Crimson Sneaker Side View',
  },
  {
    id: 't2',
    imageUrl: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&auto=format&fit=crop&q=80',
    alt: 'Model on Foot Action',
  },
  {
    id: 't3',
    imageUrl: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&auto=format&fit=crop&q=80',
    alt: 'Volt Lime Colorway',
  },
  {
    id: 't4',
    imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&auto=format&fit=crop&q=80',
    alt: 'Ash Gray Perspective',
  },
  {
    id: 't5',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    alt: 'Runner Portrait',
  },
  {
    id: 't6',
    imageUrl: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&auto=format&fit=crop&q=80',
    alt: 'Studio Detail',
  },
];

export const SneakerProductDetailView: React.FC<SneakerProductDetailViewProps> = ({
  productName = 'Runner Ash01',
  brandName = 'ARC ATHLETIC',
  price = '$184',
  stockStatus = 'Low stock',
  deliveryTime = 'ships in 3–4 days',
  colorways = DEFAULT_COLORWAYS,
  thumbnails = DEFAULT_THUMBNAILS,
  materialsText = 'Engineered Flyknit mesh upper with adaptive tensile cables. Laser-siped dual-density foam midsole with articulated flex grooves and targeted carbon rubber pods.',
  descriptionText = 'Engineered for seamless tempo transitions and high-mileage road sessions. Features our proprietary kinetic flex arch and zero-friction tongue construction for an uncompromised custom fit.',
  onBack,
  onAddToBag,
  className = '',
}) => {
  const [selectedColor, setSelectedColor] = useState<string>(colorways[0]?.id || 'red');
  const [activeImage, setActiveImage] = useState<string>(colorways[0]?.imageUrl || DEFAULT_THUMBNAILS[0].imageUrl);
  const [activeThumbId, setActiveThumbId] = useState<string>(thumbnails[0]?.id || 't1');
  const [sizeMode, setSizeMode] = useState<'standard' | 'custom'>('standard');
  const [selectedSize, setSelectedSize] = useState<string>('US 10.5');
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [addedAnimation, setAddedAnimation] = useState<boolean>(false);
  const [materialsOpen, setMaterialsOpen] = useState<boolean>(false);
  const [descOpen, setDescOpen] = useState<boolean>(false);

  const availableSizes = ['US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'];

  const handleColorChange = (color: ColorwayOption) => {
    setSelectedColor(color.id);
    setActiveImage(color.imageUrl);
  };

  const handleThumbSelect = (thumb: ThumbnailItem) => {
    setActiveThumbId(thumb.id);
    setActiveImage(thumb.imageUrl);
  };

  const handleAddAction = () => {
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
    onAddToBag?.({
      name: productName,
      price,
      color: selectedColor,
      size: sizeMode === 'standard' ? selectedSize : 'Custom Foot Scan',
    });
  };

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-white p-4 sm:p-6 lg:p-8 select-none transition-all ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ================= LEFT MAIN SHOWCASE (7 COLS) ================= */}
        <div className="lg:col-span-7 relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] min-h-[440px] rounded-3xl overflow-hidden bg-gradient-to-br from-[#800F17] via-[#A81722] to-[#5C0A10] p-6 sm:p-8 flex flex-col justify-between shadow-2xl border border-red-900/30">
          {/* Top Badges Bar */}
          <div className="flex items-center justify-between w-full z-20">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md border border-surface/10 text-xs font-medium text-white transition-all cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>

            {stockStatus && (
              <div className="px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-surface/10 text-xs font-medium text-white/90">
                {stockStatus}
              </div>
            )}
          </div>

          {/* Left Vertical Thumbnail Strip */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2.5">
            {thumbnails.map((thumb) => {
              const isActive = activeThumbId === thumb.id;
              return (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => handleThumbSelect(thumb)}
                  className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden cursor-pointer transition-all duration-200 border-2 ${
                    isActive
                      ? 'border-surface scale-110 shadow-lg'
                      : 'border-surface/20 opacity-80 hover:opacity-100 hover:border-surface/50'
                  }`}
                >
                  <img
                    src={thumb.imageUrl}
                    alt={thumb.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          {/* Central Sneaker Floating Hero */}
          <div className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none">
            <div className="relative w-4/5 max-w-[420px] aspect-square flex items-center justify-center">
              <img
                src={activeImage}
                alt={productName}
                className="w-full h-auto object-contain filter drop-shadow-[0_35px_35px_rgba(0,0,0,0.6)] hover:scale-105 transition-transform duration-500 pointer-events-auto cursor-grab"
              />
            </div>
          </div>

          {/* Bottom Ambient Floor Glow */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        </div>

        {/* ================= RIGHT CONFIGURATION SIDEBAR (5 COLS) ================= */}
        <div className="lg:col-span-5 flex flex-col gap-3.5 text-left">
          {/* 1. Header Card: Brand, Title, Price */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#12141A] border border-surface/5 flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              {/* Monogram Badge */}
              <div className="w-10 h-10 rounded-full bg-surface text-fg font-bold text-xs flex items-center justify-center tracking-tight shadow-md shrink-0">
                AR
              </div>
              <div className="flex flex-col text-left">
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-tight">
                  {productName}
                </h2>
                <span className="text-[11px] text-fg-subtle font-mono underline decoration-slate-600 underline-offset-2">
                  By {brandName}
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="text-lg sm:text-xl font-bold font-mono text-white">
              {price}
            </div>
          </div>

          {/* 2. Colorway Switcher Card */}
          <div className="p-4 rounded-2xl bg-[#12141A] border border-surface/5 flex items-center gap-3 overflow-x-auto no-scrollbar">
            {colorways.map((color) => {
              const isSelected = selectedColor === color.id;
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => handleColorChange(color)}
                  className={`relative w-14 h-14 rounded-xl overflow-hidden border-2 cursor-pointer transition-all shrink-0 ${
                    isSelected
                      ? 'border-surface scale-105 shadow-md'
                      : 'border-surface/10 hover:border-surface/30'
                  }`}
                  style={{ backgroundColor: color.bgColor }}
                  title={color.name}
                >
                  <img
                    src={color.imageUrl}
                    alt={color.name}
                    className="w-full h-full object-cover mix-blend-multiply opacity-90"
                  />
                  {isSelected && (
                    <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-surface text-fg flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* 3. Size Configuration Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#12141A] border border-surface/5 space-y-3">
            <span className="text-xs font-semibold text-fg-subtle uppercase tracking-wider block">
              Size
            </span>

            {/* Size Option 1: Standard Sizes Button */}
            <button
              type="button"
              onClick={() => setSizeMode('standard')}
              className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                sizeMode === 'standard'
                  ? 'bg-surface text-fg shadow-lg'
                  : 'bg-surface/5 text-fg-subtle border border-surface/10 hover:bg-surface/10'
              }`}
            >
              Standard sizes ({selectedSize})
            </button>

            {/* Standard Sizes Selection Pill Strip (Visible when standard mode is active) */}
            {sizeMode === 'standard' && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {availableSizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition-colors ${
                      selectedSize === s
                        ? 'bg-surface/20 text-white font-bold border border-surface/40'
                        : 'bg-surface/[0.03] text-fg-subtle hover:text-white border border-surface/5'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Divider 'or' */}
            <div className="flex items-center justify-center gap-2 py-0.5">
              <span className="text-[11px] text-fg-muted font-mono">or</span>
            </div>

            {/* Size Option 2: Custom Foot Scan Button */}
            <button
              type="button"
              onClick={() => setSizeMode('custom')}
              className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                sizeMode === 'custom'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                  : 'bg-surface/[0.04] text-fg-subtle border border-surface/10 hover:bg-surface/[0.08]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Custom-fit to my foot scan</span>
            </button>
          </div>

          {/* 4. Delivery & Add to Bag Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#12141A] border border-surface/5 space-y-4">
            <div className="text-xs text-fg-subtle">
              <span className="font-bold text-white">Delivery</span>{' '}
              <span className="text-fg-subtle">{deliveryTime}</span>
            </div>

            {/* Action Buttons Row */}
            <div className="flex items-center gap-2.5">
              {/* Heart Wishlist Button */}
              <button
                type="button"
                onClick={() => setIsFavorite(!isFavorite)}
                title="Wishlist"
                className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                  isFavorite
                    ? 'bg-red-500/20 text-red-400 border-red-500/40'
                    : 'bg-surface/[0.04] text-white border-surface/10 hover:bg-surface/[0.08]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              </button>

              {/* Add to Bag Button */}
              <button
                type="button"
                onClick={handleAddAction}
                className={`flex-1 py-3.5 px-6 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg ${
                  addedAnimation
                    ? 'bg-emerald-500 text-white'
                    : 'bg-surface text-fg hover:bg-line active:scale-98'
                }`}
              >
                {addedAnimation ? (
                  <>
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Added to bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to bag</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 5. Materials Accordion */}
          <div className="rounded-2xl bg-[#12141A] border border-surface/5 overflow-hidden">
            <button
              type="button"
              onClick={() => setMaterialsOpen(!materialsOpen)}
              className="w-full p-4 flex items-center justify-between text-xs font-semibold text-white hover:text-slate-200 transition-colors cursor-pointer"
            >
              <span>Materials</span>
              {materialsOpen ? (
                <ChevronUp className="w-4 h-4 text-fg-subtle" />
              ) : (
                <ChevronDown className="w-4 h-4 text-fg-subtle" />
              )}
            </button>
            {materialsOpen && (
              <div className="px-4 pb-4 text-xs text-fg-subtle font-normal leading-relaxed border-t border-surface/5 pt-3">
                {materialsText}
              </div>
            )}
          </div>

          {/* 6. Description Accordion */}
          <div className="rounded-2xl bg-[#12141A] border border-surface/5 overflow-hidden">
            <button
              type="button"
              onClick={() => setDescOpen(!descOpen)}
              className="w-full p-4 flex items-center justify-between text-xs font-semibold text-white hover:text-slate-200 transition-colors cursor-pointer"
            >
              <span>Description</span>
              {descOpen ? (
                <ChevronUp className="w-4 h-4 text-fg-subtle" />
              ) : (
                <ChevronDown className="w-4 h-4 text-fg-subtle" />
              )}
            </button>
            {descOpen && (
              <div className="px-4 pb-4 text-xs text-fg-subtle font-normal leading-relaxed border-t border-surface/5 pt-3">
                {descriptionText}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const ProductDetailView = SneakerProductDetailView;
export const SneakerProductShowcase = SneakerProductDetailView;

