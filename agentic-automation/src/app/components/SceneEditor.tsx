"use client";

import type { ReelScene } from "@/lib/sceneGenerator";

type SceneEditorProps = {
  scenes: ReelScene[];
  onSceneChange: (id: string, payload: Partial<ReelScene>) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
};

const paceOptions: { value: ReelScene["pace"]; label: string }[] = [
  { value: "slow", label: "Slow cinematic" },
  { value: "medium", label: "Balanced" },
  { value: "fast", label: "Fast cuts" },
];

const overlayOptions: { value: ReelScene["overlay"]; label: string }[] = [
  { value: "grid", label: "Grid energy" },
  { value: "glow", label: "Glow highlight" },
  { value: "noise", label: "Analog noise" },
  { value: "radial", label: "Radial focus" },
  { value: "scanlines", label: "Futuristic scanlines" },
];

const durationPresets = [2.5, 3.5, 4.5, 6];

export const SceneEditor = ({
  scenes,
  onSceneChange,
  onDuplicate,
  onDelete,
}: SceneEditorProps) => {
  if (!scenes.length) return null;

  return (
    <section className="grid gap-6">
      {scenes.map((scene, index) => (
        <article
          key={scene.id}
          className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/70 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.45)] backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-transparent to-slate-900/80" />
          <header className="relative mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">
                Scene {index + 1}
              </p>
              <h3 className="text-xl font-semibold text-slate-100">
                {scene.title || "Untitled"}
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium">
              <button
                type="button"
                onClick={() => onDuplicate(scene.id)}
                className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-white transition hover:bg-white/20"
              >
                Duplicate
              </button>
              <button
                type="button"
                onClick={() => onDelete(scene.id)}
                className="rounded-full border border-red-500/40 bg-red-500/15 px-4 py-2 text-red-100 transition hover:bg-red-500/25"
              >
                Remove
              </button>
            </div>
          </header>

          <div className="relative grid gap-6 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-slate-200">
              Title
              <input
                value={scene.title}
                onChange={(event) =>
                  onSceneChange(scene.id, { title: event.target.value })
                }
                className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white outline-none transition focus:border-white/40 focus:ring-2 focus:ring-white/25"
              />
            </label>

            <label className="grid gap-2 text-sm font-medium text-slate-200">
              Pace
              <div className="flex rounded-2xl border border-white/10 bg-black/40 p-1">
                {paceOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      onSceneChange(scene.id, { pace: option.value })
                    }
                    className={`flex-1 rounded-2xl px-4 py-2 text-sm transition ${
                      scene.pace === option.value
                        ? "bg-white text-slate-900 shadow-lg"
                        : "text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </label>

            <label className="md:col-span-2 grid gap-2 text-sm font-medium text-slate-200">
              Script beat
              <textarea
                value={scene.caption}
                onChange={(event) =>
                  onSceneChange(scene.id, { caption: event.target.value })
                }
                rows={3}
                className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm leading-6 text-white outline-none transition focus:border-white/40 focus:ring-2 focus:ring-white/25"
              />
            </label>

            <div className="grid gap-4">
              <label className="grid gap-2 text-sm font-medium text-slate-200">
                Duration — {scene.duration}s
                <input
                  type="range"
                  min={2}
                  max={8}
                  step={0.1}
                  value={scene.duration}
                  onChange={(event) =>
                    onSceneChange(scene.id, {
                      duration: Number.parseFloat(event.target.value),
                    })
                  }
                  className="accent-lime-400"
                />
              </label>

              <div className="flex flex-wrap gap-2">
                {durationPresets.map((value) => (
                  <button
                    type="button"
                    key={value}
                    onClick={() =>
                      onSceneChange(scene.id, {
                        duration: Number.parseFloat(value.toFixed(1)),
                      })
                    }
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      Math.abs(scene.duration - value) < 0.2
                        ? "bg-lime-400 text-slate-900"
                        : "border border-white/10 bg-white/5 text-white hover:bg-white/15"
                    }`}
                  >
                    {value}s
                  </button>
                ))}
              </div>
            </div>

            <label className="grid gap-2 text-sm font-medium text-slate-200">
              Overlay
              <select
                value={scene.overlay}
                onChange={(event) =>
                  onSceneChange(scene.id, {
                    overlay: event.target.value as ReelScene["overlay"],
                  })
                }
                className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-white/40 focus:ring-2 focus:ring-white/25"
              >
                {overlayOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </article>
      ))}
    </section>
  );
};

export default SceneEditor;
