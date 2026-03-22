import { useReducer, useEffect, useRef } from 'react';
import { appReducer, initialState } from '../state/reducer.js';
import { hydrateAction } from '../state/actions.js';
import { loadFromStorage, saveToStorage } from '../state/storage.js';

export function useAppState() {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const hydrated = useRef(false);

  // Hydrate from localStorage once on mount
  useEffect(() => {
    const saved = loadFromStorage();
    if (saved) {
      dispatch(hydrateAction(saved));
    }
    hydrated.current = true;
  }, []);

  // Persist to localStorage on every state change (after hydration)
  useEffect(() => {
    if (!hydrated.current) return;
    saveToStorage(state);
  }, [state]);

  return { state, dispatch };
}
