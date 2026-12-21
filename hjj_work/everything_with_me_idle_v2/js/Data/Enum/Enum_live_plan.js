import { add_Enum_Array, add_Enum_Object } from './Enum_class.js';
//初始化枚举库中与生活技能相关的内容
function init_Enum_live_plan(enums) {
    //探索采集类生活技能
    init_live_plan_explore(enums);
    //原料处理类生活技能
    init_live_plan_process(enums);
    //原料处理类生活技能的工作环境枚举
    init_live_plan_work_bench(enums);
}

//探索采集类生活技能
function init_live_plan_explore(enums) {
    let id;

    //所有探索采集类生活技能
    id = 'live_plan_explore_skill';
    add_Enum_Array(enums, id);
    enums[id] = [
        'logging', //伐木
        'fishing', //钓鱼
        'mining', //挖矿
        'collect', //采集
        'diving', //潜水
        'archaeology', //考古
        'exploration', //探索
    ];
    //所有探索采集类生活技能的简称
    id = 'live_plan_explore_skill_min';
    add_Enum_Object(enums, id);
    enums[id] = {
        LGI: 'logging', //伐木
        FIS: 'fishing', //钓鱼
        MIN: 'mining', //挖矿
        CLT: 'collect', //采集
        DIV: 'diving', //潜水
        ACL: 'archaeology', //考古
        ELT: 'exploration', //探索
    };
}
//原料处理类生活技能
function init_live_plan_process(enums) {
    let id;
    //所有原料处理类生活技能
    id = 'live_plan_process_skill';
    add_Enum_Array(enums, id);
    enums[id] = [
        'synthesis', //合成制造
        'cooking', //烹饪
        'forging', //锻造
        'elixir_alchemy', //炼丹
        'herbal_bath', //药浴
        'engrave', //雕刻
        'alchemy', //炼金术
    ];
    //所有原料处理类生活技能的简称
    id = 'live_plan_process_skill_min';
    add_Enum_Object(enums, id);
    enums[id] = {
        SYN: 'synthesis', //合成制造
        COK: 'cooking', //烹饪
        FRG: 'forging', //锻造
        EXA: 'elixir_alchemy', //炼丹
        HBB: 'herbal_bath', //药浴
        EGV: 'engrave', //雕刻
        ACM: 'alchemy', //炼金术
    };
    //所有原料处理类生活技能的子功能的id
    id = 'live_plan_process_son_skill_min';
    add_Enum_Object(enums, id);
    enums[id] = {
        SYN_MK: 'synthesis', //合成制造-制造
        SYN_FL: 'synthesis', //合成制造-配方筛选
        SYN_RS: 'synthesis', //合成制造-配方研究
        SYN_EN: 'synthesis', //合成制造-工作环境详情
        COK_CD: 'cooking', //烹饪-烹饪菜品
        COK_MD: 'cooking', //烹饪-制作干制品
        COK_MS: 'cooking', //烹饪-制作调味品
        COK_DS: 'cooking', //烹饪-菜品调味
        COK_EN: 'cooking', //烹饪-工作环境详情
        FRG_SO: 'forging', //冶炼矿锭
        FRG_FF: 'forging', //锻造成品
        FRG_EN: 'forging', //工作环境详情
        // EXA: 'elixir_alchemy', //炼丹
        // HBB: 'herbal_bath', //药浴
        // EGV: 'engrave', //雕刻
        // ACM: 'alchemy', //炼金术
    };
}

function init_live_plan_work_bench(enums) {
    let id;

    //所有工作环境
    id = 'all_work_bench';
    add_Enum_Object(enums, id);
    //该内容在Data.js里自动更新

    //合成制造技能的所有工作环境
    id = 'all_SYN_work_bench';
    add_Enum_Array(enums, id);
    enums[id] = ['carpentry_bench', 'disassembly_tool'];

    //烹饪技能的所有工作环境
    id = 'all_COK_work_bench';
    add_Enum_Array(enums, id);
    enums[id] = ['bonfire', 'drying_device', 'seasoning_tool'];

    //锻造技能的所有工作环境
    id = 'all_FRG_work_bench';
    add_Enum_Array(enums, id);
    enums[id] = ['furnace', 'smithing_bench'];
    //炼丹技能的所有工作环境
    id = 'all_EXA_work_bench';
    add_Enum_Array(enums, id);
    //药浴技能的所有工作环境
    id = 'all_HBB_work_bench';
    add_Enum_Array(enums, id);
    //雕刻技能的所有工作环境
    id = 'all_EGV_work_bench';
    add_Enum_Array(enums, id);
    //炼金术技能的所有工作环境
    id = 'all_ACM_work_bench';
    add_Enum_Array(enums, id);
}
export { init_Enum_live_plan };
