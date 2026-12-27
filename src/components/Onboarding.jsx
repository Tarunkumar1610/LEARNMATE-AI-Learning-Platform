import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, BookOpen } from 'lucide-react';
import { SUBJECTS, SKILL_LEVELS, LEARNING_GOALS } from '../data/subjects.js';

export default function Onboarding({ initialProfile, onComplete }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState(initialProfile?.name || '');
  const [selectedSubjects, setSelectedSubjects] = useState(
    initialProfile?.subjects?.length ? initialProfile.subjects : ['mathematics', 'computer-science']
  );
  const [level, setLevel] = useState(initialProfile?.level || 'intermediate');
  const [goal, setGoal] = useState(initialProfile?.goal || 'deep-mastery');
  const [dailyGoalQuizzes, setDailyGoalQuizzes] = useState(initialProfile?.dailyGoalQuizzes || 2);
  const [error, setError] = useState('');

  const toggleSubject = (id) => {
    setError('');
    setSelectedSubjects((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    if (step === 0 && !name.trim()) {
      setError('Please enter your name so we can personalise your study space.');
      return;
    }
    if (step === 1 && selectedSubjects.length === 0) {
      setError('Select at least one subject to build your learning path.');
      return;
    }
    setError('');
    if (step < 2) {
      setStep(step + 1);
    } else {
      onComplete({
        name: name.trim(),
        onboarded: true,
        subjects: selectedSubjects,
        level,
        goal,
        dailyGoalQuizzes,
        dailyGoalMinutes: dailyGoalQuizzes * 10,
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl paper-panel rounded-2xl p-6 sm:p-10 animate-enter">
        {/* Brand header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-ink-950 text-paper-50 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif font-semibold text-lg tracking-tight text-ink-950">
                LEARNMATE
              </span>
              <p className="text-[11px] text-ink-500 -mt-0.5">Personal Learning Companion</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5" aria-label={`Step ${step + 1} of 3`}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === step ? 'w-7 bg-terracotta-500' : i < step ? 'w-3 bg-sage-500' : 'w-3 bg-paper-300'
                }`}
              />
            ))}
          </div>
        </div>

        {step === 0 && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-terracotta-600 mb-2">
                Welcome
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink-950 leading-tight">
                A calmer, sharper way to learn what matters.
              </h1>
              <p className="mt-3 text-ink-500 leading-relaxed max-w-lg">
                Pair a thoughtful AI tutor with focused quizzes that adapt to your pace.
                Let’s set up your desk in under a minute.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <label htmlFor="learner-name" className="block text-sm font-medium text-ink-900">
                What should we call you?
              </label>
              <input
                id="learner-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                placeholder="e.g., Maya, Arjun, Sam..."
                className="field-input text-base py-3"
                autoFocus
              />
              {error && <p className="text-sm text-terracotta-600">{error}</p>}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-terracotta-600 mb-2">
                Step 2 of 3
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-950">
                What are you studying?
              </h2>
              <p className="mt-2 text-ink-500">
                Choose the subjects you’d like on your shelf. You can change these anytime.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SUBJECTS.map((subject) => {
                const selected = selectedSubjects.includes(subject.id);
                return (
                  <button
                    key={subject.id}
                    type="button"
                    onClick={() => toggleSubject(subject.id)}
                    className={`text-left p-4 rounded-xl border transition-all duration-150 ${
                      selected
                        ? 'bg-terracotta-50/70 border-terracotta-500 shadow-sm'
                        : 'bg-paper-50 border-paper-300 hover:border-paper-400 hover:bg-paper-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-ink-950">{subject.name}</p>
                        <p className="text-xs text-ink-500 mt-1">{subject.tagline}</p>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          selected
                            ? 'bg-terracotta-500 text-paper-50'
                            : 'border border-paper-400 bg-paper-50'
                        }`}
                      >
                        {selected && <Check className="w-3 h-3" />}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
            {error && <p className="text-sm text-terracotta-600">{error}</p>}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-terracotta-600 mb-2">
                Step 3 of 3
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-950">
                Set your comfort level & pace
              </h2>
              <p className="mt-2 text-ink-500">
                Your tutor uses this to pitch explanations at just the right depth.
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-sm font-medium text-ink-900">Starting level</p>
              <div className="grid grid-cols-1 gap-2.5">
                {SKILL_LEVELS.map((lvl) => {
                  const active = level === lvl.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setLevel(lvl.id)}
                      className={`text-left p-3.5 rounded-xl border transition-all ${
                        active
                          ? 'bg-sage-50 border-sage-500'
                          : 'bg-paper-50 border-paper-300 hover:bg-paper-100'
                      }`}
                    >
                      <p className="font-medium text-sm text-ink-950">{lvl.label}</p>
                      <p className="text-xs text-ink-500 mt-0.5">{lvl.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="space-y-2">
                <p className="text-sm font-medium text-ink-900">Primary focus</p>
                <div className="flex flex-wrap gap-2">
                  {LEARNING_GOALS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGoal(g.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                        goal === g.id
                          ? 'bg-ink-950 text-paper-50 border-ink-950'
                          : 'bg-paper-50 text-ink-700 border-paper-300 hover:bg-paper-200'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-ink-900">Optional daily target</p>
                <div className="flex items-center gap-2">
                  {[1, 2, 3].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setDailyGoalQuizzes(n)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
                        dailyGoalQuizzes === n
                          ? 'bg-terracotta-500 text-paper-50 border-terracotta-500'
                          : 'bg-paper-50 text-ink-700 border-paper-300 hover:bg-paper-200'
                      }`}
                    >
                      {n} {n === 1 ? 'quiz' : 'quizzes'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-paper-200 flex items-center justify-between">
          {step > 0 ? (
            <button type="button" onClick={() => setStep(step - 1)} className="btn-ghost">
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          ) : (
            <span className="text-xs text-ink-400">Stored privately in your browser</span>
          )}

          <button type="button" onClick={handleNext} className="btn-primary">
            {step === 2 ? 'Enter your study space' : 'Continue'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
