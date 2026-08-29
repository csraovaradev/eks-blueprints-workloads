# Cursor Lab

A small workshop app for learning Cursor by using it: Agent, Ask, Plan, Debug, Tab, inline edit, rules, skills, hooks, CLI, and Cloud Agents.

This folder is a Vite + React app. It lives next to the EKS Blueprints GitOps charts in this repository so you can practice **Ask** and **Explore** on a real Helm layout without mixing those edits into the lab.

## Run

```bash
cd cursor-lab
npm install
npm run dev
```

Open the URL Vite prints (default http://localhost:5173).

```bash
npm test    # overdue tests describe the intended rule; they fail until you fix stats.ts
npm run build
```

## How to use it

1. Open this repository in [Cursor](https://cursor.com).
2. Start the app and leave Signal Board visible.
3. In the Workshop, work top to bottom or follow **Start here**.
4. Each exercise has a copy-paste prompt. Run it in the matching Cursor mode.
5. Check **I ran this** only after you actually do the exercise.

| Surface | What it is for |
|---|---|
| **Workshop** | Feature cards, shortcuts, and prompts |
| **Signal Board** | Practice product (localStorage). Overdue is wrong on purpose. |
| **Sandbox** | Files aimed at Tab and Ctrl+K / Cmd+K |

## Cursor config in this repo

| Path | Feature it demonstrates |
|---|---|
| `AGENTS.md` | Root agent notes (GitOps vs lab) |
| `cursor-lab/AGENTS.md` | Nested instructions for this app |
| `.cursor/rules/cursor-lab.mdc` | Glob-scoped project rule |
| `.cursor/rules/signal-board.mdc` | Rule that attaches when board files are in context |
| `.cursor/skills/add-lab-exercise/` | Skill: add a workshop card |
| `.cursor/skills/add-signal/` | Skill: extend the board model |
| `.cursor/hooks.json` | Sample `afterFileEdit` hook |
| `cursor-lab/mcp.example.json` | Example MCP snippet (not enabled) |

## Deploy on AWS

This environment cannot reach your AWS account. From a machine with AWS CLI credentials:

```bash
cd cursor-lab
export AWS_REGION=us-east-1
./deploy/aws/deploy-s3.sh
```

That creates S3 + CloudFront and prints a public HTTPS URL. EC2 and EKS options are in [deploy/README.md](deploy/README.md).

## Teaching bug

`src/lib/stats.ts` treats **due today** as overdue (`new Date("YYYY-MM-DD")` is UTC midnight, compared with `<= now`). The Debug Mode exercise and `src/lib/stats.test.ts` document the intended behavior.
