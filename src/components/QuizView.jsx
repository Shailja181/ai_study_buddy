import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Sparkles,
  XCircle
} from 'lucide-react';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizView({ session, onQuizComplete }) {
  const quiz = session?.quiz || [];
  const [selectedAnswers, setSelectedAnswers] = useState(session?.quizAnswers || {});
  const [hasReportedCompletion, setHasReportedCompletion] = useState(
    typeof session?.quizScore === 'number'
  );

  // Sync local quiz state when revisiting or switching study sessions
  useEffect(() => {
    setSelectedAnswers(session?.quizAnswers || {});
    setHasReportedCompletion(typeof session?.quizScore === 'number');
  }, [session?.id]);

  if (!session || quiz.length === 0) return null;

  const answeredCount = Object.keys(selectedAnswers).length;
  const totalQuestions = quiz.length;
  const allAnswered = answeredCount === totalQuestions;

  const score = quiz.reduce((acc, q, idx) => {
    return selectedAnswers[idx] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelectOption = (questionIndex, optionIndex) => {
    // Lock each question once answered so feedback stays clear
    if (selectedAnswers[questionIndex] !== undefined) return;

    const updated = {
      ...selectedAnswers,
      [questionIndex]: optionIndex
    };
    setSelectedAnswers(updated);

    const newAnsweredCount = Object.keys(updated).length;
    if (newAnsweredCount === totalQuestions && !hasReportedCompletion) {
      const finalScore = quiz.reduce(
        (acc, q, idx) => (updated[idx] === q.correctIndex ? acc + 1 : acc),
        0
      );
      setHasReportedCompletion(true);
      onQuizComplete?.({
        sessionId: session.id,
        score: finalScore,
        total: totalQuestions,
        answers: updated
      });
    }
  };

  const handleRetakeQuiz = () => {
    setSelectedAnswers({});
    setHasReportedCompletion(false);
    onQuizComplete?.({
      sessionId: session.id,
      score: null,
      total: totalQuestions,
      answers: {}
    });
  };

  const percentage = Math.round((score / totalQuestions) * 100);
  const feedback =
    score === 5
      ? { label: 'Perfect Score!', message: 'Outstanding mastery of the material.', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' }
      : score >= 4
      ? { label: 'Great Job!', message: 'You have a strong grasp of the key concepts.', color: 'text-indigo-700 bg-indigo-50 border-indigo-200' }
      : score >= 3
      ? { label: 'Good Progress!', message: 'Review the missed explanations and try retaking.', color: 'text-blue-700 bg-blue-50 border-blue-200' }
      : { label: 'Keep Practicing!', message: 'Re-read the simple explanation above and retake the quiz.', color: 'text-amber-700 bg-amber-50 border-amber-200' };

  return (
    <section
      id="study-quiz-section"
      className="animate-fade-slide-up rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-8"
    >
      {/* Quiz Header & Progress */}
      <div className="mb-6 flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-700">
              <HelpCircle className="h-3 w-3" />
              Practice Quiz
            </span>
            <span className="text-xs font-medium text-slate-400">
              {answeredCount} of {totalQuestions} answered
            </span>
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
            Check Your Understanding
          </h2>
        </div>

        <button
          type="button"
          onClick={handleRetakeQuiz}
          className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Retake Quiz
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 transition-all duration-300"
            style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* 5 Questions List */}
      <div className="space-y-6">
        {quiz.map((q, qIdx) => {
          const userChoice = selectedAnswers[qIdx];
          const isAnswered = userChoice !== undefined;
          const isCorrect = userChoice === q.correctIndex;

          return (
            <div
              key={q.id || qIdx}
              className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5"
            >
              <div className="mb-3.5 flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    !isAnswered
                      ? 'bg-slate-200 text-slate-700'
                      : isCorrect
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-rose-100 text-rose-700'
                  }`}
                >
                  {qIdx + 1}
                </span>
                <h3 className="font-display text-[15px] font-semibold leading-snug text-slate-900">
                  {q.question}
                </h3>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {q.options.map((option, optIdx) => {
                  const isSelected = userChoice === optIdx;
                  const isCorrectOption = q.correctIndex === optIdx;

                  let styleClass =
                    'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40';
                  let badgeClass = 'bg-slate-100 text-slate-600';

                  if (isAnswered) {
                    if (isCorrectOption) {
                      styleClass =
                        'border-emerald-400 bg-emerald-50/90 text-emerald-900 ring-1 ring-emerald-400/50';
                      badgeClass = 'bg-emerald-600 text-white';
                    } else if (isSelected && !isCorrectOption) {
                      styleClass =
                        'border-rose-300 bg-rose-50/90 text-rose-900 ring-1 ring-rose-300/50';
                      badgeClass = 'bg-rose-600 text-white';
                    } else {
                      styleClass = 'border-slate-200/70 bg-white/60 text-slate-400';
                      badgeClass = 'bg-slate-100 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(qIdx, optIdx)}
                      className={`flex items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-all ${styleClass} ${
                        !isAnswered ? 'cursor-pointer active:scale-[0.99]' : 'cursor-default'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold transition ${badgeClass}`}
                      >
                        {OPTION_LETTERS[optIdx]}
                      </span>
                      <span className="flex-1 leading-snug font-medium">{option}</span>
                      {isAnswered && isCorrectOption && (
                        <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600" />
                      )}
                      {isAnswered && isSelected && !isCorrectOption && (
                        <XCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Feedback & Explanation */}
              {isAnswered && (
                <div
                  className={`animate-fade-slide-up mt-3.5 rounded-xl border px-4 py-3 text-sm ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/80 text-emerald-900'
                      : 'border-rose-200 bg-rose-50/80 text-rose-900'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-1.5 font-semibold">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span>Correct!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-600" />
                        <span>
                          Incorrect — Correct answer: {OPTION_LETTERS[q.correctIndex]} ({q.options[q.correctIndex]})
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed opacity-90 sm:text-sm">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Final Score Summary Card */}
      {allAnswered && (
        <div className="animate-fade-slide-up mt-7 rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-6 shadow-sm">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20">
                <span className="font-display text-xl font-extrabold leading-none">
                  {score}/{totalQuestions}
                </span>
                <span className="mt-1 text-[10px] font-semibold text-indigo-100">
                  {percentage}%
                </span>
              </div>
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${feedback.color}`}
                  >
                    <Award className="h-3.5 w-3.5" />
                    {feedback.label}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  You scored {score} out of {totalQuestions}
                </h3>
                <p className="text-sm text-slate-600">{feedback.message}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRetakeQuiz}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 sm:w-auto"
            >
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </button>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
            Your quiz score has been saved to Study History automatically.
          </p>
        </div>
      )}
    </section>
  );
}
