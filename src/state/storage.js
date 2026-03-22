const STORAGE_KEY = 'fodmap_tracker_v1';

export function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveToStorage(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota exceeded or unavailable — silently fail
  }
}

export function clearStorage() {
  localStorage.removeItem(STORAGE_KEY);
}
