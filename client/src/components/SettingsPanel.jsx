import React from 'react';
import { SparklesIcon } from './Icons';

const QUESTION_COUNTS = [3, 5, 8, 10, 15];
const DIFFICULTIES = [
  { value: 'mixed', label: 'Mixed' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

const MODEL_OPTIONS = {
  gemini: [
    { value: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash (Fast & Balanced)' },
    { value: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro (Deep Reasoning)' },
  ],
  openai: [
    { value: 'gpt-4o-mini', label: 'GPT-4o mini (Fast & Cost-Effective)' },
    { value: 'gpt-4.1-mini', label: 'GPT-4.1 mini' },
    { value: 'gpt-4o', label: 'GPT-4o' },
  ],
};

export default function SettingsPanel({
  numQuestions,
  onNumQuestionsChange,
  difficulty,
  onDifficultyChange,
  quizMode,
  onQuizModeChange,
  provider,
  onProviderChange,
  model,
  onModelChange,
  apiKey,
  onApiKeyChange,
  serverHealth,
  canGenerate,
  isGenerating,
  error,
  onGenerate,
}) {
  const serverHasGemini = Boolean(serverHealth?.configuredProviders?.gemini);
  const serverHasOpenAI = Boolean(serverHealth?.configuredProviders?.openai);

  function handleProviderSelect(nextProvider) {
    onProviderChange(nextProvider);
    if (nextProvider === 'gemini') {
      onModelChange(MODEL_OPTIONS.gemini[0].value);
    } else if (nextProvider === 'openai') {
      onModelChange(MODEL_OPTIONS.openai[0].value);
    } else {
      onModelChange('');
    }
  }

  return (
    <aside className="card settings-card">
      <div className="settings-header">
        <h2>Quiz Settings</h2>
        <p>Customize difficulty, study mode, and AI engine.</p>
      </div>

      <div className="setting-group">
        <span className="field-label">Number of Questions</span>
        <div className="pill-group">
          {QUESTION_COUNTS.map((count) => (
            <button
              key={count}
              type="button"
              className={`pill-btn ${numQuestions === count ? 'active' : ''}`}
              onClick={() => onNumQuestionsChange(count)}
            >
              {count}
            </button>
          ))}
        </div>
      </div>

      <div className="setting-group">
        <span className="field-label">Difficulty</span>
        <div className="pill-group">
          {DIFFICULTIES.map((diff) => (
            <button
              key={diff.value}
              type="button"
              className={`pill-btn ${difficulty === diff.value ? 'active' : ''}`}
              onClick={() => onDifficultyChange(diff.value)}
            >
              {diff.label}
            </button>
          ))}
        </div>
      </div>

      <div className="setting-group">
        <span className="field-label">Study Mode</span>
        <div className="mode-toggle-grid">
          <button
            type="button"
            className={`mode-card ${quizMode === 'instant' ? 'active' : ''}`}
            onClick={() => onQuizModeChange('instant')}
          >
            <strong>Instant Feedback</strong>
            <span>See answer &amp; explanation after each question</span>
          </button>
          <button
            type="button"
            className={`mode-card ${quizMode === 'exam' ? 'active' : ''}`}
            onClick={() => onQuizModeChange('exam')}
          >
            <strong>Exam Mode</strong>
            <span>Answer all questions first, review at the end</span>
          </button>
        </div>
      </div>

      <div className="divider" />

      <div className="setting-group">
        <label className="field-label" htmlFor="provider-select">
          AI Provider
        </label>
        <select
          id="provider-select"
          className="select-input"
          value={provider}
          onChange={(e) => handleProviderSelect(e.target.value)}
        >
          <option value="auto">
            {serverHasGemini || serverHasOpenAI
              ? 'Auto (Server Key / Demo Fallback)'
              : 'Demo / Offline Mode (No Key Required)'}
          </option>
          <option value="gemini">Google Gemini (BYOK / Env)</option>
          <option value="openai">OpenAI (BYOK / Env)</option>
          <option value="demo">Force Offline Demo Mode</option>
        </select>

        {provider === 'auto' && !serverHasGemini && !serverHasOpenAI && (
          <p className="field-hint">
            Works immediately offline: extracts MCQs directly from your uploaded notes or uses built-in topic banks. Choose Gemini or OpenAI to unlock any custom topic with an API key.
          </p>
        )}

        {(provider === 'gemini' || provider === 'openai') && (
          <div className="provider-subfields">
            <div>
              <label className="field-label" htmlFor="model-select">
                Model
              </label>
              <select
                id="model-select"
                className="select-input"
                value={model}
                onChange={(e) => onModelChange(e.target.value)}
              >
                {MODEL_OPTIONS[provider].map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="field-label" htmlFor="api-key-input">
                {provider === 'gemini' ? 'Gemini API Key' : 'OpenAI API Key'}
                {((provider === 'gemini' && serverHasGemini) ||
                  (provider === 'openai' && serverHasOpenAI)) && (
                  <span className="env-badge">Server key detected</span>
                )}
              </label>
              <input
                id="api-key-input"
                type="password"
                className="text-input"
                placeholder={
                  (provider === 'gemini' && serverHasGemini) ||
                  (provider === 'openai' && serverHasOpenAI)
                    ? 'Optional (leave blank to use server .env key)'
                    : provider === 'gemini'
                      ? 'AIza...'
                      : 'sk-...'
                }
                value={apiKey}
                onChange={(e) => onApiKeyChange(e.target.value)}
                autoComplete="off"
              />
              <p className="field-hint">
                Stored only in your browser session memory; sent directly to the local Express API to call the provider.
              </p>
            </div>
          </div>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <button
        type="button"
        className="btn btn-primary btn-lg generate-btn"
        disabled={!canGenerate || isGenerating}
        onClick={onGenerate}
      >
        <SparklesIcon size={18} />
        <span>{isGenerating ? 'Generating Quiz...' : 'Generate MCQs'}</span>
      </button>
    </aside>
  );
}
