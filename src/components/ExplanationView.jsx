import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDownCircle,
  BookOpenCheck,
  Check,
  Copy,
  Hash,
  Layers,
  Lightbulb,
  RefreshCw,
  Sparkles,
  Tag
} from 'lucide-react';
import KeywordHighlight from './KeywordHighlight';

export default function ExplanationView({
  session,
  onJumpToQuiz,
  onRegenerate,
  isGenerating
}) {
  const [copied, setCopied] = useState(false);

  if (!session) return null;

  const {
    title,
    subject,
    sourceType,
    keywords = [],
    simpleExplanation = [],
    keyConcepts = [],
    examples = [],
    summary,
    generationMode,
    providerLabel,
    fallbackNotice
  } = session;

  const handleCopyGuide = async () => {
    const formatted = [
      `# ${title} (${subject})`,
      '',
      '## Simple Explanation',
      ...simpleExplanation,
      '',
      '## Key Concepts',
      ...keyConcepts.map((c) => `- ${c.title}: ${c.detail}`),
      '',
      '## Real-Life Examples',
      ...examples.map((ex) => `- ${ex.title}: ${ex.scenario}`),
      '',
      `## Summary`,
      summary
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <article className="animate-fade-slide-up space-y-6 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-8">
      {/* Fallback Warning Notice (if Live AI errored gracefully) */}
      {fallbackNotice && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <span>{fallbackNotice}</span>
        </div>
      )}

      {/* Header & Badges */}
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
              <Tag className="h-3 w-3" />
              {subject || 'Study Guide'}
            </span>
            {sourceType && (
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                From {sourceType}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                generationMode === 'live-ai'
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80'
                  : 'bg-violet-50 text-violet-700 ring-1 ring-violet-200/80'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              {providerLabel || 'Smart Study Engine'}
            </span>
          </div>

          <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyGuide}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Notes
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRegenerate}
            disabled={isGenerating}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            Regenerate
          </button>

          <button
            type="button"
            onClick={onJumpToQuiz}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-700"
          >
            <ArrowDownCircle className="h-3.5 w-3.5" />
            Take 5-Question Quiz
          </button>
        </div>
      </div>

      {/* Important Keywords Pill Bar */}
      {keywords.length > 0 && (
        <div className="rounded-xl border border-indigo-100/80 bg-gradient-to-r from-indigo-50/60 via-blue-50/40 to-violet-50/60 p-4">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-indigo-800 uppercase">
            <Hash className="h-3.5 w-3.5 text-indigo-600" />
            Important Keywords to Know
          </div>
          <div className="flex flex-wrap gap-2">
            {keywords.map((kw) => (
              <span
                key={kw}
                className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700 shadow-2xs ring-1 ring-indigo-200/70"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Simple Explanation */}
      <section className="space-y-3">
        <h3 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
          <BookOpenCheck className="h-5 w-5 text-indigo-600" />
          Simple Explanation
        </h3>
        <div className="space-y-3 text-[15px] leading-relaxed text-slate-700">
          {simpleExplanation.map((paragraph, idx) => (
            <p key={idx}>
              <KeywordHighlight text={paragraph} keywords={keywords} />
            </p>
          ))}
        </div>
      </section>

      {/* Important Concepts & Key Points */}
      {keyConcepts.length > 0 && (
        <section className="space-y-3.5">
          <h3 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
            <Layers className="h-5 w-5 text-violet-600" />
            Important Concepts &amp; Key Points
          </h3>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {keyConcepts.map((concept, idx) => (
              <div
                key={idx}
                className="group rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 transition hover:border-indigo-200 hover:bg-white hover:shadow-xs"
              >
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-700">
                    {idx + 1}
                  </span>
                  <h4 className="font-display text-sm font-bold text-slate-900">
                    {concept.title}
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  <KeywordHighlight text={concept.detail} keywords={keywords} />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Real-Life Examples */}
      {examples.length > 0 && (
        <section className="space-y-3.5">
          <h3 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            Real-Life Examples
          </h3>
          <div className="grid gap-3.5 md:grid-cols-2">
            {examples.map((ex, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-amber-200/70 bg-amber-50/40 p-4 transition hover:bg-amber-50/70"
              >
                <h4 className="font-display mb-1 text-sm font-bold text-slate-900">{ex.title}</h4>
                <p className="text-sm leading-relaxed text-slate-700">
                  <KeywordHighlight text={ex.scenario} keywords={keywords} />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Short Summary */}
      {summary && (
        <section className="rounded-xl border border-indigo-200/80 bg-gradient-to-br from-indigo-600 to-violet-700 p-5 text-white shadow-sm">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold tracking-wider text-indigo-100 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Quick Summary
          </div>
          <p className="text-sm leading-relaxed text-white/95 sm:text-[15px]">{summary}</p>
        </section>
      )}
    </article>
  );
}
