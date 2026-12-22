import { t as e } from "./rolldown-runtime-P3Pd_6ND.js";
import { i as t } from "./math-BeznQeaw.js";
var n = { sim: { hz: 60, maxFrameDt: 0.25, attractMaxSteps: 2 }, champion: { name: `Sola`, radius: 10, speed: 155, team: `tide`, level: 6, xp: 0, xpNext: 1, hp: 980, hpRegen: 0, mana: 520, manaRegen: 9, gold: 500, goldPerSec: 2, stats: { attack: 62, power: 85, armour: 38, resist: 32, attackSpeed: 0.72, haste: 10, hp: 0 } }, move: { repathTicks: 3, repathMinGoalDelta: 3, cornerRadius: 22, clearanceMargin: 1, arriveEps: 0.25, nearestSearchWu: 900 }, input: { bufferSec: 0.15, holdRepeatSec: 0.05, dragDeadzonePx: 0, edgePanCssPx: 12, edgePanSpeed: 1150, arrowPanSpeed: 1150 }, abilities: { Q: { name: `Lumen Bolt`, desc: `Sola thrusts her lance and looses a bolt of dawn light in a straight line.`, cost: 45, range: 900, cooldown: 2, windup: 0.2, recovery: 0.14, speed: 1900, width: 60, height: 22 }, W: { name: `Noon dial`, desc: `Trace a solar dial that erupts after a short delay.`, cost: 70, range: 700, radius: 170, delay: 0.6, linger: 0.35, cooldown: 6, windup: 0.24, recovery: 0.16 }, E: { name: `Glide`, desc: `Sola glides along the ground in the chosen direction, over low walls.`, cost: 50, distance: 380, speed: 1250, cooldown: 6, maxWallCross: 140, landSec: 0.08, afterImageSec: 0.04, afterImageLife: 0.12, afterImageLevels: [0.45, 0.25, 0.1] }, R: { name: `Dawn Lance`, desc: `Sola braces, then holds a great beam of light down a long line.`, cost: 100, windup: 1, duration: 1.2, end: 0.35, length: 1800, width: 150, cooldown: 20, height: 18 }, D: { name: `Phase hop`, desc: `Slip a short distance in a streak of light.`, cost: 0, distance: 400, cooldown: 15, animSec: 0.12 }, F: { name: `Boost`, desc: `Gain 45% movement speed for six seconds.`, cost: 0, bonus: 0.45, duration: 6, cooldown: 20, animSec: 0.42 }, B: { name: `Return`, desc: `Return to your dock after six seconds. Moving or casting cancels the return.`, cost: 0, channel: 6, cooldown: 0 }, A: { name: `Attack`, windup: 0.26, recovery: 0.29, cooldown: 0.55, streakWu: 26 } }, match: { attractLeadSec: 170, attractSliceMs: 12, attractIdleMs: 3, attractPrepDelaySec: 45, startGold: 500, goldPerSec: 2, startSkillPoints: 1, levelCap: 18, xpFirst: 280, xpStep: 100, xpRange: 800, rLevels: [6, 11, 16], respawnBase: 6, respawnPerLevel: 1.5, killGold: 300, killXpBase: 140, killXpPerLevel: 40, waveFirst: 30, waveEvery: 30, siegeEvery: 3, spawnGap: 0.4, spawnJitter: 10, scaleEvery: 90, scalePct: 0.03, minionAcquire: 320, championVsStructures: 1.5, minionVsStructures: { early: 0.25, late: 1.5, from: 360, to: 960 }, minionLeash: 420, callForHelp: 300, callForHelpSec: 2, attackMoveAcquire: 150, retaliateSec: 3, corpseSec: 1.1, minions: { melee: { kind: `melee`, hp: 470, damage: 12, type: `physical`, attackSpeed: 0.8, range: 50, speed: 105, radius: 9, armour: 0, resist: 0, windup: 0.25, shotSpeed: 0, vsStructures: 1, pylonTaken: 1, gold: 21, xp: 60 }, caster: { kind: `caster`, hp: 290, damage: 23, type: `magic`, attackSpeed: 0.67, range: 300, speed: 105, radius: 8, armour: 0, resist: 0, windup: 0.3, shotSpeed: 650, vsStructures: 1, pylonTaken: 1, gold: 14, xp: 30 }, siege: { kind: `siege`, hp: 900, damage: 40, type: `physical`, attackSpeed: 0.5, range: 380, speed: 100, radius: 13, armour: 0, resist: 0, windup: 0.4, shotSpeed: 900, vsStructures: 1.5, pylonTaken: 0.5, gold: 60, xp: 90 }, guardian: { kind: `guardian`, hp: 1500, damage: 60, type: `physical`, attackSpeed: 0.7, range: 60, speed: 105, radius: 14, armour: 0, resist: 0, windup: 0.3, shotSpeed: 0, vsStructures: 1, pylonTaken: 1, gold: 45, xp: 95 } }, pylon: { hp: 2e3, coreHp: 1300, damage: 150, vsMinions: 150, rampPct: 0.4, rampMax: 1.2, attackSpeed: 0.83, range: 420, charge: 0.35, shotSpeed: 1400, armour: 0, resist: 0, gold: 250, xp: 150 }, relay: { hp: 1600, gold: 175, xp: 0, respawnSec: 300, armour: 0, resist: 0 }, core: { hp: 2400, regen: 5, regenAfterSec: 8, armour: 0, resist: 0 }, fountain: { radius: 260, burn: 1e3, burnEvery: 0.5, healPct: 0.085 }, hurtEverySec: 0.4, structureHurtEverySec: 0.15, voice: { lowHpPct: 0.25, hurtPct: 0.12, coreAttackEverySec: 25 }, hitEverySec: 0.1, endSequence: { slowIn: 0.2, slow: 0.25, slowHold: 1.4, slowOut: 0.8, total: 4.2, camEase: 0.7 }, deathDesatSec: 0.6, laneStoneWu: 95 }, music: { states: [`title`, `early`, `mid`, `late`, `victory`, `defeat`], midFromSec: 360 }, sound: { defaults: { master: 1, music: 0.75, voice: 1, sfx: 1, ambience: 1 }, storageKey: `starglade.zenith.sound.v1`, tauntCooldownSec: 15 }, gait: { maxRate: 2.25, idleBelow: 0.15, idleSec: 0.12, turnDegPerSec: 900, turnHysteresisDeg: 6, reverseBandDeg: 4, stopHoldSec: 0.1, plantedBandPx: 2 }, camera: { viewHeight: 360, minViewHeight: 300, maxViewHeight: 480, zoomStep: 1.12, zoomRate: 14, pad: 1, lockedByDefault: true, crispScroll: true, crispSettleSec: 0.1 }, render: { structBarGapPx: 4, structBarEdgePx: 12, lightQuantSteps: 0, lightDither: 0.6, lightGain: 1.45, lightKnee: 0.45, lightWrap: 0.35, lightHeightScale: 1, ambientTint: 0.22, ambientGain: 0.62, emissiveGain: 1.5, groundKnee: 0.8, maxLights: 640, shadowContact: 0.4, shadowContactCore: 0.2, shadowContactScale: 1.12, shadowContactPeek: 4, shadowContactInside: 1, shadowContactDrop: 1, contactReachMaxPx: 14, contactFootRows: 3, contact: { sola: { tint: 0.22, footDark: 0.18 }, billboard: { tint: 0.32, footDark: 0.22 }, mass: { tint: 0.4, footDark: 0.28 }, tree: { tint: 0.36, footDark: 0.25 }, structure: { tint: 0.24, footDark: 0.26 }, plant: { tint: 0.42, footDark: 0.16 }, crystal: { tint: 0.2, footDark: 0.2 } }, flatSoftEdges: 1, contactOn: 1, occlusion: 0.3, occlusionScale: 1.9, occlusionMinHeight: 56, floatBobPx: 1, floatBobPeriod: 5.5, floatShadow: 0.28, floatShadowDrop: 2.5, floatRim: 0.12, padRippleEverySec: 12, padRippleSec: 1.5, padRippleLevel: 0.1, waterlineDefault: 3, waterlineColor: [0.12, 0.42, 0.47], shadowCast: 0.36, shadowCastLength: 0.35, shadowCastDir: [0.87, 0.5], swayAmpPx: 3, swaySpeed: 1.3, gustSpeed: 210, gustWavelength: 900, gustStrength: 1.1, brushPartRadius: 40, brushPartAngle: 25, brushSpring: 170, brushDamping: 13, waterTimeFps: 15, waterFlowSpeed: 14, waterWobblePx: 1, waterTint: [0.1, 0.44, 0.5], waterDeepTint: [0.03, 0.2, 0.32], waterGlow: 0.2, waterClarity: 0.62, waterFoam: [0.78, 0.96, 0.95], waterCaustic: 0.2, waterGlint: 1.6, submergePx: 8, reflectionAlpha: 0.42, blinkSelfLit: 0.9, cloudStrength: 0.2, cloudScale: 1100, cloudSpeed: [16, 7], bloomThreshold: 0.9, bloomKnee: 0.3, bloomStrength: 0.24, bloomRadius: 0.85, exposure: 1, lift: [0, 0, 6e-3], gamma: [1, 1, 1], gain: [1, 1, 1], saturation: 1.04, contrast: 1.08, whiteBalance: [1, 1, 1], vignette: 0.34, vignetteSoftness: 0.65, highlightRolloff: 0.82, toe: 0.055, lightFloor: 0.45, silhouetteColor: [223 / 255, 244 / 255, 1], silhouetteAlpha: 0.5, occluderMinHeight: 40, spores: 38, fireflies: 22, fireflyLights: 18, fireflyLightRadius: 46, dustEveryStep: true, rippleEverySec: 0.32, rippleIdleEverySec: 3.5, wadeRing: `wade_ring`, wadeRingSec: 0.8, wadeRingFrames: 5, wadeRingLevel: 0.7, wadeFoam: `wade_foam`, wadeFoamLevel: 0.45, hasteMoteEverySec: 0.03, waterRingLargeAbovePx: 40, hasteTrailEverySec: 0.12, lanceLight: { color: `#ffd27a`, radius: 70, intensity: 0.55, z: 6 }, mood: `middle`, ambientScale: 0.77, ambientHue: [0.9, 0.96, 1.08], shadeOn: 1, shadeJungle: 0.34, shadeWall: 0.46, shadeLaneLift: 0.1, shadeHue: 0.9, shadeMax: 0.68, shadeTideHue: [0.86, 1, 1.04], shadeEmberHue: [1.06, 0.84, 0.82], canopyLift: 0.45, canopyHeight: 120, waterAmbient: 0.52, waterHue: [0.86, 0.97, 1.07], waterSpecular: 3.2, carryWaterPool: 0.12, carryGlint: 3, carryGlintPx: 5, lightRadiusScale: 1, lightSaturation: 1.3, lightFalloff: 2.4, crystalEmissive: 0.6, crystalLight: 0.7, crystalLightRadius: 0.72, unitAmbient: 0.8, unitRim: 0.5, unitRimColor: [0.85, 0.92, 1], hotWhite: 0.3, contrastPivot: 0.4, toeTide: [0.018, 0.04, 0.062], toeEmber: [0.056, 0.024, 0.03], splitTide: [0.93, 1, 1.04], splitEmber: [1.05, 0.92, 0.95], splitReach: 0.42, shadowSaturation: 1.12, vignetteHue: [0.2, 0.36, 0.42], moods: { subtle: { ambientScale: 0.9, shadeJungle: 0.26, shadeWall: 0.36, shadeMax: 0.56, waterAmbient: 0.62, unitAmbient: 0.9, unitRim: 0.45, vignette: 0.28 }, middle: { ambientScale: 0.77, shadeJungle: 0.34, shadeWall: 0.46, shadeMax: 0.68, waterAmbient: 0.52, unitAmbient: 0.8, unitRim: 0.5, vignette: 0.32 }, deep: { ambientScale: 0.66, shadeJungle: 0.4, shadeWall: 0.52, shadeMax: 0.74, waterAmbient: 0.44, unitAmbient: 0.72, unitRim: 0.58, vignette: 0.36 } } }, fx: { moveMarker: `move_marker`, qMuzzle: `q_muzzle`, qBolt: `q_bolt_head`, qHit: `q_hit`, wCircle: `w_circle`, wErupt: `w_erupt_ground`, wPillar: `w_erupt_pillar`, eStart: `e_start`, eLand: `e_land`, rCharge: `r_charge`, rOrigin: `r_origin_loop`, rEnd: `r_end_loop`, rFade: `r_fade`, blinkOut: `blink_out`, blinkIn: `blink_in`, hasteStart: `haste_start`, recallRing: `recall_ring`, recallPillar: `recall_pillar`, recallFinish: `recall_finish`, recallArrive: `recall_arrive`, dust: `dust_step`, ripple: `ripple`, splash: `splash_small`, waterRing: `water_ring`, waterRingLarge: `water_ring_l`, wake: `wake_off`, attackFlash: `attack_flash`, qTrail: `q_trail`, qTrailBody: `q_trail_body`, qTrailTail: `q_trail_tail`, hasteTrail: `haste_trail`, blinkMotes: `blink_ghost_motes`, rBeamBody: `r_beam_body`, rBeamHead: `r_beam_head`, rBeamRoot: `r_beam_root`, teleRange: `tele_range_ring`, teleLine: `tele_line`, teleCircle: `tele_circle`, teleDash: `tele_dash`, mote: `mote_gold`, spore: `spore`, firefly: `firefly`, leafViolet: `leaf_violet`, leafGold: `leaf_gold` } }, r = (e3, t2) => typeof e3 == `number` && Number.isFinite(e3) ? e3 : t2, i = (e3) => Array.isArray(e3) && e3.length >= 2 && typeof e3[0] == `number` && typeof e3[1] == `number` ? [e3[0], e3[1]] : e3 && typeof e3 == `object` && typeof e3.x == `number` && typeof e3.y == `number` ? [e3.x, e3.y] : null, a = (e3) => Array.isArray(e3) ? e3.map(i).filter(Boolean) : [], o = (e3) => e3 && typeof e3 == `object` && !Array.isArray(e3) ? e3 : {};
function s(e3) {
  let n2 = o(e3), s2 = o(n2.world), c2 = r(s2.w, 3840), l2 = r(s2.h, 3840), u2 = o(n2.fountains), d2 = {};
  for (let [e4, t2] of Object.entries(o(n2.lanes))) d2[e4] = a(t2);
  let f2 = o(n2.ambient);
  return { world: { w: c2, h: l2, K: r(s2.K, 0.6) }, fountains: { tide: i(u2.tide) ?? [c2 * 0.06, l2 * 0.94], ember: i(u2.ember) ?? [c2 * 0.94, l2 * 0.06] }, structures: (Array.isArray(n2.structures) ? n2.structures : []).map((e4, t2) => ({ id: String(e4?.id ?? `structure_${t2}`), type: String(e4?.type ?? `pylon`), team: String(e4?.team ?? `tide`), pos: i(e4?.pos) ?? [0, 0], prop: String(e4?.prop ?? ``), lane: typeof e4?.lane == `string` ? e4.lane : null })), lanes: d2, pits: (n2.pits ?? []).map((e4) => ({ id: String(e4.id), pos: i(e4.pos) })), dens: (Array.isArray(n2.dens) ? n2.dens : []).map((e4, t2) => ({ id: String(e4?.id ?? `den_${t2}`), pos: i(e4?.pos) ?? [0, 0], radius: r(e4?.radius, 90) })), brush: (Array.isArray(n2.brush) ? n2.brush : []).map((e4, t2) => ({ id: String(e4?.id ?? `brush_${t2}`), poly: a(e4?.poly) })), water: (Array.isArray(n2.water) ? n2.water : []).map((e4) => ({ poly: a(e4?.poly) })), props: (Array.isArray(n2.props) ? n2.props : []).map((e4) => ({ prop: String(e4?.prop ?? ``), pos: i(e4?.pos), flip: !!e4?.flip })).filter((e4) => e4.pos && e4.prop), lights: (Array.isArray(n2.lights) ? n2.lights : []).map((e4) => {
    let n3 = i(e4?.pos);
    return n3 ? { pos: n3, z: r(e4.z, 30), color: t(e4.color, [1, 0.8, 0.6]), radius: r(e4.radius, 140), pulse: r(e4.pulse, 0), intensity: r(e4.intensity, 1) } : null;
  }).filter(Boolean), ambient: { color: t(f2.color, [0.42, 0.5, 0.69]), intensity: r(f2.intensity, 0.85) }, waveSpawns: (() => {
    let e4 = {};
    for (let [t2, r2] of Object.entries(o(n2.waveSpawns))) {
      e4[t2] = {};
      for (let [n3, a2] of Object.entries(o(r2))) {
        let r3 = i(a2);
        r3 && (e4[t2][n3] = r3);
      }
    }
    return e4;
  })() };
}
var c = class e2 {
  w;
  h;
  cell;
  worldW;
  worldH;
  R;
  walk;
  sd;
  comp;
  compSize = [];
  constructor(e3, t2, n2, r2, i2, a2) {
    this.w = t2, this.h = n2, this.worldW = r2, this.worldH = i2, this.cell = r2 / t2, this.R = a2, this.walk = e3, this.sd = d(e3, t2, n2, this.cell), this.comp = new Int32Array(t2 * n2).fill(-1), this.labelComponents();
  }
  static fromRGBA(t2, n2, r2, i2, a2, o2) {
    let s2 = new Uint8Array(n2 * r2);
    for (let e3 = 0; e3 < n2 * r2; e3++) {
      let n3 = t2[e3 * 4], r3 = t2[e3 * 4 + 1], i3 = t2[e3 * 4 + 2], a3 = t2[e3 * 4 + 3];
      s2[e3] = +(a3 > 127 && n3 + r3 + i3 > 381);
    }
    return new e2(s2, n2, r2, i2, a2, o2);
  }
  sample(e3, t2) {
    let n2 = this.cell, r2 = e3 / n2 - 0.5, i2 = t2 / n2 - 0.5, a2 = this.w, o2 = this.h;
    if (r2 < -0.5 || i2 < -0.5 || r2 > a2 - 0.5 || i2 > o2 - 0.5) return -n2;
    let s2 = Math.floor(r2), c2 = Math.floor(i2), l2 = r2 - s2, u2 = i2 - c2;
    s2 < 0 && (s2 = 0, l2 = 0), c2 < 0 && (c2 = 0, u2 = 0), s2 >= a2 - 1 && (s2 = a2 - 2, l2 = 1), c2 >= o2 - 1 && (c2 = o2 - 2, u2 = 1);
    let d2 = this.sd, f2 = c2 * a2 + s2, p2 = d2[f2], m2 = d2[f2 + 1], h2 = d2[f2 + a2], g2 = d2[f2 + a2 + 1];
    return (p2 + (m2 - p2) * l2) * (1 - u2) + (h2 + (g2 - h2) * l2) * u2;
  }
  isFree(e3, t2, n2 = this.R) {
    return this.sample(e3, t2) >= n2 - 1e-4;
  }
  isWalkable(e3, t2) {
    let n2 = Math.floor(e3 / this.cell), r2 = Math.floor(t2 / this.cell);
    return n2 < 0 || r2 < 0 || n2 >= this.w || r2 >= this.h ? false : this.walk[r2 * this.w + n2] === 1;
  }
  los(e3, t2, n2, r2, i2 = this.R) {
    let a2 = n2 - e3, o2 = r2 - t2, s2 = Math.hypot(a2, o2);
    if (this.sample(n2, r2) < i2 - 1e-4) return false;
    if (s2 < 1e-6) return true;
    let c2 = a2 / s2, l2 = o2 / s2, u2 = 0;
    for (; u2 < s2; ) {
      let n3 = this.sample(e3 + c2 * u2, t2 + l2 * u2) - i2;
      if (n3 < -1e-4) return false;
      u2 += n3 * 0.7 > 1 ? n3 * 0.7 : 1;
    }
    return true;
  }
  gradient(e3, t2) {
    let n2 = this.cell * 0.5;
    return { x: this.sample(e3 + n2, t2) - this.sample(e3 - n2, t2), y: this.sample(e3, t2 + n2) - this.sample(e3, t2 - n2) };
  }
  cellIndex(e3, t2) {
    let n2 = Math.min(this.w - 1, Math.max(0, Math.floor(e3 / this.cell)));
    return Math.min(this.h - 1, Math.max(0, Math.floor(t2 / this.cell))) * this.w + n2;
  }
  compAt(e3, t2) {
    let n2 = this.cell, r2 = Math.floor(e3 / n2), i2 = Math.floor(t2 / n2), a2 = -1, o2 = 1 / 0;
    for (let s2 = 0; s2 <= 3 && a2 < 0; s2++) for (let c2 = i2 - s2; c2 <= i2 + s2; c2++) for (let l2 = r2 - s2; l2 <= r2 + s2; l2++) {
      if (Math.max(Math.abs(l2 - r2), Math.abs(c2 - i2)) !== s2 || l2 < 0 || c2 < 0 || l2 >= this.w || c2 >= this.h) continue;
      let u2 = c2 * this.w + l2;
      if (this.comp[u2] < 0) continue;
      let d2 = (l2 + 0.5) * n2, f2 = (c2 + 0.5) * n2, p2 = Math.hypot(d2 - e3, f2 - t2);
      p2 < o2 && (p2 < 1e-6 || this.los(e3, t2, d2, f2, this.R - 0.5)) && (o2 = p2, a2 = this.comp[u2]);
    }
    return a2;
  }
  nearestFree(e3, t2, n2 = -1, r2 = 900, i2 = 0.5) {
    let a2 = this.R + i2;
    if (this.sample(e3, t2) >= a2 && (n2 < 0 || this.compAt(e3, t2) === n2)) return { x: e3, y: t2 };
    let o2 = this.cell, s2 = Math.floor(e3 / o2), c2 = Math.floor(t2 / o2), l2 = Math.ceil(r2 / o2), u2 = -1, d2 = 1 / 0;
    for (let r3 = 0; r3 <= l2 && !((r3 - 1.5) * o2 > d2); r3++) {
      let i3 = c2 - r3, l3 = c2 + r3, f3 = s2 - r3, p3 = s2 + r3;
      for (let r4 = i3; r4 <= l3; r4++) {
        if (r4 < 0 || r4 >= this.h) continue;
        let s3 = r4 === i3 || r4 === l3;
        for (let i4 = f3; i4 <= p3; i4 += s3 ? 1 : p3 - f3 || 1) {
          if (i4 < 0 || i4 >= this.w) continue;
          let s4 = r4 * this.w + i4;
          if (this.comp[s4] < 0 || n2 >= 0 && this.comp[s4] !== n2 || this.sd[s4] < a2) continue;
          let c3 = Math.hypot((i4 + 0.5) * o2 - e3, (r4 + 0.5) * o2 - t2);
          c3 < d2 && (d2 = c3, u2 = s4);
        }
      }
    }
    if (u2 < 0) return null;
    let f2 = (u2 % this.w + 0.5) * o2, p2 = (Math.floor(u2 / this.w) + 0.5) * o2, m2 = e3 - f2, h2 = t2 - p2, g2 = Math.hypot(m2, h2), _2 = f2, v2 = p2, y2 = Math.ceil(g2 / 0.5);
    for (let e4 = 1; e4 <= y2; e4++) {
      let t3 = f2 + m2 * e4 / y2, n3 = p2 + h2 * e4 / y2;
      if (this.sample(t3, n3) < a2) break;
      _2 = t3, v2 = n3;
    }
    return { x: _2, y: v2 };
  }
  pushOut(e3, t2, n2 = this.R) {
    let r2 = e3, i2 = t2;
    for (let e4 = 0; e4 < 24; e4++) {
      let e5 = this.sample(r2, i2);
      if (e5 >= n2) return { x: r2, y: i2 };
      let t3 = this.gradient(r2, i2), a2 = Math.hypot(t3.x, t3.y);
      if (a2 < 1e-6) break;
      let o2 = Math.max(n2 - e5, 0.25) + 0.05;
      r2 += t3.x / a2 * o2, i2 += t3.y / a2 * o2;
    }
    return this.nearestFree(e3, t2, -1, 400) ?? { x: e3, y: t2 };
  }
  labelComponents() {
    let { w: e3, h: t2, sd: n2, comp: r2, R: i2 } = this, a2 = new Int32Array(e3 * t2), o2 = 0;
    for (let s2 = 0; s2 < e3 * t2; s2++) {
      if (r2[s2] >= 0 || n2[s2] < i2) continue;
      let c2 = 0, l2 = 0;
      a2[l2++] = s2, r2[s2] = o2;
      let u2 = 0;
      for (; c2 < l2; ) {
        let s3 = a2[c2++];
        u2++;
        let d2 = s3 % e3, f2 = s3 / e3 | 0;
        for (let s4 = -1; s4 <= 1; s4++) {
          let c3 = f2 + s4;
          if (!(c3 < 0 || c3 >= t2)) for (let t3 = -1; t3 <= 1; t3++) {
            if (!t3 && !s4) continue;
            let u3 = d2 + t3;
            if (u3 < 0 || u3 >= e3) continue;
            let p2 = c3 * e3 + u3;
            r2[p2] >= 0 || n2[p2] < i2 || t3 && s4 && (n2[f2 * e3 + u3] < i2 || n2[c3 * e3 + d2] < i2) || (r2[p2] = o2, a2[l2++] = p2);
          }
        }
      }
      this.compSize.push(u2), o2++;
    }
  }
};
function l(e3, t2, n2, r2, i2) {
  let a2 = 0;
  r2[0] = 0, i2[0] = -1 / 0, i2[1] = 1 / 0;
  for (let n3 = 1; n3 < t2; n3++) {
    let t3 = (e3[n3] + n3 * n3 - (e3[r2[a2]] + r2[a2] * r2[a2])) / (2 * n3 - 2 * r2[a2]);
    for (; t3 <= i2[a2]; ) a2--, t3 = (e3[n3] + n3 * n3 - (e3[r2[a2]] + r2[a2] * r2[a2])) / (2 * n3 - 2 * r2[a2]);
    a2++, r2[a2] = n3, i2[a2] = t3, i2[a2 + 1] = 1 / 0;
  }
  a2 = 0;
  for (let o2 = 0; o2 < t2; o2++) {
    for (; i2[a2 + 1] < o2; ) a2++;
    let t3 = o2 - r2[a2];
    n2[o2] = t3 * t3 + e3[r2[a2]];
  }
}
function u(e3, t2, n2, r2) {
  let i2 = t2 + 2, a2 = n2 + 2, o2 = 1e20, s2 = new Float64Array(i2 * a2);
  for (let c3 = 0; c3 < a2; c3++) for (let a3 = 0; a3 < i2; a3++) {
    let l2 = a3 > 0 && c3 > 0 && a3 <= t2 && c3 <= n2;
    s2[c3 * i2 + a3] = l2 ? e3((c3 - 1) * t2 + (a3 - 1)) ? 0 : o2 : r2 ? 0 : o2;
  }
  let c2 = Math.max(i2, a2), u2 = new Float64Array(c2), d2 = new Float64Array(c2), f2 = new Float64Array(c2 + 1), p2 = new Int32Array(c2);
  for (let e4 = 0; e4 < i2; e4++) {
    for (let t3 = 0; t3 < a2; t3++) u2[t3] = s2[t3 * i2 + e4];
    l(u2, a2, d2, p2, f2);
    for (let t3 = 0; t3 < a2; t3++) s2[t3 * i2 + e4] = d2[t3];
  }
  for (let e4 = 0; e4 < a2; e4++) {
    for (let t3 = 0; t3 < i2; t3++) u2[t3] = s2[e4 * i2 + t3];
    l(u2, i2, d2, p2, f2);
    for (let t3 = 0; t3 < i2; t3++) s2[e4 * i2 + t3] = d2[t3];
  }
  let m2 = new Float64Array(t2 * n2);
  for (let e4 = 0; e4 < n2; e4++) for (let n3 = 0; n3 < t2; n3++) m2[e4 * t2 + n3] = s2[(e4 + 1) * i2 + (n3 + 1)];
  return m2;
}
function d(e3, t2, n2, r2) {
  let i2 = u((t3) => e3[t3] === 0, t2, n2, true), a2 = u((t3) => e3[t3] === 1, t2, n2, false), o2 = new Float32Array(t2 * n2);
  for (let s2 = 0; s2 < t2 * n2; s2++) o2[s2] = e3[s2] ? (Math.sqrt(i2[s2]) - 0.5) * r2 : -(Math.sqrt(Math.min(a2[s2], 1e12)) - 0.5) * r2;
  return o2;
}
var f = class {
  nodes;
  keys;
  size = 0;
  constructor(e3 = 1024) {
    this.nodes = new Int32Array(e3), this.keys = new Float64Array(e3);
  }
  clear() {
    this.size = 0;
  }
  push(e3, t2) {
    if (this.size >= this.nodes.length) {
      let e4 = new Int32Array(this.nodes.length * 2);
      e4.set(this.nodes);
      let t3 = new Float64Array(this.keys.length * 2);
      t3.set(this.keys), this.nodes = e4, this.keys = t3;
    }
    let n2 = this.size++, r2 = this.nodes, i2 = this.keys;
    for (; n2 > 0; ) {
      let e4 = n2 - 1 >> 1;
      if (i2[e4] <= t2) break;
      r2[n2] = r2[e4], i2[n2] = i2[e4], n2 = e4;
    }
    r2[n2] = e3, i2[n2] = t2;
  }
  peekKey() {
    return this.keys[0];
  }
  pop() {
    let e3 = this.nodes, t2 = this.keys, n2 = e3[0], r2 = --this.size;
    if (r2 > 0) {
      let n3 = e3[r2], i2 = t2[r2], a2 = 0;
      for (; ; ) {
        let n4 = 2 * a2 + 1;
        if (n4 >= r2 || (n4 + 1 < r2 && t2[n4 + 1] < t2[n4] && n4++, t2[n4] >= i2)) break;
        e3[a2] = e3[n4], t2[a2] = t2[n4], a2 = n4;
      }
      e3[a2] = n3, t2[a2] = i2;
    }
    return n2;
  }
}, p = [1, 1, 0, -1, -1, -1, 0, 1], m = [0, 1, 1, 1, 0, -1, -1, -1], h = class {
  f;
  B = 4;
  bw;
  bh;
  nx;
  ny;
  valid;
  adj;
  cost;
  opts;
  heuristicWeight = 1.08;
  lastCorridor = null;
  g;
  parent;
  stamp;
  closed;
  goalCost;
  goalStamp;
  gen = 1;
  heap = new f(4096);
  fg;
  fparent;
  fstamp;
  fclosed;
  fgen = 1;
  stats = { queries: 0, totalMs: 0, maxMs: 0, lastMs: 0, lastMode: `none`, fineFallbacks: 0 };
  constructor(e3, t2) {
    this.f = e3, this.opts = t2;
    let n2 = this.B;
    this.bw = Math.ceil(e3.w / n2), this.bh = Math.ceil(e3.h / n2);
    let r2 = this.bw * this.bh;
    this.nx = new Float32Array(r2), this.ny = new Float32Array(r2), this.valid = new Uint8Array(r2), this.adj = new Uint8Array(r2), this.cost = new Float32Array(r2 * 8), this.g = new Float64Array(r2), this.parent = new Int32Array(r2), this.stamp = new Uint32Array(r2), this.closed = new Uint32Array(r2), this.goalCost = new Float64Array(r2), this.goalStamp = new Uint32Array(r2), this.build();
  }
  build() {
    let e3 = this.f, t2 = this.B, n2 = e3.cell;
    for (let r2 = 0; r2 < this.bh; r2++) for (let i2 = 0; i2 < this.bw; i2++) {
      let a2 = -1, o2 = e3.R;
      for (let n3 = r2 * t2; n3 < Math.min(e3.h, r2 * t2 + t2); n3++) for (let s3 = i2 * t2; s3 < Math.min(e3.w, i2 * t2 + t2); s3++) {
        let c2 = n3 * e3.w + s3, l2 = e3.sd[c2] - 0.01 * (Math.abs(s3 - i2 * t2 - 1.5) + Math.abs(n3 - r2 * t2 - 1.5));
        e3.comp[c2] >= 0 && l2 > o2 && (o2 = l2, a2 = c2);
      }
      let s2 = r2 * this.bw + i2;
      a2 >= 0 && (this.valid[s2] = 1, this.nx[s2] = (a2 % e3.w + 0.5) * n2, this.ny[s2] = (Math.floor(a2 / e3.w) + 0.5) * n2);
    }
    for (let t3 = 0; t3 < this.bh; t3++) for (let n3 = 0; n3 < this.bw; n3++) {
      let r2 = t3 * this.bw + n3;
      if (this.valid[r2]) for (let i2 = 0; i2 < 4; i2++) {
        let a2 = n3 + p[i2], o2 = t3 + m[i2];
        if (a2 < 0 || o2 < 0 || a2 >= this.bw || o2 >= this.bh) continue;
        let s2 = o2 * this.bw + a2;
        if (this.valid[s2] && e3.los(this.nx[r2], this.ny[r2], this.nx[s2], this.ny[s2])) {
          this.adj[r2] |= 1 << i2, this.adj[s2] |= 1 << i2 + 4;
          let e4 = Math.hypot(this.nx[s2] - this.nx[r2], this.ny[s2] - this.ny[r2]);
          this.cost[r2 * 8 + i2] = e4, this.cost[s2 * 8 + i2 + 4] = e4;
        }
      }
    }
  }
  nodeCount() {
    let e3 = 0;
    for (let t2 = 0; t2 < this.valid.length; t2++) e3 += this.valid[t2];
    return e3;
  }
  snapGoal(e3, t2, n2) {
    return this.f.nearestFree(e3, t2, n2, this.opts.nearestSearchWu, 0.5);
  }
  findPath(e3, t2, n2, r2) {
    let i2 = performance.now(), a2 = this.f, o2 = { x: e3, y: t2 };
    a2.isFree(o2.x, o2.y) || (o2 = a2.pushOut(o2.x, o2.y, a2.R + 0.05));
    let s2 = a2.compAt(o2.x, o2.y), c2 = { x: n2, y: r2 };
    if (s2 < 0 || (a2.isFree(n2, r2, a2.R + 0.5) && a2.compAt(n2, r2) === s2 || (c2 = this.snapGoal(n2, r2, s2)), !c2)) return this.finish(i2, { path: [o2], goal: o2, ms: 0, mode: `none`, expanded: 0 });
    if (Math.hypot(c2.x - o2.x, c2.y - o2.y) < 0.01) return this.finish(i2, { path: [o2, c2], goal: c2, ms: 0, mode: `direct`, expanded: 0 });
    if (a2.los(o2.x, o2.y, c2.x, c2.y)) return this.lastCorridor = null, this.finish(i2, { path: [o2, c2], goal: c2, ms: 0, mode: `direct`, expanded: 0 });
    let l2 = this.reuseCorridor(o2, c2);
    if (l2) {
      let e4 = this.stringPull(l2);
      return e4 = this.tighten(e4), e4 = this.roundCorners(e4), this.finish(i2, { path: e4, goal: c2, ms: 0, mode: `coarse`, expanded: 0 });
    }
    let u2 = this.coarse(o2, c2), d2 = `coarse`;
    if (u2 || (u2 = this.fine(o2, c2), d2 = `fine`, this.stats.fineFallbacks++), !u2) return this.finish(i2, { path: [o2], goal: o2, ms: 0, mode: `none`, expanded: 0 });
    this.lastCorridor = { goal: c2, pts: u2.pts.slice(1, -1) };
    let f2 = this.stringPull(u2.pts);
    return f2 = this.tighten(f2), f2 = this.roundCorners(f2), this.finish(i2, { path: f2, goal: c2, ms: 0, mode: d2, expanded: u2.expanded });
  }
  finish(e3, t2) {
    t2.ms = performance.now() - e3;
    let n2 = this.stats;
    return n2.queries++, n2.totalMs += t2.ms, n2.lastMs = t2.ms, n2.lastMode = t2.mode, t2.ms > n2.maxMs && (n2.maxMs = t2.ms), t2;
  }
  reuseCorridor(e3, t2) {
    let n2 = this.lastCorridor;
    if (!n2 || !n2.pts.length || Math.hypot(t2.x - n2.goal.x, t2.y - n2.goal.y) > 48) return null;
    let r2 = this.f, i2 = n2.pts[n2.pts.length - 1];
    if (!r2.los(i2.x, i2.y, t2.x, t2.y)) return null;
    let a2 = -1, o2 = 1 / 0;
    for (let t3 = 0; t3 < n2.pts.length; t3++) {
      let r3 = Math.hypot(n2.pts[t3].x - e3.x, n2.pts[t3].y - e3.y);
      r3 < o2 && (o2 = r3, a2 = t3);
    }
    if (o2 > 64) return null;
    let s2 = -1;
    for (let t3 = Math.min(n2.pts.length - 1, a2 + 3); t3 >= Math.max(0, a2 - 1); t3--) if (r2.los(e3.x, e3.y, n2.pts[t3].x, n2.pts[t3].y)) {
      s2 = t3;
      break;
    }
    return s2 < 0 ? null : (n2.pts = n2.pts.slice(s2), n2.goal = t2, [e3, ...n2.pts, t2]);
  }
  visibleNodes(e3, t2) {
    let n2 = this.B, r2 = this.f.cell, i2 = Math.floor(e3.x / r2 / n2), a2 = Math.floor(e3.y / r2 / n2), o2 = [];
    for (let n3 = a2 - t2; n3 <= a2 + t2; n3++) for (let r3 = i2 - t2; r3 <= i2 + t2; r3++) {
      if (r3 < 0 || n3 < 0 || r3 >= this.bw || n3 >= this.bh) continue;
      let t3 = n3 * this.bw + r3;
      this.valid[t3] && this.f.los(e3.x, e3.y, this.nx[t3], this.ny[t3]) && o2.push({ n: t3, d: Math.hypot(this.nx[t3] - e3.x, this.ny[t3] - e3.y) });
    }
    return o2;
  }
  coarse(e3, t2) {
    let n2 = this.visibleNodes(e3, 1);
    n2.length || (n2 = this.visibleNodes(e3, 3));
    let r2 = this.visibleNodes(t2, 1);
    if (r2.length || (r2 = this.visibleNodes(t2, 3)), !n2.length || !r2.length) return null;
    let i2 = ++this.gen, { g: a2, parent: o2, stamp: s2, closed: c2, goalCost: l2, goalStamp: u2, nx: d2, ny: f2, adj: h2, bw: g2, cost: _2 } = this, v2 = this.heuristicWeight, y2 = this.heap;
    y2.clear();
    for (let e4 of r2) u2[e4.n] = i2, l2[e4.n] = e4.d;
    let b = t2.x, x = t2.y;
    for (let e4 of n2) s2[e4.n] === i2 && a2[e4.n] <= e4.d || (s2[e4.n] = i2, a2[e4.n] = e4.d, o2[e4.n] = -1, y2.push(e4.n, e4.d + v2 * Math.hypot(d2[e4.n] - b, f2[e4.n] - x)));
    let S = 1 / 0, C = -1, w = 0;
    for (; y2.size && !(y2.peekKey() >= S); ) {
      let e4 = y2.pop();
      if (c2[e4] === i2) continue;
      c2[e4] = i2, w++;
      let t3 = a2[e4];
      if (u2[e4] === i2) {
        let n4 = t3 + l2[e4];
        n4 < S && (S = n4, C = e4);
      }
      let n3 = h2[e4];
      if (!n3) continue;
      let r3 = e4 * 8;
      for (let l3 = 0; l3 < 8; l3++) {
        if (!(n3 & 1 << l3)) continue;
        let u3 = e4 + p[l3] + m[l3] * g2;
        if (c2[u3] === i2) continue;
        let h3 = t3 + _2[r3 + l3];
        if (s2[u3] === i2 && a2[u3] <= h3) continue;
        s2[u3] = i2, a2[u3] = h3, o2[u3] = e4;
        let S2 = d2[u3] - b, C2 = f2[u3] - x;
        y2.push(u3, h3 + v2 * Math.sqrt(S2 * S2 + C2 * C2));
      }
    }
    if (C < 0) return null;
    let T = [];
    for (let e4 = C; e4 >= 0; e4 = o2[e4]) T.push({ x: d2[e4], y: f2[e4] });
    return T.reverse(), { pts: [e3, ...T, t2], expanded: w };
  }
  fine(e3, t2) {
    let n2 = this.f, r2 = n2.w, i2 = n2.cell, a2 = r2 * n2.h;
    this.fg || (this.fg = new Float64Array(a2), this.fparent = new Int32Array(a2), this.fstamp = new Uint32Array(a2), this.fclosed = new Uint32Array(a2));
    let o2 = this.fg, s2 = this.fparent, c2 = this.fstamp, l2 = this.fclosed, u2 = ++this.fgen, d2 = n2.comp, f2 = (e4) => {
      let t3 = n2.cellIndex(e4.x, e4.y);
      if (d2[t3] >= 0) return t3;
      let a3 = t3 % r2, o3 = Math.floor(t3 / r2), s3 = -1, c3 = 1 / 0;
      for (let t4 = o3 - 3; t4 <= o3 + 3; t4++) for (let o4 = a3 - 3; o4 <= a3 + 3; o4++) {
        if (o4 < 0 || t4 < 0 || o4 >= r2 || t4 >= n2.h) continue;
        let a4 = t4 * r2 + o4;
        if (d2[a4] < 0) continue;
        let l3 = Math.hypot((o4 + 0.5) * i2 - e4.x, (t4 + 0.5) * i2 - e4.y);
        l3 < c3 && (c3 = l3, s3 = a4);
      }
      return s3;
    }, h2 = f2(e3), g2 = f2(t2);
    if (h2 < 0 || g2 < 0 || d2[h2] !== d2[g2]) return null;
    let _2 = g2 % r2, v2 = Math.floor(g2 / r2), y2 = this.heap;
    y2.clear(), c2[h2] = u2, o2[h2] = 0, s2[h2] = -1;
    let b = Math.SQRT2, x = (e4) => {
      let t3 = Math.abs(e4 % r2 - _2), n3 = Math.abs(Math.floor(e4 / r2) - v2);
      return t3 > n3 ? t3 - n3 + b * n3 : n3 - t3 + b * t3;
    };
    y2.push(h2, x(h2));
    let S = 0, C = false;
    for (; y2.size; ) {
      let e4 = y2.pop();
      if (l2[e4] === u2) continue;
      if (l2[e4] = u2, S++, e4 === g2) {
        C = true;
        break;
      }
      let t3 = e4 % r2, i3 = e4 / r2 | 0;
      for (let a3 = 0; a3 < 8; a3++) {
        let f3 = t3 + p[a3], h3 = i3 + m[a3];
        if (f3 < 0 || h3 < 0 || f3 >= r2 || h3 >= n2.h) continue;
        let g3 = h3 * r2 + f3;
        if (d2[g3] < 0 || l2[g3] === u2 || p[a3] && m[a3] && (d2[i3 * r2 + f3] < 0 || d2[h3 * r2 + t3] < 0)) continue;
        let _3 = o2[e4] + (p[a3] && m[a3] ? b : 1);
        c2[g3] === u2 && o2[g3] <= _3 || (c2[g3] = u2, o2[g3] = _3, s2[g3] = e4, y2.push(g3, _3 + x(g3)));
      }
    }
    if (!C) return null;
    let w = [];
    for (let e4 = g2; e4 >= 0; e4 = s2[e4]) w.push({ x: (e4 % r2 + 0.5) * i2, y: (Math.floor(e4 / r2) + 0.5) * i2 });
    return w.reverse(), { pts: [e3, ...w, t2], expanded: S };
  }
  stringPull(e3) {
    if (e3.length <= 2) return e3.slice();
    let t2 = this.f, n2 = [e3[0]], r2 = 0;
    for (; r2 < e3.length - 1; ) {
      let i2 = r2 + 1;
      for (; i2 + 1 < e3.length && t2.los(e3[r2].x, e3[r2].y, e3[i2 + 1].x, e3[i2 + 1].y); ) i2++;
      n2.push(e3[i2]), r2 = i2;
    }
    return n2;
  }
  tighten(e3) {
    if (e3.length <= 2) return e3;
    let t2 = this.f, n2 = t2.R + this.opts.clearanceMargin, r2 = e3.map((e4) => ({ x: e4.x, y: e4.y }));
    for (let e4 = 0; e4 < 3; e4++) {
      for (let e5 = 1; e5 < r2.length - 1; e5++) {
        let i2 = r2[e5 - 1], a2 = r2[e5], o2 = r2[e5 + 1], s2 = o2.x - i2.x, c2 = o2.y - i2.y, l2 = s2 * s2 + c2 * c2;
        if (l2 < 1e-9) continue;
        let u2 = ((a2.x - i2.x) * s2 + (a2.y - i2.y) * c2) / l2;
        u2 = Math.max(0, Math.min(1, u2));
        let d2 = i2.x + s2 * u2, f2 = i2.y + c2 * u2, p2 = 0, m2 = 1, h2 = (e6) => {
          let r3 = a2.x + (d2 - a2.x) * e6, s3 = a2.y + (f2 - a2.y) * e6;
          return t2.los(i2.x, i2.y, r3, s3, n2) && t2.los(r3, s3, o2.x, o2.y, n2);
        };
        if (h2(0)) {
          for (let e6 = 0; e6 < 7; e6++) {
            let e7 = (p2 + m2) / 2;
            h2(e7) ? p2 = e7 : m2 = e7;
          }
          a2.x += (d2 - a2.x) * p2, a2.y += (f2 - a2.y) * p2;
        }
      }
      for (let e5 = 1; e5 < r2.length - 1; e5++) {
        let i2 = r2[e5 - 1], a2 = r2[e5 + 1];
        t2.los(i2.x, i2.y, a2.x, a2.y, n2) && (r2.splice(e5, 1), e5--);
      }
    }
    return r2;
  }
  roundCorners(e3) {
    if (e3.length <= 2 || this.opts.cornerRadius <= 0) return e3;
    let t2 = this.f, n2 = [e3[0]];
    for (let r2 = 1; r2 < e3.length - 1; r2++) {
      let i2 = n2[n2.length - 1], a2 = e3[r2], o2 = e3[r2 + 1], s2 = a2.x - i2.x, c2 = a2.y - i2.y, l2 = o2.x - a2.x, u2 = o2.y - a2.y, d2 = Math.hypot(s2, c2), f2 = Math.hypot(l2, u2);
      if (d2 < 1e-6 || f2 < 1e-6) continue;
      let p2 = s2 / d2, m2 = c2 / d2, h2 = l2 / f2, g2 = u2 / f2, _2 = Math.max(-1, Math.min(1, p2 * h2 + m2 * g2)), v2 = Math.acos(_2), y2 = Math.min(this.opts.cornerRadius, d2 * 0.45, f2 * 0.45), b = false;
      if (v2 > 0.05 && y2 > 1.5) {
        let e4 = p2 - h2, r3 = m2 - g2, s3 = Math.hypot(e4, r3) || 1;
        e4 /= s3, r3 /= s3;
        for (let s4 = 0; s4 < 4 && !b; s4++, y2 *= 0.5) {
          let s5 = 0.5 * y2 * Math.sin(v2 / 2), c3 = a2.x + e4 * s5, l3 = a2.y + r3 * s5, u3 = { x: c3 - p2 * y2, y: l3 - m2 * y2 }, d3 = { x: c3 + h2 * y2, y: l3 + g2 * y2 }, f3 = Math.max(3, Math.ceil(y2 * v2 / 5)), _3 = [u3];
          for (let e5 = 1; e5 < f3; e5++) {
            let t3 = e5 / f3, n3 = (1 - t3) * (1 - t3), r4 = 2 * t3 * (1 - t3), i3 = t3 * t3;
            _3.push({ x: n3 * u3.x + r4 * c3 + i3 * d3.x, y: n3 * u3.y + r4 * l3 + i3 * d3.y });
          }
          _3.push(d3);
          let x = t2.los(i2.x, i2.y, u3.x, u3.y);
          for (let e5 = 1; x && e5 < _3.length; e5++) x = t2.los(_3[e5 - 1].x, _3[e5 - 1].y, _3[e5].x, _3[e5].y);
          x &&= t2.los(d3.x, d3.y, o2.x, o2.y), x && (n2.push(..._3), b = true);
        }
      }
      b || n2.push(a2);
    }
    return n2.push(e3[e3.length - 1]), n2;
  }
}, g = e({ loadWorld: () => y, root: () => `./` }), _ = `./`;
async function v(e3) {
  let t2 = new Image();
  t2.src = `./assets/map/` + e3, await t2.decode();
  let n2 = document.createElement(`canvas`), r2 = n2.width = t2.naturalWidth, i2 = n2.height = t2.naturalHeight, a2 = n2.getContext(`2d`, { willReadFrequently: true });
  return a2.drawImage(t2, 0, 0), { data: a2.getImageData(0, 0, r2, i2).data, w: r2, h: i2 };
}
async function y() {
  let [e3, t2, r2] = await Promise.all([Promise.resolve(JSON.parse(window.__sgText(`surface/arena.json`))).then(s), v(`walk.png`), v(`water.png`)]);
  return makeField(e3, t2, r2);
}
export function loadField(map, walk, water) {
  return makeField(s(map), walk, water);
}
function makeField(e3, t2, r2) {
  let { w: i2, h: a2 } = e3.world, o2 = c.fromRGBA(t2.data, t2.w, t2.h, i2, a2, n.champion.radius), { cornerRadius: l2, clearanceMargin: u2, nearestSearchWu: d2 } = n.move;
  return { map: e3, field: o2, nav: new h(o2, { cornerRadius: l2, clearanceMargin: u2, nearestSearchWu: d2 }), wet: (e4, t3) => {
    let n2 = (Math.floor(t3 / a2 * r2.h) * r2.w + Math.floor(e4 / i2 * r2.w)) * 4;
    return r2.data[n2 + 3] > 80 && r2.data[n2] > 80;
  } };
}
export { g as n, n as r, _ as t };
