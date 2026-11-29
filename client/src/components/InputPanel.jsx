import React, { useRef, useState } from 'react';
import { CompassIcon, FileTextIcon, UploadIcon } from './Icons';
import { extractTextFromUploadedFile } from '../api/quizApi';

const SAMPLE_TOPICS = [
  'React & Modern JavaScript',
  'Machine Learning & Neural Networks',
  'Data Structures & Algorithms',
  'Python Programming',
  'Biology: Cell & Genetics',
  'World History',
];

const SAMPLE_NOTES = `Photosynthesis: The biochemical process by which plants, algae, and certain bacteria convert light energy into chemical energy stored in glucose.
Chloroplast: The specialized plant organelle where photosynthesis takes place, containing chlorophyll pigments in thylakoid membranes.
Light-dependent reactions take place in the thylakoid membrane and split water molecules to produce ATP, NADPH, and oxygen gas.
Calvin Cycle: The light-independent stage in the stroma that uses ATP and NADPH to fix carbon dioxide into three-carbon sugars.
RuBisCO is the primary enzyme responsible for catalyzing carbon fixation during the first major step of the Calvin Cycle.
Cellular respiration is the complementary catabolic pathway in mitochondria that oxidizes glucose to generate ATP for cellular work.`;

export default function InputPanel({
  inputMode,
  onInputModeChange,
  topic,
  onTopicChange,
  notes,
  onNotesChange,
  uploadedFileName,
  onUploadedFileNameChange,
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [uploadError, setUploadError] = useState('');

  async function handleFile(file) {
    if (!file) return;
    setUploadError('');
    setIsExtracting(true);
    try {
      const result = await extractTextFromUploadedFile(file);
      onNotesChange(result.text);
      onUploadedFileNameChange(result.filename);
      if (inputMode !== 'notes') {
        onInputModeChange('notes');
      }
    } catch (err) {
      setUploadError(err.message || 'Failed to read file.');
    } finally {
      setIsExtracting(false);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  }

  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;

  return (
    <section className="card input-card">
      <div className="segmented-tabs" role="tablist" aria-label="Quiz source mode">
        <button
          type="button"
          role="tab"
          aria-selected={inputMode === 'topic'}
          className={`segmented-tab ${inputMode === 'topic' ? 'active' : ''}`}
          onClick={() => onInputModeChange('topic')}
        >
          <CompassIcon size={16} />
          <span>Enter a Topic</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={inputMode === 'notes'}
          className={`segmented-tab ${inputMode === 'notes' ? 'active' : ''}`}
          onClick={() => onInputModeChange('notes')}
        >
          <FileTextIcon size={16} />
          <span>Upload or Paste Notes</span>
        </button>
      </div>

      {inputMode === 'topic' ? (
        <div className="tab-panel">
          <label className="field-label" htmlFor="topic-input">
            What do you want to be quizzed on?
          </label>
          <input
            id="topic-input"
            type="text"
            className="text-input"
            placeholder="e.g., Operating Systems Deadlocks, Organic Chemistry Alkenes, React Hooks..."
            value={topic}
            onChange={(e) => onTopicChange(e.target.value)}
            maxLength={180}
          />
          <p className="field-hint">
            Be as broad or specific as you like—even a subtopic or exam objective works.
          </p>

          <div className="sample-block">
            <span className="sample-label">Quick topics:</span>
            <div className="chip-row">
              {SAMPLE_TOPICS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`topic-chip ${topic === item ? 'selected' : ''}`}
                  onClick={() => onTopicChange(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="tab-panel">
          <div
            className={`dropzone ${isDragging ? 'dragging' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,.markdown,.pdf,.docx,.csv,.json"
              className="sr-only"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <div className="dropzone-icon">
              <UploadIcon size={22} />
            </div>
            <div className="dropzone-copy">
              <strong>
                {isExtracting
                  ? 'Extracting text from file...'
                  : uploadedFileName
                    ? `Loaded: ${uploadedFileName}`
                    : 'Drop your study notes here, or click to browse'}
              </strong>
              <span>Supports .pdf, .docx, .txt, .md, .csv (up to 10 MB)</span>
            </div>
          </div>

          {uploadError && <div className="alert alert-error">{uploadError}</div>}

          <div className="notes-header-row">
            <label className="field-label" htmlFor="notes-textarea">
              Extracted / Pasted Notes
            </label>
            <div className="notes-actions">
              <button
                type="button"
                className="link-button"
                onClick={() => {
                  onNotesChange(SAMPLE_NOTES);
                  onUploadedFileNameChange('biology-sample-notes.txt');
                  if (!topic.trim()) onTopicChange('Photosynthesis & Respiration');
                }}
              >
                Load sample notes
              </button>
              {notes && (
                <button
                  type="button"
                  className="link-button muted"
                  onClick={() => {
                    onNotesChange('');
                    onUploadedFileNameChange('');
                  }}
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <textarea
            id="notes-textarea"
            className="notes-textarea"
            rows={9}
            placeholder="Paste lecture notes, textbook excerpts, bullet points, or upload a file above..."
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
          />

          <div className="notes-footer">
            <span>{wordCount} words</span>
            <span>{notes.length.toLocaleString()} characters</span>
          </div>

          <div className="optional-topic-row">
            <label className="field-label" htmlFor="notes-topic-input">
              Optional Focus Title / Topic
            </label>
            <input
              id="notes-topic-input"
              type="text"
              className="text-input"
              placeholder="e.g., Chapter 4: Photosynthesis"
              value={topic}
              onChange={(e) => onTopicChange(e.target.value)}
            />
          </div>
        </div>
      )}
    </section>
  );
}
