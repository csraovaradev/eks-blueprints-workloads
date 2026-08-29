---
name: add-signal
description: Add or extend Signal Board model fields, seed data, and UI. Use when changing signals, severity, filters, or board persistence.
---

# Add or extend a signal

## When to use

The user wants a new field, filter, or seed item on the Signal Board.

## Instructions

1. Update `cursor-lab/src/types.ts` first.
2. Update `cursor-lab/src/data/seed.ts` so Reset seed data still works.
3. Keep `loadSignals` tolerant of older localStorage rows (missing new fields).
4. Follow `.cursor/rules/signal-board.mdc`.
5. Do not change overdue logic in `stats.ts` unless the user is on the Debug exercise.
6. Stay in `cursor-lab/`. No Helm, no backend.
