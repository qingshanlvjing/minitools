/* 峡谷对决 · 配置：英雄、难度、战场与数值（纯静态数据） */
(function (global) {
  'use strict';

  var heroes = [
    {
      id: 'sword', name: '青锋', role: '剑客', desc: '近战 · 攻守均衡',
      color: '#4f8ef7', trim: '#ffd166', ranged: false,
      hp: 1400, hpGrow: 170, atk: 112, atkGrow: 13, range: 74, speed: 154, interval: 0.72, r: 16,
      skillA: { name: '旋风斩', cd: 5.5, radius: 104, dmgMul: 1.4, targets: 99, color: '#ffe08a', slow: 0 },
      skillB: { name: '疾影冲刺', cd: 8, dist: 150, color: '#9ad0ff', mode: 'move', dmgMul: 0.6, hitRadius: 70 }
    },
    {
      id: 'archer', name: '灵羽', role: '射手', desc: '远程 · 攻速快',
      color: '#7bd389', trim: '#f4e3c1', ranged: true,
      hp: 1200, hpGrow: 135, atk: 94, atkGrow: 13, range: 210, speed: 154, interval: 0.54, r: 15,
      skillA: { name: '穿云三箭', cd: 6.5, radius: 240, dmgMul: 1.2, targets: 3, color: '#b7f7a8', slow: 0.3 },
      skillB: { name: '踏风后跃', cd: 8, dist: 180, color: '#d6fff2', mode: 'away', speedBoost: 1.35 }
    },
    {
      id: 'mage', name: '玄冰', role: '法师', desc: '远程 · 爆发高',
      color: '#b388ff', trim: '#e0c3fc', ranged: true,
      hp: 1200, hpGrow: 145, atk: 112, atkGrow: 15, range: 165, speed: 150, interval: 0.85, r: 15,
      skillA: { name: '冰霜之环', cd: 7, radius: 132, dmgMul: 1.8, targets: 99, color: '#9fe8ff', slow: 0.5 },
      skillB: { name: '霜华闪现', cd: 9, dist: 170, color: '#d9f6ff', mode: 'move' }
    }
  ];

  var difficulties = [
    { id: 'easy', name: '入门', statMul: 0.78, aggression: 0.35, retreatAt: 0.42, skillChance: 0.5, dive: false },
    { id: 'normal', name: '进阶', statMul: 1, aggression: 0.65, retreatAt: 0.3, skillChance: 0.85, dive: false },
    { id: 'hard', name: '高手', statMul: 1.15, aggression: 0.95, retreatAt: 0.22, skillChance: 1, dive: true }
  ];

  global.CANYON_CONFIG = {
    world: { w: 360, h: 1760, laneX: 180, laneHalf: 76 },
    heroes: heroes,
    difficulties: difficulties,
    minions: {
      waveInterval: 11,
      firstWaveAt: 1.5,
      melee: { hp: 400, atk: 26, range: 18, speed: 62, interval: 1.0, r: 9 },
      ranged: { hp: 260, atk: 22, range: 125, speed: 62, interval: 1.1, r: 8 }
    },
    tower: { hp: 1600, hp2: 1300, atk: 120, range: 215, interval: 1.15, r: 26, y1: 580, y2: 290 },
    crystal: { hp: 2000, atk: 90, range: 110, interval: 1.15, r: 24, y: 110 },
    hero: {
      regen: 0.012,
      baseRegen: 0.06,
      combatMemory: 4,
      xpLevels: [0, 4, 10, 18, 28, 40, 55, 72],
      xpMinion: 1,
      xpTower: 6,
      xpKill: 5,
      respawnBase: 5,
      respawnPerLevel: 1.2,
      invulnOnSpawn: 1.5
    },
    aggro: 210,
    minionGrowthWave: 18,
    minionGrowth: 0.06,
    suddenDeathAt: 210,
    lateStages: [
      { at: 210, structMul: 1.5, title: '决战时刻！', sub: '水晶护盾解除，防御塔与水晶受到的伤害提升 50%' },
      { at: 300, structMul: 2.5, title: '终极决战！', sub: '防御塔与水晶受到的伤害提升至 2.5 倍' }
    ],
    lateDmgMul: 1.15,
    maxTime: 420,
  };
})(window);
