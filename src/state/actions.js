export const ACTIONS = {
  HYDRATE:            'HYDRATE',
  COMPLETE_ONBOARDING:'COMPLETE_ONBOARDING',
  START_CHALLENGE:    'START_CHALLENGE',
  LOG_SYMPTOMS:       'LOG_SYMPTOMS',
  COMPLETE_CHALLENGE: 'COMPLETE_CHALLENGE',
  DELETE_CHALLENGE:   'DELETE_CHALLENGE',
  NAVIGATE:           'NAVIGATE',
};

export function hydrateAction(savedState) {
  return { type: ACTIONS.HYDRATE, payload: savedState };
}

export function completeOnboardingAction() {
  return { type: ACTIONS.COMPLETE_ONBOARDING };
}

export function startChallengeAction({ fodmapId, testFood, startDate }) {
  return { type: ACTIONS.START_CHALLENGE, payload: { fodmapId, testFood, startDate } };
}

export function logSymptomsAction({ challengeId, log }) {
  return { type: ACTIONS.LOG_SYMPTOMS, payload: { challengeId, log } };
}

export function completeChallengeAction({ challengeId }) {
  return { type: ACTIONS.COMPLETE_CHALLENGE, payload: { challengeId } };
}

export function deleteChallengeAction({ challengeId }) {
  return { type: ACTIONS.DELETE_CHALLENGE, payload: { challengeId } };
}

export function navigateAction(view) {
  return { type: ACTIONS.NAVIGATE, payload: { view } };
}
