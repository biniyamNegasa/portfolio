"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, RotateCcw } from "lucide-react";

interface DeskArtifact {
  id: string;
  title: string;
  subtitle?: string;
  caption: string;
  src: string;
  alt: string;
  href: string;
  initialX: number;
  initialY: number;
  rotate: number;
}

const ARTIFACTS: readonly DeskArtifact[] = [
  {
    id: "bereha",
    title: "Bereha",
    subtitle: "በረሃ",
    caption: "WebGL2 sand physics",
    src: "/bereha.webp",
    alt: "Bereha WebGL2 desert dunes at golden hour",
    href: "https://bereha.biniyamnegasa.com/",
    initialX: 3,
    initialY: 4,
    rotate: -2.4,
  },
  {
    id: "seleda",
    title: "Seleda",
    subtitle: "ሰሌዳ",
    caption: "Spatial paper board",
    src: "/seleda.webp",
    alt: "Seleda spatial desk with matte paper notes",
    href: "https://seleda.biniyamnegasa.com/",
    initialX: 51,
    initialY: 3,
    rotate: 2.1,
  },
  {
    id: "qusaqus",
    title: "Qusaqus",
    subtitle: "ቁሳቁስ",
    caption: "Ethiopian craft guide",
    src: "/qusaqus.webp",
    alt: "Qusaqus bilingual Mesob craft illustration",
    href: "https://qusaqus.biniyamnegasa.com/",
    initialX: 4,
    initialY: 53,
    rotate: 1.8,
  },
  {
    id: "werewere",
    title: "Werewere",
    caption: "Real-time Rails chat",
    src: "/werewere.png",
    alt: "Werewere real-time chat interface",
    href: "https://werewere.biniyamnegasa.com/",
    initialX: 51,
    initialY: 52,
    rotate: -1.9,
  },
];

interface CardPosition {
  x: number;
  y: number;
  z: number;
}

function getInitialPositions(): Record<string, CardPosition> {
  return Object.fromEntries(
    ARTIFACTS.map((item, idx) => [
      item.id,
      { x: item.initialX, y: item.initialY, z: idx + 1 },
    ]),
  );
}

export function PinnedDesk() {
  const deskRef = useRef<HTMLDivElement | null>(null);
  const topZRef = useRef(ARTIFACTS.length + 1);
  const [positions, setPositions] = useState<Record<string, CardPosition>>(
    getInitialPositions,
  );
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [hasMoved, setHasMoved] = useState(false);

  const dragOriginRef = useRef<{
    id: string;
    startClientX: number;
    startClientY: number;
    startPctX: number;
    startPctY: number;
  } | null>(null);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
    id: string,
  ) => {
    if ((event.target as HTMLElement).closest("a")) return;
    const current = positions[id];
    if (!current) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    topZRef.current += 1;
    const nextZ = topZRef.current;

    setDraggingId(id);
    setPositions((prev) => ({
      ...prev,
      [id]: { ...prev[id], z: nextZ },
    }));

    dragOriginRef.current = {
      id,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startPctX: current.x,
      startPctY: current.y,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const origin = dragOriginRef.current;
    const desk = deskRef.current;
    if (!origin || !desk) return;

    const rect = desk.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dxPct = ((event.clientX - origin.startClientX) / rect.width) * 100;
    const dyPct = ((event.clientY - origin.startClientY) / rect.height) * 100;

    const nextX = Math.max(-2, Math.min(54, origin.startPctX + dxPct));
    const nextY = Math.max(-2, Math.min(58, origin.startPctY + dyPct));

    setHasMoved(true);
    setPositions((prev) => ({
      ...prev,
      [origin.id]: { ...prev[origin.id], x: nextX, y: nextY },
    }));
  };

  const handlePointerUp = () => {
    dragOriginRef.current = null;
    setDraggingId(null);
  };

  const handleReset = () => {
    topZRef.current = ARTIFACTS.length + 1;
    setPositions(getInitialPositions());
    setHasMoved(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="font-mono">drag prints to rearrange the desk</span>
        {hasMoved && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-border bg-card px-3 font-mono text-xs text-foreground transition-colors hover:border-border-strong hover:bg-surface active:scale-[0.96]"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            <span>Tidy desk</span>
          </button>
        )}
      </div>

      {/* Desktop interactive pinned surface */}
      <div
        ref={deskRef}
        className="relative hidden h-[475px] w-full overflow-hidden rounded-2xl border border-border bg-surface/55 sm:block"
      >
        {ARTIFACTS.map((item) => {
          const pos = positions[item.id];
          const isDragging = draggingId === item.id;
          return (
            <div
              key={item.id}
              onPointerDown={(e) => handlePointerDown(e, item.id)}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                zIndex: pos.z,
                transform: `rotate(${isDragging ? 0 : item.rotate}deg) scale(${isDragging ? 1.03 : 1})`,
              }}
              className="group absolute w-[46%] touch-none select-none rounded-xl border border-border-strong bg-card p-2 shadow-md transition-shadow duration-150 hover:shadow-lg cursor-grab active:cursor-grabbing"
            >
              <span
                aria-hidden="true"
                className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full border border-card bg-primary shadow-sm"
              />
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  draggable={false}
                  sizes="(max-width: 1024px) 45vw, 240px"
                  className="pointer-events-none object-cover object-top outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
                />
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 px-1 pb-0.5">
                <div className="min-w-0">
                  <div className="truncate font-display text-sm font-semibold text-foreground">
                    {item.title}
                    {item.subtitle && (
                      <span
                        lang="am"
                        className="font-ethiopic ms-1.5 text-xs font-normal text-muted-foreground"
                      >
                        {item.subtitle}
                      </span>
                    )}
                  </div>
                  <div className="truncate font-mono text-[0.6875rem] text-muted-foreground">
                    {item.caption}
                  </div>
                </div>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${item.title}`}
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile clean grid fallback */}
      <div className="grid grid-cols-1 gap-3 sm:hidden">
        {ARTIFACTS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-border bg-card p-2.5 transition-colors hover:border-border-strong"
          >
            <div className="relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-lg bg-surface">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="96px"
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-display text-sm font-semibold text-foreground">
                {item.title}
              </div>
              <div className="font-mono text-xs text-muted-foreground">
                {item.caption}
              </div>
            </div>
            <ArrowUpRight
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>
    </div>
  );
}
