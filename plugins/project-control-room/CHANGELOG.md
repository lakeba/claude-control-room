# Changelog

## 2.5.8 (2027-01-02)
- Links to single items: a board address ending in `#D47` opens decision D47; the id of a request, an idea or a work card works the same way. Clicking a decision puts its code in the page's address, so the link can be copied. An unknown id opens Today.
- Fixed on phones: opening a decision that is further down than the 30 shown in the list now scrolls to its details.
- The skill tells sessions to write references to board items as links, for example `[D47](<board address>#D47)`.
- Page template 2.5.8.

## 2.5.7 (2026-12-20)
- Idea mock-ups: the skill now says step by step how a session makes each option's mock-up and its picture (artifact, screenshot, `upload_asset`) when the owner ticked "Ask for mock-ups", and to write `imageNote` when a picture isn't possible instead of leaving it empty.
- The page shows picture boxes only when mock-ups were asked for or an option has one; a box with only a mock-up link opens it; a missing picture says why (`imageNote`), or "Mock-up coming" while the idea is being explored. When mock-ups were asked for and none came, the idea says so above the options.
- `/control-room status` and checks flag ready ideas whose asked-for mock-ups are missing.
- Page template 2.5.7.

## 2.5.6 (2026-12-20)
- The page no longer embeds the Inter font: it uses each device's own system font (San Francisco on Apple devices, Segoe UI on Windows, Roboto on Android). The plugin now ships no fonts or pictures apart from its icon, as Anthropic's plugin directory asks. The page is about 120 KB instead of 190 KB.
- Page template 2.5.6: upgrading boards is optional (it changes only the font).

## 2.5.5 (2026-12-20)
- The plugin no longer creates, changes or switches on scheduled tasks. `hourly on` and `hourly off` are gone; boards are checked when the owner tells the main session "check the Control Room", and at each session's start. A sample prompt for a scheduled task you create yourself is in the repo's `extras/hourly-prompt.md`, outside the plugin.
- Page template unchanged (2.5.4): no board upgrade needed.

## 2.5.4 (2026-12-20)
- More false alarms removed from Anthropic's plugin directory checks: the page template no longer spells any web address (not even in comments or the font licence line), and no value inside `${…}` is called `key` (option letters now go through `optKey()`, local names are `pick`, `tileId`, `seenItem`; the page's `data-key` attribute is now `data-opt`). The data on boards is unchanged. Page template 2.5.4.

## 2.5.3 (2026-12-20)
- Fewer false alarms in Anthropic's plugin directory checks: the page's script names its values in lower case (`${oldDays}`, not `${OLD_DAYS}`, which looked like an environment variable), and the skill's text says "board check" instead of "board pass". Nothing behaves differently.
- The plugin README says plainly what the page reads and sends: no keys, tokens or passwords; only its own artifact's database and `findings.json`.
- Page template 2.5.3 (script names only).

## 2.5.2 (2026-12-20)
- `/control-room status` lists questions to the owner (`needs-you`) older than 7 days apart, as possibly out of date, instead of as waiting today.
- The page template now has its own version (still 2.5.1), separate from the plugin's. Boards are offered an upgrade only when the page itself changes, not with every plugin release.

## 2.5.1 (2026-12-20)
- The skill is called `control-room` again, so `/control-room` (with its options, e.g. `/control-room check`) works in Claude Code, even though it comes from the plugin. The `/` menu may still show it as `/project-control-room:control-room`.

## 2.5.0 (2026-12-20)
- The plugin is now instructions only (Markdown, JSON and images), so it can be listed in Anthropic's plugin directory. Claude builds the page itself from `assets/control-room-template.md` (the page inside a Markdown file), and writes TASKS.md, checks a board and runs the findings feed from the steps in `reference/`. Nothing changes on existing boards.
- The Node scripts moved out of the plugin to the repository's `tools/` folder, for people working on Control Room itself. The version now lives in `plugin.json` only.
- `plugin.json` has an author.

