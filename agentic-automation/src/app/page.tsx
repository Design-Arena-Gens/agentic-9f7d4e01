"use client";

import { useCallback, useMemo, useState } from "react";
import AutomationPanel from "./components/AutomationPanel";
import ReelPreview from "./components/ReelPreview";
import SceneEditor from "./components/SceneEditor";
import {
  cloneScene,
  ensureMinimumScenes,
  generateScenesFromPrompt,
  type ReelScene,
  updateScene,
} from "@/lib/sceneGenerator";

const defaultPrompt =
  "Automate a product launch reel that feels cinematic and real-time, sequencing behind-the-scenes capture, AI assembly and a bold call-to-action.";

export default function Home() {
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [scenes, setScenes] = useState<ReelScene[]>(() =>
    ensureMinimumScenes([]),
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [pulse, setPulse] = useState(0);

  const totalRuntime = useMemo(
    () => scenes.reduce((sum, scene) => sum + scene.duration, 0),
    [scenes],
  );

  const sceneSignature = useMemo(
    () => scenes.map((scene) => scene.id).join("-"),
    [scenes],
  );

  const handleGenerate = useCallback(() => {
    const generated = generateScenesFromPrompt(prompt);
    setScenes(generated);
    setIsPlaying(true);
  }, [prompt]);

  const handleSceneChange = useCallback(
    (id: string, payload: Partial<ReelScene>) => {
      setScenes((current) => updateScene(current, id, payload));
    },
    [],
  );

  const handleDuplicate = useCallback((id: string) => {
    setScenes((current) => {
      const index = current.findIndex((scene) => scene.id === id);
      if (index === -1) return current;
      const duplicated = cloneScene(current[index]);
      const next = [...current];
      next.splice(index + 1, 0, duplicated);
      return next;
    });
  }, []);

  const handleDelete = useCallback((id: string) => {
    setScenes((current) => {
      if (current.length <= 1) return current;
      return current.filter((scene) => scene.id !== id);
    });
  }, []);

  const handlePulse = useCallback(() => {
    setPulse((value) => value + 1);
    setIsPlaying(false);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-950 text-white">
      <AmbientGrid pulse={pulse} />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-12 px-6 pb-24 pt-20 lg:flex-row lg:gap-10 lg:px-10 xl:gap-16">
        <aside className="flex w-full flex-col gap-6 lg:w-[38%] xl:w-[34%]">
          <AutomationPanel
            prompt={prompt}
            onPromptChange={setPrompt}
            onGenerate={handleGenerate}
            onPulse={handlePulse}
          />
          <div className="rounded-3xl border border-slate-800/80 bg-white/[0.04] p-6 text-sm text-slate-300 backdrop-blur-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">
              Live specification
            </p>
            <div className="mt-4 grid gap-4">
              <SpecRow label="Scenes mapped" value={`${scenes.length}`} />
              <SpecRow
                label="Runtime"
                value={`${totalRuntime.toFixed(1)} seconds`}
              />
              <SpecRow
                label="Realtime realism"
                value="Adaptive overlays + pacing"
              />
            </div>
          </div>
        </aside>

        <section className="flex w-full flex-1 flex-col gap-12 pb-6">
          <ReelPreview
            key={sceneSignature}
            scenes={scenes}
            isPlaying={isPlaying}
            onPlayStateChange={setIsPlaying}
          />
          <SceneEditor
            scenes={scenes}
            onSceneChange={handleSceneChange}
            onDuplicate={handleDuplicate}
            onDelete={handleDelete}
          />
        </section>
      </main>
    </div>
  );
}

const SpecRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
    <span className="text-xs font-medium uppercase tracking-[0.3em] text-white/60">
      {label}
    </span>
    <span className="text-sm font-semibold text-white">{value}</span>
  </div>
);

const AmbientGrid = ({ pulse }: { pulse: number }) => (
  <div
    className="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden
  >
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),_transparent_55%)]" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(34,197,94,0.12),_transparent_50%)]" />
    <div
      key={pulse}
      className="absolute inset-0 animate-[pulse_2s_ease-out] bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.18),_transparent_60%)]"
    />
    <div className="absolute inset-0 bg-[linear-gradient(120deg,_rgba(15,23,42,0.6)_0%,_rgba(15,23,42,0.3)_40%,_rgba(15,23,42,0.9)_100%)]" />
    <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,_transparent,_transparent_48px,_rgba(148,163,184,0.05)_50px)]" />
    <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,_transparent,_transparent_48px,_rgba(148,163,184,0.05)_50px)]" />
  </div>
);
