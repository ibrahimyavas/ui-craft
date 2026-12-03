// Ported from MyUILibrary (TailarkDarkHero) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Mail, ArrowRight, Music, Hash } from "@/lib/icons";

export interface TailarkHeroCard {
  id: string;
  image: string;
  title: string;
  subtitle: string;
}

export interface TailarkDarkHeroProps {
  brandName?: string;
  badgeLabel?: string;
  badgeText?: string;
  headlineLine1?: string;
  headlineLine2?: string;
  headlineLine3?: string;
  description?: string;
  emailPlaceholder?: string;
  ctaText?: string;
  bullets?: string[];
  cards?: TailarkHeroCard[];
  onSubscribe?: (email: string) => void;
  className?: string;
}

export const DEFAULT_TAILARK_CARDS: TailarkHeroCard[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
    title: 'Young daydreamer',
    subtitle: 'Chill vibe',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=500&auto=format&fit=crop&q=80',
    title: 'The Art of Saxophone',
    subtitle: 'Street jazz',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    title: 'Acoustic melodist',
    subtitle: 'Live session',
  },
];

export const TailarkDarkHero: React.FC<TailarkDarkHeroProps> = ({
  brandName = 'tailark',
  badgeLabel = 'New',
  badgeText = 'Introduction Tailark Html',
  headlineLine1 = 'Production',
  headlineLine2 = 'Ready Digital',
  headlineLine3 = 'Marketing blocks',
  description = 'Error totam sit illum. Voluptas doloribus asperiores quaerat aperiam. Quidem harum omnis beatae ipsum soluta!',
  emailPlaceholder = 'Your mail address',
  ctaText = 'Get Started',
  bullets = ['Faster', 'Modern', '100% Customizable'],
  cards = DEFAULT_TAILARK_CARDS,
  onSubscribe,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      onSubscribe?.(email);
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section
      className={`w-full bg-[#08090C] text-white rounded-3xl border border-neutral-800/80 shadow-2xl overflow-hidden select-none font-sans ${className}`}
    >
      {/* 1. Header / Navbar */}
      <nav className="px-6 sm:px-12 py-5 border-b border-neutral-800/50 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-6 h-6 rounded-md bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
            <Hash className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <span className="text-sm font-bold text-white tracking-tight">
            {brandName}
          </span>
        </div>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-7 text-xs font-medium text-fg-subtle">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#solution" className="hover:text-white transition-colors">Solution</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="text-xs font-medium text-fg-subtle hover:text-white px-3 py-1.5 transition-colors cursor-pointer"
          >
            Login
          </button>
          <button
            type="button"
            className="text-xs font-semibold text-fg bg-surface hover:bg-line px-4 py-1.5 rounded-full transition-all cursor-pointer shadow-xs"
          >
            Register
          </button>
        </div>
      </nav>

      {/* 2. Main Hero Content & Cards */}
      <div className="p-8 sm:p-14 lg:p-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Typography & CTA */}
        <div className="lg:col-span-6 space-y-6 text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-inverse border border-neutral-800 text-[11px] font-medium text-fg-subtle">
            <span className="px-1.5 py-0.5 rounded-md bg-inverse text-fg-subtle text-[9px] font-bold tracking-wider uppercase">
              {badgeLabel}
            </span>
            <span>{badgeText}</span>
            <ArrowRight className="w-3 h-3 text-fg-subtle" />
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-5.5xl font-extrabold tracking-tight leading-[1.1] text-white">
            {headlineLine1} <br />
            {headlineLine2} <br />
            {headlineLine3}
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-fg-subtle max-w-md leading-relaxed">
            {description}
          </p>

          {/* Email Subscription Capsule Form */}
          <form
            onSubmit={handleSubmit}
            className="p-1.5 rounded-full bg-inverse/90 border border-neutral-800 flex items-center max-w-md shadow-inner focus-within:border-neutral-700 transition-colors"
          >
            <div className="pl-3.5 pr-2 text-fg-muted">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={emailPlaceholder}
              className="w-full bg-transparent text-xs text-white placeholder:text-fg-muted focus:outline-none pr-2 font-sans"
            />
            <button
              type="submit"
              className={`px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                isSubscribed
                  ? 'bg-emerald-600 text-white'
                  : 'bg-surface text-fg hover:bg-line shadow-xs active:scale-95'
              }`}
            >
              {isSubscribed ? 'Eklendi!' : ctaText}
            </button>
          </form>

          {/* Bullet Feature List */}
          <ul className="pt-2 space-y-2 text-xs text-fg-subtle font-sans">
            {bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-fg-subtle" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: 3 Vertical Photography Cards Carousel */}
        <div className="lg:col-span-6">
          <div className="flex justify-end mb-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-inverse border border-neutral-800 text-[10px] text-fg-subtle">
              <Music className="w-3 h-3 text-cyan-400" />
              <span>Add music</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {cards.map((card) => (
              <div
                key={card.id}
                className="group relative rounded-2xl overflow-hidden bg-inverse border border-neutral-800/80 shadow-lg aspect-[3/4.6] flex flex-col justify-end p-3 sm:p-4 hover:border-neutral-700 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
              >
                {/* Background Image */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Card Text Content */}
                <div className="relative z-10">
                  <h4 className="text-[11px] sm:text-xs font-bold text-white leading-tight truncate">
                    {card.title}
                  </h4>
                  <p className="text-[9px] sm:text-[10px] text-fg-subtle truncate mt-0.5">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

