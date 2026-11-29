import React, { useEffect, useRef, useState } from 'react';
import { BookOpenCheck, CheckCircle2, Settings, Sparkles } from 'lucide-react';
import Sidebar from './components/Sidebar';
import HomeView from './components/HomeView';
import StudyInput from './components/StudyInput';
import LoadingState from './components/LoadingState';
import ExplanationView from './components/ExplanationView';
import QuizView from './components/QuizView';
import HistoryView from './components/HistoryView';
import AiSettingsModal from './components/AiSettingsModal';
import { generateStudyGuide } from './services/studyGenerator';
import {
  clearStudyHistory,
  deleteStudySession,
  getAiConfig,
  getStudyHistory,
  saveAiConfig,
  saveStudySession,
  updateSessionQuizResult
} from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState('study'); // 'home' | 'study' | 'history'
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');
  const [generationError, setGenerationError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const [activeSession, setActiveSession] = useState(null);
  const [history, setHistory] = useState(() => getStudyHistory());
  const [aiConfig, setAiConfig] = useState(() => getAiConfig());

  const resultsRef = useRef(null);

  useEffect(() => {
    setHistory(getStudyHistory());
  }, []);

  const handleGenerate = async ({ topic: inputTopic, notes: inputNotes }) => {
    const cleanTopic = (inputTopic ?? topic).trim();
    const cleanNotes = (inputNotes ?? notes).trim();

    if (!cleanTopic && !cleanNotes) {
      setValidationError('Please enter a subject/topic or paste your study notes to continue.');
      return;
    }

    if (!cleanTopic && cleanNotes.length < 15) {
      setValidationError(
        'Your pasted notes are very brief. Please paste at least a couple of sentences or add a topic name.'
      );
      return;
    }

    setValidationError('');
    setGenerationError('');
    setActiveTab('study');
    setIsGenerating(true);

    try {
      const guide = await generateStudyGuide({ topic: cleanTopic, notes: cleanNotes });
      const newSession = {
        ...guide,
        id: `session_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
        inputTopic: cleanTopic,
        inputNotes: cleanNotes,
        quizScore: null,
        quizTotal: guide.quiz?.length || 5,
        quizAnswers: {}
      };

      setActiveSession(newSession);
      const updatedHistory = saveStudySession(newSession);
      setHistory(updatedHistory);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setGenerationError(
        err?.message || 'Something went wrong while generating your study guide. Please try again.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleQuickGenerate = (selectedTopic) => {
    setTopic(selectedTopic);
    setNotes('');
    handleGenerate({ topic: selectedTopic, notes: '' });
  };

  const handleQuizComplete = ({ sessionId, score, total, answers }) => {
    const updatedHistory = updateSessionQuizResult(sessionId, { score, total, answers });
    setHistory(updatedHistory);
    setActiveSession((prev) =>
      prev && prev.id === sessionId
        ? { ...prev, quizScore: score, quizTotal: total, quizAnswers: answers }
        : prev
    );
  };

  const handleRevisitSession = (session) => {
    setTopic(session.inputTopic || session.title || '');
    setNotes(session.inputNotes || '');
    setValidationError('');
    setGenerationError('');
    setActiveSession(session);
    setActiveTab('study');

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleDeleteSession = (sessionId) => {
    const updated = deleteStudySession(sessionId);
    setHistory(updated);
    if (activeSession?.id === sessionId) {
      setActiveSession(null);
    }
  };

  const handleClearHistory = () => {
    clearStudyHistory();
    setHistory([]);
    setActiveSession(null);
  };

  const handleSaveAiConfig = (nextConfig) => {
    saveAiConfig(nextConfig);
    setAiConfig(getAiConfig());
  };

  const handleJumpToQuiz = () => {
    const el = document.getElementById('study-quiz-section');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        historyCount={history.length}
        isMobileOpen={isMobileMenuOpen}
        onToggleMobile={() => setIsMobileMenuOpen((prev) => !prev)}
        aiConfig={aiConfig}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Content Area */}
      <main className="lg:pl-68">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
          {/* Welcome Header (shown in Study Buddy tab for immediate SaaS context) */}
          {activeTab === 'study' && (
            <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Study Buddy Workspace
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Simplify complex topics, highlight key concepts, and test yourself with a 5-question quiz.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsSettingsOpen(true)}
                className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-indigo-300 hover:text-indigo-700"
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    aiConfig.apiKey ? 'bg-emerald-500' : 'bg-violet-500'
                  }`}
                />
                {aiConfig.apiKey
                  ? `Live AI (${aiConfig.provider === 'openai' ? 'OpenAI' : 'Gemini'})`
                  : 'Smart Demo Engine'}
                <Settings className="h-3.5 w-3.5 text-slate-400" />
              </button>
            </header>
          )}

          {activeTab === 'home' && (
            <HomeView
              history={history}
              onStartStudy={() => setActiveTab('study')}
              onQuickGenerate={handleQuickGenerate}
              onRevisitSession={handleRevisitSession}
              onOpenHistory={() => setActiveTab('history')}
            />
          )}

          {activeTab === 'study' && (
            <div className="space-y-7">
              <StudyInput
                topic={topic}
                notes={notes}
                onTopicChange={(val) => {
                  setTopic(val);
                  if (validationError) setValidationError('');
                }}
                onNotesChange={(val) => {
                  setNotes(val);
                  if (validationError) setValidationError('');
                }}
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
                validationError={validationError}
              />

              {generationError && (
                <div
                  role="alert"
                  className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
                >
                  {generationError}
                </div>
              )}

              <div ref={resultsRef} className="scroll-mt-6 space-y-7">
                {isGenerating ? (
                  <LoadingState topic={topic} />
                ) : activeSession ? (
                  <>
                    <ExplanationView
                      session={activeSession}
                      onJumpToQuiz={handleJumpToQuiz}
                      onRegenerate={() =>
                        handleGenerate({
                          topic: activeSession.inputTopic || activeSession.title,
                          notes: activeSession.inputNotes || ''
                        })
                      }
                      isGenerating={isGenerating}
                    />
                    <QuizView session={activeSession} onQuizComplete={handleQuizComplete} />
                  </>
                ) : (
                  /* Empty State before generating */
                  <section className="rounded-2xl border border-dashed border-slate-300/90 bg-white/80 p-7 text-center sm:p-10">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-100 text-indigo-600 ring-1 ring-indigo-200/60">
                      <BookOpenCheck className="h-7 w-7" />
                    </div>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      Ready when you are
                    </h2>
                    <p className="mx-auto mt-1.5 max-w-lg text-sm text-slate-500">
                      Enter a topic or paste your study notes above and click{' '}
                      <span className="font-semibold text-indigo-700">Generate Study Guide</span>.
                    </p>

                    <div className="mx-auto mt-6 grid max-w-2xl gap-3 text-left sm:grid-cols-3">
                      {[
                        {
                          title: '1. Simple Breakdown',
                          desc: 'Plain-language explanations with highlighted keywords'
                        },
                        {
                          title: '2. Real Examples',
                          desc: 'Relatable analogies & key concepts to remember'
                        },
                        {
                          title: '3. 5-Question Quiz',
                          desc: 'Instant answer feedback, explanations & saved scores'
                        }
                      ].map((step) => (
                        <div
                          key={step.title}
                          className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5"
                        >
                          <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-indigo-700">
                            <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600" />
                            {step.title}
                          </div>
                          <p className="text-xs leading-relaxed text-slate-500">{step.desc}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <HistoryView
              history={history}
              onRevisitSession={handleRevisitSession}
              onDeleteSession={handleDeleteSession}
              onClearHistory={handleClearHistory}
              onStartNewStudy={() => setActiveTab('study')}
            />
          )}
        </div>
      </main>

      <AiSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        aiConfig={aiConfig}
        onSave={handleSaveAiConfig}
      />
    </div>
  );
}
