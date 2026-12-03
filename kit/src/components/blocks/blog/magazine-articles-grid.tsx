// Ported from MyUILibrary (MagazineArticlesGrid) onto kit tokens.
import * as React from "react";

export interface MagazineArticleItem {
  id: string;
  title: string;
  category: string;
  date: string;
  imageUrl: string;
  slug?: string;
}

export interface MagazineArticlesGridProps {
  headerTitle?: string;
  headerSubtitle?: string;
  sectionTitle?: string;
  articles?: MagazineArticleItem[];
  onArticleClick?: (article: MagazineArticleItem) => void;
  className?: string;
}

export const DEFAULT_MAGAZINE_ARTICLES: MagazineArticleItem[] = [
  {
    id: '1',
    title: 'How AI is Transforming Modern Design Workflows',
    category: 'Technology',
    date: 'Dec 15, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    title: 'Announcing Our Series B Funding Round',
    category: 'News',
    date: 'Dec 10, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    title: 'Building Accessible User Interfaces in 2025',
    category: 'Design',
    date: 'Dec 05, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: '4',
    title: 'New Partnership with Leading Tech Companies',
    category: 'Partnership',
    date: 'Nov 28, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: '5',
    title: 'The Future of Remote Work and Collaboration',
    category: 'Culture',
    date: 'Nov 20, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: '6',
    title: 'Introducing Our New Mobile App Features',
    category: 'Product',
    date: 'Nov 15, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&auto=format&fit=crop&q=80',
  },
];

export const MagazineArticlesGrid: React.FC<MagazineArticlesGridProps> = ({
  headerTitle = 'Blog',
  headerSubtitle = 'Read our latest articles and insights on the latest trends and developments in the industry.',
  sectionTitle = 'Latest Articles',
  articles = DEFAULT_MAGAZINE_ARTICLES,
  onArticleClick,
  className = '',
}) => {
  return (
    <section
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#08090C] border border-surface/10 text-white p-6 sm:p-10 lg:p-12 shadow-2xl select-none transition-all ${className}`}
    >
      {/* 1. Header Section: Title on Left, Subtitle on Right */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12 text-left">
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-none">
          {headerTitle}
        </h1>
        {headerSubtitle && (
          <p className="text-xs sm:text-sm text-fg-subtle max-w-md font-normal leading-relaxed">
            {headerSubtitle}
          </p>
        )}
      </div>

      {/* 2. Inner Container with Section Title and 3-Column Grid */}
      <div className="rounded-3xl bg-[#0D0E13] border border-surface/5 p-6 sm:p-8 lg:p-10 text-left">
        {/* Section Heading */}
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-6 sm:mb-8">
          {sectionTitle}
        </h2>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              onClick={() => onArticleClick?.(article)}
              className="group flex flex-col justify-between cursor-pointer"
            >
              {/* Image Container with Top-Right Category Pill */}
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-4 bg-inverse border border-surface/5 group-hover:border-surface/20 transition-all duration-300">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover brightness-95 group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />

                {/* Category Pill on Top Right of Thumbnail */}
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-surface/15 text-[10px] sm:text-[11px] font-medium text-white shadow-md">
                  {article.category}
                </div>
              </div>

              {/* Title & Date */}
              <div className="flex flex-col flex-grow justify-between">
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight leading-snug group-hover:text-slate-200 transition-colors mb-2">
                  {article.title}
                </h3>
                <time className="text-[11px] font-mono text-fg-subtle block mt-auto">
                  {article.date}
                </time>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

// Convenient Aliases
export const LatestArticlesGrid = MagazineArticlesGrid;
export const BlogMagazineGrid = MagazineArticlesGrid;

