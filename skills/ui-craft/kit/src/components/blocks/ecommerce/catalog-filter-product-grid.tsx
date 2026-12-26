// Ported from MyUILibrary (CatalogFilterProductGrid) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronDown, ChevronUp, Check } from "@/lib/icons";

export interface ProductItem {
  id: string;
  title: string;
  price: string;
  badge?: string; // e.g. "Bestseller"
  imageBadge?: string; // e.g. "New"
  imageUrl: string;
  swatches?: string[]; // hex codes for swatches
  tags?: string[]; // e.g. ["Fits-anywhere", "EverGood"]
  brand?: string;
  color?: string;
}

export interface FilterBrandOption {
  id: string;
  label: string;
}

export interface CatalogFilterProductGridProps {
  pageTitle?: string;
  newCount?: number;
  brands?: FilterBrandOption[];
  products?: ProductItem[];
  onProductClick?: (product: ProductItem) => void;
  className?: string;
}

export const DEFAULT_BRANDS: FilterBrandOption[] = [
  { id: 'hearth', label: 'Hearth' },
  { id: 'kitchenware', label: 'Hearth Kitchenware' },
  { id: 'pro', label: 'Hearth PRO' },
  { id: 'so-cozy', label: 'So Cozy by Hearth' },
];

export const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: 'p1',
    title: 'Slim Air Fryer 4qt',
    price: '$59.99',
    badge: 'Bestseller',
    imageUrl: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800&auto=format&fit=crop&q=80',
    swatches: ['#27272A', '#F4F4F5', '#2E4F3E', '#8B4513'],
    tags: ['Fits-anywhere', 'EverGood'],
    brand: 'hearth',
  },
  {
    id: 'p2',
    title: '2-Slice Slim Toaster',
    price: '$24.99',
    badge: 'Bestseller',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80',
    swatches: ['#27272A', '#F4F4F5', '#2E4F3E', '#8B4513'],
    tags: ['Fits-anywhere'],
    brand: 'kitchenware',
  },
  {
    id: 'p3',
    title: 'PRO Air Fryer 4qt',
    price: '$69.99',
    badge: 'Bestseller',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=80',
    swatches: ['#27272A', '#F4F4F5'],
    tags: ['EverGood', 'Premium', 'Fits-anywhere'],
    brand: 'pro',
  },
  {
    id: 'p4',
    title: 'XL Griddle with Tray',
    price: '$64.99',
    badge: 'Bestseller',
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=800&auto=format&fit=crop&q=80',
    swatches: ['#27272A', '#F4F4F5'],
    tags: ['Fits-anywhere', 'EverGood'],
    brand: 'hearth',
  },
  {
    id: 'p5',
    title: 'SmartCrisp 8qt Air Fryer',
    price: '$129.99',
    badge: 'Bestseller',
    imageUrl: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&auto=format&fit=crop&q=80',
    swatches: ['#27272A', '#52525B'],
    tags: ['Premium', 'SmartHeat'],
    brand: 'pro',
  },
  {
    id: 'p6',
    title: '4-Slice Toaster',
    price: '$59.99',
    imageBadge: 'New',
    imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&auto=format&fit=crop&q=80',
    swatches: ['#27272A', '#2E4F3E'],
    tags: ['Fits-anywhere'],
    brand: 'so-cozy',
  },
];

