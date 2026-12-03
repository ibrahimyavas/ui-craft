// Ported from MyUILibrary (EditorialArticleDetail) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Clock, Eye, Share2, Bookmark } from "@/lib/icons";

export interface TocItem {
  id: string;
  label: string;
}

export interface EditorialArticleDetailProps {
  bannerImage?: string;
  photoCredit?: string;
  title?: string;
  authorName?: string;
  authorLabel?: string;
  authorAvatar?: string;
  readTime?: string;
  date?: string;
  viewsCount?: string;
  sharesCount?: string;
  tocItems?: TocItem[];
  leadParagraph?: string;
  onShare?: () => void;
  onBookmark?: () => void;
  className?: string;
}

export const DEFAULT_TOC: TocItem[] = [
  { id: 'intro', label: 'Introduction' },
  { id: 'overview', label: 'Platform Overview' },
  { id: 'features', label: 'Key Features' },
  { id: 'use-cases', label: 'Common Use Cases' },
  { id: 'conclusion', label: 'Conclusion' },
];

export const EditorialArticleDetail: React.FC<EditorialArticleDetailProps> = ({
  bannerImage = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop&q=80',
  photoCredit = 'Photo credit · unsplash.com',
  title = 'New AI Platform Revolutionizes Developer Experience',
  authorName = 'devnews',
  authorLabel = 'Curated by',
  authorAvatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  readTime = '3 min read',
  date = 'Dec 20, 2024',
  viewsCount = '49,122',
  sharesCount = '967',
  tocItems = DEFAULT_TOC,
  leadParagraph = 'The technology landscape is witnessing a major shift as a new AI-powered development platform launches globally. Industry experts are calling it one of the most significant advancements in modern engineering workflows, promising to drastically shorten feedback loops and empower developers of all skill levels.',
  onShare,
  onBookmark,
  className = '',
}) => {
  const [activeTocId, setActiveTocId] = useState<string>(tocItems[0]?.id || 'intro');
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);

  const handleBookmarkToggle = () => {
    setIsBookmarked(!isBookmarked);
    onBookmark?.();
  };

  return (
    <article
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0D] border border-surface/10 text-white overflow-hidden shadow-2xl select-none transition-all ${className}`}
    >
      {/* 1. Full-Width Panoramic Hero Media Banner */}
      <div className="relative w-full aspect-[21/9] sm:aspect-[24/9] max-h-[420px] overflow-hidden bg-inverse">
        <img
          src={bannerImage}
          alt={title}
          className="w-full h-full object-cover brightness-90 contrast-110"
        />

        {/* Ambient Dark Bottom Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0D] via-transparent to-black/20 pointer-events-none" />

        {/* Translucent Photo Credit Badge */}
        {photoCredit && (
          <div className="absolute bottom-3 right-4 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-surface/10 text-[10px] font-mono text-fg-subtle">
            {photoCredit}
          </div>
        )}
      </div>

      {/* 2. Article Content Container */}
      <div className="p-6 sm:p-10 lg:p-12">
        {/* Main 2-Column Layout: Left Body + Right TOC */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (Headline, Metadata, Article Content) */}
          <div className="lg:col-span-8 text-left space-y-6">
            {/* Main Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-tight">
              {title}
            </h1>

            {/* Author & Stats Metadata Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-surface/10 text-xs text-fg-subtle">
              {/* Left Author Info */}
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-surface/20 bg-inverse shrink-0">
                  <img
                    src={authorAvatar}
                    alt={authorName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-inverse flex items-center justify-center font-bold text-white -z-10">
                    {authorName.charAt(0).toUpperCase()}
                  </div>
                </div>

                <div className="flex flex-col text-left">
                  <div className="text-xs text-fg-subtle">
                    <span className="text-fg-subtle">{authorLabel}</span>{' '}
                    <span className="font-bold text-white">{authorName}</span>
                  </div>
                  <span className="text-[11px] text-fg-subtle font-mono">
                    {readTime}
                  </span>
                </div>
              </div>

              {/* Right Stats & Actions */}
              <div className="flex items-center gap-4 text-[11px] font-mono text-fg-subtle">
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-fg-subtle" />
                  <span>{date}</span>
                </div>

                <div className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-fg-subtle" />
                  <span>{viewsCount}</span>
                </div>

                <button
                  type="button"
                  onClick={onShare}
                  title="Share article"
                  className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-fg-subtle" />
                  <span>{sharesCount}</span>
                </button>

                <button
                  type="button"
                  onClick={handleBookmarkToggle}
                  title="Bookmark"
                  className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                      : 'border-surface/10 hover:bg-surface/10 text-fg-subtle'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Lead Paragraph / Excerpt */}
            <p className="text-sm sm:text-base text-fg-subtle leading-relaxed font-normal pt-2">
              {leadParagraph}
            </p>
          </div>

          {/* Right Column (Table of Contents Sidebar) */}
          <aside className="lg:col-span-4 text-left pt-2">
            <div className="sticky top-8 space-y-3">
              <nav className="flex flex-col space-y-2 border-l border-surface/10 pl-3">
                {tocItems.map((item) => {
                  const isActive = activeTocId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTocId(item.id)}
                      className={`text-left text-xs sm:text-sm transition-all duration-200 py-1 cursor-pointer relative ${
                        isActive
                          ? 'text-purple-400 font-semibold pl-2'
                          : 'text-fg-subtle hover:text-slate-200'
                      }`}
                    >
                      {isActive && (
                        <span className="absolute -left-3.5 top-0 bottom-0 w-0.5 bg-purple-400 rounded-full" />
                      )}
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
};

// Convenient Export Aliases
export const ArticleDetailHeader = EditorialArticleDetail;
export const BlogPostDetail = EditorialArticleDetail;

