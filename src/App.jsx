import React, { useEffect, useState } from 'react';
import { Menu, Award, BookOpen } from 'lucide-react';
import Sidebar from './components/Sidebar.jsx';
import Onboarding from './components/Onboarding.jsx';
import HomeView from './components/HomeView.jsx';
import QuizView from './components/QuizView.jsx';
import TutorView from './components/TutorView.jsx';
import ProgressView from './components/ProgressView.jsx';
import SavedView from './components/SavedView.jsx';
import {
  DEFAULT_STATE,
  ACHIEVEMENT_DEFS,
  loadState,
  saveState,
  clearState,
  computeUpdatedStreak,
} from './utils/storage.js';

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [activeView, setActiveView] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [quizSubject, setQuizSubject] = useState('all');
  const [pendingPrompt, setPendingPrompt] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3600);
  };

  const evaluateAchievements = (nextState) => {
    const unlocked = [...(nextState.achievements || [])];
    const newlyEarned = [];
    for (const def of ACHIEVEMENT_DEFS) {
      if (!unlocked.includes(def.id) && def.check(nextState)) {
        unlocked.push(def.id);
        newlyEarned.push(def.title);
      }
    }
    if (newlyEarned.length > 0) {
      showToast(`Milestone unlocked: ${newlyEarned[0]}`);
    }
    return { ...nextState, achievements: unlocked };
  };

  const handleCompleteOnboarding = (profile) => {
    setState((prev) => ({
      ...prev,
      profile,
    }));
    setEditingProfile(false);
    setActiveView('home');
  };

  const handleCompleteQuiz = (attempt) => {
    setState((prev) => {
      const updated = {
        ...prev,
        quizHistory: [...prev.quizHistory, attempt],
        streak: computeUpdatedStreak(prev.streak),
      };
      return evaluateAchievements(updated);
    });
  };

  const handleCreateConversation = ({ title, subject }) => {
    const conv = {
      id: `conv-${Date.now()}`,
      title: title || 'New conversation',
      subject: subject || 'General Studies',
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      conversations: [conv, ...prev.conversations],
      activeConversationId: conv.id,
    }));
    return conv;
  };

  const handleUpdateConversation = (convId, patch) => {
    setState((prev) => {
      const conversations = prev.conversations.map((c) =>
        c.id === convId ? { ...c, ...patch } : c
      );
      const updated = {
        ...prev,
        conversations,
        streak: computeUpdatedStreak(prev.streak),
      };
      return evaluateAchievements(updated);
    });
  };

  const handleDeleteConversation = (convId) => {
    setState((prev) => {
      const conversations = prev.conversations.filter((c) => c.id !== convId);
      return {
        ...prev,
        conversations,
        activeConversationId:
          prev.activeConversationId === convId
            ? conversations[0]?.id || null
            : prev.activeConversationId,
      };
    });
  };

  const handleSaveItem = ({ type, subject, title, content }) => {
    setState((prev) => {
      if (prev.savedItems.some((item) => item.content === content)) return prev;
      const newItem = {
        id: `save-${Date.now()}`,
        type,
        subject,
        title,
        content,
        createdAt: new Date().toISOString(),
      };
      showToast('Saved to your notes');
      const updated = { ...prev, savedItems: [...prev.savedItems, newItem] };
      return evaluateAchievements(updated);
    });
  };

  const handleDeleteSavedItem = (id) => {
    setState((prev) => ({
      ...prev,
      savedItems: prev.savedItems.filter((item) => item.id !== id),
    }));
  };

  const handleAskTutorFromAnywhere = (payload) => {
    setPendingPrompt(payload);
    setActiveView('tutor');
  };

  const handleStartQuickQuiz = (subjectId) => {
    setQuizSubject(subjectId);
    setActiveView('quiz');
  };

  const handleResetData = () => {
    if (window.confirm('Reset all local quiz history, tutor conversations, and saved notes?')) {
      clearState();
      setState(DEFAULT_STATE);
      setActiveView('home');
    }
  };

  if (!state.profile.onboarded || editingProfile) {
    return (
      <Onboarding
        initialProfile={state.profile}
        onComplete={handleCompleteOnboarding}
      />
    );
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar
        activeView={activeView}
        onNavigate={setActiveView}
        profile={state.profile}
        streak={state.streak}
        savedCount={state.savedItems.length}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onEditProfile={() => setEditingProfile(true)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 z-30 bg-paper-50/95 backdrop-blur-sm border-b border-paper-300 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="p-2 -ml-2 rounded-lg text-ink-700 hover:bg-paper-200"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-ink-950 text-paper-50 flex items-center justify-center">
                <BookOpen className="w-3.5 h-3.5" />
              </div>
              <span className="font-serif font-semibold text-base text-ink-950">LEARNMATE</span>
            </div>
          </div>
          <span className="font-mono text-xs text-ochre-600 font-semibold">
            {state.streak.current}d streak
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {activeView === 'home' && (
            <HomeView
              state={state}
              onNavigate={setActiveView}
              onStartQuickQuiz={handleStartQuickQuiz}
              onAskTutor={handleAskTutorFromAnywhere}
            />
          )}

          {activeView === 'quiz' && (
            <QuizView
              initialSubjectId={quizSubject}
              profile={state.profile}
              onCompleteQuiz={handleCompleteQuiz}
              onAskTutor={handleAskTutorFromAnywhere}
              onSaveItem={handleSaveItem}
              savedItems={state.savedItems}
            />
          )}

          {activeView === 'tutor' && (
            <TutorView
              conversations={state.conversations}
              activeConversationId={state.activeConversationId}
              onSelectConversation={(id) =>
                setState((prev) => ({ ...prev, activeConversationId: id }))
              }
              onCreateConversation={handleCreateConversation}
              onUpdateConversation={handleUpdateConversation}
              onDeleteConversation={handleDeleteConversation}
              profile={state.profile}
              pendingPrompt={pendingPrompt}
              onClearPendingPrompt={() => setPendingPrompt(null)}
              onSaveItem={handleSaveItem}
              savedItems={state.savedItems}
            />
          )}

          {activeView === 'progress' && (
            <ProgressView
              state={state}
              onStartQuickQuiz={handleStartQuickQuiz}
              onResetData={handleResetData}
            />
          )}

          {activeView === 'saved' && (
            <SavedView savedItems={state.savedItems} onDeleteItem={handleDeleteSavedItem} />
          )}
        </main>
      </div>

      {/* Subtle Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-ink-950 text-paper-50 text-sm shadow-soft animate-enter"
        >
          <Award className="w-4 h-4 text-ochre-100" />
          {toast}
        </div>
      )}
    </div>
  );
}
