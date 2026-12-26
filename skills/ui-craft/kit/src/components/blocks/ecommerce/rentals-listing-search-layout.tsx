// Ported from MyUILibrary (RentalsListingSearchLayout) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronDown, Minus, Plus, Home, Bath, Maximize2 } from "@/lib/icons";

export interface RentalProperty {
  id: string;
  title: string;
  neighborhood: string;
  propertyType: 'Studio' | 'Apartment' | 'House' | 'Condo' | 'Townhouse';
  beds: number | string; // 'Studio' or number
  baths: number;
  sqft: number;
  pricePerMonth: number;
  availability: string;
}

export interface RentalsListingSearchLayoutProps {
  locationTitle?: string;
  initialRentals?: RentalProperty[];
  className?: string;
}

export const DEFAULT_RENTALS: RentalProperty[] = [
  {
    id: 'rent-1',
    title: 'Roomy studio conversion',
    neighborhood: 'Tenderloin',
    propertyType: 'Studio',
    beds: 'Studio',
    baths: 1,
    sqft: 540,
    pricePerMonth: 1700,
    availability: 'Available now',
  },
  {
    id: 'rent-2',
    title: 'Cozy junior studio',
    neighborhood: 'Nob Hill',
    propertyType: 'Studio',
    beds: 'Studio',
    baths: 1,
    sqft: 420,
    pricePerMonth: 1850,
    availability: 'Available now',
  },
  {
    id: 'rent-3',
    title: 'Compact studio near transit',
    neighborhood: 'SoMa',
    propertyType: 'Studio',
    beds: 'Studio',
    baths: 1,
    sqft: 460,
    pricePerMonth: 1950,
    availability: 'Available now',
  },
  {
    id: 'rent-4',
    title: 'Quiet studio with alcove',
    neighborhood: 'Inner Richmond',
    propertyType: 'Studio',
    beds: 'Studio',
    baths: 1,
    sqft: 500,
    pricePerMonth: 2100,
    availability: 'In 30 days',
  },
  {
    id: 'rent-5',
    title: 'Classic Edwardian one-bed',
    neighborhood: 'Pacific Heights',
    propertyType: 'Apartment',
    beds: 1,
    baths: 1,
    sqft: 780,
    pricePerMonth: 3100,
    availability: 'In 18 days',
  },
  {
    id: 'rent-6',
    title: 'Updated two-bed apartment',
    neighborhood: 'Cole Valley',
    propertyType: 'Apartment',
    beds: 2,
    baths: 1,
    sqft: 900,
    pricePerMonth: 3300,
    availability: 'In 33 days',
  },
  {
    id: 'rent-7',
    title: 'Renovated garden flat',
    neighborhood: 'Noe Valley',
    propertyType: 'Apartment',
    beds: 2,
    baths: 1,
    sqft: 940,
    pricePerMonth: 3450,
    availability: 'In 45 days',
  },
  {
    id: 'rent-8',
    title: 'Light-filled loft condo',
    neighborhood: 'SoMa',
    propertyType: 'Condo',
    beds: 1,
    baths: 1,
    sqft: 760,
    pricePerMonth: 3550,
    availability: 'In 20 days',
  },
  {
    id: 'rent-9',
    title: 'Two-bed garden apartment',
    neighborhood: 'Inner Sunset',
    propertyType: 'Apartment',
    beds: 2,
    baths: 1,
    sqft: 970,
    pricePerMonth: 3600,
    availability: 'In 52 days',
  },
];

const PROPERTY_TYPES = ['All', 'Apartment', 'House', 'Condo', 'Studio', 'Townhouse'];

const AMENITIES_LIST = [
  { name: 'Laundry', count: 10 },
  { name: 'Parking', count: 10 },
  { name: 'Pets OK', count: 8 },
  { name: 'Dishwasher', count: 13 },
  { name: 'Central air', count: 8 },
  { name: 'Balcony', count: 9 },
  { name: 'Gym', count: 6 },
  { name: 'Doorman', count: 5 },
  { name: 'Elevator', count: 11 },
  { name: 'Hardwood', count: 10 },
];

