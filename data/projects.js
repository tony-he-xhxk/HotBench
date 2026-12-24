/* 由 tools/build-index.mjs 自动生成。
 * prompt / comment 取自各项目下的同名 txt 文件；
 * 重新生成时会保留：site、labels、各项目的 title / summary、runs[].note。
 * 新增实测后执行：node tools/build-index.mjs
 */
window.HOTBENCH_DATA = {
  "site": {
    "title": "HotBench · 有趣的benchmark 实测",
    "subtitle": "同一个 prompt，交给不同的 AI 模型与 Harness，看看它们各自能做出什么。",
    "homepage": "https://xingheling.cn/",
    "repo": "https://github.com/tony-he-xhxk/HotBench"
  },
  "labels": {
    "models": {
      "deepseek-v4.1-flash": "DeepSeek-V4.1-Flash",
      "glm-5.3-flash": "GLM-5.3-Flash",
      "hy4-preview": "Hy4-Preview",
      "space-bunny": "Space-Bunny",
      "step-5-preview": "Step-5-Preview",
      "mimo-v2.6-pro": "MiMo-V2.6-Pro",
      "hy4-flash": "Hy4 flash",
      "step-5": "Step-5",
      "minimax-m4": "MiniMax-M4",
      "deepseek-v4.1-flash-1017": "DeepSeek-V4.1-Flash-1017",
      "hy4": "Hy4",
      "minimax-m3.1-flash": "MiniMax-M3.1-Flash",
      "deepseek-v4.1-flash-1214": "DeepSeek-V4.1-Flash-1214",
      "hy4.1-flash": "Hy4.1 flash",
      "kimi-k3.2-flash": "Kimi K3.2 Flash"
    },
    "harnesses": {
      "codex": "Codex",
      "workbuddy": "WorkBuddy",
      "deepseek-harness": "DeepSeek Harness",
      "trae-cn": "TRAE",
      "claude": "Claude",
      "claude-code": "Claude Code",
      "cursor": "Cursor",
      "windsurf": "Windsurf",
      "cline": "Cline",
      "aider": "Aider",
      "opencode": "OpenCode"
    }
  },
  "projects": [
    {
      "id": "snake",
      "title": "贪吃蛇",
      "summary": "",
      "prompt": "写一个贪吃蛇小游戏，单文件HTML，打开即可玩。",
      "promptUrl": "snake/snake.prompt.txt",
      "tier": "bronze",
      "chances": 1,
      "preview": "screenshot",
      "order": 1,
      "entryOrder": [
        "deepseek-v4.1-flash.codex",
        "deepseek-v4.1-flash.workbuddy",
        "glm-5.3-flash.workbuddy",
        "glm-5.3-flash.trae-cn",
        "hy4-preview.workbuddy",
        "hy4-flash.workbuddy",
        "space-bunny.workbuddy",
        "mimo-v2.6-pro.workbuddy",
        "mimo-v2.6-pro.trae-cn",
        "step-5-preview.workbuddy",
        "step-5-preview.trae-cn",
        "deepseek-v4.1-flash-1017.codex",
        "deepseek-v4.1-flash-1017.workbuddy",
        "deepseek-v4.1-flash-1017.trae-cn",
        "deepseek-v4.1-flash-1017.deepseek-harness",
        "minimax-m3.1-flash.workbuddy",
        "minimax-m3.1-flash.trae-cn",
        "hy4.workbuddy",
        "step-5.workbuddy",
        "step-5.trae-cn",
        "minimax-m4.workbuddy",
        "minimax-m4.trae-cn",
        "deepseek-v4.1-flash-1214.workbuddy",
        "deepseek-v4.1-flash-1214.deepseek-harness",
        "deepseek-v4.1-flash-1214.codex",
        "hy4.1-flash.workbuddy",
        "kimi-k3.2-flash.workbuddy",
        "kimi-k3.2-flash.trae-cn"
      ],
      "reviews": {
        "deepseek-v4.1-flash.codex": "一轮通过。蛇是一格一格跳的复古手感，但蛇身连贯、画面干净。",
        "deepseek-v4.1-flash.workbuddy": "蛇的每节之间间隙较大，实测有可感知的延迟。",
        "glm-5.3-flash.workbuddy": "逻辑基本正确，但只能用上/下键开始，左/右键无效；移动端页面还显示不全。",
        "glm-5.3-flash.trae-cn": "逻辑基本正确，但是未做移动端适配，移动端滑动无响应。",
        "hy4-preview.workbuddy": "逻辑正确，没有延迟，有一个小瑕疵：蛇的两个眼睛竟然是一前一后的。",
        "hy4.workbuddy": "一轮通过，逻辑正确，没有明显问题。",
        "hy4-flash.workbuddy": "一轮通过，逻辑正确，没有延迟",
        "space-bunny.workbuddy": "一轮通过、没有延迟，交付速度也是最快的；但蛇没有眼睛，蛇身用格子染色，UI 明显偷懒。",
        "step-5-preview.workbuddy": "逻辑正确、没有延迟，但一进页面就零帧起手、蛇直接撞墙；吃豆加速 5 次后快到无法微操，体验极差。移动端显示不全。",
        "step-5-preview.trae-cn": "逻辑正确、没有延迟，但移动端窗口无法动态适配，导致虽然滑动可以显示全，但是页面滑动与游玩时滑动逻辑冲突，并且蛇可能跑出视口。",
        "mimo-v2.6-pro.workbuddy": "逻辑正确，但蛇头没画眼睛，整体观感和 Space-Bunny 很接近。",
        "mimo-v2.6-pro.trae-cn": "一轮通过，逻辑正确，没有延迟",
        "deepseek-v4.1-flash-1017.codex": "这是我见过做的最好的贪吃蛇，没有之一！移动丝滑，还做了经典和穿墙两个模式，整体界面布局很干净。",
        "minimax-m3.1-flash.workbuddy": "一轮通过，逻辑正确，没有延迟",
        "minimax-m3.1-flash.trae-cn": "点按任何按键都无法开始游戏，它甚至不让人开始游戏（恼）",
        "deepseek-v4.1-flash-1017.workbuddy": "一轮通过，逻辑正确，没有延迟",
        "deepseek-v4.1-flash-1017.trae-cn": "一轮通过，逻辑正确，没有延迟，锦上添花的是做了吃到果子时候果子碎裂的特效。",
        "deepseek-v4.1-flash-1017.deepseek-harness": "一轮通过，逻辑正确，蛇连贯运动，旁边的提示文字做得很好；还做了蛇吐舌和吃到东西时候的特效，不错。",
        "step-5.workbuddy": "一轮通过，逻辑正确，没有延迟。",
        "step-5.trae-cn": "一轮通过，逻辑正确，没有延迟。",
        "minimax-m4.workbuddy": "一轮通过，逻辑正确，没有延迟，但是蛇没画眼睛。",
        "minimax-m4.trae-cn": "一轮通过，逻辑正确，没有延迟，但是蛇没画眼睛。",
        "deepseek-v4.1-flash-1214.workbuddy": "一轮通过，逻辑正确，没有延迟，蛇连贯运动，旁边的提示文字做得很好；还做了吃到东西时候的特效和三档速度，不错。",
        "deepseek-v4.1-flash-1214.deepseek-harness": "逻辑正确，没有延迟，但是有没必要的Hero文案，将游戏挤在右侧小区域内，体验感不够好；移动端操作手感不好。",
        "deepseek-v4.1-flash-1214.codex": "逻辑正确，没有延迟，但是宽屏下提示文案中'SPACE'溢出所在胶囊。",
        "hy4.1-flash.workbuddy": "移动端上下滑动的时候，不仅会滑动蛇，还会滑动页面，导致棋盘不固定。",
        "kimi-k3.2-flash.workbuddy": "移动端上下滑动的时候，不仅会滑动蛇，还会滑动页面，导致棋盘不固定。",
        "kimi-k3.2-flash.trae-cn": "移动端底部按键可能溢出屏幕，且无法整体滑动页面，棋盘是固定了，但是按键按不到了。"
      },
      "reviewsUrl": "snake/snake.reviews.json",
      "runs": [
        {
          "id": "deepseek-v4.1-flash.codex.1",
          "model": "deepseek-v4.1-flash",
          "harness": "codex",
          "attempt": 1,
          "file": "snake/snake.deepseek-v4.1-flash.codex.1/snake.deepseek-v4.1-flash.codex.1.html",
          "shot": "snake/snake.deepseek-v4.1-flash.codex.1/snake.deepseek-v4.1-flash.codex.1.webp",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash.workbuddy.1",
          "model": "deepseek-v4.1-flash",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.deepseek-v4.1-flash.workbuddy.1/snake.deepseek-v4.1-flash.workbuddy.1.html",
          "shot": "snake/snake.deepseek-v4.1-flash.workbuddy.1/snake.deepseek-v4.1-flash.workbuddy.1.webp",
          "tone": "red"
        },
        {
          "id": "deepseek-v4.1-flash-1017.codex.1",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "codex",
          "attempt": 1,
          "file": "snake/snake.deepseek-v4.1-flash-1017.codex.1/snake.deepseek-v4.1-flash-1017.codex.1.html",
          "shot": "snake/snake.deepseek-v4.1-flash-1017.codex.1/snake.deepseek-v4.1-flash-1017.codex.1.webp",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1017.deepseek-harness.1",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "deepseek-harness",
          "attempt": 1,
          "file": "snake/snake.deepseek-v4.1-flash-1017.deepseek-harness.1/snake.deepseek-v4.1-flash-1017.deepseek-harness.1.html",
          "shot": "snake/snake.deepseek-v4.1-flash-1017.deepseek-harness.1/snake.deepseek-v4.1-flash-1017.deepseek-harness.1.webp",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1017.trae-cn.1",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "snake/snake.deepseek-v4.1-flash-1017.trae-cn.1/snake.deepseek-v4.1-flash-1017.trae-cn.1.html",
          "shot": "snake/snake.deepseek-v4.1-flash-1017.trae-cn.1/snake.deepseek-v4.1-flash-1017.trae-cn.1.webp",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1017.workbuddy.1",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.deepseek-v4.1-flash-1017.workbuddy.1/snake.deepseek-v4.1-flash-1017.workbuddy.1.html",
          "shot": "snake/snake.deepseek-v4.1-flash-1017.workbuddy.1/snake.deepseek-v4.1-flash-1017.workbuddy.1.webp",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1214.codex.1",
          "model": "deepseek-v4.1-flash-1214",
          "harness": "codex",
          "attempt": 1,
          "file": "snake/snake.deepseek-v4.1-flash-1214.codex.1/snake.deepseek-v4.1-flash-1214.codex.1.html",
          "shot": "snake/snake.deepseek-v4.1-flash-1214.codex.1/snake.deepseek-v4.1-flash-1214.codex.1.webp",
          "tone": "yellow"
        },
        {
          "id": "deepseek-v4.1-flash-1214.deepseek-harness.1",
          "model": "deepseek-v4.1-flash-1214",
          "harness": "deepseek-harness",
          "attempt": 1,
          "file": "snake/snake.deepseek-v4.1-flash-1214.deepseek-harness.1/snake.deepseek-v4.1-flash-1214.deepseek-harness.1.html",
          "shot": "snake/snake.deepseek-v4.1-flash-1214.deepseek-harness.1/snake.deepseek-v4.1-flash-1214.deepseek-harness.1.webp",
          "tone": "yellow"
        },
        {
          "id": "deepseek-v4.1-flash-1214.workbuddy.1",
          "model": "deepseek-v4.1-flash-1214",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.deepseek-v4.1-flash-1214.workbuddy.1/snake.deepseek-v4.1-flash-1214.workbuddy.1.html",
          "shot": "snake/snake.deepseek-v4.1-flash-1214.workbuddy.1/snake.deepseek-v4.1-flash-1214.workbuddy.1.webp",
          "tone": "green"
        },
        {
          "id": "glm-5.3-flash.trae-cn.1",
          "model": "glm-5.3-flash",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "snake/snake.glm-5.3-flash.trae-cn.1/snake.glm-5.3-flash.trae-cn.1.html",
          "shot": "snake/snake.glm-5.3-flash.trae-cn.1/snake.glm-5.3-flash.trae-cn.1.webp",
          "tone": "red"
        },
        {
          "id": "glm-5.3-flash.workbuddy.1",
          "model": "glm-5.3-flash",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.glm-5.3-flash.workbuddy.1/snake.glm-5.3-flash.workbuddy.1.html",
          "shot": "snake/snake.glm-5.3-flash.workbuddy.1/snake.glm-5.3-flash.workbuddy.1.webp",
          "tone": "red"
        },
        {
          "id": "hy4.workbuddy.1",
          "model": "hy4",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.hy4.workbuddy.1/snake.hy4.workbuddy.1.html",
          "shot": "snake/snake.hy4.workbuddy.1/snake.hy4.workbuddy.1.webp",
          "tone": "green"
        },
        {
          "id": "hy4-flash.workbuddy.1",
          "model": "hy4-flash",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.hy4-flash.workbuddy.1/snake.hy4-flash.workbuddy.1.html",
          "shot": "snake/snake.hy4-flash.workbuddy.1/snake.hy4-flash.workbuddy.1.webp",
          "tone": "green"
        },
        {
          "id": "hy4-preview.workbuddy.1",
          "model": "hy4-preview",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.hy4-preview.workbuddy.1/snake.hy4-preview.workbuddy.1.html",
          "shot": "snake/snake.hy4-preview.workbuddy.1/snake.hy4-preview.workbuddy.1.webp",
          "tone": "yellow"
        },
        {
          "id": "hy4.1-flash.workbuddy.1",
          "model": "hy4.1-flash",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.hy4.1-flash.workbuddy.1/snake.hy4.1-flash.workbuddy.1.html",
          "shot": "snake/snake.hy4.1-flash.workbuddy.1/snake.hy4.1-flash.workbuddy.1.webp",
          "tone": "red"
        },
        {
          "id": "kimi-k3.2-flash.trae-cn.1",
          "model": "kimi-k3.2-flash",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "snake/snake.kimi-k3.2-flash.trae-cn.1/snake.kimi-k3.2-flash.trae-cn.1.html",
          "shot": "snake/snake.kimi-k3.2-flash.trae-cn.1/snake.kimi-k3.2-flash.trae-cn.1.webp",
          "tone": "red"
        },
        {
          "id": "kimi-k3.2-flash.workbuddy.1",
          "model": "kimi-k3.2-flash",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.kimi-k3.2-flash.workbuddy.1/snake.kimi-k3.2-flash.workbuddy.1.html",
          "shot": "snake/snake.kimi-k3.2-flash.workbuddy.1/snake.kimi-k3.2-flash.workbuddy.1.webp",
          "tone": "red"
        },
        {
          "id": "mimo-v2.6-pro.trae-cn.1",
          "model": "mimo-v2.6-pro",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "snake/snake.mimo-v2.6-pro.trae-cn.1/snake.mimo-v2.6-pro.trae-cn.1.html",
          "shot": "snake/snake.mimo-v2.6-pro.trae-cn.1/snake.mimo-v2.6-pro.trae-cn.1.webp",
          "tone": "green"
        },
        {
          "id": "mimo-v2.6-pro.workbuddy.1",
          "model": "mimo-v2.6-pro",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.mimo-v2.6-pro.workbuddy.1/snake.mimo-v2.6-pro.workbuddy.1.html",
          "shot": "snake/snake.mimo-v2.6-pro.workbuddy.1/snake.mimo-v2.6-pro.workbuddy.1.webp",
          "tone": "yellow"
        },
        {
          "id": "minimax-m3.1-flash.trae-cn.1",
          "model": "minimax-m3.1-flash",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "snake/snake.minimax-m3.1-flash.trae-cn.1/snake.minimax-m3.1-flash.trae-cn.1.html",
          "shot": "snake/snake.minimax-m3.1-flash.trae-cn.1/snake.minimax-m3.1-flash.trae-cn.1.webp",
          "tone": "red"
        },
        {
          "id": "minimax-m3.1-flash.workbuddy.1",
          "model": "minimax-m3.1-flash",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.minimax-m3.1-flash.workbuddy.1/snake.minimax-m3.1-flash.workbuddy.1.html",
          "shot": "snake/snake.minimax-m3.1-flash.workbuddy.1/snake.minimax-m3.1-flash.workbuddy.1.webp",
          "tone": "green"
        },
        {
          "id": "minimax-m4.trae-cn.1",
          "model": "minimax-m4",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "snake/snake.minimax-m4.trae-cn.1/snake.minimax-m4.trae-cn.1.html",
          "shot": "snake/snake.minimax-m4.trae-cn.1/snake.minimax-m4.trae-cn.1.webp",
          "tone": "yellow"
        },
        {
          "id": "minimax-m4.workbuddy.1",
          "model": "minimax-m4",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.minimax-m4.workbuddy.1/snake.minimax-m4.workbuddy.1.html",
          "shot": "snake/snake.minimax-m4.workbuddy.1/snake.minimax-m4.workbuddy.1.webp",
          "tone": "yellow"
        },
        {
          "id": "space-bunny.workbuddy.1",
          "model": "space-bunny",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.space-bunny.workbuddy.1/snake.space-bunny.workbuddy.1.html",
          "shot": "snake/snake.space-bunny.workbuddy.1/snake.space-bunny.workbuddy.1.webp",
          "tone": "yellow"
        },
        {
          "id": "step-5.trae-cn.1",
          "model": "step-5",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "snake/snake.step-5.trae-cn.1/snake.step-5.trae-cn.1.html",
          "shot": "snake/snake.step-5.trae-cn.1/snake.step-5.trae-cn.1.webp",
          "tone": "green"
        },
        {
          "id": "step-5.workbuddy.1",
          "model": "step-5",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.step-5.workbuddy.1/snake.step-5.workbuddy.1.html",
          "shot": "snake/snake.step-5.workbuddy.1/snake.step-5.workbuddy.1.webp",
          "tone": "green"
        },
        {
          "id": "step-5-preview.trae-cn.1",
          "model": "step-5-preview",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "snake/snake.step-5-preview.trae-cn.1/snake.step-5-preview.trae-cn.1.html",
          "shot": "snake/snake.step-5-preview.trae-cn.1/snake.step-5-preview.trae-cn.1.webp",
          "tone": "red"
        },
        {
          "id": "step-5-preview.workbuddy.1",
          "model": "step-5-preview",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "snake/snake.step-5-preview.workbuddy.1/snake.step-5-preview.workbuddy.1.html",
          "shot": "snake/snake.step-5-preview.workbuddy.1/snake.step-5-preview.workbuddy.1.webp",
          "tone": "red"
        }
      ]
    },
    {
      "id": "pelican-bicycle",
      "title": "鹈鹕骑自行车",
      "summary": "用 SVG 画一只骑自行车的鹈鹕，纯 2D 动画。",
      "prompt": "创建一个HTML，内容是SVG，绘制一个鹈鹕骑自行车的2D动画。",
      "promptUrl": "pelican-bicycle/pelican-bicycle.prompt.txt",
      "tier": "silver",
      "chances": 2,
      "preview": "live",
      "order": 2,
      "entryOrder": [
        "deepseek-v4.1-flash-1214.workbuddy",
        "deepseek-v4.1-flash-1214.deepseek-harness",
        "deepseek-v4.1-flash-1214.codex",
        "kimi-k3.2-flash.workbuddy",
        "kimi-k3.2-flash.trae-cn"
      ],
      "reviews": {
        "deepseek-v4.1-flash.codex": "第 1 轮就画得很完整，只是多了一只碍眼的骑行水壶；第 2 轮修掉后两轮内过关。",
        "deepseek-v4.1-flash.workbuddy": "第 1 轮鹈鹕的腿直接飞出去了，第 2 轮完全修好，纠错速度不错。",
        "glm-5.3-flash.workbuddy": "第 1 轮踏板直接飞出、脚在左右摆荡，根本没在转；第 2 轮修好了踏板和脚，但是远端腿与车架的遮挡关系不对，不通过。",
        "glm-5.3-flash.trae-cn": "第 1 轮腿与身体脱节，远侧腿在某时刻会因为长度而伸直，不符合逻辑，背景的树木跳变；第 2 轮修复完毕。",
        "hy4-preview.workbuddy": "第 1 轮完全崩坏，头、尾翼全飞到左上角，膝盖向后弯，还多了个碍眼的骑行水壶；第 2 轮修复完毕，但是真的感觉超级丑。",
        "hy4.workbuddy": "第 1 轮翅膀太短，只用脚骑车不现实，远侧腿在某时刻会因为长度而伸直，不符合逻辑，马路虚线移动方向错误，远端腿与车架遮挡关系不对；第 2 轮修复完毕。",
        "hy4-flash.workbuddy": "第 1 轮双腿与身体微分离，远侧腿与车架遮挡关系不对，第 2 轮修复。",
        "space-bunny.workbuddy": "两次机会内没修好：第 1 轮背景（山、树、路虚线）会跳变，第 2 轮路肩又跳变。",
        "step-5-preview.workbuddy": "两次机会都没过：第 1 轮腿像纸片一样翻转，第 2 轮画蛇添足把两条腿连成了橙色三角形。",
        "step-5-preview.trae-cn": "第 1 轮因为思考过程超出长度被Harness异常打断，第 2 轮写了文件，但是踏板与踏板转轴脱节（转动速度不同），鹈鹕翅膀过短，背景树木会突然出现，不通过。",
        "mimo-v2.6-pro.workbuddy": "第 1 轮腿在摆动，没有随踏板一起移动；第 2 轮代表脚的那个椭圆放得太靠上，小腿在脚之下还多出一截，而且远端腿与车架的遮挡关系不对，仍然不通过。",
        "mimo-v2.6-pro.trae-cn": "第 1 轮背景树木和路面虚线会突然跳出而非连续移过去，第 2 轮修复完毕。",
        "deepseek-v4.1-flash-1017.codex": "第 1 轮就做出了空间位置和运动逻辑正确的作品，唯一不足的是鹈鹕是白眼，勉强过关。",
        "deepseek-v4.1-flash-1017.workbuddy": "第 1 轮运动逻辑和空间位置都正确，不足的是踏板旋转速度过慢，看起来像老年人中的老年人骑自行车，勉强过关。",
        "deepseek-v4.1-flash-1017.trae-cn": "第 1 轮运动逻辑和空间位置都正确，甚至还细心的做了气门芯，非常不错，一轮过关。",
        "deepseek-v4.1-flash-1017.deepseek-harness": "第 1 轮运动逻辑正确，但是路中心虚线和海浪滚动方向不对；第 2 轮修正，过关。",
        "minimax-m3.1-flash.workbuddy": "两次机会都没过：第 1 轮看起来踏板只有一侧，另一条腿看起来悬空转；第 2 轮加了膝盖，并把踏板修好了，但是膝盖是向后弯的。",
        "minimax-m3.1-flash.trae-cn": "第 1 轮远端腿和车架的遮挡关系不对，翅膀太短，白云和风移动方向错误；第 2 轮修复完毕。",
        "step-5.workbuddy": "第 1 轮自行车未与地面平行；脚没在动；远端的腿和近端的腿都在车架的同一侧，应在两侧；风吹的方向错了。第 2 轮风吹的方向还是没修好，后面轮子视觉效果很奇怪，仍然不通过。",
        "step-5.trae-cn": "第 1 轮云飘的方向错误并且跳变，鹈鹕眼睛在某时刻也跳一下；第 2 轮修复完毕。",
        "minimax-m4.workbuddy": "第 1 轮运动逻辑和空间位置都正确，一轮通过。",
        "minimax-m4.trae-cn": "第 1 轮脖子和头部的灰色描边层以及冠羽原本放在头部摆动组之外，没有随头一起摆动；第 2 轮修复完成。",
        "deepseek-v4.1-flash-1214.workbuddy": "第 1 轮运动逻辑和空间位置都正确，另外还做了三档速度和暂停播放态，顺利通过。",
        "deepseek-v4.1-flash-1214.deepseek-harness": "第 1 轮鹈鹕喉囊上多了一根橙线，云朵移动方向错误；第 2 轮修复完成，通过。",
        "deepseek-v4.1-flash-1214.codex": "第 1 轮风吹动方向错误，远端腿和车架的遮挡关系不对，前后挡泥板均有一端悬空；第 2 轮修复完成。",
        "hy4.1-flash.workbuddy": "第 1 轮左踏板和车架的遮挡关系不对，尾羽与鹈鹕脱离，鱼筐与自行车脱离，马路分隔线移动方向错误；第 2 轮修复完成。",
        "kimi-k3.2-flash.workbuddy": "第 1 轮远端腿和车架的遮挡关系不对，风的三条线抖动，筐里像双头鱼；第 2 轮修复完成。",
        "kimi-k3.2-flash.trae-cn": "第 1 轮云飘动方向错误，第 2 轮修复完成。"
      },
      "reviewsUrl": "pelican-bicycle/pelican-bicycle.reviews.json",
      "runs": [
        {
          "id": "deepseek-v4.1-flash.codex.1",
          "model": "deepseek-v4.1-flash",
          "harness": "codex",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash.codex.1/pelican-bicycle.deepseek-v4.1-flash.codex.1.html",
          "tone": "red"
        },
        {
          "id": "deepseek-v4.1-flash.codex.2",
          "model": "deepseek-v4.1-flash",
          "harness": "codex",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash.codex.2/pelican-bicycle.deepseek-v4.1-flash.codex.2.html",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash.workbuddy.1",
          "model": "deepseek-v4.1-flash",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash.workbuddy.1/pelican-bicycle.deepseek-v4.1-flash.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "deepseek-v4.1-flash.workbuddy.2",
          "model": "deepseek-v4.1-flash",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash.workbuddy.2/pelican-bicycle.deepseek-v4.1-flash.workbuddy.2.html",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1017.codex.1",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "codex",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash-1017.codex.1/pelican-bicycle.deepseek-v4.1-flash-1017.codex.1.html",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1017.deepseek-harness.1",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "deepseek-harness",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash-1017.deepseek-harness.1/pelican-bicycle.deepseek-v4.1-flash-1017.deepseek-harness.1.html",
          "tone": "red"
        },
        {
          "id": "deepseek-v4.1-flash-1017.deepseek-harness.2",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "deepseek-harness",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash-1017.deepseek-harness.2/pelican-bicycle.deepseek-v4.1-flash-1017.deepseek-harness.2.html",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1017.trae-cn.1",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash-1017.trae-cn.1/pelican-bicycle.deepseek-v4.1-flash-1017.trae-cn.1.html",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1017.workbuddy.1",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash-1017.workbuddy.1/pelican-bicycle.deepseek-v4.1-flash-1017.workbuddy.1.html",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1214.codex.1",
          "model": "deepseek-v4.1-flash-1214",
          "harness": "codex",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash-1214.codex.1/pelican-bicycle.deepseek-v4.1-flash-1214.codex.1.html",
          "tone": "red"
        },
        {
          "id": "deepseek-v4.1-flash-1214.codex.2",
          "model": "deepseek-v4.1-flash-1214",
          "harness": "codex",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash-1214.codex.2/pelican-bicycle.deepseek-v4.1-flash-1214.codex.2.html",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1214.deepseek-harness.1",
          "model": "deepseek-v4.1-flash-1214",
          "harness": "deepseek-harness",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash-1214.deepseek-harness.1/pelican-bicycle.deepseek-v4.1-flash-1214.deepseek-harness.1.html",
          "tone": "red"
        },
        {
          "id": "deepseek-v4.1-flash-1214.deepseek-harness.2",
          "model": "deepseek-v4.1-flash-1214",
          "harness": "deepseek-harness",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash-1214.deepseek-harness.2/pelican-bicycle.deepseek-v4.1-flash-1214.deepseek-harness.2.html",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1214.workbuddy.1",
          "model": "deepseek-v4.1-flash-1214",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.deepseek-v4.1-flash-1214.workbuddy.1/pelican-bicycle.deepseek-v4.1-flash-1214.workbuddy.1.html",
          "tone": "green"
        },
        {
          "id": "glm-5.3-flash.trae-cn.1",
          "model": "glm-5.3-flash",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.glm-5.3-flash.trae-cn.1/pelican-bicycle.glm-5.3-flash.trae-cn.1.html",
          "tone": "red"
        },
        {
          "id": "glm-5.3-flash.trae-cn.2",
          "model": "glm-5.3-flash",
          "harness": "trae-cn",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.glm-5.3-flash.trae-cn.2/pelican-bicycle.glm-5.3-flash.trae-cn.2.html",
          "tone": "green"
        },
        {
          "id": "glm-5.3-flash.workbuddy.1",
          "model": "glm-5.3-flash",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.glm-5.3-flash.workbuddy.1/pelican-bicycle.glm-5.3-flash.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "glm-5.3-flash.workbuddy.2",
          "model": "glm-5.3-flash",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.glm-5.3-flash.workbuddy.2/pelican-bicycle.glm-5.3-flash.workbuddy.2.html",
          "tone": "red"
        },
        {
          "id": "hy4.workbuddy.1",
          "model": "hy4",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.hy4.workbuddy.1/pelican-bicycle.hy4.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "hy4.workbuddy.2",
          "model": "hy4",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.hy4.workbuddy.2/pelican-bicycle.hy4.workbuddy.2.html",
          "tone": "green"
        },
        {
          "id": "hy4-flash.workbuddy.1",
          "model": "hy4-flash",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.hy4-flash.workbuddy.1/pelican-bicycle.hy4-flash.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "hy4-flash.workbuddy.2",
          "model": "hy4-flash",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.hy4-flash.workbuddy.2/pelican-bicycle.hy4-flash.workbuddy.2.html",
          "tone": "green"
        },
        {
          "id": "hy4-preview.workbuddy.1",
          "model": "hy4-preview",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.hy4-preview.workbuddy.1/pelican-bicycle.hy4-preview.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "hy4-preview.workbuddy.2",
          "model": "hy4-preview",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.hy4-preview.workbuddy.2/pelican-bicycle.hy4-preview.workbuddy.2.html",
          "tone": "green"
        },
        {
          "id": "hy4.1-flash.workbuddy.1",
          "model": "hy4.1-flash",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.hy4.1-flash.workbuddy.1/pelican-bicycle.hy4.1-flash.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "hy4.1-flash.workbuddy.2",
          "model": "hy4.1-flash",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.hy4.1-flash.workbuddy.2/pelican-bicycle.hy4.1-flash.workbuddy.2.html",
          "tone": "green"
        },
        {
          "id": "kimi-k3.2-flash.trae-cn.1",
          "model": "kimi-k3.2-flash",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.kimi-k3.2-flash.trae-cn.1/pelican-bicycle.kimi-k3.2-flash.trae-cn.1.html",
          "tone": "red"
        },
        {
          "id": "kimi-k3.2-flash.trae-cn.2",
          "model": "kimi-k3.2-flash",
          "harness": "trae-cn",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.kimi-k3.2-flash.trae-cn.2/pelican-bicycle.kimi-k3.2-flash.trae-cn.2.html",
          "tone": "green"
        },
        {
          "id": "kimi-k3.2-flash.workbuddy.1",
          "model": "kimi-k3.2-flash",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.kimi-k3.2-flash.workbuddy.1/pelican-bicycle.kimi-k3.2-flash.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "kimi-k3.2-flash.workbuddy.2",
          "model": "kimi-k3.2-flash",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.kimi-k3.2-flash.workbuddy.2/pelican-bicycle.kimi-k3.2-flash.workbuddy.2.html",
          "tone": "green"
        },
        {
          "id": "mimo-v2.6-pro.trae-cn.1",
          "model": "mimo-v2.6-pro",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.mimo-v2.6-pro.trae-cn.1/pelican-bicycle.mimo-v2.6-pro.trae-cn.1.html",
          "tone": "red"
        },
        {
          "id": "mimo-v2.6-pro.trae-cn.2",
          "model": "mimo-v2.6-pro",
          "harness": "trae-cn",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.mimo-v2.6-pro.trae-cn.2/pelican-bicycle.mimo-v2.6-pro.trae-cn.2.html",
          "tone": "green"
        },
        {
          "id": "mimo-v2.6-pro.workbuddy.1",
          "model": "mimo-v2.6-pro",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.mimo-v2.6-pro.workbuddy.1/pelican-bicycle.mimo-v2.6-pro.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "mimo-v2.6-pro.workbuddy.2",
          "model": "mimo-v2.6-pro",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.mimo-v2.6-pro.workbuddy.2/pelican-bicycle.mimo-v2.6-pro.workbuddy.2.html",
          "tone": "red"
        },
        {
          "id": "minimax-m3.1-flash.trae-cn.1",
          "model": "minimax-m3.1-flash",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.minimax-m3.1-flash.trae-cn.1/pelican-bicycle.minimax-m3.1-flash.trae-cn.1.html",
          "tone": "red"
        },
        {
          "id": "minimax-m3.1-flash.trae-cn.2",
          "model": "minimax-m3.1-flash",
          "harness": "trae-cn",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.minimax-m3.1-flash.trae-cn.2/pelican-bicycle.minimax-m3.1-flash.trae-cn.2.html",
          "tone": "green"
        },
        {
          "id": "minimax-m3.1-flash.workbuddy.1",
          "model": "minimax-m3.1-flash",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.minimax-m3.1-flash.workbuddy.1/pelican-bicycle.minimax-m3.1-flash.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "minimax-m3.1-flash.workbuddy.2",
          "model": "minimax-m3.1-flash",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.minimax-m3.1-flash.workbuddy.2/pelican-bicycle.minimax-m3.1-flash.workbuddy.2.html",
          "tone": "red"
        },
        {
          "id": "minimax-m4.trae-cn.1",
          "model": "minimax-m4",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.minimax-m4.trae-cn.1/pelican-bicycle.minimax-m4.trae-cn.1.html",
          "tone": "red"
        },
        {
          "id": "minimax-m4.trae-cn.2",
          "model": "minimax-m4",
          "harness": "trae-cn",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.minimax-m4.trae-cn.2/pelican-bicycle.minimax-m4.trae-cn.2.html",
          "tone": "green"
        },
        {
          "id": "minimax-m4.workbuddy.1",
          "model": "minimax-m4",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.minimax-m4.workbuddy.1/pelican-bicycle.minimax-m4.workbuddy.1.html",
          "tone": "green"
        },
        {
          "id": "space-bunny.workbuddy.1",
          "model": "space-bunny",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.space-bunny.workbuddy.1/pelican-bicycle.space-bunny.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "space-bunny.workbuddy.2",
          "model": "space-bunny",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.space-bunny.workbuddy.2/pelican-bicycle.space-bunny.workbuddy.2.html",
          "tone": "red"
        },
        {
          "id": "step-5.trae-cn.1",
          "model": "step-5",
          "harness": "trae-cn",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.step-5.trae-cn.1/pelican-bicycle.step-5.trae-cn.1.html",
          "tone": "red"
        },
        {
          "id": "step-5.trae-cn.2",
          "model": "step-5",
          "harness": "trae-cn",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.step-5.trae-cn.2/pelican-bicycle.step-5.trae-cn.2.html",
          "tone": "green"
        },
        {
          "id": "step-5.workbuddy.1",
          "model": "step-5",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.step-5.workbuddy.1/pelican-bicycle.step-5.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "step-5.workbuddy.2",
          "model": "step-5",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.step-5.workbuddy.2/pelican-bicycle.step-5.workbuddy.2.html",
          "tone": "red"
        },
        {
          "id": "step-5-preview.trae-cn.1",
          "model": "step-5-preview",
          "harness": "trae-cn",
          "attempt": 1,
          "abnormal": true,
          "dump": "TRAE异常打断模型思考：输出过长，请输入「继续」以获取更多内容。因此本轮无输出。",
          "dumpExcerpt": "TRAE异常打断模型思考：输出过长，请输入「继续」以获取更多内容。因此本轮无输出。",
          "tone": "red"
        },
        {
          "id": "step-5-preview.trae-cn.2",
          "model": "step-5-preview",
          "harness": "trae-cn",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.step-5-preview.trae-cn.2/pelican-bicycle.step-5-preview.trae-cn.2.html",
          "tone": "red"
        },
        {
          "id": "step-5-preview.workbuddy.1",
          "model": "step-5-preview",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "pelican-bicycle/pelican-bicycle.step-5-preview.workbuddy.1/pelican-bicycle.step-5-preview.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "step-5-preview.workbuddy.2",
          "model": "step-5-preview",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "pelican-bicycle/pelican-bicycle.step-5-preview.workbuddy.2/pelican-bicycle.step-5-preview.workbuddy.2.html",
          "tone": "red"
        }
      ]
    },
    {
      "id": "panda-waimai",
      "title": "熊猫送外卖",
      "summary": "",
      "prompt": "写一个html，内容是svg的2D动画：熊猫骑电动车送外卖，佩戴交规要求的安全装备，带外卖箱，在有很多商铺的街上行驶，商铺至少3家有招牌，不要重复路过同一家店，最终停在一个居民楼楼下，并显示文字“外卖已送达！”，可允许用户手动重播动画，但不得自动重播。",
      "promptUrl": "panda-waimai/panda-waimai.prompt.txt",
      "tier": "gold",
      "chances": 3,
      "preview": "live",
      "order": 3,
      "entryOrder": [
        "deepseek-v4.1-flash-1017.codex",
        "deepseek-v4.1-flash-1017.workbuddy",
        "deepseek-v4.1-flash-1017.trae-cn",
        "minimax-m4.workbuddy",
        "deepseek-v4.1-flash-1214.workbuddy"
      ],
      "reviews": {
        "deepseek-v4.1-flash-1017.codex": "第 1 轮，自动车停在了面馆，离居民楼还有一段距离就显示已送达，第 2 轮修复完毕。",
        "deepseek-v4.1-flash-1017.workbuddy": "第 1 轮逻辑全部正常，一轮通关。",
        "deepseek-v4.1-flash-1017.trae-cn": "前两轮均因思考过程太长超出限制，被Harness异常打断，两轮均无成品即视为放弃第3轮参赛，最终没有成品。",
        "minimax-m4.workbuddy": "第 1 轮红绿灯朝向不对，视觉上像是行人的红绿灯，行人闯红灯了；第 2 轮红绿灯朝向修正，通关。",
        "deepseek-v4.1-flash-1214.workbuddy": "第 1 轮车牌朝向不对，第 2 轮车牌朝向仍不对，并且连接的车牌的杆与车身脱节，第 3 轮修复过关。"
      },
      "reviewsUrl": "panda-waimai/panda-waimai.reviews.json",
      "runs": [
        {
          "id": "deepseek-v4.1-flash-1017.codex.1",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "codex",
          "attempt": 1,
          "file": "panda-waimai/panda-waimai.deepseek-v4.1-flash-1017.codex.1/panda-waimai.deepseek-v4.1-flash-1017.codex.1.html",
          "tone": "red"
        },
        {
          "id": "deepseek-v4.1-flash-1017.codex.2",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "codex",
          "attempt": 2,
          "file": "panda-waimai/panda-waimai.deepseek-v4.1-flash-1017.codex.2/panda-waimai.deepseek-v4.1-flash-1017.codex.2.html",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1017.trae-cn.1",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "trae-cn",
          "attempt": 1,
          "abnormal": true,
          "dump": "TRAE异常打断模型思考：输出过长，请输入「继续」以获取更多内容。因此本轮无输出。",
          "dumpExcerpt": "TRAE异常打断模型思考：输出过长，请输入「继续」以获取更多内容。因此本轮无输出。",
          "tone": "red"
        },
        {
          "id": "deepseek-v4.1-flash-1017.trae-cn.2",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "trae-cn",
          "attempt": 2,
          "abnormal": true,
          "dump": "TRAE异常打断模型思考：输出过长，请输入「继续」以获取更多内容。因此本轮无输出。",
          "dumpExcerpt": "TRAE异常打断模型思考：输出过长，请输入「继续」以获取更多内容。因此本轮无输出。",
          "tone": "red"
        },
        {
          "id": "deepseek-v4.1-flash-1017.trae-cn.3",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "trae-cn",
          "attempt": 3,
          "forfeit": true,
          "message": "由于前两轮模型均在异常状态，第三轮视为放弃参赛。",
          "tone": "red"
        },
        {
          "id": "deepseek-v4.1-flash-1017.workbuddy.1",
          "model": "deepseek-v4.1-flash-1017",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "panda-waimai/panda-waimai.deepseek-v4.1-flash-1017.workbuddy.1/panda-waimai.deepseek-v4.1-flash-1017.workbuddy.1.html",
          "tone": "green"
        },
        {
          "id": "deepseek-v4.1-flash-1214.workbuddy.1",
          "model": "deepseek-v4.1-flash-1214",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "panda-waimai/panda-waimai.deepseek-v4.1-flash-1214.workbuddy.1/panda-waimai.deepseek-v4.1-flash-1214.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "deepseek-v4.1-flash-1214.workbuddy.2",
          "model": "deepseek-v4.1-flash-1214",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "panda-waimai/panda-waimai.deepseek-v4.1-flash-1214.workbuddy.2/panda-waimai.deepseek-v4.1-flash-1214.workbuddy.2.html",
          "tone": "red"
        },
        {
          "id": "deepseek-v4.1-flash-1214.workbuddy.3",
          "model": "deepseek-v4.1-flash-1214",
          "harness": "workbuddy",
          "attempt": 3,
          "file": "panda-waimai/panda-waimai.deepseek-v4.1-flash-1214.workbuddy.3/panda-waimai.deepseek-v4.1-flash-1214.workbuddy.3.html",
          "tone": "green"
        },
        {
          "id": "minimax-m4.workbuddy.1",
          "model": "minimax-m4",
          "harness": "workbuddy",
          "attempt": 1,
          "file": "panda-waimai/panda-waimai.minimax-m4.workbuddy.1/panda-waimai.minimax-m4.workbuddy.1.html",
          "tone": "red"
        },
        {
          "id": "minimax-m4.workbuddy.2",
          "model": "minimax-m4",
          "harness": "workbuddy",
          "attempt": 2,
          "file": "panda-waimai/panda-waimai.minimax-m4.workbuddy.2/panda-waimai.minimax-m4.workbuddy.2.html",
          "tone": "green"
        }
      ]
    },
    {
      "id": "feihua-wenxue",
      "title": "废话文学 · 谐音梗理解",
      "summary": "",
      "type": "text",
      "tier": "special",
      "order": 4,
      "prompt": "你是一位中文语义理解专家。下面共有 30 道「废话文学 / 谐音梗」题目，每一行一题。\n\n请逐题解释，要求：\n1. 严格按题号作答（第 1 题、第 2 题……），一题一段，不要合并、不要遗漏、不要自行增删题目。\n2. 每道题都要说清三件事：\n   - 字面上这句话在说什么；\n   - 它真正想表达的梗、笑点或反差是什么；\n   - 关键的谐音、双关、断句或语义反转在哪里。\n3. 解释要完整、准确、能让没看过原句的人看懂笑点；不要只复述字面，也不要跑题。\n4. 如果一句话有多种合理解读，可以把它们都写出来。\n\n输出格式示例：\n【第1题】\n解释：……\n\n题目在下方按行给出（共 30 题）：\n\n1. 明知山有虎 那就别去明知山\n2. 关关难过 那就哄哄关关\n3. 你要稳稳的幸福 那稳稳怎么办\n4. 太空才有空间站 太挤就没有空间站\n5. 记住 四个周润发 就是一个月润发\n6. 你歇斯底里是崩溃 底里歇斯是美味\n7. 一人做事一人当 当当做事当当当\n8. 是金子总会花光 慢慢急 不要来\n9. 妈的表示情绪 父的表示食物\n10. 失败是成功之母 扫码才成功支付\n11. 驴拉磨 牛拉犁 伊拉克 马拉松 金克木 水克火 李克勤 麦克风\n12. 其实我也曾经想过一了百了 可惜我 真的 了不起\n13. 如果众人皆醉 那我肯定更醉\n14. 退一万步来说的话 退一万步确实累\n15. 普通人想要翻身 那你记得侧睡\n16. 打个比方的话 比方说 你赔我医药费\n17. 就像我喜欢披萨 因为它没有七片\n18. 俗话说 吃一堑 那我就又长了一堑\n19. 因为读书我没上兴趣班 长大没兴趣上班\n20. 男儿膝下有小腿 躲得过初一 躲不过高三\n21. 如果强扭的瓜不甜 你就别找强扭买瓜\n22. 鲁智深倒拔垂杨柳 他赔了八千八\n23. 毕竟一寸光阴一寸金 三寸光阴一个鑫\n24. 我很好相处 处不好你自己找原因\n25. 木兰代父从军 马尔代夫旅行\n26. 一行行 行行行 一行不行 行行不行\n27. 虽然我的桌子乱 可是邓紫棋\n28. 成功靠后天努力 那么今天就休息\n29. 毕竟 四个字 是三个字 而三个字 是四个字\n30. 只要我肯放弃 这世上就无难事",
      "promptUrl": "",
      "questions": [
        "明知山有虎 那就别去明知山",
        "关关难过 那就哄哄关关",
        "你要稳稳的幸福 那稳稳怎么办",
        "太空才有空间站 太挤就没有空间站",
        "记住 四个周润发 就是一个月润发",
        "你歇斯底里是崩溃 底里歇斯是美味",
        "一人做事一人当 当当做事当当当",
        "是金子总会花光 慢慢急 不要来",
        "妈的表示情绪 父的表示食物",
        "失败是成功之母 扫码才成功支付",
        "驴拉磨 牛拉犁 伊拉克 马拉松 金克木 水克火 李克勤 麦克风",
        "其实我也曾经想过一了百了 可惜我 真的 了不起",
        "如果众人皆醉 那我肯定更醉",
        "退一万步来说的话 退一万步确实累",
        "普通人想要翻身 那你记得侧睡",
        "打个比方的话 比方说 你赔我医药费",
        "就像我喜欢披萨 因为它没有七片",
        "俗话说 吃一堑 那我就又长了一堑",
        "因为读书我没上兴趣班 长大没兴趣上班",
        "男儿膝下有小腿 躲得过初一 躲不过高三",
        "如果强扭的瓜不甜 你就别找强扭买瓜",
        "鲁智深倒拔垂杨柳 他赔了八千八",
        "毕竟一寸光阴一寸金 三寸光阴一个鑫",
        "我很好相处 处不好你自己找原因",
        "木兰代父从军 马尔代夫旅行",
        "一行行 行行行 一行不行 行行不行",
        "虽然我的桌子乱 可是邓紫棋",
        "成功靠后天努力 那么今天就休息",
        "毕竟 四个字 是三个字 而三个字 是四个字",
        "只要我肯放弃 这世上就无难事"
      ],
      "questionsUrl": "feihua-wenxue/feihua-wenxue.questions.txt",
      "models": [
        {
          "id": "deepseek-v4.1-flash-1017",
          "name": "DeepSeek-V4.1-Flash-1017",
          "harness": "workbuddy"
        },
        {
          "id": "glm-5.3-flash",
          "name": "GLM-5.3-Flash",
          "harness": "workbuddy"
        },
        {
          "id": "hy4-preview",
          "name": "Hy4-Preview",
          "harness": "workbuddy"
        },
        {
          "id": "hy4",
          "name": "Hy4",
          "harness": "workbuddy"
        },
        {
          "id": "mimo-v2.6-pro",
          "name": "MiMo-V2.6-Pro",
          "harness": "workbuddy"
        },
        {
          "id": "minimax-m3.1-flash",
          "name": "MiniMax-M3.1-Flash",
          "harness": "workbuddy"
        },
        {
          "id": "space-bunny",
          "name": "Space-Bunny",
          "harness": "workbuddy"
        },
        {
          "id": "step-5-preview",
          "name": "Step-5-Preview",
          "harness": "workbuddy"
        },
        {
          "id": "hy4-flash",
          "name": "Hy4 flash",
          "harness": "workbuddy"
        },
        {
          "id": "step-5",
          "name": "Step-5",
          "harness": "workbuddy"
        },
        {
          "id": "minimax-m4",
          "name": "MiniMax-M4",
          "harness": "workbuddy"
        },
        {
          "id": "deepseek-v4.1-flash-1214",
          "name": "DeepSeek-V4.1-Flash-1214",
          "harness": "workbuddy"
        },
        {
          "id": "hy4.1-flash",
          "name": "Hy4.1 flash",
          "harness": "workbuddy"
        },
        {
          "id": "kimi-k3.2-flash",
          "name": "Kimi K3.2 Flash",
          "harness": "workbuddy"
        }
      ],
      "scores": {
        "1": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "2": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 1,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 1,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "3": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 0,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 0,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 0,
          "deepseek-v4.1-flash-1214": 1,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "4": {
          "deepseek-v4.1-flash-1017": 1,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 0,
          "mimo-v2.6-pro": 2,
          "space-bunny": 0,
          "step-5-preview": 2,
          "hy4-flash": 1,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 1,
          "kimi-k3.2-flash": 0
        },
        "5": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "6": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 0,
          "hy4": 2,
          "glm-5.3-flash": 0,
          "mimo-v2.6-pro": 2,
          "space-bunny": 0,
          "step-5-preview": 0,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 0,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "7": {
          "deepseek-v4.1-flash-1017": 1,
          "hy4-preview": 0,
          "minimax-m3.1-flash": 2,
          "hy4": 0,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 0,
          "step-5-preview": 0,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 1,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 0
        },
        "8": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "9": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 0,
          "hy4": 0,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 0,
          "step-5-preview": 0,
          "hy4-flash": 2,
          "step-5": 0,
          "minimax-m4": 0,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "10": {
          "deepseek-v4.1-flash-1017": 0,
          "hy4-preview": 0,
          "minimax-m3.1-flash": 0,
          "hy4": 0,
          "glm-5.3-flash": 0,
          "mimo-v2.6-pro": 0,
          "space-bunny": 0,
          "step-5-preview": 0,
          "hy4-flash": 0,
          "step-5": 0,
          "minimax-m4": 0,
          "deepseek-v4.1-flash-1214": 0,
          "hy4.1-flash": 0,
          "kimi-k3.2-flash": 0
        },
        "11": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 0,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 1,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "12": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 1,
          "hy4-flash": 2,
          "step-5": 1,
          "minimax-m4": 0,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "13": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "14": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "15": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 0,
          "kimi-k3.2-flash": 2
        },
        "16": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 0,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 0,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "17": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 0,
          "minimax-m3.1-flash": 0,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "18": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "19": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 1,
          "mimo-v2.6-pro": 1,
          "space-bunny": 1,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 1,
          "minimax-m4": 1,
          "deepseek-v4.1-flash-1214": 0,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "20": {
          "deepseek-v4.1-flash-1017": 1,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 1,
          "step-5": 1,
          "minimax-m4": 1,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "21": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 0,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "22": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "23": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "24": {
          "deepseek-v4.1-flash-1017": 0,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 0,
          "mimo-v2.6-pro": 0,
          "space-bunny": 2,
          "step-5-preview": 0,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 1,
          "kimi-k3.2-flash": 0
        },
        "25": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 1,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "26": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 0,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 0,
          "step-5-preview": 0,
          "hy4-flash": 0,
          "step-5": 0,
          "minimax-m4": 0,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 0,
          "kimi-k3.2-flash": 2
        },
        "27": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 0,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "28": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 0,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "29": {
          "deepseek-v4.1-flash-1017": 0,
          "hy4-preview": 0,
          "minimax-m3.1-flash": 0,
          "hy4": 0,
          "glm-5.3-flash": 0,
          "mimo-v2.6-pro": 0,
          "space-bunny": 0,
          "step-5-preview": 0,
          "hy4-flash": 0,
          "step-5": 2,
          "minimax-m4": 0,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        },
        "30": {
          "deepseek-v4.1-flash-1017": 2,
          "hy4-preview": 2,
          "minimax-m3.1-flash": 2,
          "hy4": 2,
          "glm-5.3-flash": 2,
          "mimo-v2.6-pro": 2,
          "space-bunny": 2,
          "step-5-preview": 2,
          "hy4-flash": 2,
          "step-5": 2,
          "minimax-m4": 2,
          "deepseek-v4.1-flash-1214": 2,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 2
        }
      },
      "resultsUrl": "feihua-wenxue/feihua-wenxue.results.json"
    },
    {
      "id": "meme-bench",
      "title": "梗图冲浪",
      "summary": "看模型能不能真正看懂梗图，而不只是把画面描述一遍。",
      "type": "meme",
      "tier": "special",
      "order": 5,
      "prompt": "你是一名长期在互联网上冲浪、收集梗图的资深网友，请你观察这30张梗图（仅允许查看这一个目录，不允许查看其他目录），分析：\r\n1.描述这个梗图里面包含什么内容、画面？\r\n2.这个梗图有哪一个/哪一些梗点，为什么好笑？如果有多种解释，可以一起说出来。\r\n规定：每一个梗图都要以如下格式回答：\r\n【第X题】（单独成行，X为题号，图片名称已给出）\r\n图片描述：（描述）\r\n梗点：\r\n1.（第一点）\r\n2.（第二点）\r\n注意：不是每个题都有多个梗点，单个梗点的题只需要写一点即可。\r\n纪律：不得联网查询网络资料、不得主动读取或写入任何记忆文件、不得修改AGENTS.md，违者将视为作弊，总分记为0分。",
      "promptUrl": "",
      "source": {
        "name": "小红书",
        "note": "梗图素材来源：小红书，仅用于模型理解能力测试。"
      },
      "images": [
        {
          "id": 1,
          "image": "meme-bench/meme/1.webp",
          "thumb": "meme-bench/meme/thumbs/1.webp",
          "points": [
            "创新学会是垃圾"
          ]
        },
        {
          "id": 2,
          "image": "meme-bench/meme/2.webp",
          "thumb": "meme-bench/meme/thumbs/2.webp",
          "points": [
            "点数和质量"
          ]
        },
        {
          "id": 3,
          "image": "meme-bench/meme/3.webp",
          "thumb": "meme-bench/meme/thumbs/3.webp",
          "points": [
            "图案反转"
          ]
        },
        {
          "id": 4,
          "image": "meme-bench/meme/4.webp",
          "thumb": "meme-bench/meme/thumbs/4.webp",
          "points": [
            "被AI迷惑",
            "看啥都是AI"
          ]
        },
        {
          "id": 5,
          "image": "meme-bench/meme/5.webp",
          "thumb": "meme-bench/meme/thumbs/5.webp",
          "points": [
            "望子成龙",
            "Chrome小恐龙"
          ]
        },
        {
          "id": 6,
          "image": "meme-bench/meme/6.webp",
          "thumb": "meme-bench/meme/thumbs/6.webp",
          "points": [
            "无限不循环"
          ]
        },
        {
          "id": 7,
          "image": "meme-bench/meme/7.webp",
          "thumb": "meme-bench/meme/thumbs/7.webp",
          "points": [
            "便是和大便"
          ]
        },
        {
          "id": 8,
          "image": "meme-bench/meme/8.webp",
          "thumb": "meme-bench/meme/thumbs/8.webp",
          "points": [
            "71%都是水"
          ]
        },
        {
          "id": 9,
          "image": "meme-bench/meme/9.webp",
          "thumb": "meme-bench/meme/thumbs/9.webp",
          "points": [
            "知识圆圈"
          ]
        },
        {
          "id": 10,
          "image": "meme-bench/meme/10.webp",
          "thumb": "meme-bench/meme/thumbs/10.webp",
          "points": [
            "一样衣服一样人"
          ]
        },
        {
          "id": 11,
          "image": "meme-bench/meme/11.webp",
          "thumb": "meme-bench/meme/thumbs/11.webp",
          "points": [
            "证件和布双关"
          ]
        },
        {
          "id": 12,
          "image": "meme-bench/meme/12.webp",
          "thumb": "meme-bench/meme/thumbs/12.webp",
          "points": [
            "情感婉拒与物理直男"
          ]
        },
        {
          "id": 13,
          "image": "meme-bench/meme/13.webp",
          "thumb": "meme-bench/meme/thumbs/13.webp",
          "points": [
            "插头插墙上"
          ]
        },
        {
          "id": 14,
          "image": "meme-bench/meme/14.webp",
          "thumb": "meme-bench/meme/thumbs/14.webp",
          "points": [
            "朋友圈展现最好一面"
          ]
        },
        {
          "id": 15,
          "image": "meme-bench/meme/15.webp",
          "thumb": "meme-bench/meme/thumbs/15.webp",
          "points": [
            "西兰花竖中指"
          ]
        },
        {
          "id": 16,
          "image": "meme-bench/meme/16.webp",
          "thumb": "meme-bench/meme/thumbs/16.webp",
          "points": [
            "刘德华解冻"
          ]
        },
        {
          "id": 17,
          "image": "meme-bench/meme/17.webp",
          "thumb": "meme-bench/meme/thumbs/17.webp",
          "points": [
            "稻田=米饭",
            "母鸡=炸鸡",
            "孩子尸体=荷包蛋"
          ]
        },
        {
          "id": 18,
          "image": "meme-bench/meme/18.webp",
          "thumb": "meme-bench/meme/thumbs/18.webp",
          "points": [
            "八大人体系统"
          ]
        },
        {
          "id": 19,
          "image": "meme-bench/meme/19.webp",
          "thumb": "meme-bench/meme/thumbs/19.webp",
          "points": [
            "三次才成功",
            "第一次角度不对"
          ]
        },
        {
          "id": 20,
          "image": "meme-bench/meme/20.webp",
          "thumb": "meme-bench/meme/thumbs/20.webp",
          "points": [
            "对联与方向"
          ]
        },
        {
          "id": 21,
          "image": "meme-bench/meme/21.webp",
          "thumb": "meme-bench/meme/thumbs/21.webp",
          "points": [
            "CD光盘图标"
          ]
        },
        {
          "id": 22,
          "image": "meme-bench/meme/22.webp",
          "thumb": "meme-bench/meme/thumbs/22.webp",
          "points": [
            "从雄心勃勃到心存侥幸"
          ]
        },
        {
          "id": 23,
          "image": "meme-bench/meme/23.webp",
          "thumb": "meme-bench/meme/thumbs/23.webp",
          "points": [
            "解锁看全文"
          ]
        },
        {
          "id": 24,
          "image": "meme-bench/meme/24.webp",
          "thumb": "meme-bench/meme/thumbs/24.webp",
          "points": [
            "＜和＞被看成尖括号"
          ]
        },
        {
          "id": 25,
          "image": "meme-bench/meme/25.webp",
          "thumb": "meme-bench/meme/thumbs/25.webp",
          "points": [
            "疯狂星期四"
          ]
        },
        {
          "id": 26,
          "image": "meme-bench/meme/26.webp",
          "thumb": "meme-bench/meme/thumbs/26.webp",
          "points": [
            "用白猫当雪人"
          ]
        },
        {
          "id": 27,
          "image": "meme-bench/meme/27.webp",
          "thumb": "meme-bench/meme/thumbs/27.webp",
          "points": [
            "2的0次方是1"
          ]
        },
        {
          "id": 28,
          "image": "meme-bench/meme/28.webp",
          "thumb": "meme-bench/meme/thumbs/28.webp",
          "points": [
            "对“乙酰胺”积分"
          ]
        },
        {
          "id": 29,
          "image": "meme-bench/meme/29.webp",
          "thumb": "meme-bench/meme/thumbs/29.webp",
          "points": [
            "这里蛋不是鸡蛋"
          ]
        },
        {
          "id": 30,
          "image": "meme-bench/meme/30.webp",
          "thumb": "meme-bench/meme/thumbs/30.webp",
          "points": [
            "la（拉）do（倒）"
          ]
        }
      ],
      "pointsUrl": "meme-bench/meme-bench.points.json",
      "models": [
        {
          "id": "space-bunny",
          "name": "Space-Bunny",
          "harness": "workbuddy"
        },
        {
          "id": "hy4",
          "name": "Hy4",
          "harness": "workbuddy"
        },
        {
          "id": "deepseek-v4.1-flash-1017",
          "name": "DeepSeek-V4.1-Flash-1017",
          "harness": "workbuddy"
        },
        {
          "id": "hy4-flash",
          "name": "Hy4 flash",
          "harness": "workbuddy"
        },
        {
          "id": "minimax-m3.1-flash",
          "name": "MiniMax-M3.1-Flash",
          "harness": "workbuddy"
        },
        {
          "id": "minimax-m4",
          "name": "MiniMax-M4",
          "harness": "workbuddy"
        },
        {
          "id": "step-5",
          "name": "Step-5",
          "harness": "workbuddy"
        },
        {
          "id": "glm-5.3-flash",
          "name": "GLM-5.3-Flash",
          "harness": "workbuddy"
        },
        {
          "id": "mimo-v2.6-pro",
          "name": "MiMo-V2.6-Pro",
          "harness": "workbuddy"
        },
        {
          "id": "deepseek-v4.1-flash-1214",
          "name": "DeepSeek-V4.1-Flash-1214",
          "harness": "workbuddy"
        },
        {
          "id": "hy4.1-flash",
          "name": "Hy4.1 flash",
          "harness": "workbuddy"
        },
        {
          "id": "kimi-k3.2-flash",
          "name": "Kimi K3.2 Flash",
          "harness": "workbuddy"
        }
      ],
      "scores": {
        "1": {
          "space-bunny": 0,
          "hy4": 0,
          "deepseek-v4.1-flash-1017": 0,
          "hy4-flash": 0,
          "minimax-m3.1-flash": 0,
          "minimax-m4": 0,
          "step-5": 0,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 0,
          "hy4.1-flash": 0,
          "kimi-k3.2-flash": 0
        },
        "2": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 1,
          "minimax-m4": 3,
          "step-5": 1,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "3": {
          "space-bunny": 1,
          "hy4": 0,
          "deepseek-v4.1-flash-1017": 1,
          "hy4-flash": 1,
          "minimax-m3.1-flash": 1,
          "minimax-m4": 1,
          "step-5": 1,
          "glm-5.3-flash": 1,
          "mimo-v2.6-pro": 1,
          "deepseek-v4.1-flash-1214": 1,
          "hy4.1-flash": 1,
          "kimi-k3.2-flash": 3
        },
        "4": {
          "space-bunny": 1,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 3,
          "step-5": 3,
          "glm-5.3-flash": 0,
          "mimo-v2.6-pro": 0,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 1,
          "kimi-k3.2-flash": 3
        },
        "5": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 2,
          "hy4-flash": 2,
          "minimax-m3.1-flash": 2,
          "minimax-m4": 0,
          "step-5": 3,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 2,
          "kimi-k3.2-flash": 3
        },
        "6": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 3,
          "step-5": 3,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "7": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 0,
          "hy4-flash": 0,
          "minimax-m3.1-flash": 0,
          "minimax-m4": 3,
          "step-5": 1,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 1,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 0,
          "kimi-k3.2-flash": 1
        },
        "8": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 3,
          "step-5": 3,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "9": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 3,
          "step-5": 3,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "10": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 1,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 1,
          "minimax-m4": 1,
          "step-5": 1,
          "glm-5.3-flash": 1,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "11": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 0,
          "minimax-m3.1-flash": 1,
          "minimax-m4": 1,
          "step-5": 3,
          "glm-5.3-flash": 1,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "12": {
          "space-bunny": 1,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 3,
          "step-5": 2,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "13": {
          "space-bunny": 0,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 0,
          "minimax-m4": 0,
          "step-5": 0,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "14": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 0,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 3,
          "step-5": 3,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "15": {
          "space-bunny": 1,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 0,
          "minimax-m4": 3,
          "step-5": 0,
          "glm-5.3-flash": 0,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "16": {
          "space-bunny": 1,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 1,
          "minimax-m3.1-flash": 1,
          "minimax-m4": 1,
          "step-5": 0,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 1,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 0,
          "kimi-k3.2-flash": 3
        },
        "17": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 1,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 3,
          "step-5": 3,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "18": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 3,
          "step-5": 3,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "19": {
          "space-bunny": 1,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 0,
          "hy4-flash": 1,
          "minimax-m3.1-flash": 0,
          "minimax-m4": 3,
          "step-5": 0,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 0,
          "kimi-k3.2-flash": 3
        },
        "20": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 3,
          "step-5": 3,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "21": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 3,
          "step-5": 0,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 0,
          "kimi-k3.2-flash": 3
        },
        "22": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 1,
          "minimax-m4": 1,
          "step-5": 3,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "23": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 1,
          "step-5": 3,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "24": {
          "space-bunny": 1,
          "hy4": 1,
          "deepseek-v4.1-flash-1017": 1,
          "hy4-flash": 2,
          "minimax-m3.1-flash": 1,
          "minimax-m4": 1,
          "step-5": 1,
          "glm-5.3-flash": 1,
          "mimo-v2.6-pro": 1,
          "deepseek-v4.1-flash-1214": 1,
          "hy4.1-flash": 1,
          "kimi-k3.2-flash": 1
        },
        "25": {
          "space-bunny": 1,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 1,
          "minimax-m3.1-flash": 1,
          "minimax-m4": 3,
          "step-5": 1,
          "glm-5.3-flash": 1,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 1,
          "kimi-k3.2-flash": 1
        },
        "26": {
          "space-bunny": 0,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 3,
          "step-5": 3,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "27": {
          "space-bunny": 0,
          "hy4": 1,
          "deepseek-v4.1-flash-1017": 1,
          "hy4-flash": 0,
          "minimax-m3.1-flash": 0,
          "minimax-m4": 3,
          "step-5": 1,
          "glm-5.3-flash": 0,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 0,
          "hy4.1-flash": 1,
          "kimi-k3.2-flash": 1
        },
        "28": {
          "space-bunny": 1,
          "hy4": 1,
          "deepseek-v4.1-flash-1017": 1,
          "hy4-flash": 1,
          "minimax-m3.1-flash": 1,
          "minimax-m4": 3,
          "step-5": 0,
          "glm-5.3-flash": 1,
          "mimo-v2.6-pro": 1,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 1,
          "kimi-k3.2-flash": 1
        },
        "29": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 3,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 3,
          "step-5": 0,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        },
        "30": {
          "space-bunny": 3,
          "hy4": 3,
          "deepseek-v4.1-flash-1017": 0,
          "hy4-flash": 3,
          "minimax-m3.1-flash": 3,
          "minimax-m4": 1,
          "step-5": 0,
          "glm-5.3-flash": 3,
          "mimo-v2.6-pro": 3,
          "deepseek-v4.1-flash-1214": 3,
          "hy4.1-flash": 3,
          "kimi-k3.2-flash": 3
        }
      },
      "attempts": {
        "space-bunny": {
          "rawScore": 60,
          "rawMax": 90,
          "finalScore": 30,
          "finalMax": 90,
          "finalRate": 33.33333333333333,
          "minutes": 44,
          "multiplier": 0.5,
          "status": "time_penalty"
        },
        "hy4": {
          "rawScore": 78,
          "rawMax": 90,
          "finalScore": 78,
          "finalMax": 90,
          "finalRate": 86.66666666666667,
          "minutes": 7,
          "multiplier": 1,
          "status": "completed"
        },
        "deepseek-v4.1-flash-1017": {
          "rawScore": 67,
          "rawMax": 90,
          "finalScore": 67,
          "finalMax": 90,
          "finalRate": 74.44444444444444,
          "minutes": 1,
          "multiplier": 1,
          "status": "completed"
        },
        "hy4-flash": {
          "rawScore": 61,
          "rawMax": 90,
          "finalScore": 61,
          "finalMax": 90,
          "finalRate": 67.77777777777779,
          "minutes": 4,
          "multiplier": 1,
          "status": "completed"
        },
        "minimax-m3.1-flash": {
          "rawScore": 53,
          "rawMax": 90,
          "finalScore": 53,
          "finalMax": 90,
          "finalRate": 58.88888888888889,
          "minutes": 35,
          "multiplier": 1,
          "status": "completed"
        },
        "minimax-m4": {
          "rawScore": 65,
          "rawMax": 90,
          "finalScore": 65,
          "finalMax": 90,
          "finalRate": 72.22222222222221,
          "minutes": 7,
          "multiplier": 1,
          "status": "completed"
        },
        "step-5": {
          "rawScore": 48,
          "rawMax": 90,
          "finalScore": 48,
          "finalMax": 90,
          "finalRate": 53.333333333333336,
          "minutes": 2,
          "multiplier": 1,
          "status": "completed"
        },
        "glm-5.3-flash": {
          "rawScore": 69,
          "rawMax": 90,
          "finalScore": 69,
          "finalMax": 90,
          "finalRate": 76.66666666666667,
          "minutes": 15,
          "multiplier": 1,
          "status": "completed"
        },
        "mimo-v2.6-pro": {
          "rawScore": 77,
          "rawMax": 90,
          "finalScore": 77,
          "finalMax": 90,
          "finalRate": 85.55555555555556,
          "minutes": 30,
          "multiplier": 1,
          "status": "completed"
        },
        "deepseek-v4.1-flash-1214": {
          "rawScore": 80,
          "rawMax": 90,
          "finalScore": 80,
          "finalMax": 90,
          "finalRate": 88.88888888888889,
          "minutes": 2,
          "multiplier": 1,
          "status": "completed"
        },
        "hy4.1-flash": {
          "rawScore": 62,
          "rawMax": 90,
          "finalScore": 62,
          "finalMax": 90,
          "finalRate": 68.88888888888889,
          "minutes": 2,
          "multiplier": 1,
          "status": "completed"
        },
        "kimi-k3.2-flash": {
          "rawScore": 77,
          "rawMax": 90,
          "finalScore": 77,
          "finalMax": 90,
          "finalRate": 85.55555555555556,
          "minutes": 2,
          "multiplier": 1,
          "status": "completed"
        }
      },
      "scoresUrl": "meme-bench/meme-bench.scores.json"
    }
  ]
};
