import { SYMPTOM_THRESHOLD } from '../constants/fodmap.js';
import { getTodayISO, addDaysToISO, formatDisplay } from './dateHelpers.js';

/** Check whether a logged day qualifies as a symptom day */
export function isSymptomDay(log) {
  if (!log || !log.logged) return false;
  const keys = ['bloating', 'nausea', 'looseStools', 'constipation', 'abdominalPain', 'other'];
  const scores = keys.map(k => Number(log[k] || 0));
  const maxScore = Math.max(...scores);
  const sumScore = scores.reduce((a, b) => a + b, 0);
  return maxScore >= SYMPTOM_THRESHOLD.any || sumScore >= SYMPTOM_THRESHOLD.sum;
}

/** Check whether a log has any non-zero symptom (for display purposes) */
export function hasAnySymptom(log) {
  if (!log || !log.logged) return false;
  const keys = ['bloating', 'nausea', 'looseStools', 'constipation', 'abdominalPain', 'other'];
  return keys.some(k => Number(log[k] || 0) > 0);
}

function makeDay(date, type, shiftNote = null) {
  return { date, type, isSymptomDay: false, skipped: false, shiftNote };
}

function buildBaseSchedule(startDate) {
  return [
    makeDay(startDate,                   'TEST'),
    makeDay(addDaysToISO(startDate, 1),  'REST'),
    makeDay(addDaysToISO(startDate, 2),  'TEST'),
    makeDay(addDaysToISO(startDate, 3),  'REST'),
    makeDay(addDaysToISO(startDate, 4),  'TEST'),
    makeDay(addDaysToISO(startDate, 5),  'REST'),
    makeDay(addDaysToISO(startDate, 6),  'REST'),
  ];
}

/**
 * Insert 2 REST days + 1 RETRY day after index `afterIndex`.
 * All subsequent days shift forward by 3 days.
 */
function insertRetry(days, afterIndex, symptomDateISO) {
  const base = symptomDateISO;
  const inserted = [
    makeDay(addDaysToISO(base, 1), 'REST'),
    makeDay(addDaysToISO(base, 2), 'REST'),
    makeDay(addDaysToISO(base, 3), 'RETRY', `Retry — symptoms on ${formatDisplay(base)}`),
  ];
  const before = days.slice(0, afterIndex + 1);
  const after = days.slice(afterIndex + 1).map(d => ({
    ...d,
    date: addDaysToISO(d.date, 3),
  }));
  return [...before, ...inserted, ...after];
}

/**
 * Generate (or recompute) the full challenge schedule.
 *
 * This is a pure function: given the start date and all logged symptoms,
 * it produces the complete schedule plus a derived result.
 *
 * @param {string} startDate - ISO date "YYYY-MM-DD"
 * @param {Array}  symptomLogs - array of SymptomLog objects
 * @returns {{ days: ScheduleDay[], result: string, testsPassed: number }}
 */
export function generateSchedule(startDate, symptomLogs = []) {
  const today = getTodayISO();

  let days = buildBaseSchedule(startDate);

  // Build a date → log map for O(1) lookup
  const logMap = {};
  for (const log of symptomLogs) {
    logMap[log.date] = log;
  }

  let testsPassed = 0;
  let symptomOccasions = 0; // distinct test/retry occasions with confirmed symptoms

  let i = 0;
  while (i < days.length) {
    const day = days[i];

    // REST days: don't affect branching, skip
    if (day.type === 'REST') {
      i++;
      continue;
    }

    // Future day: stop processing (leave remaining schedule as-planned)
    if (day.date > today) break;

    // Current or past TEST/RETRY day
    const log = logMap[day.date];

    // Not yet logged: stop here (user hasn't recorded this day yet)
    if (!log || !log.logged) break;

    const hadSymptoms = isSymptomDay(log);
    day.isSymptomDay = hadSymptoms;

    if (hadSymptoms) {
      symptomOccasions++;
      if (symptomOccasions >= 2) {
        // Two confirmed symptom occasions → sensitive
        return { days, result: 'SENSITIVE', testsPassed };
      }
      // Insert retry sequence and shift subsequent days
      days = insertRetry(days, i, day.date);
      // After insertion, i still points to the symptom day.
      // Next iteration will be i+1 = first inserted REST day (skipped).
    } else {
      testsPassed++;
      if (testsPassed >= 3) {
        return { days, result: 'TOLERATES', testsPassed };
      }
    }

    i++;
  }

  return { days, result: 'IN_PROGRESS', testsPassed };
}

/**
 * Find the earliest unlogged test/retry day that is today or in the past.
 * Returns the ScheduleDay or null.
 */
export function findOverdueDay(schedule, symptomLogs) {
  const today = getTodayISO();
  const logMap = {};
  for (const log of symptomLogs) logMap[log.date] = log;

  for (const day of schedule) {
    if (day.date > today) break;
    if (!logMap[day.date]?.logged) return day;
  }
  return null;
}

/**
 * Find today's schedule entry.
 */
export function findTodayEntry(schedule) {
  const today = getTodayISO();
  return schedule.find(d => d.date === today) || null;
}
