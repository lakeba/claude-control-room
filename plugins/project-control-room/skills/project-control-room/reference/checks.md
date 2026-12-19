# Checking a board (reports only)

Use these checks for `/control-room status`, before an upgrade, or when something looks wrong. They only report: fix data only with the owner's yes.

**The page.** Its version is the `control-room-version` value in the page's first lines (`read_artifact` with a small limit is enough). Compare it with the version of `assets/control-room-template.md`: older means an upgrade is available; missing means it predates versions.

**The data**, as read with the database tools:

- Every date field (`updated`, `raised`, `answeredAt`, `at`, `date`, `checked`, `checkedAt`, `okAt`, `claimedAt`, `lastSeen`, `doneAt`, `ended`) is an ISO date or time.
- `status/now` exists. If the board has an hourly check, `checkedAt` should be under 2 hours old.
- Requests: status is one of `new`, `seen`, `doing`, `needs-you`, `done`; flag any still `new` after 2 hours, and older forms (`created`/`from` instead of `at`/`by`).
- Decisions: status is `open`, `answered` or `done`; no code used twice; flag answers more than a day old that haven't been acted on (unless it's a teammate's answer waiting for the owner's OK), and `done` without an `outcome`.
- Tasks: `list` is `now`, `waiting`, `next`, `done` or `dropped`; flag older forms (`section`), two open cards with the same title, and claims more than 2 hours old on open cards.
- Sessions: flag any not seen for over a day that never ended (no hand-over).
- Ideas: flag any `ready` idea with `mockups: true` where an option has neither `image` nor `imageNote` (mock-ups asked for but missing).

**Old questions to the owner.** Every request with status `needs-you` whose `at` is more than 7 days before today is probably out of date: the owner may have settled it elsewhere. Always list these in their own section, "Possibly out of date", each with its date and first words, and suggest marking it done if it was settled. Never report them as waiting today.

Report the findings as a short list, then the "Possibly out of date" section if there is any such question, or "Board data looks fine", and end with "Nothing was changed."
