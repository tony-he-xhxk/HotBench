# HotBench

> HotBench · 有趣的 benchmark 实测
> 线上地址：https://hotbench.xingheling.cn/

把同一个 prompt 交给不同的 AI 模型与 Harness，把它们的产出原样挂在网页上实时运行，用来做横向对比。

## 架构

纯静态站点：没有构建步骤、没有依赖、没有框架，GitHub Pages 直接把仓库根目录发出去。
页面只做一件事 —— 把仓库里的实测 HTML 原样跑起来给人看。

```
<benchmark>/
├── index.html                         详情页（脚本生成，访问 /<benchmark>/）
├── <benchmark>.prompt.txt             原始 prompt
├── <benchmark>.meta.json              段位、机会次数、指示灯颜色（可选）
├── <benchmark>.reviews.json           每个 Model × Harness 的短评（可选）
└── <benchmark>.<model>.<harness>.<n>/ 一次实测
    ├── <benchmark>.<model>.<harness>.<n>.html
    ├── <benchmark>.<model>.<harness>.<n>.png/.webp   初始界面截图（可选）
    └── <benchmark>.<model>.<harness>.<n>.dump.txt    异常轮次的原因（没有 html 时）

        │  tools/build-index.mjs   扫描目录、解析文件夹名、读配置和文本文件
        ▼
   data/projects.js   { site, labels, projects[].runs[] }
        │  assets/js/main.js       按 Model × Harness 聚合、懒加载、放大
        ▼
   首页 index.html        每个赛题 2 个条目 +「查看更多 →」
   <benchmark>/index.html 该赛题全部条目 + 规则 + 得分汇总 + 条目搜索
```

各文件分工：

| 文件 | 职责 |
| --- | --- |
| `index.html` | 页面骨架：导航、标题区、页脚、放大弹层 |
| `assets/css/style.css` | 全部样式，配色沿用 xingheling.cn |
| `assets/js/main.js` | 读数据、按 Model × Harness 聚合、懒加载预览、放大查看 |
| `data/projects.js` | 数据文件，由脚本生成（可手工微调） |
| `tools/build-index.mjs` | 扫描目录生成数据文件 |
| `tools/snapshot.mjs` | 给实测 HTML 拍初始界面截图，供截图型卡片使用 |
| `tools/project-template.html` | 详情页模板，生成 `<项目>/index.html` |
| `CNAME` | GitHub Pages 自定义域名 |

几处实现细节：

- **预览是实时运行的**：每张预览是一个 `iframe`，先在 1280 宽、1000 高的视口里渲染，再等比缩放到卡片大小，
  看到的是真正的动态效果而不是截图；卡片底色取该页面 body 的背景色。
- **内容没居中时自动补正**：加载后会量一次页面「常规流」内容的高度（排除 `position: absolute/fixed` 的装饰层，
  它们会跟着视口一起长高），只有当页面自己没把内容垂直居中时，才把视口裁到内容高度并居中；
  本来就居中的页面保持整屏不动。这样「忘了写 `justify-content: center`」的页面不会在下面留一大片空白，
  也不会切掉本来有意留白的页面。`file://` 下 iframe 不同源、量不到高度时会退回固定视口。
- **懒加载**：`IntersectionObserver` 让预览滚到附近才真正加载，避免一屏之外的动画空转。
- **数据文件也会复核一次**：`data/projects.js` 是 `<script>` 引入的，会被浏览器 / CDN 缓存 10 分钟
  （`max-age=600`），所以页面加载后还会用 `fetch` + `no-cache` 再校验一次，内容确实变了就整页重渲染。
  刚推上去的新实测因此不用等缓存过期，刷新即可看到。
- **放大**：点预览弹出大图（同一份 HTML 再开一个 iframe 实时运行），带「在新标签页打开」，Esc 或点背景关闭。
- **截图型实测**：`meta.json` 写 `"preview": "screenshot"` 后，每个正常实测都必须有同名 png/jpg/webp；
  卡片显示截图，点击直接在新标签页打开 HTML（不跑 iframe、没有放大）。
  适合「打开就能玩」的小游戏这类不适合内嵌的页面，用 `node tools/snapshot.mjs <html> --webp` 生成截图。
  WebP q85 的体积通常只有 PNG 的 10% 左右，肉眼几乎无差别，能明显加快图片加载。
  如果页面有淡入动画，截图会截到半透明首帧；生成时加 `--reduce-motion`，让页面自身的 reduced-motion 规则关闭动画。
