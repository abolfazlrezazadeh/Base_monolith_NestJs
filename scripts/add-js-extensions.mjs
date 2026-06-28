import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dirs = [join(root, 'src'), join(root, 'test')];

function walk(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      results.push(...walk(full));
    } else if (extname(full) === '.ts') {
      results.push(full);
    }
  }
  return results;
}

for (const dir of dirs) {
  for (const file of walk(dir)) {
    let content = readFileSync(file, 'utf-8');
    const original = content;

    content = content.replace(
      /(?<=\bfrom\s+['"])(\.\.?\/[^'"]+?)(?=['"])/g,
      (match) => {
        if (match.endsWith('.js')) return match;
        return match + '.js';
      },
    );

    content = content.replace(
      /(?<=\bimport\s*\(\s*['"])(\.\.?\/[^'"]+?)(?=\s*['"]\s*\))/g,
      (match) => {
        if (match.endsWith('.js')) return match;
        return match + '.js';
      },
    );

    if (content !== original) {
      writeFileSync(file, content, 'utf-8');
      console.log(`fixed: ${file}`);
    }
  }
}
