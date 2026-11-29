import React from 'react';
import {
  BookOpen,
  GraduationCap,
  History,
  Home,
  Menu,
  Settings,
  Sparkles,
  X
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'study', label: 'Study Buddy', icon: Sparkles },
  { id: 'history', label: 'History', icon: History }
];

export default function Sidebar({
  activeTab,
  onSelectTab,
  historyCount,
  isMobileOpen,
  onToggleMobile,
  aiConfig,
  onOpenSettings
}) {
  const hasLiveAi = Boolean(aiConfig?.apiKey);

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-6">
      <div>
        {/* Brand Header */}
        <div className="mb-8 flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-600 text-white shadow-sm shadow-indigo-500/25">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display block text-base font-bold tracking-tight text-slate-900">
                AI Study Buddy
              </span>
              <span className="block text-[11px] font-medium text-indigo-600">
                Smart Learning Workspace
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleMobile}
            aria-label="Close navigation"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="mb-2 px-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Workspace
        </div>
        <nav className="space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  if (isMobileOpen) onToggleMobile();
                }}
                className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-50 to-violet-50 text-indigo-700 shadow-xs ring-1 ring-indigo-200/80'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4.5 w-4.5 transition-colors ${
                      isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'
                    }`}
                  />
                  {item.label}
                </span>

                {item.id === 'history' && historyCount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                    }`}
                  >
                    {historyCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer AI Mode & Settings */}
      <div className="space-y-3 border-t border-slate-100 pt-4">
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <BookOpen className="h-3.5 w-3.5 text-indigo-600" />
              Engine Mode
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                hasLiveAi
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                  : 'bg-violet-50 text-violet-700 ring-1 ring-violet-200'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  hasLiveAi ? 'bg-emerald-500' : 'bg-violet-500'
                }`}
              />
              {hasLiveAi ? 'Live AI' : 'Smart Demo'}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-500">
            {hasLiveAi
              ? `Connected via ${aiConfig.provider === 'openai' ? 'OpenAI' : 'Gemini'} API.`
              : 'Built-in study engine active. Works instantly with zero setup.'}
          </p>
          <button
            type="button"
            onClick={() => {
              onOpenSettings();
              if (isMobileOpen) onToggleMobile();
            }}
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
          >
            <Settings className="h-3.5 w-3.5" />
            Configure AI Mode
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Header Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xs">
            <GraduationCap className="h-4.5 w-4.5" />
          </div>
          <span className="font-display text-base font-bold text-slate-900">AI Study Buddy</span>
        </div>
        <button
          type="button"
          onClick={onToggleMobile}
          aria-label="Open navigation menu"
          className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-2xs transition hover:bg-slate-50"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-68 lg:border-r lg:border-slate-200/80">
        {navContent}
      </aside>

      {/* Mobile Drawer Backdrop + Panel */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
            onClick={onToggleMobile}
          />
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] shadow-2xl">{navContent}</div>
        </div>
      )}
    </>
  );
}
