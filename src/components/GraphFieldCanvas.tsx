"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export type GraphView = "root" | "experience" | "projects" | "algorithms" | "about";

interface GraphFieldCanvasProps {
  view: GraphView;
  onTraversal?: (visited: number, hops: number) => void;
}

interface GraphNode {
  id: number;
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  phase: number;
  neighbors: number[];
  pulse: number;
}

const VIEW_SHIFT: Record<GraphView, { dx: number; dy: number }> = {
  root: { dx: 0, dy: 0 },
  experience: { dx: -56, dy: 24 },
  projects: { dx: 56, dy: 28 },
  algorithms: { dx: -44, dy: -36 },
  about: { dx: 48, dy: -32 },
};

export function GraphFieldCanvas({
  view,
  onTraversal,
}: GraphFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const viewRef = useRef<GraphView>(view);
  const themeRef = useRef<string | undefined>(resolvedTheme);
  const traversalRef = useRef(onTraversal);

  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    traversalRef.current = onTraversal;
  }, [onTraversal]);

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
    let nodes: GraphNode[] = [];
    let edges: Array<[number, number]> = [];

    const pointer = { x: -9999, y: -9999, active: false };
    const camera = { dx: 0, dy: 0 };

    const activeWave = {
      running: false,
      startTime: 0,
      distances: new Map<number, number>(),
      maxHop: 0,
    };

    const buildGraph = () => {
      const cols = width < 640 ? 5 : 8;
      const rows = width < 640 ? 6 : 6;
      const cellW = width / cols;
      const cellH = height / rows;
      const built: GraphNode[] = [];

      let id = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const seed1 = ((id * 7919 + 104729) % 1000) / 1000;
          const seed2 = ((id * 6271 + 52639) % 1000) / 1000;
          const baseX = (c + 0.18 + seed1 * 0.64) * cellW;
          const baseY = (r + 0.18 + seed2 * 0.64) * cellH;
          built.push({
            id,
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            phase: seed1 * Math.PI * 2,
            neighbors: [],
            pulse: 0,
          });
          id += 1;
        }
      }

      const edgeSet = new Set<string>();
      const builtEdges: Array<[number, number]> = [];
      const kNeighbors = width < 640 ? 2 : 3;

      for (const node of built) {
        const nearest = built
          .filter((other) => other.id !== node.id)
          .map((other) => ({
            id: other.id,
            d: Math.hypot(other.baseX - node.baseX, other.baseY - node.baseY),
          }))
          .sort((a, b) => a.d - b.d)
          .slice(0, kNeighbors);

        for (const nb of nearest) {
          const a = Math.min(node.id, nb.id);
          const b = Math.max(node.id, nb.id);
          const key = `${a}-${b}`;
          if (!edgeSet.has(key)) {
            edgeSet.add(key);
            builtEdges.push([a, b]);
            built[a].neighbors.push(b);
            built[b].neighbors.push(a);
          }
        }
      }

      nodes = built;
      edges = builtEdges;
    };

    const triggerBfs = (originX: number, originY: number) => {
      if (nodes.length === 0) return;
      let startId = 0;
      let bestDist = Infinity;
      for (const node of nodes) {
        const d = Math.hypot(node.x - originX, node.y - originY);
        if (d < bestDist) {
          bestDist = d;
          startId = node.id;
        }
      }

      const dist = new Map<number, number>([[startId, 0]]);
      const queue: number[] = [startId];
      let maxHop = 0;

      while (queue.length > 0) {
        const current = queue.shift()!;
        const hop = dist.get(current) ?? 0;
        for (const next of nodes[current].neighbors) {
          if (!dist.has(next)) {
            dist.set(next, hop + 1);
            if (hop + 1 > maxHop) maxHop = hop + 1;
            queue.push(next);
          }
        }
      }

      activeWave.running = true;
      activeWave.startTime = performance.now();
      activeWave.distances = dist;
      activeWave.maxHop = maxHop;
      traversalRef.current?.(dist.size, maxHop);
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
      buildGraph();
    };

    resize();
    window.addEventListener("resize", resize);

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button, input, [role='dialog']")) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        triggerBfs(x, y);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("click", handleClick);

    let time = 0;

    const draw = (now: number) => {
      const isDark = themeRef.current !== "light";
      const shift = VIEW_SHIFT[viewRef.current];
      camera.dx += (shift.dx - camera.dx) * 0.06;
      camera.dy += (shift.dy - camera.dy) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const waveElapsed = activeWave.running
        ? (now - activeWave.startTime) / 145
        : -1;
      if (activeWave.running && waveElapsed > activeWave.maxHop + 3.2) {
        activeWave.running = false;
      }

      for (const node of nodes) {
        const driftX = reducedMotion
          ? 0
          : Math.sin(time * 0.45 + node.phase) * 7;
        const driftY = reducedMotion
          ? 0
          : Math.cos(time * 0.38 + node.phase * 1.3) * 6;
        node.x = node.baseX + driftX + camera.dx * 0.45;
        node.y = node.baseY + driftY + camera.dy * 0.45;

        let energy = 0;
        if (pointer.active) {
          const d = Math.hypot(node.x - pointer.x, node.y - pointer.y);
          if (d < 190) {
            energy = Math.max(energy, (1 - d / 190) * 0.72);
          }
        }
        if (activeWave.running) {
          const hop = activeWave.distances.get(node.id);
          if (hop !== undefined) {
            const delta = Math.abs(waveElapsed - hop);
            if (delta < 1.35) {
              energy = Math.max(energy, 1 - delta / 1.35);
            }
          }
        }
        node.pulse += (energy - node.pulse) * 0.18;
      }

      const baseEdgeRgb = isDark ? "148, 163, 184" : "71, 85, 105";
      const accentRgb = isDark ? "74, 222, 158" : "18, 130, 92";

      for (const [aIdx, bIdx] of edges) {
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        const pulse = Math.max(a.pulse, b.pulse);

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        if (pulse > 0.08) {
          ctx.strokeStyle = `rgba(${accentRgb}, ${(0.12 + pulse * 0.48).toFixed(3)})`;
          ctx.lineWidth = 0.8 + pulse * 1.1;
        } else {
          ctx.strokeStyle = `rgba(${baseEdgeRgb}, ${isDark ? "0.11" : "0.12"})`;
          ctx.lineWidth = 0.75;
        }
        ctx.stroke();
      }

      for (const node of nodes) {
        const radius = 1.8 + node.pulse * 2.4;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        if (node.pulse > 0.08) {
          ctx.fillStyle = `rgba(${accentRgb}, ${(0.35 + node.pulse * 0.65).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(${baseEdgeRgb}, ${isDark ? "0.28" : "0.26"})`;
        }
        ctx.fill();
      }
    };

    if (reducedMotion) {
      draw(performance.now());
    } else {
      let last = performance.now();
      const loop = (now: number) => {
        if (!document.hidden) {
          const dt = Math.min(0.05, (now - last) / 1000);
          time += dt;
          draw(now);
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
      window.removeEventListener("click", handleClick);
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
