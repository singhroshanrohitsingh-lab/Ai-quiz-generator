const { normalizeQuizPayload } = require('../utils/quizSchema');
const { generateDemoQuiz } = require('./demoGenerator');

function buildQuizPrompt({ topic, notes, numQuestions, difficulty }) {
  const hasNotes = Boolean(notes && notes.trim());
  const difficultyInstruction =
    difficulty === 'mixed'
      ? 'Mix easy, medium, and hard questions progressively.'
      : `Make all questions ${difficulty} difficulty.`;

  const sourceBlock = hasNotes
    ? `SOURCE NOTES:\n"""\n${notes.trim().slice(0, 35000)}\n"""\n${topic ? `\nFOCUS TOPIC: ${topic.trim()}\n` : ''}`
    : `TOPIC: ${topic.trim()}\n`;

  return `You are an expert educator and assessment designer.
Generate exactly ${numQuestions} high-quality multiple-choice questions (MCQs).
${difficultyInstruction}

${sourceBlock}
Requirements:
1. ${hasNotes ? 'Base questions strictly and accurately on the provided SOURCE NOTES.' : 'Cover key concepts, edge cases, and practical understanding of the TOPIC.'}
2. Each question must have exactly 4 plausible, distinct options (no "All of the above" filler unless truly warranted).
3. Exactly one option is correct, indicated by "answerIndex" (integer 0, 1, 2, or 3).
4. Vary the position of the correct answer across questions (do not always put it at index 0).
5. Provide a clear, educational "explanation" explaining why the correct answer is right and why the main distractors are wrong.
6. Return ONLY valid JSON matching this exact schema:
{
  "title": "Concise Quiz Title",
  "summary": "1-2 sentence overview of what this quiz tests.",
  "questions": [
    {
      "question": "Question text?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answerIndex": 2,
      "difficulty": "easy" | "medium" | "hard",
      "concept": "Short 2-3 word concept tag",
      "explanation": "Clear explanation of the correct answer and distractors."
    }
  ]
}`;
}

async function callGemini({ prompt, apiKey, model = 'gemini-2.5-flash' }) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: 'application/json',
      },
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data?.error?.message || `Gemini API request failed (${response.status})`;
    throw new Error(message);
  }

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Gemini returned an empty response.');
  }

  return text;
}

async function callOpenAI({ prompt, apiKey, model = 'gpt-4o-mini' }) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: 'You are an expert quiz generator that always replies with valid JSON.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data?.error?.message || `OpenAI API request failed (${response.status})`;
    throw new Error(message);
  }

  const text = data?.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error('OpenAI returned an empty response.');
  }

  return text;
}

async function generateQuiz({
  topic = '',
  notes = '',
  numQuestions = 5,
  difficulty = 'mixed',
  provider = 'auto',
  model,
  apiKey,
}) {
  const clampedCount = Math.min(Math.max(Number(numQuestions) || 5, 1), 20);
  const fallbackTitle = topic?.trim() ? `${topic.trim()} Quiz` : 'Study Notes Quiz';

  const geminiKey = (provider === 'gemini' ? apiKey : '') || process.env.GEMINI_API_KEY || '';
  const openaiKey = (provider === 'openai' ? apiKey : '') || process.env.OPENAI_API_KEY || '';

  let selectedProvider = provider;
  if (selectedProvider === 'auto') {
    if (geminiKey) selectedProvider = 'gemini';
    else if (openaiKey) selectedProvider = 'openai';
    else selectedProvider = 'demo';
  }

  if (selectedProvider === 'demo') {
    const demoPayload = generateDemoQuiz({
      topic,
      notes,
      numQuestions: clampedCount,
      difficulty,
    });
    return {
      ...normalizeQuizPayload(demoPayload, fallbackTitle, difficulty),
      provider: 'demo',
      model: 'offline-smart-extractor',
    };
  }

  const prompt = buildQuizPrompt({
    topic,
    notes,
    numQuestions: clampedCount,
    difficulty,
  });

  if (selectedProvider === 'gemini') {
    const keyToUse = apiKey?.trim() || process.env.GEMINI_API_KEY;
    if (!keyToUse) {
      throw new Error('Gemini API key is required. Enter your key in AI Settings or switch to Demo Mode.');
    }
    const chosenModel = model?.trim() || 'gemini-2.5-flash';
    const raw = await callGemini({ prompt, apiKey: keyToUse, model: chosenModel });
    return {
      ...normalizeQuizPayload(raw, fallbackTitle, difficulty),
      provider: 'gemini',
      model: chosenModel,
    };
  }

  if (selectedProvider === 'openai') {
    const keyToUse = apiKey?.trim() || process.env.OPENAI_API_KEY;
    if (!keyToUse) {
      throw new Error('OpenAI API key is required. Enter your key in AI Settings or switch to Demo Mode.');
    }
    const chosenModel = model?.trim() || 'gpt-4o-mini';
    const raw = await callOpenAI({ prompt, apiKey: keyToUse, model: chosenModel });
    return {
      ...normalizeQuizPayload(raw, fallbackTitle, difficulty),
      provider: 'openai',
      model: chosenModel,
    };
  }

  throw new Error(`Unsupported AI provider "${selectedProvider}".`);
}

module.exports = {
  generateQuiz,
};
