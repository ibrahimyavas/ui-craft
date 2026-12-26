// Ported from MyUILibrary (IridescentFluidBento) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {        Headphones } from "@/lib/icons";

export interface IridescentFluidBentoProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export const IridescentFluidBento: React.FC<IridescentFluidBentoProps> = ({
  title = 'Sales',
  subtitle = 'Know more about your customers than they do.',
  className = '',
}) => {
  const [selectedKey, setSelectedKey] = useState<'A' | 'B'>('A');

  return (
    <section
      className={`w-full max-w-7xl mx-auto p-6 sm:p-12 rounded-3xl bg-[#07090E] border border-slate-800/80 text-white select-none shadow-2xl space-y-8 ${className}`}
    >
      {/* Top Header */}
      <div className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-fg-subtle font-medium">
          {subtitle}
        </p>
      </div>

      {/* Main 5-Card Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* ========================================================================= */}
        {/* 1. TOP-LEFT LARGE IRIDESCENT FLUID WAVE CARD (6 Cols) */}
        {/* ========================================================================= */}
        <div className="md:col-span-6 relative h-[320px] rounded-3xl overflow-hidden border border-slate-800/90 bg-[#0A0E17] group">
          {/* Animated Iridescent Fluid Wave Shader Canvas/CSS */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-950 via-inverse to-indigo-950 flex items-center justify-center">
            {/* Fluid Organic Wave Ribbons */}
            <div className="w-80 h-48 rounded-full bg-gradient-to-r from-violet-600 via-pink-500 to-cyan-400 blur-2xl opacity-70 group-hover:scale-110 transition-transform duration-700 -rotate-12 animate-pulse" />
            <div className="absolute w-64 h-36 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 blur-xl opacity-60 rotate-45" />
          </div>

          {/* Frosted Glass Footer Banner */}
          <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0A0E17]/95 via-[#0A0E17]/70 to-transparent backdrop-blur-md border-t border-surface/5 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 font-mono">
              Insight
            </span>
            <h3 className="text-sm font-bold text-white">
              Get perfect clarity
            </h3>
            <p className="text-xs text-fg-subtle line-clamp-1">
              Actionable insights so you always know what’s happening in your customer pipeline.
            </p>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. TOP-RIGHT LARGE LIQUID CHROME TORUS CARD (6 Cols) */}
        {/* ========================================================================= */}
        <div className="md:col-span-6 relative h-[320px] rounded-3xl overflow-hidden border border-slate-800/90 bg-[#0A0E17] group">
          {/* Liquid Golden-Cyan Chrome Gradient Orb */}
          <div className="absolute inset-0 bg-gradient-to-br from-inverse via-cyan-950/40 to-inverse flex items-center justify-center">
            <div className="w-72 h-44 rounded-full bg-gradient-to-tr from-cyan-400 via-emerald-400 to-amber-300 blur-2xl opacity-70 group-hover:scale-110 transition-transform duration-700 rotate-12" />
            <div className="absolute w-56 h-36 rounded-full border-4 border-cyan-400/40 bg-transparent blur-md opacity-75 animate-pulse" />
          </div>

          {/* Frosted Glass Footer Banner */}
          <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0A0E17]/95 via-[#0A0E17]/70 to-transparent backdrop-blur-md border-t border-surface/5 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 font-mono">
              Strategy
            </span>
            <h3 className="text-sm font-bold text-white">
              Understand your competitors
            </h3>
            <p className="text-xs text-fg-subtle line-clamp-1">
              Actionable benchmark metrics to stay ahead of the curve and spot market trends early.
            </p>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. BOTTOM-LEFT CARD: HEADQUARTERS / POWER USERS (4 Cols) */}
        {/* ========================================================================= */}
        <div className="md:col-span-4 relative h-[240px] rounded-3xl overflow-hidden border border-slate-800/90 bg-[#0A0E17] p-5 flex flex-col justify-between group">
          {/* Top Pill */}
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-surface/10 text-white border border-surface/10">
              Headquarter
            </span>
          </div>

          {/* Abstract Topography Mesh */}
          <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
            <div className="w-48 h-48 border border-surface/20 rounded-full" />
            <div className="absolute w-36 h-36 border border-surface/20 rounded-full" />
            <div className="absolute w-24 h-24 border border-surface/20 rounded-full" />
          </div>

          {/* Bottom Content */}
          <div className="relative z-10 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-fg-subtle font-mono">Speed</span>
            <h4 className="text-xs font-bold text-white">Built for power users</h4>
            <p className="text-[11px] text-fg-subtle line-clamp-2">
              Keyboard shortcuts and instant queries to breeze through complex datasets.
            </p>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. BOTTOM-MIDDLE CARD: SEGMENTED SWITCHER (4 Cols) */}
        {/* ========================================================================= */}
        <div className="md:col-span-4 relative h-[240px] rounded-3xl overflow-hidden border border-slate-800/90 bg-[#0A0E17] p-5 flex flex-col justify-between">
          {/* Interactive Keyboard Key Capsule Switcher */}
          <div className="flex items-center justify-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => setSelectedKey('A')}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center font-mono font-bold text-sm border transition-all ${
                selectedKey === 'A'
                  ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-inverse border-slate-700 text-fg-subtle hover:text-white'
              }`}
            >
              A
            </button>
            <button
              type="button"
              onClick={() => setSelectedKey('B')}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center font-mono font-bold text-sm border transition-all ${
                selectedKey === 'B'
                  ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-inverse border-slate-700 text-fg-subtle hover:text-white'
              }`}
            >
              B
            </button>
          </div>

          {/* Bottom Content */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-fg-subtle font-mono">Reach</span>
            <h4 className="text-xs font-bold text-white">Get the fastest reach</h4>
            <p className="text-[11px] text-fg-subtle line-clamp-2">
              A/B test your messaging and deliver value to target customer segments.
            </p>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 5. BOTTOM-RIGHT CARD: NEURAL AI EARBUDS / DEVICE (4 Cols) */}
        {/* ========================================================================= */}
        <div className="md:col-span-4 relative h-[240px] rounded-3xl overflow-hidden border border-slate-800/90 bg-[#0A0E17] p-5 flex flex-col justify-between">
          {/* AI Earbuds Mockup Center */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-inverse to-inverse border border-slate-700 flex items-center justify-center text-xs font-black text-white shadow-md">
              AI
            </div>
            <Headphones className="w-6 h-6 text-purple-400 animate-pulse" />
          </div>

          {/* Bottom Content */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 font-mono">Voice</span>
            <h4 className="text-xs font-bold text-white">Talk globally</h4>
            <p className="text-[11px] text-fg-subtle line-clamp-2">
              Real-time neural voice translation across 40+ international languages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

