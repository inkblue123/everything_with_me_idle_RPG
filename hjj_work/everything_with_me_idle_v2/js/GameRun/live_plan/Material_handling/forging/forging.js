import { init_FRG_furnace, settle_FRG_furnace, get_FRG_fuels, get_FRG_FD_fuel, select_FRG_fuel, updata_FRG_fuel_div, updata_FRG_furnace_value, updata_FRG_furnace_div } from './FRG_fuel.js';
import { get_radio_switch_click_value } from '../../../../Function/Dom_function.js';
import { is_Empty_Object } from '../../../../Function/Function.js';
import { updata_formula_UI_placeholder } from '../../../../Function/Updata_func.js';

import { enums } from '../../../../Data/Enum/Enum.js';
import { formulas } from '../../../../Data/Formula/Formula.js';
import { player } from '../../../../Player/Player.js';
import { global } from '../../../global_manage.js';

import {
    get_FRG_min_name,
    change_forging_div,
    init_FRG_formula_Details_div,
    delete_FRG_formula_Details_div,
    check_show_FRG_formula_Details_div,
    get_formula_product,
    get_now_quantity_num,
    check_now_FRG_formula,
    updata_FRG_formula_Material_div,
    updata_FRG_formula_WorkBench_div,
    updata_FRG_formula_Product_div,
    updata_FRG_make_button,
    updata_FRG_fuel_availability,
} from './FRG_function.js';
import { updata_FRG_FL_div } from './FRG_filter.js';
import { updata_FRG_FM_div } from './FRG_filter_make.js';
import { updata_FRG_FF_div } from './FRG_make.js';
import { updata_FRG_EN_div } from './FRG_environment.js';

