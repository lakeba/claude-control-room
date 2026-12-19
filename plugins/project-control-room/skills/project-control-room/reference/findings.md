# The findings feed (optional)

For a project with a QA, audit or review register. `docs/board/board.json` → `findings` names the register (`source`) and the file the page reads (`out`, usually `docs/board/findings.json`). The feed never goes through the database: it can be large.

## Reading the register

**Markdown.** One header line per finding, then `- Label: value` lines:

```text
QA-12 | High | Sign-up | Open
- Title: The email field accepts spaces
- Steps to reproduce: …
```

- The header is `<ID> | <severity> | <area> | <status>`; the ID is capital letters, a dash and a number (`QA-12`, `AUD-3`).
- Known labels and the field each fills: Title → `title`, From → `from`, Page / URL → `page`, Role and viewport → `role`, Steps to reproduce → `steps`, Expected → `expected`, Actual → `actual`, Evidence → `evidence`, Business impact → `impact`, Recommendation → `rec` (each cut to 3,000 characters).
- Any other `- Label: text` line is a note `{label, text}` (cut to 1,500 characters); a following line that isn't a new label continues the last note. Keep the last 8 notes.
- A heading line (`#`, `##`, `###`) ends the current finding.
- Optional anywhere: a line starting `**Open findings: …` (the summary, without the asterisks, up to 400 characters) and `**Latest run:** `name`` (the latest run's name).

**JSON.** An array of records, or `{records: [...], summary, latest}`, already in the shape below.

## Writing findings.json

One line of JSON: `{source, latest, summary, count, records, builtAt}`, where `source` is the register's path inside the project, `count` the number of records, `builtAt` now (ISO), and each record is `{id, num, sev, area, status, title, …, notes}` as above.

## When to publish

Republish only when the records changed since the last publish. Keep a fingerprint of what you published (for example in `docs/board/.findings-synced.json`, `{fingerprint, at}`); if the new records give the same fingerprint, don't republish. To publish: `get_artifact` for the version, then `publish_files` in patch mode with only `findings.json`. The owner's calls on findings come back as `findings/<id>` documents and as requests carrying `findingId` (see `assets/schema.md`).
