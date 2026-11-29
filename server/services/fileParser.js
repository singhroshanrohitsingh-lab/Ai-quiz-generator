const path = require('path');
const mammoth = require('mammoth');
// Import lib directly to avoid pdf-parse's top-level debug test file lookup.
const pdfParse = require('pdf-parse/lib/pdf-parse.js');

const PLAIN_TEXT_EXTENSIONS = new Set([
  '.txt',
  '.md',
  '.markdown',
  '.csv',
  '.json',
  '.rst',
  '.tex',
  '.log',
]);

const MAX_EXTRACTED_CHARS = 60000;

function cleanExtractedText(text) {
  return String(text || '')
    .replace(/\r\n/g, '\n')
    .replace(/\u0000/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Extracts readable text from an uploaded notes file buffer.
 */
async function extractTextFromFile(file) {
  if (!file || !file.buffer) {
    throw new Error('No file uploaded.');
  }

  const ext = path.extname(file.originalname || '').toLowerCase();
  let rawText = '';

  if (ext === '.pdf' || file.mimetype === 'application/pdf') {
    const parsed = await pdfParse(file.buffer);
    rawText = parsed?.text || '';
  } else if (
    ext === '.docx' ||
    file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    const result = await mammoth.extractRawText({ buffer: file.buffer });
    rawText = result?.value || '';
  } else if (PLAIN_TEXT_EXTENSIONS.has(ext) || (file.mimetype && file.mimetype.startsWith('text/'))) {
    rawText = file.buffer.toString('utf8');
  } else {
    throw new Error(
      `Unsupported file format "${ext || file.mimetype}". Please upload .txt, .md, .pdf, .docx, or .csv files.`
    );
  }

  const cleaned = cleanExtractedText(rawText);
  if (!cleaned) {
    throw new Error('Could not extract any readable text from the uploaded file.');
  }

  const truncated = cleaned.length > MAX_EXTRACTED_CHARS;
  const text = truncated ? cleaned.slice(0, MAX_EXTRACTED_CHARS) : cleaned;
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  return {
    filename: file.originalname,
    text,
    charCount: text.length,
    wordCount,
    truncated,
  };
}

module.exports = {
  extractTextFromFile,
  MAX_EXTRACTED_CHARS,
};
