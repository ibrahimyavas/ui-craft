// Ported from MyUILibrary (VortexBackground) onto kit tokens.
import * as React from "react";
import { useEffect, useRef } from "react";
import { VortexProps } from "@/components/expressive/backgrounds/backgrounds.types";

export const VortexBackground: React.FC<VortexProps> = ({
  speed = 1,
  ringCount = 36,
  pointsPerRing = 72,
  color = '#ffffff',
  depth = 320,
  interactive = true,
  opacity = 1,
  className = '',
  children,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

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
        x: (e.clientX - rect.left - canvas.width / 2) * 0.002,
        y: (e.clientY - rect.top - canvas.height / 2) * 0.002,
      };
    };

    if (interactive) {
      canvas.parentElement?.addEventListener('mousemove', handleMouseMove);
    }

    const render = () => {
      time += 0.015 * speed;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Deep void black
      ctx.fillStyle = '#030407';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2 + 30; // tilted perspective
      const fov = 420;

      const tiltX = 1.15 + mouseRef.current.y;

      for (let r = 0; r < ringCount; r++) {
        // Funnel shape: radius grows quadratically with height
        const zNorm = r / ringCount; // 0 (bottom funnel hole) to 1 (outer rim)
        const ringZ = (zNorm - 0.5) * depth;
        const baseRadius = 35 + Math.pow(zNorm, 1.8) * 380;

        // Spiral rotation angle per ring
        const ringAngleOffset = (1 - zNorm) * 3.2 + time * (1.2 - zNorm * 0.8);

        ctx.beginPath();

        for (let p = 0; p < pointsPerRing; p++) {
          const theta = (p / pointsPerRing) * Math.PI * 2 + ringAngleOffset;

          // 3D Point Coordinates
          let x3d = Math.cos(theta) * baseRadius;
          let y3d = Math.sin(theta) * (baseRadius * 0.42); // perspective ellipse
          let z3d = ringZ + (Math.sin(theta * 3 + time) * 8);

          // 3D Tilt Pitch Rotation
          const cosTx = Math.cos(tiltX);
          const sinTx = Math.sin(tiltX);
          const yRot = y3d * cosTx - z3d * sinTx;
          const zRot = y3d * sinTx + z3d * cosTx;

          // Perspective Projection
          const scale = fov / (fov + zRot + 200);
          const projX = cx + x3d * scale;
          const projY = cy + yRot * scale;

          const pointAlpha = Math.min(1, Math.max(0.05, (zNorm * 0.75 + 0.1) * scale));

          // Draw micro point
          ctx.fillStyle = `rgba(240, 245, 255, ${pointAlpha})`;
          const size = Math.max(0.8, 1.4 * scale);
          ctx.fillRect(projX - size / 2, projY - size / 2, size, size);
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
  }, [speed, ringCount, pointsPerRing, color, depth, interactive]);

  return (
    <div className={`relative overflow-hidden w-full h-full min-h-[350px] bg-[#030407] ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block pointer-events-none"
        style={{ opacity }}
      />
      {children && <div className="relative z-10 w-full h-full">{children}</div>}
    </div>
  );
};

