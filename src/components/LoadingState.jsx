import React, { useEffect, useState } from 'react';
import { Brain, CheckCircle2, Sparkles } from 'lucide-react';

const STAGES = [
  'Reading your topic and study notes...',
  'Breaking down key concepts & real-life examples...',
  'Crafting a 5-question practice quiz...'
];

export default function LoadingState({ topic }) {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStageIndex((prev) => (prev < STAGES.length - 1 ? prev + 1 : prev));
    }, 380);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animate-fade-slide-up rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20">
            <Brain className="h-6 w-6 animate-pulse" />
            <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-amber-300" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Building Your Study Guide
            </h3>
            <p className="text-sm text-slate-500">
              {topic ? `Preparing clear notes & quiz for "${topic}"` : 'Analyzing your pasted study notes'}
            </p>
          </div>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          <span className="h-2 w-2 animate-ping rounded-full bg-indigo-500" />
          Generating...
        </span>
      </div>

      {/* Stage indicators */}
      <div className="mb-6 space-y-2.5 rounded-xl bg-slate-50/90 p-4">
        {STAGES.map((stage, idx) => {
          const done = idx < stageIndex;
          const active = idx === stageIndex;
          return (
            <div key={stage} className="flex items-center gap-2.5 text-sm">
              <CheckCircle2
                className={`h-4 w-4 shrink-0 transition-colors ${
                  done
                    ? 'text-emerald-500'
                    : active
                    ? 'animate-pulse text-indigo-600'
                    : 'text-slate-300'
                }`}
              />
              <span
                className={
                  done
                    ? 'font-medium text-slate-700'
                    : active
                    ? 'font-semibold text-indigo-700'
                    : 'text-slate-400'
                }
              >
                {stage}
              </span>
            </div>
          );
        })}
      </div>

      {/* Skeleton preview lines */}
      <div className="space-y-3">
        <div className="animate-shimmer h-5 w-1/3 rounded-lg" />
        <div className="animate-shimmer h-4 w-full rounded-lg" />
        <div className="animate-shimmer h-4 w-5/6 rounded-lg" />
        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          <div className="animate-shimmer h-20 rounded-xl" />
          <div className="animate-shimmer h-20 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
