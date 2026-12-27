const STORAGE_KEY = 'learnmate_state_v1';

export const DEFAULT_STATE = {
  profile: {
    name: '',
    onboarded: false,
    subjects: ['mathematics', 'computer-science'],
    level: 'intermediate',
    goal: 'deep-mastery',
    dailyGoalMinutes: 20,
    dailyGoalQuizzes: 2,
  },
  streak: {
    current: 0,
    longest: 0,
    lastActiveDate: null,
  },
  quizHistory: [],
  conversations: [],
  activeConversationId: null,
  savedItems: [],
  achievements: [],
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
      streak: { ...DEFAULT_STATE.streak, ...(parsed.streak || {}) },
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      conversations: Array.isArray(parsed.conversations) ? parsed.conversations : [],
      savedItems: Array.isArray(parsed.savedItems) ? parsed.savedItems : [],
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function computeUpdatedStreak(currentStreak) {
  const today = getTodayKey();
  if (currentStreak.lastActiveDate === today) {
    return currentStreak;
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);

  const nextCurrent = currentStreak.lastActiveDate === yesterdayKey ? currentStreak.current + 1 : 1;
  return {
    current: nextCurrent,
    longest: Math.max(currentStreak.longest || 0, nextCurrent),
    lastActiveDate: today,
  };
}

export const ACHIEVEMENT_DEFS = [
  {
    id: 'first-quiz',
    title: 'First Step',
    description: 'Completed your very first quiz session.',
    check: (state) => state.quizHistory.length >= 1,
  },
  {
    id: 'five-quizzes',
    title: 'Steady Learner',
    description: 'Completed 5 quiz sessions.',
    check: (state) => state.quizHistory.length >= 5,
  },
  {
    id: 'perfect-score',
    title: 'Crystal Clear',
    description: 'Scored 100% on a quiz.',
    check: (state) => state.quizHistory.some((q) => q.total > 0 && q.correct === q.total),
  },
  {
    id: 'curious-mind',
    title: 'Curious Mind',
    description: 'Started a conversation with the AI tutor.',
    check: (state) => state.conversations.some((c) => c.messages.length >= 2),
  },
  {
    id: 'bookworm',
    title: 'Collector of Insights',
    description: 'Saved 3 explanations or concepts for review.',
    check: (state) => state.savedItems.length >= 3,
  },
  {
    id: 'three-day-streak',
    title: 'Momentum',
    description: 'Reached a 3-day learning streak.',
    check: (state) => state.streak.longest >= 3,
  },
];
