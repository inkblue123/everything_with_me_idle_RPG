import { addElement, addElement_radio, add_show_Tooltip, get_radio_switch_click_value } from '../../../../Function/Dom_function.js';
import { is_Empty_Object, get_item_obj, get_uniqueArr } from '../../../../Function/Function.js';

import { enums } from '../../../../Data/Enum/Enum.js';
import { items } from '../../../../Data/Item/Item.js';
import { texts } from '../../../../Data/Text/Text.js';
import { formulas } from '../../../../Data/Formula/Formula.js';
import { player } from '../../../../Player/Player.js';
import { global } from '../../../global_manage.js';
import { add_FRG_formula, get_FRG_formula_switch_type, FRG_switch_type_handle } from './FRG_function.js';

//更新锻造技能的锻造界面的内容
function updata_FRG_FF_div() {
    //清空这个界面里的配方
    let FRG_FF_formula_value_div = document.getElementById('FRG_FF_formula_value_div');
    FRG_FF_formula_value_div.replaceChildren();
    //获取应该展示的配方过滤条件
    let FRG_FF_type = get_FRG_formula_switch_type('FRG_FF');
    //获取在这个过滤条件下应该展示的配方id
    let formula_arr = FRG_switch_type_handle(FRG_FF_type);
    //玩家一条锻造配方都没学会时显示占位提示，避免看到空白列表不知道是怎么回事
    //（只是被“当前可锻造”等筛选条件过滤成空的情况不算，那种保持原来的空白表现）
    let P_FRG_formulas = player.get_player_skill_formulas('FRG');
    if (formula_arr.length == 0) {
        let empty_tip_div = addElement(FRG_FF_formula_value_div, 'div', null, 'FRG_formula_empty_tip');
        empty_tip_div.innerHTML = '未学会任何制作配方';
    }
    //展示这些配方
    for (let formula_id of formula_arr) {
        add_FRG_formula('FRG_FF', formula_id);
    }
}

export { updata_FRG_FF_div };
