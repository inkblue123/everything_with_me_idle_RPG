# AGENTS.md — 项目协作规则（对 AI 及开发者）

> 本文件是**纯规范层**，用于约束「AI 如何在本项目里工作」，**不参与运行、不被 import、不影响任何代码逻辑**。
> 请 AI 在开始任何任务前完整阅读本文件，并严格遵守。

## 0. 最重要的铁律：现有代码是"基线"

**现有代码（`everything_with_me_idle/` 下的所有 .js / .html / .css）一律视为"基线（baseline）"，是只读的。**

除非用户**明确点名**某个具体文件并要求修改，否则 AI 被禁止：
- ❌ 重构、重命名、重新组织任何现有函数 / 类 / 变量
- ❌ 格式化 / 美化现有代码（调整空格、换行、命名风格）
- ❌ "顺手修复"、"顺手优化"、"顺手删掉没用代码"——哪怕看起来很明显
- ❌ 移动文件、合并文件、拆分文件

**允许的读操作（Always OK）：** 读取任何文件来理解游戏逻辑、数据结构、存档格式。**读，永远没问题；改，必须有用户点名。**

## 1. 修改代码前必须"先计划，再动手"

任何时候要新增 / 修改代码，AI 必须遵循以下流程，**未经用户确认不得落地**：

1. **读**：先读懂相关文件，明确现状。
2. **计划**：说明「要动哪些文件、每个文件改什么、为什么、会影响哪些地方」。用中文，列出文件路径清单。
3. **确认**：把计划交给用户，**等待用户明确同意**后才开始写代码。
4. **最小改动**：只改计划里列出的文件；不顺手碰其他任何东西。
5. **完成后说明**：汇报改了哪些文件、每处改了什么，方便用户回滚。

> 例外：用户明确说的「直接做 / 帮我改 / 去实现」，视为已确认，但仍需遵守"最小改动"原则。

### 沿用现有实现风格

- 开发或修改功能前，先阅读用户指定的参考接口和代码。未指定时，主动查找同系统中最相近的实现，沿用其职责划分、命名、调用接口和代码组织方式。
- 界面参照同类子功能分区。沿用项目的 `make_…_div` 创建布局、`set_…_button` 绑定交互的分工，优先使用已有 DOM 工具。各区内部单独布局，避免一个区域的内容变化挤占其他区域。
- 已有接口能满足需求时直接复用。确实需要偏离现有写法时，说明具体原因和影响。

### 布局样式规则：gap 与 outline（必须确认）

游戏的界面布局遵守「父布局加 `gap`，子布局加 `outline`」的总体设定：

- **父容器（flex / grid）**：如果其直接子元素之间需要视觉分隔，父容器应加 `gap`（通常是 `gap: 2px`）。否则子元素紧贴时，相邻的 `outline` 会叠加成 2 倍厚的边框。
- **子元素**：需要形成可见边框盒的元素才加 `outline`；纯布局包裹层（只做分块定位、不直接承载内容）一般不加。

**今后 AI 只要涉及「容器 / 布局样式」的调整（新增或修改容器、改 flex/grid、动 gap/outline），都必须把下面两个问题明确问用户、等确认后再动手：**
1. 该容器要不要加 `gap`？加多少？
2. 该容器要不要加 `outline`？

不确定时宁可多问，不要擅自决定。这条优先级高于「最小改动」里"不顺手碰"的约束——它是专门针对布局样式的确认要求。

### CSS 样式规则：尽量不使用选择器（新增 / 修改时）

游戏项目目前的样式绝大多数都是**单纯的 id / class**，只有少数的选择器（如 `#a > *`、`.b .c`）。为保持一致，**AI 在新增 / 修改 CSS 样式时，默认尽量不使用选择器**，优先用单纯的 id / class 实现。

但有些样式需求用选择器会简单很多（例如更通用、代码量更少、或能覆盖多个同类元素）。**当 AI 判断某需求用选择器明显更简单时，必须把两种方案（用选择器 / 不用选择器）都写清楚给用户，由用户决定选择哪种**，不得擅自采用选择器方案。

此规则只约束**新增 / 修改**的样式，不要求回头清理存量代码里已有的选择器。

### 函数调用风格：不要在一行里链式调用两层「取用函数」

项目里常见「先取对象、再调它的方法」的写法，例如 `run_manage.js`：

```js
let place_manage = global.get_place_manage();
place_manage.updata_now_place_condition_event();
```

**AI 新增 / 修改代码时不要写成一行里套两层调用**，例如 ❌ `global.get_buff_manage().run_buff_scheduler();`，应写成：

```js
let buff_manage = global.get_buff_manage();
buff_manage.run_buff_scheduler();
```