- **条目 = Model × Harness**：每个组合一个条目，标题形如 `DeepSeek-V4.1-Flash × WorkBuddy`；
  条目里并排放该组合的前 1~2 次效果（宽度够时一行显示），下方是这个组合的一句短评。
- **首页与详情页**：首页每个赛题只展示 2 个条目，点「查看更多 →」进入 `/<项目英文名>/`；
  详情页展示全部条目，并带该赛题的规则、得分汇总和「模型 / Harness」模糊搜索。
- **段位**：`<项目名>.meta.json` 的 `tier` / `chances` 决定项目卡上的段位徽章（青铜 / 白银 / 金牌）
  和「只有 N 次机会」；超出 `chances` 的实测会直接导致构建失败。
- **指示灯**：每个效果只显示一颗彩色圆点，颜色来自 `meta.json` 的 `lights`；缺失或非法颜色会直接导致构建失败。
- **异常轮次**：实测文件夹里没有 html、只有同名 `.dump.txt` 时，卡片显示淡红底、深红字的异常原因（前两句），
  点击放大看全文，不提供「在新标签页打开」；同一组合连续两轮异常时，第三轮自动显示「视为放弃参赛」。
- **黄金题**：`tier: "gold"` + `chances: 3`，按第 1 / 2 / 3 轮做对分别计 3 / 2 / 1 分；
  只有在前两题（青铜、白银）都一轮通过的选手才能进入。
- **筛选与搜索**：顶部工具栏可以按段位筛选，也可以对赛题的中英文名做模糊搜索
  （匹配时会忽略空格、连字符、下划线和点，所以「鹈鹕」「pelican bicycle」「pelican-bicycle」都能命中）。
- **总得分率**：白银每个条目满分 2 分（第 1 轮做对得 2 分、第 2 轮才做对得 1 分、两轮没做对得 0 分）；
  青铜每个条目满分 1 分（一轮做对得 1 分，绿灯或黄灯都算对）。页面顶部也写明了这套规则。

## 命名约定

实测目录按 `母文件夹名.model名称.harness名称.第几次` 命名，点号分隔：

```
pelican-bicycle.deepseek-v41-flash.workbuddy.2
│                │                  │         └── 第 2 次尝试
│                │                  └── Harness：workbuddy
│                └── 模型：deepseek-v41-flash
└── 所属 benchmark：pelican-bicycle
```

模型名里带点号也没关系（例如 `gpt-5.6-luna`）：解析时从右往左取，
最后一段是第几次、倒数第二段是 harness，剩下的都算模型名。

## 文本文件约定

每个 benchmark 文件夹下可以放几个与文件夹同名的配置/文本文件。**页面是运行时读取它们的**：
`build-index.mjs` 会把内容和文件路径一起写进 `data/projects.js` 当兜底，前端加载后再按路径拉一次，
所以只改内容的话直接 push 就生效，连生成脚本都不用跑；只有增删实测目录、增删这类文件或改文件夹名时，
才需要执行 `node tools/build-index.mjs` 重新生成数据文件。

| 文件 | 是否必需 | 显示位置 |
| --- | --- | --- |
| `<项目名>.prompt.txt` | 必需 | 项目卡片里的「查看原始 prompt」折叠区 |
| `<项目名>.meta.json` | 运行型项目必需 | 段位、机会次数、预览类型，以及每个效果的指示灯颜色 |
| `<项目名>.reviews.json` | 运行型项目必需 | 每个「Model × Harness」条目下方的短评 |

写法：

- `prompt.txt` 是纯文本，UTF-8 编码；
- `meta.json` 包含段位、机会次数和每个效果的指示灯颜色：

  ```json
  {
    "tier": "silver",
    "chances": 2,
    "preview": "live",
    "order": 2,
    "entryOrder": ["deepseek-v41-flash.codex", "deepseek-v41-flash.workbuddy"],
    "lights": {
      "deepseek-v41-flash.codex.1": "red",
      "deepseek-v41-flash.codex.2": "green"
    }
  }
  ```

  - `tier` 可选 `bronze` / `silver` / `gold`（显示为青铜 / 白银 / 金牌）；
  - `chances` 是这条赛题允许的机会次数，超出会直接导致构建失败；
  - `preview` 必须是 `live`（实时 iframe）或 `screenshot`（截图卡片）；
    `screenshot` 项目中的每个正常实测都必须有同名截图；
  - `order` 决定赛题在页面上的先后（小的在前，不写就按文件夹名排）；
  - `entryOrder` 决定项目内「Model × Harness」条目的顺序，列出键即可，没列出的按名称排在后面；
  - `lights` 的键是「模型.harness.第几次」（也可以写完整文件夹名），值是 `green` / `red` / `yellow`；
    每个真实实测都必须有有效颜色。

