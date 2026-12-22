#!/usr/bin/env node
/* ============================================================
   扫描仓库目录，生成 data/projects.js（HotBench 数据文件）。

   目录约定：
     <project>/<project>.prompt.txt                        该 benchmark 的原始 prompt
     <project>/<project>.meta.json                         赛题段位、机会次数、每个效果的指示灯颜色（可选）
     <project>/<project>.reviews.json                      每个 Model × Harness 的短评（可选）
     <project>/<project>.<model>.<harness>.<attempt>/      一次实测（内含同名 .html）
                                                          里面放同名 .png 截图的话，
                                                          卡片就显示截图、点击在新标签页打开
                                                          只有同名 .dump.txt 时视为异常轮次，
                                                          卡片显示异常原因

   说明：model 字段允许包含点号（例如 gpt-5.6-luna），脚本从右往左解析：
   最后一段是第几次尝试，倒数第二段是 harness，剩下的是 model。

   用法：
     node tools/build-index.mjs                         # 在仓库根目录执行
     node tools/build-index.mjs --root D:\HotBench      # 指定仓库根目录
     node tools/build-index.mjs --out data/projects.js  # 指定输出文件

   prompt 每次都以同名文件为准；site、labels、各项目的 title / summary 属于人工字段，
   重新生成时会被保留。
   ============================================================ */

import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = resolve(HERE, '..');
const SKIP_DIRS = new Set([
  '.git', '.github', '.vscode', '.idea',
  'assets', 'data', 'tools', 'node_modules', 'work', 'tmp'
]);

const DEFAULT_HARNESS_LABELS = {
  codex: 'Codex',
  workbuddy: 'WorkBuddy',
  'deepseek-harness': 'DeepSeek Harness',
  'trae-cn': 'TRAE',
  claude: 'Claude',
  'claude-code': 'Claude Code',
  cursor: 'Cursor',
  windsurf: 'Windsurf',
  cline: 'Cline',
  aider: 'Aider',
  opencode: 'OpenCode'
};

const VALID_TIERS = new Set(['bronze', 'silver', 'gold']);
const VALID_PREVIEW_TYPES = new Set(['live', 'screenshot']);

/* ---------- 参数 ---------- */

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--root') args.root = argv[i + 1];
    else if (argv[i] === '--out') args.out = argv[i + 1];
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
const root = args.root ? resolve(args.root) : DEFAULT_ROOT;
const outFile = args.out ? resolve(root, args.out) : join(root, 'data', 'projects.js');

/* ---------- 读取旧数据（保留人工字段） ---------- */

function readExisting() {
  if (!existsSync(outFile)) return null;
  const raw = readFileSync(outFile, 'utf8');
  const match = raw.match(/window\.HOTBENCH_DATA\s*=\s*([\s\S]*?);?\s*$/);
  if (!match) return null;
  try {
    return JSON.parse(match[1]);
  } catch (error) {
    console.warn('! 已存在的数据文件无法解析，将按新文件重新生成：' + error.message);
    return null;
  }
}

const previous = readExisting();
const previousProjects = new Map(
  (((previous && previous.projects) || [])).map((project) => [project.id, project])
);

/* ---------- 扫描 ---------- */

/* 评分文件（results/scores）里登记的官方显示名，优先于旧 labels 与目录 ID 兜底。
   模型 ID 规范化改名后，旧 labels 键会失效，这里保证显示名始终跟随评分目录。 */
function collectRegistryNames() {
  const names = {};
  /* 共享模型目录是显示名的权威来源（README：构建复用文字题登记的显示名） */
  const registryFile = join(root, 'data', 'text-bench-models.json');
  if (existsSync(registryFile)) {
    const data = readJson(registryFile, 'registry');
    (Array.isArray(data.models) ? data.models : []).forEach((model) => {
      const id = String(model && model.id || '').trim();
      const label = String(model && model.name || '').trim();
      if (id && label) names[id] = label;
    });
  }
  listDirs(root)
    .filter((name) => !name.startsWith('.') && !name.startsWith('_') && !SKIP_DIRS.has(name))
    .forEach((projectId) => {
      const projectDir = join(root, projectId);
      readdirSync(projectDir)
        .filter((name) => /\.(?:results|scores)\.json$/i.test(name))
        .forEach((name) => {
          const data = readJson(join(projectDir, name), 'registry');
          const models = Array.isArray(data.models) ? data.models : [];
          models.forEach((model) => {
            const id = String(model && model.id || '').trim();
            const label = String(model && model.name || '').trim();
            if (id && label && !names[id]) names[id] = label;
          });
        });
    });
  return names;
}

