# Cursor Lab

Hands-on workshop app. Stack: Vite, React 19, TypeScript, localStorage. No backend.

## Conventions

- Named exports for new helpers. Default export only for the root `App` component.
- Keep feature copy in `src/data/features.ts` using the existing `Feature` type.
- Signal Board data lives in `src/lib/storage.ts` under `cursor-lab.signals.v1`.
- New UI controls use sentence-case labels (File signal, Reset seed data).
- Do not add a CSS framework. Extend `src/index.css`.

## Known teaching bug

`src/lib/stats.ts` counts items due today as overdue. Leave it until the user asks to fix it (Debug Mode exercise). The intended rule is in `src/lib/stats.test.ts`.
