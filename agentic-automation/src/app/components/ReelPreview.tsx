"use client";

import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ReelScene } from "@/lib/sceneGenerator";

type ReelPreviewProps = {
  scenes: ReelScene[];
  isPlaying: boolean;
  onPlayStateChange: (state: boolean) => void;
};

const paceToFrameRate: Record<ReelScene["pace"], number> = {
  slow: 0.4,
  medium: 0.65,
  fast: 0.85,
};

const overlayComponents: Record<ReelScene["overlay"], () => ReactNode> = {
  grid: () => (
    <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-screen">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.12),_transparent_60%)]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,_rgba(255,255,255,0.08)_0,_rgba(255,255,255,0.08)_1px,_transparent_1px,_transparent_60px)]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,_rgba(255,255,255,0.08)_0,_rgba(255,255,255,0.08)_1px,_transparent_1px,_transparent_60px)]" />
    </div>
  ),
  glow: () => (
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.24),_transparent_60%)] mix-blend-screen" />
  ),
  noise: () => (
    <div className="pointer-events-none absolute inset-0 opacity-30 mix-blend-soft-light">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2240%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/></filter><rect width=%2240%22 height=%2240%22 filter=%22url(%23n)%22 opacity=%220.35%22/></svg>')]" />
    </div>
  ),
  radial: () => (
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.18),_transparent_65%)] mix-blend-screen" />
  ),
  scanlines: () => (
    <div className="pointer-events-none absolute inset-0 opacity-30 mix-blend-screen">
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,_rgba(255,255,255,0.22)_0,_rgba(255,255,255,0.22)_2px,_transparent_2px,_transparent_6px)]" />
    </div>
  ),
};

const PrimaryPlayIcon = ({ isPlaying }: { isPlaying: boolean }) => (
  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-lg transition hover:bg-white/25">
    {isPlaying ? (
      <span className="flex items-center gap-1 text-lg font-semibold leading-none">
        ❚❚
      </span>
    ) : (
      <span className="translate-x-0.5 text-lg font-semibold leading-none">
        ▶
      </span>
    )}
  </div>
);

const SceneBadge = ({
  index,
  scene,
  isActive,
}: {
  index: number;
  scene: ReelScene;
  isActive: boolean;
}) => (
  <div
    className={`flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white transition ${
      isActive ? "bg-white/20" : "bg-black/10"
    }`}
  >
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/30 text-[10px] font-bold">
      {index + 1}
    </span>
    <span className="max-w-[10rem] truncate">{scene.title}</span>
    <span className="opacity-75">{scene.duration}s</span>
  </div>
);

const formatTime = (seconds: number) =>
  seconds.toLocaleString(undefined, {
    minimumFractionDigits: seconds % 1 === 0 ? 0 : 1,
    maximumFractionDigits: 1,
  });

