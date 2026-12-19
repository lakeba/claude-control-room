# Contributing

Thanks for helping. Issues, ideas and pull requests are all welcome.

## Where things are

| Path | What it is |
|---|---|
| `src/control-room.html` | **The page template. Edit this one.** One HTML file, no build step. |
| `plugins/project-control-room/` | The plugin people install: Markdown, JSON and images only, so it can be listed in Anthropic's plugin directory. |
| `…/skills/project-control-room/SKILL.md` | What Claude does, step by step, and the `/control-room` options |
| `…/assets/control-room-template.md` | The plugin's copy of the template, written by `tools/sync-template.mjs`. Don't edit it by hand. |
| `…/assets/schema.md` | Every collection, field and state on a board |
| `…/reference/` | How Claude writes TASKS.md, checks a board and runs the findings feed |
| `tools/*.mjs` | Developer tools (plain Node 18+, no packages): sync-template, build-page, doctor, tasks-md, findings-sync, package |
| `site/` | The website and the live demo (GitHub Pages) |

The plugin must never contain scripts or code files: CI fails if it does. Anything that needs code goes in `tools/`, and the plugin describes the same job in words for Claude.

## Try a change in two minutes

```bash
node tools/build-page.mjs --name "Orbit" --out site/demo/index.html --search "Demo board"
sed -i.bak 's#<head>#<head><script src="fake.js?v=dev"></script>#' site/demo/index.html && rm site/demo/index.html.bak
python3 -m http.server -d site/demo 8000
```

Open http://localhost:8000 and click around. Every button works against the made-up data in `site/demo/fake.js`.

## Rules that keep every board working

1. **Only add, never break.** Add fields and states; never rename or remove one. Document new ones in `assets/schema.md`, and make the page and scripts accept data without them.
2. **One source.** Change the template in `assets/`, never a project's built page.
3. **Version.** Every release bumps the plugin's version in `plugins/project-control-room/.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` (semver), with a line in `CHANGELOG.md`. Bump `src/TEMPLATE_VERSION` only when the page itself changes, then run `node tools/sync-template.mjs`: boards are offered an upgrade only when the template version moves.
4. **No real data.** Examples and screenshots use made-up names and data only. No real people, companies, URLs or secrets.
5. **No dependencies.** Scripts run on plain Node 18+. The page loads nothing from the network.
6. **Safety stays.** Anything that sends, publishes, deploys, deletes or spends waits for the owner's yes. Don't weaken that.
7. **Plain words** in the page, `SKILL.md` and docs.

## Before you open a pull request

```bash
node tools/sync-template.mjs
node tools/doctor.mjs --data plugins/project-control-room/examples/dump.json
node tools/tasks-md.mjs plugins/project-control-room/examples/dump.json /tmp/TASKS.md "Example Project"
node tools/build-page.mjs --name "Example" --out /tmp/page.html
```

CI runs the same checks on every pull request. One change per pull request, with a short note on what and why, and a screenshot for anything you can see.
