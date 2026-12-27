import React from 'react';
import { Award, TrendingUp, ArrowRight, RotateCcw } from 'lucide-react';
import { SUBJECTS, getSubjectById } from '../data/subjects.js';
import { ACHIEVEMENT_DEFS } from '../utils/storage.js';

export default function ProgressView({ state, onStartQuickQuiz, onResetData }) {
  const { quizHistory, streak, achievements } = state;

  const totalQuestions = quizHistory.reduce((acc, q) => acc + q.total, 0);
  const totalCorrect = quizHistory.reduce((acc, q) => acc + q.correct, 0);
  const overallAccuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : null;

  const subjectRows = SUBJECTS.map((sub) => {
    const attempts = quizHistory.filter((q) => q.subjectId === sub.id);
    const total = attempts.reduce((a, b) => a + b.total, 0);
    const correct = attempts.reduce((a, b) => a + b.correct, 0);
    return {
      ...sub,
      attempts: attempts.length,
      total,
      accuracy: total > 0 ? Math.round((correct / total) * 100) : null,
    };
  }).filter((row) => row.attempts > 0);

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-enter">
      <header className="pb-5 border-b border-paper-300 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-terracotta-600 mb-1.5">
            Personal Analytics
          </p>
          <h1 className="font-serif text-3xl font-semibold text-ink-950">Your Learning Progress</h1>
          <p className="mt-2 text-ink-500">
            Track real accuracy across subjects, spot topics worth revisiting, and celebrate steady milestones.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetData}
          className="btn-ghost text-xs text-ink-500 hover:text-terracotta-600 shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset local data
        </button>
      </header>

      {/* Meaningful summary strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="paper-panel rounded-2xl p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-ink-500">
            Overall Accuracy
          </p>
          <p className="font-serif text-3xl font-semibold text-ink-950 mt-1">
            {overallAccuracy !== null ? `${overallAccuracy}%` : '—'}
          </p>
          <p className="text-xs text-ink-500 mt-1">
            {totalCorrect} of {totalQuestions} questions answered correctly
          </p>
        </div>

        <div className="paper-panel rounded-2xl p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-ink-500">
            Quizzes Completed
          </p>
          <p className="font-serif text-3xl font-semibold text-ink-950 mt-1">
            {quizHistory.length}
          </p>
          <p className="text-xs text-ink-500 mt-1">
            Across {subjectRows.length} active {subjectRows.length === 1 ? 'subject' : 'subjects'}
          </p>
        </div>

        <div className="paper-panel rounded-2xl p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-ink-500">
            Longest Streak
          </p>
          <p className="font-serif text-3xl font-semibold text-ink-950 mt-1">
            {streak.longest || 0} {streak.longest === 1 ? 'day' : 'days'}
          </p>
          <p className="text-xs text-ink-500 mt-1">Current streak: {streak.current || 0} days</p>
        </div>
      </div>

      {/* Subject-wise breakdown */}
      <section className="paper-panel rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-sage-600" />
          <h2 className="font-serif text-xl font-semibold text-ink-950">
            Performance by Subject
          </h2>
        </div>

        {subjectRows.length === 0 ? (
          <p className="text-sm text-ink-500 py-4">
            Complete a quiz to see your subject-by-subject accuracy and tailored revision recommendations.
          </p>
        ) : (
          <div className="space-y-4">
            {subjectRows.map((row) => (
              <div key={row.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-ink-950">{row.name}</span>
                    <span className="text-xs text-ink-400">
                      ({row.attempts} {row.attempts === 1 ? 'quiz' : 'quizzes'})
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-ink-900">
                      {row.accuracy}%
                    </span>
                    <button
                      type="button"
                      onClick={() => onStartQuickQuiz(row.id)}
                      className="text-xs font-medium text-terracotta-600 hover:underline inline-flex items-center gap-0.5"
                    >
                      Practice <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-full bg-paper-200 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${row.accuracy}%`,
                      backgroundColor: row.barColor,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Achievements */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-ochre-600" />
          <h2 className="font-serif text-xl font-semibold text-ink-950">Milestones</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {ACHIEVEMENT_DEFS.map((ach) => {
            const unlocked = achievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`rounded-xl p-4 border transition-colors ${
                  unlocked
                    ? 'bg-ochre-50/70 border-ochre-100'
                    : 'bg-paper-50 border-paper-200 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium text-sm text-ink-950">{ach.title}</p>
                  <span
                    className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded ${
                      unlocked
                        ? 'bg-ochre-100 text-ochre-600'
                        : 'bg-paper-200 text-ink-500'
                    }`}
                  >
                    {unlocked ? 'Earned' : 'Locked'}
                  </span>
                </div>
                <p className="text-xs text-ink-500">{ach.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
