'use strict';
import { is_Empty_Object, get_uniqueArr, get_item_id_key, get_item_show_name } from '../Function/Function.js';
import { add_show_Tooltip, add_click_Equipment_worn, addElement, addElement_radio, add_click_use_consumable, get_radio_switch_click_value } from '../Function/Dom_function.js';
import { items } from '../Data/Item/Item.js';
import { enums } from '../Data/Enum/Enum.js';
import { texts } from '../Data/Text/Text.js';
import { player } from './Player.js';
import { global } from '../GameRun/global_manage.js';

//保存在玩家背包中的物品对象结构
class item_class {
    constructor() {
        //通用属性
        this.id; //物品id
        this.num; //物品数量
        // this.lock; //保护锁

        //武器装备特有属性
        this.equip_rarity; //稀有度
        //消耗品特有属性
        this.use_ratio; //针对持续使用消耗品：使用进度
        this.ex_data; //使用时额外属性
    }
}
//保存在玩家物品简要信息的对象结构
class item_data_class {
    constructor(item_id) {
        //通用属性
        this.id = item_id; //物品id
        this.all_num = 0; //背包该物品总数量
        // this.can_use_num; //可以使用的数量

        this.BP_key = new Object(); //该id物品在玩家背包中的key有哪些
    }
}

export class Player_backpack {
    constructor() {
        this.backpack_items = new Object(); //玩家背包所有物品对象，以物品唯一key为依据
        this.backpack_items_data = new Object(); //玩家背包物品的简要信息，以物品在数据库中的id为依据
        this.last_BP_switch_type = 'all';
        this.last_all_BP_secon_type = new Array();
        this.backpack_items = new Object();
    }
    init() {
        //重置背包界面
        this.updata_BP_value();
    }
    //获取玩家背包部分的游戏存档
    save_Player_backpack() {
        let Player_backpack_save = new Object();
        Player_backpack_save.backpack_items = this.backpack_items;
        return Player_backpack_save;
    }
    //加载玩家背包部分的游戏存档
    load_Player_backpack(Player_backpack_save) {
        if (is_Empty_Object(Player_backpack_save)) {
            return;
        }
        //获取物品存档
        this.backpack_items = Player_backpack_save.backpack_items;
        //整理物品简要信息
        this.backpack_items_data = new Object();
        for (let item_key in this.backpack_items) {
            let item_id = this.backpack_items[item_key].id;
            let item_num = this.backpack_items[item_key].num;
            if (is_Empty_Object(this.backpack_items_data[item_id])) {
                this.backpack_items_data[item_id] = new item_data_class(item_id);
            }
            this.backpack_items_data[item_id].id = item_id;
            this.backpack_items_data[item_id].all_num += item_num;
            this.backpack_items_data[item_id].BP_key[item_key] = item_num;
        }
        this.updata_BP_value();
    }

