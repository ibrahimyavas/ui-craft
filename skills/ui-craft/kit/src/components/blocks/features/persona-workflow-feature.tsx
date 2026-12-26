// Ported from MyUILibrary (PersonaWorkflowFeature) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { PenTool, Users, Rocket, GitMerge, Megaphone, ArrowRight } from "@/lib/icons";

export interface PersonaItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  heroHeadline: string;
  ctaText: string;
  point1Title: string;
  point1Desc: string;
  point2Title: string;
  point2Desc: string;
}

export const PERSONA_DATA: PersonaItem[] = [
  {
    id: 'designers',
    name: 'Designers',
    icon: <PenTool className="w-4 h-4" />,
    heroHeadline: 'From design tokens to production canvas',
    ctaText: 'See designer workflows',
    point1Title: 'Live component sync',
    point1Desc: 'Figma components stay in 1:1 sync with the codebase without tedious token handoffs.',
    point2Title: 'Pixel-perfect reviews',
    point2Desc: 'Visual regression and spatial layout tools that keep every interface sharp across all viewports.',
  },
  {
    id: 'team-leads',
    name: 'Team Leads',
    icon: <Users className="w-4 h-4" />,
    heroHeadline: 'Unblock teams without micro-management',
    ctaText: 'See the lead cockpit',
    point1Title: 'Automated standup pulses',
    point1Desc: 'Pull blockers and daily velocity right from commit and PR signals in real time.',
    point2Title: 'Clear sprint clarity',
    point2Desc: 'Eliminate status meetings by giving the whole squad an uninterrupted focus state.',
  },
  {
    id: 'founders',
    name: 'Founders',
    icon: <Rocket className="w-4 h-4" />,
    heroHeadline: 'From first sketch to final ship',
    ctaText: 'See the founder model',
    point1Title: 'One source of truth',
    point1Desc: 'Pull roadmap, reviews, and launch metrics into a single place so every conversation starts from the same page.',
    point2Title: 'Move fast, stay calm',
    point2Desc: 'Skip context loss to rebuild high tempo planning that respects how small teams actually work day-to-day.',
  },
  {
    id: 'operations',
    name: 'Operations',
    icon: <GitMerge className="w-4 h-4" />,
    heroHeadline: 'Frictionless pipelines and zero downtime',
    ctaText: 'See operations engine',
    point1Title: 'Autonomous deployments',
    point1Desc: 'Route traffic dynamically and failover with zero intervention during peak loads.',
    point2Title: 'Resource orchestration',
    point2Desc: 'Real-time billing alerts and compute optimization that scale down idle instances.',
  },
  {
    id: 'marketers',
    name: 'Marketers',
    icon: <Megaphone className="w-4 h-4" />,
    heroHeadline: 'Launch campaigns at product velocity',
    ctaText: 'See growth toolchain',
    point1Title: 'No-code asset updates',
    point1Desc: 'Deploy announcement banners and SEO-optimized landing pages directly into production.',
    point2Title: 'Live conversion attribution',
    point2Desc: 'Inspect signup funnels and attribution journeys without waiting on engineering data queries.',
  },
];

export interface PersonaWorkflowFeatureProps {
  titlePrefix?: string;
  titleItalic?: string;
  titleSuffix?: string;
  defaultPersonaId?: string;
  onCtaClick?: (persona: PersonaItem) => void;
  className?: string;
}

export const PersonaWorkflowFeature: React.FC<PersonaWorkflowFeatureProps> = ({
  titlePrefix = 'Built to',
  titleItalic = 'power',
  titleSuffix = 'the teams behind great work',
  defaultPersonaId = 'founders',
  onCtaClick,
  className = '',
}) => {
  const [activePersonaId, setActivePersonaId] = useState(defaultPersonaId);
  const activePersona = PERSONA_DATA.find((p) => p.id === activePersonaId) || PERSONA_DATA[2];

  return (
    <section
      className={`w-full rounded-3xl bg-[#08090C] border border-surface/10 text-white p-6 sm:p-12 lg:p-14 shadow-2xl flex flex-col items-center justify-center text-center select-none ${className}`}
    >
      {/* 1. Editorial Serif Title */}
      <h2 className="font-serif text-3xl sm:text-5xl font-normal text-white tracking-tight leading-tight max-w-2xl">
        <span>{titlePrefix} </span>
        <span className="italic font-normal text-slate-100">{titleItalic} </span>
        <span className="block font-sans font-bold text-2xl sm:text-4xl text-slate-100 mt-1">
          {titleSuffix}
        </span>
      </h2>

      {/* 2. Horizontal Persona Tabs Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-1.5 rounded-2xl bg-surface/[0.03] border border-surface/10 max-w-2xl">
        {PERSONA_DATA.map((p) => {
          const isActive = p.id === activePersonaId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActivePersonaId(p.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-surface/15 text-white border border-surface/20 shadow-md scale-105'
                  : 'text-fg-subtle hover:text-slate-200 hover:bg-surface/5 border border-transparent'
              }`}
            >
              {p.icon}
              <span>{p.name}</span>
            </button>
          );
        })}
      </div>

      {/* 3. Detail Content Card */}
      <div className="w-full max-w-3xl mt-8 p-6 sm:p-8 rounded-2xl bg-[#0F1016] border border-surface/10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center text-left">
        {/* Left Side: Headline & Pill Button */}
        <div className="flex flex-col justify-center">
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {activePersona.heroHeadline}
          </h3>

          <button
            type="button"
            onClick={() => onCtaClick?.(activePersona)}
            className="mt-5 inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-surface/10 hover:bg-surface/20 text-white text-xs font-semibold border border-surface/15 transition-all cursor-pointer"
          >
            <span>{activePersona.ctaText}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right Side: 2 Feature Points */}
        <div className="flex flex-col gap-4 border-t md:border-t-0 md:border-l border-surface/10 pt-4 md:pt-0 md:pl-6">
          <div>
            <h4 className="text-sm font-semibold text-white">
              {activePersona.point1Title}
            </h4>
            <p className="mt-1 text-xs text-fg-subtle leading-relaxed font-normal">
              {activePersona.point1Desc}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">
              {activePersona.point2Title}
            </h4>
            <p className="mt-1 text-xs text-fg-subtle leading-relaxed font-normal">
              {activePersona.point2Desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

