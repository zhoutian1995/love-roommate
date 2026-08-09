import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseArgs, readJson } from './lib/common.mjs';

const args = parseArgs(process.argv.slice(2));
const scriptRoot = path.dirname(fileURLToPath(import.meta.url));
const singleValidator = path.join(scriptRoot, 'validate_performance_report.mjs');
const required = ['project', 'report', 'executable', 'packaged-root'];
const errors = [];
if (process.platform !== 'win32') errors.push('Packaged performance release evidence must be validated on Windows.');
if (process.arch !== 'x64') errors.push('Packaged performance release evidence must be validated on Windows x64.');
for (const field of required) {
  if (typeof args[field] !== 'string' || !args[field]) errors.push(`Missing --${field}.`);
}

if (!errors.length) {
  const result = spawnSync(process.execPath, [singleValidator,
    '--project', path.resolve(args.project),
    '--report', path.resolve(args.report),
    '--executable', path.resolve(args.executable),
    '--packaged-root', path.resolve(args['packaged-root'])
  ], { cwd: scriptRoot, encoding: 'utf8', shell: false });
  if (result.status !== 0) errors.push(`Current-project report failed validation: ${String(result.stderr || result.stdout || '').trim()}`);
}

if (errors.length) {
  console.error(`Packaged performance release evidence invalid:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

const report = readJson(path.resolve(args.report));
const count = report.expectedWindowCount;
console.log(`Packaged performance release evidence valid for ${count} configured pet window${count === 1 ? '' : 's'}.`);
