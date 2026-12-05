#!/usr/bin/env node
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runTextBenchScore } from './lib/text-bench-score.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_FILE = join(ROOT, 'feihua-wenxue', 'feihua-wenxue.results.json');

function argValue(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : '';
}

const resultsFile = resolve(argValue('--file') || DEFAULT_FILE);
const questionsFile = resultsFile.replace(/\.results\.json$/i, '.questions.txt');

await runTextBenchScore({
  root: ROOT,
  resultsFile: resultsFile,
  questionsFile: questionsFile,
  title: '废话文学 · 谐音梗理解',
  scoreMax: 2,
  scoreDescriptions: ['跑偏', '部分解释']
});
