const HISTORY_KEY = 'ai_study_buddy_history_v1';
const AI_CONFIG_KEY = 'ai_study_buddy_ai_config_v1';

/**
 * Safely read and parse JSON from localStorage.
 */
function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/**
 * Safely serialize and write JSON to localStorage.
 */
function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/**
 * Retrieve all saved study sessions ordered newest first.
 */
export function getStudyHistory() {
  const items = readJson(HISTORY_KEY, []);
  return Array.isArray(items) ? items : [];
}

/**
 * Save a new study session to localStorage (prepended as most recent).
 */
export function saveStudySession(session) {
  const existing = getStudyHistory().filter((item) => item.id !== session.id);
  const updated = [session, ...existing].slice(0, 50);
  writeJson(HISTORY_KEY, updated);
  return updated;
}

/**
 * Update quiz score and answers for a saved study session.
 */
export function updateSessionQuizResult(sessionId, quizResult) {
  const existing = getStudyHistory();
  const updated = existing.map((item) => {
    if (item.id !== sessionId) return item;
    return {
      ...item,
      quizScore: quizResult.score,
      quizTotal: quizResult.total,
      quizAnswers: quizResult.answers,
      lastStudiedAt: new Date().toISOString(),
    };
  });
  writeJson(HISTORY_KEY, updated);
  return updated;
}

/**
 * Delete a single study session by ID.
 */
export function deleteStudySession(sessionId) {
  const updated = getStudyHistory().filter((item) => item.id !== sessionId);
  writeJson(HISTORY_KEY, updated);
  return updated;
}

/**
 * Clear all study history entries.
 */
export function clearStudyHistory() {
  writeJson(HISTORY_KEY, []);
  return [];
}

/**
 * Get configured AI provider & API key (from localStorage or Vite env vars).
 */
export function getAiConfig() {
  const saved = readJson(AI_CONFIG_KEY, {});
  const envGemini = import.meta.env?.VITE_GEMINI_API_KEY || '';
  const envOpenAi = import.meta.env?.VITE_OPENAI_API_KEY || '';

  const provider = saved.provider || (envGemini ? 'gemini' : envOpenAi ? 'openai' : 'gemini');
  const apiKey = saved.apiKey || (provider === 'gemini' ? envGemini : envOpenAi) || '';

  return {
    provider,
    apiKey: apiKey.trim(),
    source: saved.apiKey ? 'user' : apiKey ? 'env' : 'none',
  };
}

/**
 * Persist user-entered AI configuration in localStorage.
 */
export function saveAiConfig({ provider, apiKey }) {
  writeJson(AI_CONFIG_KEY, {
    provider: provider || 'gemini',
    apiKey: (apiKey || '').trim(),
  });
}
