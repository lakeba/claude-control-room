# Control Room data schema

The board's data lives in the artifact's own database. This file is the one description of it. The page, the scripts and the hourly check all follow it.
**Compatibility rule:** fields are only ever added. Nothing is renamed or removed, and readers accept the older forms listed under "Older forms".

## Dates
Every date field is an ISO time (`2026-12-08T03:56:00Z`) or an ISO day (`2026-12-08`). Never write "8 Dec", "today" or a note in a date field; notes go in `detail`.
The page shows dates as "8 Dec" or "8 Dec, 14:56" in the viewer's time zone.
Older forms (read, never written): "8 Dec", "8 Dec 2026", "8 Dec 2026, 00:15".

## Access (declared on the artifact)
```json
{"db": {"rules": [{"path": "", "read": "view", "write": "admin"}, {"path": "decisions", "read": "view", "write": "interact"}]}, "user": {"scopes": ["profile"]}, "assets": {}}
```
Everyone it is shared with can read it, and only the owner and editors can write. People shared as Contributor can also answer decisions.
`assets` (since 1.3.0) lets Claude store files on the board with `upload_asset`, for card attachments. The page itself never uploads. An existing board gains it with `declare_capabilities` (send the whole declaration: read it first with `read_declaration` and add `"assets": {}`), before or with the 1.3.0 page.

## Attachments (any card)
Decisions, requests, tasks and findings may carry `attachments: [{url, name, kind, from}]`:
| field | notes |
|---|---|
| `url` | the asset's url from `upload_asset` (`/_blob/<id>`), or an `https://` link. Anything else is not shown |
| `name` | file name shown under it |
| `kind` | `image` (thumbnail, opens full size), `audio` and `video` (player), `file` (link) |
| `from` | where it came from, e.g. "feedback #11" |

For a finding, write them on `findings/<id>` (the database), not in `findings.json`.
The older `picture` field (a link to a separate page) still works on every card: the page shows it as "🖼 Picture".
Copying a feedback note's files onto a card: download each file, `upload_asset` it to the board (the name's extension sets its type), then add `{url, name, kind, from}` to the card's `attachments` with `db_write`, keeping any already there. Voice notes: the store takes images, video, PDF and text; if an audio file is refused, wrap it as `.mp4` (for example `ffmpeg -i note.m4a -c:a aac note.mp4`) and keep `kind: "audio"`.

## `status/now` (one document)
| field | type | notes |
|---|---|---|
| `updated` | date | last time anyone changed it |
| `checkedAt` | date | written by **every** hourly run, even when nothing changed. The page warns when it is over 2 hours old |
| `line` | string | one short sentence on where things stand, for calls and quick looks |
| `building` | `[{text, where}]` | what is in progress (from tasks in `now`) |
| `lastRelease` | `{date, commit, what}` | |
| `site` | `{label, state: ok\|wait\|bad, text, checked}` | the main health card. Older form: `beta` |
| `extra` | `[{title, subtitle, icon, lines: [{state, label, text}]}]` | other cards (app stores, servers…). Icons: box, rocket, pulse, phone, shield |
| `feedback` | `{count, checked}` | optional: new notes in the project's feedback inbox, counted by the hourly check. Shown at the top as "New feedback N", linked to board.json `feedback.url` |

Decisions may carry `feedback: {id, from, date, attachments}` when they came from a feedback note; the page links it to `feedback.url?note=<id>`.
Findings may have the status `Parked`: set aside with the work it concerns, not counted as open.

## `quality/now` (optional, one document)
`{run, date, scores: [{area, now, was}], gate: {...}}`

## `links/all` (one document)
`{items: [{label, url, note}]}`. Links must be https.

## `tasks/<id>`
| field | type | notes |
|---|---|---|
| `title` | string | |
| `detail` | string | plain words; the team reads it |
| `list` | `now\|waiting\|next\|done\|dropped` | older form: `section` (`active`, `waiting`, `someday`, `done`) |
| `order` | number | sort order within the list |
| `who` | string | who it is with ("You", "Claude", a teammate) |
| `updated` | date | |
| `suggest` | string | one line: the next step |
| `actions` | `[{label, ask}]` | 0–3 buttons; `ask` is the exact request the button sends |
| `claimedBy` | string | the session working on it (see "Sessions"); empty when free |
| `claimedAt` | date | a claim more than 2 hours old may be taken over |
| `movedBy` | string | set by the page when the owner moves a card |

## `decisions/<code>` (D1, D2…)
| field | type | notes |
|---|---|---|
| `code`, `num` | string, number | `D7`, `7` |
| `title`, `context` | string | |
| `options` | `[{key, label, detail}]` | 2–4 |
| `suggestion` | string | Claude's suggestion, shown as a suggestion and never as the owner's choice |
| `status` | `open\|answered\|done` | |
| `raised` | date | |
| `picked` | `[key]` | always a list; the page also reads an older single text ("2", "other: …") |
| `answer` | string | the owner's words |
| `answeredAt`, `answeredBy` | date, user id | |
| `byOwner` | boolean | `false` when a teammate answered |
| `okAt`, `okBy` | date, user id | the owner's "OK, go ahead" on a teammate's answer. Nothing is acted on before this |
| `outcome` | string | what was done; set together with `status: done` |

