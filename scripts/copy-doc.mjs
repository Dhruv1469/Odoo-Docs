// Copies a page (or a whole folder) from one docs set to the other, so a change that applies
// to both Nebero and Client only has to be written once.
//
//   npm run docs:copy -- <from> <to> <path under the docs folder>
//   npm run docs:copy -- nebero client sales/crm/pipeline.md
//   npm run docs:copy -- client nebero hrms/payroll
//
// <from> and <to> are "nebero" or "client". Existing files at the destination are overwritten.
import { cpSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';

const [from, to, rel] = process.argv.slice(2);
const sets = ['nebero', 'client'];

if (!sets.includes(from) || !sets.includes(to) || from === to || !rel) {
  console.error(
    'Usage: npm run docs:copy -- <nebero|client> <client|nebero> <path, e.g. sales/crm/pipeline.md>'
  );
  process.exit(1);
}

const clean = normalize(rel).replace(/^(\.\.[/\\])+/, '');
const src = join('versioned_docs', `version-${from}`, clean);
const dest = join('versioned_docs', `version-${to}`, clean);

if (!existsSync(src)) {
  console.error(`Not found: ${src}`);
  process.exit(1);
}

mkdirSync(dirname(dest), { recursive: true });
cpSync(src, dest, { recursive: statSync(src).isDirectory(), force: true });
console.log(`Copied ${src}  ->  ${dest}`);
if (clean.endsWith('intro.mdx')) {
  console.log('Note: intro.mdx links include the docs path (/docs vs /docs/client); check them.');
}
