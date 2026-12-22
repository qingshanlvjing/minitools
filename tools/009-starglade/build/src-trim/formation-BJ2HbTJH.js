import { a as e } from "./math-BeznQeaw.js";
var t = [`tide`, `ember`], n = (e2) => e2 === `tide` ? `ember` : `tide`, r = [`top`, `mid`, `bot`], i = [`Q`, `W`, `E`, `R`], a = [`Q`, `W`, `E`, `R`, `D`, `F`, `B`], o = { id: `sola`, name: `Sola`, title: `the Dawn Lancer`, desc: `A Tide lancer who crosses walls on a ray of daylight. Her first strike after gliding burns with stored light.`, short: `Reach and poke with a lance of light`, radius: 10, base: { hp: 560, mana: 400, attack: 64, armour: 26, resist: 30, attackSpeed: 0.68, range: 125, speed: 155, hpRegen: 1.4, manaRegen: 1.6 }, growth: { hp: 88, mana: 35, attack: 3.6, armour: 3.6, resist: 1.3, hpRegen: 0.12, manaRegen: 0.1 }, attack: { windup: 0.26, recovery: 0.29 }, skills: { Q: { key: `Q`, name: `Lumen Bolt`, short: `Pierce lane minions with a bolt of light`, desc: `Deal magic damage through minions, stopping at the first enemy Pilot or garden creature.`, maxRank: 5, cost: 45, cooldown: [6, 5.5, 5, 4.5, 4], windup: 0.2, recovery: 0.14, effect: { kind: `bolt`, speed: 1900, range: 900, width: 60, pierce: false, squadPierce: `lane`, damage: { base: [84, 132, 180, 228, 276], power: 0.6, type: `magic` } } }, W: { key: `W`, name: `Noon dial`, short: `A ring of light that erupts and slows`, desc: `Trace a dial of sunlight. After a short delay it erupts, dealing magic damage and slowing enemies by 30% for 1.5 seconds.`, maxRank: 5, cost: 70, cooldown: [11, 11, 11, 11, 11], windup: 0.24, recovery: 0.16, effect: { kind: `zone`, range: 700, radius: 170, delay: 0.6, linger: 0.35, damage: { base: [65, 100, 135, 170, 210], power: 0.7, type: `magic` }, slow: { pct: 0.3, sec: 1.5 } } }, E: { key: `E`, name: `Glide`, short: `Cross a low wall and charge your next strike`, desc: `Sola glides along the ground over low walls. Her next attack within 4 s deals bonus magic damage.`, maxRank: 5, cost: 50, cooldown: [14, 13, 12, 11, 10], windup: 0, recovery: 0, effect: { kind: `dash`, toPoint: false, distance: 380, speed: 1250, air: 0, arc: 0, maxWallCross: 140, landSec: 0.08, empower: { sec: 4, damage: { base: [25, 40, 55, 70, 85], type: `magic` } } } }, R: { key: `R`, name: `Dawn Lance`, short: `Hold a great beam of light down a long line`, desc: `Sola braces, then holds a great beam of light down a long line, burning everything in it.`, maxRank: 3, cost: 100, cooldown: [90, 75, 60], windup: 1, recovery: 0, locks: true, effect: { kind: `beam`, length: 1800, width: 150, duration: 1.2, end: 0.35, ticks: 6, damage: { base: [300, 480, 660], power: 1, type: `magic` } } } } }, s = { id: `vesk`, name: `Vesk`, title: `the Emberwright`, desc: `An Ember smith who guards the furnaces of Aster Reach. The heat stored in his armor bursts out when his shield breaks.`, short: `Dive in and hold the line`, radius: 12, base: { hp: 640, mana: 320, attack: 64, armour: 34, resist: 32, attackSpeed: 0.62, range: 90, speed: 150, hpRegen: 1.7, manaRegen: 1.4 }, growth: { hp: 102, mana: 30, attack: 3.6, armour: 4.2, resist: 1.6, hpRegen: 0.15, manaRegen: 0.09 }, attack: { windup: 0.3, recovery: 0.3 }, skills: { Q: { key: `Q`, name: `Kiln seam`, short: `Split the ground to slow a line of enemies`, desc: `Open a seam of molten stone. It deals physical damage and slows enemies along its path by 35% for 1.5 seconds.`, maxRank: 5, cost: 50, cooldown: [8, 7.5, 7, 6.5, 6], windup: 0.3, recovery: 0.2, effect: { kind: `bolt`, speed: 2600, range: 520, width: 70, pierce: true, damage: { base: [65, 105, 145, 185, 225], bonusAttack: 0.9, type: `physical` }, slow: { pct: 0.35, sec: 1.5 } } }, W: { key: `W`, name: `Cinder Guard`, short: `A burning shield that bursts when it ends`, desc: `A shell of ember light shields Vesk for 3 s. When it ends or breaks it bursts, burning enemies around him.`, maxRank: 5, cost: 60, cooldown: [14, 14, 14, 14, 14], windup: 0, recovery: 0, instant: true, effect: { kind: `shield`, amount: [80, 120, 160, 200, 240], maxHp: 0.08, sec: 3, burst: { radius: 150, damage: { base: [60, 90, 120, 150, 180], type: `magic` } } } }, E: { key: `E`, name: `Forge Leap`, short: `Leap a low wall and stun on landing`, desc: `Vesk leaps to a point, over low walls. The landing deals physical damage around him and stuns for 0.5 s.`, maxRank: 5, cost: 60, cooldown: [13, 12, 11, 10, 9], windup: 0, recovery: 0, effect: { kind: `dash`, toPoint: true, distance: 420, speed: 0, air: 0.45, arc: 26, maxWallCross: 160, landSec: 0.18, land: { radius: 130, damage: { base: [70, 110, 150, 190, 230], bonusAttack: 0.6, type: `physical` }, stun: 0.5 } } }, R: { key: `R`, name: `Molten Verdict`, short: `Bring the hammer down: a great circle stuns`, desc: `Vesk raises his hammer, then brings it down: a great circle ahead of him erupts for physical damage and a 1 s stun. Nothing slows or stops the wind-up.`, maxRank: 3, cost: 100, cooldown: [100, 85, 70], windup: 0.8, recovery: 0.35, ccImmune: true, locks: true, effect: { kind: `circle`, ahead: 180, radius: 230, damage: { base: [300, 450, 600], bonusAttack: 1, type: `physical` }, stun: 1 } } } };
function c(e2, t2, n2, r2, i2, a2, o2, s2, c2 = {}) {
  let l2 = e2 === `R` ? 3 : 5;
  return { key: e2, name: t2, desc: o2, short: o2, maxRank: l2, cost: n2, cooldown: Array.from({ length: l2 }, (t3, n3) => Math.round(r2 * (1 - n3 * (e2 === `R` ? 0.155 : 0.075)) * 10) / 10), windup: i2, recovery: a2, effect: s2, ...c2 };
}
var l = (e2, t2) => [e2, e2 + t2, e2 + t2 * 2, e2 + t2 * 3, e2 + t2 * 4], u = (e2, t2, n2) => ({ type: `magic`, base: l(e2, t2), power: n2 }), d = (e2, t2, n2) => ({ type: `physical`, base: l(e2, t2), bonusAttack: n2 }), f = u(0, 0, 0);
function p(e2, t2, n2, r2, i2, a2, o2 = [0.21, 0.25]) {
  let [s2, c2, l2, u2, d2, f2, p2, m2, h2] = i2, g2 = c2 >= 620;
  return { id: e2, name: t2, title: n2, desc: r2, short: r2, radius: s2, base: { hp: c2, mana: l2, speed: h2, attack: u2, armour: d2, resist: f2, range: m2, attackSpeed: p2, hpRegen: g2 ? 2.1 : 1.6, manaRegen: l2 >= 415 ? 2.75 : 2.1 }, growth: { hp: g2 ? 103 : m2 > 235 ? 78 : 90, mana: 32, attack: m2 > 290 ? 3.3 : 3.8, armour: g2 ? 4.15 : 3.15, resist: g2 ? 1.85 : 1.3, hpRegen: 0.15, manaRegen: 0.13 }, attack: { windup: o2[0], recovery: o2[1] }, skills: a2 };
}
var m = { sola: o, vesk: s, kiri: p(`kiri`, `Kiri`, `Storm scout`, `Kiri patrols the high passes above the city. Bend the wind around walls and strike from above.`, [12, 588, 360, 66, 30, 29, 0.76, 123, 177], { Q: c(`Q`, `Wind shear`, 34, 4.6, 0.11, 0.17, `Cast a crescent of wind. It can bounce off two walls before striking the first enemy in its path.`, { kind: `bolt`, speed: 1320, range: 1380, width: 69, pierce: false, damage: d(104, 47, 0.95) }), W: c(`W`, `Crosswind`, 40, 11, 0, 0, `Raise a wind shield for 2.1 seconds. Move 37% faster while it holds.`, { kind: `shield`, amount: l(75, 29), maxHp: 0.05, sec: 2.1, burst: { radius: 0, damage: f } }, { instant: true }), E: c(`E`, `Ridge vault`, 42, 9, 0, 0, `Vault over low walls. Your next attack within 4 seconds deals extra damage.`, { kind: `dash`, toPoint: true, distance: 320, speed: 1450, air: 0, arc: 5, maxWallCross: 115, landSec: 0.048, empower: { sec: 4, damage: d(55, 29, 0.54) } }), R: c(`R`, `Stormbreak`, 75, 59, 0, 0, `Ride a storm to the target. A shock wave on landing stuns nearby enemies for 1 second.`, { kind: `dash`, toPoint: true, distance: 560, speed: 0, air: 0.48, arc: 55, maxWallCross: 225, landSec: 0.13, land: { radius: 182, damage: d(215, 130, 1.1), stun: 1 } }) }), orro: p(`orro`, `Orro`, `Bell keeper`, `A clockwork conductor who locks down a lane with gilded feathers and peals of thunder.`, [14, 634, 385, 60, 32, 34, 0.635, 149, 150], { Q: c(`Q`, `Flight of three`, 47, 6.4, 0.204, 0.18, `Loose a fan of three feathers. Overlapping paths count as one hit per enemy.`, { kind: `bolt`, speed: 1320, range: 635, width: 53, pierce: false, damage: u(93, 46, 0.58) }), W: c(`W`, `Sky bell`, 55, 12, 0.22, 0.16, `Mark a patch of air. A bell falls after a short delay, stunning enemies for 0.85 seconds.`, { kind: `zone`, range: 620, radius: 139, delay: 0.48, linger: 0.33, damage: u(75, 39, 0.49) }), E: c(`E`, `Bellwing`, 48, 13, 0, 0, `Spread both wings and swoop over low walls. Your next strike hits harder.`, { kind: `dash`, toPoint: true, distance: 350, speed: 0, air: 0.36, arc: 44, maxWallCross: 161, landSec: 0.035, empower: { sec: 4, damage: u(43, 24, 0.35) } }), R: c(`R`, `Grand chime`, 85, 77, 0.64, 0.245, `Sound a chime around you. Its shock wave knocks Pilots away and stuns for 1.2 seconds.`, { kind: `circle`, ahead: 0, radius: 289, damage: u(202, 117, 0.77), stun: 1.2 }, { locks: true, ccImmune: true }) }), vela: p(`vela`, `Vela`, `Eclipse weaver`, `Vela bends gravity between two moons. Draw enemies into the path of a returning ring.`, [11, 537, 455, 55, 24, 30, 0.672, 232, 157], { Q: c(`Q`, `Return arc`, 50, 6.6, 0.148, 0.165, `Send a ring out and back. Each pass can hit every enemy once.`, { kind: `bolt`, speed: 1340, range: 677, width: 68, pierce: true, damage: u(54, 23, 0.37) }), W: c(`W`, `Orbit knot`, 67, 11.8, 0.21, 0.125, `Knot two ribbons around a point. Enemies slide to the crossing and slow by 26%.`, { kind: `zone`, range: 645, radius: 163, delay: 0.417, linger: 0.41, damage: u(64, 38, 0.48), slow: { pct: 0.26, sec: 1.18 } }), E: c(`E`, `Ribbon step`, 54, 13, 0, 0, `Flip over low walls and scatter sparks on landing.`, { kind: `dash`, toPoint: true, distance: 295, speed: 0, air: 0.322, arc: 36, maxWallCross: 145, landSec: 0.022, land: { radius: 119, damage: u(51, 25, 0.36), stun: 0 } }), R: c(`R`, `Double helix`, 90, 82, 0.56, 0, `Unwind both ribbons into a wide spiral of gravity that deals repeated damage for 0.77 seconds.`, { kind: `beam`, length: 942, width: 192, duration: 0.77, end: 0.196, ticks: 5, damage: u(254, 153, 1.08) }, { locks: true }) }), pip: p(`pip`, `Tavi`, `Siege engineer`, `Tavi kept the gates standing during the siege. Lay traps across escape routes and cut off a retreat with flares.`, [12, 544, 390, 62, 25, 27, 0.762, 310, 149], { Q: c(`Q`, `Signal flare`, 41, 5.7, 0.19, 0.16, `Launch a bright flare. It bursts on the first enemy or at maximum range.`, { kind: `bolt`, speed: 1350, range: 730, width: 59, pierce: false, damage: d(86, 40, 0.83) }), W: c(`W`, `Spring snare`, 47, 10.5, 0.2, 0.17, `Wind a coil under the road. It arms after 0.45 seconds and lasts 12 seconds. The first enemy Pilot to cross it is stunned for one second.`, { kind: `zone`, range: 580, radius: 100, delay: 0.45, linger: 0.34, damage: u(67, 36, 0.62) }), E: c(`E`, `Pressure roll`, 48, 12, 0, 0, `Roll forward and release a burst of pressure that briefly stuns nearby enemies.`, { kind: `dash`, toPoint: true, distance: 262, speed: 0, air: 0.34, arc: 22, maxWallCross: 65, landSec: 0.092, land: { radius: 117, damage: d(56, 22, 0.5), stun: 0.3 } }), R: c(`R`, `Flare barrage`, 98, 68, 0.47, 0.21, `Fire three flares in a line across the target. Each blast slows enemies by 30%.`, { kind: `zone`, range: 920, radius: 150, delay: 0.36, linger: 0.47, damage: u(153, 92, 0.52), slow: { pct: 0.3, sec: 1.45 } }, { locks: true }) }), rook: p(`rook`, `Rook`, `Star navigator`, `An astronomer who draws sight lines between stars. Use a beacon flare to set up a distant shot.`, [11, 539, 356, 63, 24, 26, 0.74, 341, 150], { Q: c(`Q`, `Parallax`, 42, 6.1, 0.42, 0.21, `Draw back and send a shaft of starlight through every enemy in its path.`, { kind: `bolt`, speed: 1730, range: 963, width: 58, pierce: true, damage: d(74, 38, 0.91) }), W: c(`W`, `Sight flare`, 54, 12, 0.22, 0.18, `Light up an area for 4 seconds. Reveal Pilots in the flash and mark them to take 20% more damage from you.`, { kind: `zone`, range: 845, radius: 183, delay: 0.26, linger: 4, damage: u(42, 24, 0.41), slow: { pct: 0.22, sec: 1.07 } }), E: c(`E`, `Half orbit`, 51, 15, 0, 0, `Spring toward the pointer and draw an empowered shot. Fire it within 4 seconds.`, { kind: `dash`, toPoint: true, distance: 247, speed: 0, air: 0.29, arc: 14, maxWallCross: 95, landSec: 0.07, empower: { sec: 4, damage: d(45, 22, 0.42) } }), R: c(`R`, `Pole star`, 100, 81, 1.08, 0, `Hold your position, then thread a far-reaching ray of light through anything in the way.`, { kind: `beam`, length: 2240, width: 103, duration: 0.21, end: 0.13, ticks: 1, damage: d(286, 149, 1.38) }, { locks: true }) }, [0.2, 0.23]), ossa: p(`ossa`, `Ossa`, `Temple guard`, `A walking sanctuary of jade and brass. Step between your allies and danger.`, [18, 706, 355, 63, 39, 34, 0.598, 112, 145], { Q: c(`Q`, `Drumbeat`, 39, 7.5, 0.39, 0.29, `Strike the road ahead with a rolling pulse that briefly stuns enemies.`, { kind: `circle`, ahead: 134, radius: 142, damage: u(78, 39, 0.43), stun: 0.52 }), W: c(`W`, `Hearth dome`, 60, 14, 0, 0, `Brace both drum shields for 3 seconds. Nearby allies take 35% less damage while the shield holds.`, { kind: `shield`, amount: l(95, 40), maxHp: 0.08, sec: 3, burst: { radius: 0, damage: f } }, { instant: true }), E: c(`E`, `Drum rush`, 52, 12, 0, 0, `Charge shoulder first. The impact stuns enemies caught at the end of the rush.`, { kind: `dash`, toPoint: true, distance: 321, speed: 0, air: 0.36, arc: 4, maxWallCross: 0, landSec: 0.125, land: { radius: 119, damage: d(56, 26, 0.51), stun: 0.64 } }), R: c(`R`, `Quake chorus`, 90, 86, 0.76, 0.34, `Set off a tremor that launches nearby enemies into the air and stuns them for 1.55 seconds.`, { kind: `circle`, ahead: 0, radius: 245, damage: u(169, 109, 0.64), stun: 1.55 }, { locks: true, ccImmune: true }) }, [0.34, 0.35]), luma: p(`luma`, `Luma`, `Shinobi medic`, `Luma knows every rooftop in Aster Reach. When a patrol goes missing, she sends her paper swallows ahead and brings the wounded home.`, [11, 537, 465, 54, 26, 30, 0.66, 263, 154], { Q: c(`Q`, `Folded dart`, 41, 5.8, 0.19, 0.2, `Send a folded dart straight ahead. The first enemy hit takes magic damage and slows by 24%.`, { kind: `bolt`, speed: 1450, range: 786, width: 68, pierce: false, damage: u(79, 42, 0.55), slow: { pct: 0.24, sec: 1.1 } }), W: c(`W`, `Mercy seal`, 69, 11, 0.26, 0.22, `Unfold a paper seal that heals you and your allies inside the circle.`, { kind: `zone`, range: 646, radius: 167, delay: 0.18, linger: 0.73, damage: u(102, 40, 0.53) }), E: c(`E`, `Silk snare`, 56, 13, 0.36, 0.26, `Draw silk threads tight across the ground. Enemies caught inside cannot move or dash for 1.4 seconds.`, { kind: `zone`, range: 636, radius: 124, delay: 0.3, linger: 1.4, damage: u(68, 32, 0.47) }), R: c(`R`, `Homeward flight`, 110, 96, 0.71, 0.34, `Release a flock of paper swallows. Nearby allied Pilots recover health and shed slows and roots.`, { kind: `circle`, ahead: 0, radius: 490, damage: u(212, 122, 0.72), stun: 0 }, { locks: true }) }, [0.23, 0.23]), nix: p(`nix`, `Nix`, `Spire prowler`, `Nix hunts from the rooftops. Use cover to isolate a target and strike from the side.`, [13, 592, 338, 68, 30, 29, 0.765, 103, 173], { Q: c(`Q`, `Crosscut`, 38, 5.1, 0.17, 0.21, `Sweep both claws in crossing arcs directly ahead.`, { kind: `circle`, ahead: 102, radius: 128, damage: d(98, 43, 0.93), stun: 0 }), W: c(`W`, `Night veil`, 50, 13, 0, 0, `Slip out of sight for 2.75 seconds and gain 24% speed. Attacking, losing the veil or getting too close reveals you.`, { kind: `shield`, amount: l(62, 21), maxHp: 0.035, sec: 2.75, burst: { radius: 0, damage: f } }, { instant: true }), E: c(`E`, `Roof leap`, 48, 10, 0, 0, `Pounce over a wall and stun enemies at the landing point for half a second.`, { kind: `dash`, toPoint: true, distance: 397, speed: 0, air: 0.32, arc: 30, maxWallCross: 165, landSec: 0.094, land: { radius: 100, damage: d(67, 31, 0.69), stun: 0.5 } }), R: c(`R`, `Midnight rend`, 82, 68, 0.44, 0, `Rush your claws through a short, wide arc. Targets below 35% health take 40% more damage.`, { kind: `beam`, length: 364, width: 211, duration: 0.31, end: 0.07, ticks: 4, damage: d(235, 125, 1.31) }, { locks: true }) }, [0.156, 0.22]) }, h = [`sola`, `vesk`, `kiri`, `orro`, `vela`, `pip`, `rook`, `ossa`, `luma`, `nix`], g = /* @__PURE__ */ new Map(), _ = `./art/`, v = [`arbor/district.bin.gz`, `arcana/court.arc.gz`, `legion/company.lgr.gz`, `arbor/plots.bin.gz`, `wildlife/spirits.wld.gz`];
async function y(e2, t2 = false) {
  let i2 = window.__sgAsset(e2);
  if (i2.byteLength < 48) throw Error(`Empty pack ` + e2);
  return i2;
}
function b(e2) {
  let t2 = g.get(e2);
  return t2 ? (g.delete(e2), t2.catch(() => y(e2))) : y(e2);
}
async function x(e2) {
  for (let t2 of v) {
    if (!e2()) return;
    if (g.has(t2)) continue;
    let n2 = y(t2, true);
    g.set(t2, n2);
    try {
      await n2;
    } catch {
      g.get(t2) === n2 && g.delete(t2);
      return;
    }
  }
}
var S = [`top`, `mid`, `jungle`, `carry`, `support`], C = (e2) => e2 === `carry` || e2 === `support` ? `bot` : e2 === `jungle` ? `mid` : e2, w = { sola: `mid`, vesk: `top`, kiri: `jungle`, orro: `top`, vela: `mid`, pip: `carry`, rook: `carry`, ossa: `support`, luma: `support`, nix: `jungle` };
{
  let add = function(id, slot, family, light, title, desc, stats, moves) {
    const def = p(
      id,
      id === "quin" ? "Vitra" : id[0].toUpperCase() + id.slice(1),
      title,
      desc,
      stats,
      Object.fromEntries(moves.map((move) => [move.key, move])),
      Object.values(m[family].attack)
    );
    Object.assign(def, { slot, family, light });
    h.push(id);
    m[id] = def;
    w[id] = slot;
  };
  const bolt = (range, width, speed, damage, pierce = false, extra = {}) => ({ kind: "bolt", range, width, speed, damage, pierce, ...extra });
  const circle = (ahead, radius, damage, stun = 0) => ({ kind: "circle", ahead, radius, damage, stun });
  const zone = (range, radius, delay, damage, extra = {}) => ({ kind: "zone", range, radius, delay, linger: 0.43, damage, ...extra });
  const slow = (pct, sec) => ({ slow: { pct, sec } });
  const beam = (length, width, duration, ticks, damage) => ({ kind: "beam", length, width, duration, ticks, damage, end: 0.16 });
  const shield = (hp, inc, maxHp, sec, extra = {}) => ({ kind: "shield", amount: l(hp, inc), maxHp, sec, burst: { radius: 0, damage: f }, ...extra });
  const vault = (distance, air, arc, maxWallCross, damage, radius, stun = 0) => ({
    kind: "dash",
    toPoint: true,
    distance,
    speed: 0,
    air,
    arc,
    maxWallCross,
    landSec: 0.09,
    ...radius ? { land: { radius, damage, stun } } : { empower: { sec: 4, damage } }
  });
  const instant = { instant: true }, lock = { locks: true }, brace = { locks: true, ccImmune: true };
  add(
    "tor",
    "top",
    "vesk",
    "#f7b875",
    "Pass warden",
    "Hold the pass with a wool guard. Strike while the guard holds, or let it break in the middle of a crowd.",
    [15, 647, 338, 64, 34, 31, 0.63, 105, 149],
    [
      c("Q", "Scree split", 44, 7, 0.28, 0.19, "Split a short line of rock. The blow slows enemies by 28% and hits 30% harder while guarded.", bolt(484, 82, 2050, d(72, 35, 0.86), true, { ...slow(0.28, 1.3), guardBonus: 0.3 })),
      c("W", "Felt mantle", 55, 13, 0, 0, "Guard for 2.6 seconds. The mantle scatters hot shards around you when it breaks or expires.", shield(73, 32, 0.074, 2.6, { burst: { radius: 166, damage: u(53, 27, 0.22) } }), instant),
      c("E", "Scramble", 52, 12, 0, 0, "Bound over a low wall and briefly stun the enemies where you land.", vault(360, 0.39, 22, 132, d(64, 31, 0.58), 137, 0.38)),
      c("R", "Avalanche", 92, 89, 0.69, 0.29, "Brace against crowd control, then collapse the slope in front of you. Stuns for 1.15 seconds.", circle(139, 247, d(265, 143, 1.08), 1.15), brace)
    ]
  );
  add(
    "brin",
    "top",
    "orro",
    "#69e0d4",
    "Salvage diver",
    "Drag a group into a whirlpool, then dive through the middle to set up a pressure burst.",
    [16, 639, 385, 59, 34, 36, 0.64, 145, 151],
    [
      c("Q", "Rip current", 41, 6.3, 0.21, 0.18, "A dense current cuts through a line of enemies, slowing them by 26% for 1.3 seconds.", bolt(636, 74, 1400, u(81, 40, 0.58), true, slow(0.26, 1.3))),
      c("W", "Sinkhole", 65, 13, 0.24, 0.16, "Open a whirlpool that draws enemies halfway to its center after a short delay.", zone(559, 167, 0.52, u(72, 39, 0.51), { draw: 0.5 })),
      c("E", "Deep dive", 46, 12, 0, 0, "Dive over low walls. Your next attack within 4 seconds deals bonus magic damage.", vault(327, 0.37, 32, 133, u(52, 29, 0.41))),
      c("R", "Decompression", 90, 79, 0.57, 0.27, "Brace, then release a pressure wave around you. Stuns for a second and hits slowed targets 25% harder.", { ...circle(0, 275, u(220, 130, 0.85), 1), slowBonus: 0.25 }, brace)
    ]
  );
  add(
    "senn",
    "mid",
    "vela",
    "#ffb098",
    "Kite maker",
    "Cut through the lane with folded paper. Hit a Pilot with your kite to bring your next leap closer.",
    [11, 542, 445, 55, 25, 30, 0.665, 224, 158],
    [
      c("Q", "Folded edge", 43, 5.8, 0.16, 0.16, "A paper kite slices through the wave. Hitting a Pilot restores 2 seconds of Slack line.", bolt(753, 61, 1540, u(85, 42, 0.59), true, { refund: "E", seconds: 2 })),
      c("W", "Tangle", 59, 11, 0.22, 0.15, "Stretch kite string across a circle. Foes inside are rooted for one second when it tightens.", zone(658, 141, 0.55, u(69, 35, 0.46), { root: 1 })),
      c("E", "Slack line", 52, 14, 0, 0, "Ride a gust over a low wall, scattering sharp paper folds on landing.", vault(316, 0.34, 36, 141, u(56, 29, 0.42), 124)),
      c("R", "Long ribbon", 98, 83, 0.65, 0, "Draw a long ribbon across the field. It deals magic damage in five pulses over 0.8 seconds.", beam(1170, 164, 0.8, 5, u(281, 159, 1.07)), lock)
    ]
  );
  add(
    "eira",
    "mid",
    "rook",
    "#a6e8ff",
    "Rime watcher",
    "Lay down frost before committing to a long shot. Slowed targets freeze in the path of your quill.",
    [11, 524, 454, 55, 24, 30, 0.665, 242, 154],
    [
      c("Q", "Ice quill", 45, 6.5, 0.28, 0.16, "Pierce a line of enemies. Slowed Pilots are rooted for 0.85 seconds.", bolt(855, 65, 1680, u(85, 40, 0.59), true, { freeze: 0.85 })),
      c("W", "Whiteout", 66, 11, 0.21, 0.17, "Snow hits the ground after a short delay, slowing enemies by 35% for 2 seconds.", zone(710, 168, 0.4, u(72, 33, 0.54), slow(0.35, 2))),
      c("E", "Rime skip", 48, 13, 0, 0, "Hop across a narrow gap. Your next attack within 4 seconds deals bonus magic damage.", vault(279, 0.29, 14, 92, u(48, 24, 0.4))),
      c("R", "Cold front", 100, 86, 0.86, 0, "Send a single broad front of ice down the lane. It deals 20% more damage to slowed targets.", { ...beam(1500, 156, 0.24, 1, u(269, 148, 1)), slowBonus: 0.2 }, lock)
    ]
  );
  add(
    "tarn",
    "jungle",
    "kiri",
    "#f59c61",
    "Cedar runner",
    "Hunt through the gardens. Use the trail left by a clean hit to bring your guard back sooner.",
    [12, 601, 359, 66, 31, 30, 0.75, 121, 174],
    [
      c("Q", "Red trail", 35, 4.9, 0.13, 0.16, "A cedar leaf hits the first enemy, slowing it by 24%. Hitting a Pilot cuts 3 seconds off Barkskin.", bolt(759, 74, 1570, d(99, 44, 0.95), false, { ...slow(0.24, 1), refund: "W", seconds: 3 })),
      c("W", "Barkskin", 43, 12, 0, 0, "Take cover in a light bark shield. Move 27% faster for up to 2.4 seconds while it holds.", shield(72, 27, 0.045, 2.4, { haste: 0.27 }), instant),
      c("E", "Switchback", 42, 9.7, 0, 0, "Skip a small wall. Your next attack within 4 seconds lands a second physical hit.", vault(335, 0.245, 9, 124, d(54, 31, 0.58))),
      c("R", "Canopy drop", 78, 65, 0, 0, "Leap over terrain and pin nearby enemies with the landing. Stuns for 0.8 seconds.", vault(518, 0.46, 49, 209, d(233, 138, 1.14), 175, 0.8))
    ]
  );
  add(
    "ibis",
    "jungle",
    "nix",
    "#efcc81",
    "Reed dancer",
    "Circle the edge of a fight, then cross the gap. A clean landing sets up your sweeping finish.",
    [12, 589, 348, 66, 30, 29, 0.738, 105, 172],
    [
      c("Q", "Reaping arc", 37, 5.3, 0.18, 0.18, "Sweep the ground ahead. Hitting a Pilot restores 2 seconds of Skim.", { ...circle(112, 139, d(96, 43, 0.9)), refund: "E", seconds: 2 }),
      c("W", "Reed cloak", 46, 12, 0, 0, "Gain a 2.3 second shield and 32% movement speed while it holds.", shield(72, 29, 0.045, 2.3, { haste: 0.32 }), instant),
      c("E", "Skim", 49, 11, 0, 0, "Clear a low wall and snare nearby enemies in reeds. Stuns for 0.65 seconds.", vault(374, 0.31, 23, 151, d(70, 32, 0.65), 118, 0.65)),
      c("R", "Flood tide", 82, 72, 0.41, 0, "Sweep four currents through a short, wide path. Each pulse deals up to 33% more damage as the target loses health.", { ...beam(408, 198, 0.36, 4, d(225, 128, 1.2)), missing: 0.33 }, lock)
    ]
  );
  add(
    "fen",
    "carry",
    "pip",
    "#ffd77a",
    "Orchard courier",
    "Steer rivals into a narrow lane with bitter fruit, then drop a heavy harvest crate from above.",
    [12, 557, 398, 64, 25, 27, 0.767, 322, 151],
    [
      c("Q", "Skipping stone", 39, 5.5, 0.19, 0.16, "A polished fruit stone strikes the first enemy. Hitting a Pilot restores 2.5 seconds of Sidestep.", bolt(758, 60, 1540, d(94, 42, 0.87), false, { refund: "E", seconds: 2.5 })),
      c("W", "Bitter peel", 49, 10, 0.22, 0.16, "Scatter slippery peels across a patch of ground. Enemies hit lose 40% movement speed for 1.6 seconds.", zone(654, 158, 0.37, u(78, 38, 0.5), slow(0.4, 1.6))),
      c("E", "Sidestep", 48, 13, 0, 0, "Roll across a short gap. Your next attack within 4 seconds hits harder.", vault(257, 0.3, 16, 63, d(53, 25, 0.57))),
      c("R", "Special delivery", 95, 75, 0.45, 0.18, "Drop a single heavy crate at long range. Enemies under it take physical damage and are stunned for 0.85 seconds.", zone(987, 211, 0.51, d(248, 143, 1.16), { stun: 0.85 }), lock)
    ]
  );
  add(
    "quin",
    "carry",
    "rook",
    "#9becc9",
    "Prism cutter",
    "Keep a stretch of open ground between you and your target. Your glass shards gain force over distance.",
    [10, 527, 371, 62, 23, 27, 0.747, 326, 153],
    [
      c("Q", "Long cut", 43, 6, 0.35, 0.2, "Fire a thin shard through the lane. It gains up to 35% damage over 800 units of travel.", bolt(980, 52, 1810, d(70, 34, 0.82), true, { travel: 0.35 })),
      c("W", "Silica", 53, 12, 0.23, 0.16, "Glass dust lingers in the light. The first burst slows by 27% for 1.4 seconds and reveals Pilots for 3 seconds.", zone(790, 164, 0.31, u(49, 27, 0.35), { ...slow(0.27, 1.4), reveal: 3, linger: 3 })),
      c("E", "Mirror step", 46, 14, 0, 0, "Refract across a ledge. Your next attack within 4 seconds deals bonus physical damage.", vault(266, 0.28, 15, 93, d(43, 23, 0.44))),
      c("R", "Sightline", 100, 82, 0.96, 0, "Line up a single long shot. It gains 25% damage against targets more than 750 units away.", { ...beam(2110, 96, 0.205, 1, d(266, 140, 1.28)), far: 0.25 }, lock)
    ]
  );
  add(
    "muir",
    "support",
    "ossa",
    "#97d1a4",
    "Ferry keeper",
    "Stay beside an ally. Opening your shell gives nearby friends an immediate heal, leaving you free to charge.",
    [17, 685, 383, 61, 37, 35, 0.615, 123, 148],
    [
      c("Q", "Mooring", 41, 7.2, 0.32, 0.22, "Sweep a circle in front of you. Enemies hit are stunned for 0.6 seconds.", circle(141, 143, u(77, 37, 0.49), 0.6)),
      c("W", "Safe harbor", 65, 13, 0, 0, "Raise a shield for 2.8 seconds and heal nearby allies for 75\u2013195 health. You receive 80% of the heal.", shield(61, 26, 0.057, 2.8, { mend: l(75, 30), reach: 246 }), instant),
      c("E", "Bow wave", 51, 12, 0, 0, "Rush ahead along the ground, stunning enemies for half a second on arrival.", vault(322, 0.37, 4, 0, d(61, 28, 0.55), 127, 0.5)),
      c("R", "Breakwater", 90, 86, 0.7, 0.31, "Brace against crowd control and send out a wave. Enemies around you are stunned for 1.4 seconds.", circle(0, 259, u(183, 112, 0.71), 1.4), brace)
    ]
  );
  add(
    "rue",
    "support",
    "luma",
    "#ffac91",
    "Spore tender",
    "Grow a shelter for an injured ally. Land a spore on a rival to bring the next bloom closer.",
    [11, 548, 454, 54, 26, 31, 0.655, 251, 153],
    [
      c("Q", "Puffball", 40, 6, 0.19, 0.18, "A drifting spore strikes the first enemy. Hitting a Pilot restores 2.5 seconds of Nursery.", bolt(768, 73, 1380, u(84, 41, 0.58), false, { refund: "W", seconds: 2.5 })),
      c("W", "Nursery", 68, 11.8, 0.27, 0.2, "Heal allies in a small patch of moss after a short delay. You receive 80% of the heal.", zone(676, 149, 0.23, u(108, 41, 0.52), { heal: true, linger: 0.68 })),
      c("E", "Mycelium", 57, 12, 0.29, 0.19, "Threads erupt below your target, dealing magic damage and slowing enemies by 49% for 1.9 seconds.", zone(655, 154, 0.39, u(77, 34, 0.5), slow(0.49, 1.9))),
      c("R", "After rain", 109, 94, 0.63, 0.3, "Restore health in a wide circle around you. Clears roots and slows from everyone healed.", { ...circle(0, 433, u(225, 114, 0.76)), heal: true }, lock)
    ]
  );
  add(
    "arlo",
    "top",
    "vesk",
    "#ffc354",
    "Clocksmith",
    "Time your blows to the life of your shield. Close the gap just before the casing breaks.",
    [15, 655, 351, 65, 35, 30, 0.65, 120, 152],
    [
      c("Q", "Ratchet", 39, 5.9, 0.2, 0.18, "Swing a brass arc. While shielded, deal 32% more damage.", { ...circle(122, 165, d(83, 38, 0.92)), guardBonus: 0.32 }),
      c("W", "Mainspring", 58, 13, 0, 0, "Wind a shield for 2.4 seconds. Release a burst of cogs when it ends.", shield(71, 32, 0.08, 2.4, { burst: { radius: 185, damage: u(56, 28, 0.26) } }), instant),
      c("E", "Overwind", 49, 11, 0, 0, "Spring over a ledge and stun nearby enemies for 0.44 seconds.", vault(362, 0.33, 24, 126, d(57, 29, 0.54), 129, 0.44)),
      c("R", "Strike twelve", 90, 84, 0.59, 0.3, "Brace, then stun enemies around you for 1.1 seconds. Deals up to 30% more damage against wounded targets.", { ...circle(0, 246, d(237, 135, 1.03), 1.1), missing: 0.3 }, brace)
    ]
  );
  add(
    "nera",
    "top",
    "orro",
    "#a9deec",
    "Glacier ram",
    "Bunch rivals together, charge through the snow and pin stragglers under the ice.",
    [16, 651, 369, 60, 34, 34, 0.632, 137, 150],
    [
      c("Q", "Rime trail", 42, 6.4, 0.23, 0.17, "A ridge of ice cuts through the lane. Hitting a Pilot takes 2 seconds off Ramble.", bolt(585, 79, 1570, u(82, 39, 0.6), true, { refund: "E", seconds: 2 })),
      c("W", "Crevasse", 59, 12, 0.23, 0.19, "Snow collapses inward, pulling enemies a third of the way in and slowing them by 30% for 2 seconds.", zone(526, 153, 0.48, u(66, 34, 0.48), { draw: 0.34, ...slow(0.3, 2) })),
      c("E", "Ramble", 50, 12.8, 0, 0, "Bound up a ridge and stun enemies on landing for 0.45 seconds.", vault(303, 0.39, 24, 112, u(58, 29, 0.43), 127, 0.45)),
      c("R", "Permafrost", 95, 81, 0.52, 0.29, "Brace and shatter the ice ahead. Stuns for 0.8 seconds and deals 28% more damage to slowed targets.", { ...circle(133, 225, u(221, 127, 0.86), 0.8), slowBonus: 0.28 }, brace)
    ]
  );
  add(
    "lyra",
    "mid",
    "vela",
    "#de99ff",
    "Glass musician",
    "Play a low note to slow a group. Catch them with a second note before the echo fades.",
    [11, 535, 450, 54, 24, 30, 0.67, 238, 155],
    [
      c("Q", "Resonance", 42, 5.7, 0.18, 0.16, "A clear note passes through enemies and deals 24% more damage to slowed targets.", bolt(803, 59, 1600, u(77, 36, 0.56), true, { slowBonus: 0.24 })),
      c("W", "Undertone", 56, 10.6, 0.24, 0.15, "A low chord slows enemies by 38% for 2.2 seconds.", zone(688, 161, 0.36, u(71, 35, 0.51), slow(0.38, 2.2))),
      c("E", "Glissando", 53, 14, 0, 0, "Glide over a wall, stunning nearby enemies for 0.4 seconds on landing.", vault(311, 0.35, 22, 125, u(51, 24, 0.39), 114, 0.4)),
      c("R", "Standing wave", 102, 81, 0.57, 0, "Hold a chord for six pulses. Each pulse deals 20% more damage to slowed targets.", { ...beam(1075, 178, 0.9, 6, u(260, 150, 1)), slowBonus: 0.2 }, lock)
    ]
  );
  add(
    "elio",
    "mid",
    "rook",
    "#ffae61",
    "Sun keeper",
    "Light up the brush. Line up a distant shot or bring down a burst of daylight on a trapped foe.",
    [11, 533, 446, 54, 25, 30, 0.66, 235, 155],
    [
      c("Q", "First ray", 45, 6.2, 0.24, 0.17, "Lance through the lane, revealing Pilots for 2.5 seconds. Gains up to 22% damage over 800 units.", bolt(883, 57, 1690, u(75, 36, 0.54), true, { reveal: 2.5, travel: 0.22 })),
      c("W", "Long shadow", 61, 11.8, 0.23, 0.18, "Pin enemy Pilots to their shadows for 1.1 seconds after a delay.", zone(690, 140, 0.55, u(68, 32, 0.5), { root: 1.1 })),
      c("E", "Sunspot", 47, 13, 0, 0, "Skip a gap. Your next attack within 4 seconds deals extra magic damage.", vault(275, 0.26, 14, 92, u(55, 26, 0.43))),
      c("R", "High noon", 102, 85, 0.51, 0.25, "Call down a column of light. It deals 22% more damage beyond 750 units.", zone(1200, 192, 0.55, u(268, 143, 1.02), { far: 0.22 }), lock)
    ]
  );
  add(
    "kest",
    "jungle",
    "kiri",
    "#a9ed75",
    "Hill hare",
    "Stalk the edges of the brush. Tag a rival to keep them in sight as you cross a wall.",
    [12, 601, 364, 66, 31, 30, 0.753, 126, 174],
    [
      c("Q", "Trail marker", 36, 5, 0.16, 0.14, "Mark the first enemy. Reveal Pilots for 3 seconds and slow the target by 33% for 1.6 seconds.", bolt(740, 67, 1550, d(101, 44, 0.96), false, { reveal: 3, ...slow(0.33, 1.6) })),
      c("W", "Tailwind", 46, 12, 0, 0, "Raise a shield for 2.2 seconds and move 31% faster while it lasts.", shield(77, 28, 0.045, 2.2, { haste: 0.31 }), instant),
      c("E", "Switch trail", 43, 10, 0, 0, "Hop a low wall. Your next attack within 4 seconds deals bonus damage.", vault(362, 0.275, 17, 131, d(60, 29, 0.6))),
      c("R", "Jackknife", 82, 68, 0, 0, "Leap into a group and stun for 0.83 seconds. Slowed enemies take 25% more damage.", { ...vault(505, 0.42, 44, 195, d(225, 133, 1.1), 182, 0.83), slowBonus: 0.25 })
    ]
  );
  add(
    "zuri",
    "jungle",
    "nix",
    "#c78aff",
    "Dusk lynx",
    "Strike from cover. Hold your shield for the final sweep or spend it to chase.",
    [12, 581, 355, 64, 30, 30, 0.728, 108, 168],
    [
      c("Q", "Velvet paw", 37, 5.1, 0.16, 0.16, "A quick sweep ahead. Deals up to 32% more damage as enemies lose health.", { ...circle(118, 138, d(84, 37, 0.82)), missing: 0.32 }),
      c("W", "Prowl", 46, 12, 0, 0, "Gain a shield for 2.6 seconds. Move 25% faster while it lasts.", shield(73, 28, 0.049, 2.6, { haste: 0.25 }), instant),
      c("E", "Ambush", 48, 11, 0, 0, "Pounce across a wall. Stun for 0.6 seconds on landing.", vault(377, 0.3, 24, 137, d(65, 31, 0.61), 116, 0.6)),
      c("R", "Night chorus", 85, 73, 0.34, 0, "Rake the ground three times in a wide line. While shielded, each hit deals 27% more damage.", { ...beam(429, 178, 0.39, 3, d(222, 126, 1.13)), guardBonus: 0.27 }, lock)
    ]
  );
  add(
    "coda",
    "carry",
    "pip",
    "#ff9265",
    "Street drummer",
    "Break up a formation with a rolling beat. Land a hit to bring the next drumroll closer.",
    [12, 546, 387, 63, 25, 27, 0.759, 317, 152],
    [
      c("Q", "Backbeat", 40, 5.7, 0.17, 0.16, "Hit the first enemy with a sharp beat. Hitting a Pilot takes 3 seconds off Drumroll.", bolt(786, 62, 1610, d(94, 43, 0.91), false, { refund: "W", seconds: 3 })),
      c("W", "Drumroll", 53, 12, 0.21, 0.17, "A rolling beat erupts after a delay, rooting enemy Pilots for 0.8 seconds.", zone(673, 142, 0.5, u(67, 34, 0.46), { root: 0.8 })),
      c("E", "Kick turn", 45, 13, 0, 0, "Bounce across a gap. Your next attack within 4 seconds hits harder.", vault(266, 0.29, 17, 76, d(52, 24, 0.52))),
      c("R", "Downbeat", 90, 78, 0.39, 0.22, "Drop a heavy beat on a distant crowd. Deals up to 36% extra damage to wounded enemies.", zone(1037, 219, 0.5, d(240, 139, 1.14), { missing: 0.36 }), lock)
    ]
  );
  add(
    "wynn",
    "carry",
    "rook",
    "#8bd9ff",
    "Gale falconer",
    "Watch from the back line. Catch a rival in a crosswind to keep them under your sights.",
    [10, 532, 386, 63, 24, 27, 0.748, 328, 153],
    [
      c("Q", "Pinion", 44, 6.3, 0.29, 0.21, "Pierce a line of enemies, rooting slowed Pilots for 0.7 seconds.", bolt(913, 55, 1750, d(76, 36, 0.85), true, { freeze: 0.7 })),
      c("W", "Crosswind", 52, 11, 0.21, 0.15, "A gust sweeps a circle, slowing by 32% for 1.8 seconds.", zone(754, 172, 0.38, u(57, 28, 0.38), slow(0.32, 1.8))),
      c("E", "Slipstream", 47, 14, 0, 0, "Ride the wind over a ledge. Enhance your next attack within 4 seconds.", vault(278, 0.29, 18, 91, d(44, 23, 0.45))),
      c("R", "Sky hunt", 99, 80, 0.88, 0, "Send two waves down a long path. Slowed enemies take 26% extra damage.", { ...beam(1800, 114, 0.39, 2, d(257, 141, 1.23)), slowBonus: 0.26 }, lock)
    ]
  );
  add(
    "paz",
    "support",
    "ossa",
    "#bdef86",
    "Tea steward",
    "Carry a kettle to the front. Pour for your allies and keep rivals away from the table.",
    [17, 649, 389, 59, 35, 34, 0.621, 120, 147],
    [
      c("Q", "Steam cloud", 43, 7, 0.26, 0.19, "Steam drifts through enemies, slowing by 31% for 1.45 seconds.", bolt(477, 92, 1230, u(72, 34, 0.46), true, slow(0.31, 1.45))),
      c("W", "Second steep", 66, 13.6, 0, 0, "Shield yourself for 2.6 seconds. Heal nearby allies for 75\u2013183 health and yourself for 80% of that.", shield(61, 25, 0.061, 2.6, { mend: l(75, 27), reach: 247 }), instant),
      c("E", "Short pour", 50, 12, 0, 0, "Slide forward, stunning nearby enemies for 0.55 seconds.", vault(311, 0.34, 4, 0, d(54, 27, 0.51), 130, 0.55)),
      c("R", "Rolling boil", 92, 87, 0.65, 0.29, "Brace, then stun enemies ahead for 1.12 seconds. Deals 30% more damage to slowed enemies.", { ...circle(104, 246, u(177, 103, 0.68), 1.12), slowBonus: 0.3 }, brace)
    ]
  );
  add(
    "tess",
    "support",
    "luma",
    "#fff078",
    "Firefly guide",
    "Light a path through the dark. Catch a rival in the lantern glow to escape with your team.",
    [11, 552, 470, 54, 27, 31, 0.66, 261, 155],
    [
      c("Q", "Beacon bug", 39, 6.2, 0.17, 0.16, "A firefly strikes the first enemy, revealing Pilots for 3 seconds and slowing by 25% for 1.4 seconds.", bolt(797, 66, 1430, u(78, 38, 0.55), false, { reveal: 3, ...slow(0.25, 1.4) })),
      c("W", "Lantern light", 65, 11.1, 0.27, 0.18, "After a delay, heal allies in a circle. You receive 80% of the heal.", zone(728, 165, 0.32, u(106, 40, 0.49), { heal: true, linger: 0.61 })),
      c("E", "Glow net", 60, 12.8, 0.25, 0.18, "A web of light tightens after a delay, rooting enemy Pilots for 1.05 seconds.", zone(671, 153, 0.46, u(65, 31, 0.46), { root: 1.05 })),
      c("R", "Star swarm", 109, 96, 0.62, 0.3, "Gather fireflies to heal nearby allies and clear roots and slows.", { ...circle(0, 464, u(210, 110, 0.74)), heal: true }, lock)
    ]
  );
  const cast = [];
  const tuning = {
    "della": {
      "reach": 8,
      "attack": 2
    },
    "inga": {
      "hp": 13,
      "attack": 2
    },
    "bjorn": {
      "hp": 11,
      "reach": 6
    },
    "koa": {
      "reach": -5
    },
    "enid": {
      "hp": -13,
      "attack": -1
    },
    "mila": {
      "hp": -13,
      "attack": -1
    },
    "marlis": {
      "hp": 12
    },
    "chai": {
      "attack": 1,
      "reach": 5
    },
    "niles": {
      "hp": 17,
      "reach": 8,
      "attack": 2,
      "speed": 1
    },
    "tao": {
      "reach": -7,
      "attack": -1
    },
    "vale": {
      "hp": -9
    },
    "rin": {
      "attack": 3,
      "hp": 11,
      "reach": 9
    },
    "corvin": {
      "hp": 16,
      "rate": 8e-3
    },
    "orin": {
      "attack": -2
    },
    "clove": {
      "attack": -1,
      "hp": -9
    },
    "kody": {
      "hp": -10,
      "attack": -1
    },
    "glen": {
      "reach": 6,
      "attack": 2
    },
    "koji": {
      "attack": 2
    },
    "pepin": {
      "reach": -5,
      "attack": -1
    },
    "wren": {
      "reach": -6
    },
    "bindi": {
      "reach": -6,
      "hp": -8
    },
    "petra": {
      "hp": 13,
      "attack": 2
    },
    "balto": {
      "hp": 14
    },
    "wes": {
      "reach": 6
    },
    "mara": {
      "hp": -8,
      "attack": -1
    },
    "berry": {
      "attack": -1
    },
    "nerio": {
      "reach": 10,
      "attack": 2
    },
    "romi": {
      "hp": 28,
      "attack": 4,
      "reach": 11,
      "rate": 0.021
    },
    "yves": {
      "rate": 0.016,
      "reach": 6,
      "attack": 3
    },
    "sable": {
      "reach": 9,
      "attack": 2,
      "hp": 10
    },
    "ash": {
      "reach": -8,
      "speed": -2,
      "rate": -0.013
    },
    "pike": {
      "hp": -17,
      "attack": -2,
      "speed": -1
    },
    "zest": {
      "hp": -9,
      "attack": -1,
      "rate": -0.011
    },
    "thalia": {
      "reach": -6,
      "attack": -1,
      "hp": -9
    }
  };
  for (const [idx, [name, title, design, kit, moves, outfits, district, light, tip]] of cast.entries()) {
    const id = name.toLowerCase(), col = idx % 10, row = Math.floor(idx / 10);
    const base = m[["arlo", "nera", "lyra", "elio", "kest", "zuri", "coda", "wynn", "paz", "tess"][col]];
    const { slot, family } = base, style = ["bruiser", "guard", "mage", "mage", "diver", "diver", "marks", "marks", "guard", "support"][col];
    const [head, hue, prop] = design.split(" "), [pool, city] = outfits.split("/");
    const [q, mod, wk, ek, rk] = kit, [Q, W, E, R] = moves.split("/");
    const mage = slot === "mid", bot = slot === "carry", roam = slot === "jungle", aid = col === 9, bulwark = col === 8;
    const long = mage || bot || aid, physical = col === 0 || bot || roam, hit = physical ? d : u;
    const short = q === "a", single = q === "s", ground = q === "z";
    const stride = (row * 7 + col * 2) % 9 - 4, focus = (row * 3 + col) % 7 - 3, pace = (row * 8 + 2 * col) % 5 - 2;
    const b2 = base.base, reach = 3 * stride, tough = focus * 6 - 2 * reach;
    const tune = tuning[id] || {};
    const stats = [
      base.radius,
      b2.hp + tough + (tune.hp || 0),
      b2.mana + pace * 7,
      b2.attack + pace + (tune.attack || 0),
      b2.armour - focus,
      b2.resist + focus,
      +(b2.attackSpeed - pace * 0.013 + (tune.rate || 0)).toFixed(3),
      b2.range + reach + (tune.reach || 0),
      b2.speed - pace + (tune.speed || 0)
    ];
    const crossfire = mage && single, trail = roam && q === "p";
    const boost = crossfire ? 21 : single ? 16 : short ? 7 : ground ? 9 : trail ? -6 : 0;
    const span = short ? 0 : (long ? 823 : trail ? 628 : roam ? 669 : 525) + stride * 16 - (ground ? 90 : 0);
    const qD = hit((aid || bulwark ? 65 : roam ? 81 : 77) + boost + focus, (aid || bulwark ? 31 : 36) + (crossfire ? 9 : single ? 6 : trail ? -3 : 0), physical ? single ? 0.97 : trail ? 0.78 : 0.85 : single ? 0.62 : 0.53);
    const [bonus, hint] = {
      s: [slow(0.32, 1.65), "Slow targets by 32% for 1.65s."],
      r: [{ reveal: 3, ...slow(0.2, 1.2) }, "Reveal Pilots for 3s and slow targets by 20% for 1.2s."],
      e: [{ refund: "E", seconds: 2 }, "Each Pilot hit takes 2s off " + E + "."],
      w: [{ refund: "W", seconds: 2.5 }, "Each Pilot hit takes 2.5s off " + W + "."],
      x: [{ slowBonus: 0.29 }, "Deal 29% more damage to slowed targets."],
      b: [{ guardBonus: 0.32 }, "Deal 32% more damage while shielded."],
      m: [{ missing: 0.35 }, "Deal up to 35% more damage as targets lose health."],
      f: [{ freeze: 0.72 }, "Root slowed Pilots for 0.72s."],
      t: [{ travel: 0.32 }, "Gain up to 32% damage over 800 units."],
      h: [{ siphon: true }, "Restore 17 health plus 2 per level for each Pilot hit."]
    }[mod];
    const first = short ? circle(120 + stride * 4, 153 + focus * 4, qD) : ground ? zone(span, 128 + 4 * pace, 0.32 + 0.02 * pace, qD) : bolt(span, 65 + focus * 3, (single ? 1580 : 1490) + 45 * focus, qD, !single);
    if (single && (mage || bot)) first.splash = mage ? 0.73 : 0.26;
    const quick = c(
      "Q",
      Q,
      39 + focus,
      +((roam ? 5.2 : bulwark ? 6.6 : 5.9) + focus * 0.15).toFixed(2),
      0.2 + 0.02 * focus,
      0.17,
      { a: "Sweep the ground ahead. ", s: "Strike the first enemy. ", p: "Pierce a line of enemies. ", z: "Detonate a circle after a delay. " }[q] + hint + (first.splash ? " Nearby minions take " + Math.round(100 * first.splash) + "% damage." : ""),
      { ...first, ...bonus }
    );
    const ward = wk === "m", snap = "bdm".includes(wk);
    const field = zone(
      long ? 703 + 12 * stride : 501,
      147 + focus * 4,
      wk === "a" ? 0.57 : wk === "s" ? 0.33 : 0.46,
      aid ? u(107 + 2 * focus, 40, 0.5) : u(bot ? 60 : 68, 32, 0.46),
      { p: { draw: 0.36, ...slow(0.28, 1.7) }, s: slow(0.38, 2.1), a: { stun: 0.56 }, r: { root: 1.04 }, h: { heal: true, linger: 0.65 } }[wk]
    );
    const block = shield(
      ward ? 58 : 72,
      ward ? 25 : 30,
      ward ? 0.06 : roam ? 0.045 : 0.07,
      2.4,
      { b: { burst: { radius: 173 + focus * 4, damage: u(54, 26, 0.27) } }, d: { haste: 0.3 }, m: { mend: l(73, 27), reach: 255 } }[wk]
    );
    const middle = c(
      "W",
      W,
      ward || aid ? 65 : roam ? 47 : 55,
      (ward ? 13.5 : snap ? 12 : 11.5) + focus * 0.2,
      snap ? 0 : 0.24,
      snap ? 0 : 0.18,
      {
        b: "Shield for 2.4s. Burst outwards when the shield ends.",
        d: "Raise a shield for 2.4s and move 30% faster while protected.",
        m: "Shield for 2.4s and heal allies close by. You receive 80% of the heal.",
        p: "Draw enemies towards the centre and slow them by 28% for 1.7s.",
        s: "Slow enemies in a circle by 38% for 2.1s.",
        a: "Stun enemies in a circle for 0.56s after a delay.",
        r: "Root Pilots in a circle for 1.04s after a delay.",
        h: "Heal friendly Pilots in a circle. You receive 80% of the heal."
      }[wk],
      snap ? block : field,
      snap ? instant : {}
    );
    const leap = "jldv".includes(ek), flat = ek === "d", empower = ek === "v", landing = ek === "l";
    const meters = (roam ? 371 : long ? 275 : 324) + stride * 8;
    const jump = vault(
      meters,
      (empower ? 0.26 : 0.34) + pace * 0.018,
      flat ? 4 : empower ? 16 : 25 + focus * 2,
      flat ? 0 : Math.floor(meters * 0.35),
      hit(roam ? 62 : 54, 27, physical ? 0.56 : 0.43),
      empower ? 0 : (landing ? 148 : 120) + 3 * focus,
      landing ? 0 : flat ? 0.58 : 0.43
    );
    const shift = c(
      "E",
      E,
      roam ? 45 : leap ? 49 : 58,
      (roam ? 10.8 : long ? 13 : 11.8) + stride * 0.25,
      leap ? 0 : 0.24,
      leap ? 0 : 0.18,
      {
        j: "Jump a wall and stun nearby enemies for 0.43s on landing.",
        l: "Leap over terrain and slow nearby enemies by 37% for 2s.",
        d: "Slide forward and stun enemies at your destination for 0.58s.",
        v: "Vault over a ledge. Your next attack within 4s hits harder.",
        r: "Pull enemies halfway to the centre of a delayed blast.",
        w: "Root Pilots in a circle for 1s after a delay.",
        s: "Slow enemies in a circle by 35% for 2s."
      }[ek],
      leap ? landing ? { ...jump, ...slow(0.37, 2) } : jump : zone(670 + stride * 15, 146 + pace * 6, 0.44, u(62, 30, 0.44), { w: { root: 1 }, s: slow(0.35, 2), r: { draw: 0.5 } }[ek])
    );
    const nova = bulwark ? 178 : roam ? 225 : 223, ult = hit(nova + 4 * focus, bulwark ? 106 : 130, physical ? 1.09 : 0.86);
    const line = hit((long ? 251 : 223) + 4 * focus, long ? 144 : 125, physical ? 1.16 : 0.96);
    const final = {
      j: [0, 0, "Leap into a group and stun for 0.88s.", vault(482 + stride * 9, 0.41, 42, 184, ult, 184, 0.88), {}],
      o: [0.55, 0.28, "Brace, then stun enemies within reach for 1.15s.", circle(0, 249 + stride * 5, ult, 1.15), brace],
      f: [0.54, 0.3, "Brace and stun enemies in front of you for 0.94s.", circle(145, 220 + stride * 4, ult, 0.94), brace],
      b: [long ? 0.7 : 0.4, 0, "Fire a single powerful shot through a line of enemies.", beam((bot ? 1560 : 1075) + 25 * stride, 152 + 7 * focus, 0.25, 1, line), lock],
      t: [long ? 0.48 : 0.31, 0, "Channel " + (4 + pace) + " pulses through a wide path.", beam((bot ? 1360 : mage ? 1060 : 460) + stride * 16, 185 + 4 * focus, 0.66 + pace * 0.08, 4 + pace, line), lock],
      z: [0.42, 0.22, "Drop a delayed blast and stun enemies for 0.74s.", zone(894 + stride * 18, 226 + focus * 6, 0.59, line, { stun: 0.74 }), lock],
      x: [0.33, 0, "Pierce a short line. Deal up to 43% more damage as enemies lose health.", { ...beam(547 + stride * 13, 153, 0.28, 1, ult), missing: 0.43 }, lock],
      h: [0.62, 0.3, "Heal nearby allies and cleanse roots and slows.", { ...circle(0, 469 + stride * 8, u(209, 110, 0.73)), heal: true }, lock],
      a: [0.32, 0.25, "Quickly cleanse roots and slows and heal allies in a tight circle.", { ...circle(0, 354 + stride * 7, u(240, 120, 0.77)), heal: true }, lock]
    }[rk];
    const finisher = c("R", R, aid ? 108 : roam ? 85 : 97, (aid ? 96 : roam ? 72 : 82) + 2 * focus, ...final);
    add(id, slot, family, light, title, tip, stats, [quick, middle, shift, finisher]);
    m[id].atlas = { idx, head, hue: +hue, prop, pool, city, district, style, kit };
  }
}
{
  Object.assign(m.vesk.base, { hp: 662, range: 109, mana: 351, manaRegen: 1.72, attackSpeed: 0.64 });
  Object.assign(m.orro.base, { hp: 651, attackSpeed: 0.65 });
  Object.assign(m.sola.base, { hp: 582, range: 184, hpRegen: 1.65, manaRegen: 2.05, attackSpeed: 0.697 });
  Object.assign(m.sola.growth, { hp: 90 });
  Object.assign(m.kiri.base, { hp: 595, range: 128 });
  Object.assign(m.rook.base, { range: 328, attackSpeed: 0.727 });
  Object.assign(m.pip.base, { range: 319 });
  Object.assign(m.ossa.base, { speed: 147, range: 119 });
  Object.assign(m.luma.base, { hp: 541, armour: 26 });
}
function T(t2, n2, r2, i2) {
  let a2 = e(n2), o2 = { tide: [], ember: [] }, s2 = {}, c2 = w[t2], l2 = r2 === `bottom` ? i2 ?? (c2 === `support` ? `support` : `carry`) : r2 ?? c2;
  for (let e2 of S) {
    let n3 = Object.keys(w).filter((t3) => w[t3] === e2);
    const ally = n3.splice(e2 === c2 ? n3.indexOf(t2) : a2.int(n3.length), 1)[0];
    n3 = [ally, n3[a2.int(n3.length)]];
    let r3 = e2 === c2 ? l2 : e2 === l2 ? c2 : e2;
    s2[n3[0]] = { team: `tide`, slot: r3 }, s2[n3[1]] = { team: `ember`, slot: e2 }, n3[0] === t2 ? o2.tide.unshift(t2) : o2.tide.push(n3[0]), o2.ember.push(n3[1]);
  }
  return { lineups: o2, slots: s2 };
}
export { x as a, a as c, t as d, n as f, b as i, r as l, w as n, m as o, C as r, h as s, T as t, i as u };
