// Made-up demo data for screenshots of the Control Room template. Fictional project "Orbit".
(() => {
  const now = new Date('2026-12-20T09:30:00+11:00');
  const ago = (h) => new Date(now - h * 3600e3).toISOString();
  // Pictures: the page only shows https:// or /_blob/ links. On GitHub Pages the demo lives under a sub-path, so use the full https address there.
  const pic = (n) => (location.protocol === 'https:' ? new URL('_blob/' + n, location.href).href : '/_blob/' + n);
  const day = (d) => new Date(now - d * 864e5).toISOString().slice(0, 10);
  const data = {
    status: { now: { updated: ago(0.3), checkedAt: ago(0.2), line: 'Release 1.8 is live. Offline mode is in testing; two decisions wait on you.',
      building: [{ text: 'Offline mode: sync queue and conflict screen', where: 'feature/offline' }, { text: 'Onboarding tour, step 3 of 5', where: 'feature/tour' }],
      lastRelease: { date: day(1), commit: 'a41c9e2', what: '1.8: search across notes, faster start-up' },
      site: { label: 'orbit.app', state: 'ok', text: 'Up, 99.98% this month', checked: ago(0.2) },
      extra: [{ title: 'App stores', icon: 'phone', lines: [{ state: 'ok', label: 'iOS 1.8', text: 'Live' }, { state: 'wait', label: 'Android 1.8', text: 'In review' }] },
              { title: 'Servers', icon: 'pulse', lines: [{ state: 'ok', label: 'API', text: '42 ms' }, { state: 'ok', label: 'Database', text: 'Backups OK' }] }] },
    },
    quality: { now: { run: 'QA run 14', date: day(1), scores: [{ area: 'Sign-in', now: 9, was: 8 }, { area: 'Notes', now: 8, was: 8 }, { area: 'Sync', now: 6, was: 5 }, { area: 'Accessibility', now: 8, was: 6 }] } },
    links: { all: { items: [{ label: 'Staging', url: 'https://staging.orbit.example', note: 'Test copy' }, { label: 'Design files', url: 'https://example.com/orbit-design', note: 'Latest screens' }, { label: 'Analytics', url: 'https://example.com/orbit-analytics' }] } },
    decisions: {
      D14: { code: 'D14', num: 14, status: 'open', raised: day(0), title: 'Offline mode: what wins when the same note is edited on two devices?', context: 'Testers edited one note on a phone and a laptop while offline. Today the last save silently wins, and one tester lost a paragraph.',
        options: [{ key: '1', label: 'Keep both, ask which to keep', detail: 'A small banner on the note; nothing is lost.' }, { key: '2', label: 'Merge line by line', detail: 'Like a code merge; rare clashes still ask.' }, { key: '3', label: 'Last save wins, keep a copy in History', detail: 'Quietest; the older version is one tap away.' }],
        suggestion: '2: most edits touch different lines, so people rarely see a question, and nothing is lost.' },
      D13: { code: 'D13', num: 13, status: 'open', raised: day(1), title: 'Free plan: how many notes?', context: 'Sign-ups doubled after 1.8. 6% of free users are above 500 notes.',
        options: [{ key: '1', label: 'No limit' }, { key: '2', label: '1,000 notes' }, { key: '3', label: '500 notes, existing users keep theirs' }], suggestion: '2: covers 99% of free users today and leaves room to grow.' },
      D12: { code: 'D12', num: 12, status: 'answered', raised: day(3), title: 'Dark mode on by default for new users?', options: [{ key: '1', label: 'Follow the device' }, { key: '2', label: 'Always light' }], picked: ['1'], answer: 'Follow the device, obviously.', answeredAt: ago(30), byOwner: true },
      D11: { code: 'D11', num: 11, status: 'done', raised: day(6), title: 'Which crash reporter?', options: [{ key: '1', label: 'Hosted' }, { key: '2', label: 'Self-hosted' }], picked: ['2'], answer: 'Self-hosted, data stays with us.', answeredAt: ago(120), outcome: 'Live since 1.8.' },
    },
    requests: {
      r1: { text: 'Can the search also look inside attachments (PDFs)?', status: 'needs-you', by: 'You', at: ago(5), session: 'Search', reply: 'Yes. PDFs with text work today in testing. Scanned PDFs need text recognition, which adds about 2 seconds per page on upload. Include scanned PDFs, or text PDFs only for now?' },
      r2: { text: 'Prepare the release notes for 1.9 in plain words', status: 'doing', by: 'You', at: ago(3), session: 'Docs', reply: 'Draft in progress: 6 changes so far.' },
      r3: { text: 'Why did Android 1.8 take longer in review?', status: 'seen', by: 'Teammate', at: ago(2) },
      r4: { text: 'Turn on the new onboarding for 10% of new users', status: 'done', by: 'You', at: ago(30), reply: 'Done at 14:10. 10% of new sign-ups now see the tour; numbers on the dashboard tomorrow.', doneAt: ago(28) },
      r5: { text: 'Check why the weekly email went out twice', status: 'done', by: 'You', at: ago(50), reply: 'A retry after a timeout. Fixed in a41c9e2: each email is sent once, even after a retry.', doneAt: ago(46) },
    },
    tasks: {
      t1: { title: 'Offline mode: sync queue and conflict screen', list: 'now', order: 1, who: 'Claude', claimedBy: 'Sync', updated: ago(1), detail: 'Queue done and tested; conflict screen waits on D14.', suggest: 'Answer D14, then the screen takes a day.' },
      t2: { title: 'Onboarding tour, step 3 of 5', list: 'now', order: 2, who: 'Claude', claimedBy: 'Tour', updated: ago(2), detail: 'Steps 1-2 live for 10% of new users.' },
      t3: { title: 'Search inside PDFs', list: 'now', order: 3, who: 'Claude', updated: ago(5), suggest: 'Waiting on your answer in Requests.' },
      t4: { title: 'Android 1.8 in store review', list: 'waiting', who: 'Google', updated: day(1), detail: 'Submitted yesterday; usually 1-2 days.' },
      t5: { title: 'Sign the new hosting contract', list: 'waiting', who: 'You', updated: day(2), suggest: 'Signing page link in the email from the host, 18 Dec.' },
      t6: { title: 'Widgets for the home screen', list: 'next', order: 1, who: 'Claude', updated: day(4) },
      t7: { title: 'Share a note as a web page', list: 'next', order: 2, who: 'Claude', updated: day(5) },
      t8: { title: 'Import from other notes apps', list: 'next', order: 3, who: 'Claude', updated: day(6) },
      t9: { title: 'Release 1.8', list: 'done', updated: day(1) },
      t10: { title: 'Self-hosted crash reports', list: 'done', updated: day(2) },
      t11: { title: 'Faster start-up (1.9 s to 0.7 s)', list: 'done', updated: day(3) },
    },
    ideas: {
      i1: { title: 'A weekly summary of what changed in my notes', text: 'Every Monday, show me what I wrote, edited and left unfinished last week.', status: 'ready', by: 'You', at: ago(26), readyAt: ago(4), session: 'Lead', mockups: true,
        suggestion: 'A: it fits the home screen people already open, and costs least.',
        options: [{ key: 'A', label: 'A card on the home screen', detail: 'Three tiles: written, edited, unfinished; tap to open.', cost: 'About 2 days', image: pic('opt-a.svg'), suggested: true },
                  { key: 'B', label: 'A writing streak chart', detail: 'Words per day over the week, with the unfinished notes listed under it.', cost: 'About 3 days', image: pic('opt-b.svg') },
                  { key: 'C', label: 'A Monday email', detail: 'The same summary by email, with a link to each note.', cost: 'About 4 days', image: pic('opt-c.svg') }] },
      i2: { title: 'Voice notes that turn into text', text: 'Hold to record, get a typed note.', status: 'exploring', by: 'You', at: ago(8), session: 'Lead' },
      i3: { title: 'Pin notes to the top', text: 'Keep a few notes always first.', status: 'done', by: 'Teammate', at: day(10), chosen: { key: 'A', at: day(9) }, reply: 'Live in 1.8.' },
    },
    releases: {
      rel4: { date: day(1), what: '1.8: search across notes, faster start-up', commit: 'a41c9e2', by: 'Release session' },
      rel3: { date: day(8), what: '1.7.2: fix for the weekly email', commit: '9be01d3' },
      rel2: { date: day(15), what: '1.7: dark mode, folders', commit: '5c1f7aa' },
      rel1: { date: day(29), what: '1.6: sharing with a link', commit: '17ad3e0' },
    },
    sessions: {
      s1: { name: 'Sync', kind: 'session', where: 'feature/offline', working: ['t1'], lastSeen: ago(0.1) },
      s2: { name: 'Tour', kind: 'session', where: 'feature/tour', working: ['t2'], lastSeen: ago(0.2) },
    },
    findings: {},
  };
  const subs = [];
  const snap = (c) => ({ docs: Object.entries(data[c] ?? {}).map(([id, v]) => ({ id, data: () => v })) });
  const fire = () => subs.forEach(([c, f]) => f(snap(c)));
  const doc = (p) => { const [c, id] = p.split('/'); return {
    onSnapshot: (f) => { setTimeout(() => f({ exists: !!data[c]?.[id], data: () => data[c]?.[id] }), 0); return () => {}; },
    set: async (v) => { (data[c] ??= {})[id] = v; fire(); }, update: async (v) => { Object.assign(data[c][id], v); fire(); }, delete: async () => { delete data[c][id]; fire(); } }; };
  const db = { doc, collection: (c) => ({ onSnapshot: (f) => { subs.push([c, f]); setTimeout(() => f(snap(c)), 0); return () => {}; } }) };
  const user = { can: async () => true, id: async () => 'demo', isOwner: async () => true };
  window.claude = { use: async (n) => (n === 'db' ? db : n === 'user' ? user : null) };
  try { localStorage.setItem('cr-news-seen', '2.4.1'); } catch {}
})();
// Screenshot helper: ?shot=ideas hides the new-idea form so the options sit at the top.
window.addEventListener('load', () => { const s = new URLSearchParams(location.search).get('shot'); if (s === 'ideas') setTimeout(() => { const f = document.getElementById('iform'); if (f) f.hidden = true; window.scrollTo(0, 0); }, 300); });
