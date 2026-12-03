// Ported from MyUILibrary (WatercolorBackground) onto kit tokens.
import * as React from "react";
import { useEffect, useRef } from "react";
import { WatercolorProps } from "@/components/expressive/backgrounds/backgrounds.types";

export const WatercolorBackground: React.FC<WatercolorProps> = ({
  speed = 1,
  turbulence = 1.2,
  contrast = 1.4,
  inverted = false,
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

    const scale = 4; // Downscaled procedural canvas for fluid 60FPS noise calculation

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = Math.floor(parent.clientWidth / scale);
        canvas.height = Math.floor(parent.clientHeight / scale);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / canvas.clientWidth,
        y: (e.clientY - rect.top) / canvas.clientHeight,
      };
    };

    if (interactive) {
      canvas.parentElement?.addEventListener('mousemove', handleMouseMove);
    }

    // 2D Simplex / Sine Noise Generator
    const noise2D = (x: number, y: number) => {
      return (
        Math.sin(x * 1.5 + Math.cos(y * 1.2)) *
        Math.cos(y * 1.4 - Math.sin(x * 0.9))
      );
    };

    // Domain Warped Fractal Brownian Motion (FBM) for realistic billowing ink/smoke
    const fbm = (x: number, y: number, t: number) => {
      const qx = noise2D(x + t * 0.3, y + t * 0.2);
      const qy = noise2D(x + 5.2, y + 1.3 + t * 0.25);

      const rx = noise2D(x + 4.0 * qx + 1.7 + t * 0.15, y + 4.0 * qy + 9.2);
      const ry = noise2D(x + 4.0 * qx + 8.3, y + 4.0 * qy + 2.8 + t * 0.18);

      return noise2D(x + 4.0 * rx * turbulence, y + 4.0 * ry * turbulence);
    };

    const render = () => {
      time += 0.008 * speed;

      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) return;

      const imgData = ctx.createImageData(w, h);
      const buf = new Uint32Array(imgData.data.buffer);

      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      for (let y = 0; y < h; y++) {
        const ny = (y / h) * 3.0;
        for (let x = 0; x < w; x++) {
          const nx = (x / w) * 3.0;

          // Mouse perturbation in ink field
          const distToMouse = Math.hypot(x / w - mouseX, y / h - mouseY);
          const mouseWarp = distToMouse < 0.3 ? (1 - distToMouse / 0.3) * 0.4 : 0;

          let val = fbm(nx + mouseWarp, ny, time); // -1 .. 1

          // Normalize to 0 .. 1 & Apply Contrast S-curve
          val = (val + 1) * 0.5;
          val = Math.pow(val, contrast);
          val = Math.max(0, Math.min(1, val));

          let byteVal = Math.floor(val * 255);
          if (inverted) {
            byteVal = 255 - byteVal;
          }

          // 32-bit ABGR format
          buf[y * w + x] =
            (255 << 24) |
            (byteVal << 16) |
            (byteVal << 8) |
            byteVal;
        }
      }

      ctx.putImageData(imgData, 0, 0);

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
  }, [speed, turbulence, contrast, inverted, interactive]);

  return (
    <div className={`relative overflow-hidden w-full h-full min-h-[350px] bg-black ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block transform-gpu scale-[1.02] pointer-events-none"
        style={{
          opacity,
          filter: 'blur(1.5px)', // Soft organic dispersion finish
        }}
      />
      {children && <div className="relative z-10 w-full h-full">{children}</div>}
    </div>
  );
};