export const ReelPreview = ({
  scenes,
  isPlaying,
  onPlayStateChange,
}: ReelPreviewProps) => {
  const [timeline, setTimeline] = useState(0);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const previousFrame = useRef<number | null>(null);

  const totalDuration = useMemo(
    () => scenes.reduce((sum, scene) => sum + scene.duration, 0),
    [scenes],
  );

  const activeScene = scenes[activeSceneIndex] ?? scenes[0];

  const computedSceneBoundaries = useMemo(() => {
    const boundaries: { start: number; end: number }[] = [];
    let cursor = 0;
    scenes.forEach((scene) => {
      const end = cursor + scene.duration;
      boundaries.push({ start: cursor, end });
      cursor = end;
    });
    return boundaries;
  }, [scenes]);

  useEffect(() => {
    if (!isPlaying) {
      previousFrame.current = null;
      return undefined;
    }

    let animationFrame: number;

    const step = (timestamp: number) => {
      if (previousFrame.current === null) {
        previousFrame.current = timestamp;
      }

      const delta = timestamp - (previousFrame.current ?? timestamp);
      previousFrame.current = timestamp;

      setTimeline((current) => {
        const next =
          current + (delta / 1000) * paceToFrameRate[activeScene?.pace ?? "slow"];

        if (next >= totalDuration) {
          setActiveSceneIndex(0);
          onPlayStateChange(false);
          previousFrame.current = null;
          return totalDuration;
        }

        const nextSceneIndex = computedSceneBoundaries.findIndex(
          ({ start, end }) => next >= start && next < end,
        );

        if (nextSceneIndex !== -1 && nextSceneIndex !== activeSceneIndex) {
          setActiveSceneIndex(nextSceneIndex);
        }

        return next;
      });

      animationFrame = requestAnimationFrame(step);
    };

    animationFrame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [
    isPlaying,
    totalDuration,
    computedSceneBoundaries,
    activeSceneIndex,
    onPlayStateChange,
    activeScene?.pace,
  ]);

  const percentage = totalDuration
    ? Math.min((timeline / totalDuration) * 100, 100)
    : 0;

  const handleScrub = (event: React.PointerEvent<HTMLDivElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const clamped = Math.max(0, Math.min(event.clientX - left, width));
    const ratio = clamped / width;
    const nextTimeline = ratio * totalDuration;

    const nextSceneIndex = computedSceneBoundaries.findIndex(
      ({ start, end }) => nextTimeline >= start && nextTimeline <= end,
    );

    setTimeline(nextTimeline);
    if (nextSceneIndex !== -1) {
      setActiveSceneIndex(nextSceneIndex);
    }
    previousFrame.current = null;
    onPlayStateChange(false);
  };

  const overlayElement = activeScene
    ? overlayComponents[activeScene.overlay]?.()
    : null;

  return (
    <div className="flex flex-col gap-6">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-3xl border border-white/5 bg-black/60 shadow-[0_32px_80px_rgba(0,0,0,0.25)] backdrop-blur-lg">
        <div
          className="absolute inset-0 transition-all duration-700 ease-out"
          style={{
            background: activeScene?.background ?? "#0f172a",
            transform: `scale(${isPlaying ? 1.05 : 1})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/70" />
        {overlayElement}
        <div className="pointer-events-none absolute inset-x-8 top-8 flex flex-wrap gap-2">
          {scenes.map((scene, index) => (
            <SceneBadge
              key={scene.id}
              index={index}
              scene={scene}
              isActive={index === activeSceneIndex}
            />
          ))}
        </div>

        <div className="absolute inset-x-8 bottom-20 flex flex-col gap-4 text-white">
          <div className="flex items-center justify-between text-sm uppercase tracking-[0.3em] text-white/70">
            <span>Realtime Synth</span>
            <span>{activeScene?.pace ?? "medium"} pace</span>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl bg-black/35 p-6 backdrop-blur-xl">
            <h2 className="text-3xl font-semibold leading-tight tracking-tight">
              {activeScene?.title}
            </h2>
            <p className="text-sm font-light leading-relaxed text-white/85">
              {activeScene?.caption}
            </p>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex w-full items-center justify-between bg-gradient-to-t from-black/65 via-black/20 to-transparent px-6 py-5 text-white">
          <button
            onClick={() => {
              const next = !isPlaying;
              onPlayStateChange(next);
              previousFrame.current = null;
            }}
            className="relative"
            type="button"
          >
            <PrimaryPlayIcon isPlaying={isPlaying} />
          </button>
          <div className="flex flex-col items-end text-xs font-medium tracking-widest text-white/70">
            <span>Realtime automation</span>
            <span>
              {formatTime(timeline)}s / {formatTime(totalDuration)}s
            </span>
          </div>
        </div>

        <div
          className="absolute inset-x-8 bottom-4 h-2 cursor-pointer overflow-hidden rounded-full bg-white/15"
          onPointerDown={handleScrub}
          onPointerMove={(event) => {
            if (event.buttons === 1) handleScrub(event);
          }}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-white via-white to-white/70 transition-[width]"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className="grid gap-4 rounded-3xl border border-white/5 bg-slate-950/60 p-6 text-sm text-slate-100 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <div className="grid grid-cols-2 gap-4">
          <Metric label="Scenes" value={scenes.length.toString()} />
          <Metric
            label="Total runtime"
            value={`${formatTime(totalDuration)}s`}
            accent="lime"
          />
        </div>
        <div className="grid grid-cols-3 gap-3 text-xs font-medium uppercase tracking-wider text-white/65">
          {scenes.map((scene, index) => (
            <Fragment key={scene.id}>
              <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[11px] leading-tight">
                <strong className="block text-[10px] uppercase tracking-[0.22em] text-lime-300/80">
                  Scene {index + 1}
                </strong>
                {scene.pace} • {scene.duration}s
              </span>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

const Metric = ({
  label,
  value,
  accent = "indigo",
}: {
  label: string;
  value: string;
  accent?: "indigo" | "lime" | "fuchsia";
}) => {
  const accentClass =
    accent === "indigo"
      ? "from-indigo-300/40 to-blue-400/40 text-indigo-100"
      : accent === "lime"
        ? "from-lime-300/40 to-emerald-400/40 text-lime-100"
        : "from-fuchsia-300/40 to-pink-400/40 text-fuchsia-100";

  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-4">
      <span className="text-xs font-medium uppercase tracking-[0.25em] text-white/60">
        {label}
      </span>
      <span
        className={`inline-flex items-center justify-start rounded-xl bg-gradient-to-r ${accentClass} px-3 py-2 text-lg font-semibold tracking-tight`}
      >
        {value}
      </span>
    </div>
  );
};

export default ReelPreview;
