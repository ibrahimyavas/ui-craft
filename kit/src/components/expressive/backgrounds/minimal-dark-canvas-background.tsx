// Ported from MyUILibrary (MinimalDarkCanvasBackground) onto kit tokens.
import * as React from "react";
import { useState, useRef } from "react";
import { MinimalDarkCanvasProps } from "@/components/expressive/backgrounds/backgrounds.types";
import { useTheme } from "@/lib/kit-config";

export const MinimalDarkCanvasBackground: React.FC<MinimalDarkCanvasProps> = ({
  tint = 'charcoal',
  showNoise = true,
  showFlashlight = true,
  interactive = true,
  opacity = 1,
  className = '',
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  let isDark = true;
  try {
    const themeCtx = useTheme();
    isDark = themeCtx.theme === 'dark';
  } catch {}

  const getBackgroundColor = () => {
    switch (tint) {
      case 'pure-black':
        return 'bg-line ';
      case 'charcoal':
        return 'bg-canvas-subtle ';
      case 'deep-navy':
        return 'bg-canvas-subtle ';
      case 'dark-slate':
        return 'bg-canvas-subtle ';
      default:
        return 'bg-canvas-subtle ';
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !showFlashlight || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full h-full min-h-[300px] overflow-hidden ${getBackgroundColor()} transition-colors duration-500 ${className}`}
      style={{ opacity }}
    >
      {/* Subtle Noise Texture Overlay */}
      {showNoise && (
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      )}

      {/* Interactive Ambient Flashlight Glow */}
      {showFlashlight && isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, ${
              isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'
            }, transparent 80%)`,
          }}
        />
      )}

      {/* Content slot */}
      {children && <div className="relative z-10 w-full h-full">{children}</div>}
    </div>
  );
};

