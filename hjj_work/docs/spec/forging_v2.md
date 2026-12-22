# V2 锻造

静态布局和按键绑定集中在 Dom/Live_plan/Material_handling/forging.js，使用独立的 forging.css。运行逻辑由 Live_plan_manage.forging_manage 管理，位于 GameRun/live_plan/Material_handling/forging/。测试时用“逐渐解锁生活技能”打开锻造。

锻造成品 FRG_FF 合并冶炼与工具，燃料栏显示本批需求、自动投入和预计剩余。配方筛选 FRG_FL 可按需求或产物查找，在结果页 FRG_FM 直接锻造。工作环境详情 FRG_EN 按地点显示 1 级熔炉与铁匠工作台。锻炉燃料详情 FRG_FD 支持手动投入和按地点调速，默认每现实秒损耗 1 点，可调至 0～10 点。

炼铁每份耗 30 点，铁镐每份耗 10 点。先用炉内余量，再按燃料值降序取不超需求的专用燃料，最后补一件超额最小的燃料。压制炭块 40 点、柳木柴 8 点，均可合成。普通可燃物仅供手动投入。3 含铁岩石出 1 铁锭，2 富铁矿石出 2 铁锭，2 铁锭和 1 橡树原木出 1 把普通铁镐。
