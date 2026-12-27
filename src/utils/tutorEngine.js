const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

export async function checkTutorHealth() {
  try {
    const res = await fetch(`${API_BASE}/api/health`, { method: 'GET' });
    if (!res.ok) return { mode: 'demo', provider: 'demo' };
    return await res.json();
  } catch {
    return { mode: 'demo', provider: 'demo' };
  }
}

export async function askTutor({ messages, context = {} }) {
  try {
    const res = await fetch(`${API_BASE}/api/tutor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, context }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.mode === 'live' && data.reply) {
        return {
          reply: data.reply,
          mode: 'live',
          provider: data.provider || 'ai',
        };
      }
    }
  } catch {
    // Backend unreachable (e.g. GitHub Pages static build) -> fall back cleanly to Demo Mode
  }

  // Clearly labeled demonstration response
  const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')?.content || '';
  return {
    reply: buildDemoResponse(lastUserMessage, context),
    mode: 'demo',
    provider: 'demo',
  };
}

function buildDemoResponse(question, context) {
  const q = question.toLowerCase();
  const subject = context.subject || 'your subject';
  const level = context.level || 'intermediate';

  if (q.includes('determinant') || q.includes('matrix') || q.includes('linear algebra')) {
    return `Here is a clear way to picture **determinants** (${level} level):

1. **Core intuition:** Think of a 2×2 matrix as a transformation that stretches, rotates, or squashes a unit square of area 1.
2. **What the number means:** The determinant is simply the *new area* of that transformed square (with a minus sign if space gets flipped).
3. **Why zero matters:** If **det(A) = 0**, the square has collapsed onto a line or a point—area is zero, so you can no longer invert the transformation to recover the original input.

*Quick check:* If a matrix doubles the height and triples the width of a rectangle, what would its determinant be?`;
  }

  if (q.includes('binary search') || q.includes('big o') || q.includes('o(log n)') || q.includes('algorithm')) {
    return `Let's break down **O(log n)** and **binary search** step by step:

1. **Why sorting helps:** Because the array is sorted, checking the middle element immediately tells you which half *cannot* hold your target.
2. **Halving each step:** With 1,000 items, the search shrinks: 1000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1.
3. **The takeaway:** That's only about **10 comparisons** instead of up to 1,000. In general, log₂(n) grows extremely slowly as n gets large.

*Quick check:* What would happen if you ran binary search on an *unsorted* array?`;
  }

  if (q.includes('newton') || q.includes('force') || q.includes('acceleration') || q.includes('momentum')) {
    return `Let's walk through **Newton's Second Law (F = ma)** carefully:

1. **Rewrite for intuition:** Write it as **a = F / m**. Acceleration is how quickly velocity changes.
2. **Double the push (F):** With the same mass, twice the net force creates **twice the acceleration**.
3. **Double the mass (m):** With the same push, twice the mass cuts the acceleration in half because heavier objects resist change more (inertia).

*Quick check:* If you apply a constant 10 N net force to a 2 kg cart, what is its acceleration?`;
  }

  if (context.missedQuestion) {
    return `Let's review this question together so the underlying idea clicks:

> "${context.missedQuestion}"

1. **Identify the key principle:** Pause and name the core definition or rule this question tests inside **${subject}**.
2. **Test the options:** Eliminate any answer that describes a related concept rather than the exact mechanism asked for.
3. **Build a memory anchor:** Write a one-sentence analogy in your own words to make it stick next time.

Would you like me to give you a similar practice example to verify your understanding?`;
  }

  return `Great question about **${subject}** (${level} level). Here is a structured way to think about "${question.slice(0, 120)}${question.length > 120 ? '…' : ''}":

1. **Start with the core idea:** Strip away jargon and ask what fundamental problem this concept solves.
2. **Connect to an example:** Walk through one concrete case with small numbers or an everyday analogy.
3. **Check edge cases:** Ask yourself *when does this rule break down or change?*

*(Note: This response is generated in **Demonstration Mode** because no live AI API key is connected to the backend. Configure \`GEMINI_API_KEY\` or \`OPENAI_API_KEY\` in your \`.env\` file and run \`npm run server\` to enable live AI tutoring.)*`;
}
