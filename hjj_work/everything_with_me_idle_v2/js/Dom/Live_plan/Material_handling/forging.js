import { addElement, addElement_botton, addElement_select } from '../../../Function/Dom_function.js';
import { get_dataset_value, set_dataset_value } from '../../../Function/Function.js';
import { global } from '../../../GameRun/global_manage.js';

//构建锻造技能的界面内容
function make_forging_div(FRG_value_div) {
    let FRG_SO_value_div = addElement(FRG_value_div, 'div', 'FRG_SO_value_div', 'COK_son_div', '');
    make_FRG_SO_value_div(FRG_SO_value_div);
    let FRG_FF_value_div = addElement(FRG_value_div, 'div', 'FRG_FF_value_div', 'COK_son_div', 'none');
    make_FRG_FF_value_div(FRG_FF_value_div);
    let FRG_EN_value_div = addElement(FRG_value_div, 'div', 'FRG_EN_value_div', 'FRG_environment', 'none');
    make_FRG_EN_value_div(FRG_EN_value_div);
}

//冶炼矿锭
function make_FRG_SO_value_div(FRG_SO_value_div) {
    //顶部配方标题
    let FRG_SO_formula_title_div = addElement(FRG_SO_value_div, 'div', 'FRG_SO_formula_title_div', 'COK_formula_title_div', '');
    let FRG_SO_formula_title_1 = addElement(FRG_SO_formula_title_div, 'div', 'FRG_SO_formula_title_1', 'COK_formula_title_1', '');
    FRG_SO_formula_title_1.innerHTML = '需求';
    let FRG_SO_formula_title_2 = addElement(FRG_SO_formula_title_div, 'div', 'FRG_SO_formula_title_2', 'COK_formula_title_2', '');
    FRG_SO_formula_title_2.innerHTML = '产出';
    addElement(FRG_SO_formula_title_div, 'div', 'FRG_SO_formula_title_3', 'COK_formula_title_3', '');

    //配方列表
    let FRG_SO_formula_scroll_box = addElement(FRG_SO_value_div, 'div', 'FRG_SO_formula_scroll_box', 'overflow_y_div COK_formula_scroll_box', '');
    addElement(FRG_SO_formula_scroll_box, 'div', 'FRG_SO_formula_value_div', 'in_overflow_div', '');

    //筛选和排序
    let FRG_SO_choice_div = addElement(FRG_SO_value_div, 'div', 'FRG_SO_choice_div', 'COK_choice_div', '');
    let FRG_SO_choice_title = addElement(FRG_SO_choice_div, 'div', 'FRG_SO_choice_title', 'COK_choice_title', '');
    FRG_SO_choice_title.innerHTML = '筛选';
    let FRG_SO_choice_make_flag_div = addElement(FRG_SO_choice_div, 'div', 'FRG_SO_choice_make_flag_div', 'COK_choice_make_flag_div', '');
    addElement_botton(FRG_SO_choice_make_flag_div, 'FRG_SO_choice_no_make', 'COK_choice_make_flag_button', '', '☐当前可制造');
    addElement_botton(FRG_SO_choice_make_flag_div, 'FRG_SO_choice_can_make', 'COK_choice_make_flag_button', 'none', '☑当前可制造');
    let FRG_SO_sort_type_div = addElement(FRG_SO_choice_div, 'div', 'FRG_SO_sort_type_div', 'COK_sort_type_div', '');
    let FRG_SO_sort_label = addElement(FRG_SO_sort_type_div, 'div', 'FRG_SO_sort_label', 'COK_sort_label', '');
    FRG_SO_sort_label.innerHTML = '按照';
    addElement_select(FRG_SO_sort_type_div, 'FRG_SO_attr_select', 'COK_sort_select', 'COK_sort_select', '排序属性', '默认', '燃料', '产量', '可制');
    addElement_select(FRG_SO_sort_type_div, 'FRG_SO_dir_select', 'COK_sort_select', 'COK_sort_select', '排序方向', '降序', '升序');
    addElement_botton(FRG_SO_sort_type_div, 'FRG_SO_sort_button', 'COK_sort_button', '', '排序');

    //未选择配方时的填充
    let FRG_SO_no_formula_div = addElement(FRG_SO_value_div, 'div', 'FRG_SO_no_formula_div', 'COK_no_formula_div', '');
    FRG_SO_no_formula_div.innerHTML = '未选择要制造的配方';

    //配方详情
    let FRG_SO_formula_Details_div = addElement(FRG_SO_value_div, 'div', 'FRG_SO_formula_Details_div', 'COK_formula_Details_div', 'none');
    let FRG_SO_formula_Details_up_div = addElement(FRG_SO_formula_Details_div, 'div', 'FRG_SO_formula_Details_up_div', 'page_columns_111 formula_Details_up_div', '');

    //材料需求
    let FRG_SO_FD_N_div = addElement(FRG_SO_formula_Details_up_div, 'div', 'FRG_SO_FD_N_div', 'COK_FD_N_div', '');
    let FRG_SO_FD_N_title_div = addElement(FRG_SO_FD_N_div, 'div', 'FRG_SO_FD_N_title_div', 'Details_div', '');
    FRG_SO_FD_N_title_div.innerHTML = '材料需求';
    let FRG_SO_FD_N_scroll_box = addElement(FRG_SO_FD_N_div, 'div', 'FRG_SO_FD_N_scroll_box', 'overflow_y_div COK_FD_N_scroll_box', '');
    addElement(FRG_SO_FD_N_scroll_box, 'div', 'FRG_SO_FD_N_value_div', 'in_overflow_div formula_Details_list', '');

    //选择燃料
    let FRG_SO_FD_S_div = addElement(FRG_SO_formula_Details_up_div, 'div', 'FRG_SO_FD_S_div', 'COK_FD_S_div', '');
    let FRG_SO_FD_S_title_div = addElement(FRG_SO_FD_S_div, 'div', 'FRG_SO_FD_S_title_div', 'Details_div', '');
    FRG_SO_FD_S_title_div.innerHTML = '选用燃料';
    addElement(FRG_SO_FD_S_div, 'div', 'FRG_SO_FD_S_heat', 'FRG_heat', '');
    let FRG_SO_FD_S_scroll_box = addElement(FRG_SO_FD_S_div, 'div', 'FRG_SO_FD_S_scroll_box', 'overflow_y_div COK_FD_S_scroll_box', '');
    addElement(FRG_SO_FD_S_scroll_box, 'div', 'FRG_SO_FD_S_value_div', 'in_overflow_div formula_Details_list', '');

    //工作环境需求
    let FRG_SO_FD_E_div = addElement(FRG_SO_formula_Details_up_div, 'div', 'FRG_SO_FD_E_div', 'COK_FD_E_div', '');
    let FRG_SO_FD_E_title_div = addElement(FRG_SO_FD_E_div, 'div', 'FRG_SO_FD_E_title_div', 'Details_div', '');
    FRG_SO_FD_E_title_div.innerHTML = '工作环境需求';
    addElement(FRG_SO_FD_E_div, 'div', 'FRG_SO_FD_E_value_div', 'COK_FD_E_value_div', '');

    //批量制造和产物
    let FRG_SO_formula_Details_down_div = addElement(FRG_SO_formula_Details_div, 'div', 'FRG_SO_formula_Details_down_div', 'formula_Details_down_div', '');
    let FRG_SO_FD_P_title_div = addElement(FRG_SO_formula_Details_down_div, 'div', 'FRG_SO_FD_P_title_div', 'Details_div', '');
    FRG_SO_FD_P_title_div.innerHTML = '产物';
    let FRG_SO_FD_P_quantity_button = addElement_botton(FRG_SO_formula_Details_down_div, 'FRG_SO_FD_P_quantity_button', 'COK_FD_P_quantity_button', '', '批量制造选择<br>-> X1');
    set_dataset_value(FRG_SO_FD_P_quantity_button, 'quantity_num', 1);
    addElement(FRG_SO_formula_Details_down_div, 'div', 'FRG_SO_FD_P_value_div', 'COK_FD_P_value_div', '');
    addElement_botton(FRG_SO_formula_Details_down_div, 'FRG_SO_FD_P_make_button', 'COK_FD_P_make_button', '', '冶炼');
}

