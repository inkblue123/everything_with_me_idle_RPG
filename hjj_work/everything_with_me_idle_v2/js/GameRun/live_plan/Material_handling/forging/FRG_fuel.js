import { items } from '../../../../Data/Item/Item.js';
import { player } from '../../../../Player/Player.js';
import { addElement_botton } from '../../../../Function/Dom_function.js';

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
        let id = all_item[key].id;
        let item = items[id];
        if (fuels.has(id) || !(item.fuel_value > 0)) continue;
        let is_fuel = item.main_type == 'consumable' && item.secon_type.includes('fuel');
        if (is_fuel == other) continue;
        let num = backpack.get_BP_Item_id_num(id);
        if (num > 0) fuels.set(id, { id, value: item.fuel_value, num });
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
    if (!fuels.length) list.innerText = '背包中没有此类物品';
    let submit = document.getElementById('FRG_add_fuel');
    submit.disabled = true;
    for (let fuel of fuels) {
        let label = items[fuel.id].name + ' ×' + fuel.num + '  +' + fuel.value;
        let button = addElement_botton(list, 'FRG_fuel_' + fuel.id, 'FRG_fuel_item', '', label);
        button.onclick = function () {
            manage.now_fuel = fuel.id;
            updata_FRG_furnace_div(manage);
        };
        if (fuel.id == manage.now_fuel) {
            button.classList.add('FRG_fuel_selected');
            submit.disabled = false;
        }
    }
}