export const CatalogFilterProductGrid: React.FC<CatalogFilterProductGridProps> = ({
  pageTitle = 'Shop all',
  newCount = 1,
  brands = DEFAULT_BRANDS,
  products = DEFAULT_PRODUCTS,
  onProductClick,
  className = '',
}) => {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [brandOpen, setBrandOpen] = useState(true);
  const [featureOpen, setFeatureOpen] = useState(false);
  const [colorOpen, setColorOpen] = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);
  const [activeSwatches, setActiveSwatches] = useState<Record<string, number>>({});

  const toggleBrand = (brandId: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brandId) ? prev.filter((id) => id !== brandId) : [...prev, brandId]
    );
  };

  const clearFilters = () => {
    setSelectedBrands([]);
  };

  const filteredProducts =
    selectedBrands.length === 0
      ? products
      : products.filter((p) => p.brand && selectedBrands.includes(p.brand));

  return (
    <div
      className={`w-full max-w-7xl mx-auto rounded-3xl bg-[#0B0C10] text-white p-6 sm:p-8 lg:p-10 select-none ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ================= LEFT FILTER SIDEBAR (3 COLS) ================= */}
        <div className="lg:col-span-3 flex flex-col gap-6 text-left">
          {/* Header & New Pill */}
          <div className="space-y-4">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              {pageTitle}
            </h1>

            <div className="flex items-center justify-between py-1 text-xs text-fg-subtle">
              <span className="font-medium">New</span>
              <span className="px-2 py-0.5 rounded-md border border-surface/20 text-[11px] font-mono text-fg-subtle">
                {newCount}
              </span>
            </div>
          </div>

          <div className="h-px bg-surface/10 w-full" />

          {/* Section 1: Brand Accordion */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setBrandOpen(!brandOpen)}
              className="w-full flex items-center justify-between text-xs font-bold text-white hover:text-fg-subtle transition-colors cursor-pointer"
            >
              <span>Brand</span>
              {brandOpen ? (
                <ChevronUp className="w-3.5 h-3.5 text-fg-subtle" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-fg-subtle" />
              )}
            </button>

            {brandOpen && (
              <div className="space-y-2.5 pt-1">
                {brands.map((b) => {
                  const isChecked = selectedBrands.includes(b.id);
                  return (
                    <label
                      key={b.id}
                      className="flex items-center gap-2.5 text-xs text-fg-subtle hover:text-white cursor-pointer select-none transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleBrand(b.id)}
                        className="sr-only"
                      />
                      <div
                        className={`w-4 h-4 rounded-[3px] border flex items-center justify-center transition-all ${
                          isChecked
                            ? 'bg-surface border-surface text-fg'
                            : 'border-surface/40 bg-surface/5 hover:border-surface/70'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className="text-[13px]">{b.label}</span>
                    </label>
                  );
                })}

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-[11px] text-fg-subtle hover:text-white transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="h-px bg-surface/10 w-full" />

          {/* Section 2: Feature Accordion */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setFeatureOpen(!featureOpen)}
              className="w-full flex items-center justify-between text-xs font-bold text-white hover:text-fg-subtle transition-colors cursor-pointer"
            >
              <span>Feature</span>
              {featureOpen ? (
                <ChevronUp className="w-3.5 h-3.5 text-fg-subtle" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-fg-subtle" />
              )}
            </button>
            {featureOpen && (
              <div className="pt-2 text-xs text-fg-subtle space-y-1.5">
                <div className="hover:text-white cursor-pointer">Dishwasher Safe</div>
                <div className="hover:text-white cursor-pointer">Rapid Heat</div>
                <div className="hover:text-white cursor-pointer">Compact Design</div>
              </div>
            )}
          </div>

          <div className="h-px bg-surface/10 w-full" />

          {/* Section 3: Color Accordion */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setColorOpen(!colorOpen)}
              className="w-full flex items-center justify-between text-xs font-bold text-white hover:text-fg-subtle transition-colors cursor-pointer"
            >
              <span>Color</span>
              {colorOpen ? (
                <ChevronUp className="w-3.5 h-3.5 text-fg-subtle" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-fg-subtle" />
              )}
            </button>
            {colorOpen && (
              <div className="pt-2 flex gap-2">
                <div className="w-4 h-4 rounded-full bg-inverse border border-surface/20 cursor-pointer" />
                <div className="w-4 h-4 rounded-full bg-surface border border-surface/20 cursor-pointer" />
                <div className="w-4 h-4 rounded-full bg-emerald-700 cursor-pointer" />
                <div className="w-4 h-4 rounded-full bg-amber-800 cursor-pointer" />
              </div>
            )}
          </div>

          <div className="h-px bg-surface/10 w-full" />

          {/* Section 4: Type Accordion */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setTypeOpen(!typeOpen)}
              className="w-full flex items-center justify-between text-xs font-bold text-white hover:text-fg-subtle transition-colors cursor-pointer"
            >
              <span>Type</span>
              {typeOpen ? (
                <ChevronUp className="w-3.5 h-3.5 text-fg-subtle" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-fg-subtle" />
              )}
            </button>
            {typeOpen && (
              <div className="pt-2 text-xs text-fg-subtle space-y-1.5">
                <div className="hover:text-white cursor-pointer">Air Fryers</div>
                <div className="hover:text-white cursor-pointer">Toasters</div>
                <div className="hover:text-white cursor-pointer">Griddles</div>
              </div>
            )}
          </div>
        </div>

        {/* ================= RIGHT PRODUCT GRID (9 COLS) ================= */}
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const currentSwatchIndex = activeSwatches[product.id] ?? 0;
            return (
              <div
                key={product.id}
                onClick={() => onProductClick?.(product)}
                className="group flex flex-col text-left cursor-pointer transition-all duration-300"
              >
                {/* Product Image Card */}
                <div className="relative w-full aspect-square rounded-3xl overflow-hidden bg-[#181920] border border-surface/5 shadow-md">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Image Badge (e.g. New) */}
                  {product.imageBadge && (
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-surface/15 text-xs font-semibold text-white">
                      {product.imageBadge}
                    </div>
                  )}
                </div>

                {/* Info Block */}
                <div className="pt-3.5 space-y-1.5">
                  {/* Badge */}
                  {product.badge && (
                    <span className="text-[11px] font-medium text-fg-subtle block">
                      {product.badge}
                    </span>
                  )}

                  {/* Title */}
                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-blue-400 transition-colors leading-snug">
                    {product.title}
                  </h3>

                  {/* Price */}
                  <div className="text-xs sm:text-sm font-semibold text-white/90 font-mono">
                    {product.price}
                  </div>

                  {/* Swatches Row */}
                  {product.swatches && product.swatches.length > 0 && (
                    <div className="flex items-center gap-1.5 pt-1">
                      {product.swatches.map((colorHex, idx) => {
                        const isSelected = currentSwatchIndex === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveSwatches((prev) => ({ ...prev, [product.id]: idx }));
                            }}
                            className={`w-3.5 h-3.5 rounded-full border transition-all cursor-pointer ${
                              isSelected
                                ? 'border-surface scale-125'
                                : 'border-surface/20 hover:border-surface/60'
                            }`}
                            style={{ backgroundColor: colorHex }}
                          />
                        );
                      })}
                    </div>
                  )}

                  {/* Tags Pill Row */}
                  {product.tags && product.tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                      {product.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-surface/[0.04] border border-surface/10 text-[10px] text-fg-subtle font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const StoreProductCatalog = CatalogFilterProductGrid;
export const EcommerceShopGrid = CatalogFilterProductGrid;
export const ShopAllProductGrid = CatalogFilterProductGrid;

