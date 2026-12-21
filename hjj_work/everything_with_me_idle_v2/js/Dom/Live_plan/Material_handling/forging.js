import { addElement } from '../../../Function/Dom_function.js';
import { get_dataset_value } from '../../../Function/Function.js';
import { global } from '../../../GameRun/global_manage.js';
import { make_formula_panel, get_next_quantity_num } from './formula_panel.js';

function make_forging_div(FRG_value_div) {
    for (let min of ['FRG_SO', 'FRG_FF']) {
        let panel = addElement(FRG_value_div, 'div', min + '_value_div', 'COK_son_div', min == 'FRG_SO' ? '' : 'none');
        make_formula_panel(panel, min, ['燃料', '产量', '可制'], '选用燃料', min == 'FRG_SO' ? '冶炼' : '锻造');
    }
    let env = addElement(FRG_value_div, 'div', 'FRG_EN_value_div', 'FRG_environment', 'none');
    addElement(env, 'div', 'FRG_heat', 'FRG_panel');
    addElement(env, 'div', 'FRG_station', 'FRG_panel');
    addElement(env, 'div', 'FRG_fuels', 'FRG_panel');
    addElement(env, 'div', null, 'FRG_panel').textContent =
        '每次只选一种燃料。冶炼和锻造成品共用本地熔炉，先用余热，再补足整份燃料。余热每秒减少 1 点，离开后仍会冷却。';
}

function get_forging_manage() {
    let live_plan_manage = global.get_live_plan_manage();
    return live_plan_manage.get_LP_live_skill_manage('forging_manage');
}

function set_forging_button(Live_plan) {
    Live_plan.querySelector('#FRG_SO').checked = true;
    for (let radio of Live_plan.querySelectorAll('input[name="FRG_switch"]')) {
        radio.addEventListener('click', function () {
            let manage = get_forging_manage();
            if (manage.now_FRG_min != this.id) manage.init_live_plan_game_div(this.id);
        });
    }
    for (let min of ['FRG_SO', 'FRG_FF']) {
        let get = name => Live_plan.querySelector('#' + min + '_' + name);
        function refresh() {
            let live = global.get_live_plan_manage();
            live.updata_live_plan_game_div('forging');
        }
        let all = get('choice_no_make');
        let can = get('choice_can_make');
        for (let button of [all, can]) {
            button.addEventListener('click', () => {
                all.style.display = button == all ? 'none' : '';
                can.style.display = button == can ? 'none' : '';
                refresh();
            });
        }
        get('attr_select').addEventListener('change', refresh);
        get('dir_select').addEventListener('change', refresh);
        get('sort_button').addEventListener('click', refresh);
        let quantity = get('FD_P_quantity_button');
        quantity.title = '点击切换批量数量，右键选择最大可制造数量';
        quantity.addEventListener('click', () => {
            let manage = get_forging_manage();
            manage.quantity_num = get_next_quantity_num(get_dataset_value(quantity, 'quantity_num'));
            refresh();
        });
        quantity.addEventListener('contextmenu', event => {
            event.preventDefault();
            let manage = get_forging_manage();
            let cost = manage.get_FRG_cost(1);
            if (cost.max_num > 0) manage.quantity_num = cost.max_num;
            refresh();
        });
        get('FD_P_make_button').addEventListener('click', () => {
            let live = global.get_live_plan_manage();
            live.updata_live_plan_data('forging');
        });
    }
}

export { make_forging_div, set_forging_button };
