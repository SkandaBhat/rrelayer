import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const publicDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../dist/public'
);
const sourceDir = path.join(publicDir, 'assets/md');

function copyMarkdown(directory, relative = '') {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const next = path.join(relative, entry.name);
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      copyMarkdown(absolute, next);
      continue;
    }
    if (!entry.name.endsWith('.md')) continue;
    const destination = path.join(publicDir, next);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(absolute, destination);
  }
}

copyMarkdown(sourceDir);
