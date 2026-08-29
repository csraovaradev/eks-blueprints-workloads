import { SEED_SIGNALS } from "../data/seed";
import type { Signal } from "../types";

const SIGNAL_KEY = "cursor-lab.signals.v1";
const PROGRESS_KEY = "cursor-lab.progress.v1";

export function loadSignals(): Signal[] {
  const raw = window.localStorage.getItem(SIGNAL_KEY);
  if (!raw) {
    return SEED_SIGNALS.map((signal) => ({ ...signal }));
  }

  try {
    const parsed = JSON.parse(raw) as Signal[];
    if (!Array.isArray(parsed)) {
      return SEED_SIGNALS.map((signal) => ({ ...signal }));
    }
    return parsed;
  } catch {
    return SEED_SIGNALS.map((signal) => ({ ...signal }));
  }
}

export function saveSignals(signals: Signal[]): void {
  window.localStorage.setItem(SIGNAL_KEY, JSON.stringify(signals));
}

export function resetSignals(): Signal[] {
  const next = SEED_SIGNALS.map((signal) => ({ ...signal }));
  saveSignals(next);
  return next;
}

export function loadProgress(): string[] {
  const raw = window.localStorage.getItem(PROGRESS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveProgress(ids: string[]): void {
  window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(ids));
}
