import type { Feature, TrackId } from "../types";

export const TRACKS: { id: TrackId; label: string; blurb: string }[] = [
  { id: "start", label: "Start here", blurb: "How this lab is meant to be used" },
  { id: "ide", label: "Editor AI", blurb: "Tab, inline edit, and the agent panel" },
  { id: "modes", label: "Modes", blurb: "Agent, Ask, Plan, and Debug" },
  { id: "context", label: "Context", blurb: "@ mentions, images, and git" },
  { id: "customize", label: "Customize", blurb: "Rules, skills, hooks, MCP" },
  { id: "cloud", label: "Cloud & team", blurb: "CLI, Cloud Agents, Bugbot" },
];

export const FEATURES: Feature[] = [
  {
    id: "tab",
    track: "ide",
    title: "Tab autocomplete",
    shortcut: "Tab",
    summary: "Predicts the next edit from nearby code, recent changes, and linter errors.",
    why: "Use this when you already know the shape of the change and want the editor to keep up with your typing. It is not Agent, and project rules do not apply to it.",
    how: [
      "Open a file and start typing a function, condition, or similar pattern.",
      "When a ghost suggestion appears, press Tab to accept it.",
      "Press Esc to dismiss. Cursor can also jump you to the next likely edit.",
    ],
    exercise: {
      title: "Let Tab finish a filter",
      setup: "Open cursor-lab/src/lib/sandboxSnippets.ts",
      steps: [
        "Find TODO(tab) inside suggestNextFilter().",
        "Start typing the body: return signals.filter((signal) =>",
        "Accept Tab suggestions until the function filters open page-severity items.",
        "Save. You do not need Agent for this one.",
      ],
      files: ["cursor-lab/src/lib/sandboxSnippets.ts"],
      expect: "The function returns only signals that are open and severity === \"page\".",
    },
    docs: "https://cursor.com/help/ai-features/tab",
  },
  {
    id: "inline-edit",
    track: "ide",
    title: "Inline edit",
    shortcut: "Cmd+K / Ctrl+K",
    summary: "Rewrite a selection in place from a short instruction.",
    why: "Best for a tight, local change — rename, reformat, add a guard — without opening a multi-file Agent session. User rules do not apply here.",
    how: [
      "Select the code you want changed.",
      "Press Cmd+K (Mac) or Ctrl+K (Windows/Linux).",
      "Describe the change. Accept or reject the diff.",
      "Option/Alt+Return asks a question about the selection instead of editing.",
      "Cmd+L / Ctrl+L sends the selection to Agent when you need a multi-file follow-up.",
    ],
    exercise: {
      title: "Reformat the due-date label",
      setup: "Open cursor-lab/src/lib/dates.ts and select formatDueLabel().",
      steps: [
        "Press Ctrl+K (or Cmd+K).",
        "Paste the prompt below.",
        "Accept the edit and glance at Signal Board due dates.",
      ],
      prompt:
        "Change formatDueLabel so it returns a short local date like 29 Aug, and if the date is today return the word Today instead.",
      files: ["cursor-lab/src/lib/dates.ts"],
      expect: "Signal Board due chips show Today or a short date, not the raw YYYY-MM-DD string.",
    },
    docs: "https://cursor.com/help/ai-features/inline-edit",
  },
  {
    id: "agent",
    track: "ide",
    title: "Agent",
    shortcut: "Cmd+I / Ctrl+I",
    summary: "The main assistant: search the repo, edit many files, run commands, and use tools.",
    why: "Use Agent for features, refactors, tests, and anything that spans more than one file. This is the default mode.",
    how: [
      "Open the Agent panel with Cmd+I / Ctrl+I (or the side chat).",
      "Describe the outcome, not the file list. Agent can find files itself.",
      "Review the diff. Reject hunks you do not want. Use checkpoints to roll files back.",
    ],
    exercise: {
      title: "Add a source field on signals",
      setup: "Stay in Agent mode.",
      steps: [
        "Paste the prompt below into Agent.",
        "Let it touch types, seed data, storage, and the Signal Board form.",
        "Reload the board and add a signal with a source such as pager or slack.",
      ],
      prompt:
        "In cursor-lab only, add an optional source field on Signal (string). Show it on each Signal Board row and as an optional input when creating a signal. Keep existing localStorage data working if source is missing. Follow cursor-lab/AGENTS.md and the Signal Board project rule.",
      files: ["cursor-lab/src/types.ts", "cursor-lab/src/pages/SignalBoard.tsx"],
      expect: "New signals can record where they came from, and older saved signals still render.",
    },
    docs: "https://cursor.com/docs/agent/overview",
  },
  {
    id: "ask",
    track: "modes",
    title: "Ask mode",
    shortcut: "Shift+Tab",
    summary: "Read-only exploration. It will not edit files.",
    why: "Use this when you want to learn a codebase, compare options, or review a design without risking accidental edits.",
    how: [
      "In the Agent panel, open the mode picker or press Shift+Tab until Ask is selected.",
      "Each mode switch starts a fresh context window.",
      "Ask questions. Switch back to Agent only when you want edits.",
    ],
    exercise: {
      title: "Map this GitOps repo without changing it",
      setup: "Switch the panel to Ask mode.",
      steps: [
        "Paste the prompt below.",
        "Read the answer. Confirm no files were edited.",
        "Ask one follow-up about a team or env folder that surprised you.",
      ],
      prompt:
        "This repo is an EKS Blueprints GitOps sample. In Ask mode, explain how envs/ relates to teams/, what an Argo CD app-of-apps path looks like, and how cursor-lab/ is isolated from the Helm charts. Do not suggest edits.",
      expect: "A clear map of env charts vs team charts, plus a note that cursor-lab is a local workshop app.",
    },
    docs: "https://cursor.com/help/ai-features/ask-mode",
  },
  {
    id: "plan",
    track: "modes",
    title: "Plan mode",
    shortcut: "Shift+Tab",
    summary: "Research and write a plan first. Edits start only after you click Build.",
    why: "Use this for multi-file or unclear work. You edit the plan, then let Agent implement it.",
    how: [
      "Switch to Plan mode.",
      "Describe the feature. Review and edit the plan.",
      "Click Build when you are ready for implementation.",
    ],
    exercise: {
      title: "Plan comments on a signal",
      setup: "Switch to Plan mode. Do not click Build until you have edited the plan.",
      steps: [
        "Paste the prompt.",
        "In the plan, add a constraint: comments stay in localStorage only, no backend.",
        "Then click Build, or stop after the plan if you only want the thinking step.",
      ],
      prompt:
        "Plan how to add optional comments on Signal Board items. Each comment needs author, body, and createdAt. Show them on an expanded row. Stay inside cursor-lab/. Do not implement until I click Build.",
      expect: "A file-by-file plan you can edit. Implementation happens only after Build.",
    },
    docs: "https://cursor.com/docs/agent/plan-mode",
  },
  {
    id: "debug",
    track: "modes",
    title: "Debug mode",
    shortcut: "Shift+Tab",
    summary: "Forms hypotheses, gathers runtime evidence, then applies a targeted fix.",
    why: "Use this when a bug is hard to reason about from the source alone. The lab ships a real overdue-count bug for this.",
    how: [
      "Switch to Debug mode.",
      "Describe the symptom, not your guess at the cause.",
      "Let it add logs or use runtime evidence before it patches.",
    ],
    exercise: {
      title: "Fix the overdue stat",
      setup: "Open Signal Board. The Overdue card is wrong: items due today are counted as overdue.",
      steps: [
        "Confirm the symptom: seed item \"Cache stampede on checkout\" is due today but inflates Overdue.",
        "Optional: run npm test in cursor-lab/ — the overdue test describes the intended rule.",
        "Switch to Debug mode and paste the prompt.",
      ],
      prompt:
        "On the Cursor Lab Signal Board the Overdue stat counts items that are due today. Expected: only past calendar days, local timezone, ignoring resolved items. Reproduce, gather evidence, then fix cursor-lab/src/lib/stats.ts. Do not change Helm charts.",
      files: ["cursor-lab/src/lib/stats.ts", "cursor-lab/src/lib/stats.test.ts"],
      expect: "Overdue matches past-due open/acked items only. npm test in cursor-lab/ passes.",
    },
    docs: "https://cursor.com/help/ai-features/debug-mode",
  },
  {
    id: "mentions",
    track: "context",
    title: "@ mentions",
    summary: "Pin exact files, folders, git diffs, terminal output, or past chats into context.",
    why: "Agent can search on its own. Mention something when you already know the file, want a diff, or need a specific prior conversation.",
    how: [
      "Type @ in the Agent input.",
      "Attach Files & Folders, Git (working tree or vs main), Terminal, or past chats.",
      "You can also drag or paste images into the prompt.",
    ],
    exercise: {
      title: "Pin the buggy file and the test",
      setup: "Agent or Ask mode.",
      steps: [
        "Type @ and attach cursor-lab/src/lib/stats.ts and cursor-lab/src/lib/stats.test.ts.",
        "Paste the prompt. Notice how the answer stays on those two files.",
      ],
      prompt:
        "@stats.ts @stats.test.ts What does the test claim overdue means, and where does the implementation disagree? Quote the relevant lines. Do not edit yet.",
      files: ["cursor-lab/src/lib/stats.ts", "cursor-lab/src/lib/stats.test.ts"],
      expect: "A pointed comparison of the test contract vs isOverdue(), no extra repo tour.",
    },
    docs: "https://cursor.com/help/customization/context",
  },
  {
    id: "images",
    track: "context",
    title: "Images and screenshots",
    summary: "Paste or drop a screenshot so Agent can see the UI you are talking about.",
    why: "Faster than describing layout in words. Useful for spacing, copy, and \"make it look like this\".",
    how: [
      "Capture the Signal Board (or any UI).",
      "Paste into Agent with Cmd+V / Ctrl+V, or drag the file in.",
      "Say what should change.",
    ],
    exercise: {
      title: "Restyle from a screenshot",
      setup: "Open Signal Board in the browser.",
      steps: [
        "Screenshot the stats strip.",
        "Paste it into Agent with the prompt below.",
      ],
      prompt:
        "Here is the Signal Board stats strip. Make the Overdue card visually louder when the count is greater than zero, without changing the overdue math. Stay in cursor-lab/.",
      expect: "The Overdue card emphasis changes; stats.ts is untouched unless you also asked for a fix.",
    },
    docs: "https://cursor.com/docs/agent/prompting",
  },
  {
    id: "git-context",
    track: "context",
    title: "Git context",
    summary: "Attach the working tree or a comparison against main so Agent reviews the actual diff.",
    why: "Use this before a commit or PR: \"review this diff\" is more precise than \"review the project\".",
    how: [
      "Type @ and pick Git: working tree, or Git: vs main / another branch.",
      "Ask for a review, a commit message, or a risk summary.",
    ],
    exercise: {
      title: "Review your lab edits",
      setup: "Make any small edit in cursor-lab/ first (even a comment).",
      steps: [
        "In Agent, type @ and attach the working tree diff.",
        "Ask it to review only that diff for accidental Helm or repo-root changes.",
      ],
      prompt:
        "@git Review my uncommitted diff. Flag anything outside cursor-lab/ or any leftover debug logs. Do not commit.",
      expect: "A review scoped to your actual changes.",
    },
    docs: "https://cursor.com/help/customization/context",
  },
  {
    id: "rules",
    track: "customize",
    title: "Project rules",
    summary: "Persistent instructions in .cursor/rules/*.mdc. Injected into Agent, Ask, Plan, and Debug — not Tab or Cmd+K.",
    why: "Models forget between chats. Rules keep conventions (\"don't touch Helm when working on the lab\") in every session.",
    how: [
      "Project rules live in .cursor/rules as .mdc files with YAML frontmatter.",
      "Types: always apply, apply intelligently (description), glob-scoped, or manual via @rule.",
      "Create one with /create-rule or from Customize → Rules.",
      "Precedence when guidance conflicts: Team → Project → User.",
    ],
    exercise: {
      title: "Watch the Signal Board rule fire",
      setup: "Read .cursor/rules/signal-board.mdc first.",
      steps: [
        "Start a fresh Agent chat (rules apply at the start of context).",
        "Paste the prompt. Check whether the new helper follows the rule (named export, no default export, source defaults to \"manual\").",
      ],
      prompt:
        "Add a helper createSignalDraft(title: string) in cursor-lab/src/lib/signalFactory.ts that returns a Signal ready to save. Use the Signal Board project rule. Do not add UI yet.",
      files: [".cursor/rules/signal-board.mdc"],
      expect: "A named-export factory that fills required Signal fields, including source: \"manual\" if you already added source.",
    },
    docs: "https://cursor.com/docs/rules",
  },
  {
    id: "agents-md",
    track: "customize",
    title: "AGENTS.md",
    summary: "Plain markdown instructions. Nested files apply when you work in that folder.",
    why: "Simpler than .mdc rules. Good for \"what is this repo\" and folder-specific notes. This lab has a root file and cursor-lab/AGENTS.md.",
    how: [
      "Read AGENTS.md at the repo root and cursor-lab/AGENTS.md.",
      "Ask Agent something in the lab and notice it should refuse Helm edits.",
      "Add a line to cursor-lab/AGENTS.md when you want a convention to stick.",
    ],
    exercise: {
      title: "Use the nested lab instructions",
      setup: "Open cursor-lab/AGENTS.md.",
      steps: [
        "Add a one-line convention, for example: \"Prefer sentence-case button labels.\"",
        "In a new Agent chat, ask it to add a Clear resolved button on the board.",
      ],
      prompt:
        "Add a Clear resolved action on the Signal Board that removes resolved signals from localStorage. Follow cursor-lab/AGENTS.md.",
      files: ["AGENTS.md", "cursor-lab/AGENTS.md"],
      expect: "The button lands in the lab app only, with labels matching your AGENTS.md note.",
    },
    docs: "https://cursor.com/docs/rules",
  },
  {
    id: "skills",
    track: "customize",
    title: "Skills",
    shortcut: "/",
    summary: "Versioned playbooks (SKILL.md) the agent can attach automatically or when you type /.",
    why: "Rules are standing guidance. Skills are procedures: \"how we add a lab exercise\" or \"how we add a signal type\".",
    how: [
      "Project skills live in .cursor/skills/<name>/SKILL.md.",
      "Type / in Agent and pick a skill. Option/Alt+Enter keeps it on as a Custom Mode.",
      "Built-ins include /create-rule, /create-skill, /review-bugbot, /in-cloud, /automate.",
    ],
    exercise: {
      title: "Run the add-lab-exercise skill",
      setup: "In Agent, type / and select add-lab-exercise.",
      steps: [
        "If the skill does not appear, @-mention .cursor/skills/add-lab-exercise/SKILL.md.",
        "Ask it to add a short exercise for conversation search.",
      ],
      prompt:
        "/add-lab-exercise Add a workshop exercise that teaches conversation search: how to search past Agent transcripts and when to use it. Keep the same Feature shape as cursor-lab/src/data/features.ts.",
      files: [".cursor/skills/add-lab-exercise/SKILL.md"],
      expect: "A new Feature entry plus a Workshop card, following the skill's checklist.",
    },
    docs: "https://cursor.com/docs/skills",
  },
  {
    id: "mcp",
    track: "customize",
    title: "MCP",
    summary: "Connect Linear, Figma, databases, and other tools so Agent can call them.",
    why: "The agent stays in the editor but can read issues, designs, or live data instead of you pasting them.",
    how: [
      "Project config: .cursor/mcp.json. User config: ~/.cursor/mcp.json.",
      "Transports: stdio, SSE, Streamable HTTP. Many servers use OAuth.",
      "This repo ships cursor-lab/mcp.example.json as a starting point — it is not enabled.",
    ],
    exercise: {
      title: "Read an example server, then decide",
      setup: "Open cursor-lab/mcp.example.json.",
      steps: [
        "In Ask mode, ask what the example would allow if copied to .cursor/mcp.json.",
        "If you have a real server (Linear, GitHub, etc.), add it locally — do not commit secrets.",
      ],
      prompt:
        "Read cursor-lab/mcp.example.json. Explain what I would need to copy where to enable a read-only filesystem MCP for this workspace, and what risks that has. Do not write .cursor/mcp.json unless I ask.",
      files: ["cursor-lab/mcp.example.json"],
      expect: "A clear enablement path and a warning about tool scope / secrets.",
    },
    docs: "https://cursor.com/docs/mcp",
  },
  {
    id: "hooks",
    track: "customize",
    title: "Hooks",
    summary: "Scripts that run at agent-loop events: before shell, after edit, session start, and more.",
    why: "Use hooks to format, block risky commands, or audit edits. Cloud Agents run project hooks from .cursor/hooks.json.",
    how: [
      "Project file: .cursor/hooks.json. Scripts live in .cursor/hooks/.",
      "This lab includes afterFileEdit → .cursor/hooks/note-edit.sh, which appends to cursor-lab/.hook-audit.log.",
      "Create more with /create-hook.",
    ],
    exercise: {
      title: "Trigger the sample edit hook",
      setup: "Confirm .cursor/hooks.json and .cursor/hooks/note-edit.sh exist.",
      steps: [
        "In Agent, ask for a one-line comment in cursor-lab/src/lib/dates.ts.",
        "After the edit, open cursor-lab/.hook-audit.log (it is gitignored).",
        "If the log is empty, trust the workspace when Cursor prompts, then retry.",
      ],
      prompt:
        "Add a single clarifying comment above formatDueLabel in cursor-lab/src/lib/dates.ts. No behavior change.",
      files: [".cursor/hooks.json", ".cursor/hooks/note-edit.sh"],
      expect: "The file is edited and, if hooks are trusted, .hook-audit.log has a new line.",
    },
    docs: "https://cursor.com/docs/hooks",
  },
  {
    id: "subagents",
    track: "customize",
    title: "Subagents",
    summary: "Delegated agents with their own context. Built-ins: Explore, Bash, Browser.",
    why: "Keep the main chat focused. Explore can map a folder; Browser can click through the running app.",
    how: [
      "Ask Agent to explore a directory or to verify the UI in a browser.",
      "Custom subagents live in .cursor/agents/.",
      "/in-cloud hands a task to a Cloud Agent VM.",
    ],
    exercise: {
      title: "Explore Helm, then stay in the lab",
      setup: "Agent mode.",
      steps: [
        "Paste the prompt. Agent should spin an Explore subagent (or equivalent search) on teams/ and envs/.",
        "The write-up belongs in chat, not in new markdown files unless you ask.",
      ],
      prompt:
        "Use an explore subagent to summarize how teams/team-riker/dev is wired from the env chart. Then list three Signal Board improvements that would NOT require touching Helm. Do not edit files.",
      expect: "A short GitOps summary plus lab-only product ideas.",
    },
    docs: "https://cursor.com/docs/subagents",
  },
  {
    id: "cli",
    track: "cloud",
    title: "Cursor CLI",
    summary: "The same agent in your terminal — interactive, headless, or in CI.",
    why: "Use it in tmux, scripts, or GitHub Actions. Prefix a message with & to hand off to a Cloud Agent.",
    how: [
      "Install: curl https://cursor.com/install -fsS | bash",
      "Run agent in a repo, or agent \"your task\".",
      "Modes match the editor: Agent, Plan, Ask. Use -p for headless.",
    ],
    exercise: {
      title: "Ask the CLI about the lab (local)",
      setup: "Install the CLI if needed. From the repo root:",
      steps: [
        "Run the command in the prompt as a starting point.",
        "Try the same question in the editor Ask mode and compare.",
      ],
      prompt:
        "agent -p \"In Ask mode, list the Cursor Lab tracks and the overdue bug in one short paragraph.\"",
      expect: "A terminal answer that matches the workshop without opening the IDE.",
    },
    docs: "https://cursor.com/docs/cli/overview",
  },
  {
    id: "cloud-agent",
    track: "cloud",
    title: "Cloud Agents",
    summary: "The agent runs on an isolated VM: clone, install, test, browser, and open a PR. Your laptop can sleep.",
    why: "Good for longer tasks, parallel work, or kicking off from GitHub/Slack/Linear with @cursor.",
    how: [
      "Needs a paid plan and a connected Git host with write access.",
      "Start from the Cloud option in Agent, cursor.com/agents, mobile, or @cursor on an issue.",
      "Local Agent: loop and tools on your machine. Cloud Agent: both on a VM. Remote Control: loop in the cloud, tools on your machine.",
    ],
    exercise: {
      title: "Hand the overdue fix to the cloud (optional)",
      setup: "Only if Cloud Agents are enabled on your account.",
      steps: [
        "Start a Cloud Agent on this branch, or type /in-cloud in a local chat.",
        "Give it the prompt below so it stays inside the lab.",
      ],
      prompt:
        "On a Cloud Agent, fix the Signal Board overdue calculation (due today must not count). Add or update tests in cursor-lab/. Open a PR that does not change Helm charts. Include a short note in the PR body about how to verify on Signal Board.",
      expect: "A VM run, a focused PR, and artifacts if it used the browser.",
    },
    docs: "https://cursor.com/docs/cloud-agent",
  },
  {
    id: "bugbot",
    track: "cloud",
    title: "Bugbot & review",
    summary: "Automatic PR review for bugs and regressions. Pair with /review-bugbot locally before you push.",
    why: "Catches issues a human skims past. Can offer Fix in Cursor / Fix in Web (a Cloud Agent).",
    how: [
      "Enable Bugbot on the GitHub/GitLab/Bitbucket/Azure DevOps app.",
      "Optional: .cursor/BUGBOT.md for review guidance (not the same as .mdc project rules).",
      "Locally: /review-bugbot on your current diff.",
    ],
    exercise: {
      title: "Review the lab before you push",
      setup: "After you have lab edits.",
      steps: [
        "In Agent, run /review-bugbot (or /review).",
        "Ask it to ignore Helm unless you changed it.",
      ],
      prompt:
        "/review-bugbot Review uncommitted cursor-lab changes for real bugs, especially date/timezone mistakes and localStorage breakage. Ignore teams/ and envs/ unless they appear in the diff.",
      expect: "Findings you can fix or dismiss before opening a PR. On GitHub, Bugbot can comment on the PR itself.",
    },
    docs: "https://cursor.com/docs/bugbot",
  },
  {
    id: "automations",
    track: "cloud",
    title: "Automations",
    summary: "Cloud Agents that fire on a schedule or event: cron, PR, Slack, Linear, webhooks.",
    why: "Recurring work — failed CI, nightly summaries, issue triage — without you starting a chat.",
    how: [
      "Create at cursor.com/automations, in the Agents Window, or via /automate.",
      "Cursor-managed: Bugbot, Security Agents, PR Routing & Approval.",
      "Memories (MEMORIES.md by default) persist across automation runs, outside the working tree.",
    ],
    exercise: {
      title: "Draft an automation you might actually want",
      setup: "Agent mode. You do not have to enable it.",
      steps: [
        "Use /automate or just ask Agent to draft the trigger and prompt.",
        "Keep the action scoped to cursor-lab if this is only a learning repo.",
      ],
      prompt:
        "/automate Draft an automation idea: when a PR touches cursor-lab/**, comment with the list of workshop exercises whose files changed. Do not enable it. Just write the trigger, prompt, and risks.",
      expect: "A concrete automation spec you could paste into the dashboard later.",
    },
    docs: "https://cursor.com/docs/cloud-agent/automations",
  },
  {
    id: "agents-window",
    track: "cloud",
    title: "Agents Window & worktrees",
    summary: "A desktop UI for parallel agents, local ↔ cloud handoff, and isolated Git worktrees.",
    why: "One checkout is easy to collide. Worktrees give each agent its own files.",
    how: [
      "Command Palette → Open Agents Window (or Open IDE to go back).",
      "Start a second agent on a worktree for a different lab exercise.",
      "You can also pass --worktree to the CLI.",
    ],
    exercise: {
      title: "Run two exercises without collisions",
      setup: "Open the Agents Window if you use Cursor desktop.",
      steps: [
        "Start one local agent on the Debug overdue fix.",
        "Start another on a worktree for the Agent \"source field\" exercise.",
        "Merge or discard the worktree when you are done.",
      ],
      prompt:
        "Work only on the Signal Board source-field feature in this worktree. Do not fix the overdue bug here — that is a different agent.",
      expect: "Two isolated diffs. No crossed edits.",
    },
    docs: "https://cursor.com/docs/agent/agents-window",
  },
];

export function featureById(id: string): Feature | undefined {
  return FEATURES.find((feature) => feature.id === id);
}

export function featuresForTrack(track: TrackId): Feature[] {
  if (track === "start") return [];
  return FEATURES.filter((feature) => feature.track === track);
}
