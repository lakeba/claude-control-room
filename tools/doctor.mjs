#!/usr/bin/env node
// Board check. It only reports and never changes anything.
//
//   node doctor.mjs --data <dump.json>    checks the board's data against assets/schema.md
//   node doctor.mjs --page <page.html>    says whether a page is older than this skill's template
//
// dump.json is the same dump tasks-md.mjs reads ({decisions, requests, tasks, now, sessions, releases}).
import fs from 'node:fs';
import { args, TEMPLATE_VERSION as VERSION, listOf } from './lib.mjs';

const a = args();
const issues = [];
const warn = (where, what) => issues.push(`${where}: ${what}`);
const ISO = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?$/;
const DATE_FIELDS = ['updated', 'raised', 'answeredAt', 'at', 'date', 'checked', 'checkedAt', 'okAt', 'claimedAt', 'lastSeen', 'doneAt', 'ended'];
const ago = (v) => (Date.now() - new Date(v)) / 3600e3;

if (a.page) {
  const html = fs.readFileSync(a.page, 'utf8');
  const v = /name="control-room-version" content="([^"]+)"/.exec(html)?.[1];
  if (!v) console.log(`${a.page}: built before versions were added (older than ${VERSION}). Rebuild it from the template.`);
  else if (v !== VERSION) console.log(`${a.page}: template ${v}; the template is ${VERSION}. Rebuild and republish to upgrade.`);
  else console.log(`${a.page}: up to date (${VERSION}).`);
}

if (a.data) {
  const d = JSON.parse(fs.readFileSync(a.data, 'utf8'));
  const checkDates = (where, o) => {
    for (const k of DATE_FIELDS) if (o?.[k] != null && o[k] !== '' && !ISO.test(String(o[k]))) warn(where, `${k} is not an ISO date ("${String(o[k]).slice(0, 40)}")`);
  };
  const now = d.now ?? d.status;
  if (!now) warn('status/now', 'missing');
  else {
    checkDates('status/now', now);
    if (!now.checkedAt) warn('status/now', 'no checkedAt: the hourly check is not writing it yet (or is off)');
    else if (ago(now.checkedAt) > 2) warn('status/now', `last checked ${Math.round(ago(now.checkedAt))} h ago: the hourly check may be off`);
  }
  for (const r of d.requests ?? []) {
    checkDates(`requests/${r.id}`, r);
    if (!['new', 'seen', 'doing', 'needs-you', 'done'].includes(r.status)) warn(`requests/${r.id}`, `unknown status "${r.status}"`);
    const at = r.at ?? r.created;
    if (r.status === 'new' && at && ISO.test(at) && ago(at) > 2) warn(`requests/${r.id}`, `still "new" after ${Math.round(ago(at))} h`);
    if (!r.at && r.created) warn(`requests/${r.id}`, 'older form (created/from instead of at/by)');
  }
  const codes = new Set();
  for (const x of d.decisions ?? []) {
    checkDates(`decisions/${x.id}`, x);
    if (!['open', 'answered', 'done'].includes(x.status)) warn(`decisions/${x.id}`, `unknown status "${x.status}"`);
    if (x.code && codes.has(x.code)) warn(`decisions/${x.id}`, `code ${x.code} used twice`);
    codes.add(x.code);
    const waitsOk = x.byOwner === false && !x.okAt;
    if (x.status === 'answered' && !waitsOk && x.answeredAt && ISO.test(x.answeredAt) && ago(x.answeredAt) > 24) warn(`decisions/${x.id}`, `answered ${Math.round(ago(x.answeredAt) / 24)} day(s) ago and not yet acted on`);
    if (x.status === 'done' && !x.outcome) warn(`decisions/${x.id}`, 'done without an outcome');
  }
  const titles = new Map();
  for (const t of d.tasks ?? []) {
    checkDates(`tasks/${t.id}`, t);
    if (t.list && !['now', 'waiting', 'next', 'done', 'dropped'].includes(t.list)) warn(`tasks/${t.id}`, `unknown list "${t.list}"`);
    if (!t.list && t.section) warn(`tasks/${t.id}`, 'older form (section instead of list)');
    const key = String(t.title ?? '').toLowerCase().trim();
    if (listOf(t) !== 'done' && key) {
      if (titles.has(key)) warn(`tasks/${t.id}`, `same title as tasks/${titles.get(key)}`);
      titles.set(key, t.id);
    }
    if (t.claimedBy && t.claimedAt && ago(t.claimedAt) > 2 && listOf(t) !== 'done') warn(`tasks/${t.id}`, `claimed by ${t.claimedBy} ${Math.round(ago(t.claimedAt))} h ago: the claim is stale`);
  }
  for (const r of d.releases ?? []) checkDates(`releases/${r.id}`, r);
  for (const s of d.sessions ?? []) if (!s.ended && s.lastSeen && ago(s.lastSeen) > 24) warn(`sessions/${s.id}`, 'not seen for over a day and never ended (no handoff?)');

  console.log(issues.length ? `${issues.length} thing(s) to look at:\n- ${issues.join('\n- ')}` : 'Board data looks fine.');
  console.log('Nothing was changed. Fix data only with the owner\'s yes.');
}

if (!a.page && !a.data) { console.error('Usage: node doctor.mjs --data <dump.json> | --page <page.html>'); process.exit(2); }
