import React, { useState } from 'react';
import { Check, KeyRound, ShieldCheck, Sparkles, X } from 'lucide-react';

export default function AiSettingsModal({ isOpen, onClose, aiConfig, onSave }) {
  const [provider, setProvider] = useState(aiConfig?.provider || 'gemini');
  const [apiKey, setApiKey] = useState(aiConfig?.source === 'user' ? aiConfig.apiKey : '');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ provider, apiKey: apiKey.trim() });
    onClose();
  };

  const handleUseDemo = () => {
    setApiKey('');
    onSave({ provider, apiKey: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs" onClick={onClose} />
      <div className="animate-fade-slide-up relative z-10 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                AI Engine Configuration
              </h2>
              <p className="text-xs text-slate-500">
                Optional: connect a live AI API key or use the built-in Smart Demo Engine.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-600 uppercase">
              AI Provider
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: 'gemini', name: 'Google Gemini', desc: 'gemini-2.5-flash' },
                { id: 'openai', name: 'OpenAI', desc: 'gpt-4o-mini' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setProvider(item.id)}
                  className={`rounded-xl border p-3 text-left transition ${
                    provider === item.id
                      ? 'border-indigo-500 bg-indigo-50/70 ring-1 ring-indigo-500'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">{item.name}</span>
                    {provider === item.id && <Check className="h-4 w-4 text-indigo-600" />}
                  </div>
                  <span className="text-xs text-slate-500">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="api-key-input"
              className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-600 uppercase"
            >
              API Key (Optional)
            </label>
            <input
              id="api-key-input"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={
                provider === 'gemini' ? 'Paste Gemini API key (AIza...)' : 'Paste OpenAI API key (sk-...)'
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
            />
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
              Stored locally in your browser&apos;s localStorage. Leave blank to use Smart Demo mode.
            </p>
          </div>

          <div className="rounded-xl border border-violet-100 bg-violet-50/70 p-3 text-xs leading-relaxed text-violet-900">
            <span className="font-semibold">No key needed to demo:</span> Without an API key, AI
            Study Buddy uses its built-in Smart Study Engine to generate curated topic guides,
            extract concepts from pasted notes, and build 5-question quizzes automatically.
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={handleUseDemo}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-600" />
              Use Smart Demo Mode
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                Save Settings
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
