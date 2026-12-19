#!/usr/bin/env node
// Builds a project's Control Room files from this skill and the project's board.json.
//
//   node build-page.mjs --config <board.json>                 writes the page to board.json's "page" path
//   node build-page.mjs --config <board.json> --hourly <out>   also writes the filled-in hourly prompt
//   node build-page.mjs --name "<Project>" --out <page.html> [--search "..."] [--feedback-url <url>]   page only, without a board.json
//
// The page is never edited by hand in the project: change the template here, then rebuild and republish.
import fs from 'node:fs';
import path from 'node:path';
import { args, loadConfig, SKILL_DIR, VERSION } from './lib.mjs';

const a = args();
const c = a.config ? loadConfig(a.config) : null;
const name = c?.name ?? a.name;
const out = a.out ?? c?.inProject(c.page ?? 'docs/board/control-room.html');
if (!name || !out) { console.error('Usage: node build-page.mjs --config <board.json> [--hourly <out>]'); process.exit(2); }

const fill = (s, map) => s.replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => (k in map ? map[k] : m));
let page = fs.readFileSync(path.join(SKILL_DIR, 'assets', 'control-room.html'), 'utf8');
const attr = (v) => String(v ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const search = c?.search ?? a.search ?? `The ${name} project board, kept by Claude. The owner answers decisions and sends requests; tasks sit in Now, Waiting, Next and Done, with status, sessions, releases and links. Like a kanban board or a mission control page.`;
const feedbackUrl = c?.feedback?.url ?? a['feedback-url'] ?? '';
// FEEDBACK_URL sits inside a JS string in the page's script: escape it for JS, not HTML.
page = fill(page, { PROJECT: attr(name), VERSION, SEARCH: attr(search), FEEDBACK_URL: feedbackUrl.replace(/[\\'"<>&]/g, (ch) => '\\x' + ch.charCodeAt(0).toString(16).padStart(2, '0')) });
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, page);
console.log(`Page written: ${out} (template ${VERSION})`);

if (a.hourly && c) {
  const findings = c.features?.findings
    ? `6. **Findings.** Run: node ${SKILL_DIR}/scripts/findings-sync.mjs --config ${c.configPath}. If it prints "changed": true, republish only that file: get_artifact for the version, then publish_files (mode patch) with files [{"as": "findings.json", "path": "${c.inProject(c.findings?.out ?? 'docs/board/findings.json')}"}]. Then run the script again with --mark. Never put findings.json's contents through db_write. For a request about a finding, read the finding in ${c.findings?.source} first.`
    : '6. (No findings feed on this board.)';
  const prompt = fill(fs.readFileSync(path.join(SKILL_DIR, 'assets', 'hourly-prompt.md'), 'utf8'), {
    NAME: name, PROJECT_DIR: c.projectDir, RULES: c.inProject(c.rules ?? 'docs/board/rules.md'), URL: c.url, SLUG: c.slug,
    SKILL_DIR, CONFIG: c.configPath, FINDINGS_STEP: findings,
  });
  fs.writeFileSync(a.hourly, prompt);
  console.log(`Hourly prompt written: ${a.hourly}`);
}