## `requests/<id>`
| field | type | notes |
|---|---|---|
| `text` | string | the request in the sender's words |
| `status` | `new\|seen\|doing\|needs-you\|done` | |
| `by`, `at` | string, date | older forms: `from`, `created` |
| `reply` | string | Claude's answer or progress |
| `taskId`, `action` | string | sent from a task card and its button |
| `findingId`, `findingIds` | string, `[string]` | sent from the QA findings section. `action: "bulk-calls"` means the owner accepted Claude's suggested calls |
| `session` | string | the session that took it (see "Sessions") |
| `doneAt` | date | |
| `replyTo` | string | the request this one answers (the owner answered a `needs-you` request from the board). Treat the pair as one conversation: act on it, then write the reply on the original and mark both done |

A request with status `needs-you` is a question from Claude to the owner: put the question in `reply`. The page shows it on Today with an answer box.

The page shows open requests (every status but `done`) and counts only those; `done` requests fold into "Done (n)" underneath. Sessions never delete requests: `done` ones are the record. Only the owner deletes them, from the page or with `/control-room clean` (since 2.3.2).

## `ideas/<id>` (since 2.2.0)
The owner drops an idea on the Ideas screen; a session answers with options; the owner chooses.
| field | type | notes |
|---|---|---|
| `text` | string | the idea in the owner's words |
| `title` | string | optional short title (Claude may add one) |
| `status` | `new\|exploring\|ready\|chosen\|building\|done\|notnow` | |
| `by`, `at` | string, date | `by` = the person's name (it shows on the card); for an idea from a feedback note: "Sam Lee (feedback #15, on /settings)" |
| `mockups` | bool | the owner asked for mock-ups |
| `attachments` | as on any card | pictures or voice notes the owner attached |
| `code` | string | optional, e.g. `I-12` |
| `session` | string | the session exploring it |
| `options` | `[{key, label, detail, cost, mockup, image, imageNote, suggested}]` | 2–3 options. `mockup`: https link to the mock-up (an artifact); `image`: a `/_blob/` picture of it (upload with `upload_asset`); `imageNote`: one line shown in place of a missing picture, saying why; `cost`: rough size, e.g. "About 1 day · no data change" |
| `suggestion` | string | Claude's pick, starting with the option key ("A: …") |
| `reply` | string | optional note shown above the options |
| `readyAt` | date | when the options went up |
| `chosen` | `{key, note, at, by}` | written by the page when the owner chooses; `note` = "choose with changes" |
| `decision` | string | the decision code the choice became |
| `notNowAt` | date | |
| `notNowNote` | string | The owner's comment, kept when they press Not now with one typed (2.3.1). |

Flow: a session takes a `new` idea (set `status: "exploring"` and `session`), works out 2–3 options (with mock-ups when `mockups` is true), writes `options`, `suggestion`, `readyAt` and `status: "ready"`. The page shows it on Today and Ideas. When the owner chooses, the page sets `status: "chosen"` and `chosen`, and also sends a request with `ideaId` and `action: "idea-chosen"`. The session then records the choice as an answered decision (D-code in `decision`), sets `status: "building"`, builds it, and sets `done` at release. `notnow` ideas are kept; the owner can bring one back. The owner can also close and delete a `new`, `ready` or `notnow` idea (two steps): the page deletes `ideas/<id>` and sends a request with `ideaId` and `action: "idea-deleted"`, so sessions stop any work on it.


`{date, at, commit, what, backup}`. Write `what` as short items separated by "; " (the first is the headline). When the release answers a request, start with "Owner: <what was asked>.".

## `findings/<id>` (only with a findings feed)
The owner's call on a finding: `{call: fix|later|leave, proposed, why, at}`. The findings themselves are in `findings.json`, published beside the page (never through the database):
`{source, latest, summary, count, builtAt, records: [{id, num, sev, area, status, title, page, steps, expected, actual, evidence, impact, rec, notes: [{label, text}]}]}`.

## `sessions/<id>` (optional; for several sessions on one board)
| field | type | notes |
|---|---|---|
| `name` | string | short and readable, e.g. "release-fixes" |
| `kind` | `session\|project\|hourly\|call` | "project" is a Claude Code project, "session" a chat or side session |
| `where` | string | folder, machine or project name |
| `working` | `[taskId]` | cards it has claimed |
| `lastSeen` | date | refreshed when it reads or writes the board |
| `handoff` | string | when it stops: what's done, what's next, where the files are |
| `ended` | date | set when it stops |


## Deleting (since 2.3.2)
The owner can delete done requests, cards in Done, and done or Not now ideas from the page, one at a time or all older than 30 days. Deletion is permanent. Sessions must not recreate a deleted document; if a request or card they expected is gone, the owner removed it. Decisions are never deleted from the page.
