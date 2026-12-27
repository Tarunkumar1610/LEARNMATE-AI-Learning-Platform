export const QUESTION_BANK = [
  // Mathematics
  {
    id: 'math-1',
    subjectId: 'mathematics',
    topic: 'Linear Algebra',
    difficulty: 'foundational',
    question: 'What does it mean geometrically when the determinant of a 2×2 matrix is 0?',
    options: [
      'The matrix rotates vectors by 90 degrees',
      'The matrix squashes 2D space onto a line or a single point',
      'The matrix doubles the length of every vector',
      'The matrix has only positive entries',
    ],
    correctIndex: 1,
    explanation:
      'The determinant measures how a matrix scales area (in 2D). When det(A) = 0, the area collapses to zero, meaning the columns are linearly dependent and space is flattened onto a line or the origin.',
  },
  {
    id: 'math-2',
    subjectId: 'mathematics',
    topic: 'Calculus',
    difficulty: 'foundational',
    question: 'What is the derivative of f(x) = 3x² + 5x − 7?',
    options: ['6x + 5', '3x + 5', '6x² + 5', 'x³ + 5x²'],
    correctIndex: 0,
    explanation:
      'Using the power rule: d/dx(3x²) = 6x, d/dx(5x) = 5, and the derivative of a constant (−7) is 0. Combining these gives 6x + 5.',
  },
  {
    id: 'math-3',
    subjectId: 'mathematics',
    topic: 'Probability',
    difficulty: 'intermediate',
    question: 'If two events A and B are independent with P(A) = 0.4 and P(B) = 0.5, what is P(A and B)?',
    options: ['0.90', '0.20', '0.45', '0.10'],
    correctIndex: 1,
    explanation:
      'For independent events, the joint probability is the product of their individual probabilities: P(A ∩ B) = P(A) × P(B) = 0.4 × 0.5 = 0.20.',
  },
  {
    id: 'math-4',
    subjectId: 'mathematics',
    topic: 'Number Theory',
    difficulty: 'intermediate',
    question: 'Which statement is always true for any prime number p greater than 3?',
    options: [
      'p is divisible by 3',
      'p leaves a remainder of 1 or 5 when divided by 6',
      'p − 1 is always a prime number',
      'p ends in the digit 7',
    ],
    correctIndex: 1,
    explanation:
      'Every integer modulo 6 is 0, 1, 2, 3, 4, or 5. Multiples of 2 (0, 2, 4) and multiples of 3 (0, 3) cannot be prime for p > 3, so p must be congruent to 1 or 5 (mod 6).',
  },
  {
    id: 'math-5',
    subjectId: 'mathematics',
    topic: 'Calculus',
    difficulty: 'advanced',
    question: 'Which condition guarantees a local minimum at a critical point x = c where f′(c) = 0?',
    options: [
      'f″(c) < 0',
      'f″(c) = 0',
      'f″(c) > 0',
      'f(c) > 0',
    ],
    correctIndex: 2,
    explanation:
      'By the Second Derivative Test, if f′(c) = 0 and f″(c) > 0, the curve is concave up at c—like the bottom of a bowl—guaranteeing a strict local minimum.',
  },
  {
    id: 'math-6',
    subjectId: 'mathematics',
    topic: 'Linear Algebra',
    difficulty: 'advanced',
    question: 'If v is an eigenvector of matrix A with eigenvalue λ = 3, what is A²v?',
    options: ['3v', '6v', '9v', 'v + 3'],
    correctIndex: 2,
    explanation:
      'Since Av = 3v, applying A again gives A(Av) = A(3v) = 3(Av) = 3(3v) = 9v. In general, Aᵏv = λᵏv.',
  },

  // Computer Science
  {
    id: 'cs-1',
    subjectId: 'computer-science',
    topic: 'Algorithms',
    difficulty: 'foundational',
    question: 'What is the time complexity of binary search on a sorted array of n elements?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    correctIndex: 1,
    explanation:
      'Binary search halves the remaining search space on every comparison. The number of times you can halve n until reaching 1 is log₂(n), so it runs in O(log n).',
  },
  {
    id: 'cs-2',
    subjectId: 'computer-science',
    topic: 'Data Structures',
    difficulty: 'foundational',
    question: 'Which data structure follows the Last-In, First-Out (LIFO) principle?',
    options: ['Queue', 'Stack', 'Hash Map', 'Linked List'],
    correctIndex: 1,
    explanation:
      'A stack pushes and pops from the same end—just like a stack of plates—so the most recently added item is the first one removed (LIFO).',
  },
  {
    id: 'cs-3',
    subjectId: 'computer-science',
    topic: 'Algorithms',
    difficulty: 'intermediate',
    question: 'Why does Merge Sort maintain O(n log n) performance even in the worst case?',
    options: [
      'It uses a random pivot every time',
      'It always divides the array into two nearly equal halves',
      'It sorts the array in place without extra memory',
      'It skips comparing duplicate elements',
    ],
    correctIndex: 1,
    explanation:
      'Unlike Quicksort, whose worst case depends on unbalanced pivots, Merge Sort always splits at the midpoint, giving log n levels of recursion with O(n) merging work per level.',
  },
  {
    id: 'cs-4',
    subjectId: 'computer-science',
    topic: 'Databases',
    difficulty: 'intermediate',
    question: 'What is the primary purpose of a B-Tree index in a relational database?',
    options: [
      'To encrypt sensitive column values at rest',
      'To avoid full table scans by keeping keys sorted for fast lookups',
      'To automatically remove duplicate rows from tables',
      'To replace primary keys with random strings',
    ],
    correctIndex: 1,
    explanation:
      'A B-Tree index maintains sorted keys in a balanced tree structure so range queries and equality lookups traverse only a few pages instead of scanning the entire table.',
  },
  {
    id: 'cs-5',
    subjectId: 'computer-science',
    topic: 'Operating Systems',
    difficulty: 'advanced',
    question: 'Which of the following is NOT one of the four Coffman conditions required for deadlock?',
    options: [
      'Mutual exclusion',
      'Hold and wait',
      'Preemptive scheduling',
      'Circular wait',
    ],
    correctIndex: 2,
    explanation:
      'The four Coffman conditions for deadlock are mutual exclusion, hold and wait, NO preemption, and circular wait. Preemptive scheduling actually prevents deadlock.',
  },

  // Physics
  {
    id: 'phy-1',
    subjectId: 'physics',
    topic: 'Classical Mechanics',
    difficulty: 'foundational',
    question: 'According to Newton’s Second Law, if you double the net force on an object while keeping mass constant, its acceleration:',
    options: ['Halves', 'Stays the same', 'Doubles', 'Quadruples'],
    correctIndex: 2,
    explanation:
      'From F = ma, acceleration a = F / m. With mass constant, acceleration is directly proportional to net force, so doubling F doubles a.',
  },
  {
    id: 'phy-2',
    subjectId: 'physics',
    topic: 'Thermodynamics',
    difficulty: 'foundational',
    question: 'Which heat transfer mechanism does not require a physical medium?',
    options: ['Conduction', 'Convection', 'Radiation', 'Diffusion'],
    correctIndex: 2,
    explanation:
      'Thermal radiation travels as electromagnetic waves, allowing energy from the Sun to reach Earth through the vacuum of space.',
  },
  {
    id: 'phy-3',
    subjectId: 'physics',
    topic: 'Electromagnetism',
    difficulty: 'intermediate',
    question: 'In a circuit with two identical resistors in parallel, how does the equivalent resistance compare to a single resistor R?',
    options: ['2R', 'R', 'R / 2', 'R²'],
    correctIndex: 2,
    explanation:
      'For parallel resistors, 1/R_eq = 1/R + 1/R = 2/R, so R_eq = R/2. Providing two identical paths doubles the current capacity, halving total resistance.',
  },
  {
    id: 'phy-4',
    subjectId: 'physics',
    topic: 'Optics',
    difficulty: 'intermediate',
    question: 'What happens to a light ray when it passes from air into glass at an angle (excluding normal incidence)?',
    options: [
      'It bends away from the normal and speeds up',
      'It bends toward the normal and slows down',
      'It continues straight without changing speed',
      'It turns completely into heat',
    ],
    correctIndex: 1,
    explanation:
      'Glass has a higher refractive index than air. Light slows down in denser optical media, causing it to bend toward the normal according to Snell’s Law.',
  },
  {
    id: 'phy-5',
    subjectId: 'physics',
    topic: 'Thermodynamics',
    difficulty: 'advanced',
    question: 'Why can no real heat engine operating between temperatures T_hot and T_cold exceed the Carnot efficiency?',
    options: [
      'Real engines cannot use gas as a working fluid',
      'The Second Law of Thermodynamics limits reversible entropy transfer',
      'Friction always increases the temperature of the cold reservoir to zero',
      'Energy is destroyed inside the engine cylinder',
    ],
    correctIndex: 1,
    explanation:
      'Carnot efficiency η = 1 − T_cold/T_hot assumes a fully reversible cycle with zero net entropy increase. Any real engine introduces irreversibilities, increasing entropy and lowering efficiency.',
  },

  // Biology
  {
    id: 'bio-1',
    subjectId: 'biology',
    topic: 'Cell Biology',
    difficulty: 'foundational',
    question: 'Which organelle is primarily responsible for synthesizing ATP via cellular respiration?',
    options: ['Golgi apparatus', 'Mitochondrion', 'Lysosome', 'Ribosome'],
    correctIndex: 1,
    explanation:
      'Mitochondria carry out the citric acid cycle and oxidative phosphorylation, producing most of the cell’s usable ATP energy.',
  },
  {
    id: 'bio-2',
    subjectId: 'biology',
    topic: 'Genetics',
    difficulty: 'foundational',
    question: 'During which process is a DNA sequence copied into messenger RNA (mRNA)?',
    options: ['Translation', 'Transcription', 'Replication', 'Osmosis'],
    correctIndex: 1,
    explanation:
      'Transcription uses RNA polymerase to read a DNA template and build a complementary mRNA strand, which is later translated into protein at a ribosome.',
  },
  {
    id: 'bio-3',
    subjectId: 'biology',
    topic: 'Genetics',
    difficulty: 'intermediate',
    question: 'If two heterozygous parents (Aa × Aa) have offspring, what fraction are expected to show the dominant phenotype?',
    options: ['25%', '50%', '75%', '100%'],
    correctIndex: 2,
    explanation:
      'The Punnett square yields AA, Aa, Aa, and aa. Three of the four genotypes (75%) carry at least one dominant A allele and express the dominant phenotype.',
  },
  {
    id: 'bio-4',
    subjectId: 'biology',
    topic: 'Ecology',
    difficulty: 'intermediate',
    question: 'Roughly what percentage of energy is typically transferred from one trophic level to the next in an ecosystem?',
    options: ['1%', '10%', '50%', '90%'],
    correctIndex: 1,
    explanation:
      'Under the 10% rule, about 90% of energy is used for metabolism or lost as heat at each trophic level, leaving roughly 10% stored as biomass for the next level.',
  },

  // World History
  {
    id: 'his-1',
    subjectId: 'history',
    topic: 'Renaissance',
    difficulty: 'foundational',
    question: 'Which 15th-century invention dramatically accelerated the spread of Renaissance and Reformation ideas across Europe?',
    options: [
      'The steam locomotive',
      'Gutenberg’s movable-type printing press',
      'The magnetic compass',
      'The telegraph',
    ],
    correctIndex: 1,
    explanation:
      'Johannes Gutenberg’s movable-type press (c. 1440) lowered the cost of books drastically, allowing ideas to spread across borders far faster than hand-copied manuscripts.',
  },
  {
    id: 'his-2',
    subjectId: 'history',
    topic: 'Industrial Revolution',
    difficulty: 'intermediate',
    question: 'Which factor most directly enabled early factories in Britain to expand during the First Industrial Revolution?',
    options: [
      'Abundant coal reserves and mechanized textile inventions',
      'Instant global air freight networks',
      'Mandatory universal university education',
      'Complete absence of international trade',
    ],
    correctIndex: 0,
    explanation:
      'Accessible coal powered steam engines, while innovations like the spinning jenny and power loom transformed textile manufacturing and drew labor into industrial towns.',
  },
  {
    id: 'his-3',
    subjectId: 'history',
    topic: 'Ancient Empires',
    difficulty: 'intermediate',
    question: 'What was the primary role of the Silk Road in the ancient and medieval world?',
    options: [
      'A single paved military highway owned exclusively by Rome',
      'A network of overland and maritime trade routes connecting East Asia, South Asia, Persia, and the Mediterranean',
      'A canal built across Europe to carry grain',
      'A wall constructed to block trade with India',
    ],
    correctIndex: 1,
    explanation:
      'Rather than one road, the Silk Road was an interconnected web of routes along which silk, spices, paper, religions, technologies, and ideas traveled for centuries.',
  },

  // Literature & Writing
  {
    id: 'lit-1',
    subjectId: 'literature',
    topic: 'Literary Devices',
    difficulty: 'foundational',
    question: 'Which literary device is used in the sentence: "The old house sighed as the winter wind pressed against its shutters"?',
    options: ['Hyperbole', 'Personification', 'Alliteration', 'Oxymoron'],
    correctIndex: 1,
    explanation:
      'Personification gives human qualities or actions ("sighed") to an inanimate object ("the old house") to create mood and vivid imagery.',
  },
  {
    id: 'lit-2',
    subjectId: 'literature',
    topic: 'Rhetoric',
    difficulty: 'intermediate',
    question: 'In classical rhetoric, what does an appeal to "ethos" establish?',
    options: [
      'Emotional urgency in the audience',
      'The speaker’s credibility, character, and trustworthiness',
      'Statistical proof and deductive logic',
      'Rhythmic repetition of opening phrases',
    ],
    correctIndex: 1,
    explanation:
      'Aristotle defined ethos as the speaker’s perceived credibility and moral character—distinct from pathos (emotion) and logos (logical reasoning).',
  },
  {
    id: 'lit-3',
    subjectId: 'literature',
    topic: 'Narrative Structure',
    difficulty: 'intermediate',
    question: 'What is "in medias res" in storytelling?',
    options: [
      'Ending a story with an unresolved cliffhanger',
      'Opening a narrative directly in the middle of the action',
      'Writing exclusively in the second-person perspective',
      'Revealing the narrator is unreliable on the first page',
    ],
    correctIndex: 1,
    explanation:
      'Latin for "in the midst of things," in medias res drops the reader straight into a pivotal moment, later filling in backstory through dialogue or flashbacks.',
  },
];

export function generateQuiz({ subjectId, topic = 'all', difficulty = 'all', count = 5 }) {
  let pool = QUESTION_BANK.filter((q) => {
    const matchSubject = !subjectId || subjectId === 'all' || q.subjectId === subjectId;
    const matchTopic = !topic || topic === 'all' || q.topic === topic;
    const matchDiff = !difficulty || difficulty === 'all' || q.difficulty === difficulty;
    return matchSubject && matchTopic && matchDiff;
  });

  // Graceful fallback if narrow filter returns too few questions
  if (pool.length < count && subjectId && subjectId !== 'all') {
    const fallback = QUESTION_BANK.filter((q) => q.subjectId === subjectId);
    const ids = new Set(pool.map((q) => q.id));
    for (const q of fallback) {
      if (!ids.has(q.id)) pool.push(q);
    }
  }
  if (pool.length < count) {
    const ids = new Set(pool.map((q) => q.id));
    for (const q of QUESTION_BANK) {
      if (!ids.has(q.id)) pool.push(q);
    }
  }

  // Shuffle deterministically-safe via Fisher-Yates
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, Math.min(count, shuffled.length));
}
