// Ported from MyUILibrary (corridorMockData) onto kit tokens.
export interface CorridorCardItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  gradient: string;
  aspect: string;
  accentColor: string;
  imageUrl?: string;
}

export const CORRIDOR_CARDS: CorridorCardItem[] = [
  {
    id: 'c1',
    title: 'Sunset Seascape',
    category: 'Digital Art',
    caption: 'Diver silhouetted inside a sunset seascape shaped like a profile',
    gradient: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 50%, #862145 100%)',
    aspect: 'aspect-[3/4]',
    accentColor: '#ff7e5f',
  },
  {
    id: 'c2',
    title: 'Chromatic Hummingbird',
    category: 'Motion Design',
    caption: 'Hand gesture with a colourful cutout of a bird flying through the fingers',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #43e97b 100%)',
    aspect: 'aspect-[4/5]',
    accentColor: '#764ba2',
  },
  {
    id: 'c3',
    title: 'Moonlight Gradient',
    category: '3D Render',
    caption: 'Moon-toned gradient with silver obsidian spheres',
    gradient: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    aspect: 'aspect-[3/4]',
    accentColor: '#2c5364',
  },
  {
    id: 'c4',
    title: 'Swirling Cloud',
    category: 'Generative AI',
    caption: 'Figure holding a racket that dissolves into a swirling colourful cloud',
    gradient: 'linear-gradient(135deg, #f857a6 0%, #ff5858 50%, #feca57 100%)',
    aspect: 'aspect-[4/5]',
    accentColor: '#f857a6',
  },
  {
    id: 'c5',
    title: 'Soft Multi-Tone Wash',
    category: 'Visual Identity',
    caption: 'Soft multi-tone gradient wash blending light and geometry',
    gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    aspect: 'aspect-[3/4]',
    accentColor: '#a18cd1',
  },
  {
    id: 'c6',
    title: 'Dusk Exposure',
    category: 'Photography',
    caption: 'Double exposure blend of skyline and cedar forest at dusk',
    gradient: 'linear-gradient(135deg, #2e0854 0%, #8b005d 50%, #ff8c00 100%)',
    aspect: 'aspect-[4/5]',
    accentColor: '#ff8c00',
  },
  {
    id: 'c7',
    title: 'Cyber Aurora',
    category: 'Brand World',
    caption: 'Prismatic light reflection through fluid iridescent bg-surface/70 backdrop-blur-md',
    gradient: 'linear-gradient(135deg, #13547a 0%, #80d0c7 100%)',
    aspect: 'aspect-[3/4]',
    accentColor: '#80d0c7',
  },
  {
    id: 'c8',
    title: 'Emerald Monolith',
    category: 'Architecture',
    caption: 'Brutalist monolith surrounded by neon-lit emerald foliage',
    gradient: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)',
    aspect: 'aspect-[4/5]',
    accentColor: '#0ba360',
  },
];

