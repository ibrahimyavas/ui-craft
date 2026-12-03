// Ported from MyUILibrary (WarpTwisterBackground) onto kit tokens.
import * as React from "react";
import { useEffect, useRef } from "react";
import { WarpTwisterProps } from "@/components/expressive/backgrounds/backgrounds.types";

export const WarpTwisterBackground: React.FC<WarpTwisterProps> = ({
  speed = 1,
  streakCount = 65,
  twistStrength = 1.4,
  coreColor = '#3b0764',
  interactive = true,
  opacity = 1,
  className = '',
  children,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });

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
        x: (e.clientX - rect.left) / canvas.width,
        y: (e.clientY - rect.top) / canvas.height,
      };
    };

    if (interactive) {
      canvas.parentElement?.addEventListener('mousemove', handleMouseMove);
    }

    const render = () => {
      time += 0.01 * speed;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;
      const cy = h / 2;

      // Deep dark obsidian background
      ctx.fillStyle = '#050409';
      ctx.fillRect(0, 0, w, h);

      // Central dark purple ambient glow
      const radialGlow = ctx.createRadialGradient(w / 2, cy, 10, w / 2, cy, w * 0.45);
      radialGlow.addColorStop(0, 'rgba(88, 28, 135, 0.22)');
      radialGlow.addColorStop(0.5, 'rgba(30, 10, 60, 0.12)');
      radialGlow.addColorStop(1, 'rgba(5, 4, 9, 0)');
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      const mouseOffset = (mouseRef.current.x - 0.5) * 60;

      // Draw twisted kinetic warp streaks
      for (let i = 0; i < streakCount; i++) {
        const norm = i / streakCount;
        const streakPhase = norm * Math.PI * 2 + time * 0.8;
        const yStart = (norm - 0.5) * h * 1.6 + cy;

        ctx.beginPath();
        ctx.moveTo(0, yStart);

        for (let x = 0; x <= w; x += 12) {
          const nx = (x / w) - 0.5; // -0.5 to 0.5
          
          // Hourglass twist pinching towards center
          const pinch = Math.cos(nx * Math.PI); // 1 at center, 0 at edges
          const twist = Math.sin(nx * 4.0 * twistStrength + streakPhase) * (50 * pinch);
          const mousePerturb = Math.sin(x * 0.02 + time) * (mouseOffset * pinch * 0.4);

          const y = yStart + twist + mousePerturb;
          ctx.lineTo(x, y);
        }

        const alpha = Math.max(0.04, Math.min(0.28, Math.sin(norm * Math.PI + time) * 0.35));
        
        // Subtle violet / indigo / silver streak colors
        if (i % 3 === 0) {
          ctx.strokeStyle = `rgba(192, 132, 252, ${alpha * 0.85})`; // Lavender
        } else if (i % 3 === 1) {
          ctx.strokeStyle = `rgba(99, 102, 241, ${alpha * 0.65})`; // Indigo
        } else {
          ctx.strokeStyle = `rgba(226, 232, 240, ${alpha * 0.5})`; // Silver
        }

        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      ctx.restore();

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
  }, [speed, streakCount, twistStrength, coreColor, interactive]);

  return (
    <div className={`relative overflow-hidden w-full h-full min-h-[350px] bg-[#050409] ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block pointer-events-none"
        style={{ opacity }}
      />
      {children && <div className="relative z-10 w-full h-full">{children}</div>}
    </div>
  );
};

