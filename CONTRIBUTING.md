# Contributing

Thanks for helping. Issues, ideas and pull requests are all welcome.

## Where things are

The plugin lives in `plugins/project-control-room/`. Its skill folder, `skills/project-control-room/`, is the one source:

| File | What it is |
|---|---|
| `SKILL.md` | What Claude does, step by step, and the `/control-room` options |
| `assets/control-room.html` | The page template: one HTML file, no build step |
| `assets/schema.md` | Every collection, field and state on a board |
| `scripts/*.mjs` | build-page, doctor, tasks-md, findings-sync, package (plain Node 18+, no packages) |

`site/demo/` is the live demo: the template built for a made-up app, with `fake.js` standing in for the claude.ai database.

## Try a change in two minutes

```bash
cd plugins/project-control-room/skills/project-control-room
node scripts/build-page.mjs --name "Orbit" --out ../../../../site/demo/index.html --search "Demo board"
sed -i.bak 's#<head>#<head><script src="fake.js?v=dev"></script>#' ../../../../site/demo/index.html && rm ../../../../site/demo/index.html.bak
cd ../../../.. && python3 -m http.server -d site/demo 8000
```

Open http://localhost:8000 and click around. Every button works against the made-up data.

## Rules that keep every board working

1. **Only add, never break.** Add fields and states; never rename or remove one. Document new ones in `assets/schema.md`, and make the page and scripts accept data without them.
2. **One source.** Change the template in `assets/`, never a project's built page.
3. **Version.** Bump `VERSION` (semver) for any change to the page or schema, and add a line to `CHANGELOG.md`.
4. **No real data.** Examples and screenshots use made-up names and data only. No real people, companies, URLs or secrets.
5. **No dependencies.** Scripts run on plain Node 18+. The page loads nothing from the network.
6. **Safety stays.** Anything that sends, publishes, deploys, deletes or spends waits for the owner's yes. Don't weaken that.
7. **Plain words** in the page, `SKILL.md` and docs.

## Before you open a pull request

```bash
cd plugins/project-control-room/skills/project-control-room
node scripts/doctor.mjs --data ../../examples/dump.json
node scripts/tasks-md.mjs ../../examples/dump.json /tmp/TASKS.md "Example Project"
node scripts/build-page.mjs --name "Example" --out /tmp/page.html
```

CI runs the same checks on every pull request. One change per pull request, with a short note on what and why, and a screenshot for anything you can see.
