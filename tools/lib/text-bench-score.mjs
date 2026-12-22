import { copyFileSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const REGISTRY_FILE = 'text-bench-models.json';
const SKIP_DIRS = new Set(['.git', '.github', '.vscode', '.idea', 'assets', 'data', 'tools', 'node_modules', 'work', 'tmp']);

function readJson(file, fallback) {
  if (!existsSync(file)) return fallback;
  return JSON.parse(readFileSync(file, 'utf8'));
}

function writeJson(file, value) {
  if (existsSync(file)) copyFileSync(file, file + '.bak');
  writeFileSync(file, JSON.stringify(value, null, 2) + '\n', 'utf8');
}

function slugifyModelId(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9.-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[.-]+|[.-]+$/g, '');
}

function validModelId(value) {
  const text = String(value || '');
  return /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/.test(text) && !/[.-]{2}/.test(text);
}

function resultFiles(root) {
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.') && !SKIP_DIRS.has(entry.name))
    .flatMap((entry) => readdirSync(join(root, entry.name), { withFileTypes: true })
      .filter((file) => file.isFile() && /\.(?:results|scores)\.json$/i.test(file.name))
      .map((file) => join(root, entry.name, file.name)));
}

function addModel(target, model, source) {
  const id = String(model && model.id || '').trim();
  const name = String(model && model.name || '').trim();
  const harness = String(model && model.harness || '').trim();
  if (!id || !name || !harness) {
    throw new Error(source + ' 中存在缺少 id / name / harness 的模型');
  }

  const existing = target.get(id);
  if (existing) {
    if (existing.name !== name || existing.harness !== harness) {
      throw new Error('模型 id "' + id + '" 的显示名或 Harness 不一致：' +
        existing.name + ' / ' + existing.harness + ' ↔ ' + name + ' / ' + harness);
    }
    return;
  }
  target.set(id, { id: id, name: name, harness: harness });
}

function syncModelRegistry(root) {
  const file = join(root, 'data', REGISTRY_FILE);
  const existing = readJson(file, { models: [] });
  const catalog = new Map();

  (Array.isArray(existing.models) ? existing.models : [])
    .forEach((model) => addModel(catalog, model, file));

  const files = resultFiles(root);
  files.forEach((resultFile) => {
    const data = readJson(resultFile, {});
    (Array.isArray(data.models) ? data.models : [])
      .forEach((model) => addModel(catalog, model, resultFile));
  });

  writeJson(file, {
    _说明: '文字理解与梗图理解 benchmark 共用的模型目录。id 是稳定本地键；name 是网页显示名；scores 文件只保存该题实际参赛的模型。',
    models: [...catalog.values()]
  });
  return { file: file, models: [...catalog.values()] };
}

