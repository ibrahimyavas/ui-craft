// Ported from MyUILibrary (VoiceMessageBubble) onto kit tokens.
import * as React from "react";
import { useState, useEffect } from "react";
import { Play, Pause } from "@/lib/icons";

export interface VoiceMessageItem {
  id: string;
  durationSeconds: number;
  variant: 'light' | 'dark' | 'blue' | 'purple';
  waveform?: number[];
  sender?: string;
  time?: string;
}

export interface VoiceMessageBubbleProps {
  durationSeconds?: number;
  variant?: 'light' | 'dark' | 'blue' | 'purple';
  waveform?: number[];
  isPlaying?: boolean;
  onPlayToggle?: (playing: boolean) => void;
  className?: string;
}

// Generate realistic waveform bar heights
export const generateDefaultWaveform = (count: number = 32): number[] => {
  const heights = [
    0.2, 0.4, 0.7, 0.3, 0.9, 0.5, 0.8, 1.0, 0.6, 0.4, 0.7, 0.9, 0.3, 0.6, 0.8,
    0.5, 0.7, 1.0, 0.8, 0.4, 0.6, 0.9, 0.7, 0.5, 0.3, 0.8, 0.6, 0.9, 0.4, 0.7,
    0.5, 0.3,
  ];
  return heights.slice(0, count);
};

export const VoiceMessageBubble: React.FC<VoiceMessageBubbleProps> = ({
  durationSeconds = 15,
  variant = 'light',
  waveform,
  isPlaying: externalIsPlaying,
  onPlayToggle,
  className = '',
}) => {
  const [internalIsPlaying, setInternalIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [speed] = useState<1 | 1.5 | 2>(1);

  const isPlaying = externalIsPlaying !== undefined ? externalIsPlaying : internalIsPlaying;
  const bars = waveform || generateDefaultWaveform(32);
  const progressRatio = durationSeconds > 0 ? currentTime / durationSeconds : 0;

  // Timer loop when playing
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= durationSeconds) {
            if (externalIsPlaying === undefined) setInternalIsPlaying(false);
            onPlayToggle?.(false);
            return 0;
          }
          return Math.min(durationSeconds, prev + 0.1 * speed);
        });
      }, 100);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, durationSeconds, speed, externalIsPlaying, onPlayToggle]);

  const handleTogglePlay = () => {
    const next = !isPlaying;
    if (externalIsPlaying === undefined) {
      setInternalIsPlaying(next);
    }
    onPlayToggle?.(next);
  };

  const handleBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    setCurrentTime(ratio * durationSeconds);
  };

  const isDark = variant === 'dark';

  return (
    <div
      className={`w-full max-w-sm flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl select-none transition-all shadow-xs ${
        isDark
          ? 'bg-black text-white border border-black'
          : 'bg-surface text-fg border border-line/80 shadow-slate-100 dark:shadow-none'
      } ${className}`}
    >
      {/* 1. Play / Pause Button */}
      <button
        type="button"
        onClick={handleTogglePlay}
        className={`shrink-0 flex items-center justify-center transition-all cursor-pointer active:scale-90 ${
          isDark
            ? 'w-7 h-7 rounded-full bg-surface text-fg hover:bg-line'
            : 'w-7 h-7 rounded-full bg-transparent hover:bg-canvas-subtle text-fg '
        }`}
        title={isPlaying ? 'Durdur' : 'Oynat'}
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5 fill-current" />
        ) : (
          <Play className={`w-3.5 h-3.5 fill-current ${isDark ? 'ml-0.5' : 'ml-0.5 text-fg-body '}`} />
        )}
      </button>

      {/* 2. Waveform Visualizer Bars (Görseldeki Dalga Çizgileri) */}
      <div
        onClick={handleBarClick}
        className="flex-1 flex items-center justify-between gap-0.5 sm:gap-[2px] h-6 cursor-pointer py-1"
        title="Sarmak için tıkla"
      >
        {bars.map((heightFactor, idx) => {
          const barRatio = (idx + 1) / bars.length;
          const isPlayed = barRatio <= progressRatio;

          // Compute height in px (min 4px, max 20px)
          const barHeight = Math.max(4, Math.round(heightFactor * 18));

          return (
            <span
              key={idx}
              style={{ height: `${barHeight}px` }}
              className={`w-[2.5px] rounded-full transition-colors duration-150 ${
                isDark
                  ? isPlayed
                    ? 'bg-surface'
                    : 'bg-fg-body'
                  : isPlayed
                  ? 'bg-blue-600 dark:bg-blue-400'
                  : 'bg-fg-subtle '
              }`}
            />
          );
        })}
      </div>

      {/* 3. Duration Label: "15s" (Görseldeki Süre) */}
      <div className="shrink-0 text-right min-w-[24px]">
        <span
          className={`font-sans text-[11px] font-medium tracking-tight ${
            isDark ? 'text-white' : 'text-fg-body '
          }`}
        >
          {isPlaying ? `${Math.ceil(currentTime)}s` : `${durationSeconds}s`}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// Voice Message Bubble Demo (Görseldeki Birebir 4 Mesajlık Liste)
// ============================================================================
export interface VoiceMessageBubbleDemoProps {
  title?: string;
  items?: VoiceMessageItem[];
  className?: string;
}

export const DEFAULT_VOICE_MESSAGES: VoiceMessageItem[] = [
  { id: '1', durationSeconds: 15, variant: 'light' },
  { id: '2', durationSeconds: 18, variant: 'dark' },
  { id: '3', durationSeconds: 28, variant: 'light' },
  { id: '4', durationSeconds: 12, variant: 'dark' },
];

export const VoiceMessageBubbleDemo: React.FC<VoiceMessageBubbleDemoProps> = ({
  title = 'Voice Message Bubble Demo',
  items = DEFAULT_VOICE_MESSAGES,
  className = '',
}) => {
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handleToggle = (id: string, playing: boolean) => {
    setPlayingId(playing ? id : null);
  };

  return (
    <div className={`w-full max-w-md mx-auto flex flex-col items-center py-8 px-4 ${className}`}>
      {/* Title (Görseldeki Başlık) */}
      {title && (
        <h3 className="text-base sm:text-lg font-bold text-fg mb-6 text-center tracking-tight">
          {title}
        </h3>
      )}

      {/* 4 Voice Bubbles Stack */}
      <div className="w-full flex flex-col items-center space-y-3">
        {items.map((msg) => (
          <VoiceMessageBubble
            key={msg.id}
            durationSeconds={msg.durationSeconds}
            variant={msg.variant}
            waveform={msg.waveform}
            isPlaying={playingId === msg.id}
            onPlayToggle={(playing) => handleToggle(msg.id, playing)}
          />
        ))}
      </div>
    </div>
  );
};

