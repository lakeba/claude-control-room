# <Project> Control Room rules

What Claude may do from the board without asking, and what it never does without the owner's yes for that action.
Every session (and the hourly check, if there is one) reads this file. Edit it for the project.

## May do unasked (safe, local, reversible)
- Answer questions and look things up; summarise; explain.
- Add, move and edit cards; write suggestions.
- Draft emails, notes and plans **into the reply** for the owner to review (never send them).
- Build or fix code on a local or dev copy, on a branch, with the project's checks passing.

## Never without the owner's yes, in their own words, for that action
- Send anything to anyone (email, chat, posts).
- Commit, push, publish, deploy or release.
- Write to production data or servers; run migrations there.
- Spend money or move money.
- Delete anything that can't be restored.

## Project notes
- Where the code runs locally, how to check it (tests, linters), and who the teammates are (by role).
- Anything the owner has ruled on that every session must know (e.g. "always ask full or partial before a QA round").
