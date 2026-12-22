import { texts } from '../Text/Text.js';
import { add_Consumable_object } from './Item_class.js';

//初始化物品数据库中与消耗品相关的内容
function init_Item_Consumable(items) {
    //食材
    init_ingredient(items);
    //食品
    init_food(items);
    //干制品
    init_dry_product(items);
    //精制调味料
    init_refined_seasoning(items);
    //丹药精华
    init_elixir_essence(items);
    //药材
    init_crude_drug(items);
    //药水
    init_potion(items);
    //丹药
    init_elixir(items);

    //箭矢
    init_arrow(items);
    //弩箭
    init_bolt(items);
    //喷枪弹药
    init_spray_gun_bullet(items);
    //可投掷弹药
    init_throwable(items);
    //法术核心弹药
    init_magic_core_bullet(items);

    //燃料
    init_fuel(items);
    //鱼饵
    init_bait(items);
    //探索消耗品
    init_exploration_consumable(items);
    //凡间钱币
    init_ordinary_coin(items);
    //宝箱
    init_treasure_chest(items);
    //书
    init_book(items);
}

//食材
function init_ingredient(items) {
    let id;
    let secon_type = 'ingredient'; //消耗品大类中的食材小类

    id = 'red_berry'; //红浆果
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用
    items[id].add_use_attr('get_attr', null, 'health_point', 1);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 1); //物品价值
    items[id].init_Item_exp('use_exp', 1); //使用时经验
    id = 'yellow_berry'; //黄浆果
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用
    items[id].add_use_attr('get_attr', null, 'surface_energy_point', 1);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 1); //物品价值
    items[id].init_Item_exp('use_exp', 1); //使用时经验
    id = 'black_berry'; //黑浆果
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用
    items[id].add_use_attr('get_attr', null, 'magic_point', 1);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 1); //物品价值
    items[id].init_Item_exp('use_exp', 1); //使用时经验
}
//食品
function init_food(items) {
    let id;
    let secon_type = 'food'; //消耗品大类中的食品小类

    id = 'charcoal_crab'; //炭烤蟹钳
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use');
    items[id].add_use_attr('get_buff', null, 'power', id, 5);
    items[id].init_Item_other(20, secon_type, 2);
    items[id].init_Item_price('ordinary_coin', 12);

    id = 'smoked_creek_fish'; //橡炭熏溪鱼
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use');
    items[id].add_use_attr('get_buff', null, 'LGI_attack', id, 2);
    items[id].add_use_attr('get_buff', null, 'MIN_damage_add', id, 2);
    items[id].init_Item_other(20, secon_type, 2);
    items[id].init_Item_price('ordinary_coin', 12);

    id = 'grilled_fish'; //烤鱼串
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用(白板菜可直接食用)
    items[id].add_use_attr('get_attr', null, 'health_point', 10); //白板基础效果：恢复少量生命
    //白板持续效果：吃下后持续回血。时长取自菜品buff『烤鱼串』的 time_value，这里只给每秒数值
    items[id].add_use_attr('get_buff', null, 'health_point', id, 1);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 10); //物品价值
    id = 'big_grilled_fish'; //大烤鱼串
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用(白板菜可直接食用)
    items[id].add_use_attr('get_attr', null, 'health_point', 15); //白板基础效果：恢复少量生命
    //白板持续效果：时长取自菜品buff，这里只给每秒数值
    items[id].add_use_attr('get_buff', null, 'health_point', id, 1);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 15); //物品价值
    id = 'roasted_crab'; //烤螃蟹
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用(白板菜可直接食用)
    items[id].add_use_attr('get_attr', null, 'health_point', 10); //白板基础效果：恢复少量生命
    items[id].add_use_attr('get_buff', null, 'health_point', id, 0.5);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 8); //物品价值
    id = 'cooked_mussel'; //熟蚌肉
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用(白板菜可直接食用)
    items[id].add_use_attr('get_attr', null, 'health_point', 8); //白板基础效果：恢复少量生命
    items[id].add_use_attr('get_buff', null, 'health_point', id, 0.5);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 5); //物品价值
    id = 'cooked_animal_meat'; //熟兽肉
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用(白板菜可直接食用)
    items[id].add_use_attr('get_attr', null, 'health_point', 12); //白板基础效果：恢复少量生命
    items[id].add_use_attr('get_buff', null, 'health_point', id, 1);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 10); //物品价值
    id = 'grilled_mushrooms'; //烤蘑菇
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用(白板菜可直接食用)
    items[id].add_use_attr('get_attr', null, 'health_point', 10); //白板基础效果：恢复少量生命
    items[id].add_use_attr('get_buff', null, 'health_point', id, 1);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 10); //物品价值

    id = 'termite_mushroom_soup'; //鸡枞汤
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用(白板菜可直接食用)
    items[id].add_use_attr('get_attr', null, 'health_point', 30); //白板基础效果：恢复较多生命
    items[id].add_use_attr('get_buff', null, 'health_point', id, 1);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 130); //物品价值
}
//干制品
function init_dry_product(items) {
    let id;
    let secon_type = 'dry_product'; //消耗品大类中的食品小类

    id = 'fish_jerky'; //鱼肉干
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用(干制品可直接食用)
    //干制品只给立刻恢复、不给持续恢复：见 idea5「干制品不再给持续恢复，靠堆叠当简易药水」
    items[id].add_use_attr('get_attr', null, 'health_point', 20);
    items[id].add_use_attr('get_attr', null, 'magic_point', 5);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 30); //物品价值
    id = 'animal_jerky'; //兽肉干
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用(干制品可直接食用)
    items[id].add_use_attr('get_attr', null, 'health_point', 20);
    items[id].add_use_attr('get_attr', null, 'surface_energy_point', 15);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 35); //物品价值
    id = 'berry_dried_fruit'; //浆果果干
    add_Consumable_object(items, id);
    items[id].init_Consumable('once_use'); //一次性使用(干制品可直接食用)
    items[id].add_use_attr('get_attr', null, 'health_point', 15);
    items[id].add_use_attr('get_attr', null, 'surface_energy_point', 10);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 25); //物品价值
}
//精制调味料
function init_refined_seasoning(items) {
    let id;
    let secon_type = 'refined_seasoning'; //消耗品大类中的精制调味料小类

    //鱼肉松：作为调味料加入菜品时贡献少量魔力恢复
    id = 'fish_meat_floss';
    add_Consumable_object(items, id);
    items[id].add_season_effect('get_attr', null, 'magic_point', 5); //立刻恢复
    //限时效果：这里的每秒数值是"单独使用"时的值，实际入菜时由「调味配平」按时长重分布
    items[id].add_season_effect('get_buff', null, 'magic_point', 'seasoning_effect', 2);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 20); //物品价值
    //兽肉松：作为调味料加入菜品时贡献少量表层精力恢复
    id = 'animal_meat_floss';
    add_Consumable_object(items, id);
    items[id].add_season_effect('get_attr', null, 'surface_energy_point', 5); //立刻恢复
    items[id].add_season_effect('get_buff', null, 'surface_energy_point', 'seasoning_effect', 2);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 35); //物品价值
    //浆果果酱：作为调味料加入菜品时贡献少量生命恢复
    id = 'berry_jam';
    add_Consumable_object(items, id);
    items[id].add_season_effect('get_attr', null, 'health_point', 5); //立刻恢复
    items[id].add_season_effect('get_buff', null, 'health_point', 'seasoning_effect', 2);
    items[id].init_Item_other(20, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 25); //物品价值
}
//丹药精华
function init_elixir_essence(items) {
    let id;
    let secon_type = 'elixir_essence'; //消耗品大类中的丹药精华小类

    // id = 'AAAA'; //
    // add_Consumable_object(items, id);
    // items[id].init_Item_other(20, secon_type, 0); //堆叠数量，物品小类，章节归属
}
//药材
function init_crude_drug(items) {
    let id;
    let secon_type = 'crude_drug'; //消耗品大类中的药材小类

    // id = 'AAAA'; //
    // add_Consumable_object(items, id);
    // items[id].init_Item_other(100, secon_type); //堆叠数量，物品小类，章节归属
}
//药水
function init_potion(items) {
    let id;
    let secon_type = 'potion'; //消耗品大类中的药水小类

    // id = 'AAAA'; //
    // add_Consumable_object(items, id);
    // items[id].init_Item_other(100, secon_type); //堆叠数量，物品小类，章节归属
}
//丹药
function init_elixir(items) {
    let id;
    let secon_type = 'elixir'; //消耗品大类中的丹药小类

    // id = 'AAAA'; //
    // add_Consumable_object(items, id);
    // items[id].init_Item_other(100, secon_type); //堆叠数量，物品小类，章节归属
}
//箭矢
function init_arrow(items) {
    let id;
    let secon_type = 'arrow'; //消耗品大类中的箭矢小类

    id = 'wood_arrow'; //木制箭矢
    add_Consumable_object(items, id);
    items[id].init_Item_other(100, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 3); //物品价值
}
//弩箭
function init_bolt(items) {
    let id;
    let secon_type = 'bolt'; //消耗品大类中的弩箭小类

    // id = 'AAAA'; //
    // add_Consumable_object(items, id);
    // items[id].init_Item_other(100, secon_type); //堆叠数量，物品小类，章节归属
}
//喷枪弹药
function init_spray_gun_bullet(items) {
    let id;
    let secon_type = 'spray_gun_bullet'; //消耗品大类中的喷枪弹药小类

    // id = 'AAAA'; //
    // add_Consumable_object(items, id);
    // items[id].init_Item_other(100, secon_type); //堆叠数量，物品小类，章节归属
}
//可投掷弹药
function init_throwable(items) {
    let id;
    let secon_type = 'throwable'; //消耗品大类中的可投掷弹药小类

    // id = 'AAAA'; //
    // add_Consumable_object(items, id);
    // items[id].init_Item_other(100, secon_type); //堆叠数量，物品小类，章节归属
}
//法术核心弹药
function init_magic_core_bullet(items) {
    let id;
    let secon_type = 'magic_core_bullet'; //消耗品大类中的法术核心弹药小类

    // id = 'AAAA'; //
    // add_Consumable_object(items, id);
    // items[id].init_Item_other(100, secon_type); //堆叠数量，物品小类，章节归属
}
//燃料
function init_fuel(items) {
    let id = 'charcoal_briquette';
    add_Consumable_object(items, id);
    items[id].init_Item_other(100, 'fuel', 2);
    items[id].init_Item_price('ordinary_coin', 4);
    items[id].fuel_value = 40;

    id = 'willow_firewood';
    add_Consumable_object(items, id);
    items[id].init_Item_other(100, 'fuel', 2);
    items[id].init_Item_price('ordinary_coin', 1);
    items[id].fuel_value = 8;
}
//鱼饵
function init_bait(items) {
    let id;
    let secon_type = 'bait'; //消耗品大类中的鱼饵小类

    // id = 'AAAA'; //
    // add_Consumable_object(items, id);
    // items[id].init_Item_other(100, secon_type); //堆叠数量，物品小类，章节归属
}
//探索消耗品
function init_exploration_consumable(items) {
    let id;
    let secon_type = 'exploration_consumable'; //消耗品大类中的宝箱小类

    // id = 'AAAA'; //
    // add_Consumable_object(items, id);
    // items[id].init_Item_other(100, secon_type); //堆叠数量，物品小类，章节归属
}

