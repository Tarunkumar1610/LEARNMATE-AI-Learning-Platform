export const SUBJECTS = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    tagline: 'Algebra, calculus, probability & proof',
    color: 'terracotta',
    accentBg: 'bg-terracotta-50',
    accentText: 'text-terracotta-700',
    accentBorder: 'border-terracotta-100',
    barColor: '#C25934',
    topics: ['Linear Algebra', 'Calculus', 'Probability', 'Number Theory'],
  },
  {
    id: 'computer-science',
    name: 'Computer Science',
    tagline: 'Algorithms, data structures & systems',
    color: 'sage',
    accentBg: 'bg-sage-50',
    accentText: 'text-sage-700',
    accentBorder: 'border-sage-100',
    barColor: '#3B6E54',
    topics: ['Algorithms', 'Data Structures', 'Operating Systems', 'Databases'],
  },
  {
    id: 'physics',
    name: 'Physics',
    tagline: 'Mechanics, waves, electricity & quantum',
    color: 'ochre',
    accentBg: 'bg-ochre-50',
    accentText: 'text-ochre-600',
    accentBorder: 'border-ochre-100',
    barColor: '#B5811C',
    topics: ['Classical Mechanics', 'Thermodynamics', 'Electromagnetism', 'Optics'],
  },
  {
    id: 'biology',
    name: 'Biology',
    tagline: 'Cells, genetics, evolution & ecology',
    color: 'sage',
    accentBg: 'bg-sage-50',
    accentText: 'text-sage-700',
    accentBorder: 'border-sage-100',
    barColor: '#2D5842',
    topics: ['Cell Biology', 'Genetics', 'Human Physiology', 'Ecology'],
  },
  {
    id: 'history',
    name: 'World History',
    tagline: 'Civilisations, revolutions & modern era',
    color: 'terracotta',
    accentBg: 'bg-terracotta-50',
    accentText: 'text-terracotta-700',
    accentBorder: 'border-terracotta-100',
    barColor: '#A84826',
    topics: ['Ancient Empires', 'Renaissance', 'Industrial Revolution', 'Modern History'],
  },
  {
    id: 'literature',
    name: 'Literature & Writing',
    tagline: 'Rhetoric, narrative craft & literary theory',
    color: 'ochre',
    accentBg: 'bg-ochre-50',
    accentText: 'text-ochre-600',
    accentBorder: 'border-ochre-100',
    barColor: '#926612',
    topics: ['Literary Devices', 'Narrative Structure', 'Rhetoric', 'World Classics'],
  },
];

export const SKILL_LEVELS = [
  {
    id: 'foundational',
    label: 'Foundational',
    description: 'Building core intuition with gentle examples and clear definitions.',
  },
  {
    id: 'intermediate',
    label: 'Intermediate',
    description: 'Connecting concepts, solving multi-step problems and testing fluency.',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    description: 'Tackling nuanced proofs, edge cases and exam-level synthesis.',
  },
];

export const LEARNING_GOALS = [
  { id: 'exam-prep', label: 'Prepare for exams' },
  { id: 'deep-mastery', label: 'Build deep understanding' },
  { id: 'daily-habit', label: 'Maintain a daily habit' },
  { id: 'fill-gaps', label: 'Close weak-spot gaps' },
];

export function getSubjectById(id) {
  return SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
}
