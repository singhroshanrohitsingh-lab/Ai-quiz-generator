import React, { useState } from 'react';
import {
  CheckCircleIcon,
  ClockIcon,
  DownloadIcon,
  RotateCcwIcon,
  SparklesIcon,
  XCircleIcon,
} from './Icons';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function ResultsReview({
  quiz,
  answers,
  elapsedSeconds,
  onRetry,
  onNewQuiz,
}) {
  const [filter, setFilter] = useState('all');

  const questions = quiz.questions;
  const total = questions.length;
  const correctCount = questions.reduce(
    (sum, q, idx) => sum + (answers[idx] === q.answerIndex ? 1 : 0),
    0
  );
  const answeredCount = Object.keys(answers).length;
  const incorrectCount = total - correctCount;
  const percentage = Math.round((correctCount / total) * 100);

  let performanceLabel = 'Keep Practicing';
  if (percentage >= 90) performanceLabel = 'Outstanding Mastery';
  else if (percentage >= 75) performanceLabel = 'Strong Understanding';
  else if (percentage >= 50) performanceLabel = 'Good Progress';

  const filteredQuestions = questions
    .map((q, idx) => ({ ...q, originalIndex: idx, userAnswer: answers[idx] }))
    .filter((item) => {
      if (filter === 'correct') return item.userAnswer === item.answerIndex;
      if (filter === 'incorrect') return item.userAnswer !== item.answerIndex;
      return true;
    });

  function handleExportMarkdown() {
    const lines = [
      `# ${quiz.title}`,
      '',
      quiz.summary ? `> ${quiz.summary}\n` : '',
      `**Score:** ${correctCount}/${total} (${percentage}%)  `,
      `**Time:** ${formatDuration(elapsedSeconds)}`,
      '',
      '---',
      '',
    ];

    questions.forEach((q, idx) => {
      lines.push(`### ${idx + 1}. ${q.question}`);
      lines.push('');
      q.options.forEach((opt, optIdx) => {
        const marker = optIdx === q.answerIndex ? '✅' : '  ';
        lines.push(`- ${marker} **${OPTION_LETTERS[optIdx]}.** ${opt}`);
      });
      lines.push('');
      lines.push(`**Correct Answer:** ${OPTION_LETTERS[q.answerIndex]} — ${q.options[q.answerIndex]}`);
      lines.push(`**Explanation:** ${q.explanation}`);
      lines.push('');
    });

    const slug = quiz.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    downloadFile(lines.join('\n'), `${slug || 'ai-quiz'}.md`, 'text/markdown;charset=utf-8');
  }

  function handleExportJson() {
    const payload = {
      ...quiz,
      score: { correct: correctCount, total, percentage, elapsedSeconds },
      userAnswers: answers,
    };
    const slug = quiz.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    downloadFile(JSON.stringify(payload, null, 2), `${slug || 'ai-quiz'}.json`, 'application/json');
  }

  return (
    <div className="results-shell">
      <section className="card score-hero">
        <div className="score-ring-wrap">
          <div
            className="score-ring"
            style={{ '--score-deg': `${Math.round((percentage / 100) * 360)}deg` }}
          >
            <div className="score-ring-inner">
              <strong>{percentage}%</strong>
              <span>Score</span>
            </div>
          </div>
        </div>

        <div className="score-details">
          <span className="provider-badge">
            {quiz.provider === 'demo' ? 'Demo Mode' : `${quiz.provider.toUpperCase()} · ${quiz.model}`}
          </span>
          <h1>{performanceLabel}</h1>
          <p className="score-subtitle">{quiz.title}</p>

          <div className="stat-pills">
            <div className="stat-pill stat-correct">
              <CheckCircleIcon size={16} />
              <span>{correctCount} Correct</span>
            </div>
            <div className="stat-pill stat-wrong">
              <XCircleIcon size={16} />
              <span>{incorrectCount} Missed</span>
            </div>
            <div className="stat-pill">
              <ClockIcon size={16} />
              <span>{formatDuration(elapsedSeconds)}</span>
            </div>
            {answeredCount < total && (
              <div className="stat-pill">
                <span>{total - answeredCount} Unanswered</span>
              </div>
            )}
          </div>

          <div className="results-actions">
            <button type="button" className="btn btn-primary" onClick={onRetry}>
              <RotateCcwIcon size={16} />
              <span>Retry Quiz</span>
            </button>
            <button type="button" className="btn btn-secondary" onClick={onNewQuiz}>
              <SparklesIcon size={16} />
              <span>Generate New Quiz</span>
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleExportMarkdown}>
              <DownloadIcon size={16} />
              <span>Export Study Sheet (.md)</span>
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleExportJson}>
              <DownloadIcon size={16} />
              <span>Export JSON</span>
            </button>
          </div>
        </div>
      </section>

      <section className="review-section">
        <div className="review-header">
          <h2>Answers &amp; Explanations</h2>
          <div className="filter-pills">
            <button
              type="button"
              className={`pill-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({total})
            </button>
            <button
              type="button"
              className={`pill-btn ${filter === 'incorrect' ? 'active' : ''}`}
              onClick={() => setFilter('incorrect')}
            >
              Missed ({incorrectCount})
            </button>
            <button
              type="button"
              className={`pill-btn ${filter === 'correct' ? 'active' : ''}`}
              onClick={() => setFilter('correct')}
            >
              Correct ({correctCount})
            </button>
          </div>
        </div>

        <div className="review-list">
          {filteredQuestions.map((item) => {
            const isCorrect = item.userAnswer === item.answerIndex;
            const isSkipped = item.userAnswer === undefined;

            return (
              <article key={item.id} className="card review-card">
                <div className="question-meta">
                  <span className="question-number">Question {item.originalIndex + 1}</span>
                  <div className="question-tags">
                    {item.concept && <span className="concept-tag">{item.concept}</span>}
                    <span className={`diff-tag diff-${item.difficulty}`}>{item.difficulty}</span>
                    <span className={`result-tag ${isCorrect ? 'pass' : 'fail'}`}>
                      {isCorrect ? 'Correct' : isSkipped ? 'Skipped' : 'Incorrect'}
                    </span>
                  </div>
                </div>

                <h3 className="review-question">{item.question}</h3>

                <div className="review-options">
                  {item.options.map((opt, optIdx) => {
                    const isAnswer = optIdx === item.answerIndex;
                    const isUserPick = optIdx === item.userAnswer;
                    let cls = 'review-option';
                    if (isAnswer) cls += ' is-answer';
                    else if (isUserPick) cls += ' is-wrong-pick';

                    return (
                      <div key={`${item.id}-rev-${optIdx}`} className={cls}>
                        <span className="option-letter">{OPTION_LETTERS[optIdx]}</span>
                        <span className="option-text">{opt}</span>
                        {isAnswer && <span className="option-tag answer-tag">Correct Answer</span>}
                        {!isAnswer && isUserPick && (
                          <span className="option-tag pick-tag">Your Choice</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="explanation-box is-neutral">
                  <strong>Explanation:</strong>
                  <p>{item.explanation}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
