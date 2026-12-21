import { updata_attribute_show, updata_player_active_time_bar } from '../Function/Updata_func.js';
import { save_game, save_game_show_tip, delete_save_show_tip, load_save_show_tip } from '../LoadAndSave/load.js';

import { player } from '../Player/Player.js';
import { enums } from '../Data/Enum/Enum.js';
import { global } from './global_manage.js';

let gameLoopTimeoutId = null;

function start_game_loop() {
    // 先取消可能存在的上一个循环
    if (gameLoopTimeoutId) {
        clearTimeout(gameLoopTimeoutId); //setTimeout模式配套
        // cancelAnimationFrame(animationFrameId);//requestAnimationFrame模式配套
    }
    // 启动新循环
    game_loop();
}
//使用setTimeout实现循环
function game_loop() {
    let Time_manage = global.get_time_manage();
    Time_manage.updata_FPS_start();

    //更新一帧内的数据变化
    updata_game_data();
    //更新这一帧的新的游戏画面
    updata_game_div();

    //检测执行定时任务
    updata_timing_game_data();

    Time_manage.updata_FPS_end();
    //一帧运行完毕，睡眠一段时间，保证游戏一秒运行帧数次
    let sleep_ms = global.get_sleep_ms();
    gameLoopTimeoutId = setTimeout(game_loop, sleep_ms);
}
//使用requestAnimationFrame实现循环，如果焦点离开浏览器界面，整个游戏会立刻停止
//这个不算弊端，有接口可以读到焦点回到浏览器时的时候，可以在这个接口里加载离开时间的数据，不过现在没有开发，就先不用了
// function game_loop() {
//     let Time_manage = global.get_time_manage();
//     Time_manage.updata_FPS_start_rAF();

//     let run_flag = Time_manage.get_run_flag();
//     if (run_flag) {
//         console.log('aaa');
//         //更新一帧内的数据变化
//         updata_game_data();
//         //更新这一帧的新的游戏画面
//         updata_game_div();
//     }

//     Time_manage.updata_FPS_end_rAF();
//     gameLoopTimeoutId = requestAnimationFrame(game_loop);
// }

//更新一帧内的数据变化
function updata_game_data() {
    //玩家数值更新
    player.run_player_normal();
    //buff全局结算层：把本帧各目标产出的动作请求统一生效（无状态，收完就清）
    let buff_manage = global.get_buff_manage();
    buff_manage.run_buff_scheduler();
    //判断这一帧是否有事件会触发
    let place_manage = global.get_place_manage();
    place_manage.updata_now_place_condition_event();
    //支线任务的状态型完成条件（如“解锁挖矿”）没有行为广播，需要每帧判定一次
    let game_event_manage = global.get_game_event_manage();
    game_event_manage.check_side_quest_finish();

    let now_GS = global.get_flag('GS_game_statu');
    if (now_GS == 'combat') {
        //当前处于战斗状态，战斗数值更新
        player.run_player_combat(); //玩家攻击
        //敌人攻击
        let enemy_manage = global.get_enemy_manage();
        enemy_manage.run_enemy_active_skill();
        //进行战斗
        let combat_manage = global.get_combat_manage();
        combat_manage.run_combat();
        //刷出新怪
        enemy_manage.add_new_enemy();
    } else if (enums['live_plan_GS'].includes(now_GS)) {
        //当前处于生活技能状态，更新数值
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_data(now_GS);
    } else if (now_GS == 'use_continuous') {
        //当前正在使用消耗品，更新相关数值
        let consumable_manage = global.get_consumable_manage();
        consumable_manage.updata_sustain_use_consumable();
    }

    //需要定时更新的游戏内容

    //经验结算
    let exp_manage = global.get_exp_manage();
    exp_manage.set_leveling_behavior();
    exp_manage.player_get_exp();
    // 更新游戏状态
    let global_flag_manage = global.get_global_flag_manage();
    global_flag_manage.updata_flag();
}
//更新这一帧的新的游戏画面
function updata_game_div() {
    let now_GS = global.get_flag('GS_game_statu');

    if (now_GS == 'combat') {
        //玩家主动攻击进度条更新
        updata_player_active_time_bar();
        //战斗地点内的敌人呈现效果更新
        let enemy_manage = global.get_enemy_manage();
        enemy_manage.updata_enemy_show();
    } else if (enums['live_plan_GS'].includes(now_GS)) {
        //当前处于生活技能状态，更新生活技能界面
        let live_plan_manage = global.get_live_plan_manage();
        live_plan_manage.updata_live_plan_game_div(now_GS);
    }
    let P_attr = player.get_player_attributes();
    //更新玩家红蓝绿资源
    P_attr.updata_HP_MP_ENP_div();
    //玩家属性显示更新
    updata_attribute_show();
    //buff界面显示更新
    let buff_manage = global.get_buff_manage();
    buff_manage.run_buff_show_scheduler();
}
//更新需要定时变化的游戏内容
function updata_timing_game_data() {
    let Time_manage = global.get_time_manage();
    let time_node = Time_manage.get_time_node();
    if (time_node.minutes) {
        //现实时间每秒，游戏内每分钟触发一次
        reborn_mining_ore_timing_func();
        //锻造是即时操作，空闲时也要刷新熔炉余热。
        if (global.get_flag('UGS_now_MH_name') == 'forging') {
            let live_plan_manage = global.get_live_plan_manage();
            let forging_manage = live_plan_manage.get_LP_live_skill_manage('forging_manage');
            forging_manage.updata_furnace();
        }
    }
    if (time_node.hours) {
        //现实时间每分钟，游戏内每小时触发一次
    }
    if (time_node.day) {
        //现实时间每24分钟，游戏内每天触发一次
        // save_game_timing_func(); //定时存档
    }
    if (time_node.month) {
        //现实时间每12小时，游戏内每月触发一次
    }
    if (time_node.year) {
        //现实时间每6天，游戏内每年触发一次
    }
}
//定时尝试恢复挖矿的目标
function reborn_mining_ore_timing_func() {
    let now_GS = global.get_flag('GS_game_statu');
    if (now_GS == 'mining') {
        //当前处于挖矿状态，挖矿中的由挖矿系统自己处理
        return;
    }

    let live_plan_manage = global.get_live_plan_manage();
    let Mining_manage = live_plan_manage.get_LP_live_skill_manage('mining_manage');
    Mining_manage.ore_death_reborn();
}

//定时自动存档任务
function save_game_timing_func() {
    //保存游戏
    save_game();
    //添加存档成功的日志
    let global_flag_manage = global.get_global_flag_manage();
    global_flag_manage.set_game_log('save_game', 'auto');
}

export { updata_game_data, start_game_loop };
