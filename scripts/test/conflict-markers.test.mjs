// Fails if any tracked text file still holds git merge-conflict markers.
// Run: node --test scripts/test/conflict-markers.test.mjs
//
// A merge that leaves "<<<<<<< ", "=======" and ">>>>>>> " lines in a file
// passes every content check that does not parse that file (CHANGELOG.md, for
// example), so this test looks for the markers directly.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TEXT = /\.(md|mjs|js|cjs|ts|json|csv|py|sh|ya?ml|txt|html)$/i;

// A marker is a whole line: 7 '<' or '>' followed by a space, or exactly 7 '='.
const MARKER = /^(?:<{7} |>{7} |={7}$)/m;

function trackedTextFiles() {
  const out = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, encoding: 'utf8' });
  return out.split('\0').filter((f) => f && TEXT.test(f) && !f.startsWith('scripts/test/fixtures/'));
}

test('no tracked text file contains merge-conflict markers', () => {
  const bad = [];
  for (const f of trackedTextFiles()) {
    let text;
    try { text = readFileSync(path.join(ROOT, f), 'utf8'); } catch { continue; }
    const lines = text.split('\n');
    lines.forEach((line, i) => {
      if (MARKER.test(line)) bad.push(`${f}:${i + 1}: ${line.slice(0, 40)}`);
    });
  }
  assert.deepEqual(bad, [], `merge-conflict markers found:\n${bad.join('\n')}`);
});

test('the marker pattern matches real markers and not ordinary text', () => {
  for (const s of ['<<<<<<< HEAD', '=======', '>>>>>>> origin/main']) assert.ok(MARKER.test(s), s);
  for (const s of ['========', '== heading ==', '<<<<<<<<', '> quoted', '| --- |']) assert.ok(!MARKER.test(s), s);
});