//锻造成品
function make_FRG_FF_value_div(FRG_FF_value_div) {
    //顶部配方标题
    let FRG_FF_formula_title_div = addElement(FRG_FF_value_div, 'div', 'FRG_FF_formula_title_div', 'COK_formula_title_div', '');
    let FRG_FF_formula_title_1 = addElement(FRG_FF_formula_title_div, 'div', 'FRG_FF_formula_title_1', 'COK_formula_title_1', '');
    FRG_FF_formula_title_1.innerHTML = '需求';
    let FRG_FF_formula_title_2 = addElement(FRG_FF_formula_title_div, 'div', 'FRG_FF_formula_title_2', 'COK_formula_title_2', '');
    FRG_FF_formula_title_2.innerHTML = '产出';
    addElement(FRG_FF_formula_title_div, 'div', 'FRG_FF_formula_title_3', 'COK_formula_title_3', '');

    //配方列表
    let FRG_FF_formula_scroll_box = addElement(FRG_FF_value_div, 'div', 'FRG_FF_formula_scroll_box', 'overflow_y_div COK_formula_scroll_box', '');
    addElement(FRG_FF_formula_scroll_box, 'div', 'FRG_FF_formula_value_div', 'in_overflow_div', '');

    //筛选和排序
    let FRG_FF_choice_div = addElement(FRG_FF_value_div, 'div', 'FRG_FF_choice_div', 'COK_choice_div', '');
    let FRG_FF_choice_title = addElement(FRG_FF_choice_div, 'div', 'FRG_FF_choice_title', 'COK_choice_title', '');
    FRG_FF_choice_title.innerHTML = '筛选';
    let FRG_FF_choice_make_flag_div = addElement(FRG_FF_choice_div, 'div', 'FRG_FF_choice_make_flag_div', 'COK_choice_make_flag_div', '');
    addElement_botton(FRG_FF_choice_make_flag_div, 'FRG_FF_choice_no_make', 'COK_choice_make_flag_button', '', '☐当前可制造');
    addElement_botton(FRG_FF_choice_make_flag_div, 'FRG_FF_choice_can_make', 'COK_choice_make_flag_button', 'none', '☑当前可制造');
    let FRG_FF_sort_type_div = addElement(FRG_FF_choice_div, 'div', 'FRG_FF_sort_type_div', 'COK_sort_type_div', '');
    let FRG_FF_sort_label = addElement(FRG_FF_sort_type_div, 'div', 'FRG_FF_sort_label', 'COK_sort_label', '');
    FRG_FF_sort_label.innerHTML = '按照';
    addElement_select(FRG_FF_sort_type_div, 'FRG_FF_attr_select', 'COK_sort_select', 'COK_sort_select', '排序属性', '默认', '燃料', '产量', '可制');
    addElement_select(FRG_FF_sort_type_div, 'FRG_FF_dir_select', 'COK_sort_select', 'COK_sort_select', '排序方向', '降序', '升序');
    addElement_botton(FRG_FF_sort_type_div, 'FRG_FF_sort_button', 'COK_sort_button', '', '排序');

    //未选择配方时的填充
    let FRG_FF_no_formula_div = addElement(FRG_FF_value_div, 'div', 'FRG_FF_no_formula_div', 'COK_no_formula_div', '');
    FRG_FF_no_formula_div.innerHTML = '未选择要制造的配方';

    //配方详情
    let FRG_FF_formula_Details_div = addElement(FRG_FF_value_div, 'div', 'FRG_FF_formula_Details_div', 'COK_formula_Details_div', 'none');
    let FRG_FF_formula_Details_up_div = addElement(FRG_FF_formula_Details_div, 'div', 'FRG_FF_formula_Details_up_div', 'page_columns_111 formula_Details_up_div', '');

    //材料需求
    let FRG_FF_FD_N_div = addElement(FRG_FF_formula_Details_up_div, 'div', 'FRG_FF_FD_N_div', 'COK_FD_N_div', '');
    let FRG_FF_FD_N_title_div = addElement(FRG_FF_FD_N_div, 'div', 'FRG_FF_FD_N_title_div', 'Details_div', '');
    FRG_FF_FD_N_title_div.innerHTML = '材料需求';
    let FRG_FF_FD_N_scroll_box = addElement(FRG_FF_FD_N_div, 'div', 'FRG_FF_FD_N_scroll_box', 'overflow_y_div COK_FD_N_scroll_box', '');
    addElement(FRG_FF_FD_N_scroll_box, 'div', 'FRG_FF_FD_N_value_div', 'in_overflow_div formula_Details_list', '');

    //选择燃料
    let FRG_FF_FD_S_div = addElement(FRG_FF_formula_Details_up_div, 'div', 'FRG_FF_FD_S_div', 'COK_FD_S_div', '');
    let FRG_FF_FD_S_title_div = addElement(FRG_FF_FD_S_div, 'div', 'FRG_FF_FD_S_title_div', 'Details_div', '');
    FRG_FF_FD_S_title_div.innerHTML = '选用燃料';
    addElement(FRG_FF_FD_S_div, 'div', 'FRG_FF_FD_S_heat', 'FRG_heat', '');
    let FRG_FF_FD_S_scroll_box = addElement(FRG_FF_FD_S_div, 'div', 'FRG_FF_FD_S_scroll_box', 'overflow_y_div COK_FD_S_scroll_box', '');
    addElement(FRG_FF_FD_S_scroll_box, 'div', 'FRG_FF_FD_S_value_div', 'in_overflow_div formula_Details_list', '');

    //工作环境需求
    let FRG_FF_FD_E_div = addElement(FRG_FF_formula_Details_up_div, 'div', 'FRG_FF_FD_E_div', 'COK_FD_E_div', '');
    let FRG_FF_FD_E_title_div = addElement(FRG_FF_FD_E_div, 'div', 'FRG_FF_FD_E_title_div', 'Details_div', '');
    FRG_FF_FD_E_title_div.innerHTML = '工作环境需求';
    addElement(FRG_FF_FD_E_div, 'div', 'FRG_FF_FD_E_value_div', 'COK_FD_E_value_div', '');

    //批量制造和产物
    let FRG_FF_formula_Details_down_div = addElement(FRG_FF_formula_Details_div, 'div', 'FRG_FF_formula_Details_down_div', 'formula_Details_down_div', '');
    let FRG_FF_FD_P_title_div = addElement(FRG_FF_formula_Details_down_div, 'div', 'FRG_FF_FD_P_title_div', 'Details_div', '');
    FRG_FF_FD_P_title_div.innerHTML = '产物';
    let FRG_FF_FD_P_quantity_button = addElement_botton(FRG_FF_formula_Details_down_div, 'FRG_FF_FD_P_quantity_button', 'COK_FD_P_quantity_button', '', '批量制造选择<br>-> X1');
    set_dataset_value(FRG_FF_FD_P_quantity_button, 'quantity_num', 1);
    addElement(FRG_FF_formula_Details_down_div, 'div', 'FRG_FF_FD_P_value_div', 'COK_FD_P_value_div', '');
    addElement_botton(FRG_FF_formula_Details_down_div, 'FRG_FF_FD_P_make_button', 'COK_FD_P_make_button', '', '锻造');
}

