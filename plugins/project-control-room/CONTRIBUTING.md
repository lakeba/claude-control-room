# Contributing

Thanks for helping. A few rules keep every board that is already in use working:

1. **Only add, never break.** Add fields and states; never rename or remove one. When you add one, document it in `assets/schema.md`, make the page and scripts accept data without it, and list any older form you still read.
2. **One source.** Change the template in `assets/`, never a project's built page. The plugin is built from this folder by `scripts/package.mjs`.
3. **Version.** Bump `VERSION` (semver) for any change to the page or schema, and add a line to `CHANGELOG.md`.
4. **No project data.** Examples use made-up names and data only. No real people, companies, URLs or secrets.
5. **No dependencies.** Scripts run on plain Node 18+.
6. **Safety stays.** Don't weaken the rule that anything sending, publishing, deploying, writing to production or spending money waits for the owner's yes.
7. **Plain words** in the page, SKILL.md and docs.

Before you send a change, run:

```bash
node scripts/tasks-md.mjs examples/dump.json /tmp/TASKS.md "Example Project"
```

```bash
node scripts/doctor.mjs --data examples/dump.json
```

```bash
node scripts/package.mjs
```