//锻造技能管理类 Forging FRG
export class Forging_manage {
    constructor() {
        this.now_place = 'village_home'; //当前地点
        this.furnaces = {};
        this.now_formula; //当前选定的配方
        this.now_filter_type; //当前在配方筛选界面选定的类型
        this.now_filter_value; //当前在配方筛选界面选定的内容

        this.player_end_attr; //玩家最终属性拷贝，方便调用
        this.FRG_all_place_work_bench = new Object(); //所有地点的锻造工作环境缓存
    }
    //只在需要时结算当前地点，离开后再回来也会补算。
    get_FRG_furnace() {
        let now_time = global.get_now_time();
        if (!this.furnaces[this.now_place]) this.furnaces[this.now_place] = init_FRG_furnace(now_time);
        let furnace = this.furnaces[this.now_place];
        settle_FRG_furnace(furnace, now_time);
        return furnace;
    }
    get_FRG_fuel_plan(id, num) {
        let furnace = this.get_FRG_furnace();
        let cost = formulas[id].fuel_cost * num;
        let fuels = cost > furnace.fuel ? get_FRG_fuels() : [];
        return select_FRG_fuel(fuels, cost, furnace.fuel);
    }
    add_FRG_fuel() {
        let selected = get_FRG_FD_fuel();
        if (!selected.length) return;
        //投入前重新核对整批库存，避免背包发生变化时只投入部分燃料。
        let other = document.getElementById('FRG_other_tab').checked;
        let fuels = get_FRG_fuels(other);
        let total = 0;
        for (let entry of selected) {
            let fuel = fuels.find(item => item.id == entry.id);
            if (!fuel || !Number.isSafeInteger(entry.num) || entry.num > fuel.num) {
                updata_FRG_furnace_div(this);
                return;
            }
            total += entry.num * fuel.value;
        }
        let backpack = player.get_player_backpack();
        for (let entry of selected) {
            backpack.Player_lose_formula_item(entry.id, entry.num);
        }
        let furnace = this.get_FRG_furnace();
        furnace.fuel += total;
        updata_FRG_furnace_div(this);
    }
    set_FRG_loss_speed(speed) {
        if (!Number.isFinite(speed) || speed < 0 || speed > 10) return;
        let furnace = this.get_FRG_furnace();
        furnace.speed = speed;
        updata_FRG_furnace_value(furnace);
    }
    //定时损耗只同步炉火及受影响的配方，不重建技能界面。
    lose_FRG_fuel() {
        let furnace = this.furnaces[this.now_place];
        if (!furnace || !furnace.fuel || !furnace.speed) return;
        if (!settle_FRG_furnace(furnace, global.get_now_time())) return;
        if (global.get_flag('UGS_now_MH_name') != 'forging') return;

        let FRG_min = get_FRG_min_name();
        if (FRG_min == 'FRG_FD') {
            updata_FRG_furnace_value(furnace);
            return;
        }
        if (FRG_min != 'FRG_FF' && FRG_min != 'FRG_FM') return;
        let fuels = get_FRG_fuels();
        let available = furnace.fuel;
        for (let fuel of fuels) available += fuel.value * fuel.num;
        updata_FRG_fuel_availability(FRG_min, available);
        if (!this.now_formula || !check_show_FRG_formula_Details_div()) return;
        let cost = formulas[this.now_formula].fuel_cost * get_now_quantity_num(FRG_min);
        let plan = select_FRG_fuel(fuels, cost, furnace.fuel);
        updata_FRG_fuel_div(FRG_min, plan);
        if (!plan.enough) updata_FRG_make_button(FRG_min, false);
    }
    //开发阶段暂不保存锻造进度
    save_forging_manage() {
        return {};
    }
    load_forging_manage(forging_save) {}
    //更新当前地点，初始化锻造信息
    // 上层管理类会调用，必须定义，必须使用这个名称
    set_new_place(now_place) {
        this.now_place = now_place;
        //更新新地点的工作环境缓存
        if (is_Empty_Object(this.FRG_all_place_work_bench[now_place])) {
            this.init_FRG_place_work_bench(now_place);
        }
        //如果当前展示的技能就是锻造，需要更新界面里的内容
        let MH_name = global.get_flag('UGS_now_MH_name');
        if (MH_name == 'forging') {
            let FRG_min = get_FRG_min_name();
            delete_FRG_formula_Details_div(FRG_min);
            this.updata_live_plan_div();
        }
    }
    //生活技能切换，切换到了锻造界面，初始化锻造界面
    // 上层管理类会调用，必须定义，必须使用这个名称
    init_live_plan_game_div(FRG_min) {
        //如果没有指定需要更新哪个子界面，则更新当前展示的
        if (FRG_min == undefined) {
            FRG_min = get_FRG_min_name();
        }
        //切换到锻造子功能界面
        change_forging_div(FRG_min);
        this.now_formula = undefined;

        //切换成未选择配方的界面
        delete_FRG_formula_Details_div(FRG_min);
        //更新当前锻造子功能界面
        this.updata_live_plan_div(FRG_min);
    }
    //地点变化时，对锻造界面特殊更新
    // 上层管理类会调用，必须定义，必须使用这个名称
    updata_super_game_div(now_place) {
        this.now_place = now_place;
        // this.now_time = global.get_game_now_time();
        //更新新地点的锻造环境缓存
        if (is_Empty_Object(this.FRG_all_place_work_bench[now_place])) {
            this.init_FRG_place_work_bench(now_place);
        }
        //如果当前展示的技能就是锻造，需要更新界面里的内容
        let MH_name = global.get_flag('UGS_now_MH_name');
        if (MH_name == 'forging') {
            let FRG_min = get_FRG_min_name();
            this.updata_live_plan_div();
            delete_FRG_formula_Details_div(FRG_min);
        }
    }
    //开始锻造，更新锻造技能的数值
    // 上层管理类会调用，必须定义，必须使用这个名称
    updata_live_plan_data() {
        let FRG_min = get_FRG_min_name();
        if (FRG_min != 'FRG_FF' && FRG_min != 'FRG_FM') return;
        let quantity_num = get_now_quantity_num(FRG_min);

        //验证当前配方是否可以制作
        let make_flag = this.check_now_FRG_formula(this.now_formula, quantity_num);
        if (!make_flag) {
            console.log('运行到制作配方，配方却不满足制作条件，异常情况');
            return;
        }

        let plan = this.get_FRG_fuel_plan(this.now_formula, quantity_num);
        if (!plan.enough) return;
        //从玩家背包物品中扣除配方需求
        let P_backpack = player.get_player_backpack(); //玩家可用物品
        for (let formula_material of formulas[this.now_formula].material) {
            let m_id = formula_material.id; //需求材料id
            let need_item_num = formula_material.num * parseInt(quantity_num); //需要的数量

            let ret = P_backpack.Player_lose_formula_item(m_id, need_item_num);
            if (ret != need_item_num) {
                console.log('制作配方去掉指定物品时失败，配方制作失败');
                return;
            }
        }

        for (let fuel of plan.selected) {
            P_backpack.Player_lose_formula_item(fuel.id, fuel.num);
        }
        let furnace = this.get_FRG_furnace();
        furnace.fuel = plan.remaining;
        if (!furnace.fuel) furnace.loss_tenths_ms = 0;

        //获得配方的产物
        let product_obj = new Object();
        let type = get_formula_product(this.now_formula, quantity_num, product_obj);
        if (type == 'item') {
            player.Player_get_item(product_obj);
        } else if (type == 'work_bench') {
            this.set_place_work_bench(this.now_place, product_obj.id, product_obj.next_level);
            this.updata_live_plan_div('FRG_EN');
        }
    }
    //开始锻造，更新锻造技能的界面
    // 上层管理类会调用，必须定义，必须使用这个名称
    updata_live_plan_div(FRG_min) {
        //如果没有指定需要更新哪个子界面，则更新当前展示的
        if (FRG_min == undefined) {
            FRG_min = get_FRG_min_name();
        }
        if (FRG_min == 'FRG_FF') {
            updata_FRG_FF_div();
            //更新配方列表头右侧的占位符
            updata_formula_UI_placeholder(FRG_min);
        } else if (FRG_min == 'FRG_FL') {
            this.updata_FRG_FL_div('delete');
        } else if (FRG_min == 'FRG_FM') {
            updata_FRG_FM_div(this.now_filter_type, this.now_filter_value);
            //更新配方列表头右侧的占位符（与 FRG_FF 同理，使用 getRectEvenHidden 兼容隐藏状态）
            updata_formula_UI_placeholder(FRG_min);
        } else if (FRG_min == 'FRG_FD') {
            updata_FRG_furnace_div(this);
        } else if (FRG_min == 'FRG_EN') {
            let FRG_place_work_bench = this.FRG_all_place_work_bench[this.now_place]; //一个具体地点的所有锻造环境
            updata_FRG_EN_div(FRG_place_work_bench);
        }
        //如果当前打开了配方详情，则需要一起更新
        if (check_show_FRG_formula_Details_div()) {
            this.updata_FRG_formula_Details_div();
        }
    }
    //重置一轮锻造的参数
    // 上层管理类会调用，必须定义，必须使用这个名称
    reset_round() {}
    // 停止锻造状态
    // 上层管理类会调用，必须定义，必须使用这个名称
    stop_game_statu() {
        let now_GS = global.get_flag('GS_game_statu');
        //当前状态不是锻造，不处理
        if (now_GS != 'forging') {
            return;
        }
    }
    // 更新角色属性
    // 上层管理类会调用，必须定义，必须使用这个名称
    updata_player_data(player_end_attr) {
        if (player_end_attr) this.player_end_attr = player_end_attr;
    }
    //判断当前是否处于锻造的休息状态
    // 上层管理类会调用，必须定义，必须使用这个名称
    is_rest_status() {}
    //设置指定地点的工作环境
    // 上层管理类会调用，必须定义，必须使用这个名称
    set_place_work_bench(place_id, work_bench_id, level) {
        //新地点初始化
        let FRG_place_work_bench = this.FRG_all_place_work_bench[place_id]; //当前地点的所有锻造环境
        if (is_Empty_Object(FRG_place_work_bench)) {
            this.init_FRG_place_work_bench(place_id);
            FRG_place_work_bench = this.FRG_all_place_work_bench[place_id];
        }

        if (!enums['all_FRG_work_bench'].includes(work_bench_id)) {
            console.log('%s工作台不属于锻造技能', work_bench_id);
            return;
        }

        FRG_place_work_bench[work_bench_id] = level;
    }

