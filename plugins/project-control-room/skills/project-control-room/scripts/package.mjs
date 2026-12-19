#!/usr/bin/env node
// Builds the plugin from this skill folder, so the skill and the plugin can't drift apart.
//
//   node package.mjs [--out <dir>]   writes <dir>/<name>/ (plugin layout) <dir>/<name>.plugin (plugin file) and <dir>/<name>-skill.zip (for claude.ai Settings > Skills)
//   (default <dir>: ./dist in the current folder; keep it outside ~/.claude/skills so the copy isn't loaded as a second skill)
//
// Plugin layout: .claude-plugin/plugin.json + skills/<name>/ (SKILL.md, VERSION, assets/, scripts/) + README, LICENSE.
// Private notes (IMPROVEMENTS.md) and dist/ are left out.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { args, SKILL_DIR, VERSION } from './lib.mjs';

// Works from the source folder (plugin.json beside SKILL.md) or from inside a built plugin (skills/<name>/, with
// .claude-plugin/plugin.json and the README, LICENSE… two folders up), e.g. the public repository.
const builtRoot = path.resolve(SKILL_DIR, '..', '..');
const inPlugin = !fs.existsSync(path.join(SKILL_DIR, 'plugin.json')) && fs.existsSync(path.join(builtRoot, '.claude-plugin', 'plugin.json'));
const extrasDir = inPlugin ? builtRoot : SKILL_DIR;
const manifest = JSON.parse(fs.readFileSync(inPlugin ? path.join(builtRoot, '.claude-plugin', 'plugin.json') : path.join(SKILL_DIR, 'plugin.json'), 'utf8'));
const name = manifest.name;
const dist = path.resolve(args().out ?? 'dist');
const root = path.join(dist, name);
fs.rmSync(root, { recursive: true, force: true });
fs.mkdirSync(path.join(root, '.claude-plugin'), { recursive: true });
fs.writeFileSync(path.join(root, '.claude-plugin', 'plugin.json'), JSON.stringify({ ...manifest, version: VERSION }, null, 2) + '\n');

const skill = path.join(root, 'skills', name);
for (const f of ['SKILL.md', 'VERSION', 'assets', 'scripts']) fs.cpSync(path.join(SKILL_DIR, f), path.join(skill, f), { recursive: true });
for (const f of ['README.md', 'LICENSE', 'CHANGELOG.md', 'CONTRIBUTING.md', 'THIRD-PARTY-NOTICES.md', 'examples']) {
  if (fs.existsSync(path.join(extrasDir, f))) fs.cpSync(path.join(extrasDir, f), path.join(root, f), { recursive: true });
}
// The skill's name in SKILL.md must match the plugin's.
const sk = path.join(skill, 'SKILL.md');
fs.writeFileSync(sk, fs.readFileSync(sk, 'utf8').replace(/^name: .*$/m, `name: "${name}"`));

// claude.ai accepts plugins as a .plugin file (a zip of the plugin folder), not .zip.
const zip = path.join(dist, `${name}.plugin`);
fs.rmSync(zip, { force: true });
execFileSync('zip', ['-qr', zip, '.', '-x', '*.DS_Store'], { cwd: root });
// claude.ai Settings > Skills takes a .zip holding one folder with SKILL.md in it (the layout uploaded before).
const skillZip = path.join(dist, `${name}-skill.zip`);
fs.rmSync(skillZip, { force: true });
execFileSync('zip', ['-qr', skillZip, name, '-x', '*.DS_Store'], { cwd: path.join(root, 'skills') });
console.log(`Skill zip (claude.ai Settings > Skills): ${skillZip}`);
console.log(`Plugin built: ${root}\nPlugin file (upload this): ${zip}`);
