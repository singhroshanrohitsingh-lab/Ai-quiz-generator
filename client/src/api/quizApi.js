export async function fetchHealth() {
  const res = await fetch('/api/health');
  if (!res.ok) {
    throw new Error('Backend server is unreachable.');
  }
  return res.json();
}

export async function extractTextFromUploadedFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch('/api/extract-text', {
    method: 'POST',
    body: formData,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Could not extract text from this file.');
  }
  return data;
}

export async function generateQuizRequest(payload) {
  const res = await fetch('/api/generate-quiz', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Quiz generation failed.');
  }
  return data;
}