//工作环境详情
function make_FRG_EN_value_div(FRG_EN_value_div) {
    addElement(FRG_EN_value_div, 'div', 'FRG_heat', 'FRG_panel');
    addElement(FRG_EN_value_div, 'div', 'FRG_station', 'FRG_panel');
    addElement(FRG_EN_value_div, 'div', 'FRG_fuels', 'FRG_panel');
    let FRG_EN_desc = addElement(FRG_EN_value_div, 'div', null, 'FRG_panel');
    FRG_EN_desc.innerHTML = '每次只选一种燃料。冶炼和锻造成品共用本地熔炉，先用余热，再补足整份燃料。余热每秒减少 1 点，离开后仍会冷却。';
}

//为锻造界面中的按钮添加交互逻辑
function set_forging_button(Live_plan) {
    Live_plan.querySelector('#FRG_SO').checked = true;
    let radios = Live_plan.querySelectorAll('input[type="radio"][name="FRG_switch"]');
    radios.forEach((radio) => {
        radio.addEventListener('click', function () {
            let live_plan_manage = global.get_live_plan_manage();
            let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
            if (forging_manage.now_FRG_min != this.id) {
                forging_manage.init_live_plan_game_div(this.id);
            }
        });
    });
    let FRG_value_div = Live_plan.querySelector('#FRG_value_div');
    set_FRG_SO_button(FRG_value_div);
    set_FRG_FF_button(FRG_value_div);
    set_FRG_EN_button(FRG_value_div);
}

