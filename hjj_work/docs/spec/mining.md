# spec/mining.md — 生活技能：挖矿（现状）

> 本页只描述**已经存在**的东西（`AGENTS.md` §8.2）。待办见 `docs/roadmap.md` #10；设计与取舍见 `docs/plan/mining.md`、ADR-0001 / ADR-0002。
> 上位文档：`docs/SPEC.md` §5；术语见 `docs/glossary.md`。

## 1. 一句话

挖矿是「探索采集」类生活技能，站位序第 3 位（伐木 / 钓鱼 / **挖矿** / 采集 / 潜水 / 考古 / 探索）。玩家在矿点敲矿层，敲碎后按矿层等级结算掉落。

## 2. 入口与解锁

- 地点能不能挖，看 `places[id].live_plan_flag[2]`（`set_new_place()` 里就是按这个位判的）。
- 解锁标记是 `GS_unlock_MIN`，两条来源：铁匠铺的力量测试迷你事件（通过后发 `iron_pickaxe`）、支线 `study_mining` 的完成条件。
- **空手可挖**，镐子只是效率件，不作准入（ADR-0002）。

## 3. 数据层

| 矿层 id | 名称 | 等级档位 |
|---|---|---|
| `gravel_layer` | 碎石岩层 | 3 档，权重 70 / 20 / 10 |
| `hard_stratum` | 坚硬山岩 | 3 档，权重 70 / 20 / 10 |
| `iron_stratum` | 铁矿山石 | 3 档，权重 50 / 30 / 20 |
| `cold_rock_layer` | 硬冷岩层 | 3 档，权重 50 / 30 / 20 |

- 类定义在 `Data/Enemy/Enemy_class.js` 的 `E_ore`，实例在 `Data/Enemy/Enemy_ore.js`。每档等级用 `set_reward_level_attr(level, 血量补正, 防御补正, …)` 改属性、用 `set_reward_level_item_array(level, 掉率%)` 挂掉落队列。
- 地点挂矿：`Data/Place/Place_class.js` 的 `set_mining_ore(id, chance)`（矿点权重）与 `set_mining_data(reborn_time)`（地点复活时间）。
- 掉落结算：逐队列判定；掉率 >100% 时拆成「必掉 ⌊chance/100⌋ 次 + 余数再判一次」；装备类额外记录 `equip_rarity`；同 id 结果去重合并数量（`get_drop_reward()`）。

## 4. 运行层

主文件 `js/GameRun/live_plan/Explore_collection/mining.js`，导出 `Mining_manage`，挂在 `live_plan_manage.mining_manage`（建对象 / 存档 / 读档 / 每帧派发都在 `live_plan_manage.js`）。

- **目标对象** `Ore_manage`：`id / statu / level / death_time / health_max / health_point / defense / MIN_energy`。`reborn_ore(id)` 先随机等级，再按等级补正生命、精力消耗、防御。
- **6 状态机** `MIN_status`：`NO_MIN`（没在挖）/ `ENERGY_MIN`（挖且精力足）/ `NO_ENERGY_MIN`（挖且精力不足）/ `REST_MIN`（精力耗尽，原地休息）/ `R_ORE_NO_MIN`（没挖且矿在重生）/ `R_ORE_MIN`（挖且矿在重生）。
- **每帧入口** `updata_live_plan_data()`；**画面入口** `updata_live_plan_div()`；切回挖矿页走 `init_live_plan_game_div()`。
- **暂停期间的复活**由 `GameRun/run_manage.js` 的 `reborn_mining_ore_timing_func()` 每游戏分钟（现实约 1 秒）调一次 `ore_death_reborn()` —— 玩家停手或去别的地方，矿也会按游戏时间照常复活。
- **一次挖掘** `ore_live_mining()`：攻速到点 → `use_energy_point()` 扣精力（不够则转 `REST_MIN`）→ `get_MIN_damage()` → `attack_ore()` → 飘伤害数字 → 记 `mining_behavior.MIN_damage` → 矿死了就 `get_drop_reward()` 逐件 `Player_get_item()` → `reset_round()`。

## 5. 数值通道

| 属性 id | 含义 | 通道 |
|---|---|---|
| `MIN_attack` | 基础挖矿力 | 基础值 |
| `MIN_damage_add` | 挖矿伤害直接加算 | 第 2 参数（加算），铁镐 +3 |
| `MIN_damage_<武器子类>` | 按武器子类的伤害增幅 | 第 3 参数（百分比乘算） |
| `end_MIN_attack_ratio` | 最终伤害乘区 | 第 5 参数 |
| `MIN_interval` / `MIN_speed` / `MIN_speed_<武器子类>` / `end_MIN_speed` | 攻击间隔与攻速 | `calculate_speed_attr()` |
| `MIN_critical_chance` / `MIN_critical_damage` | 暴击率 / 暴击伤害 | 暴击伤害按 `× critical_damage * 0.01` |

- 挖矿力 = `calculate_num_attr(MIN_attack, attack_add, damage_add, 0, end_MIN_attack_ratio)`；暴击命中后再乘伤害倍率（`get_MIN_damage()`）。
- 铁镐 `iron_pickaxe` 走的是**直接加算**通道：基础 3，装备后 6；不该用百分比通道（1 点只值 3%，见 `plan/mining.md` M5）。
- 属性名文本在 `Data/Text/Text_attr.js` 的 `init_no_normal_attr_name_mining()`。

