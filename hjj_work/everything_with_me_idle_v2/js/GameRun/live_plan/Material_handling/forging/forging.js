import { items } from '../../../../Data/Item/Item.js';
import { formulas } from '../../../../Data/Formula/Formula.js';
import { texts } from '../../../../Data/Text/Text.js';
import { player } from '../../../../Player/Player.js';
import { global } from '../../../global_manage.js';
import { updata_FRG_div, updata_FRG_heat } from './FRG_function.js';

//与烹饪一样，点击制作时立即结算。熔炉归地点所有，两种操作共用余热。
export class Forging_manage {
    constructor() {
        this.now_place = 'village_home';
        this.FRG_all_place_work_bench = {};
        this.now_FRG_min = 'FRG_SO';
        this.now_formula = null;
        this.fuel_id = 'oak_charcoal';
        this.quantity_num = 1;
        this.last_result = '';
    }
    save_forging_manage() {
        return {};
    }
    load_forging_manage(forging_save) {}
    set_new_place(now_place) {
        this.now_place = now_place;
        this.last_result = '';
    }
    //以游戏时间补算离开期间的散热，不依赖界面刷新次数。
    get_now_place_work_bench() {
        let now_time = global.get_game_now_time();
        if (!this.FRG_all_place_work_bench[this.now_place]) {
            this.FRG_all_place_work_bench[this.now_place] = {
                furnace: 1, smithing_bench: 1, fuel_left: 0, last_time: now_time,
            };
        }
        let bench = this.FRG_all_place_work_bench[this.now_place];
        let seconds = Math.floor((now_time - bench.last_time) / 1000);
        if (seconds > 0) {
            bench.fuel_left = Math.max(0, bench.fuel_left - seconds);
            bench.last_time += seconds * 1000;
        }
        return bench;
    }
    get_FRG_formulas() {
        let P_formulas = player.get_player_formulas_manage();
        let known = P_formulas.get_player_skill_formulas('forging');
        return Object.keys(known).filter(id => known[id].status == 'know' && formulas[id]?.skill_min.includes(this.now_FRG_min));
    }
    init_live_plan_game_div(FRG_min = this.now_FRG_min) {
        this.now_FRG_min = FRG_min;
        this.now_formula = null;
        this.quantity_num = 1;
        this.last_result = '';
        this.updata_live_plan_div();
    }
    updata_super_game_div(next_place) {
        this.init_live_plan_game_div();
    }
    //预览和实际扣料使用同一份计算。余热抵扣后只补一种燃料，整批向上取整。
    get_FRG_cost(quantity_num, formula_id = this.now_formula) {
        let formula = formulas[formula_id];
        let bench = this.get_now_place_work_bench();
        let P_backpack = player.get_player_backpack();
        let fuel_value = items[this.fuel_id]?.fuel_value;
        if (!formula || !this.get_FRG_formulas().includes(formula_id)) return { error: '请选择锻造项目' };
        if (!fuel_value) return { error: '请选择燃料' };
        let max_num = Infinity;
        let material_num = {};
        for (let material of formula.material) {
            material_num[material.id] = (material_num[material.id] ?? 0) + material.num;
        }
        for (let id in material_num) {
            max_num = Math.min(max_num, Math.floor(P_backpack.get_BP_Item_id_num(id) / material_num[id]));
        }
        //原料也可能是燃料，先为每份原料预留所需数量。
        let total_fuel = bench.fuel_left + P_backpack.get_BP_Item_id_num(this.fuel_id) * fuel_value;
        let cost = formula.fuel_cost + (material_num[this.fuel_id] ?? 0) * fuel_value;
        max_num = Math.min(max_num, Math.floor(total_fuel / cost));
        if (!Number.isSafeInteger(quantity_num) || quantity_num < 1 || !Number.isSafeInteger(cost * quantity_num)) {
            return { error: '请输入正整数份数', max_num };
        }
        let need = formula.fuel_cost * quantity_num;
        let fuel_num = Math.max(0, Math.ceil((need - bench.fuel_left) / fuel_value));
        let fuel_left = bench.fuel_left + fuel_num * fuel_value - need;
        let consume = {};
        for (let id in material_num) consume[id] = material_num[id] * quantity_num;
        if (fuel_num) consume[this.fuel_id] = (consume[this.fuel_id] ?? 0) + fuel_num;
        let error = '';
        for (let work of formula.work_bench) {
            if (bench[work.id] < work.level || !bench[work.id]) {
                error = texts[work.id].work_bench_name + '等级不足';
                max_num = 0;
            }
        }
        for (let id in consume) {
            if (P_backpack.get_BP_Item_id_num(id) < consume[id]) {
                error = texts[id].item_name + '不足';
                break;
            }
        }
        return { error, max_num, consume, need, fuel_num, fuel_left };
    }
    updata_live_plan_data() {
        let cost = this.get_FRG_cost(this.quantity_num);
        if (cost.error) {
            this.last_result = '';
            this.updata_live_plan_div();
            return false;
        }
        let P_backpack = player.get_player_backpack();
        let product = formulas[this.now_formula].product;
        let num = product.num * this.quantity_num;
        for (let id in cost.consume) {
            P_backpack.Player_lose_item_by_id(id, cost.consume[id]);
        }
        let bench = this.get_now_place_work_bench();
        bench.fuel_left = cost.fuel_left;
        if (cost.fuel_num > 0) bench.last_time = global.get_game_now_time();
        this.last_result = '已制成 ' + texts[product.id].item_name + ' × ' + num;
        player.Player_get_item(product.id, num, product.equip_rarity);
        this.updata_live_plan_div();
        return true;
    }
    set_now_formula(formula_id) {
        this.now_formula = formula_id;
        this.last_result = '';
        this.updata_live_plan_div();
    }
    updata_furnace() {
        updata_FRG_heat(this);
    }
    updata_live_plan_div() {
        updata_FRG_div(this);
    }
    reset_round() {}
    stop_game_statu() {}
    updata_player_data(player_end_attr) {
        this.player_end_attr = player_end_attr;
    }
    is_rest_status() {
        return true;
    }
}
