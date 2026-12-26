// Ported from MyUILibrary (CeramicsStudioCatalogGrid) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface CeramicProduct {
  id: string;
  name: string;
  maker: string;
  price: number;
  category: 'Dinnerware' | 'Drinkware' | 'Vases' | 'Planters' | 'Serveware';
  size: 'Small' | 'Medium' | 'Large';
  glazeColor: string; // Hex color or image background
  glazeName: string;
}

export interface CeramicsStudioCatalogGridProps {
  catalogTitle?: string;
  initialProducts?: CeramicProduct[];
  className?: string;
}

export const DEFAULT_CERAMIC_PRODUCTS: CeramicProduct[] = [
  {
    id: 'c-1',
    name: 'Ridge dinner plate',
    maker: 'Kilnhouse',
    price: 38,
    category: 'Dinnerware',
    size: 'Large',
    glazeColor: '#F5F0E6',
    glazeName: 'Cream',
  },
  {
    id: 'c-2',
    name: 'Ridge side plate',
    maker: 'Kilnhouse',
    price: 26,
    category: 'Dinnerware',
    size: 'Medium',
    glazeColor: '#EDE7DE',
    glazeName: 'Cream',
  },
  {
    id: 'c-3',
    name: 'Coil cereal bowl',
    maker: 'Muro Studio',
    price: 32,
    category: 'Dinnerware',
    size: 'Medium',
    glazeColor: '#C9B294',
    glazeName: 'Sand',
  },
  {
    id: 'c-4',
    name: 'Ember pasta bowl',
    maker: 'Terra & Ash',
    price: 44,
    category: 'Dinnerware',
    size: 'Large',
    glazeColor: '#A25841',
    glazeName: 'Terracotta',
  },
  {
    id: 'c-5',
    name: 'Halo charger plate',
    maker: 'Nine Fields',
    price: 52,
    category: 'Dinnerware',
    size: 'Large',
    glazeColor: '#2D2D2A',
    glazeName: 'Charcoal',
  },
  {
    id: 'c-6',
    name: 'Tuck mug',
    maker: 'Kilnhouse',
    price: 28,
    category: 'Drinkware',
    size: 'Small',
    glazeColor: '#5B684C',
    glazeName: 'Olive',
  },
  {
    id: 'c-7',
    name: 'Stack tumbler',
    maker: 'Muro Studio',
    price: 22,
    category: 'Drinkware',
    size: 'Small',
    glazeColor: '#3E5164',
    glazeName: 'Slate Blue',
  },
  {
    id: 'c-8',
    name: 'Pour carafe',
    maker: 'Terra & Ash',
    price: 68,
    category: 'Drinkware',
    size: 'Medium',
    glazeColor: '#F5F0E6',
    glazeName: 'Cream',
  },
  {
    id: 'c-9',
    name: 'Field cup',
    maker: 'Nine Fields',
    price: 19,
    category: 'Drinkware',
    size: 'Small',
    glazeColor: '#C9B294',
    glazeName: 'Sand',
  },
  {
    id: 'c-10',
    name: 'Bell teapot',
    maker: 'Kilnhouse',
    price: 94,
    category: 'Drinkware',
    size: 'Medium',
    glazeColor: '#2D2D2A',
    glazeName: 'Charcoal',
  },
  {
    id: 'c-11',
    name: 'Column vase',
    maker: 'Muro Studio',
    price: 76,
    category: 'Vases',
    size: 'Large',
    glazeColor: '#3E5164',
    glazeName: 'Slate Blue',
  },
  {
    id: 'c-12',
    name: 'Pebble bud vase',
    maker: 'Terra & Ash',
    price: 34,
    category: 'Vases',
    size: 'Small',
    glazeColor: '#F5F0E6',
    glazeName: 'Cream',
  },
];

const GLAZE_SWATCHES = [
  { name: 'Cream', color: '#F5F0E6' },
  { name: 'Sand', color: '#C9B294' },
  { name: 'Olive', color: '#5B684C' },
  { name: 'Slate Blue', color: '#3E5164' },
  { name: 'Terracotta', color: '#A25841' },
  { name: 'Charcoal', color: '#2D2D2A' },
];

