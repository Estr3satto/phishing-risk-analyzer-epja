// storage.js
// Maneja el historial local usando localStorage.
// No se envían datos a servidores externos.

const STORAGE_KEY = "epja_phishing_analysis_history";
const MAX_HISTORY_ITEMS = 5;

export function saveAnalysis(result) {
  const history = getHistory();

  const item = {
    score: result.score,
    riskLevel: result.riskLevel,
    type: result.type,
    analyzedAt: result.analyzedAt,
    preview: createPreview(result.originalInput)
  };

  const updatedHistory = [item, ...history].slice(0, MAX_HISTORY_ITEMS);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));

  return updatedHistory;
}

export function getHistory() {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}

function createPreview(text) {
  if (text.length <= 90) {
    return text;
  }

  return `${text.slice(0, 90)}...`;
}