// Ported from MyUILibrary (DeveloperSocialProfileCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  MapPin,
  Heart,
  Camera,
  Briefcase,
  MessageSquare,
  Check } from "@/lib/icons";

export interface DeveloperSocialProfileCardProps {
  name?: string;
  roleBadge?: string;
  tagline?: string;
  metaInfo?: string;
  followers?: string;
  following?: string;
  avatarUrl?: string;
  bannerGradient?: string;
  aboutText?: string;
  location?: string;
  skills?: string[];
  experienceRole?: string;
  experienceCompany?: string;
  experiencePeriod?: string;
  onFollowToggle?: (isFollowing: boolean) => void;
  onMessage?: () => void;
  className?: string;
}

export const DeveloperSocialProfileCard: React.FC<DeveloperSocialProfileCardProps> = ({
  name = 'Alex Rivera',
  roleBadge = 'Full Stack Developer',
  tagline = 'Specialise in React, Node.js, and building scalable web applications',
  metaInfo = '@techhive · Full Stack Developer · Joined Jul 2020',
  followers = '12,309',
  following = '378',
  avatarUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
  bannerGradient = 'from-purple-600 via-indigo-600 to-violet-700',
  aboutText = "I'm Alex Rivera, a Full Stack Developer passionate about building fast, scalable, and user-friendly web applications. I love solving complex technical challenges and creating elegant solutions through clean code. Always learning to explore new frameworks and technologies to build products that make a difference.",
  location = 'San Francisco, CA',
  skills = ['React', 'TypeScript', 'Node.js', 'TailwindCSS', 'git'],
  experienceRole = 'Senior Full Stack Developer',
  experienceCompany = 'TechHive Solutions · Full-time',
  experiencePeriod = 'Jan 2022 - Present · 2 yrs 7 mos',
  onFollowToggle,
  onMessage,
  className = '',
}) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'posts' | 'comments' | 'images'>('profile');

  const handleFollowClick = () => {
    const nextState = !isFollowing;
    setIsFollowing(nextState);
    onFollowToggle?.(nextState);
  };

  return (
    <div
      className={`w-full max-w-xl mx-auto rounded-3xl bg-[#0D0E12] border border-surface/10 text-white overflow-hidden shadow-2xl transition-all select-none ${className}`}
    >
      {/* 1. Top Banner */}
      <div className={`relative w-full h-36 sm:h-44 bg-gradient-to-r ${bannerGradient} overflow-hidden`}>
        {/* Subtle decorative curved waves in banner */}
        <div className="absolute inset-0 opacity-25">
          <svg className="w-full h-full" viewBox="0 0 500 150" preserveAspectRatio="none">
            <path
              d="M0.00,49.98 C150.00,150.00 349.81,-50.00 500.00,49.98 L500.00,150.00 L0.00,150.00 Z"
              fill="rgba(255,255,255,0.4)"
            />
          </svg>
        </div>

        {/* Banner Edit / Camera Icon Button */}
        <button
          type="button"
          title="Change banner"
          className="absolute top-3 right-3 p-2 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md border border-surface/15 text-white/80 hover:text-white transition-all cursor-pointer"
        >
          <Camera className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 2. Profile Header (Avatar + Stats & Actions) */}
      <div className="px-5 sm:px-7 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-14 sm:-mt-16 mb-4">
          {/* Avatar with thick ring */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full ring-4 ring-[#0D0E12] overflow-hidden bg-inverse shadow-xl shrink-0">
            <img
              src={avatarUrl}
              alt={name}
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback monogram if image fails
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-inverse flex items-center justify-center text-lg font-bold text-fg-subtle -z-10">
              {name.charAt(0)}
            </div>
          </div>

          {/* Stats & Follow / Message Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 self-start sm:self-end">
            {/* Followers / Following Counter */}
            <div className="flex items-center gap-4 text-left">
              <div>
                <span className="block text-sm sm:text-base font-bold text-white tracking-tight leading-none">
                  {followers}
                </span>
                <span className="text-[10px] sm:text-[11px] text-fg-subtle font-medium">
                  Followers
                </span>
              </div>
              <div className="w-[1px] h-6 bg-surface/10" />
              <div>
                <span className="block text-sm sm:text-base font-bold text-white tracking-tight leading-none">
                  {following}
                </span>
                <span className="text-[10px] sm:text-[11px] text-fg-subtle font-medium">
                  Following
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleFollowClick}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 shadow-md ${
                  isFollowing
                    ? 'bg-surface/10 hover:bg-surface/15 text-white border border-surface/20'
                    : 'bg-blue-600 hover:bg-blue-500 active:scale-95 text-white'
                }`}
              >
                {isFollowing ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>Following</span>
                  </>
                ) : (
                  <span>Follow</span>
                )}
              </button>

              <button
                type="button"
                onClick={onMessage}
                className="px-4 py-2 rounded-full bg-surface/[0.05] hover:bg-surface/[0.1] border border-surface/15 text-white text-xs font-medium transition-all cursor-pointer"
              >
                Message
              </button>

              <button
                type="button"
                onClick={() => setIsLiked(!isLiked)}
                className={`p-2 rounded-full border transition-all cursor-pointer ${
                  isLiked
                    ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                    : 'bg-surface/[0.05] hover:bg-surface/[0.1] border-surface/15 text-fg-subtle hover:text-white'
                }`}
                title="Save Profile"
              >
                <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* 3. Name, Role Badge, Tagline & Meta Info */}
        <div className="text-left mt-2">
          <div className="flex items-center gap-2.5 flex-wrap mb-1.5">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              {name}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-[10px] font-semibold tracking-wide">
              {roleBadge}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-fg-subtle font-normal leading-relaxed mb-2 max-w-lg">
            {tagline}
          </p>

          <p className="text-[11px] text-fg-subtle font-mono tracking-wide">
            {metaInfo}
          </p>
        </div>

        {/* 4. Tab Navigation */}
        <div className="flex items-center gap-6 mt-6 border-b border-surface/10 text-xs font-medium">
          {(['profile', 'posts', 'comments', 'images'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`pb-3 capitalize transition-all relative cursor-pointer ${
                activeTab === tab
                  ? 'text-white font-semibold'
                  : 'text-fg-subtle hover:text-slate-200'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* 5. Tab Content Sections */}
        {activeTab === 'profile' && (
          <div className="mt-5 space-y-4 text-left">
            {/* About Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-surface/[0.02] border border-surface/5 hover:border-surface/10 transition-all">
              <h3 className="text-xs font-semibold text-white mb-2 flex items-center gap-1.5">
                <span>About</span>
                <span>👋</span>
              </h3>
              <p className="text-xs text-fg-subtle leading-relaxed font-normal">
                {aboutText}
              </p>
            </div>

            {/* Two-Column Info Cards: Location + Social Media */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Location Card */}
              <div className="p-4 rounded-2xl bg-surface/[0.02] border border-surface/5 flex flex-col justify-center">
                <span className="text-[11px] text-fg-subtle mb-1.5 font-medium flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-fg-subtle" />
                  Location
                </span>
                <span className="text-xs font-semibold text-white">
                  📍 {location}
                </span>
              </div>

              {/* Social Media Accounts */}
              <div className="p-4 rounded-2xl bg-surface/[0.02] border border-surface/5 flex flex-col justify-center">
                <span className="text-[11px] text-fg-subtle mb-2 font-medium">
                  Social Media Accounts
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href="#twitter"
                    title="Twitter / X"
                    className="w-7 h-7 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href="#github"
                    title="GitHub"
                    className="w-7 h-7 rounded-full bg-surface/10 text-white border border-surface/20 flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </a>
                  <a
                    href="#linkedin"
                    title="LinkedIn"
                    className="w-7 h-7 rounded-full bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25a1.62 1.62 0 1 0 1.62 1.62c0-.9-.73-1.62-1.62-1.62z" />
                    </svg>
                  </a>
                  <a
                    href="#discord"
                    title="Discord"
                    className="w-7 h-7 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Skills Card */}
            <div className="p-4 rounded-2xl bg-surface/[0.02] border border-surface/5">
              <h3 className="text-xs font-semibold text-white mb-2.5">
                Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-surface/[0.04] border border-surface/10 text-[11px] font-medium text-fg-subtle hover:text-white hover:border-surface/20 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience Card */}
            <div className="p-4 rounded-2xl bg-surface/[0.02] border border-surface/5">
              <h3 className="text-xs font-semibold text-white mb-3">
                Experience
              </h3>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-400 shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">
                    {experienceRole}
                  </h4>
                  <p className="text-[11px] text-fg-subtle font-medium">
                    {experienceCompany}
                  </p>
                  <p className="text-[10px] text-fg-subtle font-mono mt-0.5">
                    {experiencePeriod}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab !== 'profile' && (
          <div className="py-12 text-center text-xs text-fg-subtle">
            No {activeTab} yet.
          </div>
        )}
      </div>
    </div>
  );
};

// Convenient Export Alias matching image label
export const Profile2 = DeveloperSocialProfileCard;