//宝箱
function init_treasure_chest(items) {
    let id;
    let secon_type = 'treasure_chest'; //消耗品大类中的宝箱小类

    // id = 'AAAA'; //
    // add_Consumable_object(items, id);
    // items[id].init_Item_other(100, secon_type); //堆叠数量，物品小类，章节归属
}

//凡间钱币
function init_ordinary_coin(items) {
    let id;
    let secon_type = 'ordinary_coin'; //消耗品大类中的凡间钱币小类

    id = 'copper_coin'; //铜币
    add_Consumable_object(items, id);
    items[id].init_Consumable('keep_use'); //持有时自动消耗
    items[id].init_Item_other(500, secon_type, 1); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 1); //物品价值
    id = 'greedy_copper_coin'; //贪婪的铜币
    add_Consumable_object(items, id);
    items[id].init_Consumable('keep_use'); //持有时自动消耗
    items[id].init_Item_other(1, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 1); //物品价值
    id = 'sliver_coin'; //银币
    add_Consumable_object(items, id, 1);
    items[id].init_Consumable('keep_use'); //持有时自动消耗
    items[id].init_Item_other(500, secon_type, 1); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 100); //物品价值
    id = 'gold_coin'; //金币
    add_Consumable_object(items, id);
    items[id].init_Consumable('keep_use'); //持有时自动消耗
    items[id].init_Item_other(500, secon_type, 1); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 10000); //物品价值
}
//书
function init_book(items) {
    let id;
    let secon_type = 'book'; //消耗品大类中的书小类

    id = 'woodworking_introduction_1'; //木工入门手册1
    add_Consumable_object(items, id);
    items[id].init_Consumable('sustain_use'); //持续使用
    items[id].set_sustain_use_data('time', 60); //消耗现实时间60秒
    items[id].add_use_attr('get_formula', 10, 'SYN_Oak_board_1'); //10%进度时获得配方
    items[id].add_use_attr('get_formula', 20, 'SYN_Oak_woodchip_1'); //20%进度时获得配方
    items[id].add_use_attr('get_formula', 30, 'SYN_Willow_board_1'); //30%进度时获得配方
    items[id].add_use_attr('get_formula', 40, 'SYN_Willow_woodchip_1'); //40%进度时获得配方
    items[id].add_use_attr('get_formula', 50, 'SYN_birch_board_1'); //50%进度时获得配方
    items[id].add_use_attr('get_formula', 60, 'SYN_birch_woodchip_1'); //60%进度时获得配方
    items[id].add_use_attr('get_formula', 70, 'SYN_normal_board_1'); //70%进度时获得配方
    items[id].add_use_attr('get_formula', 100, 'SYN_carpentry_bench_3'); //100%进度时获得配方
    items[id].init_Item_other(1, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 50); //物品价值
    items[id].init_Item_exp('use_exp', 100); //使用时经验

    id = 'woodworking_introduction_2'; //木工入门手册2
    add_Consumable_object(items, id);
    items[id].init_Consumable('sustain_use'); //持续使用
    items[id].set_sustain_use_data('time', 120); //
    items[id].add_use_attr('get_formula', 10, 'SYN_wood_helmet_1'); //10%进度时获得配方
    items[id].add_use_attr('get_formula', 20, 'SYN_wood_chest_armor_1'); //20%进度时获得配方
    items[id].add_use_attr('get_formula', 30, 'SYN_wood_leg_armor_1'); //30%进度时获得配方
    items[id].add_use_attr('get_formula', 40, 'SYN_wood_shoes_1'); //40%进度时获得配方
    items[id].add_use_attr('get_formula', 50, 'SYN_wood_sticks_1'); //50%进度时获得配方
    items[id].add_use_attr('get_formula', 60, 'SYN_wood_hammers_1'); //60%进度时获得配方
    items[id].add_use_attr('get_formula', 70, 'SYN_wood_sword_1'); //70%进度时获得配方
    items[id].add_use_attr('get_formula', 80, 'SYN_wood_battle_axe_1'); //80%进度时获得配方
    items[id].add_use_attr('get_formula', 90, 'SYN_wood_dagger_1'); //90%进度时获得配方
    items[id].init_Item_other(1, secon_type, 2); //堆叠数量，物品小类，章节归属
    items[id].init_Item_price('ordinary_coin', 100); //物品价值
    items[id].init_Item_exp('use_exp', 100); //使用时经验
}

export { init_Item_Consumable };
