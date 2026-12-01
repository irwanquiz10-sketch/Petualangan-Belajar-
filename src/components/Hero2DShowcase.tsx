import React, { useEffect, useRef } from 'react';
import {
  drawExplorer2D,
  drawFinishMonument2D,
  drawGem2D,
  drawGroundAndPlatforms2D,
  drawJungleBackdrop2D,
  drawMonster2D,
  drawPrasastiBox2D,
} from '../game2d/renderer';

export const Hero2DShowcase: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerTiltRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || 520;
      const h = parent?.clientHeight || 380;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let disposed = false;
    const startMs = performance.now();
    let camSmooth = 0;

    const render = (now: number) => {
      if (disposed) return;
      const elapsed = (now - startMs) * 0.001;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      camSmooth += (pointerTiltRef.current * 0.65 - camSmooth) * 0.08;

      const scale = Math.max(38, Math.min(54, h * 0.13));
      const groundY = h * 0.84;
      const worldCenter = w * 0.48;
      const worldToScreenX = (wx: number) => worldCenter + (wx - camSmooth) * scale;

      ctx.clearRect(0, 0, w, h);

      drawJungleBackdrop2D(ctx, w, h, camSmooth, groundY, elapsed);

      const platforms = [{ x: -1.4, yTop: 1.55, w: 2.8, thickness: 0.36 }];
      drawGroundAndPlatforms2D(ctx, w, h, camSmooth, groundY, scale, platforms, worldToScreenX);

      // Kotak Prasasti (?)
      const boxBob = Math.sin(elapsed * 2.4) * 4;
      drawPrasastiBox2D(
        ctx,
        worldToScreenX(0),
        groundY - 3.0 * scale + boxBob,
        scale * 1.05,
        false,
        '#1',
        elapsed
      );

      // Floating Gem
      drawGem2D(ctx, worldToScreenX(-2.2), groundY - 2.35 * scale, scale * 0.34, elapsed);

      // Finish Flag
      drawFinishMonument2D(ctx, worldToScreenX(4.1), groundY, scale * 0.88, false, elapsed);

      // Explorer Hero
      drawExplorer2D(
        ctx,
        worldToScreenX(-2.25),
        groundY,
        scale,
        'penjelajah',
        1,
        0,
        true,
        0,
        elapsed
      );

      // T-Rex Monster facing Explorer
      drawMonster2D(
        ctx,
        worldToScreenX(2.15),
        groundY,
        scale * 1.08,
        'trex',
        -1,
        true,
        0,
        elapsed,
        0
      );

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className="relative w-full h-[320px] sm:h-[380px] lg:h-[420px] rounded-2xl overflow-hidden border border-[#1B4332]/20 bg-[#D8F3DC] shadow-sm"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        pointerTiltRef.current = nx;
      }}
      onPointerLeave={() => {
        pointerTiltRef.current = 0;
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        role="img"
        aria-label="Ilustrasi arena 2D NusaQuest menampilkan petualang menghadapi monster T-Rex di depan Kotak Prasasti"
      />
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs">
        <span className="px-3 py-1.5 rounded-lg bg-[#1B4332]/90 text-[#FDF6E3] font-bold border border-[#F59E0B]/50">
          Arena Ekspedisi 2D · Monster T-Rex &amp; Kotak Prasasti
        </span>
      </div>
    </div>
  );
};
