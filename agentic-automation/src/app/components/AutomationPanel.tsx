"use client";

import { useState } from "react";

type AutomationPanelProps = {
  prompt: string;
  onPromptChange: (value: string) => void;
  onGenerate: () => void;
  onPulse: () => void;
};

const curatedPrompts = [
  "Launch a futuristic AI reel that assembles product clips on the fly with electric pacing.",
  "Real-time social proof montage mixing user reactions, motion typography and dynamic lighting.",
  "Hyper realistic travel reel that auto adapts clips to the viewer's local time and weather.",
];

export const AutomationPanel = ({
  prompt,
  onPromptChange,
  onGenerate,
  onPulse,
}: AutomationPanelProps) => {
  const [selectedSuggestion, setSelectedSuggestion] = useState(0);

  return (
    <section className="grid gap-6 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900/90 to-slate-950 px-8 py-10 shadow-[0_30px_90px_rgba(2,6,23,0.55)]">
      <header className="flex flex-col gap-3 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-slate-400">
          Automation engine
        </p>
        <h2 className="text-2xl font-semibold leading-tight">
          Generate a realtime reel blueprint
        </h2>
        <p className="text-sm text-slate-300">
          Describe the vibe, storyline or goal. The engine breaks it into
          cinematic beats with pacing that responds instantly to every tweak.
        </p>
      </header>

      <label className="grid gap-3 text-sm font-medium text-slate-200">
        Narrative prompt
        <textarea
          value={prompt}
          onChange={(event) => onPromptChange(event.target.value)}
          rows={4}
          className="rounded-3xl border border-white/10 bg-slate-950/80 px-5 py-4 text-base leading-relaxed text-white outline-none transition focus:border-white/50 focus:ring-2 focus:ring-white/25"
          placeholder="Describe the reel automation you want to create..."
        />
      </label>

      <div className="grid gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
          Quick concepts
        </span>
        <div className="flex flex-wrap gap-3">
          {curatedPrompts.map((suggestion, index) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => {
                setSelectedSuggestion(index);
                onPromptChange(suggestion);
                onPulse();
              }}
              className={`max-w-xs rounded-2xl border px-4 py-3 text-left text-xs leading-relaxed transition ${
                selectedSuggestion === index
                  ? "border-lime-400/70 bg-lime-400/10 text-lime-100"
                  : "border-white/10 bg-white/5 text-white hover:border-white/30 hover:bg-white/10"
              }`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/80">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
          Automation modes
        </p>
        <div className="grid gap-2">
          <ModeRow
            title="Adaptive pacing"
            description="Automatically recalibrates scene lengths in real time from your prompt."
          />
          <ModeRow
            title="Lighting realism"
            description="Applies cinematic overlays with depth, glow and analog grain for realism."
          />
          <ModeRow
            title="Instant publishing"
            description="Outputs a structured reel specification ready for streaming pipelines."
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          onPulse();
          onGenerate();
        }}
        className="flex items-center justify-center rounded-full bg-gradient-to-r from-lime-400 to-emerald-500 px-6 py-3 text-base font-semibold uppercase tracking-[0.5em] text-slate-950 shadow-[0_24px_60px_rgba(101,163,13,0.35)] transition hover:from-lime-300 hover:to-emerald-400"
      >
        Automate reel
      </button>
    </section>
  );
};

const ModeRow = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
    <span className="text-sm font-semibold text-white">{title}</span>
    <span className="text-xs text-white/70">{description}</span>
  </div>
);

export default AutomationPanel;