- 同一个函数里要调多次时，变量**只声明一次**（放在函数体靠前处），后面复用。
- 这条只约束**新增 / 修改**的代码，**不要求**回头清理存量写法。
- 存量已知的例外（暂不改）：`js/Function/control_function.js` 里两处 `global.get_global_flag_manage().get_flag(...)`。

## 2. 新增功能优先"添加新文件"，而不是"改动旧文件"

只要条件允许，新功能应优先：
- **新增**数据文件（如 `js/Data/...`）、新增管理类文件，而不是塞进已有大文件里。
- 在 `docs/SPEC.md` 里**先写清楚这个功能的目标、范围、验收标准**（行为描述），再实现。

## 3. 何时更新本规范与 SPEC

- 当现有代码发生结构性变化（新增了系统、改了存档结构）时，应同步在 `docs/SPEC.md` 里更新对应描述。
- `docs/SPEC.md` 是"现状说明书"，只描述**已经存在**的东西；未实现的功能写进 `docs/roadmap.md`。

## 4. 技术背景（帮助理解项目）

- 纯前端 **Vanilla JavaScript ES Module**（`<script type="module">`），无框架、无构建依赖（`dist/`、`node_modules/` 为生成物，勿手动改）。
- 入口：`everything_with_me_idle/html/index.html` → `js/main.js`。
- 游戏主体分三大块：**Data（数据/静态库）、GameRun（运行逻辑）、Player（玩家状态）、Dom（界面）**。
- 游戏循环：`run_manage.js` 的 `game_loop()` 用 `setTimeout` 驱动，每帧依次"更新数据 → 更新画面 → 定时任务"。
- 存档：`localStorage` 存 `v0.1` 键，JSON 序列化后 base64 编码。

## 5. 给 AI 的提问 / 汇报格式要求

- 回答用户问题时，中文优先（用户习惯中文）。
- 涉及"我要改代码"时，务必先给出**文件路径 + 改动内容**的计划清单。
- 不确定要不要改时，宁可多问一句，也不要擅自动代码。
- **提问优先用可点选项**：要让用户做选择时，默认调用 `ask_user_question` 把问题放进对话框（推荐项放第一位并标「（推荐）」，能点就别让人打字），只有确实无法枚举的开放问题才用纯文字提问。`grilling` 访谈里是"文字轮次 + 可点选项"双轨：文字轮次给状态机记账，选项给用户点，点完再用 `grill_answer` 把选择记回本轮。

## 6. 版本控制

仓库根目录是 **`hjj_work/`**，不是工作区根目录 `everything_with_me_idle_RPG-main/`。`git` 只向上查找仓库，所以站在工作区根目录跑 `git log` 会报"不是仓库"——那不代表没有版本控制。

**铁律：AI 只改文件，git 的写操作一律由用户执行。**
`git add` / `commit` / `amend` / `reset` / `checkout` / `stash` / `push` 等全部归用户——AI 不提交、不回滚、不建分支、不改写历史。

AI 改完文件后的正确收尾是**汇报清单**，不是提交：

1. 列出改了哪些文件、每处改了什么（新建的单独标出）；
2. 工作区还剩哪些未提交改动，哪些是本轮产生的、哪些是存量；
3. 可给一条建议的提交信息供参考，但用不用由用户决定。

用户会先复核改动，再由自己 `git add` / `git commit`。

- 只读的 git 查询（`git log` / `git show` / `git diff`）可用于取证，但需要用户批准沙箱提权，**批准一次只能执行一次**。
- 仓库已经存在，**不要再建议 `git init`**；新建仓库同样属于写操作，归用户。

## 7. 验证脚本（改动游戏逻辑后应当跑）

`_devtools/` 下有一套**零依赖**的验证脚本。它**不属于游戏本体**（在 `everything_with_me_idle/` 之外，不参与运行、不被任何游戏代码 import），存在的目的是在没有浏览器的条件下验证不该靠肉眼确认的逻辑：

```
node _devtools/buff_check/import_smoke.mjs     # 真实模块图冒烟：全仓 189 个 .js 逐个 import，抓断裂的 import / 导出
node _devtools/buff_check/run_check.mjs        # buff 系统回归：138 条断言（用桩测纯逻辑）
node _devtools/buff_check/run_check_real.mjs   # 真实运行时接缝：53 条断言（真实属性 / 真实钳制 / 真实属性派生链路）
node _devtools/data_check/check.mjs            # 数据完整性：物品 / 文本 / 分类 / 配方 / 工作台 逐条体检
node _devtools/dish_check/run_check.mjs        # 菜品 / 调料 get_buff 接通验证：67 条断言（真实属性 + 真实 buff 容器）
node _devtools/formula_check/run_check.mjs     # 配方列表产物提示：8 条断言（DOM 桩，白板口径 + 工作环境产物只打日志）
node _devtools/formula_check/auto_know_unlock_check.mjs  # 配方集齐材料自动解锁：17 条断言（真实数据层 + 假图鉴/假日志）
node _devtools/event_check/run_check.mjs       # 事件系统：50 条断言（属性按钮条件 / leave 不完成 / 正常完成 / 支线状态条件 / 铁匠铺事件接线）
```

