// Ported from MyUILibrary (galleryReelData) onto kit tokens.
export interface GalleryReelItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  imageBg: string;
  gradient: string;
  aspectDesc: string;
}

export const GALLERY_REEL_ITEMS: GalleryReelItem[] = [
  {
    id: 'panel-1',
    title: 'Urban Architecture Grid',
    category: 'Commercial Spaces',
    tagline: 'Modern monolithic bg-surface/70 backdrop-blur-md facade with ambient golden twilight windows.',
    imageBg: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #0b192e 100%)',
    gradient: 'radial-gradient(ellipse at 40% 60%, rgba(245, 158, 11, 0.35) 0%, rgba(30, 64, 175, 0.6) 50%, #030712 100%)',
    aspectDesc: 'High-rise bg-surface/70 backdrop-blur-md office with warm interior illumination',
  },
  {
    id: 'panel-2',
    title: 'Material Studio & Craft',
    category: 'Interior Design',
    tagline: 'Hands curating tactile swatches, linen textures, and morning coffee.',
    imageBg: 'linear-gradient(135deg, #e6dada 0%, #274046 100%)',
    gradient: 'linear-gradient(180deg, #d4a373 0%, #faedcd 40%, #bc6c25 100%)',
    aspectDesc: 'Warm architectural desk workspace with ceramic cup',
  },
  {
    id: 'panel-3',
    title: 'Midnight Overpass Trails',
    category: 'Infrastructure & City',
    tagline: 'Long-exposure light ribbons along interconnected highway junctions.',
    imageBg: 'linear-gradient(135deg, #050505 0%, #0d3b66 50%, #00f2fe 100%)',
    gradient: 'radial-gradient(circle at 60% 40%, rgba(6, 182, 212, 0.6) 0%, rgba(15, 23, 42, 0.95) 75%)',
    aspectDesc: 'Cyan and electric blue curved neon speed lines',
  },
  {
    id: 'panel-4',
    title: 'Alpine Dusk Ridge',
    category: 'Landscape & Nature',
    tagline: 'Golden hour amber light reflecting over textured mountain slopes.',
    imageBg: 'linear-gradient(135deg, #f12711 0%, #f5af19 100%)',
    gradient: 'linear-gradient(180deg, #ea580c 0%, #9a3412 50%, #1e1b4b 100%)',
    aspectDesc: 'Warm gradient mountain horizon and dusk silhouettes',
  },
  {
    id: 'panel-5',
    title: 'Minimalist Monolith',
    category: 'Sculptural Forms',
    tagline: 'Geometric travertine marble surfaces under directional spotlight.',
    imageBg: 'linear-gradient(135deg, #8e9eab 0%, #eef2f3 100%)',
    gradient: 'linear-gradient(180deg, #94a3b8 0%, #475569 50%, #0f172a 100%)',
    aspectDesc: 'Monochrome concrete texture and precision shadow lines',
  },
];

