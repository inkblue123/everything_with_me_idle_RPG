import { crtElement, addElement, addElement_botton, addElement_radio } from '../../../Function/Dom_function.js';
import { get_dataset_value, set_dataset_value } from '../../../Function/Function.js';
import { change_FRG_EN_div } from '../../../GameRun/live_plan/Material_handling/forging/FRG_environment.js';
import { global } from '../../../GameRun/global_manage.js';

var last_FRG_switch = 'FRG_FF';

//构建锻造技能的界面内容
function make_forging_div(FRG_value_div) {
    //锻造第一个子界面，锻造界面
    let FRG_FF_value_div = addElement(FRG_value_div, 'div', 'FRG_FF_value_div', 'FRG_son_div', '');
    make_FRG_FF_value_div(FRG_FF_value_div);
    //锻造第二个子界面，配方筛选的筛选界面
    let FRG_FL_value_div = addElement(FRG_value_div, 'div', 'FRG_FL_value_div', 'FRG_son_div', 'none');
    make_FRG_FL_value_div(FRG_FL_value_div);
    //锻造第三个子界面，配方筛选的锻造界面
    let FRG_FM_value_div = addElement(FRG_value_div, 'div', 'FRG_FM_value_div', 'FRG_son_div', 'none');
    make_FRG_FM_value_div(FRG_FM_value_div);
    //锻造第四个子界面，锻炉详情界面
    let FRG_FD_value_div = addElement(FRG_value_div, 'div', 'FRG_FD_value_div', 'FRG_son_div', 'none');
    make_FRG_FD_value_div(FRG_FD_value_div);
    //锻造第五个子界面，工作环境界面
    let FRG_EN_value_div = addElement(FRG_value_div, 'div', 'FRG_EN_value_div', 'FRG_son_div', 'none');
    make_FRG_EN_value_div(FRG_EN_value_div);
}
//锻造第一个子界面，锻造界面
function make_FRG_FF_value_div(FRG_FF_value_div) {
    //顶部配方标题
    let FRG_FF_formula_title_div = addElement(FRG_FF_value_div, 'div', 'FRG_FF_formula_title_div', 'FRG_formula_title_div', '');
    let FRG_FF_formula_title_1 = addElement(FRG_FF_formula_title_div, 'div', 'FRG_FF_formula_title_1', 'FRG_formula_title_1', '');
    FRG_FF_formula_title_1.innerHTML = '需求';
    let FRG_FF_formula_title_2 = addElement(FRG_FF_formula_title_div, 'div', 'FRG_FF_formula_title_2', 'FRG_formula_title_2', '');
    FRG_FF_formula_title_2.innerHTML = '产出';
    let FRG_FF_formula_title_3 = addElement(FRG_FF_formula_title_div, 'div', 'FRG_FF_formula_title_3', 'FRG_formula_title_3', '');
    // FRG_FF_formula_title_3.innerHTML = '占位';

    //容纳所有配方内容div
    let FRG_FF_formula_scroll_box = addElement(FRG_FF_value_div, 'div', 'FRG_FF_formula_scroll_box', 'overflow_y_div FRG_formula_scroll_box', '');
    var FRG_FF_formula_value_div = addElement(FRG_FF_formula_scroll_box, 'div', 'FRG_FF_formula_value_div', 'in_overflow_div');

    //选择div
    let FRG_FF_choice_div = addElement(FRG_FF_value_div, 'div', 'FRG_FF_choice_div', 'FRG_choice_div', '');
    //标题
    let FRG_FF_choice_title = addElement(FRG_FF_choice_div, 'div', 'FRG_FF_choice_title', 'FRG_choice_title', '');
    FRG_FF_choice_title.innerHTML = '筛选';
    //可否锻造筛选按钮
    let FRG_FF_choice_make_flag_div = addElement(FRG_FF_choice_div, 'div', 'FRG_FF_choice_make_flag_div', 'FRG_choice_make_flag_div', '');
    let FRG_FF_choice_no_make = addElement_botton(
        FRG_FF_choice_make_flag_div,
        'FRG_FF_choice_no_make',
        'FRG_choice_make_flag_button',
        '',
        '☐当前可锻造'
    );
    let FRG_FF_choice_can_make = addElement_botton(
        FRG_FF_choice_make_flag_div,
        'FRG_FF_choice_can_make',
        'FRG_choice_make_flag_button',
        'none',
        '☑当前可锻造'
    );
    //类型筛选多选框
    let FRG_FF_choice_type_div = addElement(FRG_FF_choice_div, 'div', 'FRG_FF_choice_type_div', 'FRG_choice_type_div', '');
    var FRG_FF_type_A_div = addElement(FRG_FF_choice_type_div, 'div', 'FRG_FF_type_A_div', 'radio_div div_switch_radio');
    addElement_radio(FRG_FF_type_A_div, 'FRG_FF_T_A_switch_button', 'FRG_FF_type_switch', 'FRG_FF_T_A', '全部');
    FRG_FF_type_A_div.children[0].checked = true; //初始激活该按钮
    var FRG_FF_type_E_div = addElement(FRG_FF_choice_type_div, 'div', 'FRG_FF_type_E_div', 'radio_div div_switch_radio');
    addElement_radio(FRG_FF_type_E_div, 'FRG_FF_T_E_switch_button', 'FRG_FF_type_switch', 'FRG_FF_T_E', '产出装备');
    var FRG_FF_type_C_div = addElement(FRG_FF_choice_type_div, 'div', 'FRG_FF_type_C_div', 'radio_div div_switch_radio');
    addElement_radio(FRG_FF_type_C_div, 'FRG_FF_T_C_switch_button', 'FRG_FF_type_switch', 'FRG_FF_T_C', '产出\n消耗品');
    var FRG_FF_type_M_div = addElement(FRG_FF_choice_type_div, 'div', 'FRG_FF_type_M_div', 'radio_div div_switch_radio');
    addElement_radio(FRG_FF_type_M_div, 'FRG_FF_T_M_switch_button', 'FRG_FF_type_switch', 'FRG_FF_T_M', '产出材料');

    //没有选择配方时的填充
    let FRG_FF_no_formula_div = addElement(FRG_FF_value_div, 'div', 'FRG_FF_no_formula_div', 'FRG_no_formula_div', 'none');
    FRG_FF_no_formula_div.innerHTML = '未选择要锻造的配方';
    //选定配方详情div
    let FRG_FF_formula_Details_div = addElement(FRG_FF_value_div, 'div', 'FRG_FF_formula_Details_div', 'FRG_formula_Details_div', '');
    let FRG_FF_formula_Details_up_div = addElement(FRG_FF_formula_Details_div, 'div', 'FRG_FF_formula_Details_up_div', 'FRG_formula_Details_up_div');
    //需求详情
    let FRG_FF_FD_N_div = addElement(FRG_FF_formula_Details_up_div, 'div', 'FRG_FF_FD_N_div', 'FRG_FD_N_div', '');
    //标题
    let FRG_FF_FD_N_title_div = addElement(FRG_FF_FD_N_div, 'div', 'FRG_FF_FD_N_title_div', 'Details_div', '');
    FRG_FF_FD_N_title_div.innerHTML = '材料需求';
    //所有需求材料
    let FRG_FF_FD_N_scroll_box = addElement(FRG_FF_FD_N_div, 'div', 'FRG_FF_FD_N_scroll_box', 'overflow_y_div FRG_FD_N_scroll_box', '');
    var FRG_FF_FD_N_value_div = addElement(FRG_FF_FD_N_scroll_box, 'div', 'FRG_FF_FD_N_value_div', 'in_overflow_div');
    //显示自动选料预览
    let FRG_FF_FD_F_div = addElement(FRG_FF_formula_Details_up_div, 'div', 'FRG_FF_FD_F_div', 'FRG_FD_F_div');
    let FRG_FF_FD_F_title_div = addElement(FRG_FF_FD_F_div, 'div', 'FRG_FF_FD_F_title_div', 'Details_div');
    FRG_FF_FD_F_title_div.innerHTML = '燃料需求';
    addElement(FRG_FF_FD_F_div, 'div', 'FRG_FF_FD_F_value_div', 'FRG_FD_F_value_div');
    //工作环境详情
    let FRG_FF_FD_E_div = addElement(FRG_FF_formula_Details_up_div, 'div', 'FRG_FF_FD_E_div', 'FRG_FD_E_div', '');
    //标题
    let FRG_FF_FD_E_title_div = addElement(FRG_FF_FD_E_div, 'div', 'FRG_FF_FD_E_title_div', 'Details_div', '');
    FRG_FF_FD_E_title_div.innerHTML = '工作环境';
    //当前选定
    let FRG_FF_FD_E_value_div = addElement(FRG_FF_FD_E_div, 'div', 'FRG_FF_FD_E_value_div', 'FRG_FD_E_value_div', '');

    //产物详情
    let FRG_FF_FD_P_div = addElement(FRG_FF_formula_Details_div, 'div', 'FRG_FF_FD_P_div', 'FRG_formula_Details_down_div', '');
    let FRG_FF_FD_P_title_div = addElement(FRG_FF_FD_P_div, 'div', 'FRG_FF_FD_P_title_div', 'Details_div', '');
    FRG_FF_FD_P_title_div.innerHTML = '产出';
    var FRG_FF_FD_P_value_div = addElement(FRG_FF_FD_P_div, 'div', 'FRG_FF_FD_P_value_div', 'FRG_FD_P_value_div');
    let FRG_FF_FD_P_quantity_button = addElement_botton(
        FRG_FF_FD_P_div,
        'FRG_FF_FD_P_quantity_button',
        'FRG_FD_P_quantity_button',
        undefined,
        '批量 X1'
    );
    set_dataset_value(FRG_FF_FD_P_quantity_button, 'quantity_num', 1);

    let FRG_FF_FD_P_make_button = addElement_botton(FRG_FF_FD_P_div, 'FRG_FF_FD_P_make_button', 'FRG_FD_P_make_button', undefined, '锻造');
}
//锻造第二个子界面，配方筛选的筛选界面
function make_FRG_FL_value_div(FRG_FL_value_div) {
    //顶部配方标题
    let FRG_FL_up_title_div = addElement(FRG_FL_value_div, 'div', 'FRG_FL_up_title_div', 'FRG_FL_title_div', '');
    FRG_FL_up_title_div.innerHTML = '选择一种需求材料，以查询所有用到它的配方<br>或者选择一种产物，以查询所有可以产出它的配方';

    //需求筛选部分
    let FRG_FL_N_div = addElement(FRG_FL_value_div, 'div', '', 'FRG_FL_NorP_div', '');
    //需求筛选标题
    let FRG_FL_N_choice_title_div = addElement(FRG_FL_N_div, 'div', '', 'FRG_FL_title_div', '');
    FRG_FL_N_choice_title_div.innerHTML = '需求筛选';
    //需求筛选方式多选框
    let FRG_FL_N_choice_type_div = addElement(FRG_FL_N_div, 'div', '', 'FRG_FL_choice_type_div', '');
    var FRG_FL_N_choice_type_A_div = addElement(
        FRG_FL_N_choice_type_div,
        'div',
        'FRG_FL_N_choice_type_A_div',
        'radio_div FRG_FL_choice_type_button '
    );
    addElement_radio(
        FRG_FL_N_choice_type_A_div,
        'FRG_FL_N_T_A_switch_button',
        'FRG_FL_N_type_switch',
        'FRG_FL_N_T_A',
        '从所有配方涉及的需求物品中选择'
    );
    FRG_FL_N_choice_type_A_div.children[0].checked = true; //初始激活该按钮
    var FRG_FL_N_choice_type_E_div = addElement(
        FRG_FL_N_choice_type_div,
        'div',
        'FRG_FL_N_choice_type_E_div',
        'radio_div FRG_FL_choice_type_button '
    );
    addElement_radio(FRG_FL_N_choice_type_E_div, 'FRG_FL_N_T_E_switch_button', 'FRG_FL_N_type_switch', 'FRG_FL_N_T_E', '从当前拥有的可用物品选择');

    //需求材料筛选内容
    let FRG_FL_N_choice_value_div = addElement(FRG_FL_N_div, 'div', '', 'FRG_FL_choice_value_div', '');
    //需求大类筛选
    let FRG_FL_N_main_type_choice_div = addElement(
        FRG_FL_N_choice_value_div,
        'div',
        'FRG_FL_N_main_type_choice_div',
        'FRG_FL_item_type_choice_div',
        ''
    );
    let FRG_FL_N_main_type_choice_title = addElement(FRG_FL_N_main_type_choice_div, 'div', 'FRG_FL_N_main_type_choice_title', 'FRG_FL_title_div', '');
    FRG_FL_N_main_type_choice_title.innerHTML = '需求材料大类';
    let FRG_FL_N_main_type_delete_button = addElement_botton(
        FRG_FL_N_main_type_choice_div,
        'FRG_FL_N_main_type_delete_button',
        'FRG_FL_delete_or_set_button',
        'none',
        '清空筛选'
    );

    let FRG_FL_N_main_type_choice_scroll_box = addElement(
        FRG_FL_N_main_type_choice_div,
        'div',
        'FRG_FL_N_main_type_choice_scroll_box',
        'overflow_y_div FRG_FL_scroll_box',
        ''
    );
    var FRG_FL_N_main_type_choice_value = addElement(
        FRG_FL_N_main_type_choice_scroll_box,
        'div',
        'FRG_FL_N_main_type_choice_value',
        'in_overflow_div'
    );

    let FRG_FL_N_main_type_set_button = addElement_botton(
        FRG_FL_N_main_type_choice_div,
        'FRG_FL_N_main_type_set_button',
        'FRG_FL_delete_or_set_button',
        'none',
        '确认筛选'
    );

    //需求小类筛选
    let FRG_FL_N_secon_type_choice_div = addElement(
        FRG_FL_N_choice_value_div,
        'div',
        'FRG_FL_N_secon_type_choice_div',
        'FRG_FL_item_type_choice_div',
        ''
    );
    let FRG_FL_N_secon_type_choice_title = addElement(
        FRG_FL_N_secon_type_choice_div,
        'div',
        'FRG_FL_N_secon_type_choice_title',
        'FRG_FL_title_div',
        ''
    );
    FRG_FL_N_secon_type_choice_title.innerHTML = '需求材料小类';
    let FRG_FL_N_secon_type_delete_button = addElement_botton(
        FRG_FL_N_secon_type_choice_div,
        'FRG_FL_N_secon_type_delete_button',
        'FRG_FL_delete_or_set_button',
        'none',
        '清空筛选'
    );

    let FRG_FL_N_secon_type_choice_scroll_box = addElement(
        FRG_FL_N_secon_type_choice_div,
        'div',
        'FRG_FL_N_secon_type_choice_scroll_box',
        'overflow_y_div FRG_FL_scroll_box',
        ''
    );
    var FRG_FL_N_secon_type_choice_value = addElement(
        FRG_FL_N_secon_type_choice_scroll_box,
        'div',
        'FRG_FL_N_secon_type_choice_value',
        'in_overflow_div'
    );
    let FRG_FL_N_secon_type_set_button = addElement_botton(
        FRG_FL_N_secon_type_choice_div,
        'FRG_FL_N_secon_type_set_button',
        'FRG_FL_delete_or_set_button',
        'none',
        '确认筛选'
    );

    //具体需求材料筛选
    let FRG_FL_N_item_choice_div = addElement(FRG_FL_N_choice_value_div, 'div', '', 'FRG_FL_item_choice_div', '');
    let FRG_FL_N_item_choice_title = addElement(FRG_FL_N_item_choice_div, 'div', 'FRG_FL_N_item_choice_title', 'FRG_FL_title_div', '');
    FRG_FL_N_item_choice_title.innerHTML = '选择一样物品进行查询';
    let FRG_FL_N_item_delete_button = addElement_botton(
        FRG_FL_N_item_choice_div,
        'FRG_FL_N_item_delete_button',
        'FRG_FL_delete_or_set_button',
        'none',
        '清空筛选'
    );

    let FRG_FL_N_item_choice_scroll_box = addElement(
        FRG_FL_N_item_choice_div,
        'div',
        'FRG_FL_N_item_choice_scroll_box',
        'overflow_y_div FRG_FL_scroll_box',
        ''
    );
    var FRG_FL_N_item_choice_value = addElement(
        FRG_FL_N_item_choice_scroll_box,
        'div',
        'FRG_FL_N_item_choice_value',
        'in_overflow_div FRG_FL_item_choice_value'
    );
    let FRG_FL_N_item_set_button = addElement_botton(
        FRG_FL_N_item_choice_div,
        'FRG_FL_N_item_set_button',
        'FRG_FL_delete_or_set_button',
        'none',
        '确认筛选'
    );

    //产物筛选部分
    let FRG_FL_P_div = addElement(FRG_FL_value_div, 'div', '', 'FRG_FL_NorP_div', '');
    //产物筛选标题
    let FRG_FL_P_choice_title_div = addElement(FRG_FL_P_div, 'div', '', 'FRG_FL_title_div', '');
    FRG_FL_P_choice_title_div.innerHTML = '产物筛选';
    //产物筛选方式多选框
    let FRG_FL_P_choice_type_div = addElement(FRG_FL_P_div, 'div', '', 'FRG_FL_choice_type_div', '');
    var FRG_FL_P_choice_type_A_div = addElement(
        FRG_FL_P_choice_type_div,
        'div',
        'FRG_FL_P_choice_type_A_div',
        'radio_div FRG_FL_choice_type_button '
    );
    addElement_radio(
        FRG_FL_P_choice_type_A_div,
        'FRG_FL_P_T_A_switch_button',
        'FRG_FL_P_type_switch',
        'FRG_FL_P_T_A',
        '从所有配方涉及的产物物品中选择'
    );
    FRG_FL_P_choice_type_A_div.children[0].checked = true; //初始激活该按钮
    var FRG_FL_P_choice_type_E_div = addElement(
        FRG_FL_P_choice_type_div,
        'div',
        'FRG_FL_P_choice_type_E_div',
        'radio_div FRG_FL_choice_type_button '
    );
    addElement_radio(FRG_FL_P_choice_type_E_div, 'FRG_FL_P_T_E_switch_button', 'FRG_FL_P_type_switch', 'FRG_FL_P_T_E', '从当前拥有的可用物品选择');

    //产物材料筛选内容
    let FRG_FL_P_choice_value_div = addElement(FRG_FL_P_div, 'div', '', 'FRG_FL_choice_value_div', '');
    //产物大类筛选
    let FRG_FL_P_main_type_choice_div = addElement(
        FRG_FL_P_choice_value_div,
        'div',
        'FRG_FL_P_main_type_choice_div',
        'FRG_FL_item_type_choice_div',
        ''
    );
    let FRG_FL_P_main_type_choice_title = addElement(FRG_FL_P_main_type_choice_div, 'div', 'FRG_FL_P_main_type_choice_title', 'FRG_FL_title_div', '');
    FRG_FL_P_main_type_choice_title.innerHTML = '产物材料大类';
    let FRG_FL_P_main_type_delete_button = addElement_botton(
        FRG_FL_P_main_type_choice_div,
        'FRG_FL_P_main_type_delete_button',
        'FRG_FL_delete_or_set_button',
        'none',
        '清空筛选'
    );

    let FRG_FL_P_main_type_choice_scroll_box = addElement(
        FRG_FL_P_main_type_choice_div,
        'div',
        'FRG_FL_P_main_type_choice_scroll_box',
        'overflow_y_div FRG_FL_scroll_box',
        ''
    );
    var FRG_FL_P_main_type_choice_value = addElement(
        FRG_FL_P_main_type_choice_scroll_box,
        'div',
        'FRG_FL_P_main_type_choice_value',
        'in_overflow_div'
    );
    let FRG_FL_P_main_type_set_button = addElement_botton(
        FRG_FL_P_main_type_choice_div,
        'FRG_FL_P_main_type_set_button',
        'FRG_FL_delete_or_set_button',
        'none',
        '确认筛选'
    );

    //产物小类筛选
    let FRG_FL_P_secon_type_choice_div = addElement(
        FRG_FL_P_choice_value_div,
        'div',
        'FRG_FL_P_secon_type_choice_div',
        'FRG_FL_item_type_choice_div',
        ''
    );
    let FRG_FL_P_secon_type_choice_title = addElement(
        FRG_FL_P_secon_type_choice_div,
        'div',
        'FRG_FL_P_secon_type_choice_title',
        'FRG_FL_title_div',
        ''
    );
    FRG_FL_P_secon_type_choice_title.innerHTML = '产物材料小类';
    let FRG_FL_P_secon_type_delete_button = addElement_botton(
        FRG_FL_P_secon_type_choice_div,
        'FRG_FL_P_secon_type_delete_button',
        'FRG_FL_delete_or_set_button',
        'none',
        '清空筛选'
    );

    let FRG_FL_P_secon_type_choice_scroll_box = addElement(
        FRG_FL_P_secon_type_choice_div,
        'div',
        'FRG_FL_P_secon_type_choice_scroll_box',
        'overflow_y_div FRG_FL_scroll_box',
        ''
    );
    var FRG_FL_P_secon_type_choice_value = addElement(
        FRG_FL_P_secon_type_choice_scroll_box,
        'div',
        'FRG_FL_P_secon_type_choice_value',
        'in_overflow_div '
    );
    let FRG_FL_P_secon_type_set_button = addElement_botton(
        FRG_FL_P_secon_type_choice_div,
        'FRG_FL_P_secon_type_set_button',
        'FRG_FL_delete_or_set_button',
        'none',
        '确认筛选'
    );

    //具体产物筛选
    let FRG_FL_P_item_choice_div = addElement(FRG_FL_P_choice_value_div, 'div', '', 'FRG_FL_item_choice_div', '');
    let FRG_FL_P_item_choice_title = addElement(FRG_FL_P_item_choice_div, 'div', 'FRG_FL_P_item_choice_title', 'FRG_FL_title_div', '');
    FRG_FL_P_item_choice_title.innerHTML = '选择一样物品进行查询';
    let FRG_FL_P_item_delete_button = addElement_botton(
        FRG_FL_P_item_choice_div,
        'FRG_FL_P_item_delete_button',
        'FRG_FL_delete_or_set_button',
        'none',
        '清空筛选'
    );

    let FRG_FL_P_item_choice_scroll_box = addElement(
        FRG_FL_P_item_choice_div,
        'div',
        'FRG_FL_P_item_choice_scroll_box',
        'overflow_y_div FRG_FL_scroll_box',
        ''
    );
    var FRG_FL_P_item_choice_value = addElement(
        FRG_FL_P_item_choice_scroll_box,
        'div',
        'FRG_FL_P_item_choice_value',
        'in_overflow_div FRG_FL_item_choice_value'
    );
    let FRG_FL_P_item_set_button = addElement_botton(
        FRG_FL_P_item_choice_div,
        'FRG_FL_P_item_set_button',
        'FRG_FL_delete_or_set_button',
        'none',
        '确认筛选'
    );
}
//锻造第三个子界面，配方筛选的锻造界面
function make_FRG_FM_value_div(FRG_FM_value_div) {
    //顶部说明
    let FRG_FM_title_div = addElement(FRG_FM_value_div, 'div', 'FRG_FM_title_div', '', '');
    let FRG_FM_back_button = addElement_botton(FRG_FM_title_div, 'FRG_FM_back_button', '', '', '← 返回');
    let FRG_FM_title_value = addElement(FRG_FM_title_div, 'div', 'FRG_FM_title_value', '', '');

    //配方部分标题
    let FRG_FM_formula_title_div = addElement(FRG_FM_value_div, 'div', 'FRG_FM_formula_title_div', 'FRG_formula_title_div', '');
    let FRG_FM_formula_title_1 = addElement(FRG_FM_formula_title_div, 'div', 'FRG_FM_formula_title_1', 'FRG_formula_title_1', '');
    FRG_FM_formula_title_1.innerHTML = '需求';
    let FRG_FM_formula_title_2 = addElement(FRG_FM_formula_title_div, 'div', 'FRG_FM_formula_title_2', 'FRG_formula_title_2', '');
    FRG_FM_formula_title_2.innerHTML = '产出';
    let FRG_FM_formula_title_3 = addElement(FRG_FM_formula_title_div, 'div', 'FRG_FM_formula_title_3', 'FRG_formula_title_3', '');
    // FRG_FM_formula_title_3.innerHTML = '占位';

    //容纳所有配方内容div
    let FRG_FM_formula_scroll_box = addElement(FRG_FM_value_div, 'div', 'FRG_FM_formula_scroll_box', 'overflow_y_div FRG_formula_scroll_box', '');
    var FRG_FM_formula_value_div = addElement(FRG_FM_formula_scroll_box, 'div', 'FRG_FM_formula_value_div', 'in_overflow_div');

    //选择div
    let FRG_FM_choice_div = addElement(FRG_FM_value_div, 'div', 'FRG_FM_choice_div', 'FRG_choice_div', '');
    //标题
    let FRG_FM_choice_title = addElement(FRG_FM_choice_div, 'div', 'FRG_FM_choice_title', 'FRG_choice_title', '');
    FRG_FM_choice_title.innerHTML = '筛选';
    //可否锻造筛选按钮
    let FRG_FM_choice_make_flag_div = addElement(FRG_FM_choice_div, 'div', 'FRG_FM_choice_make_flag_div', 'FRG_choice_make_flag_div', '');
    let FRG_FM_choice_no_make = addElement_botton(
        FRG_FM_choice_make_flag_div,
        'FRG_FM_choice_no_make',
        'FRG_choice_make_flag_button',
        '',
        '☐当前可锻造'
    );
    let FRG_FM_choice_can_make = addElement_botton(
        FRG_FM_choice_make_flag_div,
        'FRG_FM_choice_can_make',
        'FRG_choice_make_flag_button',
        'none',
        '☑当前可锻造'
    );
    //类型筛选多选框
    let FRG_FM_choice_type_div = addElement(FRG_FM_choice_div, 'div', 'FRG_FM_choice_type_div', 'FRG_choice_type_div', '');
    var FRG_FM_type_A_div = addElement(FRG_FM_choice_type_div, 'div', 'FRG_FM_type_A_div', 'radio_div div_switch_radio');
    addElement_radio(FRG_FM_type_A_div, 'FRG_FM_T_A_switch_button', 'FRG_FM_type_switch', 'FRG_FM_T_A', '全部');
    FRG_FM_type_A_div.children[0].checked = true; //初始激活该按钮
    var FRG_FM_type_E_div = addElement(FRG_FM_choice_type_div, 'div', 'FRG_FM_type_E_div', 'radio_div div_switch_radio');
    addElement_radio(FRG_FM_type_E_div, 'FRG_FM_T_E_switch_button', 'FRG_FM_type_switch', 'FRG_FM_T_E', '产出装备');
    var FRG_FM_type_C_div = addElement(FRG_FM_choice_type_div, 'div', 'FRG_FM_type_C_div', 'radio_div div_switch_radio');
    addElement_radio(FRG_FM_type_C_div, 'FRG_FM_T_C_switch_button', 'FRG_FM_type_switch', 'FRG_FM_T_C', '产出\n消耗品');
    var FRG_FM_type_M_div = addElement(FRG_FM_choice_type_div, 'div', 'FRG_FM_type_M_div', 'radio_div div_switch_radio');
    addElement_radio(FRG_FM_type_M_div, 'FRG_FM_T_M_switch_button', 'FRG_FM_type_switch', 'FRG_FM_T_M', '产出材料');

    //没有选择配方时的填充
    let FRG_FM_no_formula_div = addElement(FRG_FM_value_div, 'div', 'FRG_FM_no_formula_div', 'FRG_no_formula_div', 'none');
    FRG_FM_no_formula_div.innerHTML = '未选择要锻造的配方';
    //选定配方详情div
    let FRG_FM_formula_Details_div = addElement(FRG_FM_value_div, 'div', 'FRG_FM_formula_Details_div', 'FRG_formula_Details_div', '');
    let FRG_FM_formula_Details_up_div = addElement(FRG_FM_formula_Details_div, 'div', 'FRG_FM_formula_Details_up_div', 'FRG_formula_Details_up_div');
    //需求详情
    let FRG_FM_FD_N_div = addElement(FRG_FM_formula_Details_up_div, 'div', 'FRG_FM_FD_N_div', 'FRG_FD_N_div', '');
    //标题
    let FRG_FM_FD_N_title_div = addElement(FRG_FM_FD_N_div, 'div', 'FRG_FM_FD_N_title_div', 'Details_div', '');
    FRG_FM_FD_N_title_div.innerHTML = '材料需求';
    //所有需求材料
    let FRG_FM_FD_N_scroll_box = addElement(FRG_FM_FD_N_div, 'div', 'FRG_FM_FD_N_scroll_box', 'overflow_y_div FRG_FD_N_scroll_box', '');
    var FRG_FM_FD_N_value_div = addElement(FRG_FM_FD_N_scroll_box, 'div', 'FRG_FM_FD_N_value_div', 'in_overflow_div');
    //显示自动选料预览
    let FRG_FM_FD_F_div = addElement(FRG_FM_formula_Details_up_div, 'div', 'FRG_FM_FD_F_div', 'FRG_FD_F_div');
    let FRG_FM_FD_F_title_div = addElement(FRG_FM_FD_F_div, 'div', 'FRG_FM_FD_F_title_div', 'Details_div');
    FRG_FM_FD_F_title_div.innerHTML = '燃料需求';
    addElement(FRG_FM_FD_F_div, 'div', 'FRG_FM_FD_F_value_div', 'FRG_FD_F_value_div');
    //工作环境详情
    let FRG_FM_FD_E_div = addElement(FRG_FM_formula_Details_up_div, 'div', 'FRG_FM_FD_E_div', 'FRG_FD_E_div', '');
    //标题
    let FRG_FM_FD_E_title_div = addElement(FRG_FM_FD_E_div, 'div', 'FRG_FM_FD_E_title_div', 'Details_div', '');
    FRG_FM_FD_E_title_div.innerHTML = '工作环境';
    //当前选定
    let FRG_FM_FD_E_value_div = addElement(FRG_FM_FD_E_div, 'div', 'FRG_FM_FD_E_value_div', 'FRG_FD_E_value_div', '');

    //产物详情
    let FRG_FM_FD_P_div = addElement(FRG_FM_formula_Details_div, 'div', 'FRG_FM_FD_P_div', 'FRG_formula_Details_down_div', '');
    let FRG_FM_FD_P_title_div = addElement(FRG_FM_FD_P_div, 'div', 'FRG_FM_FD_P_title_div', 'Details_div', '');
    FRG_FM_FD_P_title_div.innerHTML = '产出';
    var FRG_FM_FD_P_value_div = addElement(FRG_FM_FD_P_div, 'div', 'FRG_FM_FD_P_value_div', 'FRG_FD_P_value_div');
    let FRG_FM_FD_P_quantity_button = addElement_botton(
        FRG_FM_FD_P_div,
        'FRG_FM_FD_P_quantity_button',
        'FRG_FD_P_quantity_button',
        undefined,
        '批量 X1'
    );
    set_dataset_value(FRG_FM_FD_P_quantity_button, 'quantity_num', 1);

    let FRG_FM_FD_P_make_button = addElement_botton(FRG_FM_FD_P_div, 'FRG_FM_FD_P_make_button', 'FRG_FD_P_make_button', undefined, '锻造');
}
//锻造第四个子界面，锻炉详情界面
function make_FRG_FD_value_div(FRG_FD_value_div) {
    //锻炉上部，燃料列表、投入操作和当前炉内燃料
    let FRG_FD_up_div = addElement(FRG_FD_value_div, 'div', 'FRG_FD_up_div', null, '');
    let FRG_furnace_title = addElement(FRG_FD_up_div, 'div', 'FRG_furnace_title', 'FRG_furnace_box');
    FRG_furnace_title.innerText = '当前地点的锻炉燃料详情';
    let FRG_furnace_body_div = addElement(FRG_FD_up_div, 'div', 'FRG_furnace_body_div');
    let FRG_fuel_supply = addElement(FRG_furnace_body_div, 'div', 'FRG_fuel_supply');
    let tabs = addElement(FRG_fuel_supply, 'div', 'FRG_fuel_tab_div');
    let fuel_tab = addElement(tabs, 'div', null, 'radio_div div_switch_radio');
    let fuel_radio = addElement_radio(fuel_tab, 'FRG_fuel_tab', 'FRG_fuel_switch', 'fuel', '燃料');
    fuel_radio.checked = true;
    let other_tab = addElement(tabs, 'div', null, 'radio_div div_switch_radio');
    addElement_radio(other_tab, 'FRG_other_tab', 'FRG_fuel_switch', 'other', '其他可燃物');
    let FRG_fuel_scroll_box = addElement(FRG_fuel_supply, 'div', 'FRG_fuel_scroll_box', 'overflow_y_div');
    addElement(FRG_fuel_scroll_box, 'div', 'FRG_fuel_list', 'in_overflow_div');
    let actions = addElement(FRG_fuel_supply, 'div', 'FRG_fuel_button_div');
    addElement_botton(actions, 'FRG_add_fuel', 'LP_button', '', '投入锻炉');
    let reserve = addElement_botton(actions, 'FRG_reserve', 'LP_button', '', '投入维持燃料');
    reserve.disabled = true;
    reserve.title = '维持燃料暂未开放';

    let FRG_furnace_status_div = addElement(FRG_furnace_body_div, 'div', 'FRG_furnace_status_div');
    let FRG_furnace_info_div = addElement(FRG_furnace_status_div, 'div', 'FRG_furnace_info_div');
    let FRG_furnace_value_div = addElement(FRG_furnace_info_div, 'div', 'FRG_furnace_value_div');
    let now = addElement(FRG_furnace_value_div, 'div', 'FRG_furnace_now_div', 'FRG_furnace_box');
    now.innerText = '当前';
    addElement(FRG_furnace_value_div, 'div', 'FRG_furnace_value', 'FRG_furnace_box');
    //维持燃料槽预留在炉内燃料右侧，后续由底部向上填充
    let FRG_reserve_frame = addElement(FRG_furnace_info_div, 'div', 'FRG_reserve_frame', 'FRG_furnace_box');
    FRG_reserve_frame.title = reserve.title;
    addElement(FRG_reserve_frame, 'div', 'FRG_reserve_current');
    let ember = addElement_botton(FRG_furnace_status_div, 'FRG_ember', 'LP_button', '', '获取余火（0）');
    ember.disabled = true;
    ember.title = '余火暂未开放';

    //锻炉中部，锻造时的燃料选择逻辑
    let FRG_FD_middle_div = addElement(FRG_FD_value_div, 'div', 'FRG_FD_middle_div', null, '');
    let label = addElement(FRG_FD_middle_div, 'div', 'FRG_fuel_mode_title_div', 'FRG_furnace_box');
    label.innerText = '锻造时\n燃料选择机制';
    let minimum = addElement_botton(FRG_FD_middle_div, 'FRG_minimum', 'LP_button', '', '☑ 凑齐最低');
    minimum.disabled = true;
    let perfect = addElement_botton(FRG_FD_middle_div, 'FRG_perfect', 'LP_button', '', '☐ 凑齐完美');
    perfect.disabled = true;
    perfect.title = '完美锻造暂未开放';
    let keep = addElement_botton(FRG_FD_middle_div, 'FRG_keep', 'LP_button', '', '启动维持燃料');
    keep.disabled = true;
    keep.title = reserve.title;

    //锻炉下部，燃料损耗速度
    let FRG_FD_down_div = addElement(FRG_FD_value_div, 'div', 'FRG_FD_down_div', null, '');
    addElement(FRG_FD_down_div, 'div', 'FRG_loss_title', 'FRG_furnace_box');
    let speed = addElement(FRG_FD_down_div, 'input', 'FRG_loss_speed');
    speed.type = 'range';
    speed.min = -10;
    speed.max = 10;
    speed.value = 0;
    speed.setAttribute('aria-label', '锻炉燃料损耗速度');
    let FRG_loss_tips = addElement(FRG_FD_down_div, 'div', 'FRG_loss_tips');
    addElement(FRG_loss_tips, 'span', 'FRG_loss_stop').innerText = '永不消耗';
    addElement(FRG_loss_tips, 'span', 'FRG_loss_default').innerText = '默认';
    addElement(FRG_loss_tips, 'span', 'FRG_loss_fast').innerText = '10倍消耗';
}
//锻造第五个子界面，工作环境界面
function make_FRG_EN_value_div(FRG_EN_value_div) {
    //顶部说明
    let FRG_EN_title_div = addElement(FRG_EN_value_div, 'div', 'FRG_EN_title_div', '', '');
    FRG_EN_title_div.innerHTML = '当前地点用于 锻造 技能的工作环境';
    let FRG_EN_detail_div = addElement(FRG_EN_value_div, 'div', 'FRG_EN_detail_div', '', '');

    //左侧的各种工作环境选择按钮
    let FRG_EN_left_div = addElement(FRG_EN_detail_div, 'div', 'FRG_EN_left_div', '', '');

    //右侧详情
    let FRG_EN_right_div = addElement(FRG_EN_detail_div, 'div', 'FRG_EN_right_div', '', '');

    //详情上半部分
    let FRG_EN_Rup_div = addElement(FRG_EN_right_div, 'div', 'FRG_EN_Rup_div', '', '');
    //左边当前工作环境
    let FRG_EN_Rup_now_div = addElement(FRG_EN_Rup_div, 'div', 'FRG_EN_Rup_now_div', 'FRG_EN_Rup_son_div', '');
    let FRG_EN_Rup_now_title = addElement(FRG_EN_Rup_now_div, 'div', 'FRG_EN_Rup_now_title', 'FRG_EN_Rup_title', '');
    FRG_EN_Rup_now_title.innerHTML = '当前';
    let FRG_EN_Rup_now_name = addElement(FRG_EN_Rup_now_div, 'div', 'FRG_EN_Rup_now_name', 'FRG_EN_Rup_name', '');
    FRG_EN_Rup_now_name.innerHTML = '无';
    let FRG_EN_Rup_now_desc = addElement(FRG_EN_Rup_now_div, 'div', 'FRG_EN_Rup_now_desc', 'FRG_EN_Rup_desc', '');
    FRG_EN_Rup_now_desc.innerHTML = '没有工作环境';
    //右边下一级工作环境
    let FRG_EN_Rup_next_div = addElement(FRG_EN_Rup_div, 'div', 'FRG_EN_Rup_next_div', 'FRG_EN_Rup_son_div', '');
    let FRG_EN_Rup_next_title = addElement(FRG_EN_Rup_next_div, 'div', 'FRG_EN_Rup_next_title', 'FRG_EN_Rup_title', '');
    FRG_EN_Rup_next_title.innerHTML = '下一级';
    let FRG_EN_Rup_next_name = addElement(FRG_EN_Rup_next_div, 'div', 'FRG_EN_Rup_next_name', 'FRG_EN_Rup_name', '');
    FRG_EN_Rup_next_name.innerHTML = '无';
    let FRG_EN_Rup_next_desc = addElement(FRG_EN_Rup_next_div, 'div', 'FRG_EN_Rup_next_desc', 'FRG_EN_Rup_desc', '');
    FRG_EN_Rup_next_desc.innerHTML = '选择要搭建的<br>   工作环境';
    //中间的箭头
    let FRG_EN_Rup_arrow_div = addElement(FRG_EN_Rup_div, 'div', 'FRG_EN_Rup_arrow_div', '', '');
    FRG_EN_Rup_arrow_div.innerHTML = '➤';

    //详情中部
    let FRG_EN_Rin_div = addElement(FRG_EN_right_div, 'div', 'FRG_EN_Rin_div', '', '');
    let FRG_EN_Rin_title = addElement(FRG_EN_Rin_div, 'div', 'FRG_EN_Rin_title', '', '');
    FRG_EN_Rin_title.innerHTML = '材料需求';

    let FRG_EN_Rin_div_scroll_box = addElement(FRG_EN_Rin_div, 'div', 'FRG_EN_Rin_div_scroll_box', 'overflow_y_div', '');
    var FRG_EN_Rin_value_div = addElement(FRG_EN_Rin_div_scroll_box, 'div', 'FRG_EN_Rin_value_div', 'in_overflow_div');

    //详情下部
    let FRG_EN_Rdown_div = addElement(FRG_EN_right_div, 'div', 'FRG_EN_Rdown_div', '', '');
    let FRG_EN_rechoice_button = addElement_botton(FRG_EN_Rdown_div, 'FRG_EN_rechoice_button', 'LP_button', '', '重选');
    let FRG_EN_set_button = addElement_botton(FRG_EN_Rdown_div, 'FRG_EN_set_button', 'LP_button', '', '锻造');

    //选择将要新增的工作环境
    let FRG_EN_add_choice_div = addElement(FRG_EN_right_div, 'div', 'FRG_EN_add_choice_div', '', 'none');
    let FRG_EN_add_choice_title = addElement(FRG_EN_add_choice_div, 'div', 'FRG_EN_add_choice_title', '', '');
    FRG_EN_add_choice_title.innerHTML = '选择要建造的工作环境';
    let FRG_EN_add_choice_value = addElement(FRG_EN_add_choice_div, 'div', 'FRG_EN_add_choice_value', '', '');
}

