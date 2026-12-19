#!/usr/bin/env node
// Builds the release files from plugins/project-control-room/ (run tools/sync-template.mjs first; CI checks it).
//
//   node tools/package.mjs [--out <dir>]   writes <dir>/project-control-room.plugin (for the Claude app)
//                                          and <dir>/project-control-room-skill.zip (for claude.ai Settings > Skills)
//   (default <dir>: ./dist)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { args, PLUGIN_DIR, VERSION } from './lib.mjs';

const name = JSON.parse(fs.readFileSync(path.join(PLUGIN_DIR, '.claude-plugin', 'plugin.json'), 'utf8')).name;
const dist = path.resolve(args().out ?? 'dist');
fs.mkdirSync(dist, { recursive: true });

// claude.ai accepts plugins as a .plugin file: a zip of the plugin folder.
const plugin = path.join(dist, `${name}.plugin`);
fs.rmSync(plugin, { force: true });
execFileSync('zip', ['-qr', plugin, '.', '-x', '*.DS_Store'], { cwd: PLUGIN_DIR });

// claude.ai Settings > Skills takes a .zip holding one folder with SKILL.md in it.
const skillZip = path.join(dist, `${name}-skill.zip`);
fs.rmSync(skillZip, { force: true });
execFileSync('zip', ['-qr', skillZip, name, '-x', '*.DS_Store'], { cwd: path.join(PLUGIN_DIR, 'skills') });

console.log(`Version ${VERSION}\nPlugin file (Claude app): ${plugin}\nSkill zip (claude.ai Settings > Skills): ${skillZip}`);
