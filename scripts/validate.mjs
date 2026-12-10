import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

let errors = 0;

function checkFile(relPath) {
  const full = path.join(root, relPath);
  if (!fs.existsSync(full)) {
    console.error(`Missing file: ${relPath}`);
    errors++;
    return null;
  }
  return full;
}

function collectRegexes(obj, regexes = []) {
  if (Array.isArray(obj)) {
    for (const item of obj) collectRegexes(item, regexes);
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if ((k === 'match' || k === 'begin' || k === 'end' || k === 'while') && typeof v === 'string') {
        regexes.push({ key: k, pattern: v });
      } else {
        collectRegexes(v, regexes);
      }
    }
  }
  return regexes;
}

if (pkg.icon) checkFile(pkg.icon);

for (const lang of pkg.contributes.languages) {
  const full = checkFile(lang.configuration);
  if (full) JSON.parse(fs.readFileSync(full, 'utf8'));
}

for (const grammar of pkg.contributes.grammars) {
  const full = checkFile(grammar.path);
  if (!full) continue;
  const data = JSON.parse(fs.readFileSync(full, 'utf8'));
  if (data.scopeName !== grammar.scopeName) {
    console.error(`Scope mismatch in ${grammar.path}: expected ${grammar.scopeName}, got ${data.scopeName}`);
    errors++;
  }
  const regexes = collectRegexes(data);
  for (const { key, pattern } of regexes) {
    // Strip Oniguruma-only inline flags (?i) and \G anchor for JS RegExp check
    const jsCompatible = pattern.replace(/^\(\?i\)/, '').replace(/\\G/g, '');
    try {
      new RegExp(jsCompatible);
    } catch (err) {
      console.error(`Invalid regex in ${grammar.path} (${key}): ${pattern} -> ${err.message}`);
      errors++;
    }
    // Basic Oniguruma check: disallow variable-length lookbehind alternations with ^
    if (/\(\?<[=!][^)]*\|\^/.test(pattern)) {
      console.error(`Oniguruma-incompatible lookbehind in ${grammar.path} (${key}): ${pattern}`);
      errors++;
    }
  }
  console.log(`Validated ${grammar.path} (${regexes.length} patterns)`);
}

if (errors > 0) {
  console.error(`Validation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('All extension files, manifest references, and grammar patterns are valid.');
