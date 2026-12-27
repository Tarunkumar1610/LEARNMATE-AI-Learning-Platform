import React from 'react';
import {
  ArrowRight,
  MessageSquareText,
  Sparkles,
  CheckCircle2,
  Clock,
  BookMarked,
} from 'lucide-react';
import { getSubjectById } from '../data/subjects.js';
import { getTodayKey } from '../utils/storage.js';

export default function HomeView({ state, onNavigate, onStartQuickQuiz, onAskTutor }) {
  const { profile, quizHistory, conversations, savedItems } = state;
  const todayKey = getTodayKey();
  const quizzesToday = quizHistory.filter((q) => q.date.slice(0, 10) === todayKey).length;
  const dailyTarget = profile.dailyGoalQuizzes || 2;
  const goalPct = Math.min(100, Math.round((quizzesToday / dailyTarget) * 100));

  const greetingHour = new Date().getHours();
  const greeting =
    greetingHour < 12 ? 'Good morning' : greetingHour < 18 ? 'Good afternoon' : 'Good evening';

  // Find weakest subject with at least 1 attempt
  const subjectStats = {};
  for (const attempt of quizHistory) {
    if (!subjectStats[attempt.subjectId]) {
      subjectStats[attempt.subjectId] = { correct: 0, total: 0 };
    }
    subjectStats[attempt.subjectId].correct += attempt.correct;
    subjectStats[attempt.subjectId].total += attempt.total;
  }

  let weakestSubject = null;
  let lowestAccuracy = Infinity;
  for (const [subId, stat] of Object.entries(subjectStats)) {
    const acc = stat.total > 0 ? stat.correct / stat.total : 1;
    if (acc < lowestAccuracy) {
      lowestAccuracy = acc;
      weakestSubject = { id: subId, accuracy: Math.round(acc * 100) };
    }
  }

  const recentQuizzes = [...quizHistory].reverse().slice(0, 3);
  const mySubjects = profile.subjects.map((id) => getSubjectById(id));

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-enter">
      {/* Editorial Greeting Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-paper-300">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-terracotta-600 mb-1.5">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink-950">
            {greeting}, {profile.name || 'learner'}.
          </h1>
          <p className="mt-2 text-ink-500 max-w-xl">
            Pick up where you left off—explore a concept with your tutor or test your recall with a quick quiz.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button type="button" onClick={() => onNavigate('tutor')} className="btn-secondary">
            <MessageSquareText className="w-4 h-4 text-sage-600" />
            Ask Tutor
          </button>
          <button type="button" onClick={() => onNavigate('quiz')} className="btn-primary">
            <Sparkles className="w-4 h-4" />
            Start Quiz
          </button>
        </div>
      </header>

      {/* Main Two-Column Study Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Primary Journey */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Focus / Recommendation */}
          <section className="paper-panel rounded-2xl p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="font-serif text-xl font-semibold text-ink-950">
                Today’s Study Rhythm
              </h2>
              <span className="badge-editorial bg-sage-50 text-sage-700 border border-sage-100">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {quizzesToday} of {dailyTarget} quizzes
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-paper-200 overflow-hidden mb-3">
              <div
                className="h-full bg-sage-500 rounded-full transition-all duration-500"
                style={{ width: `${goalPct}%` }}
              />
            </div>
            <p className="text-sm text-ink-500">
              {quizzesToday >= dailyTarget
                ? 'Daily goal reached. Take a breather or explore a topic deeply with your AI tutor.'
                : `Complete ${dailyTarget - quizzesToday} more ${
                    dailyTarget - quizzesToday === 1 ? 'quiz' : 'quizzes'
                  } today to stay on track with your gentle study target.`}
            </p>

            {weakestSubject && weakestSubject.accuracy < 80 && (
              <div className="mt-5 pt-5 border-t border-paper-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-terracotta-600">
                    Recommended Revision
                  </p>
                  <p className="text-sm text-ink-900 mt-0.5">
                    Your accuracy in{' '}
                    <strong className="font-semibold">
                      {getSubjectById(weakestSubject.id).name}
                    </strong>{' '}
                    is {weakestSubject.accuracy}%. A focused review could help solidify it.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onStartQuickQuiz(weakestSubject.id)}
                  className="btn-accent shrink-0"
                >
                  Review now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>

          {/* Subject Shelf */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-ink-950">Your Subjects</h2>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="text-sm font-medium text-terracotta-600 hover:text-terracotta-700"
              >
                Browse all quizzes →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {mySubjects.map((sub) => {
                const stat = subjectStats[sub.id];
                const acc = stat && stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : null;
                return (
                  <div
                    key={sub.id}
                    className="paper-panel rounded-xl p-4 flex flex-col justify-between gap-4 hover:border-paper-400 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif font-semibold text-base text-ink-950">
                          {sub.name}
                        </h3>
                        {acc !== null && (
                          <span className="font-mono text-xs text-ink-700 bg-paper-200 px-2 py-0.5 rounded">
                            {acc}%
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-ink-500 mt-1">{sub.tagline}</p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-paper-200">
                      <button
                        type="button"
                        onClick={() => onStartQuickQuiz(sub.id)}
                        className="text-xs font-medium text-ink-900 hover:text-terracotta-600 transition-colors"
                      >
                        Quick quiz
                      </button>
                      <span className="text-paper-400">·</span>
                      <button
                        type="button"
                        onClick={() =>
                          onAskTutor({
                            subject: sub.name,
                            prompt: `Can you give me a clear overview of the most important concepts in ${sub.name}?`,
                          })
                        }
                        className="text-xs font-medium text-ink-500 hover:text-sage-600 transition-colors"
                      >
                        Ask tutor
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right: Recent Activity Rail */}
        <aside className="space-y-6">
          <section className="paper-panel rounded-2xl p-5 space-y-4">
            <h2 className="font-serif text-lg font-semibold text-ink-950">Recent Quizzes</h2>
            {recentQuizzes.length === 0 ? (
              <div className="text-center py-6 space-y-2">
                <Clock className="w-6 h-6 text-ink-400 mx-auto" />
                <p className="text-sm text-ink-500">No quiz attempts yet.</p>
                <button
                  type="button"
                  onClick={() => onNavigate('quiz')}
                  className="text-xs font-medium text-terracotta-600 hover:underline"
                >
                  Take your first quiz
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-paper-200">
                {recentQuizzes.map((q) => {
                  const sub = getSubjectById(q.subjectId);
                  const pct = Math.round((q.correct / q.total) * 100);
                  return (
                    <li key={q.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink-950 truncate">{sub.name}</p>
                        <p className="text-xs text-ink-500 capitalize">
                          {q.difficulty} · {new Date(q.date).toLocaleDateString()}
                        </p>
                      </div>
                      <span
                        className={`font-mono text-xs font-semibold px-2 py-1 rounded ${
                          pct >= 80
                            ? 'bg-sage-50 text-sage-700'
                            : pct >= 50
                            ? 'bg-ochre-50 text-ochre-600'
                            : 'bg-terracotta-50 text-terracotta-700'
                        }`}
                      >
                        {pct}%
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="paper-panel rounded-2xl p-5 space-y-3">
            <h2 className="font-serif text-lg font-semibold text-ink-950">At a Glance</h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-ink-500">Quizzes completed</span>
                <span className="font-mono font-medium text-ink-950">{quizHistory.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-500">Tutor threads</span>
                <span className="font-mono font-medium text-ink-950">{conversations.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-500 flex items-center gap-1.5">
                  <BookMarked className="w-3.5 h-3.5" />
                  Saved notes
                </span>
                <span className="font-mono font-medium text-ink-950">{savedItems.length}</span>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
