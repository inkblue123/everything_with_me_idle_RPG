import { addElement, addElement_botton, addElement_select } from '../../../Function/Dom_function.js';
import { set_dataset_value } from '../../../Function/Function.js';

//烹饪与锻造共用同一套配方窗口。保留 COK 样式名，元素 id 以子功能区分。
export function make_formula_panel(parent, min, sort_names, extra_title, make_name) {
    function part(container, name, cls, text, display) {
        let div = addElement(container, 'div', min + '_' + name, cls, display);
        if (text) div.textContent = text;
        return div;
    }
    let title = part(parent, 'formula_title_div', 'COK_formula_title_div');
    part(title, 'formula_title_1', 'COK_formula_title_1', '需求');
    part(title, 'formula_title_2', 'COK_formula_title_2', '产出');
    part(title, 'formula_title_3', 'COK_formula_title_3');
    let list = part(parent, 'formula_scroll_box', 'overflow_y_div COK_formula_scroll_box');
    part(list, 'formula_value_div', 'in_overflow_div');

    let choice = part(parent, 'choice_div', 'COK_choice_div');
    part(choice, 'choice_title', 'COK_choice_title', '筛选');
    let flag = part(choice, 'choice_make_flag_div', 'COK_choice_make_flag_div');
    addElement_botton(flag, min + '_choice_no_make', 'COK_choice_make_flag_button', '', '☐当前可制造');
    addElement_botton(flag, min + '_choice_can_make', 'COK_choice_make_flag_button', 'none', '☑当前可制造');
    let sort = part(choice, 'sort_type_div', 'COK_sort_type_div');
    part(sort, 'sort_label', 'COK_sort_label', '按照');
    addElement_select(sort, min + '_attr_select', 'COK_sort_select', 'COK_sort_select', '排序属性', '默认', ...sort_names);
    addElement_select(sort, min + '_dir_select', 'COK_sort_select', 'COK_sort_select', '排序方向', '降序', '升序');
    addElement_botton(sort, min + '_sort_button', 'COK_sort_button', '', '排序');

    part(parent, 'no_formula_div', 'COK_no_formula_div', '未选择要制造的配方');
    let details = part(parent, 'formula_Details_div', 'COK_formula_Details_div', '', 'none');
    let up = part(details, 'formula_Details_up_div', 'page_columns_111 formula_Details_up_div');
    let material = part(up, 'FD_N_div', 'COK_FD_N_div');
    part(material, 'FD_N_title_div', 'Details_div', '材料需求');
    let needs = part(material, 'FD_N_scroll_box', 'overflow_y_div COK_FD_N_scroll_box');
    part(needs, 'FD_N_value_div', 'in_overflow_div formula_Details_list');

    let extra = part(up, 'FD_S_div', 'COK_FD_S_div');
    part(extra, 'FD_S_title_div', 'Details_div', extra_title);
    if (min == 'COK_CD') {
        addElement_botton(extra, min + '_FD_S_clear_button', 'COK_FD_S_clear_button', '', '清空');
    } else {
        part(extra, 'FD_S_heat', 'FRG_heat');
    }
    let options = part(extra, 'FD_S_scroll_box', 'overflow_y_div COK_FD_S_scroll_box');
    part(options, 'FD_S_value_div', 'in_overflow_div formula_Details_list');
    let bench = part(up, 'FD_E_div', 'COK_FD_E_div');
    part(bench, 'FD_E_title_div', 'Details_div', '工作环境需求');
    part(bench, 'FD_E_value_div', 'COK_FD_E_value_div');

    let down = part(details, 'formula_Details_down_div', 'formula_Details_down_div');
    part(down, 'FD_P_title_div', 'Details_div', '产物');
    let quantity = addElement_botton(down, min + '_FD_P_quantity_button', 'COK_FD_P_quantity_button', '', '批量制造选择<br>-> X1');
    set_dataset_value(quantity, 'quantity_num', 1);
    part(down, 'FD_P_value_div', 'COK_FD_P_value_div');
    addElement_botton(down, min + '_FD_P_make_button', 'COK_FD_P_make_button', '', make_name);
}

//获取原料处理界面中的批量选择按钮下一个要切换到的数量
export function get_next_quantity_num(now_quantity_num) {
    let quantities = [1, 5, 10, 50, 100, 500, 1000];
    //右键选中的最大份数可能不在固定档位中，下次点击从 1 开始。
    let index = quantities.indexOf(Number(now_quantity_num));
    return quantities[(index + 1) % quantities.length];
}
