import { items } from '../../../../Data/Item/Item.js';
import { enums } from '../../../../Data/Enum/Enum.js';
import { player } from '../../../../Player/Player.js';
import { addElement, addElement_botton, add_show_Tooltip } from '../../../../Function/Dom_function.js';
import { get_item_obj, get_dataset_value, set_dataset_value } from '../../../../Function/Function.js';

//每个地点单独保留炉火，按现实时间结算离开期间的损耗。
export function init_FRG_furnace(now_time) {
    return { fuel: 0, last_time: now_time, loss_tenths_ms: 0, speed: 1 };
}

export function settle_FRG_furnace(furnace, now_time) {
    let elapsed = Math.max(0, now_time - furnace.last_time);
    furnace.last_time = now_time;
    if (!furnace.fuel) return false;
    furnace.loss_tenths_ms += elapsed * Math.round(furnace.speed * 10);
    let loss = Math.floor(furnace.loss_tenths_ms / 10000);
    if (!loss) return false;
    furnace.fuel = Math.max(0, furnace.fuel - loss);
    furnace.loss_tenths_ms = furnace.fuel ? furnace.loss_tenths_ms % 10000 : 0;
    return true;
}

//其他可燃物只允许在锻炉手动投入。按物品 id 汇总背包里的多组物品。
export function get_FRG_fuels(other = false) {
    let backpack = player.get_player_backpack();
    let all_item = backpack.get_BP_all_item();
    let fuels = new Map();
    for (let key in all_item) {
        if (all_item[key].num <= 0) continue;
        let id = all_item[key].id;
        let item = items[id];
        let is_fuel = item.main_type == 'consumable' && item.secon_type.includes('fuel');
        if (is_fuel == other) continue;
        let value = other ? enums['other_fuel_value'][id] : item.fuel_value;
        if (!(value > 0)) continue;
        //同种装备只展示一行，提示对应最先扣除的稀有度。
        let rarity = all_item[key].equip_rarity;
        if (fuels.has(id)) {
            let fuel = fuels.get(id);
            let order = enums['special_rarity'];
            if (rarity && order.indexOf(rarity) < order.indexOf(fuel.equip_rarity)) fuel.equip_rarity = rarity;
            continue;
        }
        let num = backpack.get_BP_Item_id_num(id);
        if (num > 0) fuels.set(id, { id, value, num, equip_rarity: rarity });
    }
    return Array.from(fuels.values()).sort((a, b) => b.value - a.value);
}

//先从高到低尽量填满，再从低到高补一件能覆盖缺口的燃料。预览不改变背包。
export function select_FRG_fuel(fuels, cost, current) {
    let need = cost - current;
    let selected = [];
    for (let fuel of fuels) {
        if (need <= 0) break;
        let num = Math.min(fuel.num, Math.floor(need / fuel.value));
        if (!num) continue;
        selected.push({ id: fuel.id, num });
        need -= num * fuel.value;
    }
    if (need > 0) {
        for (let i = fuels.length - 1; i >= 0; i--) {
            let fuel = fuels[i];
            if (fuel.value < need) continue;
            let entry = selected.find(item => item.id == fuel.id);
            if (!fuel.num || (entry && entry.num >= fuel.num)) continue;
            if (entry) entry.num++;
            else selected.push({ id: fuel.id, num: 1 });
            need -= fuel.value;
            break;
        }
    }
    return { cost, current, selected, enough: need <= 0, remaining: Math.max(0, -need), missing: Math.max(0, need) };
}

export function updata_FRG_fuel_div(FRG_min, plan) {
    let value = document.getElementById(FRG_min + '_FD_F_value_div');
    let lines = ['炉内 ' + plan.current + ' / 需 ' + plan.cost];
    for (let fuel of plan.selected) lines.push(items[fuel.id].name + ' ×' + fuel.num);
    lines.push(plan.enough ? '锻造后剩 ' + plan.remaining : '还缺 ' + plan.missing);
    value.innerText = lines.join('\n');
    value.style.backgroundColor = plan.enough ? '#d8ffda' : '#ffcece';
}

