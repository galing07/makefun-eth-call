import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const outDir = mkdtempSync(join(tmpdir(), 'eth-call-'));
execFileSync(process.execPath, ['main.ts'], {
  cwd: new URL('.', import.meta.url).pathname,
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
  stdio: 'inherit',
});
const text = readFileSync(join(outDir, 'entry.txt'), 'utf8').replace(/\n$/, '');
const checks = [
  ['within 600 characters', [...text].length >= 1 && [...text].length <= 600],
  ['has target', text.includes('$1,475')],
  ['has invalidation', text.includes('Invalidation') && text.includes('$1,405')],
];
let failed = false;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (!ok) failed = true;
}
console.log(`${[...text].length} characters: ${text}`);
if (failed) process.exit(1);