export const CeramicsStudioCatalogGrid: React.FC<CeramicsStudioCatalogGridProps> = ({
  catalogTitle: _catalogTitle = 'Ceramics collection',
  initialProducts = DEFAULT_CERAMIC_PRODUCTS,
  className = '',
}) => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedMakers, setSelectedMakers] = useState<string[]>([]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedGlaze, setSelectedGlaze] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(100);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleMaker = (m: string) => {
    setSelectedMakers((prev) =>
      prev.includes(m) ? prev.filter((maker) => maker !== m) : [...prev, m]
    );
  };

  const filteredProducts = initialProducts.filter((product) => {
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
      return false;
    }
    if (selectedMakers.length > 0 && !selectedMakers.includes(product.maker)) {
      return false;
    }
    if (selectedSize && product.size !== selectedSize) {
      return false;
    }
    if (selectedGlaze && product.glazeName !== selectedGlaze) {
      return false;
    }
    if (product.price > maxPrice) {
      return false;
    }
    return true;
  });

  return (
    <div
      className={`w-full max-w-7xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        {/* ================= LEFT FILTER SIDEBAR (lg:col-span-3) ================= */}
        <div className="lg:col-span-3 space-y-7 text-xs">
          {/* Category */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white tracking-tight text-xs">Category</h4>
            <div className="space-y-2">
              {[
                { name: 'Dinnerware', count: 5 },
                { name: 'Drinkware', count: 5 },
                { name: 'Vases', count: 3 },
                { name: 'Planters', count: 3 },
                { name: 'Serveware', count: 2 },
              ].map((item) => (
                <label
                  key={item.name}
                  onClick={() => toggleCategory(item.name)}
                  className="flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(item.name)}
                      onChange={() => {}}
                      className="rounded border-surface/20 bg-transparent text-white focus:ring-0 cursor-pointer"
                    />
                    <span className="text-fg-subtle group-hover:text-white transition-colors">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-fg-body font-mono text-[11px]">{item.count}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-white tracking-tight text-xs">Price</h4>
              <span className="font-mono text-[11px] text-fg-subtle">$0 – ${maxPrice}</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1 bg-inverse rounded-lg appearance-none cursor-pointer accent-white"
            />
          </div>

          {/* Glaze */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white tracking-tight text-xs">Glaze</h4>
            <div className="flex items-center gap-2">
              {GLAZE_SWATCHES.map((swatch) => (
                <button
                  key={swatch.name}
                  type="button"
                  onClick={() =>
                    setSelectedGlaze(selectedGlaze === swatch.name ? null : swatch.name)
                  }
                  style={{ backgroundColor: swatch.color }}
                  className={`w-5 h-5 rounded-full transition-all cursor-pointer border ${
                    selectedGlaze === swatch.name
                      ? 'ring-2 ring-surface ring-offset-2 ring-offset-black scale-110'
                      : 'border-surface/10 hover:scale-105'
                  }`}
                  title={swatch.name}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white tracking-tight text-xs">Size</h4>
            <div className="flex items-center gap-2">
              {(['Small', 'Medium', 'Large'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(selectedSize === sz ? null : sz)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    selectedSize === sz
                      ? 'border-surface bg-surface text-fg font-bold shadow-xs'
                      : 'border-surface/10 bg-[#12141C] text-fg-subtle hover:text-white'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Maker */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white tracking-tight text-xs">Maker</h4>
            <div className="space-y-2">
              {[
                { name: 'Kilnhouse', count: 6 },
                { name: 'Muro Studio', count: 4 },
                { name: 'Terra & Ash', count: 4 },
                { name: 'Nine Fields', count: 4 },
              ].map((maker) => (
                <label
                  key={maker.name}
                  onClick={() => toggleMaker(maker.name)}
                  className="flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={selectedMakers.includes(maker.name)}
                      onChange={() => {}}
                      className="rounded border-surface/20 bg-transparent text-white focus:ring-0 cursor-pointer"
                    />
                    <span className="text-fg-subtle group-hover:text-white transition-colors">
                      {maker.name}
                    </span>
                  </div>
                  <span className="text-fg-body font-mono text-[11px]">{maker.count}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* ================= RIGHT PRODUCT GRID (lg:col-span-9) ================= */}
        <div className="lg:col-span-9 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="group space-y-2.5 text-left cursor-pointer"
              >
                {/* Product Color/Glaze Block (Mocking Ceramic Photo) */}
                <div
                  className="w-full aspect-square rounded-2xl border border-surface/5 overflow-hidden transition-transform duration-300 group-hover:scale-[1.02] relative flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: prod.glazeColor }}
                >
                  {/* Subtle Ceramic Texture Effect */}
                  <div className="absolute inset-0 bg-radial from-transparent to-black/20 mix-blend-multiply opacity-50" />
                </div>

                {/* Info Stack */}
                <div className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-1">
                    <h5 className="font-semibold text-white text-xs tracking-tight line-clamp-1 group-hover:text-slate-200">
                      {prod.name}
                    </h5>
                    <span className="font-mono font-bold text-white text-xs shrink-0">
                      ${prod.price}
                    </span>
                  </div>
                  <p className="text-[11px] text-fg-subtle">
                    {prod.maker}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-16 text-center text-fg-muted text-xs">
              No ceramic pieces match the selected filter criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const CeramicPotteryProductCatalog = CeramicsStudioCatalogGrid;
export const PotteryShopFilterGrid = CeramicsStudioCatalogGrid;
export const ArtisanGoodsCatalogGrid = CeramicsStudioCatalogGrid;