export const RentalsListingSearchLayout: React.FC<RentalsListingSearchLayoutProps> = ({
  locationTitle = 'Rentals in San Francisco',
  initialRentals = DEFAULT_RENTALS,
  className = '',
}) => {
  const [selectedType, setSelectedType] = useState('All');
  const [bedCount, setBedCount] = useState<number | 'Any'>('Any');
  const [bathCount, setBathCount] = useState<number | 'Any'>('Any');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [availableTime, setAvailableTime] = useState('Any time');

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const filteredRentals = initialRentals.filter((item) => {
    if (selectedType !== 'All' && item.propertyType !== selectedType) {
      return false;
    }
    if (bedCount !== 'Any') {
      if (item.beds === 'Studio' && bedCount !== 0) return false;
      if (typeof item.beds === 'number' && item.beds !== bedCount) return false;
    }
    if (bathCount !== 'Any' && item.baths !== bathCount) {
      return false;
    }
    return true;
  });

  return (
    <div
      className={`w-full max-w-7xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="text-left pb-4 border-b border-surface/5 space-y-1">
        <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
          {locationTitle}
        </h2>
        <p className="text-xs text-fg-subtle font-mono">
          {filteredRentals.length} of {initialRentals.length} homes match
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        {/* ================= LEFT FILTER SIDEBAR (lg:col-span-4) ================= */}
        <div className="lg:col-span-4 space-y-6 text-xs">
          {/* Property type pills */}
          <div className="space-y-2.5">
            <label className="font-semibold text-white tracking-tight">Property type</label>
            <div className="flex flex-wrap gap-1.5">
              {PROPERTY_TYPES.map((pt) => (
                <button
                  key={pt}
                  type="button"
                  onClick={() => setSelectedType(pt)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    selectedType === pt
                      ? 'border-surface bg-surface text-fg font-bold shadow-xs'
                      : 'border-surface/10 bg-[#12141C] text-fg-subtle hover:text-white'
                  }`}
                >
                  {pt}
                </button>
              ))}
            </div>
          </div>

          {/* Rooms Stepper (Beds & Baths) */}
          <div className="space-y-3">
            <label className="font-semibold text-white tracking-tight">Rooms</label>
            <div className="space-y-2">
              {/* Beds */}
              <div className="flex items-center justify-between">
                <span className="text-fg-subtle flex items-center gap-1.5">
                  <Home className="w-3.5 h-3.5" /> Beds
                </span>
                <div className="flex items-center bg-[#12141C] border border-surface/5 rounded-xl p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (bedCount === 'Any') setBedCount(0);
                      else if (bedCount > 0) setBedCount((b) => (b as number) - 1);
                      else setBedCount('Any');
                    }}
                    className="p-1 text-fg-subtle hover:text-white cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-10 text-center font-mono text-white text-xs font-semibold">
                    {bedCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (bedCount === 'Any') setBedCount(1);
                      else setBedCount((b) => (b as number) + 1);
                    }}
                    className="p-1 text-fg-subtle hover:text-white cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Baths */}
              <div className="flex items-center justify-between">
                <span className="text-fg-subtle flex items-center gap-1.5">
                  <Bath className="w-3.5 h-3.5" /> Baths
                </span>
                <div className="flex items-center bg-[#12141C] border border-surface/5 rounded-xl p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (bathCount === 'Any') setBathCount(1);
                      else if (bathCount > 1) setBathCount((b) => (b as number) - 1);
                      else setBathCount('Any');
                    }}
                    className="p-1 text-fg-subtle hover:text-white cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-10 text-center font-mono text-white text-xs font-semibold">
                    {bathCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (bathCount === 'Any') setBathCount(1);
                      else setBathCount((b) => (b as number) + 1);
                    }}
                    className="p-1 text-fg-subtle hover:text-white cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Amenities 2-Column Checkboxes */}
          <div className="space-y-2.5">
            <label className="font-semibold text-white tracking-tight">Amenities</label>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {AMENITIES_LIST.map((am) => (
                <label
                  key={am.name}
                  onClick={() => toggleAmenity(am.name)}
                  className="flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedAmenities.includes(am.name)}
                      onChange={() => {}}
                      className="rounded border-surface/20 bg-transparent text-white focus:ring-0 cursor-pointer"
                    />
                    <span className="text-fg-subtle group-hover:text-white transition-colors">
                      {am.name}
                    </span>
                  </div>
                  <span className="text-fg-body font-mono text-[10px]">{am.count}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Available from */}
          <div className="space-y-2">
            <label className="font-semibold text-white tracking-tight">Available from</label>
            <div className="relative">
              <select
                value={availableTime}
                onChange={(e) => setAvailableTime(e.target.value)}
                className="w-full appearance-none px-3 py-2 rounded-xl bg-[#12141C] border border-surface/5 text-xs text-white font-medium focus:outline-none focus:border-surface/20 transition-all cursor-pointer pr-8"
              >
                <option value="Any time">Any time</option>
                <option value="Immediate">Immediate / Today</option>
                <option value="Within 30 days">Within 30 days</option>
                <option value="Within 60 days">Within 60 days</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-fg-subtle absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* ================= RIGHT LISTINGS (lg:col-span-8) ================= */}
        <div className="lg:col-span-8 space-y-3">
          {filteredRentals.map((rental) => (
            <div
              key={rental.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-[#0E1016] border border-surface/5 hover:border-surface/15 hover:bg-[#12141C] transition-all gap-4 text-left"
            >
              {/* Info Column */}
              <div className="space-y-1.5">
                <h4 className="font-semibold text-white text-sm tracking-tight">
                  {rental.title}
                </h4>
                <p className="text-xs text-fg-subtle">
                  {rental.neighborhood} · {rental.propertyType}
                </p>

                {/* Badges/Specs */}
                <div className="flex items-center gap-3 text-fg-subtle font-mono text-[11px] pt-1">
                  <span className="flex items-center gap-1">
                    <Home className="w-3 h-3 text-fg-muted" />
                    {rental.beds}
                  </span>
                  <span className="flex items-center gap-1">
                    <Bath className="w-3 h-3 text-fg-muted" />
                    {rental.baths}
                  </span>
                  <span className="flex items-center gap-1">
                    <Maximize2 className="w-3 h-3 text-fg-muted" />
                    {rental.sqft} sqft
                  </span>
                </div>
              </div>

              {/* Price & Availability Column */}
              <div className="text-left sm:text-right space-y-0.5 font-mono shrink-0">
                <div className="text-sm sm:text-base font-extrabold text-white">
                  ${rental.pricePerMonth.toLocaleString()}/mo
                </div>
                <div className="text-xs text-fg-subtle font-sans">
                  {rental.availability}
                </div>
              </div>
            </div>
          ))}

          {filteredRentals.length === 0 && (
            <div className="py-16 text-center text-fg-muted text-xs">
              No rental homes match your selected criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const RealEstateRentalsListing = RentalsListingSearchLayout;
export const SanFranciscoHomesDirectory = RentalsListingSearchLayout;
export const PropertyRentalsMarketplace = RentalsListingSearchLayout;

