// Simple localStorage helpers used to simulate session persistence for chat history.

const STORAGE_KEY = "ai-chat-history-v1";

export function loadHistory() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed;
  } catch (err) {
    console.warn("Failed to load chat history from storage", err);
    return null;
  }
}

export function saveHistory(messages) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch (err) {
    console.warn("Failed to persist chat history", err);
  }
}

export function clearHistory() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.warn("Failed to clear chat history", err);
  }
}
