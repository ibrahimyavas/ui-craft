// Ported from MyUILibrary (SearchableCategoryFaqSection) onto kit tokens.
import * as React from "react";
import { useState, useMemo } from "react";
import { Search, ChevronDown, X } from "@/lib/icons";

export interface FaqItem {
  id: string;
  question: string;
  category: string;
  answer: string;
}

export const DEFAULT_FAQ_ITEMS: FaqItem[] = [
  {
    id: '1',
    question: 'Why was my card charged twice this month?',
    category: 'Billing',
    answer:
      "Two charges usually mean a plan change mid-cycle: the prorated difference bills immediately, then the regular renewal follows. Both appear on one invoice in Settings → Billing. If the amounts don't add up, reply to the invoice email and we'll reconcile it within a day.",
  },
  {
    id: '2',
    question: 'Do you offer discounts for nonprofits or education?',
    category: 'Billing',
    answer:
      'Yes! We offer a 50% lifetime discount for registered 501(c)(3) nonprofits and accredited academic institutions. Reach out with proof of status to activate.',
  },
  {
    id: '3',
    question: 'How do I transfer ownership of a workspace?',
    category: 'Account',
    answer:
      'Workspace owners can transfer ownership under Settings → Members. Click the three dots next to any admin and select "Make Owner".',
  },
  {
    id: '4',
    question: 'Can I merge two accounts under one email?',
    category: 'Account',
    answer:
      'Currently accounts cannot be merged directly, but you can export your data and invite your secondary email to the primary workspace.',
  },
  {
    id: '5',
    question: 'What are the API rate limits?',
    category: 'API',
    answer:
      'Standard API limits are 1,000 requests per minute per token. Enterprise plans support custom bursting up to 10,000 req/min.',
  },
  {
    id: '6',
    question: 'Where do I find webhook delivery logs?',
    category: 'API',
    answer:
      'Webhook attempts, response codes, and payload logs are retained for 30 days in Developer Settings → Webhooks → Delivery History.',
  },
  {
    id: '7',
    question: 'Can I anonymize or delete all my personal data?',
    category: 'Privacy',
    answer:
      'Yes, head to Settings → Privacy and click "Delete Account & Purge Data". This permanently wipes all audit logs and customer records within 72 hours.',
  },
];

export interface SearchableCategoryFaqSectionProps {
  title?: string;
  searchPlaceholder?: string;
  categories?: string[];
  items?: FaqItem[];
  defaultOpenId?: string;
  className?: string;
}

export const SearchableCategoryFaqSection: React.FC<SearchableCategoryFaqSectionProps> = ({
  title = 'How can we help?',
  searchPlaceholder = 'Search billing, exports, webhooks...',
  categories = ['All', 'Billing', 'Account', 'API', 'Privacy'],
  items = DEFAULT_FAQ_ITEMS,
  defaultOpenId = '1',
  className = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  // Filter items by category and search query
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' ||
        item.category.toLowerCase() === activeCategory.toLowerCase();

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, searchQuery]);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      className={`w-full max-w-3xl mx-auto rounded-3xl bg-[#090A0E] text-white p-6 sm:p-10 border border-surface/10 shadow-2xl select-none transition-all ${className}`}
    >
      {/* Title */}
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-center text-white mb-6">
        {title}
      </h2>

      {/* Search Input */}
      <div className="relative w-full mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-fg-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full pl-11 pr-10 py-3 rounded-2xl bg-surface/[0.04] border border-surface/10 text-xs sm:text-sm text-white placeholder:text-fg-muted focus:border-surface/30 focus:bg-surface/[0.07] outline-none transition-all"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Category Pills */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-8 flex-wrap">
        {categories.map((cat) => {
          const isActive = activeCategory.toLowerCase() === cat.toLowerCase();
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-surface text-fg font-semibold shadow-sm'
                  : 'text-fg-subtle hover:text-white hover:bg-surface/[0.05]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-3 text-left">
        {filteredItems.length === 0 ? (
          <div className="py-12 text-center text-xs text-fg-muted">
            No matching questions found. Try a different keyword or category.
          </div>
        ) : (
          filteredItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl transition-all duration-200 border ${
                  isOpen
                    ? 'bg-surface/[0.04] border-surface/15 shadow-sm'
                    : 'bg-surface/[0.015] border-surface/5 hover:border-surface/15'
                }`}
              >
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-semibold text-white leading-snug">
                    {item.question}
                  </span>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[10px] font-mono font-medium tracking-wider text-fg-subtle uppercase">
                      {item.category}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-fg-subtle transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Accordion Answer Content */}
                {isOpen && (
                  <div className="px-5 pb-4 pt-1 text-xs text-fg-subtle leading-relaxed border-t border-surface/5 duration-150">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};

// Also export alias as FAQ8
export const FAQ8 = SearchableCategoryFaqSection;

