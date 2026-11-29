import React from 'react';
import { SparklesIcon } from './Icons';

export default function Header({ stage, onResetHome, serverHealth }) {
  const hasEnvKeys =
    serverHealth?.configuredProviders?.gemini || serverHealth?.configuredProviders?.openai;

  return (
    <header className="app-header">
      <div className="container header-inner">
        <button type="button" className="brand-button" onClick={onResetHome}>
          <span className="brand-badge">
            <SparklesIcon size={18} />
          </span>
          <span className="brand-text">
            <strong>QuizCraft AI</strong>
            <span>Notes &amp; Topic MCQ Studio</span>
          </span>
        </button>

        <div className="header-meta">
          {stage !== 'setup' && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onResetHome}>
              + New Quiz
            </button>
          )}
          <span
            className={`status-pill ${serverHealth ? 'status-online' : 'status-offline'}`}
            title={
              serverHealth
                ? hasEnvKeys
                  ? 'Backend connected with server API key configured'
                  : 'Backend connected (Demo mode + BYOK ready)'
                : 'Checking backend connection'
            }
          >
            <span className="status-dot" />
            {serverHealth ? 'API Ready' : 'Connecting...'}
          </span>
        </div>
      </div>
    </header>
  );
}
