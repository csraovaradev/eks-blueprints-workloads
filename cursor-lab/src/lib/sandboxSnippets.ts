import type { Signal } from "../types";

/**
 * Tab exercise — finish this function by typing, not by asking Agent.
 *
 * TODO(tab): return only signals that are still open and severity === "page"
 */
export function suggestNextFilter(signals: Signal[]): Signal[] {
  return signals;
}

/** Inline-edit playground. Select a function and press Ctrl+K / Cmd+K. */
export function severityRank(severity: Signal["severity"]): number {
  if (severity === "page") return 3;
  if (severity === "watch") return 2;
  return 1;
}

export function summarizeBoard(open: number, page: number, overdue: number): string {
  return `open=${open} page=${page} overdue=${overdue}`;
}
