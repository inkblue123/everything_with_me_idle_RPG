import { player } from '../../../../Player/Player.js';
import { items } from '../../../../Data/Item/Item.js';
import { formulas } from '../../../../Data/Formula/Formula.js';
import { texts } from '../../../../Data/Text/Text.js';
import { enums } from '../../../../Data/Enum/Enum.js';
import { addElement, addElement_botton, add_show_Tooltip } from '../../../../Function/Dom_function.js';
import { get_item_obj, set_dataset_value } from '../../../../Function/Function.js';
import { updata_formula_UI_placeholder } from '../../../../Function/Updata_func.js';
import {
    add_formula_row, get_COK_formula_switch_type, init_COK_formula_Details_div, delete_COK_formula_Details_div,
    updata_COK_formula_Material_div, updata_COK_formula_WorkBench_div, updata_COK_formula_Product_div, updata_COK_make_button,
} from '../cooking/COK_function.js';

function get_FRG_rows(manage) {
    let choice = get_COK_formula_switch_type(manage.now_FRG_min);
    let rows = [];
    for (let id of manage.get_FRG_formulas()) {
        let cost = manage.get_FRG_cost(manage.quantity_num, id);
        if (choice.can_make_flag == 'can_make' && cost.error) continue;
        let values = [0, formulas[id].fuel_cost, formulas[id].product.num, cost.max_num];
        rows.push({ id, cost, value: values[choice.sort_attr] });
    }
    if (choice.sort_attr != '0') {
        let direction = choice.sort_dir == '0' ? -1 : 1;
        rows.sort((a, b) => direction * (a.value - b.value));
    }
    return rows;
}

function updata_FRG_list(manage) {
    let min = manage.now_FRG_min;
    let list = document.getElementById(min + '_formula_value_div');
    let rows = get_FRG_rows(manage);
    //散热时保留未变化的配方节点，避免打断悬停提示或重置滚动位置。
    let key = JSON.stringify([manage.quantity_num, rows.map(row => [row.id, !row.cost.error])]);
    if (list.dataset.rows != key) {
        list.dataset.rows = key;
        list.replaceChildren();
        if (!rows.length) {
            let tip = addElement(list, 'div', null, 'COK_formula_empty_tip');
            tip.textContent = manage.get_FRG_formulas().length ? '暂无符合条件的配方' : '未学会任何锻造配方';
        }
        for (let row of rows) {
            add_formula_row(min, row.id, !row.cost.error, () => manage.set_now_formula(row.id));
        }
    }
}

//燃料每次只选一种，按整批实际消耗显示数量。鼠标移入时沿用物品详情接口。
function updata_FRG_fuel(manage) {
    let min = manage.now_FRG_min;
    let list = document.getElementById(min + '_FD_S_value_div');
    let bp = player.get_player_backpack();
    list.replaceChildren();
    for (let id in items) {
        if (!items[id].fuel_value) continue;
        let count = bp.get_BP_Item_id_num(id);
        let button = addElement_botton(list, null, 'FRG_fuel_button');
        button.dataset.fuel = id;
        button.textContent = texts[id].item_name + ' ×' + count + ' ' + items[id].fuel_value + '点/个';
        button.setAttribute('aria-pressed', String(id == manage.fuel_id));
        button.classList.toggle('FRG_selected', id == manage.fuel_id);
        add_show_Tooltip(button, 'item', get_item_obj(id, count));
        button.addEventListener('click', () => {
            manage.fuel_id = id;
            for (let other of list.children) {
                other.classList.toggle('FRG_selected', other == button);
                other.setAttribute('aria-pressed', String(other == button));
            }
            updata_FRG_list(manage);
            updata_FRG_heat(manage);
            updata_formula_UI_placeholder(min);
        });
    }
}

export function updata_FRG_heat(manage) {
    let min = manage.now_FRG_min;
    let bench = manage.get_now_place_work_bench();
    if (min == 'FRG_EN') {
        document.getElementById('FRG_heat').textContent = '熔炉余热 ' + bench.fuel_left + ' 点';
        return;
    }
    let list = document.getElementById(min + '_formula_value_div');
    if (list.dataset.heat != bench.fuel_left) {
        list.dataset.heat = bench.fuel_left;
        updata_FRG_list(manage);
        updata_formula_UI_placeholder(min);
    }
    if (!manage.now_formula) return;
    let cost = manage.get_FRG_cost(manage.quantity_num);
    let heat = document.getElementById(min + '_FD_S_heat');
    heat.textContent = '余热' + bench.fuel_left + ' / 需' + cost.need + ' · 投' + cost.fuel_num + '个';
    heat.title = '完成后余热 ' + cost.fuel_left + ' 点，每秒减少 1 点';
    let bp = player.get_player_backpack();
    let enough = bp.get_BP_Item_id_num(manage.fuel_id) >= cost.fuel_num;
    heat.style.backgroundColor = enough ? enums.show_can_color : enums.show_nocan_color;
    updata_COK_make_button(min, !cost.error);
    let make = document.getElementById(min + '_FD_P_make_button');
    make.title = [manage.last_result, cost.error, '最多可制 ' + cost.max_num + ' 份'].filter(Boolean).join(' · ');
}

function updata_FRG_details(manage) {
    let min = manage.now_FRG_min;
    let id = manage.now_formula;
    if (!id) {
        delete_COK_formula_Details_div(min);
        return;
    }
    init_COK_formula_Details_div(min);
    updata_COK_formula_Material_div(min, id);
    let bp = player.get_player_backpack();
    let needs = document.getElementById(min + '_FD_N_value_div');
    formulas[id].material.forEach((material, i) => {
        let obj = get_item_obj(material.id, bp.get_BP_Item_id_num(material.id));
        add_show_Tooltip(needs.children[i], 'item', obj);
    });
    updata_FRG_fuel(manage);
    let bench = manage.get_now_place_work_bench();
    updata_COK_formula_WorkBench_div(min, id, bench);
    updata_COK_formula_Product_div(min, id, () => {
        let product = formulas[id].product;
        return get_item_obj(product.id, product.num * manage.quantity_num, product.equip_rarity);
    });
    updata_FRG_heat(manage);
}

export function updata_FRG_div(manage) {
    let min = manage.now_FRG_min;
    document.getElementById(min).checked = true;
    for (let key of ['FRG_SO', 'FRG_FF', 'FRG_EN']) {
        document.getElementById(key + '_value_div').style.display = key == min ? '' : 'none';
    }
    if (min == 'FRG_EN') {
        let bench = manage.get_now_place_work_bench();
        let bp = player.get_player_backpack();
        updata_FRG_heat(manage);
        document.getElementById('FRG_station').textContent = '熔炉  ' + bench.furnace + ' 级 · 冶炼矿锭，储存余热\n铁匠工作台  ' + bench.smithing_bench + ' 级 · 将矿锭锻造成品';
        let fuels = [];
        for (let id in items) {
            if (items[id].fuel_value) fuels.push(texts[id].item_name + '  ' + items[id].fuel_value + ' 点/个 · 持有 ' + bp.get_BP_Item_id_num(id));
        }
        document.getElementById('FRG_fuels').textContent = fuels.join('\n');
        return;
    }
    let quantity = document.getElementById(min + '_FD_P_quantity_button');
    set_dataset_value(quantity, 'quantity_num', manage.quantity_num);
    quantity.innerHTML = '批量制造选择<br>-> X' + manage.quantity_num;
    updata_FRG_list(manage);
    updata_FRG_details(manage);
    updata_formula_UI_placeholder(min);
}
