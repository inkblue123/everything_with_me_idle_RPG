import { add_Enum_Array, add_Enum_Object } from './Enum_class.js';
//初始化枚举库中与物品相关的内容
function init_Enum_item(enums) {
    //物品类型枚举
    init_item_type(enums);
    //商店涉及到的物品类型
    init_store_item_type(enums);
    //以“任意**”为名的物品小类集合
    init_item_all_type(enums);
    //锻炉手动投入的其他可燃物
    init_other_fuel_value(enums);
}
//枚举类中涉及到物品类型的部分
function init_item_type(enums) {
    let id;
    //物品可能的大类
    id = 'Item_main_type';
    add_Enum_Array(enums, id);
    enums[id] = [
        'equipment', //武器装备
        'consumable', //可使用物品
        'material', //材料
    ];
    //每个大类中具体有哪些小类的枚举在Data.js中初始化
    //物品可能的所有小类
    id = 'Item_secon_type';
    add_Enum_Array(enums, id);

    //装备大类中可能的小类
    id = 'Equipment_secon_type';
    add_Enum_Array(enums, id);
    //消耗品大类中可能的小类
    id = 'Consumable_secon_type';
    add_Enum_Array(enums, id);
    //材料大类中可能的小类
    id = 'Material_secon_type';
    add_Enum_Array(enums, id);

    //所有小类的排序
    id = 'secon_type_sort';
    add_Enum_Object(enums, id);
    enums[id] = {
        //装备大类
        //近战武器
        dagger: 1, //匕首
        sword: 2, //剑
        battle_axe: 3, //战斧
        long_handled: 4, //长柄武器
        gloves: 10, //拳套
        sticks: 11, //棍棒
        hammers: 12, //大锤
        whips: 13, //鞭子
        //远程武器
        bow: 20, //弓
        crossbow: 21, //弩炮
        hand_gun: 22, //手弩
        spray_gun: 23, //喷枪
        boomerang: 24, //回旋武器
        throw: 25, //投掷工具
        //魔法武器
        putmagic_core: 30, //施法核心
        zhenfa_core: 31, //阵法核心
        magic_core: 32, //法术核心
        spread_core: 33, //扩散核心
        summon_core: 34, //召唤核心
        //防具
        helmet: 40, //头盔
        chest_armor: 41, //胸甲
        leg_armor: 42, //腿甲
        shoes: 43, //鞋子
        //副手
        shield: 50, //盾牌
        //饰品
        ornament: 60, //饰品
        //工具
        logging_tool: 70, //伐木工具
        fishing_tool: 71, //钓鱼工具
        mining_tool: 72, //挖矿工具
        collect_tool: 73, //采集工具
        diving_tool: 74, //潜水工具
        archaeology_tool: 75, //考古工具
        exploration_tool: 76, //探索工具

        //消耗品大类
        ingredient: 101, //食材
        food: 102, //食品
        dry_product: 103, //干制品
        crude_drug: 110, //药材
        potion: 111, //药水
        elixir: 112, //丹药
        arrow: 120, //箭矢
        bolt: 121, //弩箭
        spray_gun_bullet: 122, //喷枪弹药
        throwable: 123, //可投掷弹药
        magic_core_bullet: 130, //法术核心弹药
        fuel: 140, //燃料
        bait: 141, //鱼饵
        treasure_chest: 150, //宝箱
        ordinary_coin: 160, //钱币
        book: 170, //书

        //材料大类
        ordinary_wood: 201, //凡木
        spirit_wood: 202, //灵木
        woodchip: 203, //凡木
        spirit_grass: 210, //灵草
        ordinary_mushroom: 220, //普通蘑菇
        rare_mushroom: 221, //稀有蘑菇
        aquatic: 230, //水产
        fur: 240, //毛皮
        leather: 241, //皮革
        bone: 242, //骨头
        raw_meat: 243, //生肉
        rock: 250, //岩石
        wood_board: 260, //木板
        metal_parts: 261, //金属零件
        refined_seasoning: 270, //精制调味料
        elixir_essence: 271, //丹药精华
    };
}
//枚举类中涉及到商店的物品类型
function init_store_item_type(enums) {
    let id;
    //购买出售物品时，这些小类中的物品不会涨价和贬值
    id = 'preserve_value_secon_type';
    add_Enum_Array(enums, id);
    enums[id] = [
        'ordinary_coin', //凡间钱币
    ];
}
//枚举类中涉及到“任意”的物品小类
function init_item_all_type(enums) {
    let id;

    //注意：登记在这里的每个合集，都必须在 Text_type.js 里有一项 texts[合集id].type_name，
    //否则 Data.js 的 Text_attr_init 会崩——它要为「采集时获得任意XX的概率」这类属性读这个名字
    id = 'all_secon_type'; //带有“任意”字样的小类合集有哪些
    add_Enum_Array(enums, id);
    enums[id] = [
        'all_wood', //任意木头
        'all_grass', //任意草
        'all_mushroom', //任意蘑菇
        'all_seasoning', //任意调味料
    ];
    id = 'all_wood'; //任意木头
    add_Enum_Array(enums, id);
    enums[id] = [
        'ordinary_wood', //凡木
        'spirit_wood', //灵木
    ];

    id = 'all_grass'; //任意草
    add_Enum_Array(enums, id);
    enums[id] = [
        'spirit_grass', //灵草
    ];

    id = 'all_mushroom'; //任意蘑菇
    add_Enum_Array(enums, id);
    enums[id] = [
        'ordinary_mushroom', //普通蘑菇
        'rare_mushroom', //稀有蘑菇
    ];
    id = 'all_seasoning'; //任意调味料
    add_Enum_Array(enums, id);
    enums[id] = [
        'refined_seasoning', //精致调味料
    ];
    //调料小类的基础时长（秒）。用于「调味配平」：
    //小类时长 = 基础时长 × 该小类在这份菜里的份数，取各小类的最大值作为整道菜调料buff的时长
    id = 'seasoning_base_time';
    add_Enum_Object(enums, id);
    enums[id] = {
        refined_seasoning: 10, //精制调味料
    };
}