//冶炼矿锭界面按钮
function set_FRG_SO_button(FRG_value_div) {
    let FRG_SO_choice_no_make = FRG_value_div.querySelector('#FRG_SO_choice_no_make');
    let FRG_SO_choice_can_make = FRG_value_div.querySelector('#FRG_SO_choice_can_make');
    FRG_SO_choice_no_make.onclick = function () {
        FRG_SO_choice_no_make.style.display = 'none';
        FRG_SO_choice_can_make.style.display = '';
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_game_div('forging');
    };
    FRG_SO_choice_can_make.onclick = function () {
        FRG_SO_choice_no_make.style.display = '';
        FRG_SO_choice_can_make.style.display = 'none';
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_game_div('forging');
    };

    let FRG_SO_quantity_button = FRG_value_div.querySelector('#FRG_SO_FD_P_quantity_button');
    FRG_SO_quantity_button.title = '点击切换批量数量，右键选择最大可制造数量';
    FRG_SO_quantity_button.addEventListener('click', function () {
        let now_quantity_num = get_dataset_value(this, 'quantity_num');
        let next_quantity_num = get_FRG_next_quantity_num(now_quantity_num);
        let live_plan_manage = global.get_live_plan_manage();
        let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
        forging_manage.quantity_num = next_quantity_num;
        forging_manage.updata_live_plan_div();
    });
    FRG_SO_quantity_button.addEventListener('contextmenu', function (event) {
        event.preventDefault();
        let live_plan_manage = global.get_live_plan_manage();
        let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
        let cost = forging_manage.get_FRG_cost(1);
        if (cost.max_num > 0) forging_manage.quantity_num = cost.max_num;
        forging_manage.updata_live_plan_div();
    });
    let FRG_SO_FD_P_make_button = FRG_value_div.querySelector('#FRG_SO_FD_P_make_button');
    FRG_SO_FD_P_make_button.addEventListener('click', function () {
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_data('forging');
    });

    let FRG_SO_attr_select = FRG_value_div.querySelector('#FRG_SO_attr_select');
    let FRG_SO_dir_select = FRG_value_div.querySelector('#FRG_SO_dir_select');
    let FRG_SO_sort_button = FRG_value_div.querySelector('#FRG_SO_sort_button');
    FRG_SO_attr_select.addEventListener('change', updata_FRG_sort);
    FRG_SO_dir_select.addEventListener('change', updata_FRG_sort);
    FRG_SO_sort_button.addEventListener('click', updata_FRG_sort);
}

