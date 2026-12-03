// Ported from MyUILibrary (PastelSunsetMeshBackground) onto kit tokens.
import * as React from "react";
import { useState, useRef } from "react";
import { PastelSunsetMeshProps } from "@/components/expressive/backgrounds/backgrounds.types";

export const PastelSunsetMeshBackground: React.FC<PastelSunsetMeshProps> = ({
  leftColor = '#dcfce7', // Pastel mint/lime green (green-100/emerald-100)
  middleColor = '#fefce8', // Cream ivory (yellow-50)
  rightColor = '#fed7aa', // Peach apricot amber (orange-200)
  animated = true,
  interactive = true,
  flowSpeed: _flowSpeed = 1,
  opacity = 1,
  className = '',
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setMouseOffset({ x, y });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative w-full h-full min-h-[300px] overflow-hidden select-none ${className}`}
      style={{ opacity }}
    >
      {/* 1. Base Multi-Stop Linear Gradient */}
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out"
        style={{
          background: `linear-gradient(90deg, ${leftColor} 0%, ${middleColor} 50%, ${rightColor} 100%)`,
          transform: `scale(1.05) translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
        }}
      />

      {/* 2. Left Ambient Mint Blob */}
      <div
        className={`absolute -top-20 -left-20 w-[450px] h-[450px] rounded-full blur-3xl mix-blend-multiply opacity-60 pointer-events-none ${
          animated ? 'animate-pastel-blob-1' : ''
        }`}
        style={{
          backgroundColor: leftColor,
        }}
      />

      {/* 3. Right Ambient Peach Blob */}
      <div
        className={`absolute -bottom-20 -right-20 w-[450px] h-[450px] rounded-full blur-3xl mix-blend-multiply opacity-70 pointer-events-none ${
          animated ? 'animate-pastel-blob-2' : ''
        }`}
        style={{
          backgroundColor: rightColor,
        }}
      />

      {/* 4. Center Softening Layer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(255, 255, 255, 0.4) 0%, transparent 80%)`,
        }}
      />

      {/* Content Slot */}
      {children && <div className="relative z-10 w-full h-full">{children}</div>}

      <style>{`
        @keyframes pastel-blob-1 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(30px, 20px) scale(1.08); }
        }
        @keyframes pastel-blob-2 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-30px, -20px) scale(1.06); }
        }
        .animate-pastel-blob-1 {
          animation: pastel-blob-1 12s ease-in-out infinite;
        }
        .animate-pastel-blob-2 {
          animation: pastel-blob-2 14s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