//其他可燃物的单件燃料值。专用燃料在消耗品数据库中设置。
function init_other_fuel_value(enums) {
    let id = 'other_fuel_value';
    add_Enum_Object(enums, id);
    enums[id] = {
        oak_charcoal: 20, //橡木炭
        Oak_woodchip: 1, //橡树木屑
        Willow_woodchip: 1, //柳树木屑
        birch_woodchip: 1, //桦树木屑
        pine_woodchip: 1, //松树木屑
        fir_woodchip: 1, //杉树木屑
        Oak_logs: 5, //橡树原木
        Willow_logs: 5, //柳树原木
        birch_logs: 5, //桦树原木
        pine_logs: 5, //松树原木
        fir_logs: 5, //杉树原木
        decayed_wood: 2, //朽木
        lightning_bark: 3, //雷杉树皮
        lightning_branch: 5, //雷击尖枝
        lightning_iron_logs: 10, //雷击铁杉木
        frost_marrow_resin: 5, //寒髓松树脂
        normal_board: 3, //普通木板
        Oak_board: 3, //橡木板
        Willow_board: 3, //柳木板
        birch_board: 3, //桦木板
        wood_arrow: 1, //木制箭矢
        wood_dagger: 2, //木匕首
        wood_sword: 4, //木剑
        wood_battle_axe: 5, //木制战斧
        wood_sticks: 4, //木制棍棒
        wood_hammers: 5, //木制大锤
        wood_bow: 3, //木弓
        wood_helmet: 3, //木制头盔
        wood_chest_armor: 6, //木制胸甲
        wood_leg_armor: 4, //木制腿甲
        wood_shoes: 2, //木制鞋子
        wood_shield: 5, //木盾
        Bamboo_fishing_rod: 3, //竹鱼竿
    };
}

export { init_Enum_item };
