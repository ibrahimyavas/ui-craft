// Ported from MyUILibrary (VerifiedRingAvatar) onto kit tokens.
import * as React from "react";
import { Check,  Clock, Minus } from "@/lib/icons";

export type AvatarRingColor =
  | 'teal'
  | 'blue'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'purple';

export type AvatarBadgeType = 'check' | 'online' | 'busy' | 'away';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export interface VerifiedRingAvatarProps {
  avatarUrl?: string;
  name?: string;
  size?: AvatarSize;
  ringColor?: AvatarRingColor;
  badgeType?: AvatarBadgeType;
  showBadge?: boolean;
  statusText?: string;
  className?: string;
}

export const VerifiedRingAvatar: React.FC<VerifiedRingAvatarProps> = ({
  // Görseldeki sevimli 3D karakter veya yüksek kaliteli profil
  avatarUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  name = 'Verified User',
  size = 'lg', // Görseldeki oran
  ringColor = 'teal', // Görseldeki turkuaz/teal halka
  badgeType = 'check', // Görseldeki onay tik ikonu
  showBadge = true,
  statusText,
  className = '',
}) => {
  const sizeConfig = {
    sm: {
      avatar: 'w-10 h-10',
      ring: 'border-2',
      badge: 'w-3.5 h-3.5 -bottom-0.5 -right-0.5',
      iconSize: 'w-2 h-2',
    },
    md: {
      avatar: 'w-14 h-14',
      ring: 'border-[3px]',
      badge: 'w-4.5 h-4.5 -bottom-1 -right-1',
      iconSize: 'w-2.5 h-2.5',
    },
    lg: {
      avatar: 'w-20 h-20', // Görseldeki belirgin büyük boyut
      ring: 'border-[3.5px]',
      badge: 'w-6 h-6 -bottom-1 -right-1',
      iconSize: 'w-3.5 h-3.5',
    },
    xl: {
      avatar: 'w-28 h-28',
      ring: 'border-4',
      badge: 'w-8 h-8 -bottom-1.5 -right-1.5',
      iconSize: 'w-4.5 h-4.5',
    },
  }[size];

  const colorConfig = {
    teal: {
      ring: 'border-[#00B4D8] dark:border-[#00B4D8]', // Canlı turkuaz halka (görseldeki)
      badgeBg: 'bg-[#00B4D8]',
      text: 'text-[#00B4D8]',
    },
    emerald: {
      ring: 'border-emerald-500 dark:border-emerald-400',
      badgeBg: 'bg-emerald-500',
      text: 'text-emerald-500',
    },
    blue: {
      ring: 'border-blue-500 dark:border-blue-400',
      badgeBg: 'bg-blue-500',
      text: 'text-blue-500',
    },
    amber: {
      ring: 'border-amber-500 dark:border-amber-400',
      badgeBg: 'bg-amber-500',
      text: 'text-amber-500',
    },
    rose: {
      ring: 'border-rose-500 dark:border-rose-400',
      badgeBg: 'bg-rose-500',
      text: 'text-rose-500',
    },
    purple: {
      ring: 'border-purple-500 dark:border-purple-400',
      badgeBg: 'bg-purple-500',
      text: 'text-purple-500',
    },
  }[ringColor];

  return (
    <div className={`inline-flex flex-col items-center gap-2 select-none ${className}`}>
      {/* Outer Ring & Avatar Container */}
      <div className="relative inline-block">
        {/* Ring Wrapper */}
        <div
          className={`rounded-full p-0.5 ${sizeConfig.ring} ${colorConfig.ring} transition-all duration-300 shadow-xs`}
        >
          {/* Avatar Image */}
          <img
            src={avatarUrl}
            alt={name}
            className={`${sizeConfig.avatar} rounded-full object-cover bg-canvas-subtle `}
          />
        </div>

        {/* Status / Verified Badge at Bottom-Right matching user screenshot */}
        {showBadge && (
          <div
            className={`absolute ${sizeConfig.badge} ${colorConfig.badgeBg} text-white rounded-full flex items-center justify-center ring-2 ring-surface shadow-md`}
          >
            {badgeType === 'check' && (
              <Check className={`${sizeConfig.iconSize} stroke-[3]`} />
            )}
            {badgeType === 'online' && (
              <span className="w-1.5 h-1.5 rounded-full bg-surface" />
            )}
            {badgeType === 'busy' && (
              <Minus className={`${sizeConfig.iconSize} stroke-[3]`} />
            )}
            {badgeType === 'away' && (
              <Clock className={`${sizeConfig.iconSize} stroke-[2.5]`} />
            )}
          </div>
        )}
      </div>

      {/* Optional Status/Name Text */}
      {statusText && (
        <span className="text-xs font-semibold text-fg ">
          {statusText}
        </span>
      )}
    </div>
  );
};

