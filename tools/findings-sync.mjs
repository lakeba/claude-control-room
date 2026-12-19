#!/usr/bin/env node
// Findings feed: turns a findings register (QA, audit, review…) into findings.json, which is published beside the
// Control Room page and shown in its "QA findings" section. It never goes through the database (it can be large).
//
//   node findings-sync.mjs --config <board.json>            writes the file; prints {changed} since the last publish
//   node findings-sync.mjs --config <board.json> --mark     run after publishing findings.json, to record it
//   node findings-sync.mjs --source <file> --out <findings.json> [--format markdown|json] [--mark]
//
// Markdown register format: one header line per finding, then "- Field: value" lines:
//   QA-12 | High | Sign-up | Open
//   - Title: The email field accepts spaces
//   - Steps to reproduce: …
// The prefix ("QA") can be any capital letters. Known fields: Title, From, Page / URL, Role and viewport,
// Steps to reproduce, Expected, Actual, Evidence, Business impact, Recommendation; any other "- Label: text" line is
// kept as a note (the last 8). Optional lines anywhere: "**Open findings: …" (a summary) and "**Latest run:** `name`".
// JSON format: an array of records, or {records: [...]}, already in the shape of assets/schema.md.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { args, loadConfig } from './lib.mjs';

const a = args();
let source, out, format;
if (a.config) {
  const c = loadConfig(a.config);
  source = c.inProject(c.findings?.source);
  out = c.inProject(c.findings?.out ?? 'docs/board/findings.json');
  format = c.findings?.format;
} else {
  source = a.source; out = a.out;
}
format = a.format ?? format ?? (String(source).endsWith('.json') ? 'json' : 'markdown');
if (!source || !out) { console.error('Usage: node findings-sync.mjs --config <board.json> [--mark]'); process.exit(2); }

const KEYS = {
  Title: 'title', From: 'from', 'Page / URL': 'page', 'Role and viewport': 'role', 'Steps to reproduce': 'steps',
  Expected: 'expected', Actual: 'actual', Evidence: 'evidence', 'Business impact': 'impact', Recommendation: 'rec',
};
const cut = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

export function parseMarkdown(md) {
  const recs = [];
  let cur = null;
  for (const raw of md.split('\n')) {
    const h = /^(([A-Z][A-Z0-9]*)-(\d+)) \| ([^|]+) \| ([^|]+) \| (.+)$/.exec(raw);
    if (h) {
      cur = { id: h[1], num: Number(h[3]), sev: h[4].trim(), area: h[5].trim(), status: h[6].trim(), notes: [] };
      recs.push(cur);
      continue;
    }
    if (!cur) continue;
    if (/^#{1,3} /.test(raw)) { cur = null; continue; }
    const f = /^- ([^:]{1,60}?): (.*)$/.exec(raw);
    if (f) {
      const key = KEYS[f[1]];
      if (key) cur[key] = cut(f[2].trim(), 3000);
      else cur.notes.push({ label: f[1].trim(), text: cut(f[2].trim(), 1500) });
    } else if (raw.trim() && cur.notes.length) {
      const last = cur.notes[cur.notes.length - 1]; // a note that runs on to the next line
      last.text = cut(`${last.text} ${raw.trim()}`, 1500);
    }
  }
  for (const r of recs) r.notes = r.notes.slice(-8);
  return recs;
}

const text = fs.readFileSync(source, 'utf8');
let records, summary = '', latest = '';
if (format === 'json') {
  const j = JSON.parse(text);
  records = Array.isArray(j) ? j : j.records ?? [];
  summary = j.summary ?? ''; latest = j.latest ?? '';
} else {
  records = parseMarkdown(text);
  summary = (/\*\*Open findings: [^\n]*/.exec(text)?.[0] ?? '').replace(/\*\*/g, '').slice(0, 400);
  latest = /\*\*Latest run:\*\* `([^`]+)`/.exec(text)?.[1] ?? '';
}

const hash = createHash('sha256').update(JSON.stringify(records)).digest('hex').slice(0, 16);
const cache = path.join(path.dirname(out), '.findings-synced.json');
const synced = fs.existsSync(cache) ? JSON.parse(fs.readFileSync(cache, 'utf8')) : {};
if (a.mark) {
  fs.writeFileSync(cache, JSON.stringify({ hash, at: new Date().toISOString() }));
  console.log(JSON.stringify({ marked: hash }));
} else {
  const body = { source: a.config ? path.relative(loadConfig(a.config).projectDir, source) : path.basename(source), latest, summary, count: records.length, records, builtAt: new Date().toISOString() };
  fs.writeFileSync(out, JSON.stringify(body));
  console.log(JSON.stringify({ file: out, records: records.length, changed: synced.hash !== hash }));
}
