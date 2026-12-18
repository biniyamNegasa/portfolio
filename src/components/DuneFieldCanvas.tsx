"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export type StudioChamber = "atlas" | "work" | "archive" | "contests" | "about";

interface DuneFieldCanvasProps {
  chamber: StudioChamber;
  onWindTelemetry?: (knots: number, bearing: number) => void;
}

interface SandGrain {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  speed: number;
}

const CHAMBER_OFFSETS: Record<
  StudioChamber,
  { panX: number; panY: number; ridgeAmp: number }
> = {
  atlas: { panX: 0, panY: 0, ridgeAmp: 1 },
  work: { panX: -120, panY: 36, ridgeAmp: 0.72 },
  archive: { panX: 90, panY: 64, ridgeAmp: 0.55 },
  contests: { panX: -70, panY: -50, ridgeAmp: 0.85 },
  about: { panX: 110, panY: -40, ridgeAmp: 0.65 },
};

export function DuneFieldCanvas({
  chamber,
  onWindTelemetry,
}: DuneFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const chamberRef = useRef<StudioChamber>(chamber);
  const themeRef = useRef<string | undefined>(resolvedTheme);
  const telemetryRef = useRef(onWindTelemetry);

  useEffect(() => {
    chamberRef.current = chamber;
  }, [chamber]);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    telemetryRef.current = onWindTelemetry;
  }, [onWindTelemetry]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let grains: SandGrain[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
      lastX: 0,
      lastY: 0,
    };

    const camera = {
      panX: 0,
      panY: 0,
      ridgeAmp: 1,
    };

    const seedGrains = () => {
      const count = width < 640 ? 90 : 190;
      grains = Array.from({ length: count }, (_, i) => {
        const s = (i * 9301 + 49297) % 233280;
        const r1 = s / 233280;
        const r2 = ((i * 2333 + 11171) % 233280) / 233280;
        const r3 = ((i * 5717 + 7919) % 233280) / 233280;
        return {
          x: r1 * width,
          y: r2 * height,
          vx: 0.25 + r3 * 0.55,
          vy: (r2 - 0.5) * 0.14,
          size: r3 > 0.8 ? 1.8 : 1.15,
          alpha: 0.16 + r3 * 0.34,
          speed: 0.28 + r3 * 0.65,
        };
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedGrains();
    };

    resize();
    window.addEventListener("resize", resize);

    let lastTelemetryAt = 0;
    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = event.clientX - rect.left;
      const ny = event.clientY - rect.top;
      if (pointer.active) {
        const dx = nx - pointer.lastX;
        const dy = ny - pointer.lastY;
        pointer.vx = pointer.vx * 0.65 + dx * 0.35;
        pointer.vy = pointer.vy * 0.65 + dy * 0.35;
      }
      pointer.x = nx;
      pointer.y = ny;
      pointer.lastX = nx;
      pointer.lastY = ny;
      pointer.active = true;

      const now = performance.now();
      if (telemetryRef.current && now - lastTelemetryAt > 120) {
        lastTelemetryAt = now;
        const speed = Math.hypot(pointer.vx, pointer.vy);
        const knots = Math.min(34, Math.round(12 + speed * 0.9));
        const deg =
          ((Math.round((Math.atan2(pointer.vy, pointer.vx) * 180) / Math.PI) +
            450) %
            360) ||
          248;
        telemetryRef.current(knots, deg);
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    let time = 0;

    const drawFrame = (dt: number) => {
      const isDark = themeRef.current !== "light";
      const target = CHAMBER_OFFSETS[chamberRef.current];
      camera.panX += (target.panX - camera.panX) * 0.06;
      camera.panY += (target.panY - camera.panY) * 0.06;
      camera.ridgeAmp += (target.ridgeAmp - camera.ridgeAmp) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const contourColor = isDark
        ? "rgba(224, 185, 126, 0.12)"
        : "rgba(136, 76, 40, 0.12)";
      const accentContour = isDark
        ? "rgba(224, 185, 126, 0.24)"
        : "rgba(148, 72, 34, 0.22)";
      const grainRgb = isDark ? "236, 222, 198" : "92, 62, 40";

      const lines = width < 640 ? 9 : 14;
      const stepX = width < 640 ? 28 : 22;

      for (let i = 0; i < lines; i++) {
        const norm = i / (lines - 1);
        const baseY = height * (0.14 + norm * 0.78) + camera.panY * 0.35;
        ctx.beginPath();
        ctx.strokeStyle = i % 4 === 2 ? accentContour : contourColor;
        ctx.lineWidth = i % 4 === 2 ? 1.1 : 0.8;

        for (let x = -20; x <= width + 20; x += stepX) {
          const wx = (x + camera.panX) * 0.0038;
          const wave1 = Math.sin(wx + time * 0.22 + i * 0.55) * 26;
          const wave2 = Math.cos(wx * 2.1 - time * 0.14 + i * 0.9) * 11;
          const wave3 = Math.sin(wx * 0.5 + i * 0.25) * 18;
          let y = baseY + (wave1 + wave2 + wave3) * camera.ridgeAmp;

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 28000) {
              const pull = (1 - distSq / 28000) * 14;
              y += (pointer.vy * 0.45 + (dy > 0 ? 1 : -1) * 0.5) * pull * 0.28;
            }
          }

          if (x === -20) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      for (const grain of grains) {
        if (!reducedMotion) {
          if (pointer.active) {
            const dx = grain.x - pointer.x;
            const dy = grain.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 32000) {
              const force = (1 - distSq / 32000) * 0.32;
              grain.vx += pointer.vx * force * 0.35;
              grain.vy += pointer.vy * force * 0.35;
            }
          }

          grain.vx += (grain.speed - grain.vx) * 0.04;
          grain.vy +=
            (Math.sin(grain.x * 0.008 + time) * 0.18 - grain.vy) * 0.05;

          grain.x += grain.vx * dt * 60;
          grain.y += grain.vy * dt * 60;

          if (grain.x > width + 8) {
            grain.x = -8;
            grain.y = (grain.y + height * 0.37) % height;
          } else if (grain.x < -8) {
            grain.x = width + 8;
          }
          if (grain.y > height + 8) grain.y = -8;
          if (grain.y < -8) grain.y = height + 8;
        }

        ctx.fillStyle = `rgba(${grainRgb}, ${grain.alpha})`;
        ctx.fillRect(grain.x, grain.y, grain.size, grain.size);
      }

      pointer.vx *= 0.9;
      pointer.vy *= 0.9;
    };

    if (reducedMotion) {
      drawFrame(0);
    } else {
      let last = performance.now();
      const loop = (now: number) => {
        if (!document.hidden) {
          const dt = Math.min(0.05, (now - last) / 1000);
          time += dt;
          drawFrame(dt);
        }
        last = now;
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