function parseQuestionNumbers(text, questionCount) {
  const values = String(text || '')
    .split(/[,，、\s]+/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map(Number);

  if (values.some((value) => !Number.isInteger(value) || value < 1 || value > questionCount)) {
    return null;
  }
  return [...new Set(values)].sort((a, b) => a - b);
}

function questionIdsOf(results, modelId, questionCount, scoreMax) {
  let total = 0;
  let filled = 0;
  for (let question = 1; question <= questionCount; question += 1) {
    const value = (results.scores[String(question)] || {})[modelId];
    if (Number.isInteger(value) && value >= 0 && value <= scoreMax) {
      total += value;
      filled += 1;
    }
  }
  return {
    total: total,
    filled: filled,
    max: questionCount * scoreMax,
    rate: questionCount ? (total / (questionCount * scoreMax)) * 100 : 0
  };
}

function createTerminal() {
  const rl = createInterface({ input: stdin, output: stdout });
  const lineQueue = [];
  const lineWaiters = [];

  rl.on('line', (line) => {
    if (lineWaiters.length) lineWaiters.shift()(line);
    else lineQueue.push(line);
  });
  rl.on('close', () => {
    while (lineWaiters.length) lineWaiters.shift()('');
  });

  return {
    ask(prompt) {
      stdout.write(prompt);
      if (lineQueue.length) return Promise.resolve(lineQueue.shift());
      return new Promise((resolveLine) => lineWaiters.push(resolveLine));
    },
    close() {
      rl.close();
    }
  };
}

export async function runTextBenchScore(options) {
  const {
    root,
    resultsFile,
    questionsFile,
    questionCount: suppliedQuestionCount,
    title,
    scoreMax,
    scoreDescriptions,
    beforeModel,
    adjustAttempt
  } = options;

  if (!existsSync(resultsFile)) {
    throw new Error('找不到评分文件：' + resultsFile);
  }
  let questionCount = Number(suppliedQuestionCount) || 0;
  if (questionsFile) {
    if (!existsSync(questionsFile)) {
      throw new Error('找不到题目文件：' + questionsFile);
    }
    questionCount = readFileSync(questionsFile, 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .length;
    if (!questionCount) throw new Error('题目文件不能为空：' + questionsFile);
  }
  if (!Number.isInteger(questionCount) || questionCount < 1) {
    throw new Error('题目数量必须是大于 0 的整数');
  }

  const results = readJson(resultsFile, {});
  results.models = Array.isArray(results.models) ? results.models : [];
  results.scores = results.scores && typeof results.scores === 'object' ? results.scores : {};

  Object.keys(results.scores).forEach((questionId) => {
    const number = Number(questionId);
    if (!Number.isInteger(number) || number < 1 || number > questionCount) {
      throw new Error(resultsFile + ' 中存在越界题号：' + questionId);
    }
    Object.keys(results.scores[questionId] || {}).forEach((modelId) => {
      const value = results.scores[questionId][modelId];
      if (value !== null && value !== undefined &&
          (!Number.isInteger(value) || value < 0 || value > scoreMax)) {
        throw new Error(resultsFile + ' 中题号 ' + questionId + ' 的分数必须是 0–' + scoreMax);
      }
    });
  });

  const registry = syncModelRegistry(root);
  const catalog = registry.models;
  const terminal = createTerminal();

  function fail(message) {
    console.error(message);
    terminal.close();
    process.exit(1);
  }

  function quit(message) {
    console.log(message);
    terminal.close();
    process.exit(0);
  }

  function findModel(input) {
    const text = String(input || '').trim();
    if (!text) return null;
    if (/^\d+$/.test(text)) return catalog[Number(text) - 1] || null;
    const lower = text.toLowerCase();
    return catalog.find((model) =>
      model.id.toLowerCase() === lower || model.name.toLowerCase() === lower
    ) || null;
  }

  function printModels() {
    console.log('\n可用模型：');
    console.log('  网页显示名只影响网站；本地 ID 用于评分 JSON 和本地文件夹。');
    console.log('  模型名单由所有文字理解 / 梗图理解题目共享。');
    catalog.forEach((model, index) => {
      const summary = questionIdsOf(results, model.id, questionCount, scoreMax);
      console.log('\n  [' + (index + 1) + '] 网页显示：' + model.name);
      console.log('      本地 ID：' + model.id + ' | Harness：' + model.harness +
        ' | 当前题目已评 ' + summary.filled + ' / ' + questionCount + ' 题');
    });
    console.log('\n  [0] 新增模型');
    console.log('  [q] 退出');
  }

  async function createModel() {
    console.log('\n新增模型：');
    console.log('  网页显示名会原样出现在网站上，例如：DeepSeek-V4.1-Flash。');
    console.log('  本地 ID 会自动转成小写，用于 JSON 评分键和本地文件夹命名。');

    let name = '';
    while (!name) {
      name = (await terminal.ask('网页显示名（网站原样显示）：')).trim();
      if (!name) console.log('  网页显示名不能为空。');
    }

    const duplicateName = catalog.find((model) => model.name.toLowerCase() === name.toLowerCase());
    if (duplicateName) {
      console.log('  该网页显示名已经存在，本地 ID 为：' + duplicateName.id);
      return duplicateName;
    }

    const suggestedId = slugifyModelId(name);
    if (suggestedId) console.log('  建议的本地 ID：' + suggestedId);

    let id = '';
    while (!id) {
      const entered = (await terminal.ask(
        '本地 ID（只允许小写字母、数字、短横线、点号，回车用建议值）：'
      )).trim();
      id = slugifyModelId(entered || suggestedId);
      if (!validModelId(id)) {
        console.log('  本地 ID 不合法：需字母或数字开头和结尾，中间可含小写字母、数字、短横线、点号。');
        id = '';
        continue;
      }
      if (id !== (entered || suggestedId)) console.log('  已规范为：' + id);
      const duplicateId = catalog.find((model) => model.id.toLowerCase() === id.toLowerCase());
      if (duplicateId) {
        console.log('  该本地 ID 已经存在，网页显示名为：' + duplicateId.name);
        id = '';
      }
    }

    const harnessInput = (await terminal.ask('Harness 本地 ID（回车 workbuddy）：')).trim();
    const model = {
      id: id,
      name: name,
      harness: slugifyModelId(harnessInput || 'workbuddy') || 'workbuddy'
    };
    catalog.push(model);

    console.log('\n新模型预览：');
    console.log('  网站会显示：' + model.name);
    console.log('  JSON / 文件夹使用：' + model.id);
    console.log('  Harness：' + model.harness);
    return model;
  }

  async function chooseModel() {
    printModels();
    while (true) {
      const input = (await terminal.ask(
        '\n输入模型编号（推荐），也可输入本地 ID / 网页显示名；0 新增，q 退出：'
      )).trim();
      if (input.toLowerCase() === 'q') quit('已退出，未写入任何数据。');
      if (!input) {
        console.log('\n没有输入选择，请重新选择。');
        continue;
      }
      if (input === '0') return createModel();
      const model = findModel(input);
      if (model) return model;
      console.log('\n没有匹配到「' + input + '」。');
      console.log('如果这是新模型，请输入 0；否则请从上面的编号重新选择，或输入 q 退出。');
    }
  }

  try {
    const measured = beforeModel ? await beforeModel({
      ask: terminal.ask,
      results: results,
      title: title,
      questionCount: questionCount,
      scoreMax: scoreMax,
      fail: fail
    }) : {};
    const model = await chooseModel();

    if (measured && measured.skipQuestions) {
      const existingModel = results.models.find((item) => item.id === model.id);
      if (!existingModel) results.models.push(model);
      results.attempts = results.attempts && typeof results.attempts === 'object'
        ? results.attempts
        : {};
      results.attempts[model.id] = Object.assign({
        rawScore: null,
        rawMax: questionCount * scoreMax,
        finalScore: 0,
        finalMax: questionCount * scoreMax,
        finalRate: 0
      }, measured.attempt || {});

      writeJson(resultsFile, results);
      syncModelRegistry(root);

      console.log('\n本次用时超过 60 分钟，最终成绩直接记为 0 分，已跳过逐题评分录入。');
      console.log('  网页显示名：' + model.name);
      console.log('  本地模型 ID：' + model.id);
      console.log('  用时：' + results.attempts[model.id].minutes + ' 分钟');
      console.log('  最终得分：0 / ' + (questionCount * scoreMax) + '（0.0%）');
      return;
    }

    const assigned = new Map();

    for (let score = 0; score < scoreMax; score += 1) {
      const text = await terminal.ask(
        '\n' + score + ' 分（' + scoreDescriptions[score] + '）的题号，逗号分隔（可留空）：'
      );
      const questionsAtScore = parseQuestionNumbers(text, questionCount);
      if (!questionsAtScore) {
        fail('题号不合法：请输入 1-' + questionCount + ' 之间的整数，用逗号分隔。');
      }
      for (const question of questionsAtScore) {
        if (assigned.has(question)) {
          fail('第 ' + question + ' 题重复出现在多个分数段。');
        }
        assigned.set(question, score);
      }
    }

    const newScores = [];
    for (let question = 1; question <= questionCount; question += 1) {
      newScores.push({ question: question, score: assigned.has(question) ? assigned.get(question) : scoreMax });
    }

    console.log('\n本次批次：');
    console.log('  题目：' + title);
    console.log('  网页显示名：' + model.name);
    console.log('  本地模型 ID：' + model.id);
    console.log('  Harness：' + model.harness);
    for (let score = 0; score < scoreMax; score += 1) {
      const list = newScores.filter((item) => item.score === score).map((item) => item.question);
      console.log('  ' + score + ' 分：' + (list.join(', ') || '（无）'));
    }
    console.log('  ' + scoreMax + ' 分：其余 ' +
      newScores.filter((item) => item.score === scoreMax).length + ' 题');

    const duplicates = [];
    const overwrites = [];
    newScores.forEach((item) => {
      const existing = (results.scores[String(item.question)] || {})[model.id];
      if (existing === item.score) duplicates.push(item.question);
      else if (Number.isInteger(existing) && existing >= 0 && existing <= scoreMax) {
        overwrites.push(item.question);
      }
    });

    let skipDuplicates = false;
    if (duplicates.length) {
      console.log('\n检测到 ' + duplicates.length + ' 处重复（模型 + Harness + 题号 + 分数完全相同）：' +
        duplicates.join(', '));
      console.log('  1) 忽略重复（只加入不重复的）');
      console.log('  2) 放弃加入本批次');
      let choice = '';
      while (choice !== '1' && choice !== '2') {
        choice = (await terminal.ask('选择 [1/2]：')).trim();
      }
      if (choice === '2') fail('已放弃，本批次未写入。');
      skipDuplicates = true;
    }

    let keepConflicts = false;
    if (overwrites.length) {
      console.log('\n检测到 ' + overwrites.length + ' 处分数冲突（同一模型 + Harness + 题号，旧分数不同）：' +
        overwrites.join(', '));
      console.log('  1) 覆盖（用新分数覆盖旧分数）');
      console.log('  2) 忽略（保持旧分数）');
      let choice = '';
      while (choice !== '1' && choice !== '2') {
        choice = (await terminal.ask('选择 [1/2]：')).trim();
      }
      if (choice === '2') keepConflicts = true;
    }

    const existingModel = results.models.find((item) => item.id === model.id);
    if (!existingModel) results.models.push(model);

    let written = 0;
    let ignoredConflicts = 0;
    newScores.forEach((item) => {
      if (skipDuplicates && duplicates.includes(item.question)) return;
      if (keepConflicts && overwrites.includes(item.question)) {
        ignoredConflicts += 1;
        return;
      }
      if (!results.scores[String(item.question)]) results.scores[String(item.question)] = {};
      results.scores[String(item.question)][model.id] = item.score;
      written += 1;
    });

    const rawSummary = questionIdsOf(results, model.id, questionCount, scoreMax);
    const adjustment = adjustAttempt ? adjustAttempt({
      rawScore: rawSummary.total,
      rawMax: rawSummary.max,
      rawRate: rawSummary.rate,
      measured: measured,
      model: model,
      results: results,
      fail: fail
    }) : null;

    if (adjustment) {
      results.attempts = results.attempts && typeof results.attempts === 'object'
        ? results.attempts
        : {};
      results.attempts[model.id] = Object.assign({
        rawScore: rawSummary.total,
        rawMax: rawSummary.max,
        finalScore: adjustment.finalScore,
        finalMax: adjustment.finalMax || rawSummary.max,
        finalRate: adjustment.finalRate
      }, adjustment.attempt || {});
    }

    writeJson(resultsFile, results);
    syncModelRegistry(root);

    const summary = questionIdsOf(results, model.id, questionCount, scoreMax);
    console.log('\n已写入 ' + resultsFile);
    console.log('  新增/更新 ' + written + ' 条' +
      (!keepConflicts && overwrites.length ? '（其中覆盖旧分数 ' + overwrites.length + ' 条）' : '') +
      (skipDuplicates ? '；跳过重复 ' + duplicates.length + ' 条' : '') +
      (ignoredConflicts ? '；保留旧分数 ' + ignoredConflicts + ' 条' : ''));
    console.log('  ' + model.name + '：' + summary.total + ' / ' + summary.max +
      ' 分（' + summary.rate.toFixed(1) + '%），已评 ' + summary.filled + ' / ' + questionCount + ' 题');
    if (adjustment) {
      console.log('  完成用时：' + results.attempts[model.id].minutes + ' 分钟');
      console.log('  最终得分：' + adjustment.finalScore + ' / ' + adjustment.finalMax +
        '（' + adjustment.finalRate.toFixed(1) + '%）');
    }
    console.log('  共享模型目录：' + registry.file);
  } finally {
    terminal.close();
  }
}
