---
name: add-lab-exercise
description: Add a hands-on Cursor Lab workshop exercise with the standard Feature shape. Use when the user wants a new lab card, track item, or exercise prompt.
---

# Add a lab exercise

## When to use

The user wants another workshop card in Cursor Lab.

## Instructions

1. Read `cursor-lab/src/types.ts` and one existing entry in `cursor-lab/src/data/features.ts`.
2. Add a `Feature` with:
   - stable `id` (kebab-case)
   - `track` of `ide` | `modes` | `context` | `customize` | `cloud`
   - `summary`, `why`, `how` (concrete UI steps)
   - `exercise.title`, `exercise.steps`, `exercise.expect`
   - `exercise.prompt` when the user should paste something into Agent
   - `docs` pointing at an official Cursor docs URL
3. Do not invent tracks. If a new grouping is needed, ask first.
4. Keep prompts scoped to `cursor-lab/` unless the exercise is explicitly about the GitOps charts (Ask / Explore).
5. Do not add a CSS framework or a router library. Hash routes are enough.
6. After editing, mention the new URL hash: `#/workshop/<id>`.
