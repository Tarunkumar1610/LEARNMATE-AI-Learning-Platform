import React from 'react';
import {
  BookOpen,
  Compass,
  MessageSquareText,
  Sparkles,
  BarChart3,
  Bookmark,
  Flame,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Study Desk', icon: Compass },
  { id: 'tutor', label: 'AI Tutor', icon: MessageSquareText },
  { id: 'quiz', label: 'Quizzes', icon: Sparkles },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
  { id: 'saved', label: 'Saved Notes', icon: Bookmark },
];

export default function Sidebar({
  activeView,
  onNavigate,
  profile,
  streak,
  savedCount,
  mobileOpen,
  onCloseMobile,
  onEditProfile,
}) {
  const navContent = (
    <div className="flex flex-col h-full bg-paper-50 border-r border-paper-300 w-64">
      <div className="px-5 py-5 flex items-center justify-between border-b border-paper-200">
        <button
          type="button"
          onClick={() => {
            onNavigate('home');
            onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="w-8 h-8 rounded-lg bg-ink-950 text-paper-50 flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <p className="font-serif font-semibold text-base tracking-tight text-ink-950 leading-none">
              LEARNMATE
            </p>
            <p className="text-[11px] text-ink-500 mt-0.5">Learning Companion</p>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-ink-500 hover:bg-paper-200"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1" aria-label="Primary navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                active
                  ? 'bg-paper-200 text-ink-950'
                  : 'text-ink-700 hover:bg-paper-100 hover:text-ink-950'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${active ? 'text-terracotta-600' : 'text-ink-500'}`}
                />
                {item.label}
              </span>
              {item.id === 'saved' && savedCount > 0 && (
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-paper-50 border border-paper-300 text-ink-700">
                  {savedCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-paper-200 space-y-3">
        <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-ochre-50 border border-ochre-100">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-ochre-600" />
            <span className="text-xs font-medium text-ink-900">Study Streak</span>
          </div>
          <span className="font-mono text-sm font-semibold text-ochre-600">
            {streak.current}d
          </span>
        </div>

        <button
          type="button"
          onClick={onEditProfile}
          className="w-full text-left px-3 py-2 rounded-lg hover:bg-paper-100 transition-colors"
        >
          <p className="text-sm font-medium text-ink-950 truncate">
            {profile.name || 'Learner'}
          </p>
          <p className="text-xs text-ink-500 capitalize">
            {profile.level} · Edit preferences
          </p>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0 h-screen sticky top-0">{navContent}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-ink-950/35 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full animate-enter">{navContent}</div>
        </div>
      )}
    </>
  );
}