export function updata_FRG_furnace_value(furnace) {
    document.getElementById('FRG_furnace_value').innerText = '炉内燃料\n' + furnace.fuel;
    let speed = Number(furnace.speed.toFixed(2));
    document.getElementById('FRG_loss_title').innerText = '锻炉燃料损耗速度  ' + speed + ' 点/秒';
    let range = document.getElementById('FRG_loss_speed');
    range.value = furnace.speed < 1 ? Math.round(furnace.speed * 10) - 10 : Math.round((furnace.speed - 1) * 10 / 9);
    range.setAttribute('aria-valuetext', speed + ' 点/秒');
}

export function updata_FRG_furnace_div(manage) {
    updata_FRG_furnace_value(manage.get_FRG_furnace());
    let list = document.getElementById('FRG_fuel_list');
    list.replaceChildren();
    let fuels = get_FRG_fuels(document.getElementById('FRG_other_tab').checked);
    list.classList.toggle('FRG_fuel_list_empty', fuels.length === 0);
    if (!fuels.length) list.innerText = '背包中没有此类物品';
    document.getElementById('FRG_add_fuel').disabled = true;
    for (let fuel of fuels) {
        let FRG_fuel_div = addElement(list, 'div', 'FRG_fuel_' + fuel.id, 'FRG_fuel_item');
        let FRG_fuel_text = addElement(FRG_fuel_div, 'div', null, 'FRG_fuel_text');
        FRG_fuel_text.innerText = items[fuel.id].name + ' ×' + fuel.num + '  +' + fuel.value;
        let item_obj = get_item_obj(fuel.id, fuel.num, fuel.equip_rarity);
        add_show_Tooltip(FRG_fuel_text, 'item', item_obj);
        set_dataset_value(FRG_fuel_div, 'item_id', fuel.id);
        set_dataset_value(FRG_fuel_div, 'use_num', 0);

        let FRG_fuel_minus_button = addElement_botton(FRG_fuel_div, null, 'FRG_fuel_minus_button', '', '−');
        let FRG_fuel_num = addElement(FRG_fuel_div, 'span', null, 'FRG_fuel_num');
        let FRG_fuel_add_button = addElement_botton(FRG_fuel_div, null, 'FRG_fuel_add_button', '', '+');
        FRG_fuel_minus_button.setAttribute('aria-label', '减少' + items[fuel.id].name);
        FRG_fuel_add_button.setAttribute('aria-label', '增加' + items[fuel.id].name);
        FRG_fuel_minus_button.disabled = true;
        FRG_fuel_num.innerText = '0';
        FRG_fuel_minus_button.addEventListener('click', function () {
            change_FRG_fuel_num(-1);
        });
        FRG_fuel_add_button.addEventListener('click', function () {
            change_FRG_fuel_num(1);
        });

        function change_FRG_fuel_num(step) {
            let use_num = get_dataset_value(FRG_fuel_div, 'use_num') + step;
            use_num = Math.max(0, Math.min(fuel.num, use_num));
            set_dataset_value(FRG_fuel_div, 'use_num', use_num);
            FRG_fuel_num.innerText = use_num;
            FRG_fuel_minus_button.disabled = use_num == 0;
            FRG_fuel_add_button.disabled = use_num == fuel.num;
            let selected = get_FRG_FD_fuel();
            document.getElementById('FRG_add_fuel').disabled = selected.length == 0;
        }
    }
}

//只读取当前分类中已选择的燃料，切换分类和投入后重新选择。
export function get_FRG_FD_fuel() {
    let list = document.getElementById('FRG_fuel_list');
    let selected = [];
    for (let row of list.children) {
        let num = get_dataset_value(row, 'use_num');
        if (num > 0) selected.push({ id: get_dataset_value(row, 'item_id'), num });
    }
    return selected;
}