    //给玩家背包添加物品
    Player_get_item(item_obj) {
        let id = item_obj.id;
        if (items[id] === undefined) {
            //添加的物品不在数据库中
            console.log('Player_get_item:未定义物品：%s', id);
            return -1;
        }
        let item_key = get_item_id_key(item_obj);
        if (this.backpack_items[item_key] === undefined) {
            //背包没有同key物品，初始化该物品
            this.backpack_items[item_key] = item_obj;
        } else {
            //背包已有同key物品，只需要增加数量
            this.backpack_items[item_key].num += item_obj.num;
        }
        if (this.backpack_items_data[id] === undefined) {
            //背包物品简要信息没有同id信息，初始化
            this.backpack_items_data[id] = new item_data_class(id);
            this.backpack_items_data[id].all_num = item_obj.num;
            this.backpack_items_data[id].BP_key[item_key] = item_obj.num;
        } else {
            //背包物品简要信息已有同id信息，只需要增加数量
            this.backpack_items_data[id].all_num += item_obj.num;
            if (is_Empty_Object(this.backpack_items_data[id].BP_key[item_key])) {
                this.backpack_items_data[id].BP_key[item_key] = item_obj.num;
            } else {
                this.backpack_items_data[id].BP_key[item_key] += item_obj.num;
            }
        }

        return item_obj.num;
    }
    //从玩家背包中去掉指定key物品
    Player_lose_item(item_key, num) {
        let id = item_key.split(':')[0];
        if (items[id] === undefined) {
            //添加的物品不在数据库中
            console.log('未定义物品：%s', id);
            return -1;
        }
        if (this.backpack_items[item_key] === undefined) {
            //背包没有同key物品，结束
            return 0;
        }
        if (this.backpack_items_data[id] === undefined) {
            console.log('去除背包物品时的错误逻辑');
            return 0;
        }
        if (this.backpack_items[item_key].num < num) {
            console.log('去除背包物品时数量不足');
            return 0;
        }
        if (this.backpack_items_data[id].all_num < num) {
            console.log('去除背包物品时简要信息数量不足');
            return 0;
        }
        if (this.backpack_items_data[id].BP_key[item_key] < num) {
            console.log('去除背包物品时简要信息数量不足');
            return 0;
        }

        let lose_num = 0;
        //背包已有同key物品，减少数量
        this.backpack_items[item_key].num -= num;
        lose_num = num;

        //在背包物品简要信息里也处理数量
        this.backpack_items_data[id].all_num -= num;
        this.backpack_items_data[id].BP_key[item_key] -= num;
        if (this.backpack_items_data[id].BP_key[item_key] <= 0) {
            delete this.backpack_items_data[id].BP_key[item_key];
        }
        return lose_num;
    }
    //从玩家背包中去掉为了制作配方所需的指定id物品
    Player_lose_formula_item(material_id, num) {
        let need_lose_num = num; //需要去掉的数量
        let material_type = null; //配方需求
        let BP_num = 0; //背包已有的数量
        //分辨配方需求
        if (enums['all_secon_type'].includes(material_id)) {
            material_type = 'all_secon_type';
            BP_num = this.get_BP_all_secon_type_num(material_id);
        } else if (enums['Item_secon_type'].includes(material_id)) {
            material_type = 'Item_secon_type';
            BP_num = this.get_BP_Item_secon_type_num(material_id);
        } else if (!is_Empty_Object(items[material_id])) {
            material_type = 'specific_item';
            if (is_Empty_Object(this.backpack_items_data[material_id])) {
                BP_num = 0; //玩家背包没有对应物品
            } else {
                BP_num = this.backpack_items_data[material_id].all_num;
            }
        } else {
            console.log('去掉配方的材料需求%s不属于已知类型，无法判断', material_id);
            return 0;
        }

        //玩家背包对应物品数量少于需要去掉的数量
        if (BP_num < need_lose_num) {
            return 0;
        }

        //开始去掉物品
        for (let item_id in this.backpack_items_data) {
            // 检查物品是否符合要求
            let check_flag = true;
            if (material_type == 'all_secon_type') {
                let secon_type_arr = enums[material_id];
                let item_secon_type = items[item_id].secon_type;
                check_flag = secon_type_arr.some((type) => item_secon_type.has(type));
            } else if (material_type == 'Item_secon_type') {
                let item_secon_type2 = items[item_id].secon_type;
                check_flag = item_secon_type2.includes(material_id);
            } else if (material_type == 'specific_item') {
                check_flag = item_id === material_id;
            }
            if (!check_flag) {
                continue;
            }

            //扣除该物品，装备按稀有度从低到高，材料或消耗品直接扣除
            let item_all_num = this.backpack_items_data[item_id].all_num;
            let remove_num = Math.min(need_lose_num, item_all_num);
            let lose_ret = this.Player_lose_item_by_id(item_id, remove_num);
            if (lose_ret != remove_num) {
                console.log('扣除%s物品时失败，属于异常情况', item_id);
                return 0;
            }
            need_lose_num -= remove_num;
            if (need_lose_num <= 0) {
                break;
            }
        }
        if (need_lose_num > 0) {
            console.log('去除所有指定id物品之后还不够，理应在前面判0时判断出来，属于异常情况');
            return 0;
        }
        //去掉物品完成，刷新背包界面
        this.updata_BP_value();

        return num;
    }
    //从玩家背包中去掉指定id的物品，装备按稀有度从低到高扣除，其他物品直接扣除
    Player_lose_item_by_id(item_id, num) {
        if (items[item_id].main_type == 'equipment') {
            //装备带有稀有度，按稀有度从低到高扣除
            return this.Player_lose_equipment_item(item_id, num);
        } else {
            //材料或消耗品等，直接扣除
            return this.Player_lose_material_item(item_id, num);
        }
    }
    //从玩家背包中去掉指定材料或消耗品物品
    Player_lose_material_item(item_id, num) {
        let need_lose_num = num; //需要去掉的数量
        let BP_data = this.backpack_items_data[item_id];
        if (is_Empty_Object(BP_data)) {
            return 0;
        }
        if (BP_data.all_num < need_lose_num) {
            return 0;
        }
        for (let item_key in BP_data.BP_key) {
            let item_num = BP_data.BP_key[item_key];
            let remove_num = Math.min(need_lose_num, item_num);

            this.backpack_items[item_key].num -= remove_num;
            BP_data.all_num -= remove_num;
            BP_data.BP_key[item_key] -= remove_num;
            need_lose_num -= remove_num;
            //清理空数据
            if (BP_data.BP_key[item_key] <= 0) {
                delete BP_data.BP_key[item_key];
            }
            if (need_lose_num <= 0) {
                break;
            }
        }
        if (need_lose_num > 0) {
            console.log('扣除材料物品%s时不够，属于异常情况', item_id);
            return 0;
        }
        return num;
    }
    //从玩家背包中去掉指定装备物品，按稀有度从低到高扣除
    Player_lose_equipment_item(item_id, num) {
        let need_lose_num = num; //需要去掉的数量
        //该装备物品的背包数据
        let BP_data = this.backpack_items_data[item_id];
        if (is_Empty_Object(BP_data)) {
            return 0;
        }
        //玩家背包该装备的总数量少于需要去掉的数量
        if (BP_data.all_num < need_lose_num) {
            return 0;
        }
        //稀有度顺序，从低到高
        let rarity_order = enums['special_rarity'];
        //收集该装备背包里各个稀有度的key，并按稀有度低到高排序
        let rarity_key_arr = new Array();
        for (let item_key in BP_data.BP_key) {
            let rarity = this.backpack_items[item_key].equip_rarity;
            rarity_key_arr.push({ key: item_key, rarity: rarity });
        }
        rarity_key_arr.sort((a, b) => rarity_order.indexOf(a.rarity) - rarity_order.indexOf(b.rarity));
        //按稀有度低到高逐个扣除
        for (let rarity_key of rarity_key_arr) {
            let item_num = BP_data.BP_key[rarity_key.key];
            let remove_num = Math.min(need_lose_num, item_num);

            this.backpack_items[rarity_key.key].num -= remove_num;
            BP_data.all_num -= remove_num;
            BP_data.BP_key[rarity_key.key] -= remove_num;
            need_lose_num -= remove_num;
            //清理空数据
            if (BP_data.BP_key[rarity_key.key] <= 0) {
                delete BP_data.BP_key[rarity_key.key];
            }
            if (need_lose_num <= 0) {
                break;
            }
        }
        if (need_lose_num > 0) {
            console.log('按稀有度扣除装备时还不够，理应在前面判0时判断出来，属于异常情况');
            return 0;
        }
        return num;
    }

