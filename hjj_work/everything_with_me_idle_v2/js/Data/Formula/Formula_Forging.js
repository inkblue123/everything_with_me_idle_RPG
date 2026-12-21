import { add_Formula_object } from './Formula_class.js';

//燃料另选，配方只记录每份消耗的燃料值。开发阶段直接提供试制项。
export function init_Forging_Formula(formulas) {
    let id = 'FRG_iron_ingot_1';
    add_Formula_object(formulas, id);
    formulas[id].init_formula_data(true, 'forging', 'FRG_SO');
    formulas[id].add_formula_work_bench('furnace', 1);
    formulas[id].add_formula_material('lowFe_rock', 3);
    formulas[id].fuel_cost = 30;
    formulas[id].set_formula_product('iron_ingot', 1);

    id = 'FRG_iron_ingot_2';
    add_Formula_object(formulas, id);
    formulas[id].init_formula_data(true, 'forging', 'FRG_SO');
    formulas[id].add_formula_work_bench('furnace', 1);
    formulas[id].add_formula_material('highFe_rock', 2);
    formulas[id].fuel_cost = 30;
    formulas[id].set_formula_product('iron_ingot', 2);

    id = 'FRG_iron_pickaxe_1';
    add_Formula_object(formulas, id);
    formulas[id].init_formula_data(true, 'forging', 'FRG_FF');
    formulas[id].add_formula_work_bench('furnace', 1);
    formulas[id].add_formula_work_bench('smithing_bench', 1);
    formulas[id].add_formula_material('iron_ingot', 2);
    formulas[id].add_formula_material('Oak_logs', 1);
    formulas[id].fuel_cost = 10;
    formulas[id].set_formula_product('iron_pickaxe', 1, 'ordinary');
}
