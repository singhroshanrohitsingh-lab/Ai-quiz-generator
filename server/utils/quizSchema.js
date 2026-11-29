const VALID_DIFFICULTIES = new Set(['easy', 'medium', 'hard']);

/**
 * Strips optional markdown code fences and parses JSON returned by an LLM.
 */
function parseJsonPayload(rawText) {
  if (typeof rawText !== 'string') {
    throw new Error('AI response was empty or not a string.');
  }

  let cleaned = rawText.trim();
  const fenceMatch = cleaned.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenceMatch) {
    cleaned = fenceMatch[1].trim();
  } else {
    const firstBrace = cleaned.indexOf('{');
    const firstBracket = cleaned.indexOf('[');
    const startIdx =
      firstBrace === -1
        ? firstBracket
        : firstBracket === -1
          ? firstBrace
          : Math.min(firstBrace, firstBracket);
    if (startIdx > 0) {
      cleaned = cleaned.slice(startIdx);
    }
  }

  return JSON.parse(cleaned);
}

function resolveAnswerIndex(item, options) {
  if (Number.isInteger(item.answerIndex) && item.answerIndex >= 0 && item.answerIndex < options.length) {
    return item.answerIndex;
  }

  if (typeof item.correctAnswer === 'number' && item.correctAnswer >= 0 && item.correctAnswer < options.length) {
    return item.correctAnswer;
  }

  const rawAnswer = item.correctAnswer ?? item.answer ?? item.correctOption;
  if (typeof rawAnswer === 'string') {
    const trimmed = rawAnswer.trim();
    const letterIndex = ['A', 'B', 'C', 'D'].indexOf(trimmed.toUpperCase());
    if (letterIndex !== -1 && letterIndex < options.length) {
      return letterIndex;
    }

    const exactIdx = options.findIndex((opt) => opt.toLowerCase() === trimmed.toLowerCase());
    if (exactIdx !== -1) {
      return exactIdx;
    }
  }

  return 0;
}

/**
 * Validates and normalizes a raw quiz object from an LLM or demo generator.
 */
function normalizeQuizPayload(rawPayload, fallbackTitle = 'Generated Quiz', requestedDifficulty = 'mixed') {
  const payload = typeof rawPayload === 'string' ? parseJsonPayload(rawPayload) : rawPayload;
  const rawQuestions = Array.isArray(payload) ? payload : payload?.questions;

  if (!Array.isArray(rawQuestions) || rawQuestions.length === 0) {
    throw new Error('The generator did not return any questions.');
  }

  const questions = rawQuestions
    .map((item, idx) => {
      if (!item || typeof item.question !== 'string' || !item.question.trim()) {
        return null;
      }

      const rawOptions = Array.isArray(item.options) ? item.options : [];
      const options = rawOptions
        .map((opt) => String(opt).replace(/^[A-D][).:\-]\s*/i, '').trim())
        .filter(Boolean)
        .slice(0, 4);

      if (options.length < 2) {
        return null;
      }

      while (options.length < 4) {
        options.push(`None of the above (${options.length + 1})`);
      }

      const answerIndex = resolveAnswerIndex(item, options);
      const rawDiff = typeof item.difficulty === 'string' ? item.difficulty.toLowerCase().trim() : '';
      const difficulty = VALID_DIFFICULTIES.has(rawDiff)
        ? rawDiff
        : VALID_DIFFICULTIES.has(requestedDifficulty)
          ? requestedDifficulty
          : 'medium';

      const explanation =
        typeof item.explanation === 'string' && item.explanation.trim()
          ? item.explanation.trim()
          : `The correct answer is "${options[answerIndex]}".`;

      return {
        id: item.id ? String(item.id) : `q-${idx + 1}`,
        question: item.question.trim(),
        options,
        answerIndex,
        explanation,
        difficulty,
        concept: typeof item.concept === 'string' && item.concept.trim() ? item.concept.trim() : undefined,
      };
    })
    .filter(Boolean);

  if (questions.length === 0) {
    throw new Error('No valid multiple-choice questions could be parsed from the response.');
  }

  return {
    title:
      typeof payload?.title === 'string' && payload.title.trim()
        ? payload.title.trim()
        : fallbackTitle,
    summary:
      typeof payload?.summary === 'string' && payload.summary.trim()
        ? payload.summary.trim()
        : `A ${questions.length}-question multiple-choice quiz.`,
    questions,
  };
}

module.exports = {
  normalizeQuizPayload,
  parseJsonPayload,
};
