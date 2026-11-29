import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Eraser,
  FileText,
  Lightbulb,
  Loader2,
  Sparkles
} from 'lucide-react';
import { QUICK_TOPICS } from '../data/sampleTopics';

const SAMPLE_NOTES_TEXT = `Cellular respiration is the process cells use to break down glucose and turn it into usable energy called ATP.
It starts with glycolysis in the cytoplasm, which splits glucose into pyruvate and produces a small amount of ATP.
Next, the Krebs cycle (citric acid cycle) takes place inside the mitochondria and releases carbon dioxide while loading electron carriers like NADH.
Finally, the electron transport chain uses oxygen to generate the largest amount of ATP and produces water as a byproduct.`;

export default function StudyInput({
  topic,
  notes,
  onTopicChange,
  onNotesChange,
  onGenerate,
  isGenerating,
  validationError
}) {
  const [focusedField, setFocusedField] = useState(null);

  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;
  const charCount = notes.length;

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate({ topic, notes });
  };

  const handleQuickTopic = (label) => {
    onTopicChange(label);
    onGenerate({ topic: label, notes: '' });
  };

  const handleLoadSampleNotes = () => {
    onTopicChange('Cellular Respiration');
    onNotesChange(SAMPLE_NOTES_TEXT);
  };

  const handleClear = () => {
    onTopicChange('');
    onNotesChange('');
  };

  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-shadow hover:shadow-sm sm:p-7">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
              <Sparkles className="h-3 w-3" />
              Step 1 — Input Material
            </span>
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            What would you like to study today?
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Enter a subject/topic, paste your class notes below, or combine both for a personalized guide and quiz.
          </p>
        </div>

        {(topic || notes) && (
          <button
            type="button"
            onClick={handleClear}
            disabled={isGenerating}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50"
          >
            <Eraser className="h-3.5 w-3.5" />
            Clear Input
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Topic / Subject Input */}
        <div>
          <label
            htmlFor="study-topic-input"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-700"
          >
            <BookOpen className="h-4 w-4 text-indigo-600" />
            Subject or Topic
            <span className="text-xs font-normal text-slate-400">(optional if pasting notes)</span>
          </label>
          <input
            id="study-topic-input"
            type="text"
            value={topic}
            onChange={(e) => onTopicChange(e.target.value)}
            onFocus={() => setFocusedField('topic')}
            onBlur={() => setFocusedField(null)}
            disabled={isGenerating}
            placeholder="e.g., Photosynthesis, Newton's Laws, Machine Learning, World War I..."
            className={`w-full rounded-xl border bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition ${
              focusedField === 'topic'
                ? 'border-indigo-500 bg-white ring-3 ring-indigo-500/10'
                : 'border-slate-200 hover:border-slate-300'
            } disabled:opacity-60`}
          />

          {/* Quick-Start Topic Chips */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 text-xs font-medium text-slate-400">
              <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
              Try a topic:
            </span>
            {QUICK_TOPICS.map((item) => (
              <button
                key={item.label}
                type="button"
                disabled={isGenerating}
                onClick={() => handleQuickTopic(item.label)}
                className="rounded-lg border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 disabled:opacity-50"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Study Notes Textarea */}
        <div>
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="study-notes-textarea"
              className="flex items-center gap-1.5 text-sm font-semibold text-slate-700"
            >
              <FileText className="h-4 w-4 text-violet-600" />
              Paste Your Study Notes
              <span className="text-xs font-normal text-slate-400">(optional if entering a topic)</span>
            </label>

            <button
              type="button"
              disabled={isGenerating}
              onClick={handleLoadSampleNotes}
              className="text-xs font-semibold text-indigo-600 transition hover:text-indigo-800 disabled:opacity-50"
            >
              + Paste Sample Notes
            </button>
          </div>

          <textarea
            id="study-notes-textarea"
            rows={6}
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            onFocus={() => setFocusedField('notes')}
            onBlur={() => setFocusedField(null)}
            disabled={isGenerating}
            placeholder="Paste textbook paragraphs, lecture slides, or messy class notes here. AI Study Buddy will simplify them, highlight key terms, and quiz you..."
            className={`w-full resize-y rounded-xl border bg-slate-50/70 px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder-slate-400 outline-none transition ${
              focusedField === 'notes'
                ? 'border-indigo-500 bg-white ring-3 ring-indigo-500/10'
                : 'border-slate-200 hover:border-slate-300'
            } disabled:opacity-60`}
          />

          <div className="mt-1.5 flex items-center justify-between text-xs text-slate-400">
            <span>Tip: Longer, detailed notes generate richer custom quiz questions.</span>
            <span>
              {wordCount} {wordCount === 1 ? 'word' : 'words'} · {charCount} chars
            </span>
          </div>
        </div>

        {/* Inline Validation Alert */}
        {validationError && (
          <div
            role="alert"
            className="animate-fade-slide-up flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Prominent Generate CTA */}
        <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            Generates a structured explanation, real-life examples, and a 5-question quiz.
          </p>
          <button
            type="submit"
            disabled={isGenerating}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4.5 w-4.5 animate-spin" />
                Generating Study Guide...
              </>
            ) : (
              <>
                <Sparkles className="h-4.5 w-4.5" />
                Generate Study Guide
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
