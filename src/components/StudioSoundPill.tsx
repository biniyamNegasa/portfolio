"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronUp, Pause, Play, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

interface SoundScene {
  id: "danakil" | "tizita" | "rain";
  title: string;
  subtitle: string;
}

const SCENES: readonly SoundScene[] = [
  { id: "danakil", title: "danakil wind", subtitle: "filtered dune gusts" },
  { id: "tizita", title: "moonlit tizita", subtitle: "warm pentatonic drone" },
  { id: "rain", title: "studio rain", subtitle: "addis dusk ambience" },
];

function createPinkNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const length = ctx.sampleRate * 3;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
    b6 = white * 0.115926;
  }
  return buffer;
}

export function StudioSoundPill() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const stopCurrentRef = useRef<(() => void) | null>(null);

  const currentScene = SCENES[sceneIndex];

  const stopAudio = () => {
    stopCurrentRef.current?.();
    stopCurrentRef.current = null;
  };

  const startScene = (scene: SoundScene) => {
    stopAudio();
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtor) return;

    const ctx = audioCtxRef.current ?? new AudioCtor();
    audioCtxRef.current = ctx;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.28, ctx.currentTime + 0.6);
    master.connect(ctx.destination);

    const stoppables: Array<{ stop: () => void }> = [];

    if (scene.id === "danakil" || scene.id === "rain") {
      const noise = ctx.createBufferSource();
      noise.buffer = createPinkNoiseBuffer(ctx);
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = scene.id === "danakil" ? "bandpass" : "lowpass";
      filter.frequency.value = scene.id === "danakil" ? 360 : 1250;
      filter.Q.value = scene.id === "danakil" ? 2.4 : 0.7;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = scene.id === "danakil" ? 0.11 : 0.07;
      lfoGain.gain.value = scene.id === "danakil" ? 190 : 280;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      noise.connect(filter);
      filter.connect(master);
      noise.start();
      lfo.start();
      stoppables.push(noise, lfo);

      if (scene.id === "danakil") {
        const sub = ctx.createOscillator();
        const subGain = ctx.createGain();
        sub.type = "sine";
        sub.frequency.value = 110;
        subGain.gain.value = 0.08;
        sub.connect(subGain);
        subGain.connect(master);
        sub.start();
        stoppables.push(sub);
      }
    } else {
      const freqs = [146.83, 164.81, 174.61, 220];
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 460;
      filter.connect(master);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.08;
      lfoGain.gain.value = 160;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      stoppables.push(lfo);

      freqs.forEach((hz, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.value = hz;
        g.gain.value = idx === 0 ? 0.14 : 0.065;
        osc.connect(g);
        g.connect(filter);
        osc.start();
        stoppables.push(osc);
      });
    }

    stopCurrentRef.current = () => {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
      window.setTimeout(() => {
        stoppables.forEach((node) => {
          try {
            node.stop();
          } catch {
            // Node already stopped
          }
        });
        master.disconnect();
      }, 280);
    };
  };

  useEffect(() => {
    return () => {
      stopCurrentRef.current?.();
      void audioCtxRef.current?.close();
    };
  }, []);

  const handleTogglePlay = () => {
    setHasInteracted(true);
    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
    } else {
      startScene(currentScene);
      setIsPlaying(true);
    }
  };

  const handleSelectScene = (index: number) => {
    setHasInteracted(true);
    setSceneIndex(index);
    setDrawerOpen(false);
    startScene(SCENES[index]);
    setIsPlaying(true);
  };

  const handleNext = () => {
    setHasInteracted(true);
    const nextIndex = (sceneIndex + 1) % SCENES.length;
    setSceneIndex(nextIndex);
    if (isPlaying) {
      startScene(SCENES[nextIndex]);
    }
  };

  return (
    <div className="relative flex flex-col items-end">
      {!hasInteracted && (
        <div
          aria-hidden="true"
          className="pointer-events-none mb-2 hidden items-end gap-2 pe-2 text-xs text-muted-foreground sm:flex"
        >
          <svg
            width="28"
            height="24"
            viewBox="0 0 28 24"
            fill="none"
            className="translate-y-1 text-accent-text"
          >
            <path
              d="M25 3C14 3 8 9 7 20"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M3.5 16.5L7 20.5L10.8 17"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="max-w-[19ch] leading-snug">
            procedural studio soundscape in Web Audio
          </span>
        </div>
      )}

      {drawerOpen && (
        <div
          role="menu"
          aria-label="Ambient soundscapes"
          className="mb-2 w-72 rounded-xl border border-border-strong bg-card/95 p-1.5 shadow-lg backdrop-blur-md"
        >
          {SCENES.map((scene, idx) => {
            const active = idx === sceneIndex;
            return (
              <button
                key={scene.id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => handleSelectScene(idx)}
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-start text-xs transition-colors duration-150",
                  active
                    ? "bg-accent-soft text-accent-text"
                    : "text-foreground hover:bg-surface",
                )}
              >
                <span className="whitespace-nowrap font-mono font-medium">
                  {scene.title}
                </span>
                <span className="whitespace-nowrap text-[0.6875rem] text-muted-foreground">
                  {scene.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="inline-flex h-10 items-center gap-1 rounded-full border border-border-strong bg-card/90 px-1.5 text-xs text-foreground shadow-sm backdrop-blur-md">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? "Pause studio soundscape" : "Play studio soundscape"}
          className="inline-flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.96]"
        >
          {isPlaying ? (
            <Pause className="size-3.5" aria-hidden="true" />
          ) : (
            <Play className="size-3.5 translate-x-[0.5px]" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            setHasInteracted(true);
            setDrawerOpen((open) => !open);
          }}
          aria-expanded={drawerOpen}
          aria-label="Choose ambient soundscape"
          className="inline-flex h-8 items-center gap-2 rounded-full px-2.5 font-mono text-xs text-foreground transition-colors duration-150 hover:bg-surface"
        >
          {isPlaying && (
            <span
              aria-hidden="true"
              className="inline-flex h-3 items-end gap-[2px]"
            >
              <span className="animate-eq-1 h-full w-[2px] origin-bottom rounded-full bg-accent-text" />
              <span className="animate-eq-2 h-full w-[2px] origin-bottom rounded-full bg-accent-text" />
              <span className="animate-eq-3 h-full w-[2px] origin-bottom rounded-full bg-accent-text" />
            </span>
          )}
          <span className="max-w-[12ch] truncate sm:max-w-none">
            {currentScene.title}
          </span>
          <ChevronUp
            className={cn(
              "size-3.5 text-muted-foreground transition-transform duration-150",
              drawerOpen && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next soundscape"
          className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-surface hover:text-foreground active:scale-[0.96]"
        >
          <SkipForward className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
