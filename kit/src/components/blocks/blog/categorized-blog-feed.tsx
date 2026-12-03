// Ported from MyUILibrary (CategorizedBlogFeed) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface BlogPostItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime?: string;
  slug?: string;
}

export interface CategorizedBlogFeedProps {
  title?: string;
  categories?: string[];
  posts?: BlogPostItem[];
  defaultCategory?: string;
  onPostClick?: (post: BlogPostItem) => void;
  className?: string;
}

export const DEFAULT_POSTS: BlogPostItem[] = [
  {
    id: '1',
    title: 'Introducing our new AI-powered features',
    excerpt: "We're excited to announce a suite of new AI features designed to boost your productivity and streamline your workflow.",
    category: 'Product',
    date: 'Dec 17, 2024',
    readTime: '4 min read',
  },
  {
    id: '2',
    title: 'Series B funding announcement',
    excerpt: "We've raised $50M to accelerate our mission of building the future of developer tools.",
    category: 'Company',
    date: 'Dec 10, 2024',
    readTime: '3 min read',
  },
  {
    id: '3',
    title: 'Building scalable systems with modern architecture',
    excerpt: 'A deep dive into how we rebuilt our infrastructure to handle 10x more traffic.',
    category: 'Engineering',
    date: 'Dec 5, 2024',
    readTime: '7 min read',
  },
];

export const CategorizedBlogFeed: React.FC<CategorizedBlogFeedProps> = ({
  title = 'Blog',
  categories = ['All Posts', 'Product', 'Engineering', 'Company'],
  posts = DEFAULT_POSTS,
  defaultCategory = 'All Posts',
  onPostClick,
  className = '',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(defaultCategory);

  const filteredPosts = posts.filter((post) => {
    if (selectedCategory === 'All Posts') return true;
    return post.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  return (
    <section
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0D] border border-surface/10 text-white p-6 sm:p-10 lg:p-12 shadow-2xl select-none transition-all ${className}`}
    >
      {/* Optional Top Section Header */}
      {title && (
        <div className="mb-8 sm:mb-10 text-left">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {title}
          </h1>
        </div>
      )}

      {/* Main 2-Column Grid: Left Category Navigation + Right Posts Stack */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Category Filter Sidebar */}
        <aside className="md:col-span-3 flex md:flex-col gap-2 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => {
            const isActive = selectedCategory.toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-left text-xs sm:text-sm font-medium transition-all duration-200 py-1.5 px-3 md:px-0 rounded-lg cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'text-white font-bold'
                    : 'text-fg-subtle hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </aside>

        {/* Right Column: Post Cards Stack */}
        <main className="md:col-span-9 space-y-4">
          {filteredPosts.length === 0 ? (
            <div className="py-16 text-center text-xs text-fg-muted rounded-2xl bg-surface/[0.02] border border-surface/5">
              Bu kategoride henüz yazı bulunmuyor.
            </div>
          ) : (
            filteredPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => onPostClick?.(post)}
                className="group relative p-6 sm:p-7 rounded-2xl bg-surface/[0.025] border border-surface/5 hover:border-surface/15 hover:bg-surface/[0.045] transition-all duration-300 text-left cursor-pointer shadow-sm"
              >
                {/* Post Title */}
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight group-hover:text-white transition-colors mb-2.5 leading-snug">
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p className="text-xs sm:text-sm text-fg-subtle leading-relaxed font-normal mb-5 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Metadata Row */}
                <div className="flex items-center gap-2 text-[11px] text-fg-subtle font-mono tracking-wide">
                  <span className="font-semibold text-fg-subtle">
                    {post.category}
                  </span>
                  <span>·</span>
                  <span>{post.date}</span>
                  {post.readTime && (
                    <>
                      <span>·</span>
                      <span className="text-fg-subtle">{post.readTime}</span>
                    </>
                  )}
                </div>
              </article>
            ))
          )}
        </main>
      </div>
    </section>
  );
};

