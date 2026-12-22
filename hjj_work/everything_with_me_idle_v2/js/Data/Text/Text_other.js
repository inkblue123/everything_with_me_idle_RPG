import { add_text_object } from './Text_class.js';

//生活技能的名称文本
function live_skill_name(texts) {
    let id;

    id = 'logging';
    add_text_object(texts, id);
    texts[id].live_skill_name = '伐木';
    id = 'fishing';
    add_text_object(texts, id);
    texts[id].live_skill_name = '钓鱼';
    id = 'mining';
    add_text_object(texts, id);
    texts[id].live_skill_name = '挖矿';
    id = 'collect';
    add_text_object(texts, id);
    texts[id].live_skill_name = '采集';
    id = 'diving';
    add_text_object(texts, id);
    texts[id].live_skill_name = '潜水';
    id = 'archaeology';
    add_text_object(texts, id);
    texts[id].live_skill_name = '考古';
    id = 'exploration';
    add_text_object(texts, id);
    texts[id].live_skill_name = '探索';

    id = 'synthesis';
    add_text_object(texts, id);
    texts[id].live_skill_name = '合成制造';
    id = 'cooking';
    add_text_object(texts, id);
    texts[id].live_skill_name = '烹饪';
    id = 'forging';
    add_text_object(texts, id);
    texts[id].live_skill_name = '锻造';
    id = 'elixir_alchemy';
    add_text_object(texts, id);
    texts[id].live_skill_name = '炼丹';
    id = 'herbal_bath';
    add_text_object(texts, id);
    texts[id].live_skill_name = '药浴';
    id = 'engrave';
    add_text_object(texts, id);
    texts[id].live_skill_name = '雕刻';
    id = 'alchemy';
    add_text_object(texts, id);
    texts[id].live_skill_name = '炼金术';
}
//原料处理类生活技能中配方的工作环境名称文本
function work_bench_name(texts) {
    let id;

    id = 'carpentry_bench';
    add_text_object(texts, id);
    texts[id].work_bench_name = '工作台';
    texts[id].work_bench_desc = new Array();
    texts[id].work_bench_desc[0] = '0级工作台描述，实际上不应该看到这个';
    texts[id].work_bench_desc[1] = '空手进行合成制造，仅能处理最基础的配方';
    texts[id].work_bench_desc[2] = '一张桌子，可以在上面处理简单的配方';
    texts[id].work_bench_desc[3] = '拥有一些便于合成制造的工具的基础工作台';
    id = 'disassembly_tool';
    add_text_object(texts, id);
    texts[id].work_bench_name = '拆解工具';
    texts[id].work_bench_desc = new Array();
    texts[id].work_bench_desc[0] = '0级拆解工具描述，实际上不应该看到这个';
    texts[id].work_bench_desc[1] = '空手进行配方拆解，仅能处理最基础的物品';
    texts[id].work_bench_desc[2] = '2级拆解工具描述';

    //烹饪技能的工作环境（Enum_live_plan.js 的 all_COK_work_bench）
    //工作台的等级描述 work_bench_desc 目前只有合成制造的升级界面在用，烹饪侧不读，故暂不设置
    id = 'bonfire';
    add_text_object(texts, id);
    texts[id].work_bench_name = '篝火';
    id = 'drying_device';
    add_text_object(texts, id);
    texts[id].work_bench_name = '晾晒装置';
    id = 'seasoning_tool';
    add_text_object(texts, id);
    texts[id].work_bench_name = '调味工具';
    id = 'furnace';
    add_text_object(texts, id);
    texts[id].work_bench_name = '熔炉';
    texts[id].work_bench_desc = ['', '将矿石冶炼成金属锭，也能加热锻造用的金属。'];
    id = 'smithing_bench';
    add_text_object(texts, id);
    texts[id].work_bench_name = '铁匠工作台';
    texts[id].work_bench_desc = ['', '配合熔炉，将金属锭锻造成工具。'];
}
//初始化文本数据库中没有明确分类的文本
function init_Text_other(texts) {
    //生活技能的名称文本
    live_skill_name(texts);
    //原料处理类生活技能中配方的工作环境名称文本
    work_bench_name(texts);
}

export { init_Text_other };
