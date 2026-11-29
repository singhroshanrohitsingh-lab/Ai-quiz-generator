const cors = require("cors");
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { extractTextFromFile } = require('./services/fileParser');
const { generateQuiz } = require('./services/llmService');

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors(({
    origin: "https://ai-quiz-generator-zeta-lime.vercel.app/",
    credentials: true
})));
app.use(express.json({ limit: '2mb' }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB limit
  },
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    configuredProviders: {
      gemini: Boolean(process.env.GEMINI_API_KEY),
      openai: Boolean(process.env.OPENAI_API_KEY),
    },
  });
});

app.post('/api/extract-text', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Please select a file to upload.' });
    }
    const result = await extractTextFromFile(req.file);
    return res.json(result);
  } catch (err) {
    return res.status(400).json({ error: err.message || 'Failed to parse uploaded file.' });
  }
});

app.post('/api/generate-quiz', async (req, res) => {
  try {
    const { topic, notes, numQuestions, difficulty, provider, model, apiKey } = req.body || {};

    if ((!topic || !topic.trim()) && (!notes || !notes.trim())) {
      return res.status(400).json({
        error: 'Please enter a topic or upload/paste study notes to generate a quiz.',
      });
    }

    const quiz = await generateQuiz({
      topic,
      notes,
      numQuestions,
      difficulty,
      provider,
      model,
      apiKey,
    });

    return res.json(quiz);
  } catch (err) {
    return res.status(500).json({
      error: err.message || 'Failed to generate quiz.',
    });
  }
});

// Serve built React frontend in production if available
const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: `Upload error: ${err.message}` });
  }
  return res.status(500).json({ error: err.message || 'Unexpected server error.' });
});

app.listen(3000, () => {
  console.log(`AI Quiz Generator server running on http://localhost:${3000}`);
});