- `reviews.json` 是「每个 Model × Harness 的短评」，键是 `模型.harness`：

  ```json
  {
    "deepseek-v41-flash.codex": "第 1 轮多了个水壶，第 2 轮修好，两轮内过关。"
  }
  ```

- 用 `file://` 直接打开页面时浏览器不允许 `fetch`，会退回数据文件里的内容（和预览的限制一样）；
- 页面上只展示文本内容，不显示文件路径。

## 构建自检

`node tools/build-index.mjs` 会在写入任何文件前统一检查；只要有一项失败，就以非零状态退出，
不会生成 `data/projects.js` 或详情页：

- 运行型项目：`preview` / `tier` / `chances`、prompt、meta、短评、指示灯、轮次上限；
- 实测目录：命名、HTML / dump 二选一、文件名与目录同名；
- 截图型项目：每个正常实测必须有同名且格式有效的 png/jpg/webp；
- live 项目：不应出现截图文件；
- 文字题：题目、模型 ID / 显示名、Harness、评分题号和 0/1/2 分数，以及空站位模型。

## 文字题（成绩单型）

不跑 HTML 的题目（例如 `feihua-wenxue` 的谐音梗理解）用「题目 + 评分表」的形式接入：

```
feihua-wenxue/
├── feihua-wenxue.prompt.txt       发给模型的提示词（说明怎么解释、怎么输出）
├── feihua-wenxue.questions.txt    每行一道题
├── feihua-wenxue.results.json     模型列表 + 逐题评分
└── feihua-wenxue.meta.json        只用来排顺序（order）
```

`results.json` 的结构：

```json
{
  "models": [
    { "id": "deepseek-v41-flash", "name": "DeepSeek-V4.1-Flash", "harness": "workbuddy" }
  ],
  "scores": {
    "1": { "deepseek-v41-flash": 2 },
    "2": { "deepseek-v41-flash": 1 }
  }
}
```

- `scores` 的键是题号（从 1 开始，对应 questions 文件的行序），值是 `{ 模型 id: 0 | 1 | 2 }`；
- 只有至少有一道有效评分的模型才会计入参赛模型数；完全没有评分的候选模型不会显示在页面上；
- 完整解释到位 = 2 分，仅解释部分 = 1 分，跑偏 = 0 分；没评的题/模型可以留空；
- 每个模型的总得分率 = 实得分 ÷（2 × 题数）× 100%；
- 页面会展示模型总得分率、原题，以及逐题的「2 分 / 1 分 / 0 分」模型分组，不展示模型的长回答；
- 「完整 prompt」会把说明与全部题目合并，在页面弹窗内用纵向滚动条查看。

运行模型时，把 `prompt.txt` 的说明与 `questions.txt` 的题目按顺序拼接后发送即可。

评分可以直接用脚本批量录入：

```bash
node tools/add-text-score.mjs
```

- 脚本会列出现有模型，输入编号即可选择；输入 `0` 进入新增模型流程，输入 `q` 退出；
- 模型的两个名字用途不同：
  - **网页显示名（`name`）**：原样显示在网站上，可包含大小写、空格和短横线，例如 `Hy4-Flash`；
  - **本地模型 ID（`id`）**：小写字母、数字、短横线、点号，用于 JSON 评分键和本地实测文件夹命名，版本号保留点号，例如 `deepseek-v4.1-flash-1214`；
  - 新增模型时，脚本会根据网页显示名自动建议本地 ID，并校验格式及重复项；
  - 如果运行型实测的模型标签仍是自动生成的本地 ID，构建时会复用文字题中登记的网页显示名；
- 选择模型 → 输入「0 分（跑偏）」题号 → 输入「1 分（部分解释）」题号（可留空）；
- 其余题目默认记 2 分（完整解释）；
- 如果本次写入与 JSON 里已有的「模型 + Harness + 题号 + 分数」完全重复，会让你选择：
  `1` 忽略重复（只写不重复的）或 `2` 放弃本批次。
- 同一题如果已有不同分数，会提示冲突并让你选择：`1` 覆盖（用新分数）或 `2` 忽略（保持旧分数）。
- `feihua-wenxue` 与 `meme-bench` 共用 `data/text-bench-models.json` 模型目录；
  两个评分脚本每次启动都会自动合并名单，在任一脚本中新增模型后，另一个脚本可直接选择；
  各 benchmark 自己的评分文件只保存实际有分数的模型，避免产生空站位。

