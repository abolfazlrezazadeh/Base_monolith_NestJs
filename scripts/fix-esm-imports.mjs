import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const distDir = new URL('../dist', import.meta.url).pathname;

function walk(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      results.push(...walk(full));
    } else if (extname(full) === '.js') {
      results.push(full);
    }
  }
  return results;
}

for (const file of walk(distDir)) {
  let content = readFileSync(file, 'utf-8');
  const original = content;

  // fix static imports: from './foo' -> from './foo.js'
  // avoid double-adding .js to existing .js extensions
  content = content.replace(
    /(?<=\bfrom\s+['"])(\.\.?\/[^'"]+?)(?=['"])/g,
    (match) => match.endsWith('.js') ? match : match + '.js',
  );

  // fix dynamic imports: import('./foo') -> import('./foo.js')
  content = content.replace(
    /(?<=\bimport\s*\(\s*['"])(\.\.?\/[^'"]+?)(?=\s*['"]\s*\))/g,
    (match) => match.endsWith('.js') ? match : match + '.js',
  );

  if (content !== original) {
    writeFileSync(file, content, 'utf-8');
  }
}
