// Ported from MyUILibrary (ChromaWavesBackground) onto kit tokens.
import * as React from "react";
import { useEffect, useRef } from "react";
import { ChromaWavesProps } from "@/components/expressive/backgrounds/backgrounds.types";

export const ChromaWavesBackground: React.FC<ChromaWavesProps> = ({
  speed = 1,
  waveCount = 6,
  grainIntensity = 0.08,
  chromaTone = 'silver',
  interactive = true,
  opacity = 1,
  className = '',
  children,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const grainCanvasRef = useRef<HTMLCanvasElement | null>(null);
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
        generateGrain();
      }
    };

    // Pre-generate fine micro film grain for editorial tactile finish
    const generateGrain = () => {
      if (!grainCanvasRef.current) {
        grainCanvasRef.current = document.createElement('canvas');
      }
      const gCanvas = grainCanvasRef.current;
      gCanvas.width = 256;
      gCanvas.height = 256;
      const gCtx = gCanvas.getContext('2d');
      if (!gCtx) return;

      const imgData = gCtx.createImageData(256, 256);
      const buffer = new Uint32Array(imgData.data.buffer);
      for (let i = 0; i < buffer.length; i++) {
        const val = (Math.random() * 255) | 0;
        buffer[i] = (255 << 24) | (val << 16) | (val << 8) | val;
      }
      gCtx.putImageData(imgData, 0, 0);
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
      time += 0.008 * speed;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Deep Obsidian Velvet Base
      ctx.fillStyle = '#06070B';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;
      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      ctx.save();

      // Color themes matching the screenshot (Liquid Chrome with Lavender undertone)
      const toneMap: Record<
        'silver' | 'violet-silk' | 'emerald-sheen' | 'cyan-ice',
        { highlight: string; mid: string; shadow: string; glow: string }
      > = {
        silver: {
          highlight: 'rgba(242, 244, 255, 0.95)',
          mid: 'rgba(195, 190, 225, 0.55)',
          shadow: 'rgba(18, 16, 28, 0.9)',
          glow: 'rgba(147, 130, 200, 0.15)',
        },
        'violet-silk': {
          highlight: 'rgba(250, 235, 255, 0.95)',
          mid: 'rgba(216, 180, 254, 0.65)',
          shadow: 'rgba(25, 10, 35, 0.9)',
          glow: 'rgba(192, 132, 252, 0.2)',
        },
        'emerald-sheen': {
          highlight: 'rgba(236, 253, 245, 0.95)',
          mid: 'rgba(110, 231, 183, 0.55)',
          shadow: 'rgba(6, 28, 20, 0.9)',
          glow: 'rgba(52, 211, 153, 0.15)',
        },
        'cyan-ice': {
          highlight: 'rgba(240, 249, 255, 0.95)',
          mid: 'rgba(125, 211, 252, 0.55)',
          shadow: 'rgba(8, 20, 35, 0.9)',
          glow: 'rgba(56, 189, 248, 0.15)',
        },
      };

      const selectedTone = chromaTone || 'silver';
      const theme = toneMap[selectedTone] || toneMap.silver;

      // 2. Liquid Chrome Specular Waves
      const waves = [
        { baseY: h * 0.25, amp: 45, freq: 0.004, speedMul: 1.0, width: 90 },
        { baseY: h * 0.45, amp: 65, freq: 0.003, speedMul: 1.3, width: 140 },
        { baseY: h * 0.68, amp: 55, freq: 0.0035, speedMul: 0.85, width: 110 },
        { baseY: h * 0.85, amp: 40, freq: 0.0045, speedMul: 1.1, width: 80 },
      ];

      waves.forEach((wave, idx) => {
        ctx.beginPath();

        const mouseDistortion = (mouseX - 0.5) * 40;
        const waveY = wave.baseY + (mouseY - 0.5) * 30;

        // Draw flowing liquid band
        ctx.moveTo(0, waveY);

        for (let x = 0; x <= w; x += 6) {
          const dy =
            Math.sin(x * wave.freq + time * wave.speedMul + idx) * wave.amp +
            Math.cos(x * 0.008 - time * 0.6 + idx * 2) * (wave.amp * 0.4) +
            Math.sin((x + mouseDistortion) * 0.002 + time) * 20;

          ctx.lineTo(x, waveY + dy);
        }

        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();

        // Luminous Specular Gradient
        const grad = ctx.createLinearGradient(0, waveY - wave.width, 0, waveY + wave.width);
        grad.addColorStop(0, 'rgba(6, 7, 11, 0)');
        grad.addColorStop(0.3, theme.glow);
        grad.addColorStop(0.5, theme.highlight);
        grad.addColorStop(0.7, theme.mid);
        grad.addColorStop(1, 'rgba(6, 7, 11, 0)');

        ctx.fillStyle = grad;
        ctx.fill();
      });

      // 3. Film Grain Overlay
      if (grainCanvasRef.current && grainIntensity > 0) {
        ctx.globalAlpha = grainIntensity;
        ctx.globalCompositeOperation = 'overlay';
        const pattern = ctx.createPattern(grainCanvasRef.current, 'repeat');
        if (pattern) {
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, w, h);
        }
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
  }, [speed, waveCount, grainIntensity, chromaTone, interactive]);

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

