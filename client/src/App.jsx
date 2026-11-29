import React, { useEffect, useState } from 'react';
import { fetchHealth, generateQuizRequest } from './api/quizApi';
import Header from './components/Header';
import InputPanel from './components/InputPanel';
import QuizPlayer from './components/QuizPlayer';
import ResultsReview from './components/ResultsReview';
import SettingsPanel from './components/SettingsPanel';

export default function App() {
  const [stage, setStage] = useState('setup');
  const [serverHealth, setServerHealth] = useState(null);

  const [inputMode, setInputMode] = useState('topic');
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');

  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState('mixed');
  const [quizMode, setQuizMode] = useState('instant');

  const [provider, setProvider] = useState('auto');
  const [model, setModel] = useState('');
  const [apiKey, setApiKey] = useState(() => sessionStorage.getItem('quizcraft_api_key') || '');

  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const [quiz, setQuiz] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [attemptKey, setAttemptKey] = useState(0);

  useEffect(() => {
    fetchHealth()
      .then(setServerHealth)
      .catch(() => setServerHealth(null));
  }, []);

  function handleApiKeyChange(nextKey) {
    setApiKey(nextKey);
    if (nextKey) {
      sessionStorage.setItem('quizcraft_api_key', nextKey);
    } else {
      sessionStorage.removeItem('quizcraft_api_key');
    }
  }

  const canGenerate =
    inputMode === 'topic' ? topic.trim().length > 0 : notes.trim().length > 0;

  async function handleGenerateQuiz() {
    setError('');
    setIsGenerating(true);

    try {
      const payload = {
        topic: topic.trim(),
        notes: inputMode === 'notes' ? notes.trim() : '',
        numQuestions,
        difficulty,
        provider,
        model: model || undefined,
        apiKey: apiKey.trim() || undefined,
      };

      const generated = await generateQuizRequest(payload);
      setQuiz(generated);
      setUserAnswers({});
      setElapsedSeconds(0);
      setAttemptKey((k) => k + 1);
      setStage('playing');
    } catch (err) {
      setError(err.message || 'Could not generate quiz. Please check your settings.');
    } finally {
      setIsGenerating(false);
    }
  }

  function handleQuizComplete(answers, duration) {
    setUserAnswers(answers);
    setElapsedSeconds(duration);
    setStage('results');
  }

  function handleRetry() {
    setUserAnswers({});
    setElapsedSeconds(0);
    setAttemptKey((k) => k + 1);
    setStage('playing');
  }

  function handleResetHome() {
    setError('');
    setStage('setup');
  }

  return (
    <div className="app-shell">
      <Header stage={stage} onResetHome={handleResetHome} serverHealth={serverHealth} />

      <main className="container main-content">
        {stage === 'setup' && (
          <>
            <section className="hero-banner">
              <span className="eyebrow">Active Recall · Instant Explanations</span>
              <h1>Turn any notes or topic into an interactive quiz in seconds.</h1>
              <p>
                Upload PDF, Word, Markdown, or text notes—or just type a topic. Practice with
                multiple-choice questions, instant feedback, and detailed answer explanations.
              </p>
            </section>

            <div className="setup-grid">
              <InputPanel
                inputMode={inputMode}
                onInputModeChange={(mode) => {
                  setInputMode(mode);
                  setError('');
                }}
                topic={topic}
                onTopicChange={setTopic}
                notes={notes}
                onNotesChange={setNotes}
                uploadedFileName={uploadedFileName}
                onUploadedFileNameChange={setUploadedFileName}
              />

              <SettingsPanel
                numQuestions={numQuestions}
                onNumQuestionsChange={setNumQuestions}
                difficulty={difficulty}
                onDifficultyChange={setDifficulty}
                quizMode={quizMode}
                onQuizModeChange={setQuizMode}
                provider={provider}
                onProviderChange={setProvider}
                model={model}
                onModelChange={setModel}
                apiKey={apiKey}
                onApiKeyChange={handleApiKeyChange}
                serverHealth={serverHealth}
                canGenerate={canGenerate}
                isGenerating={isGenerating}
                error={error}
                onGenerate={handleGenerateQuiz}
              />
            </div>
          </>
        )}

        {stage === 'playing' && quiz && (
          <QuizPlayer
            key={`${quiz.title}-${attemptKey}`}
            quiz={quiz}
            quizMode={quizMode}
            onComplete={handleQuizComplete}
          />
        )}

        {stage === 'results' && quiz && (
          <ResultsReview
            quiz={quiz}
            answers={userAnswers}
            elapsedSeconds={elapsedSeconds}
            onRetry={handleRetry}
            onNewQuiz={handleResetHome}
          />
        )}
      </main>
    </div>
  );
}
