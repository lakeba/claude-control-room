# Control Room

One live page per project, on claude.ai, where the owner answers Claude's decisions, drops ideas and gets options with mock-ups back, sends requests, and sees every task, kept current by every Claude session on the project.

**Use it:** in a project, ask Claude for a control room, or pick **Control Room** from the `/` menu. Options: `check` (a board check now), `status` (read-only summary), `setup`, `upgrade` (page to the latest template, on your yes), `clean` (delete done items older than 30 days, on your yes), `hourly on` / `hourly off` (on your yes).

**Privacy.** The plugin reads no keys, tokens or passwords. The board page runs inside your claude.ai artifact: it reads and writes only that artifact's own database, and its one network request loads the board's own `findings.json` from the same artifact. Nothing is sent anywhere else.

**You need** claude.ai artifacts with a database: the board lives in your own artifact. Nothing to install or run: the plugin is instructions, a schema and the page template.

**What's here**

| File | What it is |
|---|---|
| `skills/project-control-room/SKILL.md` | What Claude does, step by step, and the options |
| `skills/project-control-room/assets/control-room-template.md` | The page template (one HTML page inside a Markdown file) |
| `skills/project-control-room/assets/schema.md` | Every collection, field and state on a board |
| `skills/project-control-room/assets/hourly-prompt.md` | The prompt for the optional hourly check |
| `skills/project-control-room/assets/rules.example.md`, `board.example.json` | Templates for a project's rules and settings |
| `skills/project-control-room/reference/` | How to write TASKS.md, check a board, and run the findings feed |
| `examples/dump.json` | A made-up board, for trying things |

Source, live demo, issues and contributing: https://github.com/lakeba/claude-control-room

MIT licence. The page embeds the Inter typeface (SIL Open Font License 1.1): see `THIRD-PARTY-NOTICES.md`.