退出码 `0` = 全通过，`1` = 有问题。

**改过 `js/Player/Player_buff.js`、`js/Data/Buff/`、`js/Data/Text/Text_buff.js` 之后，前三个都跑一遍。**

**改过 `js/Data/` 下的物品 / 配方 / 文本数据之后，跑 `data_check/check.mjs`。** 它的**【红】硬错误**（引用断裂、缺必配文本、字段非法）必须修；**【黄】完成度清单**是待办清单，不影响退出码。

**改过消耗品效果结算或 buff 施加入口（`js/GameRun/consumable_manage.js`、`js/GameRun/buff_manage.js`）之后，跑 `dish_check/run_check.mjs`，再加前三个。**

**改过配方列表的产物提示（`js/Function/Dom_function.js` 的 `add_formula_product_tooltip`、`COK_function.js` / `SYN_function.js` 的列表行）之后，跑 `formula_check/run_check.mjs`。**

**改过配方解锁逻辑（`js/Player/Player_formula.js`、`Formula` 的 `auto_know_unlock_flag` / `initial_flag` 数据）之后，跑 `formula_check/auto_know_unlock_check.mjs`，再加 `data_check/check.mjs`。**

**改过事件系统（`js/Data/Game_event/`、`js/GameRun/game_event/`）或支线完成条件之后，跑 `event_check/run_check.mjs`，再加 `data_check/check.mjs`。**

⚠️ **通过不等于没问题**：这些脚本**不覆盖 DOM/CSS 与存档读档**，也跑不了完整的 `global.init()` / `player.init()`（那需要界面已建好）。`run_check.mjs` 用的是桩，`run_check_real.mjs` 只初始化 buff 链条需要的真实部件。覆盖范围、白名单机制、以及写用例时的帧序约定，见 `_devtools/README.md`。

前提：Node ≥ 22.7（游戏源码是 `.js` 且仓内无 `package.json`，靠 Node 的模块语法自动识别当 ESM 跑；本机 v24.18 实测可用）。

## 8. 文档收尾清单（功能完成 / 告一段落时必做）

文档会越写越多，"一次性总结"治不住；根治靠下面四条，**每次功能完成都要执行**。文档入口是 `docs/README.md`。

### 8.1 做完一个功能，按顺序做四件事

1. 从 `docs/roadmap.md` **删掉**该条目；
2. 在 `docs/SPEC.md` 补写"**现在是什么样**"（行为、数据结构、接口、已知副作用）——**不写历史过程**；
3. 若有计划文档：结论压缩成 SPEC 的几句，原文移入 `docs/archive/`，并在文件头加"已归档、不再更新"；
4. 在 `docs/archive/roadmap_done.md` 记一行（条目 / 完成日期 / 验收结论 / 证据位置），并更新 `docs/README.md` 的"当前状态速览"。

### 8.2 一份事实只写一处

| 内容 | 唯一落点 |
|---|---|
| 现状（已存在的东西） | `docs/SPEC.md`（大了拆 `docs/spec/<系统>.md`） |
| 待办（还没做） | `docs/roadmap.md` |
| 历史（设计过程、实施记录、决策理由） | `docs/archive/`（只读） |
| 玩家可见的改动 | `everything_with_me_idle/Version.txt`（一句话，不写实现细节） |

其他地方**只写链接**，不复制内容。发现同一事实写在两处时，删掉较弱的那份。

### 8.3 长度预算（超了就拆，不靠压缩）

- `docs/README.md` ≤ **80** 行
- `docs/roadmap.md` ≤ **120** 行
- `docs/SPEC.md` ≤ **400** 行；超了把某个系统拆到 `docs/spec/<系统>.md`（每页 ≤ **150** 行），SPEC 只留一行链接
- 单个系统的计划文档在实施完成后 **30 天内**归档，不得长期留在 `docs/` 根目录

### 8.4 新开一个系统时的路径约定

- 待办 → `docs/roadmap.md` 加一条（目标 / 范围 / 验收标准）
- 设计拆解（**预期跨 3 个以上文件才需要**）→ `docs/plan/<系统>.md`；简单改动不建计划文档
- 完工 → `docs/spec/<系统>.md`（或 SPEC 一节）+ 计划文档进 `docs/archive/`

> 取向：**允许文件变多，不允许单份变长**；文件多靠 `docs/README.md` 索引兜住。
