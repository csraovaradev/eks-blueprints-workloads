# Agent notes

This repository is an Amazon EKS Blueprints GitOps sample (Helm charts under `envs/`, `teams/`, `multi-repo/`, and related folders).

`cursor-lab/` is a standalone Vite + React workshop for learning Cursor. When the user is working through lab exercises:

- Stay inside `cursor-lab/` and `.cursor/` unless they explicitly ask to change GitOps manifests.
- Do not "helpfully" fix `cursor-lab/src/lib/stats.ts` unless they are running the Debug Mode overdue exercise.
- Prefer small, reviewable diffs.

If the user is working on cluster workloads instead, ignore the lab and follow the existing Helm/Argo CD layout.
