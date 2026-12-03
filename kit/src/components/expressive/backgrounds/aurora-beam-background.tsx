// Ported from MyUILibrary (AuroraBeamBackground) onto kit tokens.
import * as React from "react";
import { useEffect, useRef } from "react";
import { AuroraBeamProps } from "@/components/expressive/backgrounds/backgrounds.types";

export const AuroraBeamBackground: React.FC<AuroraBeamProps> = ({
  speed = 1,
  beamCount = 5,
  glowStrength = 1,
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
      time += 0.012 * speed;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Deep Midnight Cosmic Sky Background
      ctx.fillStyle = '#04070D';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      const w = canvas.width;
      const h = canvas.height;
      const centerY = h * 0.58;

      const mouseOffset = (mouseRef.current.x - 0.5) * 60;

      // 1. Soft Vertical Ray Beams Radiating Upwards (Volumetric Aurora Rays)
      const rayCount = 18;
      for (let r = 0; r < rayCount; r++) {
        const rayX = (w / rayCount) * r + Math.sin(time + r) * 30 + mouseOffset * 0.5;
        const rayWidth = 24 + Math.sin(time * 1.5 + r) * 12;
        const rayHeight = h * (0.35 + Math.sin(r * 0.8 + time) * 0.15);

        const rayGrad = ctx.createLinearGradient(rayX, centerY, rayX, centerY - rayHeight);
        rayGrad.addColorStop(0, `rgba(45, 212, 191, ${0.15 * glowStrength})`);
        rayGrad.addColorStop(0.5, `rgba(56, 189, 248, ${0.08 * glowStrength})`);
        rayGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = rayGrad;
        ctx.fillRect(rayX - rayWidth / 2, centerY - rayHeight, rayWidth, rayHeight);
      }

      // 2. Harmonic Undulating Aurora Ribbon Waves (Cyan, Teal, Aqua, Lavender)
      const ribbons = [
        { color: 'rgba(20, 184, 166, 0.45)', waveFreq: 0.006, amp: 38, speedMul: 1.0, yOffset: 0 },
        { color: 'rgba(6, 182, 212, 0.55)', waveFreq: 0.008, amp: 48, speedMul: 1.3, yOffset: -10 },
        { color: 'rgba(168, 85, 247, 0.35)', waveFreq: 0.005, amp: 32, speedMul: 0.8, yOffset: 12 },
        { color: 'rgba(147, 197, 253, 0.65)', waveFreq: 0.009, amp: 26, speedMul: 1.5, yOffset: -4 },
      ];

      ribbons.forEach((ribbon, _index) => {
        ctx.beginPath();
        const ribbonGrad = ctx.createLinearGradient(0, centerY - 60, 0, centerY + 60);
        ribbonGrad.addColorStop(0, 'rgba(0,0,0,0)');
        ribbonGrad.addColorStop(0.5, ribbon.color);
        ribbonGrad.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.fillStyle = ribbonGrad;

        // Top curve
        ctx.moveTo(0, centerY + ribbon.yOffset);
        for (let x = 0; x <= w; x += 8) {
          const wave =
            Math.sin(x * ribbon.waveFreq + time * ribbon.speedMul) * ribbon.amp +
            Math.cos(x * 0.015 - time * 0.7) * (ribbon.amp * 0.4);
          ctx.lineTo(x, centerY + ribbon.yOffset + wave);
        }

        // Bottom curve back
        for (let x = w; x >= 0; x -= 8) {
          const wave =
            Math.sin(x * ribbon.waveFreq + time * ribbon.speedMul + 0.5) * (ribbon.amp * 0.8) +
            Math.cos(x * 0.012 - time * 0.5) * (ribbon.amp * 0.3);
          ctx.lineTo(x, centerY + ribbon.yOffset + wave + 40);
        }

        ctx.closePath();
        ctx.fill();
      });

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
  }, [speed, beamCount, glowStrength, interactive]);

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

