import React, { useEffect, useState } from 'react';
import { CheckCircleIcon, ClockIcon, XCircleIcon } from './Icons';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function QuizPlayer({ quiz, quizMode, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const questions = quiz.questions;
  const currentQuestion = questions[currentIndex];
  const selectedOption = answers[currentIndex];
  const isAnswered = selectedOption !== undefined;
  const showInstantFeedback = quizMode === 'instant' && isAnswered;

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  function selectOption(optionIdx) {
    if (quizMode === 'instant' && isAnswered) {
      return;
    }
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIdx,
    }));
  }

  function handleNext() {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      onComplete(answers, elapsedSeconds);
    }
  }

  function handlePrev() {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }

  useEffect(() => {
    function onKeyDown(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const key = e.key.toUpperCase();
      const idxFromNumber = ['1', '2', '3', '4'].indexOf(key);
      const idxFromLetter = OPTION_LETTERS.indexOf(key);
      const optionIdx = idxFromNumber !== -1 ? idxFromNumber : idxFromLetter;

      if (optionIdx !== -1 && optionIdx < currentQuestion.options.length) {
        e.preventDefault();
        selectOption(optionIdx);
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        if (quizMode === 'exam' || isAnswered) {
          e.preventDefault();
          handleNext();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className="player-shell">
      <div className="card quiz-topbar">
        <div className="quiz-title-group">
          <div className="badge-row">
            <span className="provider-badge">
              {quiz.provider === 'demo' ? 'Demo Mode' : `${quiz.provider.toUpperCase()} · ${quiz.model}`}
            </span>
            <span className="mode-badge">
              {quizMode === 'instant' ? 'Instant Feedback' : 'Exam Mode'}
            </span>
          </div>
          <h1>{quiz.title}</h1>
          {quiz.summary && <p className="quiz-summary">{quiz.summary}</p>}
        </div>

        <div className="quiz-stats-right">
          <div className="timer-pill">
            <ClockIcon size={15} />
            <span>{formatDuration(elapsedSeconds)}</span>
          </div>
          <span className="answered-counter">
            {answeredCount}/{questions.length} answered
          </span>
        </div>
      </div>

      <div className="progress-track" aria-label={`Question ${currentIndex + 1} of ${questions.length}`}>
        <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="card question-card">
        <div className="question-meta">
          <span className="question-number">
            Question {currentIndex + 1} of {questions.length}
          </span>
          <div className="question-tags">
            {currentQuestion.concept && <span className="concept-tag">{currentQuestion.concept}</span>}
            <span className={`diff-tag diff-${currentQuestion.difficulty}`}>
              {currentQuestion.difficulty}
            </span>
          </div>
        </div>

        <h2 className="question-prompt">{currentQuestion.question}</h2>

        <div className="options-list" role="radiogroup" aria-label="Answer choices">
          {currentQuestion.options.map((optionText, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOption = idx === currentQuestion.answerIndex;

            let stateClass = '';
            if (showInstantFeedback) {
              if (isCorrectOption) stateClass = 'correct';
              else if (isSelected) stateClass = 'incorrect';
            } else if (isSelected) {
              stateClass = 'selected';
            }

            return (
              <button
                key={`${currentQuestion.id}-opt-${idx}`}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`option-btn ${stateClass}`}
                onClick={() => selectOption(idx)}
              >
                <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                <span className="option-text">{optionText}</span>
                {showInstantFeedback && isCorrectOption && (
                  <span className="option-status-icon correct">
                    <CheckCircleIcon size={18} />
                  </span>
                )}
                {showInstantFeedback && isSelected && !isCorrectOption && (
                  <span className="option-status-icon incorrect">
                    <XCircleIcon size={18} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {showInstantFeedback && (
          <div
            className={`explanation-box ${
              selectedOption === currentQuestion.answerIndex ? 'is-correct' : 'is-incorrect'
            }`}
          >
            <div className="explanation-header">
              <strong>
                {selectedOption === currentQuestion.answerIndex
                  ? 'Correct!'
                  : `Incorrect — Correct answer is ${OPTION_LETTERS[currentQuestion.answerIndex]}`}
              </strong>
            </div>
            <p>{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="question-nav">
          <div className="question-dots" aria-label="Jump to question">
            {questions.map((q, idx) => {
              const userChoice = answers[idx];
              let dotClass = '';
              if (idx === currentIndex) dotClass += ' current';
              if (userChoice !== undefined) {
                if (quizMode === 'instant') {
                  dotClass += userChoice === q.answerIndex ? ' dot-correct' : ' dot-wrong';
                } else {
                  dotClass += ' dot-answered';
                }
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`q-dot${dotClass}`}
                  onClick={() => setCurrentIndex(idx)}
                  title={`Question ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="nav-buttons">
            <button
              type="button"
              className="btn btn-ghost"
              disabled={currentIndex === 0}
              onClick={handlePrev}
            >
              Previous
            </button>

            <button
              type="button"
              className="btn btn-primary"
              disabled={quizMode === 'instant' && !isAnswered}
              onClick={handleNext}
            >
              {currentIndex === questions.length - 1 ? 'Finish & Review' : 'Next Question'}
            </button>
          </div>
        </div>
      </div>

      <p className="keyboard-hint">
        Keyboard shortcuts: press <kbd>1</kbd>–<kbd>4</kbd> or <kbd>A</kbd>–<kbd>D</kbd> to answer,{' '}
        <kbd>Enter</kbd> or <kbd>→</kbd> for next.
      </p>
    </div>
  );
}