    //更新上中的生活技能界面中的锻造技能界面的配方筛选的筛选界面的内容
    updata_FRG_FL_div(updata_type, click_type, click_value) {
        updata_FRG_FL_div(updata_type, click_type, click_value);
    }
    //初始化指定地点的锻造工作环境情况
    init_FRG_place_work_bench(place_id) {
        this.FRG_all_place_work_bench[place_id] = new Object();
        for (let work_bench_id of enums['all_FRG_work_bench']) {
            this.FRG_all_place_work_bench[place_id][work_bench_id] = 1;
        }
    }
    //获取当前地点的工作环境
    get_now_place_work_bench() {
        return this.FRG_all_place_work_bench[this.now_place];
    }
    //保存要做的配方
    set_now_formula(formula_id) {
        this.now_formula = formula_id;
    }
    //获取当前选定的配方
    get_now_formula() {
        return this.now_formula;
    }
    //保存配方筛选界面选择的筛选内容
    set_FRG_filter(click_type) {
        this.now_filter_type = click_type;
        let switch_name = {
            FRG_FL_N_main_type_set_button: 'FRG_FL_N_M_switch',
            FRG_FL_N_secon_type_set_button: 'FRG_FL_N_S_switch',
            FRG_FL_N_item_set_button: 'FRG_FL_N_I_switch',
            FRG_FL_P_main_type_set_button: 'FRG_FL_P_M_switch',
            FRG_FL_P_secon_type_set_button: 'FRG_FL_P_S_switch',
            FRG_FL_P_item_set_button: 'FRG_FL_P_I_switch',
        };
        this.now_filter_value = get_radio_switch_click_value(switch_name[click_type]);
    }
    //更新锻造技能的指定子功能中的配方详情
    updata_FRG_formula_Details_div() {
        //确认当前界面，推断需要更新的子功能
        let FRG_min = get_FRG_min_name();
        if (FRG_min == 'FRG_FL') {
            FRG_min = 'FRG_FM';
        }
        if (FRG_min != 'FRG_FF' && FRG_min != 'FRG_FM') return;
        //展示配方详情的前提是已经选定了配方
        //没有选定配方却走到这里属于异常：打印异常信息，并切回“未选择配方”的界面
        if (is_Empty_Object(this.now_formula)) {
            console.log('展示%s的配方详情时，当前没有选定的配方，异常，切回未选择配方的界面', FRG_min);
            delete_FRG_formula_Details_div(FRG_min);
            return;
        }
        //清空当前配方详情
        init_FRG_formula_Details_div(FRG_min);

        //展示点击配方的材料需求详情
        let make_flag = updata_FRG_formula_Material_div(FRG_min, this.now_formula);
        //展示点击配方的工作环境详情
        let WB_flag = updata_FRG_formula_WorkBench_div(FRG_min, this.now_formula, this.FRG_all_place_work_bench[this.now_place]);
        //材料与工作环境任一不满足，则整体不可锻造
        let plan = this.get_FRG_fuel_plan(this.now_formula, get_now_quantity_num(FRG_min));
        updata_FRG_fuel_div(FRG_min, plan);
        make_flag = make_flag && WB_flag && plan.enough;
        //展示点击配方的产出
        updata_FRG_formula_Product_div(FRG_min, this.now_formula);
        //根据当前情况调整“锻造”按钮上的遮罩
        updata_FRG_make_button(FRG_min, make_flag);
    }
    //检查输入的配方是否可以锻造
    check_now_FRG_formula(id, num) {
        //调用FRG_function.js的通用函数
        return check_now_FRG_formula(id, num);
    }
}

export {};