## 6. 界面

构建在 `Dom/Live_plan/Explore_collection/mining.js`，样式在 `css/live_plan/Explore_collection/mining.css`。

| 控件 id | 用途 |
|---|---|
| `ore_head` | 矿石名 / 「正在寻找新矿」/「没有目标」，靠 `dataset.statu` 防重绘 |
| `ore_blood_bar` | 矿石血条 |
| `ore_blood_number` | 血条上的「当前 / 上限」数字 |
| `MIN_D_bar` | 玩家攻击进度条（只在真挖矿时推进） |
| `MIN_MR_bar` | 矿石复活进度条（地点级计时） |
| `MIN_S_button` / `MIN_E_button` | 开始 / 停止挖矿，按是否在挖切显隐 |
| `MIN_replace_button` | 更换目标；等待新矿时 `disabled` 且文案变「正在寻找新矿」 |
| `MIN_drop_table_value_div` | 掉落物预览 |

- **唯一渲染入口** `refresh_mining_panel()`：三态渲染（当前地点不能挖 / 矿活着 / 等新矿）+ 开始-停止切显隐 + 攻击条归零/推进。所有入口统一「先 `settle_ore_state()`，再 `refresh_mining_panel()`」。
- `#MIN_MR_bar` 在「暂停且矿在等复活」时加 `transition: width 1s linear`，把每秒一跳的定时刷新补成连续推进；逐帧刷新的场景（正在挖 / 排队）保持 `transition: none`，否则追不上目标值。
- 伤害飘字 `show_damage_number()`：在 `#ore_head` 内插 `.MIN_damage_number`，横向随机 ±25px 错开，0.8 秒上浮淡出后移除节点。

## 7. 复活与换目标规则（M7 定案）

| 决策 | 结论 |
|---|---|
| 换目标的锁 | 每个地点各自独立，走到别的矿点能挖那边的矿 |
| 等待期间的时间 | 按游戏时间照走，离开地点也继续 |
| 等待期间点「开始挖矿」 | 可点，进等待界面；新矿出现后自动开挖（排队） |
| 换目标的代价 | 只有时间（`MIN_reborn_time`），不加资源 / 次数 / 确认 |
| 读档 | 地点不修，仍回村庄；只保证矿石状态（id / 等级 / 血量 或 死亡时间）不丢 |

## 8. 洞内地图

`Data/Map/map.js` 的 `init_backhill_cave_map()`，区域 `backhill_cave`，画布 770×550。

- 节点 5 个：`cave_inlet`(470,140) / `karst_cave`(70,140) / `alp_cave_inlet`(470,430) / `forest_edge`(670,140) / `forest_core`(670,430)。
- 连线 3 条：`cave_inlet → karst_cave`、`cave_inlet → forest_edge`、`alp_cave_inlet → forest_core`。
- 后两个节点属 `village_backhill` 区域，必须登记进洞内地图，否则站在洞里没有「回后山」的按钮。同一地点出现在两张区域图上是现有惯例，不是重复登记。

## 9. 存档

`live_plan_save.mining_save` = `Mining_manage.save_mining_manage()`，字段四个：`now_time` / `MIN_place_ores` / `now_MIN_status` / `now_place`。

- `MIN_place_ores` 是「地点 → 当前矿石」的缓存，矿石只有两种形态：活着存 `statu / id / level / health_point`（防御、生命上限、精力消耗由 id + level 重算）；死了存 `death_time`（复活进度靠它算）。
- 复活计时用**游戏内时间**：`death_time` 是一个游戏时间戳，存档只存这个戳，读档后拿当前游戏时间跟它比。所以关掉游戏的那段时间不计入（游戏时间本身不前进），而"停止挖矿 / 去别的地点"期间照常计时。

## 10. 验证现状

- 有脚本覆盖：`import_smoke.mjs`（模块图）、`data_check/check.mjs`（物品 / 文本 / 分类）、`buff_check/run_check_real.mjs`（属性派生链路）。
- 无脚本覆盖，只能进游戏手点：6 状态机的路径、飘字动画、进度条补间、地图节点渲染。
- 2026-10-23 的验收记录见 `docs/archive/roadmap_done.md`。

## 11. 已知限制

1. **挖矿经验没通**：`Data/Enum/Enum_skill_exp.js` 没有 `mining_times` 映射，`mining_mastery` 也没有 `exp_source`，所以挖多少块都不升级（roadmap #10 M3）。
2. **位序 bug**：`mining.js` 的 `updata_player_data()` 里读的是 `live_plan_flag[0]`（伐木位）而不是 `[2]`。该分支后面没有代码，今天没有行为差异，属于防坑修正（roadmap #10 M4）。
3. **空壳控件**：「挖矿消耗品」「辅助技能」两行 DOM 仍在、控件还是空壳，运行层没接；把它们藏起来属于 M4 的活，**目前还没做**（roadmap #10 M4）。
4. 矿石没有下游配方（只能堆包）；矿层只有 4 种；矿石稀有度不展示给玩家。