    //更新左下角的背包物品栏中的元素
    updata_BP_value() {
        //缓存上次背包界面激活的分类条件
        let now_BP_switch_type = get_radio_switch_click_value('BP_switch');
        //获取这次需要展示的物品的所有小类
        let all_BP_secon_type = get_all_BP_secon_type(this.backpack_items);
        //获取这次更新后应该激活的分类条件
        let true_BP_switch_type = check_BP_switch_type(now_BP_switch_type, all_BP_secon_type);
        //判断这次更新操作需要更新的部分
        // 后来发现如果只有一个物品数量+1了，结果却没法触发更新，所以去掉判断逻辑了，需要另想办法优化更新频率
        // let updata_mod = get_updata_BP_mod(this.last_BP_switch_type, true_BP_switch_type, this.last_all_BP_secon_type, all_BP_secon_type);
        // this.last_all_BP_secon_type = all_BP_secon_type;
        // this.last_BP_switch_type = true_BP_switch_type;
        // if (updata_mod == 0) {
        //     //只是按下了左侧分类按钮中的同一个按钮，背包界面元素不需要更新
        //     return;
        // } else if (updata_mod == 1) {
        //     //按下了左侧分类按钮中的另一个按钮，左侧分类按钮不需要清空，右侧物品需要清空
        //     delete_BP_value_div(); //右侧物品
        // } else if (updata_mod == 2) {
        //     //左侧分类按钮数量种类发生变化，所有元素都需要重新生成
        //     delete_BP_value_div(); //清空背包界面右侧物品
        //     delete_BP_switch_div(); //清空背包界面左侧分类按钮
        //     //重新生成背包界面的分类条件按钮
        //     reset_BP_switch_button(true_BP_switch_type, all_BP_secon_type);
        // }

        delete_BP_value_div(); //右侧物品
        delete_BP_switch_div(); //左侧分类按钮
        reset_BP_switch_button(true_BP_switch_type, all_BP_secon_type); //重新生成背包界面的分类条件按钮

        //转义物品类别
        let type_switch = BP_switch_type_handle(true_BP_switch_type);
        //获取当前背包物品点击之后要发挥什么用处，正常使用/选择出售
        let click_use_type = get_BP_click_use_type();
        //获取当前背包界面激活的排序条件
        let BP_sort_type = get_radio_switch_click_value('BP_sort');
        //获取排序后的玩家所有物品的key集合
        let sort_item_array = this.get_BP_all_item_id_array_sort(BP_sort_type);

        //遍历玩家的每个物品，按照物品的最大堆叠数量，显示到左下的背包中
        for (let play_item_key of sort_item_array) {
            let item_obj = this.backpack_items[play_item_key];
            let id = item_obj.id;
            if (Item_type_handle(type_switch, id)) {
                if (click_use_type == 'store') {
                    addBP_goods(item_obj);
                } else {
                    addBP_item(item_obj);
                }
            } else {
                // 玩家拥有的物品不属于当前启动的过滤规则，不显示
            }
        }
    }
    //获取玩家背包中的所有物品对象
    get_BP_all_item() {
        return this.backpack_items;
    }
    //获取当前背包物品里数量最多的一种物品的数量
    get_BP_aitem_max_num() {
        let max_num = 0;
        let arr = Object.keys(this.backpack_items); //将拥有的物品的key转换成一个数组
        for (let item_key of arr) {
            if (max_num < this.backpack_items[item_key].num) {
                max_num = this.backpack_items[item_key].num;
            }
        }
        return max_num;
    }
    //获取当前背包中指定子类合集的物品的数量
    get_BP_all_secon_type_num(all_secon_type) {
        if (!enums['all_secon_type'].includes(all_secon_type)) {
            console.log('%s不是子类合集，无法获取', all_secon_type);
            return;
        }
        let num = 0;
        let secon_type_arr = enums[all_secon_type];
        for (let item_id in this.backpack_items_data) {
            let item_secon_type = new Set(items[item_id].secon_type);
            //判断secon_type_arr和item_secon_type是否有交集
            if (secon_type_arr.some((type) => item_secon_type.has(type))) {
                num += this.backpack_items_data[item_id].all_num;
            }
        }
        return num;
    }
    //获取当前背包中指定子类的物品的数量
    get_BP_Item_secon_type_num(Item_secon_type) {
        if (!enums['Item_secon_type'].includes(Item_secon_type)) {
            console.log('%s不是子类，无法获取', Item_secon_type);
            return;
        }
        let num = 0;
        for (let item_id in this.backpack_items_data) {
            let item_secon_type = items[item_id].secon_type;
            //判断secon_type_arr和item_secon_type是否有交集
            if (item_secon_type.includes(Item_secon_type)) {
                num += this.backpack_items_data[item_id].all_num;
            }
        }
        return num;
    }
    //获取当前背包中指定id的物品的数量
    get_BP_Item_id_num(Item_id) {
        if (is_Empty_Object(this.backpack_items_data[Item_id])) {
            return 0;
        } else {
            return this.backpack_items_data[Item_id].all_num;
        }
    }
    //获取玩家仓库中指定货币的总金额
    get_BP_money_type_num(money_type) {
        let money = 0;
        let arr = Object.keys(this.backpack_items); //将拥有的物品的key转换成一个数组
        for (let item_key of arr) {
            let id = this.backpack_items[item_key].id;
            if (items[id].secon_type.includes(money_type)) {
                money += this.backpack_items[item_key].num * this.backpack_items[item_key].price[money_type];
            }
        }
        return money;
    }
    //补齐货币，用背包中的指定货币尝试补齐指定数量
    supplement_money(money_type, need_money) {
        let store_manage = global.get_store_manage();
        let sell_manage = store_manage.get_sell_manage();
        //初始化背包中指定货币的可用数量
        let money_value = JSON.parse(JSON.stringify(enums[money_type].money_value));
        for (let item_key in money_value) {
            money_value[item_key].num = 0;
            if (this.backpack_items[item_key] === undefined) {
                continue;
            }
            let sell_num = sell_manage.get_sell_goods_num(item_key); //这种物品打算出售的数量
            money_value[item_key].num = this.backpack_items[item_key].num - sell_num;
        }
        //计算需要补齐的货币的数量
        let need_money_obj = calculateCurrencyCombination(need_money, money_value);
        //将这些数量的货币放入待出售界面
        for (let item_key in need_money_obj.combination) {
            if (need_money_obj.combination[item_key] <= 0) {
                continue;
            }
            let aitem_data = JSON.parse(JSON.stringify(this.backpack_items[item_key]));
            aitem_data.num = need_money_obj.combination[item_key];
            sell_manage.set_player_sell_goods(aitem_data);
        }
        //刷新待出售界面
        sell_manage.updata_sell_value_div();
        //刷新背包界面
        this.updata_BP_value();
        return need_money_obj;
    }
    //获取排序后的玩家所有物品的key集合
    get_BP_all_item_id_array_sort(BP_sort_type) {
        let sortData = new Object();
        let arr = Object.keys(this.backpack_items); //将拥有的物品的key转换成一个数组
        let money_type;
        if (BP_sort_type == 'price_sort') {
            let store_manage = global.get_store_manage();
            let place_manage = global.get_place_manage();
            let now_place = place_manage.get_now_place();
            let now_store_place = store_manage.get_store_place();
            if (now_place == now_store_place) {
                money_type = store_manage.get_store_use_money_type();
            } else {
                money_type = store_manage.get_last_normal_money_type();
            }
        }
        //提取需要排序的关键数据
        for (let item_key of arr) {
            if (BP_sort_type == 'num_sort') {
                //个数排序
                sortData[item_key] = this.backpack_items[item_key].num;
            } else if (BP_sort_type == 'price_sort') {
                let id = this.backpack_items[item_key].id;
                //价值排序
                if (is_Empty_Object(items[id].price)) {
                    //价值未定义
                    sortData[item_key] = 0;
                    continue;
                }
                if (items[id].price[money_type] === undefined) {
                    //当前使用货币类型的价值未定义
                    sortData[item_key] = 0;
                    continue;
                }
                if (items[id].main_type == 'equipment') {
                    let equip_rarity = this.backpack_items[item_key].equip_rarity;
                    let rarity_place_data = enums[equip_rarity].price_rate;
                    sortData[item_key] = items[id].price[money_type] * rarity_place_data * 0.01;
                } else {
                    sortData[item_key] = items[id].price[money_type];
                }
            }
        }
        //对关键数据进行排序
        let key_arr = Object.keys(sortData).sort((a, b) => sortData[b] - sortData[a]);

        return key_arr;
    }
}
//清空左下角背包界面的所有物品
function delete_BP_value_div() {
    let BP_value_div = document.getElementById('BP_value_div');
    BP_value_div.replaceChildren(); //清空现有背包内展示的物品
}
//清空左下角背包界面的左侧分类按钮
function delete_BP_switch_div() {
    let BP_EQP_droptable = document.getElementById('BP_EQP_droptable');
    BP_EQP_droptable.replaceChildren(); //清空装备的过滤选项
    let BP_CSB_droptable = document.getElementById('BP_CSB_droptable');
    BP_CSB_droptable.replaceChildren(); //清空消耗品的过滤选项
    let BP_MTR_droptable = document.getElementById('BP_MTR_droptable');
    BP_MTR_droptable.replaceChildren(); //清空材料的过滤选项
}
//判断一次更新操作需要更新的部分
function get_updata_BP_mod(last_BP_switch_type, now_BP_switch_type, last_all_BP_secon_type, all_BP_secon_type) {
    const set1 = new Set(last_all_BP_secon_type);
    const set2 = new Set(all_BP_secon_type);
    //背包物品小类的种数不一样，需要全部更新
    if (set1.size !== set2.size) {
        return 2;
    }
    //背包物品小类存在区别，需要全部更新
    for (let type of set1) {
        if (!set2.has(type)) {
            return 2;
        }
    }
    //小类一样，左侧分类按钮一样，不需要更新任何元素
    if (last_BP_switch_type == now_BP_switch_type) {
        return 0;
    }
    //小类一样，左侧分类按钮不一样，只需要更新右侧的背包物品
    if (last_BP_switch_type != now_BP_switch_type) {
        return 1;
    }
}

