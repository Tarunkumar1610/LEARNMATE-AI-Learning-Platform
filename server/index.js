import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

const SYSTEM_PROMPT = `You are LEARNMATE, a warm, encouraging, and deeply knowledgeable personal learning tutor.
Your goal is to help students genuinely understand concepts rather than merely handing them answers.
Guidelines:
- Explain complex ideas clearly with analogies and concrete examples.
- Break problem-solving into numbered steps.
- Adapt your depth to the learner's stated subject and skill level.
- End with a short reflective check-in question when appropriate.
- Keep responses well-structured using crisp paragraphs, short bullet lists, and clear bold terms.`;

app.get('/api/health', (_req, res) => {
  const provider = (process.env.AI_PROVIDER || 'gemini').toLowerCase();
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY);
  const live = provider === 'openai' ? hasOpenAI : hasGemini;

  res.json({
    ok: true,
    mode: live ? 'live' : 'demo',
    provider: live ? provider : 'demo',
  });
});

app.post('/api/tutor', async (req, res) => {
  try {
    const { messages = [], context = {} } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Please provide at least one message.' });
    }

    const provider = (process.env.AI_PROVIDER || 'gemini').toLowerCase();
    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    const contextLines = [];
    if (context.subject) contextLines.push(`Subject: ${context.subject}`);
    if (context.level) contextLines.push(`Skill level: ${context.level}`);
    if (context.topic) contextLines.push(`Topic focus: ${context.topic}`);
    if (context.missedQuestion) {
      contextLines.push(`Student recently missed this question: "${context.missedQuestion}"`);
    }

    const fullSystem = contextLines.length
      ? `${SYSTEM_PROMPT}\n\nLearner context:\n${contextLines.join('\n')}`
      : SYSTEM_PROMPT;

    if (provider === 'openai' && openaiKey) {
      const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: fullSystem },
            ...messages.slice(-14).map((m) => ({
              role: m.role === 'assistant' ? 'assistant' : 'user',
              content: String(m.content || ''),
            })),
          ],
          temperature: 0.65,
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        return res.status(502).json({
          error: 'OpenAI API request failed.',
          details: errText.slice(0, 300),
        });
      }

      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content?.trim();
      if (!reply) {
        return res.status(502).json({ error: 'Received an empty response from OpenAI.' });
      }

      return res.json({ reply, mode: 'live', provider: 'openai', model });
    }

    if (geminiKey) {
      const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
        geminiKey
      )}`;

      const contents = messages.slice(-14).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(m.content || '') }],
      }));

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: fullSystem }] },
          contents,
          generationConfig: { temperature: 0.65 },
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        return res.status(502).json({
          error: 'Gemini API request failed.',
          details: errText.slice(0, 300),
        });
      }

      const data = await response.json();
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (!reply) {
        return res.status(502).json({ error: 'Received an empty response from Gemini.' });
      }

      return res.json({ reply, mode: 'live', provider: 'gemini', model });
    }

    return res.status(200).json({
      mode: 'demo',
      provider: 'demo',
      reply: null,
      message: 'No AI API key configured on the server. Using demonstration mode.',
    });
  } catch (err) {
    console.error('Tutor API error:', err);
    return res.status(500).json({ error: 'Internal server error while contacting tutor service.' });
  }
});

app.listen(PORT, () => {
  console.log(`LEARNMATE API server running on http://localhost:${PORT}`);
});
