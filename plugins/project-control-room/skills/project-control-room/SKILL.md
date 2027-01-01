---
name: "control-room"
argument-hint: "[check | status | setup | upgrade | clean]"
description: Set up and run a project's Control Room, a claude.ai artifact page that is the project's single source of truth (decisions for the owner, requests to Claude, tasks in Now / Waiting / Next / Done, status, quality, releases, links, findings), kept current by Claude and every session working on the project. Use when the user asks for "a control room", "a project board", "/control-room", or to manage a project from a Claude chat or voice call with decisions and tasks in one place. Also use in any project whose CLAUDE.md or AGENTS.md names a Control Room, to read and update it.
---

# Control Room

One page per project. On it the owner sees where the project stands, what waits on them and what Claude is doing. The owner answers decisions and sends requests on the page or from any Claude chat. The team sees it read-only. Claude keeps it current as work happens. TASKS.md in the repo is only a generated copy.

## Options

Read the words after `/control-room` (or the owner's plain request, e.g. "tidy the board") and do only that option. Every option first finds the project's board: the Control Room named in CLAUDE.md or AGENTS.md, with its slug in `docs/board/board.json`. Anything that changes the board, the page or a scheduled task follows the project's `rules.md`, and the options marked "on the owner's yes" show what they will do and wait for a clear yes in the chat first.

| Option | What it does |
|---|---|
| *(none)* | As before: a board check (section 2) if the project has a board, set-up (section 1) if it has none. |
| `check` | One board check now (section 2): new requests, answered decisions, new ideas, Now and Waiting cards, sessions. Act within `rules.md`, write every reply on the board, then report in a few lines what was picked up and what waits on the owner. Without a board, say so and offer `setup`. |
| `status` | Read only; changes nothing. A short report: what waits on the owner (decisions, `needs-you` requests, ideas with options ready; a `needs-you` request older than 7 days is listed apart as possibly out of date), what is in progress (Now cards and claimed requests), what finished in the last 7 days, the last release, and the page's template version against the template's (see `reference/checks.md`). |
| `setup` | Set up a board (section 1). If the project already has one, say so and stop. |
| `upgrade` | On the owner's yes. Read the live page (`read_artifact`) and compare its version (the "Control Room x.y.z" label) with the template's version (the first line of `assets/control-room-template.md`). If older, list what is new from the plugin's `CHANGELOG.md` and ask. On yes: build the page again ("Building the page" below), republish to the same slug with `publish_files` (keep `findings.json` and the other files; give `shared_live` as `get_artifact` gives it), check that the declared capabilities still match `assets/schema.md` ("Access"), and log it as a note in `status/now`. Never during a release, and never on another project's board unless the owner names it. |
| `clean` | On the owner's yes. List what would go: requests with status `done`, cards in Done, and ideas that are `done` or `notnow`, each older than 30 days (by `doneAt`, `updated`, `notNowAt` or `at`); also `commands` with status `done` older than 7 days if the board has them. Give the counts and titles. On yes, delete them with `db_write` (`delete`, with each document's `ifVersion`), one call at a time. Never delete decisions, open requests, cards not in Done, releases, findings or sessions. Report how many went. |

An unknown option (including the retired `hourly on` and `hourly off`): list these options in one line each and ask which. This plugin never creates or changes scheduled tasks.

This skill's files (Markdown and JSON only; there is nothing to install or run):
- `assets/schema.md`: every collection, field and state. **Read it before writing to a board.**
- `assets/control-room-template.md`: the page template and its version.
- `assets/rules.example.md`: the project's safety rules template.
- `assets/board.example.json`: the project settings template.
- `reference/tasks-md.md`: how to write TASKS.md.
- `reference/checks.md`: how to check a board's page and data (reports only).
- `reference/findings.md`: the optional findings feed.

