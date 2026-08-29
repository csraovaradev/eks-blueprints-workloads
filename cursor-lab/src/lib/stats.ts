import { parseLocalYmd, toLocalYmd } from "./dates";
import type { Signal } from "../types";

export type BoardStats = {
  open: number;
  page: number;
  overdue: number;
};

/**
 * Intended rule (see stats.test.ts):
 * - ignore resolved signals
 * - overdue means dueAt is a *past* local calendar day
 * - an item due today is not overdue
 *
 * The implementation below is intentionally wrong for the Debug Mode
 * exercise. `new Date("YYYY-MM-DD")` is UTC midnight, and `<= now`
 * marks due-today items overdue for most of the day.
 *
 * Do not "helpfully" fix this unless the user is running that exercise.
 */
export function isOverdue(signal: Signal, now: Date = new Date()): boolean {
  if (signal.status === "resolved" || !signal.dueAt) {
    return false;
  }

  const due = new Date(signal.dueAt);
  return due.getTime() <= now.getTime();
}

export function computeBoardStats(
  signals: Signal[],
  now: Date = new Date(),
): BoardStats {
  return {
    open: signals.filter((signal) => signal.status !== "resolved").length,
    page: signals.filter(
      (signal) => signal.status !== "resolved" && signal.severity === "page",
    ).length,
    overdue: signals.filter((signal) => isOverdue(signal, now)).length,
  };
}

/** Correct calendar-day helper used by tests as the expected rule. */
export function isPastLocalDay(ymd: string, now: Date = new Date()): boolean {
  return parseLocalYmd(ymd).getTime() < parseLocalYmd(toLocalYmd(now)).getTime();
}