//为锻造界面中的按钮添加交互逻辑
function set_forging_button(Live_plan) {
    //在原料处理界面，左侧选择锻造的子功能之后，右侧切换成锻造的对应子功能界面
    let radios = Live_plan.querySelectorAll('input[type="radio"][name="FRG_switch"]');
    radios.forEach((radio) => {
        radio.addEventListener('click', function () {
            let live_plan_manage = global.get_live_plan_manage();
            if (last_FRG_switch != this.id) {
                //点击了当前没有展示的另一个子功能，初始化新界面
                live_plan_manage.init_live_plan_game_div(this.id);
            }
            last_FRG_switch = this.id; //更新上一次点击的生活技能界面按钮
        });
    });

    let FRG_value_div = Live_plan.querySelector('#FRG_value_div');
    //为锻造第一个子界面，锻造界面中的按钮添加交互逻辑
    set_FRG_make_button(FRG_value_div);
    //为锻造第二个子界面，配方筛选的筛选界面中的按钮添加交互逻辑
    set_FRG_filter_button(FRG_value_div);
    //为锻造第三个子界面，配方筛选的锻造界面中的按钮添加交互逻辑
    set_FRG_filter_make_button(FRG_value_div);
    //锻炉燃料详情
    set_FRG_furnace_button(FRG_value_div);
    //工作环境详情
    set_FRG_environment_button(FRG_value_div);
}
//为锻造第一个子界面，锻造界面中的按钮添加交互逻辑
function set_FRG_make_button(FRG_value_div) {
    let FRG_FF_choice_no_make = FRG_value_div.querySelector('#FRG_FF_choice_no_make');
    let FRG_FF_choice_can_make = FRG_value_div.querySelector('#FRG_FF_choice_can_make');
    //选定可锻造配方
    FRG_FF_choice_no_make.onclick = function () {
        //把没勾选的按钮切换成勾选
        FRG_FF_choice_no_make.style.display = 'none';
        FRG_FF_choice_can_make.style.display = '';
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_game_div('forging');
    };
    //不选定可锻造配方
    FRG_FF_choice_can_make.onclick = function () {
        //把勾选的按钮切换成没勾选
        FRG_FF_choice_no_make.style.display = '';
        FRG_FF_choice_can_make.style.display = 'none';
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_game_div('forging');
    };
    //配方产物类型筛选
    let radios = FRG_value_div.querySelectorAll('input[type="radio"][name="FRG_FF_type_switch"]');
    radios.forEach((radio) => {
        radio.addEventListener('click', function () {
            let live_plan_manage = global.get_live_plan_manage();
            live_plan_manage.updata_live_plan_game_div('forging');
        });
    });

    //批量选择按钮，点击之后要更换数字
    let FRG_FF_quantity_button = FRG_value_div.querySelector('#FRG_FF_FD_P_quantity_button');
    FRG_FF_quantity_button.addEventListener('click', function () {
        let now_quantity_num = get_dataset_value(this, 'quantity_num');
        let next_quantity_num = get_FRG_next_quantity_num(now_quantity_num);
        this.innerHTML = '批量 X' + next_quantity_num;
        set_dataset_value(this, 'quantity_num', next_quantity_num);
        let live_plan_manage = global.get_live_plan_manage();
        let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
        forging_manage.updata_live_plan_div(); //更新界面
    });
    //锻造按钮
    let FRG_FF_FD_P_make_button = FRG_value_div.querySelector('#FRG_FF_FD_P_make_button');
    FRG_FF_FD_P_make_button.addEventListener('click', function () {
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_data('forging');
    });
}
//为锻造第二个子界面，配方筛选的筛选界面中的按钮添加交互逻辑
function set_FRG_filter_button(FRG_value_div) {
    //每个清空筛选按钮
    let delete_button_arr = new Array();
    delete_button_arr.push(FRG_value_div.querySelector('#FRG_FL_N_main_type_delete_button'));
    delete_button_arr.push(FRG_value_div.querySelector('#FRG_FL_N_secon_type_delete_button'));
    delete_button_arr.push(FRG_value_div.querySelector('#FRG_FL_N_item_delete_button'));
    delete_button_arr.push(FRG_value_div.querySelector('#FRG_FL_P_main_type_delete_button'));
    delete_button_arr.push(FRG_value_div.querySelector('#FRG_FL_P_secon_type_delete_button'));
    delete_button_arr.push(FRG_value_div.querySelector('#FRG_FL_P_item_delete_button'));
    for (let delete_button of delete_button_arr) {
        delete_button.addEventListener('click', () => {
            let live_plan_manage = global.get_live_plan_manage();
            let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
            forging_manage.updata_FRG_FL_div('delete');
        });
    }
    //每个确认筛选按钮
    let set_button_arr = new Array();
    set_button_arr.push(FRG_value_div.querySelector('#FRG_FL_N_main_type_set_button'));
    set_button_arr.push(FRG_value_div.querySelector('#FRG_FL_N_secon_type_set_button'));
    set_button_arr.push(FRG_value_div.querySelector('#FRG_FL_N_item_set_button'));
    set_button_arr.push(FRG_value_div.querySelector('#FRG_FL_P_main_type_set_button'));
    set_button_arr.push(FRG_value_div.querySelector('#FRG_FL_P_secon_type_set_button'));
    set_button_arr.push(FRG_value_div.querySelector('#FRG_FL_P_item_set_button'));
    for (let set_button of set_button_arr) {
        set_button.addEventListener('click', function () {
            let live_plan_manage = global.get_live_plan_manage();
            let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
            forging_manage.set_FRG_filter(this.id);
            forging_manage.init_live_plan_game_div('FRG_FM');
        });
    }
}
//为锻造第三个子界面，配方筛选的锻造界面中的按钮添加交互逻辑
function set_FRG_filter_make_button(FRG_value_div) {
    //返回筛选界面按钮
    let FRG_FM_back_button = FRG_value_div.querySelector('#FRG_FM_back_button');
    FRG_FM_back_button.addEventListener('click', function () {
        let live_plan_manage = global.get_live_plan_manage();
        let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
        forging_manage.init_live_plan_game_div('FRG_FL');
    });

    let FRG_FM_choice_no_make = FRG_value_div.querySelector('#FRG_FM_choice_no_make');
    let FRG_FM_choice_can_make = FRG_value_div.querySelector('#FRG_FM_choice_can_make');
    //选定可锻造配方
    FRG_FM_choice_no_make.onclick = function () {
        //把没勾选的按钮切换成勾选
        FRG_FM_choice_no_make.style.display = 'none';
        FRG_FM_choice_can_make.style.display = '';
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_game_div('forging');
    };
    //不选定可锻造配方
    FRG_FM_choice_can_make.onclick = function () {
        //把勾选的按钮切换成没勾选
        FRG_FM_choice_no_make.style.display = '';
        FRG_FM_choice_can_make.style.display = 'none';
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_game_div('forging');
    };
    //配方产物类型筛选
    let radios = FRG_value_div.querySelectorAll('input[type="radio"][name="FRG_FM_type_switch"]');
    radios.forEach((radio) => {
        radio.addEventListener('click', function () {
            let live_plan_manage = global.get_live_plan_manage();
            live_plan_manage.updata_live_plan_game_div('forging');
        });
    });

    //批量选择按钮，点击之后要更换数字
    let FRG_FM_quantity_button = FRG_value_div.querySelector('#FRG_FM_FD_P_quantity_button');
    FRG_FM_quantity_button.addEventListener('click', function () {
        let now_quantity_num = get_dataset_value(this, 'quantity_num');
        let next_quantity_num = get_FRG_next_quantity_num(now_quantity_num);
        this.innerHTML = '批量 X' + next_quantity_num;
        set_dataset_value(this, 'quantity_num', next_quantity_num);
        let live_plan_manage = global.get_live_plan_manage();
        let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
        forging_manage.updata_live_plan_div(); //更新界面
    });
    //锻造按钮
    let FRG_FM_FD_P_make_button = FRG_value_div.querySelector('#FRG_FM_FD_P_make_button');
    FRG_FM_FD_P_make_button.addEventListener('click', function () {
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_data('forging');
    });
}
//锻炉燃料详情
function set_FRG_furnace_button(FRG_value_div) {
    let radios = FRG_value_div.querySelectorAll('input[name="FRG_fuel_switch"]');
    for (let radio of radios) {
        radio.onchange = function () {
            let live_plan_manage = global.get_live_plan_manage();
            let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
            forging_manage.updata_live_plan_div('FRG_FD');
        };
    }
    let submit = FRG_value_div.querySelector('#FRG_add_fuel');
    submit.onclick = function () {
        let live_plan_manage = global.get_live_plan_manage();
        let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
        forging_manage.add_FRG_fuel();
    };
    let speed = FRG_value_div.querySelector('#FRG_loss_speed');
    speed.oninput = function () {
        let live_plan_manage = global.get_live_plan_manage();
        let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
        //滑条中点为默认速度，左半段降速，右半段加速
        let step = speed.valueAsNumber;
        forging_manage.set_FRG_loss_speed(step < 0 ? (step + 10) / 10 : (10 + step * 9) / 10);
    };
}
//工作环境详情
function set_FRG_environment_button(FRG_value_div) {
    //重新回到选择搭建工作环境界面按钮
    let FRG_EN_rechoice_button = FRG_value_div.querySelector('#FRG_EN_rechoice_button');
    FRG_EN_rechoice_button.addEventListener('click', function () {
        change_FRG_EN_div('choice_work_bench');
    });
    let FRG_EN_set_button = FRG_value_div.querySelector('#FRG_EN_set_button');
    FRG_EN_set_button.addEventListener('click', function () {
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_data('forging');
    });
}

//获取原料处理界面中的批量选择按钮下一个要切换到的数量
function get_FRG_next_quantity_num(now_quantity_num) {
    // 批量选择的数量设置如下
    // 1 5 10 50 100 500 1000
    // 每按一次按钮，数量就不断向下切换
    // 到1000再切换变成1

    //计算当前数字有多少个0
    let zero_num = 0;
    let x = parseInt(now_quantity_num);
    while (1) {
        if (zero_num >= 10) {
            console.log('数字计算错误，now_quantity_num的值不正常');
            return 1;
        }

        if (parseInt(x / 10) > 0) {
            x = parseInt(x / 10);
            zero_num++;
        } else {
            break;
        }
    }

    //基于剩余数字获取下一个要切换到的数
    let arrr = [0, 5, 0, 0, 0, 1];
    let next_x = arrr[x];
    if (next_x == 0 || next_x == undefined) {
        console.log('数字计算错误，next_x的值不正常');
        return 1;
    }
    if (next_x == 1) {
        zero_num++;
    }
    next_x = next_x * 10 ** zero_num;
    if (next_x > 1000) {
        next_x = 1;
    }
    return next_x;
}

export { make_forging_div, set_forging_button };