//检查之前屏幕上激活的过滤条件在更新后是否适用，返回更新后适用的当前激活过滤条件
function check_BP_switch_type(last_BP_switch_type, all_BP_secon_type) {
    if (last_BP_switch_type == 'all' || last_BP_switch_type == 'equipment_all' || last_BP_switch_type == 'consumable_all' || last_BP_switch_type == 'material_all') {
        //之前激活的过滤条件是所有物品或者三大分类的“全部”过滤条件，可以继续使用
        return last_BP_switch_type;
    }
    if (all_BP_secon_type.includes(last_BP_switch_type)) {
        //之前激活的过滤条件在更新后依然存在，继续使用
        return last_BP_switch_type;
    }
    //之前激活的过滤条件已经不适用，换成之前条件的大类的“全部”过滤条件
    if (enums['Equipment_secon_type'].includes(last_BP_switch_type)) {
        return 'equipment_all';
    }
    if (enums['Consumable_secon_type'].includes(last_BP_switch_type)) {
        return 'consumable_all';
    }
    if (enums['Material_secon_type'].includes(last_BP_switch_type)) {
        return 'material_all';
    }
}
//获取当前背包物品的所有小类
function get_all_BP_secon_type(player_items) {
    let all_BP_secon_type = new Array();
    let arr = Object.keys(player_items); //将拥有的物品的key转换成一个数组
    for (let play_item_key of arr) {
        //未拥有数量的物品不展示
        if (player_items[play_item_key].num == 0) {
            continue;
        }
        let item_id = player_items[play_item_key].id;
        all_BP_secon_type = all_BP_secon_type.concat(items[item_id].secon_type);
    }
    all_BP_secon_type = get_uniqueArr(all_BP_secon_type);
    all_BP_secon_type = all_BP_secon_type.sort((a, b) => enums['secon_type_sort'][a] - enums['secon_type_sort'][b]);
    return all_BP_secon_type;
}
//将物品类型转义成能适应的全部类型，方便判断物品类型
function BP_switch_type_handle(BP_switch_type) {
    var BP_item_type = [];
    if (BP_switch_type === undefined) {
        return BP_item_type;
    }

    if (BP_switch_type == 'all') {
        //全部物品
        BP_item_type = ['equipment', 'consumable', 'material'];
    } else if (BP_switch_type == 'equipment_all') {
        //武器装备，全部
        BP_item_type = ['equipment'];
    } else if (BP_switch_type == 'consumable_all') {
        //消耗品，全部
        BP_item_type = ['consumable'];
    } else if (BP_switch_type == 'material_all') {
        //材料，全部
        BP_item_type = ['material'];
    } else {
        //某个小类
        BP_item_type = [BP_switch_type];
    }

    return BP_item_type;
}
//判断物品类型中是否在指定过滤条件内
function Item_type_handle(type_switch, id) {
    let item_type = new Array();
    item_type = item_type.concat(items[id].main_type);
    item_type = item_type.concat(items[id].secon_type);
    for (let item_T of item_type) {
        if (type_switch.includes(item_T)) return true;
    }
    return false;
}
// 向背包物品界面中添加一个物品，根据物品大类设定点击之后的用处
function addBP_item(item_obj) {
    let id = item_obj.id;
    let maxStack = items[id].maxStack;
    let player_item_num = item_obj.num;
    let name = get_item_show_name(item_obj); //调味过的菜品带名称前缀

    while (player_item_num) {
        let BP_value_div = document.getElementById('BP_value_div');
        let aitem_div = addElement(BP_value_div, 'div', null, 'table_value');
        let aitem_obj_data = JSON.parse(JSON.stringify(item_obj));
        //设置显示的文本
        let aitem_ch = '';
        if (maxStack == 1) {
            aitem_ch = name;
            player_item_num -= maxStack;
            aitem_obj_data.num = maxStack;
        } else if (player_item_num >= maxStack) {
            aitem_ch = name + ' x' + maxStack;
            player_item_num -= maxStack;
            aitem_obj_data.num = maxStack;
        } else {
            aitem_ch = name + ' x' + player_item_num;
            aitem_obj_data.num = player_item_num;
            player_item_num = 0;
        }
        if (items[id].main_type == 'consumable' && items[id].use_type == 'sustain_use') {
            aitem_ch = aitem_ch + '(' + item_obj.use_ratio + '%)';
            // aitem_ch = aitem_ch + '(' + parseFloat(item_obj.use_ratio.toFixed(0)) + '%)';
        }
        aitem_div.innerHTML = aitem_ch;
        //添加鼠标移动上去时展示提示信息的功能
        add_show_Tooltip(aitem_div, 'item', aitem_obj_data);

        //根据物品大类添加额外效果
        if (items[id].main_type == 'equipment') {
            //根据装备稀有度调整文字颜色
            aitem_div.style.color = enums[item_obj.equip_rarity].rarity_color;
            //添加鼠标点击可以穿戴到身上的效果
            if (item_obj.equip_rarity != 'damaged') {
                add_click_Equipment_worn(aitem_div, aitem_obj_data);
            }
        } else if (items[id].main_type == 'material') {
            //无
        } else if (items[id].main_type == 'consumable') {
            //添加点击之后使用该消耗品的效果
            add_click_use_consumable(aitem_div, aitem_obj_data);
        }
    }
}
//向背包物品界面中添加一个物品，点击之后进入待出售窗口
function addBP_goods(item_obj) {
    let store_manage = global.get_store_manage();
    let sell_manage = store_manage.get_sell_manage();

    if (item_obj.num <= 0) {
        return;
    }
    let sell_num = sell_manage.get_sell_goods_num(item_obj); //这种物品打算出售的数量
    let can_show_num = item_obj.num - sell_num; //物品可以在背包界面展示出来的数量
    if (can_show_num <= 0) {
        return;
    }
    let id = item_obj.id;
    let name = get_item_show_name(item_obj); //调味过的菜品带名称前缀
    let aitem_data = new Object();
    aitem_data = JSON.parse(JSON.stringify(item_obj));
    aitem_data.num = can_show_num;

    let BP_value_div = document.getElementById('BP_value_div');
    let aitem_div = addElement(BP_value_div, 'div', null, 'table_value');
    aitem_div.innerHTML = name + ' x' + can_show_num;
    if (items[id].main_type == 'equipment') {
        //根据装备稀有度调整文字颜色
        aitem_div.style.color = enums[item_obj.equip_rarity].rarity_color;
    }
    //给背包中的物品添加鼠标移动上去显示提示的效果
    add_show_Tooltip(aitem_div, 'sell_good', aitem_data);
    //添加鼠标点击可以出售的效果
    add_click_sell_backpack_item(aitem_div, aitem_data);
}
//生成背包界面的分类过滤按钮
function reset_BP_switch_button(now_BP_switch_type, all_BP_secon_type) {
    let BP_EQP_droptable = document.getElementById('BP_EQP_droptable');
    let BP_CSB_droptable = document.getElementById('BP_CSB_droptable');
    let BP_MTR_droptable = document.getElementById('BP_MTR_droptable');
    let checked_flag = false; //激活过滤条件是否完成
    if (now_BP_switch_type == 'all') {
        let BP_ALL_radio_div = document.getElementById('BP_ALL_radio_div');
        BP_ALL_radio_div.children[0].checked = true;
        checked_flag = true;
    }

    //生成三个大类的“全部”分类按钮
    let BP_EQP_all_radio_div = addElement(BP_EQP_droptable, 'div', 'BP_EQP_all_radio_div', 'radio_div switch_radio_div_2');
    let BP_EQP_all_radio = addElement_radio(BP_EQP_all_radio_div, 'BP_EQP_all', 'BP_switch', 'equipment_all', '全部');
    add_click_updata_BP_value(BP_EQP_all_radio); //给按钮绑定点击事件
    if (now_BP_switch_type == 'equipment_all') {
        BP_EQP_all_radio_div.children[0].checked = true;
        checked_flag = true;
    }
    let BP_CSB_all_radio_div = addElement(BP_CSB_droptable, 'div', 'BP_CSB_all_radio_div', 'radio_div switch_radio_div_2');
    let BP_CSB_all_radio = addElement_radio(BP_CSB_all_radio_div, 'BP_CSB_all', 'BP_switch', 'consumable_all', '全部');
    add_click_updata_BP_value(BP_CSB_all_radio); //给按钮绑定点击事件
    if (now_BP_switch_type == 'consumable_all') {
        BP_CSB_all_radio_div.children[0].checked = true;
        checked_flag = true;
    }
    let BP_MTR_all_radio_div = addElement(BP_MTR_droptable, 'div', 'BP_MTR_all_radio_div', 'radio_div switch_radio_div_2');
    let BP_MTR_all_radio = addElement_radio(BP_MTR_all_radio_div, 'BP_MTR_all', 'BP_switch', 'material_all', '全部');
    add_click_updata_BP_value(BP_MTR_all_radio); //给按钮绑定点击事件
    if (now_BP_switch_type == 'material_all') {
        BP_MTR_all_radio_div.children[0].checked = true;
        checked_flag = true;
    }

    //生成每个小类的分类按钮
    for (let BP_secon_type of all_BP_secon_type) {
        if (is_Empty_Object(texts[BP_secon_type])) {
            console.log('没有定义%s小类的名称', BP_secon_type);
            continue;
        }
        let radio_div;
        let radio;
        //属于装备大类的小类
        if (enums['Equipment_secon_type'].includes(BP_secon_type)) {
            radio_div = addElement(BP_EQP_droptable, 'div', null, 'radio_div switch_radio_div_2');
            let radio_id = 'BP_EQP_' + BP_secon_type;
            let radio_text = texts[BP_secon_type].type_name;
            radio = addElement_radio(radio_div, radio_id, 'BP_switch', BP_secon_type, radio_text);
        }
        //属于消耗品大类的小类
        if (enums['Consumable_secon_type'].includes(BP_secon_type)) {
            radio_div = addElement(BP_CSB_droptable, 'div', null, 'radio_div switch_radio_div_2');
            let radio_id = 'BP_CSB_' + BP_secon_type;
            let radio_text = texts[BP_secon_type].type_name;
            radio = addElement_radio(radio_div, radio_id, 'BP_switch', BP_secon_type, radio_text);
        }
        //属于材料大类的小类
        if (enums['Material_secon_type'].includes(BP_secon_type)) {
            radio_div = addElement(BP_MTR_droptable, 'div', null, 'radio_div switch_radio_div_2');
            let radio_id = 'BP_MTR_' + BP_secon_type;
            let radio_text = texts[BP_secon_type].type_name;
            radio = addElement_radio(radio_div, radio_id, 'BP_switch', BP_secon_type, radio_text);
        }
        //激活过滤条件
        if (checked_flag == false && now_BP_switch_type == BP_secon_type) {
            radio_div.children[0].checked = true;
            checked_flag = true;
        }
        add_click_updata_BP_value(radio); //给按钮绑定点击事件
    }

    if (checked_flag == false) {
        console.log('生成背包界面的过滤条件时找不到需要激活的过滤条件');
    }
}
// 向目标组件添加 点击之后过滤玩家背包物品 的功能
function add_click_updata_BP_value(target_div) {
    //输入的tip_value表示要卸下玩家身上第几个槽的技能，从0开始计数
    target_div.addEventListener('click', function () {
        if (this.id == 'BP_all') {
            //针对背包界面的“全部”按钮，额外新增关闭其他下拉框的功能
            show_dropdown_table('BP_switch_div');
        }
        let P_backpack = player.get_player_backpack();
        P_backpack.updata_BP_value();
    });
}
// 向目标组件添加 点击之后放入待出售物品界面中的功能
function add_click_sell_backpack_item(target_div, item_data) {
    target_div.addEventListener('click', () => {
        //获取当前出售数量设定
        let sell_quantity_button = document.getElementById('sell_quantity_button');
        let quantity_num = sell_quantity_button.dataset.quantity_num;

        let store_manage = global.get_store_manage();
        let sell_manage = store_manage.get_sell_manage();
        //将待出售的物品的数量设定成规定数量
        let all_flag = store_manage.set_quantity_num(quantity_num, item_data, 'sell');
        //向商店管理类添加待出售物品信息
        sell_manage.set_player_sell_goods(item_data);
        sell_manage.updata_sell_value_div();
        store_manage.updata_trade_result_div();
        //背包物品变化，更新相关界面
        let P_backpack = player.get_player_backpack();
        P_backpack.updata_BP_value();

        //关闭提示窗
        if (all_flag) {
            let tooltip = document.getElementById('tooltip');
            tooltip.CloseTip(); //清空小窗口
        }
    });
}
//获取背包物品点击之后应该发挥什么用处
function get_BP_click_use_type() {
    let place_manage = global.get_place_manage();
    let now_place_type = place_manage.get_now_place_type();
    if (now_place_type == 'store') {
        //如果玩家处于商店地点，背包中的物品点击之后会进入待出售界面
        return 'store';
    } else {
        //如果玩家处于其他的地点，背包物品点击之后正常使用
        return 'normal';
    }
}
//货币价值计算器
function calculateCurrencyCombination(targetValue, currencies) {
    // 1. 按价值从高到低排序货币
    let sortedCurrencies = new Array();
    for (let item_key in currencies) {
        sortedCurrencies.push(currencies[item_key]);
    }

    // 2. 初始化结果对象
    const result = {
        combination: {},
        totalValue: 0,
        excess: 0,
        isExact: false,
    };

    // 3. 尝试精确匹配
    let remaining = targetValue;
    for (const currency of sortedCurrencies) {
        const maxPossible = Math.min(Math.floor(remaining / currency.price), currency.num);
        result.combination[currency.key] = maxPossible;
        remaining -= maxPossible * currency.price;
    }

    // 4. 如果精确匹配成功
    if (remaining === 0) {
        result.totalValue = targetValue;
        result.isExact = true;
        return result;
    }

    // 5. 寻找最小超额组合（回溯算法）
    result.combination = {};
    let minExcess = Infinity;
    let bestCombination = null;

    function backtrack(index, currentCombination, currentValue) {
        if (currentValue >= targetValue) {
            const excess = currentValue - targetValue;
            if (excess < minExcess) {
                minExcess = excess;
                bestCombination = { ...currentCombination };
            }
            return;
        }

        if (index >= sortedCurrencies.length) {
            return;
        }

        const currency = sortedCurrencies[index];
        const maxPossible = Math.min(Math.ceil((targetValue - currentValue) / currency.price), currency.num);

        // 尝试从0到最大可能数量的所有组合
        for (let i = 0; i <= maxPossible; i++) {
            currentCombination[currency.key] = i;
            backtrack(index + 1, currentCombination, currentValue + i * currency.price);
        }

        currentCombination[currency.key] = 0; // 回溯
    }

    backtrack(0, {}, 0);

    // 6. 返回最佳组合
    if (bestCombination) {
        result.combination = bestCombination;
        result.totalValue = Object.entries(bestCombination).reduce((sum, [key, num]) => {
            const currency = sortedCurrencies.find((c) => c.key === key);
            return sum + num * currency.price;
        }, 0);
        result.excess = result.totalValue - targetValue;
    } else {
        // 7. 如果所有货币加起来都不够，返回最大可能组合
        const maxCombination = {};
        let maxTotal = 0;
        for (const currency of sortedCurrencies) {
            maxCombination[currency.key] = currency.num;
            maxTotal += currency.num * currency.price;
        }

        result.combination = maxCombination;
        result.totalValue = maxTotal;
        result.excess = maxTotal - targetValue;
    }

    return result;
}
export {};
