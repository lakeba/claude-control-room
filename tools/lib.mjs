// Shared helpers for the Control Room scripts. No dependencies beyond Node 18+.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Repository layout: tools/ (these scripts), src/control-room.html (the template you edit), and the plugin in
// plugins/project-control-room/ (what users install: Markdown, JSON and images only).
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PLUGIN_DIR = path.join(ROOT, 'plugins', 'project-control-room');
export const SKILL_DIR = path.join(PLUGIN_DIR, 'skills', 'project-control-room');
export const TEMPLATE_SRC = path.join(ROOT, 'src', 'control-room.html');
export const TEMPLATE_MD = path.join(SKILL_DIR, 'assets', 'control-room-template.md');
// The plugin's version (plugin.json) changes with every release. The page template has its own version
// (src/TEMPLATE_VERSION), which changes only when the page itself changes, so boards are asked to upgrade
// only when there is something new on the page.
export const VERSION = JSON.parse(fs.readFileSync(path.join(PLUGIN_DIR, '.claude-plugin', 'plugin.json'), 'utf8')).version;
export const TEMPLATE_VERSION = fs.readFileSync(path.join(ROOT, 'src', 'TEMPLATE_VERSION'), 'utf8').trim();

// The page template as users get it: src/control-room.html with the template version filled in.
export const templateHtml = () => fs.readFileSync(TEMPLATE_SRC, 'utf8').replaceAll('{{VERSION}}', TEMPLATE_VERSION);

// Reads a project's board.json. Relative paths in it are taken from projectDir (or the file's own folder).
export function loadConfig(file) {
  const abs = path.resolve(file);
  const c = JSON.parse(fs.readFileSync(abs, 'utf8'));
  c.projectDir = path.resolve(path.dirname(abs), c.projectDir ?? '.');
  c.configPath = abs;
  c.inProject = (p) => (p ? path.resolve(c.projectDir, p) : null);
  return c;
}

// Minimal flag parser: --key value, --flag, and positional arguments.
export function args(argv = process.argv.slice(2)) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      if (i + 1 < argv.length && !argv[i + 1].startsWith('--')) out[k] = argv[++i];
      else out[k] = true;
    } else out._.push(a);
  }
  return out;
}

// Older boards wrote some fields differently; these read both forms (see assets/schema.md, "Older forms").
export const listOf = (t) => (t.list === 'dropped' ? 'done' : t.list)
  ?? (t.section === 'done' ? 'done' : t.section === 'waiting' || /^Your call/.test(t.title ?? '') ? 'waiting' : 'next'); // same mapping as the page
export const reqBy = (r) => r.by ?? r.from ?? '';
export const reqAt = (r) => r.at ?? r.created ?? '';
export const oneLine = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
