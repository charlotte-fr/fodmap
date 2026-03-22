import { format, parseISO, addDays, differenceInCalendarDays, isToday, isPast } from 'date-fns';

export function getTodayISO() {
  return format(new Date(), 'yyyy-MM-dd');
}

export function toISO(date) {
  return format(date, 'yyyy-MM-dd');
}

export function fromISO(str) {
  return parseISO(str);
}

export function addDaysToISO(isoStr, n) {
  return toISO(addDays(fromISO(isoStr), n));
}

export function daysBetween(isoA, isoB) {
  return differenceInCalendarDays(fromISO(isoB), fromISO(isoA));
}

export function isTodayISO(isoStr) {
  return isToday(fromISO(isoStr));
}

export function isPastISO(isoStr) {
  return isPast(fromISO(isoStr)) && !isTodayISO(isoStr);
}

export function isFutureISO(isoStr) {
  return isoStr > getTodayISO();
}

/** "Tue 22 Mar" */
export function formatDisplay(isoStr) {
  return format(fromISO(isoStr), 'EEE d MMM');
}

/** "22 March 2026" */
export function formatLong(isoStr) {
  return format(fromISO(isoStr), 'd MMMM yyyy');
}

/** "Mar 22" */
export function formatShort(isoStr) {
  return format(fromISO(isoStr), 'MMM d');
}
