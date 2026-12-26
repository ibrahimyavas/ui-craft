// Ported from MyUILibrary (MosaicBackground) onto kit tokens.
import * as React from "react";
import { useEffect, useRef } from "react";
import { MosaicProps } from "@/components/expressive/backgrounds/backgrounds.types";

export const MosaicBackground: React.FC<MosaicProps> = ({
  speed = 1,
  pixelSize = 4,
  columnWidth = 24,
  colorMode = 'silver-chroma',
  gridOpacity = 0.35,
  interactive = true,
  opacity = 1,
  className = '',
  children,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    if (interactive) {
      canvas.parentElement?.addEventListener('mousemove', handleMouseMove);
    }

    const render = () => {
      time += 0.015 * speed;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;

      // Deep Void Black Base
      ctx.fillStyle = '#040508';
      ctx.fillRect(0, 0, w, h);

      const pSize = Math.max(2, pixelSize);
      const colW = Math.max(12, columnWidth);
      const numCols = Math.ceil(w / colW) + 1;
      const numRows = Math.ceil(h / pSize) + 1;

      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      // Render vertical fluted mosaic columns
      for (let c = 0; c < numCols; c++) {
        const colX = c * colW;
        
        // Horizontal wave progression across columns
        const colPhase = c * 0.28 + time;
        const waveCenterY = (h * 0.5) + Math.sin(colPhase) * (h * 0.28) + Math.cos(colPhase * 0.7) * (h * 0.12);
        const waveSpread = h * (0.22 + Math.sin(colPhase * 1.3) * 0.08);

        // Distance from mouse to column
        const distToMouseX = Math.abs(colX + colW / 2 - mouseX);
        const mouseBoost = Math.max(0, 1 - distToMouseX / 160);

        for (let r = 0; r < numRows; r++) {
          const pixelY = r * pSize;
          const distFromCenterY = Math.abs(pixelY - (waveCenterY + (mouseY - h / 2) * mouseBoost * 0.4));

          // Gaussian bell curve light intensity
          let intensity = Math.exp(-Math.pow(distFromCenterY / waveSpread, 2));

          // Secondary ambient light reflections seen in screenshot
          const secondaryWave = Math.sin(pixelY * 0.015 + colPhase * 0.8);
          if (secondaryWave > 0.4) {
            intensity += (secondaryWave - 0.4) * 0.25;
          }

          intensity = Math.min(1, Math.max(0, intensity + mouseBoost * 0.3));

          if (intensity > 0.02) {
            let fillStyle: string;

            if (colorMode === 'bronze-amber') {
              const rCol = Math.min(255, Math.floor(255 * intensity * 1.1));
              const gCol = Math.min(255, Math.floor(180 * intensity * 0.9));
              const bCol = Math.min(255, Math.floor(100 * intensity * 0.7));
              fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${intensity * 0.95})`;
            } else if (colorMode === 'neon-cyan') {
              const rCol = Math.min(255, Math.floor(100 * intensity * 0.7));
              const gCol = Math.min(255, Math.floor(230 * intensity));
              const bCol = Math.min(255, Math.floor(255 * intensity * 1.1));
              fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${intensity * 0.95})`;
            } else if (colorMode === 'monochrome') {
              const val = Math.min(255, Math.floor(245 * intensity));
              fillStyle = `rgba(${val}, ${val}, ${val}, ${intensity * 0.95})`;
            } else {
              // 'silver-chroma' - matching screenshot: White/Silver with warm bronze/amber edge fringe
              const isPeak = intensity > 0.75;
              if (isPeak) {
                fillStyle = `rgba(250, 252, 255, ${intensity})`;
              } else if (intensity > 0.4) {
                // Silver body
                fillStyle = `rgba(200, 210, 230, ${intensity * 0.9})`;
              } else {
                // Subtle warm chromatic rim
                fillStyle = `rgba(165, 140, 120, ${intensity * 0.8})`;
              }
            }

            ctx.fillStyle = fillStyle;
            // Draw pixel with 0.5px margin to maintain discrete mosaic grid feel
            ctx.fillRect(colX, pixelY, colW - 1.5, pSize - 0.8);
          }
        }

        // Draw vertical column divider line
        ctx.strokeStyle = `rgba(0, 0, 0, 0.75)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(colX + colW - 0.75, 0);
        ctx.lineTo(colX + colW - 0.75, h);
        ctx.stroke();
      }

      // Fine horizontal micro-pixel grid overlay
      if (gridOpacity > 0) {
        ctx.strokeStyle = `rgba(0, 0, 0, ${gridOpacity})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        for (let y = 0; y < h; y += pSize) {
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
        }
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (interactive) {
        canvas.parentElement?.removeEventListener('mousemove', handleMouseMove);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [speed, pixelSize, columnWidth, colorMode, gridOpacity, interactive]);

  return (
    <div className={`relative overflow-hidden w-full h-full min-h-[350px] bg-[#040508] ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block pointer-events-none"
        style={{ opacity }}
      />
      {children && <div className="relative z-10 w-full h-full">{children}</div>}
    </div>
  );
};

