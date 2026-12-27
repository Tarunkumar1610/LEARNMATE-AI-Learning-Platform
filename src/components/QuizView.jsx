import React, { useEffect, useState } from 'react';
import {
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  MessageSquareText,
  Bookmark,
  BookmarkCheck,
  Sparkles,
} from 'lucide-react';
import { SUBJECTS, getSubjectById } from '../data/subjects.js';
import { generateQuiz } from '../data/questionBank.js';

export default function QuizView({
  initialSubjectId = 'all',
  profile,
  onCompleteQuiz,
  onAskTutor,
  onSaveItem,
  savedItems,
}) {
  const [phase, setPhase] = useState('setup'); // setup | active | results
  const [subjectId, setSubjectId] = useState(
    initialSubjectId || profile.subjects?.[0] || 'mathematics'
  );
  const [topic, setTopic] = useState('all');
  const [difficulty, setDifficulty] = useState(profile.level || 'all');
  const [count, setCount] = useState(5);
  const [timed, setTimed] = useState(false);

  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (initialSubjectId && initialSubjectId !== 'all') {
      setSubjectId(initialSubjectId);
      setTopic('all');
    }
  }, [initialSubjectId]);

  useEffect(() => {
    if (phase !== 'active' || !timed || answered) return;
    if (secondsLeft <= 0) {
      handleSelectOption(-1);
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [phase, timed, answered, secondsLeft]);

  const currentSubjectObj = subjectId === 'all' ? null : getSubjectById(subjectId);
  const availableTopics = currentSubjectObj ? currentSubjectObj.topics : [];

  const startQuiz = () => {
    const qs = generateQuiz({ subjectId, topic, difficulty, count });
    setQuestions(qs);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswered(false);
    setAnswers([]);
    setSecondsLeft(45);
    setPhase('active');
  };

  const handleSelectOption = (idx) => {
    if (answered) return;
    const q = questions[currentIdx];
    setSelectedOption(idx);
    setAnswered(true);
    setAnswers((prev) => [
      ...prev,
      {
        questionId: q.id,
        question: q.question,
        subjectId: q.subjectId,
        topic: q.topic,
        options: q.options,
        selectedIndex: idx,
        correctIndex: q.correctIndex,
        isCorrect: idx === q.correctIndex,
        explanation: q.explanation,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
      setAnswered(false);
      setSecondsLeft(45);
    } else {
      const finalCorrect = answers.filter((a) => a.isCorrect).length;
      const attempt = {
        id: `quiz-${Date.now()}`,
        subjectId: subjectId === 'all' ? answers[0]?.subjectId || 'mathematics' : subjectId,
        topic,
        difficulty: difficulty === 'all' ? 'mixed' : difficulty,
        total: questions.length,
        correct: finalCorrect,
        date: new Date().toISOString(),
        details: answers,
      };
      onCompleteQuiz(attempt);
      setPhase('results');
    }
  };

  const isSaved = (title) => savedItems.some((item) => item.title === title);

  if (phase === 'setup') {
    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-enter">
        <header className="pb-5 border-b border-paper-300">
          <p className="text-xs font-medium uppercase tracking-widest text-terracotta-600 mb-1.5">
            Interactive Quiz Engine
          </p>
          <h1 className="font-serif text-3xl font-semibold text-ink-950">
            Test your understanding
          </h1>
          <p className="mt-2 text-ink-500">
            Configure a focused session with instant feedback, explanations, and direct follow-up with your AI tutor.
          </p>
        </header>

        <div className="paper-panel rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="quiz-subject" className="block text-sm font-medium text-ink-900">
                Subject
              </label>
              <select
                id="quiz-subject"
                value={subjectId}
                onChange={(e) => {
                  setSubjectId(e.target.value);
                  setTopic('all');
                }}
                className="field-input"
              >
                <option value="all">All Subjects (Mixed)</option>
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="quiz-topic" className="block text-sm font-medium text-ink-900">
                Topic
              </label>
              <select
                id="quiz-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                disabled={availableTopics.length === 0}
                className="field-input disabled:opacity-50"
              >
                <option value="all">All Topics</option>
                {availableTopics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="quiz-difficulty" className="block text-sm font-medium text-ink-900">
                Difficulty
              </label>
              <select
                id="quiz-difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="field-input"
              >
                <option value="all">Mixed Levels</option>
                <option value="foundational">Foundational</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="quiz-count" className="block text-sm font-medium text-ink-900">
                Length
              </label>
              <select
                id="quiz-count"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="field-input"
              >
                <option value={3}>3 questions (Quick check)</option>
                <option value={5}>5 questions (Standard)</option>
                <option value={8}>8 questions (Deep practice)</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-paper-200">
            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={timed}
                onChange={(e) => setTimed(e.target.checked)}
                className="w-4 h-4 rounded border-paper-400 text-terracotta-500 focus:ring-terracotta-500"
              />
              <span className="text-sm text-ink-700 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-ink-500" />
                Timed challenge (45s per question)
              </span>
            </label>

            <button type="button" onClick={startQuiz} className="btn-primary px-6">
              <Sparkles className="w-4 h-4" />
              Begin quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'active') {
    const q = questions[currentIdx];
    const progressPct = Math.round(((currentIdx + (answered ? 1 : 0)) / questions.length) * 100);
    const sub = getSubjectById(q.subjectId);
    const saved = isSaved(q.question);

    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-enter">
        {/* Progress bar & status */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-ink-500">
              Question {currentIdx + 1} / {questions.length}
            </span>
            <span className={`badge-editorial ${sub.accentBg} ${sub.accentText}`}>
              {sub.name}
            </span>
            <span className="text-xs text-ink-500 hidden sm:inline capitalize">{q.topic}</span>
          </div>
          {timed && !answered && (
            <span
              className={`font-mono text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${
                secondsLeft <= 10
                  ? 'bg-terracotta-50 text-terracotta-700 border border-terracotta-100'
                  : 'bg-paper-200 text-ink-900'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {secondsLeft}s
            </span>
          )}
        </div>

        <div className="w-full h-1.5 rounded-full bg-paper-200 overflow-hidden">
          <div
            className="h-full bg-terracotta-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Question card */}
        <article className="paper-panel rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink-950 leading-snug">
            {q.question}
          </h2>

          <div className="space-y-3" role="radiogroup" aria-label="Answer choices">
            {q.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === q.correctIndex;
              let styleClass =
                'bg-paper-50 border-paper-300 text-ink-900 hover:bg-paper-100 hover:border-paper-400';

              if (answered) {
                if (isCorrect) {
                  styleClass = 'bg-sage-50 border-sage-500 text-sage-700';
                } else if (isSelected && !isCorrect) {
                  styleClass = 'bg-terracotta-50 border-terracotta-500 text-terracotta-700';
                } else {
                  styleClass = 'bg-paper-50 border-paper-200 text-ink-400';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-150 flex items-start gap-3 ${styleClass}`}
                >
                  <span className="font-mono text-xs font-semibold w-6 h-6 rounded-md bg-paper-200/80 text-ink-700 flex items-center justify-center shrink-0 mt-0.5">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1 text-sm sm:text-[15px] leading-relaxed">{opt}</span>
                  {answered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-sage-600 shrink-0" />
                  )}
                  {answered && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-terracotta-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="pt-5 border-t border-paper-200 space-y-4 animate-enter">
              <div
                className={`p-4 rounded-xl border text-sm leading-relaxed ${
                  selectedOption === q.correctIndex
                    ? 'bg-sage-50/70 border-sage-100 text-ink-900'
                    : 'bg-terracotta-50/70 border-terracotta-100 text-ink-900'
                }`}
              >
                <p className="font-semibold mb-1">
                  {selectedOption === q.correctIndex
                    ? 'Well reasoned!'
                    : selectedOption === -1
                    ? 'Time ran out — here is the explanation:'
                    : 'Not quite — here is why:'}
                </p>
                <p className="text-ink-700">{q.explanation}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSaveItem({
                        type: 'explanation',
                        subject: sub.name,
                        title: q.question,
                        content: q.explanation,
                      })
                    }
                    disabled={saved}
                    className="btn-secondary py-2 text-xs"
                  >
                    {saved ? (
                      <>
                        <BookmarkCheck className="w-3.5 h-3.5 text-sage-600" />
                        Saved
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" />
                        Save explanation
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onAskTutor({
                        subject: sub.name,
                        topic: q.topic,
                        missedQuestion: q.question,
                        prompt: `Can you help me understand this question step by step: "${q.question}"`,
                      })
                    }
                    className="btn-ghost py-2 text-xs text-sage-700 hover:bg-sage-50"
                  >
                    <MessageSquareText className="w-3.5 h-3.5" />
                    Ask AI Tutor
                  </button>
                </div>

                <button type="button" onClick={handleNext} className="btn-primary">
                  {currentIdx + 1 < questions.length ? 'Next question' : 'See results'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </article>
      </div>
    );
  }

  // Results phase
  const total = questions.length;
  const correct = answers.filter((a) => a.isCorrect).length;
  const pct = Math.round((correct / total) * 100);
  const missed = answers.filter((a) => !a.isCorrect);

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-enter">
      <div className="paper-panel rounded-2xl p-6 sm:p-8 text-center space-y-4">
        <p className="text-xs font-medium uppercase tracking-widest text-sage-600">
          Session Complete
        </p>
        <h1 className="font-serif text-4xl font-semibold text-ink-950">
          {correct} / {total} correct ({pct}%)
        </h1>
        <p className="text-ink-500 max-w-md mx-auto">
          {pct === 100
            ? 'Flawless run. You clearly have a strong command of this material.'
            : pct >= 70
            ? 'Solid progress. Review any missed items below to lock in full mastery.'
            : 'Good warm-up. Walk through the missed questions with your AI tutor to build confidence.'}
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => setPhase('setup')} className="btn-secondary">
            <RotateCcw className="w-4 h-4" />
            New quiz
          </button>
          <button type="button" onClick={startQuiz} className="btn-primary">
            Retry set
          </button>
        </div>
      </div>

      {missed.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-semibold text-ink-950">
            Questions to revisit ({missed.length})
          </h2>
          {missed.map((m) => {
            const sub = getSubjectById(m.subjectId);
            return (
              <div key={m.questionId} className="paper-panel rounded-xl p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-medium text-terracotta-600">
                      {sub.name} · {m.topic}
                    </span>
                    <p className="font-medium text-ink-950 mt-0.5">{m.question}</p>
                  </div>
                </div>
                <p className="text-sm text-ink-700 leading-relaxed">{m.explanation}</p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onAskTutor({
                        subject: sub.name,
                        topic: m.topic,
                        missedQuestion: m.question,
                        prompt: `I missed this question: "${m.question}". Could you explain the core concept and give me a quick analogy?`,
                      })
                    }
                    className="btn-accent py-2 text-xs"
                  >
                    <MessageSquareText className="w-3.5 h-3.5" />
                    Discuss with AI Tutor
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