**Building the page.** Take the page from `assets/control-room-template.md` (everything inside its fenced block) and fill in its three blanks as the table at the top of that file says: the project's name, a one-sentence search description, and the feedback inbox address or nothing. Copy it with your file tools (in Claude Code, write it to a file in a scratch folder); never retype it or print it in chat, it is about 120 KB. Publish that file as the artifact's `index.html` with `publish_files`.

## 1. Setting one up (first time in a project)

1. **Ask the owner in one go:** the project's name, the team viewers (by role; the owner shares the page on claude.ai), which status cards matter (live site, app stores, servers…), and whether they want a findings section (QA, audit). Use sensible defaults for anything they skip.
2. **Write the project's settings:**
   - `docs/board/board.json`, from `assets/board.example.json`.
   - `docs/board/rules.md`, from `assets/rules.example.md`: what Claude may do unasked, what it never does without a yes, and the project's own standing rules.
3. **Build and publish the page:**
   - Build the page ("Building the page" above).
   - Publish the page as a new artifact with `publish_files` (title "<Project> Control Room", icon "board").
   - Declare the capabilities given in `assets/schema.md` ("Access").
   - Put the slug and URL into `board.json`.
4. **Seed the database** with `db_write`, one document at a time, following `assets/schema.md`:
   - `status/now` (with `checkedAt` and `line`) and `links/all`.
   - Any existing TASKS.md or to-do list, imported as `tasks`. Keep the old file as an archive.
5. **Add a "Control Room" section to the project's CLAUDE.md (or AGENTS.md):**
   - The link and slug.
   - "The Control Room is the source of truth; TASKS.md is generated; never edit it by hand."
   - Where `board.json` and `rules.md` are.
   - "Fields and states: see the control-room skill's `assets/schema.md`."
   - The date rule.
   - "Board checks: the owner asks the main session to check the Control Room; the main session also does one board check when it starts or is resumed."
6. **No scheduled tasks.** This skill never creates, changes or switches on scheduled tasks or anything else that runs on its own. The owner tells the main session "check the Control Room", and each session does a board check at its start. If the owner asks for an automatic check, say that this plugin doesn't set one up, and that they can create a scheduled task themselves if their Claude app offers them.
7. **Tell the owner:** the link; that sharing with the team (read-only, or Contributor to answer decisions) is done by them on claude.ai; and how to use it (answer decisions on the page, then tell the main session "check the Control Room", or just talk).

**Upgrading an existing board:**
- Check its version (`reference/checks.md`).
- Build the page again and republish to the same slug, with the capabilities above.
- Data is never migrated: the page reads the older forms listed in the schema.
- Republish only when the owner says it's a good time (not during a release).

## 2. Running it (every session in that project)

- **Read it first:** `decisions`, `requests`, tasks in `now` and `waiting`, and `sessions` if there is one.
- **Everything goes on the board as it comes up**: every open item, every decision for the owner, every "your call".
  - Decisions get a code (D1, D2…), a short context, 2–4 options and Claude's suggestion.
  - When something is the owner's own step (a click in a console, sharing, signing), it becomes a "You" card that says exactly where to do it.
- **Move cards as work starts and ends**: `now` to `done`, or into `waiting` with who it waits on.
- **Releases:** log each one in `releases` and refresh `status/now` after it.
- **Ideas (2.2.0):** read `ideas` with status `new` on every board check. Take one (`exploring`, `session`), answer it with 2–3 options in `options`, plus `suggestion`; then `ready`. **When the idea has `mockups: true`, every option gets a mock-up and its picture before the idea goes to `ready`:**
  1. Make the mock-up as its own small claude.ai artifact (one page per option, or one page with the options side by side) and put its link in the option's `mockup`.
  2. Take a picture of it: a screenshot with whatever browser or screenshot tool this session has (for example the built-in browser, Claude in Chrome, or a headless browser run from the shell). A 1280×800 view of the main screen is enough.
  3. Upload the picture to the board with `upload_asset` and put the returned `/_blob/…` address in the option's `image`.
  4. If you can't take a picture, still give the `mockup` link and write why in `imageNote` (one short line, e.g. "Picture not possible here: open the mock-up"). Never leave a mock-up request silently empty.
  Without `mockups: true`, mock-ups are optional; the page then shows no picture boxes unless an option has one. Never build an idea before the owner chooses. A chosen idea becomes an answered decision, then `building`, then `done` (see "ideas" in `assets/schema.md`).