function listDirs(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

function titleCase(token) {
  return token
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function findPrompt(projectDir, projectId) {
  const preferred = join(projectDir, projectId + '.prompt.txt');
  if (existsSync(preferred)) return preferred;
  const found = readdirSync(projectDir)
    .find((name) => name.toLowerCase().endsWith('.prompt.txt'));
  return found ? join(projectDir, found) : null;
}

function findMeta(projectDir, projectId) {
  const preferred = join(projectDir, projectId + '.meta.json');
  if (existsSync(preferred)) return preferred;
  const found = readdirSync(projectDir)
    .find((name) => name.toLowerCase().endsWith('.meta.json'));
  return found ? join(projectDir, found) : null;
}

function findReviews(projectDir, projectId) {
  const preferred = join(projectDir, projectId + '.reviews.json');
  if (existsSync(preferred)) return preferred;
  const found = readdirSync(projectDir)
    .find((name) => name.toLowerCase().endsWith('.reviews.json'));
  return found ? join(projectDir, found) : null;
}

function findQuestions(projectDir, projectId) {
  const preferred = join(projectDir, projectId + '.questions.txt');
  if (existsSync(preferred)) return preferred;
  const found = readdirSync(projectDir)
    .find((name) => name.toLowerCase().endsWith('.questions.txt'));
  return found ? join(projectDir, found) : null;
}

function findResults(projectDir, projectId) {
  const preferred = join(projectDir, projectId + '.results.json');
  if (existsSync(preferred)) return preferred;
  const found = readdirSync(projectDir)
    .find((name) => name.toLowerCase().endsWith('.results.json'));
  return found ? join(projectDir, found) : null;
}

function findMemeScores(projectDir, projectId) {
  const preferred = join(projectDir, projectId + '.scores.json');
  if (existsSync(preferred)) return preferred;
  const found = readdirSync(projectDir)
    .find((name) => name.toLowerCase().endsWith('.scores.json'));
  return found ? join(projectDir, found) : null;
}

function findMemePoints(projectDir, projectId) {
  const preferred = join(projectDir, projectId + '.points.json');
  if (existsSync(preferred)) return preferred;
  const found = readdirSync(projectDir)
    .find((name) => name.toLowerCase().endsWith('.points.json'));
  return found ? join(projectDir, found) : null;
}

function readJson(file, label) {
  try {
    const parsed = JSON.parse(readFileSync(file, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (error) {
    console.warn('! ' + label + ' 无法解析（' + file + '）：' + error.message);
    return {};
  }
}

function normalizeTone(value) {
  const tone = String(value || '').trim().toLowerCase();
  if (tone === 'green' || tone === '绿' || tone === '绿色') return 'green';
  if (tone === 'red' || tone === '红' || tone === '红色') return 'red';
  if (tone === 'yellow' || tone === '黄' || tone === '黄色') return 'yellow';
  return '';
}

function findHtml(runDir, runName) {
  const preferred = join(runDir, runName + '.html');
  if (existsSync(preferred)) return preferred;
  const found = readdirSync(runDir).find((name) => name.toLowerCase().endsWith('.html'));
  return found ? join(runDir, found) : null;
}

/* 实测文件夹里放了截图（同名 png/jpg/webp）就用截图卡片，否则实时预览 iframe */
function findShot(runDir, runName) {
  const preferred = join(runDir, runName + '.png');
  if (existsSync(preferred)) return preferred;
  const found = readdirSync(runDir, { withFileTypes: true })
    .find((entry) => entry.isFile() && /\.(png|jpe?g|webp)$/i.test(entry.name));
  return found ? join(runDir, found.name) : null;
}

/* 异常轮次：目录里没有 html，只有 <run>.dump.txt */
function findDump(runDir, runName) {
  const preferred = join(runDir, runName + '.dump.txt');
  if (existsSync(preferred)) return preferred;
  const found = readdirSync(runDir).find((name) => name.toLowerCase().endsWith('.dump.txt'));
  return found ? join(runDir, found) : null;
}

/* 预览框里只放前两句，完整内容在放大弹层里显示 */
function excerptText(text, max) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  const parts = clean.match(/[^。！？!?]+[。！？!?]?/g) || [];
  let out = '';
  for (let i = 0; i < parts.length && i < 2; i += 1) out += parts[i];
  if (!out) out = clean;
  if (out.length > max) out = out.slice(0, max);
  return out.length < clean.length ? out + '…' : out;
}

function parseRunDir(projectId, dirName) {
  if (!dirName.startsWith(projectId + '.')) return null;
  const parts = dirName.slice(projectId.length + 1).split('.');
  if (parts.length < 3) return null;
  const attempt = parts.pop();
  const harness = parts.pop();
  const model = parts.join('.');
  if (!/^\d+$/.test(attempt) || !harness || !model) return null;
  return { model, harness, attempt: Number(attempt) };
}

function toUrl(path) {
  return relative(root, path).split(sep).join('/');
}

function scan() {
  const projects = [];
  const registryNames = collectRegistryNames();
  const oldLabels = (previous && previous.labels && previous.labels.models) || {};
  /* 旧 labels 键若归一化后与评分目录某 ID 相同但写法不同，视为改名残留，丢弃；
     归一化口径与前端搜索一致：小写并去掉空格、点、短横线、下划线 */
  const norm = (s) => String(s).toLowerCase().replace(/[\s.\-_]+/g, '');
  /* 归一化集合要同时覆盖评分目录与现存实测 ID：
     只参赛过运行型、未进评分目录的模型（如早期 deepseek-v4.1-flash）也能触发残留键迁移 */
  const registryNorms = new Set(Object.keys(registryNames).map(norm));
  /* 本次扫描实际存在的运行型模型 ID：不在评分目录、也不在实测里的旧键才是改名残留 */
  const liveIds = new Set();
  listDirs(root)
    .filter((name) => !name.startsWith('.') && !name.startsWith('_') && !SKIP_DIRS.has(name))
    .forEach((projectId) => {
      listDirs(join(root, projectId)).forEach((dirName) => {
        const parsed = parseRunDir(projectId, dirName);
        if (parsed) liveIds.add(parsed.model);
      });
    });
  liveIds.forEach((id) => registryNorms.add(norm(id)));
  const modelLabels = {};
  Object.keys(oldLabels).forEach((id) => {
    const stale = !registryNames[id] && !liveIds.has(id) && registryNorms.has(norm(id));
    if (stale) {
      /* 改名残留键：若新写法还没有显示名，把旧键的官方显示名迁移过去 */
      const target = [...liveIds].find((live) =>
        norm(live) === norm(id) && !registryNames[live] &&
        (!oldLabels[live] || oldLabels[live] === live));
      if (target) modelLabels[target] = oldLabels[id];
      return;
    }
    modelLabels[id] = oldLabels[id];
  });
  Object.assign(modelLabels, registryNames);
  const harnessLabels = Object.assign(
    {}, DEFAULT_HARNESS_LABELS,
    (previous && previous.labels && previous.labels.harnesses) || {}
  );

  listDirs(root)
    .filter((name) => !name.startsWith('.') && !name.startsWith('_') && !SKIP_DIRS.has(name))
    .sort()
    .forEach((projectId) => {
      const projectDir = join(root, projectId);
      const old = previousProjects.get(projectId) || {};
      const metaFile = findMeta(projectDir, projectId);
      const meta = metaFile ? readJson(metaFile, 'meta') : {};
      /* 素材与评分可以先行准备；标记 draft 的项目在网页设计完成前不参与构建。 */
      if (meta.draft === true) return;
      const chances = Number(meta.chances) || 0;
      const preview = String(meta.preview || old.preview || '').trim().toLowerCase();

      /* 梗图题：<项目>.scores.json + meme/*.webp + <项目>.points.json */
      const memeScoresFile = findMemeScores(projectDir, projectId);
      if (memeScoresFile) {
        const promptFile = findPrompt(projectDir, projectId);
        const pointsFile = findMemePoints(projectDir, projectId);
        const pointsData = pointsFile ? readJson(pointsFile, 'points') : {};
        const scoresData = readJson(memeScoresFile, 'scores');
        const memeDir = join(projectDir, 'meme');
        const imageNames = existsSync(memeDir)
          ? readdirSync(memeDir, { withFileTypes: true })
            .filter((entry) => entry.isFile() && /^\d+\.webp$/i.test(entry.name))
            .map((entry) => entry.name)
            .sort((a, b) => Number(a.replace(/\D/g, '')) - Number(b.replace(/\D/g, '')))
          : [];
        const images = imageNames.map((name) => {
          const id = Number(name.replace(/\.webp$/i, ''));
          const thumbPath = join(memeDir, 'thumbs', name);
          return {
            id: id,
            image: toUrl(join(memeDir, name)),
            thumb: existsSync(thumbPath) ? toUrl(thumbPath) : '',
            points: Array.isArray((pointsData.points || {})[String(id)])
              ? pointsData.points[String(id)]
              : []
          };
        });
        const models = Array.isArray(scoresData.models) ? scoresData.models : [];
        models.forEach((model) => {
          const id = String(model.id || '').trim();
          const name = String(model.name || '').trim();
          if (id && name && (!modelLabels[id] || modelLabels[id] === id)) {
            modelLabels[id] = name;
          }
        });
        projects.push({
          id: projectId,
          title: old.title || '梗图冲浪',
          summary: old.summary || '看模型能不能真正看懂梗图，而不只是把画面描述一遍。',
          type: 'meme',
          tier: 'special',
          order: Number(meta.order) || Number(old.order) || 0,
          prompt: promptFile ? readFileSync(promptFile, 'utf8').trim() : (old.prompt || ''),
          promptUrl: '',
          source: pointsData.source || {},
          images: images,
          pointsUrl: pointsFile ? toUrl(pointsFile) : '',
          models: models,
          scores: (scoresData.scores && typeof scoresData.scores === 'object') ? scoresData.scores : {},
          attempts: (scoresData.attempts && typeof scoresData.attempts === 'object') ? scoresData.attempts : {},
          scoresUrl: toUrl(memeScoresFile)
        });
        return;
      }

      /* 文字题：有 <项目>.results.json 时，不扫描实测目录，直接构造成绩单型项目 */
      const resultsFile = findResults(projectDir, projectId);
      if (resultsFile) {
        const promptFile = findPrompt(projectDir, projectId);
        const questionsFile = findQuestions(projectDir, projectId);
        const questions = questionsFile
          ? readFileSync(questionsFile, 'utf8')
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean)
          : [];
        const results = readJson(resultsFile, 'results');
        const rawModels = Array.isArray(results.models) ? results.models : [];
        const scores = (results.scores && typeof results.scores === 'object') ? results.scores : {};
        const scoredModelIds = new Set();

        const invalidScores = [];
        Object.keys(scores).forEach((questionId) => {
          const row = scores[questionId] || {};
          Object.keys(row).forEach((modelId) => {
            const value = row[modelId];
            if (value !== null && value !== undefined && value !== 0 && value !== 1 && value !== 2) {
              invalidScores.push('第 ' + questionId + ' 题 / ' + modelId + ' = ' + value);
            } else if (value === 0 || value === 1 || value === 2) {
              scoredModelIds.add(modelId);
            }
          });
        });
        if (invalidScores.length) {
          console.warn('! ' + projectId + ' 的评分必须是 0/1/2：' + invalidScores.join('；'));
        }

        /* 未参加、或完全没有有效评分的候选模型，不写入页面的参赛模型列表。 */
        const models = rawModels.filter((model) => scoredModelIds.has(model.id));

        /* 文字题里的官方网页显示名可复用到运行型实测。
           只替换「仍等于本地 ID」的自动标签，不覆盖人工修改过的显示名。 */
        models.forEach((model) => {
          const id = String(model.id || '').trim();
          const name = String(model.name || '').trim();
          if (!id || !name) return;
          if (!modelLabels[id] || modelLabels[id] === id) modelLabels[id] = name;
        });

        const instruction = promptFile
          ? readFileSync(promptFile, 'utf8').trim()
          : String(old.prompt || '').trim();
        const numberedQuestions = questions
          .map((question, index) => (index + 1) + '. ' + question)
          .join('\n');
        const fullPrompt = [instruction, numberedQuestions].filter(Boolean).join('\n\n');

        projects.push({
          id: projectId,
          title: old.title || projectId,
          summary: old.summary || '',
          type: 'text',
          tier: 'special',
          order: Number(meta.order) || Number(old.order) || 0,
          prompt: fullPrompt,
          promptUrl: '',
          questions: questions,
          questionsUrl: questionsFile ? toUrl(questionsFile) : '',
          models: models,
          scores: scores,
          resultsUrl: toUrl(resultsFile)
        });
        return;
      }

      const runs = [];

      listDirs(projectDir).forEach((dirName) => {
        const parsed = parseRunDir(projectId, dirName);
        if (!parsed) return;
        if (chances && parsed.attempt > chances) {
          console.warn('! 跳过（超过 ' + chances + ' 次机会）：' + dirName);
          return;
        }
        const runDir = join(projectDir, dirName);
        const html = findHtml(runDir, dirName);
        const dump = html ? null : findDump(runDir, dirName);
        if (!html && !dump) {
          console.warn('! 跳过（目录里没有 html 或 dump）：' + dirName);
          return;
        }
        const run = {
          id: parsed.model + '.' + parsed.harness + '.' + parsed.attempt,
          model: parsed.model,
          harness: parsed.harness,
          attempt: parsed.attempt
        };
        if (html) {
          run.file = toUrl(html);
          const shot = findShot(runDir, dirName);
          if (shot) run.shot = toUrl(shot);
        } else {
          const text = readFileSync(dump, 'utf8').trim();
          run.abnormal = true;
          run.dump = text;
          run.dumpExcerpt = excerptText(text, 110);
        }
        runs.push(run);
        if (!modelLabels[parsed.model]) modelLabels[parsed.model] = parsed.model;
        if (!harnessLabels[parsed.harness]) {
          harnessLabels[parsed.harness] = titleCase(parsed.harness);
        }
      });

      /* 连续两轮异常 → 第三轮视为放弃参赛（只有允许 3 次机会的黄金题会遇到） */
      if (chances >= 3) {
        const grouped = new Map();
        runs.forEach((run) => {
          const key = run.model + '.' + run.harness;
          if (!grouped.has(key)) {
            grouped.set(key, { model: run.model, harness: run.harness, attempts: {} });
          }
          grouped.get(key).attempts[run.attempt] = run;
        });
        grouped.forEach((entry, key) => {
          const first = entry.attempts[1];
          const second = entry.attempts[2];
          if (first && first.abnormal && second && second.abnormal && !entry.attempts[3]) {
            runs.push({
              id: key + '.3',
              model: entry.model,
              harness: entry.harness,
              attempt: 3,
              forfeit: true,
              message: '由于前两轮模型均在异常状态，第三轮视为放弃参赛。'
            });
          }
        });
      }

      runs.sort((a, b) =>
        a.model.localeCompare(b.model) ||
        a.harness.localeCompare(b.harness) ||
        a.attempt - b.attempt
      );

      const promptFile = findPrompt(projectDir, projectId);
      const reviewsFile = findReviews(projectDir, projectId);
      const reviews = reviewsFile ? readJson(reviewsFile, 'reviews') : {};
      const lights = (meta.lights && typeof meta.lights === 'object') ? meta.lights : {};

      const oldRuns = new Map(((old.runs) || []).map((run) => [run.id, run]));
      runs.forEach((run) => {
        const prev = oldRuns.get(run.id);
        if (prev && prev.note) run.note = prev.note;

        /* 指示灯颜色：meta.json 的 lights，键可以用「模型.harness.第几次」或完整文件夹名 */
        const tone = normalizeTone(lights[run.id] || lights[projectId + '.' + run.id]);
        if (tone) run.tone = tone;
      });

      if (!runs.length && !promptFile) return;

      projects.push({
        id: projectId,
        title: old.title || projectId,
        summary: old.summary || '',
        prompt: promptFile ? readFileSync(promptFile, 'utf8').trim() : (old.prompt || ''),
        /* 页面加载后会用这两个地址再拉一次，改了 txt / json 直接 push 就生效；
           上面解析出来的内容是兜底（file://、离线、或文件被删时用） */
        promptUrl: promptFile ? toUrl(promptFile) : '',
        tier: String(meta.tier || old.tier || ''),
        chances: chances || Number(old.chances) || 0,
        preview: preview,
        order: Number(meta.order) || Number(old.order) || 0,
        entryOrder: Array.isArray(meta.entryOrder)
          ? meta.entryOrder
          : (Array.isArray(old.entryOrder) ? old.entryOrder : []),
        reviews: Object.keys(reviews)
          .filter((key) => key.charAt(0) !== '_')
          .reduce((acc, key) => { acc[key] = reviews[key]; return acc; }, {}),
        reviewsUrl: reviewsFile ? toUrl(reviewsFile) : '',
        runs: runs
      });
    });

  /* 项目顺序：meta.json 的 order 小的在前，没写的按 id 排 */
  projects.sort((a, b) =>
    (a.order || 100) - (b.order || 100) || a.id.localeCompare(b.id)
  );

  return {
    site: Object.assign({
      title: 'HotBench · 有趣的benchmark 实测',
      subtitle: '同一个 prompt，交给不同的 AI 模型与 Harness，看看它们各自能做出什么。',
      homepage: 'https://xingheling.cn/',
      repo: ''
    }, (previous && previous.site) || {}),
    labels: { models: modelLabels, harnesses: harnessLabels },
    projects: projects
  };
}

/* ---------- 输出 ---------- */

/* 灯色约束：绿灯代表「这一轮过了，不再测下一轮」。
   因此同一条目里，绿灯只能出现在最后一次尝试；出现「绿灯后还有下一轮」或「多轮绿灯」都视为配置错误。 */
function validateLights(data) {
  const issues = [];

  data.projects.forEach((project) => {
    const chances = Number(project.chances) || 0;
    const groups = new Map();

    (project.runs || []).forEach((run) => {
      const key = run.model + '.' + run.harness;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(run);
    });

    groups.forEach((runs, key) => {
      const maxAttempt = Math.max.apply(null, runs.map((run) => run.attempt));
      const greens = runs.filter((run) => run.tone === 'green');

      if (greens.length > 1) {
        issues.push(project.id + ' / ' + key + '：有 ' + greens.length +
          ' 轮绿灯（只可能最后一轮是绿灯）');
      }
      greens.forEach((run) => {
        if (run.attempt !== maxAttempt) {
          issues.push(project.id + ' / ' + key + '：第 ' + run.attempt +
            ' 轮是绿灯，但后面还有第 ' + maxAttempt + ' 轮（绿灯后不应继续测试）');
        }
      });

      if (chances) {
        runs.forEach((run) => {
          if (run.attempt > chances) {
            issues.push(project.id + ' / ' + key + '：第 ' + run.attempt +
              ' 轮超过机会次数 ' + chances);
          }
        });
      }
    });
  });

  return issues;
}

function imageKind(file) {
  const bytes = readFileSync(file);
  if (bytes.length >= 8 &&
      bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return 'png';
  }
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'jpeg';
  }
  if (bytes.length >= 12 &&
      bytes.subarray(0, 4).toString('ascii') === 'RIFF' &&
      bytes.subarray(8, 12).toString('ascii') === 'WEBP') {
    return 'webp';
  }
  return '';
}

/* 构建前的完整自检。所有错误一次列出，任一失败都不写数据、不生成详情页。 */
function validateData(data) {
  const issues = [];
  const projectIds = new Set();

  data.projects.forEach((project) => {
    const projectDir = join(root, project.id);

    if (projectIds.has(project.id)) {
      issues.push(project.id + '：项目 ID 重复');
    }
    projectIds.add(project.id);

    if (project.type === 'meme') {
      if (!String(project.prompt || '').trim()) issues.push(project.id + '：缺少 prompt');
      if (!project.source || !project.source.note) issues.push(project.id + '：缺少图片来源说明');

      const images = Array.isArray(project.images) ? project.images : [];
      if (!images.length) issues.push(project.id + '：图片数量不能为 0');
      images.forEach((image, index) => {
        if (image.id !== index + 1) {
          issues.push(project.id + '：图片编号必须从 1 开始连续，当前第 ' + (index + 1) +
            ' 项是 #' + image.id);
        }
        if (!image.image || !existsSync(join(root, image.image))) {
          issues.push(project.id + ' / #' + image.id + '：图片文件不存在');
        }
        if (!Array.isArray(image.points) || !image.points.length) {
          issues.push(project.id + ' / #' + image.id + '：缺少梗点');
        }
      });

      const models = Array.isArray(project.models) ? project.models : [];
      const modelIds = new Set();
      models.forEach((model) => {
        const id = String(model.id || '').trim();
        const name = String(model.name || '').trim();
        const harness = String(model.harness || '').trim();
        if (!id || !name || !harness) {
          issues.push(project.id + '：模型必须包含 id / name / harness');
        }
        if (id && modelIds.has(id)) issues.push(project.id + '：模型 id 重复：' + id);
        if (id) modelIds.add(id);
      });

      const scores = project.scores && typeof project.scores === 'object' ? project.scores : {};
      const rawByModel = new Map();
      Object.keys(scores).forEach((questionId) => {
        const number = Number(questionId);
        if (!Number.isInteger(number) || number < 1 || number > images.length) {
          issues.push(project.id + '：评分题号越界：' + questionId);
          return;
        }
        Object.keys(scores[questionId] || {}).forEach((modelId) => {
          const value = scores[questionId][modelId];
          if (!modelIds.has(modelId)) {
            issues.push(project.id + ' / #' + questionId + '：评分引用了未登记模型 ' + modelId);
          }
          if (!Number.isInteger(value) || value < 0 || value > 3) {
            issues.push(project.id + ' / #' + questionId + ' / ' + modelId +
              '：分数必须是 0、1、2 或 3');
          } else {
            rawByModel.set(modelId, (rawByModel.get(modelId) || 0) + value);
          }
        });
      });

      const attempts = project.attempts && typeof project.attempts === 'object'
        ? project.attempts
        : {};
      models.forEach((model) => {
        const attempt = attempts[model.id];
        if (!attempt) {
          issues.push(project.id + ' / ' + model.id + '：缺少 attempts 用时记录');
          return;
        }
        const minutes = Number(attempt.minutes);
        if (!Number.isFinite(minutes) || minutes < 0) {
          issues.push(project.id + ' / ' + model.id + '：完成用时必须是不小于 0 的分钟数');
        }
        if (attempt.rawScore !== null && attempt.rawScore !== undefined) {
          const expectedRaw = rawByModel.get(model.id) || 0;
          if (Number(attempt.rawScore) !== expectedRaw) {
            issues.push(project.id + ' / ' + model.id + '：原始分与逐题分合计不一致');
          }
        }
        const maxScore = images.length * 3;
        const expectedFinal = minutes > 60
          ? 0
          : (minutes > 40 ? (rawByModel.get(model.id) || 0) * 0.5 : (rawByModel.get(model.id) || 0));
        if (Math.abs(Number(attempt.finalScore) - expectedFinal) > 0.001) {
          issues.push(project.id + ' / ' + model.id + '：最终分与用时折算规则不一致');
        }
        if (Number(attempt.finalMax) !== maxScore) {
          issues.push(project.id + ' / ' + model.id + '：finalMax 应为 ' + maxScore);
        }
      });
      return;
    }

    if (project.type === 'text') {
      if (!String(project.prompt || '').trim()) issues.push(project.id + '：缺少 prompt');
      if (!Array.isArray(project.questions) || !project.questions.length) {
        issues.push(project.id + '：questions.txt 不能为空');
      }

      const models = Array.isArray(project.models) ? project.models : [];
      if (!models.length) issues.push(project.id + '：没有有效参赛模型');

      const modelIds = new Set();
      const modelNames = new Set();
      models.forEach((model) => {
        const id = String(model.id || '').trim();
        const name = String(model.name || '').trim();
        const harness = String(model.harness || '').trim();
        if (!id) issues.push(project.id + '：存在空的模型 id');
        if (!name) issues.push(project.id + '：模型 ' + (id || '(空 id)') + ' 缺少网页显示名');
        if (!harness) issues.push(project.id + ' / ' + (id || '(空 id)') + '：缺少 Harness');
        if (id && modelIds.has(id)) issues.push(project.id + '：模型 id 重复：' + id);
        if (name && modelNames.has(name.toLowerCase())) {
          issues.push(project.id + '：网页显示名重复：' + name);
        }
        if (id) modelIds.add(id);
        if (name) modelNames.add(name.toLowerCase());
      });

      const scores = project.scores && typeof project.scores === 'object' ? project.scores : {};
      const scoredIds = new Set();
      Object.keys(scores).forEach((questionId) => {
        const number = Number(questionId);
        if (!Number.isInteger(number) || number < 1 || number > project.questions.length) {
          issues.push(project.id + '：评分题号越界：' + questionId);
          return;
        }
        const row = scores[questionId];
        if (!row || typeof row !== 'object' || Array.isArray(row)) {
          issues.push(project.id + ' / 第 ' + questionId + ' 题：评分行必须是对象');
          return;
        }
        Object.keys(row).forEach((modelId) => {
          const value = row[modelId];
          if (!modelIds.has(modelId)) {
            issues.push(project.id + ' / 第 ' + questionId + ' 题：评分引用了未登记模型 ' + modelId);
          }
          if (value === 0 || value === 1 || value === 2) scoredIds.add(modelId);
          else if (value !== null && value !== undefined) {
            issues.push(project.id + ' / 第 ' + questionId + ' 题 / ' + modelId +
              '：分数必须是 0、1 或 2，当前为 ' + value);
          }
        });
      });

      models.forEach((model) => {
        if (model.id && !scoredIds.has(model.id)) {
          issues.push(project.id + ' / ' + model.id + '：已登记但没有任何有效评分');
        }
      });

      const resultsFile = findResults(projectDir, project.id);
      if (!resultsFile) {
        issues.push(project.id + '：缺少 results.json');
      } else {
        const raw = readJson(resultsFile, 'results');
        const rawModels = Array.isArray(raw.models) ? raw.models : [];
        rawModels.forEach((model) => {
          if (model.id && !scoredIds.has(model.id)) {
            issues.push(project.id + ' / ' + model.id +
              '：results.models 中存在空站位，但没有有效评分');
          }
        });
      }
      return;
    }

    const metaFile = findMeta(projectDir, project.id);
    const meta = metaFile ? readJson(metaFile, 'meta') : {};
    const preview = String(project.preview || '').trim().toLowerCase();
    const tier = String(project.tier || '').trim().toLowerCase();
    const chances = Number(project.chances) || 0;

    if (!metaFile) issues.push(project.id + '：运行型项目缺少 meta.json');
    if (!VALID_PREVIEW_TYPES.has(preview)) {
      issues.push(project.id + '：meta.preview 必须是 live 或 screenshot');
    }
    if (!VALID_TIERS.has(tier)) {
      issues.push(project.id + '：meta.tier 必须是 bronze、silver 或 gold');
    }
    if (!Number.isInteger(chances) || chances < 1) {
      issues.push(project.id + '：meta.chances 必须是大于 0 的整数');
    }
    if (!findPrompt(projectDir, project.id)) issues.push(project.id + '：缺少 prompt.txt');

    const runIds = new Set();
    const entryKeys = new Set();
    let runDirCount = 0;

    listDirs(projectDir).forEach((dirName) => {
      const parsed = parseRunDir(project.id, dirName);
      if (!parsed) {
        issues.push(project.id + '：存在无法解析的实测目录 ' + dirName);
        return;
      }
      runDirCount += 1;
      if (Number.isInteger(chances) && parsed.attempt > chances) {
        issues.push(project.id + ' / ' + dirName + '：轮次超过 meta.chances=' + chances);
      }

      const runDir = join(projectDir, dirName);
      const files = readdirSync(runDir, { withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => entry.name);
      const htmlFiles = files.filter((name) => /\.html$/i.test(name));
      const dumpFiles = files.filter((name) => /\.dump\.txt$/i.test(name));
      const shotFiles = files.filter((name) => /\.(png|jpe?g|webp)$/i.test(name));

      if (htmlFiles.length > 1) {
        issues.push(project.id + ' / ' + dirName + '：最多只能有一个 HTML');
      } else if (htmlFiles.length === 1 && htmlFiles[0] !== dirName + '.html') {
        issues.push(project.id + ' / ' + dirName + '：HTML 必须命名为 ' + dirName + '.html');
      } else if (htmlFiles.length === 1 &&
          !readFileSync(join(runDir, htmlFiles[0]), 'utf8').trim()) {
        issues.push(project.id + ' / ' + dirName + '：HTML 不能为空');
      }
      if (dumpFiles.length > 1) {
        issues.push(project.id + ' / ' + dirName + '：最多只能有一个 dump.txt');
      } else if (dumpFiles.length === 1 && dumpFiles[0] !== dirName + '.dump.txt') {
        issues.push(project.id + ' / ' + dirName + '：异常文本必须命名为 ' + dirName + '.dump.txt');
      }
      if (htmlFiles.length && dumpFiles.length) {
        issues.push(project.id + ' / ' + dirName + '：HTML 与 dump.txt 不能同时存在');
      }
      if (!htmlFiles.length && !dumpFiles.length) {
        issues.push(project.id + ' / ' + dirName + '：缺少 HTML 或 dump.txt');
      }

      if (shotFiles.length > 1) {
        issues.push(project.id + ' / ' + dirName + '：最多只能有一张截图');
      }
      shotFiles.forEach((name) => {
        if (!name.toLowerCase().startsWith(dirName.toLowerCase() + '.')) {
          issues.push(project.id + ' / ' + dirName + '：截图必须与实测目录同名：' + name);
        }
      });

      if (preview === 'screenshot' && htmlFiles.length && shotFiles.length === 0) {
        issues.push(project.id + ' / ' + dirName + '：截图型项目缺少同名 png/jpg/webp 截图');
      }
      if (preview === 'live' && shotFiles.length) {
        issues.push(project.id + ' / ' + dirName +
          '：live 项目不应有截图；如需截图卡片请把 meta.preview 改为 screenshot');
      }
      if (preview === 'screenshot' && !htmlFiles.length && shotFiles.length) {
        issues.push(project.id + ' / ' + dirName + '：异常轮次不应放截图');
      }

      shotFiles.forEach((name) => {
        const shotFile = join(runDir, name);
        if (!imageKind(shotFile)) {
          issues.push(project.id + ' / ' + dirName + '：截图文件格式损坏或不受支持：' + name);
        }
      });

      const dumpFile = dumpFiles.length === 1 ? join(runDir, dumpFiles[0]) : null;
      if (dumpFile && !readFileSync(dumpFile, 'utf8').trim()) {
        issues.push(project.id + ' / ' + dirName + '：dump.txt 不能为空');
      }

      const runId = parsed.model + '.' + parsed.harness + '.' + parsed.attempt;
      runIds.add(runId);
      entryKeys.add(parsed.model + '.' + parsed.harness);
    });

    if (!runDirCount) issues.push(project.id + '：没有任何实测目录');

    const lightTargetIds = new Set(runIds);
    (project.runs || []).forEach((run) => {
      if (run.id) lightTargetIds.add(run.id);
    });
    const lights = meta.lights && typeof meta.lights === 'object' ? meta.lights : {};
    Object.keys(lights).forEach((key) => {
      const normalized = key.startsWith(project.id + '.') ? key.slice(project.id.length + 1) : key;
      if (!lightTargetIds.has(normalized)) {
        issues.push(project.id + '：meta.lights 引用了不存在的实测 ' + key);
      }
    });

    (project.runs || []).forEach((run) => {
      if (!run.forfeit && !normalizeTone(run.tone)) {
        issues.push(project.id + ' / ' + run.id + '：缺少有效指示灯颜色');
      }
    });

    const reviews = project.reviews && typeof project.reviews === 'object' ? project.reviews : {};
    entryKeys.forEach((key) => {
      if (!String(reviews[key] || '').trim()) {
        issues.push(project.id + ' / ' + key + '：缺少短评');
      }
    });
    Object.keys(reviews).forEach((key) => {
      if (key.charAt(0) !== '_' && !entryKeys.has(key)) {
        issues.push(project.id + '：reviews.json 含有找不到对应实测的条目 ' + key);
      }
    });

    const entryOrder = Array.isArray(project.entryOrder) ? project.entryOrder : [];
    entryOrder.forEach((key) => {
      if (!entryKeys.has(key)) {
        issues.push(project.id + '：entryOrder 引用了不存在的条目 ' + key);
      }
    });
  });

  return issues;
}

/* 计算某个条目在某个赛题里的得分（与前端规则一致：第 N 轮才做对得 剩余机会+1 分，绿/黄都算对） */
function entryScore(runs, chances) {
  const byAttempt = {};
  runs.forEach((run) => { byAttempt[run.attempt] = run; });
  const correct = (run) => !!run && (run.tone === 'green' || run.tone === 'yellow');

  for (let attempt = 1; attempt <= chances; attempt += 1) {
    if (correct(byAttempt[attempt])) return chances - attempt + 1;
  }
  return 0;
}

/* 黄金题准入：该「模型 × Harness」必须在青铜、白银都拿满分（青铜 1/1，白银 2/2） */
function validateGoldEligibility(data) {
  const issues = [];
  const byTier = {};

  data.projects.forEach((project) => {
    const tier = String(project.tier || '').toLowerCase();
    if (tier && !byTier[tier]) byTier[tier] = project;
  });

  data.projects
    .filter((project) => String(project.tier || '').toLowerCase() === 'gold')
    .forEach((gold) => {
      const keys = new Set(gold.runs.map((run) => run.model + '.' + run.harness));

      keys.forEach((key) => {
        ['bronze', 'silver'].forEach((tierName) => {
          const tierProject = byTier[tierName];
          if (!tierProject) {
            issues.push(gold.id + ' / ' + key + '：缺少 ' + tierName + ' 赛题，无法验证黄金题资格');
            return;
          }

          const entryRuns = tierProject.runs.filter((run) => run.model + '.' + run.harness === key);
          if (!entryRuns.length) {
            issues.push(gold.id + ' / ' + key + '：未参加 ' + tierProject.id +
              '（' + tierName + '），不具备黄金题资格');
            return;
          }

          const chances = Number(tierProject.chances) || 0;
          const score = entryScore(entryRuns, chances);
          if (score < chances) {
            issues.push(gold.id + ' / ' + key + '：' + tierProject.id + '（' + tierName +
              '）仅得 ' + score + '/' + chances + ' 分，未满分，不具备黄金题资格');
          }
        });
      });
    });

  return issues;
}

function main() {
  if (!existsSync(root)) {
    console.error('找不到仓库目录：' + root);
    process.exit(1);
  }

  const data = scan();

  const checks = [
    { name: '项目结构与资源', issues: validateData(data) },
    { name: '灯色约束', issues: validateLights(data) },
    { name: '黄金题资格', issues: validateGoldEligibility(data) }
  ];
  const failedChecks = checks.filter((check) => check.issues.length);

  if (failedChecks.length) {
    console.error('构建自检失败，未写入任何文件：');
    failedChecks.forEach((check) => {
      console.error('\n[' + check.name + ']');
      check.issues.forEach((message) => console.error('  ! ' + message));
    });
    process.exit(1);
  }

  const dataDir = dirname(outFile);
  if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true });

  const body =
    '/* 由 tools/build-index.mjs 自动生成。\n' +
    ' * prompt / comment 取自各项目下的同名 txt 文件；\n' +
    ' * 重新生成时会保留：site、labels、各项目的 title / summary、runs[].note。\n' +
    ' * 新增实测后执行：node tools/build-index.mjs\n' +
    ' */\n' +
    'window.HOTBENCH_DATA = ' + JSON.stringify(data, null, 2) + ';\n';

  if (existsSync(outFile)) copyFileSync(outFile, outFile + '.bak');
  writeFileSync(outFile, body, 'utf8');

  /* 为每个项目生成 /<项目>/index.html 详情页 */
  const templateFile = join(root, 'tools', 'project-template.html');
  if (existsSync(templateFile)) {
    const template = readFileSync(templateFile, 'utf8');
    const pages = [];
    data.projects.forEach((project) => {
      const projectDir = join(root, project.id);
      if (!existsSync(projectDir)) return;
      const html = template
        .replace(/\{\{PROJECT_ID\}\}/g, project.id)
        .replace(/\{\{PROJECT_TITLE\}\}/g, project.title || project.id);
      writeFileSync(join(projectDir, 'index.html'), html, 'utf8');
      pages.push(project.id + '/');
    });
    console.log('已生成详情页：' + pages.join('、'));
  }

  const totalRuns = data.projects.reduce((sum, project) => sum + (project.runs || []).length, 0);
  console.log('已写入 ' + outFile);
  console.log('项目 ' + data.projects.length + ' 个 / 实测 ' + totalRuns + ' 次');
  data.projects.forEach((project) => {
    if (project.type === 'text') {
      console.log('  - ' + project.id + '：文字题 ' + project.questions.length + ' 道');
    } else {
      console.log('  - ' + project.id + '：' + (project.runs || []).length + ' 次');
    }
  });
}

main();
