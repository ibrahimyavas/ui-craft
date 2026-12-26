// Ported from MyUILibrary (RetroPixelFaqGrid) onto kit tokens.
import * as React from "react";

export interface RetroFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface RetroPixelFaqGridProps {
  title?: string;
  subtitle?: string;
  items?: RetroFaqItem[];
  className?: string;
}

export const DEFAULT_RETRO_FAQS: RetroFaqItem[] = [
  {
    id: '1',
    question: 'What do I get?',
    answer: '50+ retro-styled components, blocks, and a full registry. Copy, paste, ship.',
  },
  {
    id: '2',
    question: 'Is it free?',
    answer: 'The core library is 100% open source. Premium blocks and themes coming soon.',
  },
  {
    id: '3',
    question: 'What frameworks?',
    answer: 'Built for React and Next.js. Works with any project that uses shadcn/ui.',
  },
  {
    id: '4',
    question: 'How do I install?',
    answer: "Run the shadcn CLI: pnpm dlx shadcn@latest add @8bitcn/button. That's it.",
  },
  {
    id: '5',
    question: 'Can I customize?',
    answer: 'Everything is yours. Copy the source, change the colors, modify the borders. No lock-in.',
  },
  {
    id: '6',
    question: 'Need help?',
    answer: 'Join our Discord or open a GitHub issue. The community is active and friendly.',
  },
];

export const RetroPixelFaqGrid: React.FC<RetroPixelFaqGridProps> = ({
  title = 'Quick Answers',
  subtitle = 'No scrolling through walls of text',
  items = DEFAULT_RETRO_FAQS,
  className = '',
}) => {
  return (
    <section
      className={`w-full max-w-5xl mx-auto bg-black text-white p-8 sm:p-14 rounded-3xl border border-neutral-800 shadow-2xl select-none font-mono ${className}`}
    >
      {/* 1. 8-Bit Pixel Title & Subtitle */}
      <div className="text-center mb-10 sm:mb-14">
        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-wider text-white mb-2.5">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-fg-subtle font-mono tracking-tight">
          {subtitle}
        </p>
      </div>

      {/* 2. Retro 2-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-2xl border-2 border-surface/90 bg-inverse/60 hover:bg-inverse/80 transition-all duration-150 flex flex-col justify-start space-y-3 cursor-default group"
          >
            {/* Question */}
            <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide">
              {item.question}
            </h3>

            {/* Answer */}
            <p className="text-[11px] sm:text-xs text-fg-subtle leading-relaxed font-mono">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

