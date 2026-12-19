# Project Control Room

`project-control-room` (the product is called a Control Room in the text below).

**One page per project, run by Claude.** A Control Room is a claude.ai artifact page with its own small database. It is the project's single source of truth:

- **Decisions** waiting on the owner, each with options and Claude's suggestion, answered in one tap.
- **Requests** to Claude, sent from the page or from any Claude chat.
- **Tasks** in Now / Waiting / Next / Done, each with a suggested next step and buttons.
- **Status**: what's being built, the last release, the live site's health and other cards you choose.
- **Releases**, **links**, an optional **quality** score and an optional **findings** register (QA, audit, review).

Claude keeps it current as it works. When you tell the main session "check the Control Room" (and each time a session starts), it picks up new requests and answered decisions and acts on them, within rules the project sets. An hourly check is available if you want one, but is off unless you ask. The team can see the page read-only, or as Contributors who answer decisions; nothing a teammate decides is acted on until the owner says "OK, go ahead". A `TASKS.md` copy is generated for the repo.

It works for one person and one Claude, and also for **several sessions on one board**: parallel sessions, Claude Code projects (and an hourly check, if you set one up) claim cards and leave handover notes, so they don't collide.

## Why

When Claude does most of the work, the owner's job becomes deciding and steering. Chats scroll away, to-do files drift, and "where are we?" costs a meeting. A Control Room puts everything that waits on a person on one page they can open on a phone. Every session reads it first and updates it as it goes.

## Options

`/control-room` on its own does a board pass, or sets up a board if the project has none. Options: `check` (a board pass now), `status` (read-only summary), `setup`, `upgrade` (page to the latest template, on your yes), `clean` (delete done items older than 30 days, on your yes), `hourly on` / `hourly off` (on your yes).

## What you need

- Claude with the **artifacts** tools (claude.ai artifacts with a database) and, only for the optional hourly check, **scheduled tasks**, for example Claude Code in the Claude desktop app.
- Node 18 or later for the scripts. No packages to install.

## Install

On **claude.ai**: run `node scripts/package.mjs --out <dir>` and upload `project-control-room-skill.zip` in Settings > Skills.
As a **plugin**: run `node scripts/package.mjs --out <dir>` and upload `project-control-room.plugin` from that folder.
As a **skill**: copy this folder to `~/.claude/skills/project-control-room/` and set `name: "project-control-room"` in SKILL.md. An existing install in `~/.claude/skills/control-room/` keeps working under its old name; the scripts don't depend on the folder name.

## Start

In a project, ask Claude: *"Set up a Control Room for this project."* Claude follows [SKILL.md](SKILL.md):
1. It asks you a few questions: the name, the team, the status cards, and whether you want findings.
2. It writes `docs/board/board.json` (settings) and `docs/board/rules.md` (what Claude may do unasked and what it never does without your yes).
3. It builds the page from the template, publishes it, and seeds the database.
4. It adds a Control Room section to your `CLAUDE.md`. It creates an hourly check only if you ask for one.

Then answer decisions on the page, or just talk to Claude in any chat or on a call.

## What's in here

| Path | What it is |
|---|---|
| `SKILL.md` | How Claude sets up and runs a board |
| `assets/schema.md` | Every collection, field and state, and the older forms still read |
| `assets/control-room.html` | The page template (`{{PROJECT}}`, `{{VERSION}}`) |
| `assets/hourly-prompt.md` | The optional hourly check's prompt template |
| `assets/board.example.json`, `assets/rules.example.md` | Per-project settings and rules templates |
| `scripts/build-page.mjs` | Builds a project's page (and hourly prompt) from the template and `board.json` |
| `scripts/tasks-md.mjs` | Builds `TASKS.md` from a dump of the board |
| `scripts/findings-sync.mjs` | Turns a findings register into `findings.json` for the page |
| `scripts/doctor.mjs` | Checks a board's data and page version, and only reports |
| `scripts/package.mjs` | Builds the plugin and its .plugin file from this folder |
| `examples/` | Made-up board data to try the scripts on |

Try the scripts on the example:

```bash
node scripts/tasks-md.mjs examples/dump.json /tmp/TASKS.md "Example Project"
```

```bash
node scripts/doctor.mjs --data examples/dump.json
```

## Principles

- **The page is the source of truth.** Generated files are copies and are never edited by hand.
- **The owner decides.** Claude suggests, never passes a suggestion off as a decision, and records answers in the owner's words.
- **Rules before action.** Anything that sends, publishes, deploys, writes to production or costs money waits for a yes.
- **Only add, never break.** New fields are added and nothing is renamed, so existing boards keep working after an upgrade.
- **Plain words.** The team reads the cards.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Changes are listed in [CHANGELOG.md](CHANGELOG.md).

## Licence

[MIT](LICENSE).