## 梗图理解题

`meme-bench` 使用编号图片作为题目，评分与网页接入分开推进：

```
meme-bench/
├── meme-bench.prompt.txt          发给模型的提示词
├── meme-bench.scores.json          模型 + 逐题评分 + 用时/最终分
├── meme-bench.points.json          30 道题的梗点胶囊与小红书来源说明
├── meme-bench.meta.json           控制项目排序
└── meme/
    ├── 1.jpg ... 30.jpg           原始图片
    └── 1.webp ... 30.webp         等尺寸、等比例的网页版
```

评分标准：

- 0 分：图片里的信息识别错误或没识别出来；
- 1 分：图片信息识别正确，但没抓到梗点；
- 2 分：抓住部分梗点（只适用于多梗点题）；
- 3 分：抓住全部梗点。

录入命令：

```bash
node tools/add-meme-score.mjs
```

脚本会先询问完成用时，再录入 0 / 1 / 2 分题号，其余默认 3 分。单次原始满分 `30 × 3 = 90`。
题号直接对应 `meme/<题号>.webp`，脚本会扫描目录并校验编号从 1 开始连续。

用时折算：

- 0–40 分钟：最终分 = 原始分；
- 超过 40 分钟且不超过 60 分钟：最终分 = 原始分 × 50%；
- 超过 60 分钟：最终分直接记 0，并跳过逐题输入。

原始逐题分仍保存在 `scores`；用时、原始分、系数、最终分和状态保存在 `attempts[模型id]`。

详情页布局：

- 模型排行榜在上，30 张梗图逐题卡片在下；
- 得分率 `≥75%` 深绿、`60–75%` 浅绿、`<60%` 红色；
- 超时扣分区间用红色虚线框标出：40–60 分钟显示「回答超过40min扣除50%」，
  超过 60 分钟显示「回答超过60min扣除100%」；
- 图片使用统一列宽和固定高度窗口，`object-fit: contain`，允许上下留白但不拉伸；
- 宽屏 5 列，窄屏 1 列；点击图片可放大查看。

首页缩略卡提供三个预览方案，可通过查询参数查看：

- `/?memeHome=mosaic`：6 图拼贴 + 数据摘要；
- `/?memeHome=editorial`：单张主图 + Top 3 + 小缩略图；
- `/?memeHome=strip`：横向梗图胶片条 + 当前第一。

默认暂时使用 `mosaic`，确定方案后可在 `assets/js/main.js` 中固定。

## 加一个新 benchmark

1. 在仓库根目录建文件夹 `新benchmark名/`；
2. 放入 `新benchmark名.prompt.txt`（页面上会折叠展示）；
3. 可选：放入 `新benchmark名.meta.json`（段位、机会次数、指示灯颜色）和 `新benchmark名.reviews.json`（条目短评）；
4. 把每次实测的 HTML 按上面的命名约定放进去；
5. 可选：想用截图卡片就在实测文件夹里放一张同名 png/webp（比例建议与卡片一致：1280×1000 或 900×703），
   直接跑 `node tools/snapshot.mjs <那个 html> --webp` 生成即可；
6. 生成数据文件：

   ```bash
   node tools/build-index.mjs
   ```

7. 想改显示名（例如把 `deepseek-v41-flash` 显示成 `DeepSeek-V4.1-Flash`），
  直接改 `data/projects.js` 里的 `labels`，之后重新生成不会被覆盖。

## 本地预览

直接双击 `index.html` 即可（数据文件是普通 JS，不受 `file://` 限制）；
也可以在仓库根目录起一个静态服务：

```bash
python -m http.server 8080
# 然后打开 http://localhost:8080/
```

## LICENSE

本项目采用 [MITNC-1.0](LICENSE)（MIT + NO CLAUDE License）许可。

对除Anthropic外的所有人，本项目沿用MIT式宽松授权：可自由使用、修改、分发和商用，只需保留版权与许可声明。Anthropic PBC及其关联方、代其行事的人员，以及Claude、Claude Code、ClaudeBot爬虫、训练与评测管线、内部研究模型被明确排除在授权之外，不得使用本项目的代码、文档与数据做训练、微调、蒸馏或评估。

因含针对特定主体的排除条款，本项目属于源码可用（source-available）许可，不符合OSI开源定义。完整条款见 [LICENSE](LICENSE)。