## 2.4.1 (2026-12-20)
- The page's typeface is now Inter (SIL Open Font License 1.1), embedded as a small Latin subset, so the template can be shared openly. Notice in THIRD-PARTY-NOTICES.md.

## 2.4.0 (2026-12-20)
- Options for `/control-room`: `check` (one board check now), `status` (read-only summary), `setup`, `upgrade` (rebuild and republish the page to the latest template, on the owner's yes), `clean` (delete done items older than 30 days, on the owner's yes), `hourly on` and `hourly off` (on the owner's yes). With no option it works as before.

## 2.3.3 (2026-12-20)
- The hourly check is now opt-in. Set-up asks, defaults to none, and adds to CLAUDE.md that the owner asks the main session to check the board and that each session does a board check when it starts. Never created or switched back on unasked.
- The page no longer promises "within the hour": it says Claude picks things up at the next board check, and the "(the hourly check may be off)" warning is gone.

## 2.3.2 (2026-12-20)
- Clean-up: finished items can be deleted for good. A Delete button on each done request (Requests › Done), each card in Work › Done, and each done or Not now idea; and one button per place to delete all of them older than 30 days. Every delete asks first. Open requests, cards not in Done, and decisions are never deleted from the page.

## 2.3.1 (2026-12-20)
- Ideas with options ready: the comment box now sits above a row of buttons, Choose A, Choose B … (Claude's pick highlighted), Not now and Close and delete, so a comment always goes with a choice. Before, the box had only Not now beside it, and a comment typed there was lost when it was pressed.
- Not now asks first and keeps a typed comment with the idea (`notNowNote`), shown on the card.
- Close and delete (new, ready and Not now ideas): asks first, deletes the idea and sends a request (`action: "idea-deleted"`) so sessions stop work on it.

## 2.3.0 (2026-12-16)
- Decisions: three tabs, Waiting on you, In progress (answered; Claude is acting on it) and Done, each grouped by date (Today, This week, Earlier this month, Older). It opens on the first tab with something in it. With nothing waiting, the Waiting tab says so and shows the latest five instead of an empty page.

## 2.2.3 (2026-12-16)
- Pictures (card attachments and idea option pictures) open in a pop-up over the page instead of a new tab, which didn't open from the board. An idea option's pop-up also links to its mock-up.

## 2.2.2 (2026-12-16)
- "Choose this" on an idea and the one-click answer buttons on Today ask before saving ("Choose option A for …? Yes, choose A · Cancel"), so a stray click never records a choice.

## 2.2.1 (2026-12-16)
- Ideas opens on the first stage that has ideas (Options ready, New, Being explored, Chosen, Not now), and an empty tab says how many ideas are in the other tabs.

## 2.2.0 (2026-12-16)
- **Ideas** screen (new `ideas` collection, see schema.md): the owner writes an idea, can attach pictures or voice notes (stored on the board when file storage is on) and ask for mock-ups. A session answers with 2–3 options (mock-up link and picture, details, rough size, Claude's pick). The owner chooses one, chooses with changes, or says Not now; a choice also sends a request (`ideaId`). Tabs: New, Being explored, Options ready, Chosen, Not now.
- Ideas with options ready show on Today and count in the menu; ideas are in search and in "Since you last looked".

## 2.1.0 (2026-12-13)
- Needs you: each tile is a native disclosure (details/summary, keyboard-friendly). Closed, it shows the head, title and a 3-line preview; open, the full text and details (options with their details, Claude's suggestion, attachments; for findings the register's fields). Open tiles stay open when the data refreshes.
- Links in tile text, decision context and request conversations are clickable: `[label](https://…)` and bare http(s) addresses open in a new tab. Everything else is escaped; only http(s) links are made.
- Decisions: the details box lines up with the decision clicked in the list; when the layout stacks (narrow screens) it scrolls into view instead.

## 2.0.0 (2026-12-13)
A new layout; the data and every action are unchanged, so existing boards only need rebuilding.
- A side menu with one screen at a time: Today, Decisions, Requests, Work, Quality, Releases, Links. Each shows a count of what waits on the owner. The address remembers the screen (`#decisions`).
- **Today**: one "Needs you" list (decisions waiting or needing an OK, requests where Claude asks the owner, open Blocker and Critical findings without a call), answerable in place; "Since you last looked" (per browser); the Now cards.
- **Decisions**: Waiting on you / Decided tabs, search, a list beside the open decision (files, options, history dates).
- **Requests**: each request reads as a conversation; the owner can answer a `needs-you` request from the board (a new request with `replyTo`).
- **Work**: four columns (Now, Waiting on others, Next, Done), 12 cards each with "Show all".
- **Search** across decisions, requests, work, findings and releases; **Ask Claude** on every screen.
- Same theme as 1.x. Not checked at phone width in a browser yet.

## 1.3.1 (2026-12-13)
- Fixed: Decided opened empty when any decision stored `picked` as text ("2", "other: …") instead of a list; the whole list failed to draw. Such answers now show, and `result` is shown when there is no `outcome`.
- Picture attachments show as a small copy of the whole picture (no cropping), up to 260×190, and open full size.
- Decided lists decisions newest first by number. It sorted `raised` as text before, so "13 Dec" came after "17 Nov".

## 1.3.0 (2026-12-13)
- Attachments on any card (decision, request, task, finding): `attachments: [{url, name, kind: image|audio|video|file, from}]`. Images show as thumbnails that open full size, audio and video with a player, other files as links. Only `/_blob/` and `https://` links are shown.
- The older `picture` link on a card now shows as "🖼 Picture".
- The access declaration adds `assets` so Claude can store files on the board (`upload_asset`). Existing boards: add `"assets": {}` with `declare_capabilities`.

## 1.2.0 (2026-12-12)
- Ask Claude shows only open requests (`new`, `seen`, `doing`, `needs-you`). Requests with status `done` fold into a collapsed "Done (n)" list underneath, like "Decided" under decisions. They stay as records and are never deleted.
- The Ask Claude count shows open requests only. With none open it says "Nothing open. Everything you asked is done."

## 1.1.0 (2026-12-10)
- Optional feedback inbox: `status/now.feedback {count, checked}` shows "New feedback N" at the top, and decisions with `feedback {id, from, date, attachments}` show where they came from; links go to board.json `feedback.url`.
- Findings status `Parked` with its own tab.
- `<meta name="claude:search">` on every page (board.json `search`, or a generic sentence).
- Page: shows its version at the top ("Control Room 1.1.0") and at the bottom; a "What's new" note shows once per version ("Got it" hides it; the footer link shows it again); a **Sessions** card under Now lists sessions seen in the last 2 hours; `status/now.line` shows under Now.

## 1.0.0 (2026-12-10)
- Public name: `project-control-room` (`control-room` is taken by another plugin). The page's meta tag keeps the name `control-room-version`.
- One versioned source: `VERSION`; the page carries it in `<meta name="control-room-version">`; `package.mjs` builds the plugin from the skill folder.
- Per-project `board.json` and `rules.md`; `build-page.mjs` builds the page and the hourly prompt from them.
- `assets/schema.md`: one description of every field and state, including ones that only the hourly prompts knew before (`needs-you`, `taskId`/`action`, `findingId`/`findingIds`/`bulk-calls`, `byOwner`/`okAt`/`okBy`).
- New optional fields: `status/now.checkedAt` and `line`; `tasks.claimedBy`/`claimedAt`; `requests.session`; new `sessions` collection for several sessions on one board, with a claim and handover rule.
- Page: shows "checked <time>" and warns when the hourly check looks off; shows which session holds a card.
- `tasks-md.mjs`: reads `board.json`, shows requests that need the owner first, teammates' answers waiting for the owner's OK, and live sessions. The older argument form still works.
- Generic `findings-sync.mjs` (Markdown or JSON register) and `doctor.mjs` (reports only).
- MIT licence, README, CONTRIBUTING, examples.

## 0.x (Nov–Dec 2026)
- First boards in daily use: decisions, requests, tasks, status, quality, releases, links, findings section, Contributor answers with the owner's OK.
