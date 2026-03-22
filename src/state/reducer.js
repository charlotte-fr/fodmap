import { ACTIONS } from './actions.js';
import { generateSchedule } from '../logic/scheduleEngine.js';
import { getTodayISO } from '../logic/dateHelpers.js';

export const initialState = {
  appVersion: '1.0.0',
  hasOnboarded: false,
  activeChallengeId: null,
  currentView: 'today',
  challenges: [],
};

function createId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function upsertLog(logs, newLog) {
  const idx = logs.findIndex(l => l.date === newLog.date);
  if (idx >= 0) {
    const updated = [...logs];
    updated[idx] = newLog;
    return updated;
  }
  return [...logs, newLog];
}

export function appReducer(state, action) {
  switch (action.type) {

    case ACTIONS.HYDRATE: {
      // Merge saved state over initialState, preserving any new keys
      return { ...initialState, ...action.payload };
    }

    case ACTIONS.COMPLETE_ONBOARDING: {
      return { ...state, hasOnboarded: true, currentView: 'setup' };
    }

    case ACTIONS.START_CHALLENGE: {
      const { fodmapId, testFood, startDate } = action.payload;
      const id = createId();
      const { days, result, testsPassed } = generateSchedule(startDate, []);
      const newChallenge = {
        id,
        fodmapId,
        testFood,
        startDate,
        result,
        testsPassed,
        active: true,
        symptomLogs: [],
        schedule: days,
        createdAt: getTodayISO(),
      };
      // Deactivate any previously active challenge
      const updatedChallenges = state.challenges.map(c =>
        c.active ? { ...c, active: false } : c
      );
      return {
        ...state,
        challenges: [...updatedChallenges, newChallenge],
        activeChallengeId: id,
        currentView: 'today',
      };
    }

    case ACTIONS.LOG_SYMPTOMS: {
      const { challengeId, log } = action.payload;
      const challenges = state.challenges.map(c => {
        if (c.id !== challengeId) return c;
        const newLogs = upsertLog(c.symptomLogs, log);
        const { days, result, testsPassed } = generateSchedule(c.startDate, newLogs);
        return { ...c, symptomLogs: newLogs, schedule: days, result, testsPassed };
      });
      // If the challenge just concluded, navigate to result view
      const updated = challenges.find(c => c.id === challengeId);
      const justConcluded = updated &&
        (updated.result === 'TOLERATES' || updated.result === 'SENSITIVE');
      return {
        ...state,
        challenges,
        currentView: justConcluded ? 'result' : state.currentView,
      };
    }

    case ACTIONS.COMPLETE_CHALLENGE: {
      const { challengeId } = action.payload;
      const challenges = state.challenges.map(c =>
        c.id === challengeId ? { ...c, active: false } : c
      );
      return {
        ...state,
        challenges,
        activeChallengeId: null,
        currentView: 'today',
      };
    }

    case ACTIONS.DELETE_CHALLENGE: {
      const { challengeId } = action.payload;
      const challenges = state.challenges.filter(c => c.id !== challengeId);
      const wasActive = state.activeChallengeId === challengeId;
      return {
        ...state,
        challenges,
        activeChallengeId: wasActive ? null : state.activeChallengeId,
        currentView: wasActive ? 'today' : state.currentView,
      };
    }

    case ACTIONS.NAVIGATE: {
      return { ...state, currentView: action.payload.view };
    }

    default:
      return state;
  }
}