//锻造成品界面按钮
function set_FRG_FF_button(FRG_value_div) {
    let FRG_FF_choice_no_make = FRG_value_div.querySelector('#FRG_FF_choice_no_make');
    let FRG_FF_choice_can_make = FRG_value_div.querySelector('#FRG_FF_choice_can_make');
    FRG_FF_choice_no_make.onclick = function () {
        FRG_FF_choice_no_make.style.display = 'none';
        FRG_FF_choice_can_make.style.display = '';
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_game_div('forging');
    };
    FRG_FF_choice_can_make.onclick = function () {
        FRG_FF_choice_no_make.style.display = '';
        FRG_FF_choice_can_make.style.display = 'none';
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_game_div('forging');
    };

    let FRG_FF_quantity_button = FRG_value_div.querySelector('#FRG_FF_FD_P_quantity_button');
    FRG_FF_quantity_button.title = '点击切换批量数量，右键选择最大可制造数量';
    FRG_FF_quantity_button.addEventListener('click', function () {
        let now_quantity_num = get_dataset_value(this, 'quantity_num');
        let next_quantity_num = get_FRG_next_quantity_num(now_quantity_num);
        let live_plan_manage = global.get_live_plan_manage();
        let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
        forging_manage.quantity_num = next_quantity_num;
        forging_manage.updata_live_plan_div();
    });
    FRG_FF_quantity_button.addEventListener('contextmenu', function (event) {
        event.preventDefault();
        let live_plan_manage = global.get_live_plan_manage();
        let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
        let cost = forging_manage.get_FRG_cost(1);
        if (cost.max_num > 0) forging_manage.quantity_num = cost.max_num;
        forging_manage.updata_live_plan_div();
    });
    let FRG_FF_FD_P_make_button = FRG_value_div.querySelector('#FRG_FF_FD_P_make_button');
    FRG_FF_FD_P_make_button.addEventListener('click', function () {
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_data('forging');
    });

    let FRG_FF_attr_select = FRG_value_div.querySelector('#FRG_FF_attr_select');
    let FRG_FF_dir_select = FRG_value_div.querySelector('#FRG_FF_dir_select');
    let FRG_FF_sort_button = FRG_value_div.querySelector('#FRG_FF_sort_button');
    FRG_FF_attr_select.addEventListener('change', updata_FRG_sort);
    FRG_FF_dir_select.addEventListener('change', updata_FRG_sort);
    FRG_FF_sort_button.addEventListener('click', updata_FRG_sort);
}

//工作环境详情暂无操作按钮
function set_FRG_EN_button(FRG_value_div) {}

function updata_FRG_sort() {
    let live_plan_manage = global.get_live_plan_manage();
    live_plan_manage.updata_live_plan_game_div('forging');
}

//切换批量制造数量
function get_FRG_next_quantity_num(now_quantity_num) {
    let quantities = [1, 5, 10, 50, 100, 500, 1000];
    let index = quantities.indexOf(Number(now_quantity_num));
    return quantities[(index + 1) % quantities.length];
}

export { make_forging_div, set_forging_button };
