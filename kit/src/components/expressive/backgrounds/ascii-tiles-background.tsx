// Ported from MyUILibrary (AsciiTilesBackground) onto kit tokens.
import * as React from "react";
import { useEffect, useRef } from "react";
import { AsciiTilesProps } from "@/components/expressive/backgrounds/backgrounds.types";

export const AsciiTilesBackground: React.FC<AsciiTilesProps> = ({
  tileSize = 72,
  speed = 1,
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

      // Deep pitch black background
      ctx.fillStyle = '#05070A';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cols = Math.ceil(canvas.width / tileSize) + 2;
      const rows = Math.ceil(canvas.height / tileSize) + 2;
      const padding = 6;
      const innerSize = tileSize - padding;

      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * tileSize;
          const y = j * tileSize;

          // Distance to mouse & wave offset
          const distToMouse = Math.hypot(x + tileSize / 2 - mouseX, y + tileSize / 2 - mouseY);
          const mouseFactor = Math.max(0, 1 - distToMouse / 220);

          const wave = Math.sin(i * 0.4 + j * 0.4 + time) * 0.5 + 0.5;
          const brightness = Math.min(1, wave * 0.4 + mouseFactor * 0.7);

          // 1. Beveled Tile Shadow & Base
          ctx.fillStyle = '#080C14';
          ctx.fillRect(x + padding / 2, y + padding / 2, innerSize, innerSize);

          // 2. Beveled Edge Highlight (Iridescent / Chromatic Aberration Rim)
          const grad = ctx.createLinearGradient(x, y, x + innerSize, y + innerSize);
          if (brightness > 0.45) {
            grad.addColorStop(0, `rgba(255, 100, 150, ${brightness * 0.6})`);
            grad.addColorStop(0.5, `rgba(100, 220, 255, ${brightness * 0.7})`);
            grad.addColorStop(1, `rgba(255, 220, 100, ${brightness * 0.5})`);
          } else {
            grad.addColorStop(0, `rgba(255, 255, 255, ${0.08 + brightness * 0.15})`);
            grad.addColorStop(1, `rgba(0, 0, 0, 0.4)`);
          }

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.strokeRect(x + padding / 2, y + padding / 2, innerSize, innerSize);

          // 3. Inner ASCII / Dot Grid Texture
          ctx.fillStyle = `rgba(255, 255, 255, ${0.05 + brightness * 0.35})`;
          const subStep = 8;
          for (let sx = 8; sx < innerSize - 8; sx += subStep) {
            for (let sy = 8; sy < innerSize - 8; sy += subStep) {
              const dotWave = Math.sin(sx * 0.2 + sy * 0.2 + time * 2);
              if (dotWave > 0.2 || brightness > 0.6) {
                ctx.fillRect(x + padding / 2 + sx, y + padding / 2 + sy, 1.5, 1.5);
              }
            }
          }
        }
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
  }, [tileSize, speed, interactive]);

  return (
    <div className={`relative overflow-hidden w-full h-full min-h-[350px] ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block pointer-events-none"
        style={{ opacity }}
      />
      {children && <div className="relative z-10 w-full h-full">{children}</div>}
    </div>
  );
};

