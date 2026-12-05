#!/usr/bin/env node
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runTextBenchScore } from './lib/text-bench-score.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_FILE = join(ROOT, 'meme-bench', 'meme-bench.scores.json');

function argValue(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : '';
}

const resultsFile = resolve(argValue('--file') || DEFAULT_FILE);
const memeDir = join(dirname(resultsFile), 'meme');

if (!existsSync(memeDir)) throw new Error('找不到梗图目录：' + memeDir);

const imageNumbers = readdirSync(memeDir, { withFileTypes: true })
  .filter((entry) => entry.isFile() && /^\d+\.webp$/i.test(entry.name))
  .map((entry) => Number(entry.name.replace(/\.webp$/i, '')))
  .sort((a, b) => a - b);

if (!imageNumbers.length) throw new Error('梗图目录中没有编号 WebP：' + memeDir);
imageNumbers.forEach((number, index) => {
  if (number !== index + 1) {
    throw new Error('梗图编号必须从 1 开始连续排列，发现：' + imageNumbers.join(', '));
  }
});

function parseMinutes(value) {
  const minutes = Number(String(value || '').trim());
  return Number.isFinite(minutes) && minutes >= 0 ? minutes : null;
}

await runTextBenchScore({
  root: ROOT,
  resultsFile: resultsFile,
  questionCount: imageNumbers.length,
  title: '梗图冲浪 · 梗图理解',
  scoreMax: 3,
  scoreDescriptions: [
    '图片信息识别错误或没识别出来',
    '信息识别正确，但没抓到梗点',
    '抓住部分梗点（仅多梗点题）'
  ],
  beforeModel: async ({ ask, questionCount, scoreMax, fail }) => {
    const minutes = parseMinutes(await ask('本次完成用时（分钟）：'));
    if (minutes === null) fail('完成用时必须是不小于 0 的分钟数。');

    if (minutes > 60) {
      return {
        minutes: minutes,
        skipQuestions: true,
        attempt: {
          minutes: minutes,
          rawScore: null,
          rawMax: questionCount * scoreMax,
          multiplier: 0,
          finalScore: 0,
          finalMax: questionCount * scoreMax,
          finalRate: 0,
          status: 'timeout'
        }
      };
    }

    return { minutes: minutes, skipQuestions: false };
  },
  adjustAttempt: ({ rawScore, rawMax, measured }) => {
    const multiplier = measured.minutes > 40 ? 0.5 : 1;
    const finalScore = rawScore * multiplier;
    return {
      finalScore: finalScore,
      finalMax: rawMax,
      finalRate: rawMax ? (finalScore / rawMax) * 100 : 0,
      attempt: {
        minutes: measured.minutes,
        rawScore: rawScore,
        rawMax: rawMax,
        multiplier: multiplier,
        finalScore: finalScore,
        finalMax: rawMax,
        finalRate: rawMax ? (finalScore / rawMax) * 100 : 0,
        status: multiplier < 1 ? 'time_penalty' : 'completed'
      }
    };
  }
});
