import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { QUICK_TOPICS } from '../data/sampleTopics';

export default function HomeView({
  history,
  onStartStudy,
  onQuickGenerate,
  onRevisitSession,
  onOpenHistory
}) {
  const completedQuizzes = history.filter((item) => typeof item.quizScore === 'number');
  const avgScore =
    completedQuizzes.length > 0
      ? (
          completedQuizzes.reduce((sum, item) => sum + item.quizScore, 0) /
          completedQuizzes.length
        ).toFixed(1)
      : '—';

  const recentSessions = history.slice(0, 3);

  return (
    <div className="animate-fade-slide-up space-y-6">
      {/* Welcome Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-700 p-6 text-white shadow-md sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-indigo-50 backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Your Personal AI Learning Companion
          </span>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Turn tough topics and messy notes into clear study guides.
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-indigo-100 sm:text-base">
            Enter any subject or paste your class notes to get a student-friendly explanation,
            real-life examples, highlighted keywords, and an instant 5-question practice quiz.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartStudy}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
            >
              <Sparkles className="h-4 w-4" />
              Open Study Buddy
              <ArrowRight className="h-4 w-4" />
            </button>
            {history.length > 0 && (
              <button
                type="button"
                onClick={onOpenHistory}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                <Clock className="h-4 w-4" />
                View History ({history.length})
              </button>
            )}
          </div>
        </div>

        {/* Subtle decorative circles */}
        <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 right-16 h-52 w-52 rounded-full bg-violet-400/20 blur-2xl" />
      </section>

      {/* Study Stats Cards */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Topics Studied
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <BookOpen className="h-4 w-4" />
            </div>
          </div>
          <div className="font-display text-2xl font-extrabold text-slate-900">{history.length}</div>
          <p className="mt-0.5 text-xs text-slate-500">Saved automatically in your browser</p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Quizzes Completed
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <div className="font-display text-2xl font-extrabold text-slate-900">
            {completedQuizzes.length}
          </div>
          <p className="mt-0.5 text-xs text-slate-500">5 multiple-choice questions per guide</p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Average Quiz Score
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="font-display text-2xl font-extrabold text-slate-900">
            {avgScore === '—' ? '—' : `${avgScore} / 5`}
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            {completedQuizzes.length > 0
              ? 'Across completed practice quizzes'
              : 'Complete a quiz to see your average'}
          </p>
        </div>
      </section>

      {/* Quick-Start Topics */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Popular Student Topics
            </h2>
            <p className="text-sm text-slate-500">
              Click any topic below to generate an instant explanation and quiz.
            </p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_TOPICS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onQuickGenerate(item.label)}
              className="group flex items-center justify-between rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition hover:border-indigo-300 hover:bg-indigo-50/50"
            >
              <div>
                <span className="block text-[11px] font-semibold text-indigo-600 uppercase">
                  {item.subject}
                </span>
                <span className="font-display mt-0.5 block text-sm font-bold text-slate-900 group-hover:text-indigo-700">
                  {item.label}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600" />
            </button>
          ))}
        </div>
      </section>

      {/* Recent Study Sessions */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">Recent Study Sessions</h2>
            <p className="text-sm text-slate-500">Pick up right where you left off.</p>
          </div>
          {history.length > 3 && (
            <button
              type="button"
              onClick={onOpenHistory}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
            >
              View all →
            </button>
          )}
        </div>

        {recentSessions.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-6 text-center">
            <p className="text-sm text-slate-500">
              No sessions yet. Pick a topic above or click &ldquo;Open Study Buddy&rdquo; to get started!
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentSessions.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-sm font-bold text-slate-900">
                      {item.title}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {item.subject}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{item.summary}</p>
                </div>

                <div className="flex items-center gap-3">
                  {typeof item.quizScore === 'number' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                      <Award className="h-3.5 w-3.5" />
                      {item.quizScore}/{item.quizTotal || 5}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onRevisitSession(item)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    Revisit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