- **Asking the owner something:** set the request to `needs-you` with the question in `reply`; it shows on Today, where the owner can answer. The answer comes back as a new request with `replyTo` (see `assets/schema.md`).
- **Each open card offers a next step:** `suggest` (one line) and `actions` (buttons whose `ask` is the exact request the owner would send).
- **Record answers in the owner's words:**
  - When they answer: `status: "answered"`, `picked`, `answer` (quote them), `answeredAt`.
  - Once acted on: `status: "done"` with an `outcome`.
  - A teammate's answer (`byOwner: false`) waits for the owner's OK (`okAt`).
  - Never invent a decision or present a suggestion as the owner's.
- **Refer to board items as links:** in chats, reports and hand-overs, write `[D47](<board address>#D47)`, not a bare "D47". The board address is `url` in `board.json`; after `#` goes a decision's code, or the id of a request, an idea or a work card. It opens that item on boards whose page is version 2.5.8 or later; older pages open Today.
- **Dates are ISO** (`2026-12-08T03:56:00Z` or `2026-12-08`). Notes go in `detail`, never in a date field.
- **TASKS.md is a copy:** rewrite it from the board as `reference/tasks-md.md` describes. Never edit it by hand.
- **Rules first:** do only what `rules.md` allows. Nothing is sent, published, committed, pushed or deployed without the owner's yes for that action.

**Files on cards (1.3.0):** when a note, call or chat brings a picture, document or voice recording that belongs to a card, store it on the board with `upload_asset` and add it to the card's `attachments` (see "Attachments" in `assets/schema.md`). Never put a file's contents in a text field.

## 3. Several sessions on one board

One board can be shared by parallel sessions, side sessions, Claude Code projects and a scheduled check if the owner set one up themselves, for example during a migration where older sessions and new projects run side by side. To keep them from colliding:

1. **Say hello:** write `sessions/<id>` with `{name, kind, where, working: [], lastSeen}` when you start, and refresh `lastSeen` when you use the board.
2. **Claim before you work:** set the card's `claimedBy` (your session name) and `claimedAt`, and add its id to your `working`.
   - Leave a card claimed by someone else alone, unless the claim is more than 2 hours old.
   - If you take over a stale claim, say so in the card's `detail`.
3. **Take a request:** set `session` on it when you start, so no one else picks it up.
4. **Hand over when you stop:**
   - Write `handoff` on your session: what's done, what's next, and where the files, branch or notes are.
   - Clear your claims and set `ended`.
   - The next session reads `sessions` first.
5. A scheduled check, if the owner runs one, never takes a claimed card. It only adds suggestions.

## 4. Calls and chat with the owner

- **On a call, keep it short:** one line per item (`status/now.line`, a card's `suggest`). Read out detail only if asked.
- Go through open decisions one at a time: say what it is in plain words, give a suggestion, wait, record the answer, then go to the next.
- Other people talking in the room are background. Respond only to the owner, or to someone the owner brings in.
- Private side conversations on a call are not recorded.
- Say plainly what is done, what is not, and what waits on whom. Use plain, short language with no internal jargon on cards the team reads.

## 5. Findings feed (optional)

The feed is for a project with a QA, audit or review register:
- Point `board.json` → `findings` at the register (Markdown or JSON, as `reference/findings.md` describes).
- After every run that changes the register: write `findings.json` and republish only that file, as `reference/findings.md` describes.
- Never put the findings through the database.

The owner's calls on findings (fix / later / leave) come back as `findings/<id>` and as requests carrying `findingId`. A bulk acceptance comes as `action: "bulk-calls"` with `findingIds`.
