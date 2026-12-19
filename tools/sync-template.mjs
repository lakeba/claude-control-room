#!/usr/bin/env node
// Writes the plugin's copy of the page template, assets/control-room-template.md, from src/control-room.html.
// The plugin ships Markdown only, so the page sits inside one fenced block and Claude fills in the three blanks.
//
//   node tools/sync-template.mjs           writes the file
//   node tools/sync-template.mjs --check   exits 1 if the file is out of date (used by CI)
import fs from 'node:fs';
import { args, templateHtml, TEMPLATE_MD, TEMPLATE_VERSION as VERSION } from './lib.mjs';

const html = templateHtml();
if (html.includes('\n````')) throw new Error('The template has a line starting with four backticks; it would break the fence.');
const md = `# Control Room page template (version ${VERSION})

This is the page Claude publishes as a project's Control Room. Use it exactly as it is, with three blanks filled in:

| Blank | Replace every copy with |
|---|---|
| \`{{PROJECT}}\` | The project's name, HTML-escaped (\`&\` \`<\` \`>\` \`"\` \`'\` as entities). |
| \`{{SEARCH}}\` | One sentence that describes the board, HTML-escaped. |
| \`{{FEEDBACK_URL}}\` | The project's feedback inbox address (a secure web address), or nothing. It sits inside a script, so write each backslash, quote, \`<\`, \`>\` and \`&\` in it as \`\\x\` followed by its two hex digits (for example \`&\` becomes \`\\x26\`). |

The page is everything between the opening line (four backticks and the word html) and the closing line (four backticks). Copy it with your file tools rather than retyping it, and never print it in chat.

\`\`\`\`html
${html.replace(/\n$/, '')}
\`\`\`\`
`;
if (args().check) {
  const now = fs.existsSync(TEMPLATE_MD) ? fs.readFileSync(TEMPLATE_MD, 'utf8') : '';
  if (now !== md) { console.error(`${TEMPLATE_MD} is out of date: run node tools/sync-template.mjs`); process.exit(1); }
  console.log('Template copy is up to date.');
} else {
  fs.writeFileSync(TEMPLATE_MD, md);
  console.log(`Wrote ${TEMPLATE_MD} (template ${VERSION}, ${Math.round(md.length / 1024)} KB)`);
}
