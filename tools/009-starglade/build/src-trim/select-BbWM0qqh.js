import { draftField as m, bindChoice, roleFilter, resetRoles } from "./choices.js";
const __vite__mapDeps = (i2, m2 = __vite__mapDeps, d2 = m2.f || (m2.f = ["./portrait-BIrRc5Aw.js", "./rolldown-runtime-P3Pd_6ND.js", "./three-BwUlB-bb.js", "./math-BeznQeaw.js", "./formation-BJ2HbTJH.js", "./models-Dr93gRH9.js", "./index-BUc-f9XV.js", "./index-m5UqC7Ds.css"])) => i2.map((i3) => d2[i3]);
import { a as e, n as t, o as n, s as r, u as i } from "./formation-BJ2HbTJH.js";
import { _ as a, d as o, g as s, h as c, m as l, p as u, t as d } from "./index-BUc-f9XV.js";
var h = { pose: `Idle`, walk: `Walk`, run: `Run`, attack: `Attack` }, g = { top: `Upper lane`, mid: `Crossing`, jungle: `Gardens`, carry: `Lower carry`, support: `Lower support` }, _ = { easy: `Easy`, normal: `Normal`, hard: `Hard` }, v = { sola: `Dawn lancer`, vesk: `Emberwright`, kiri: `Storm scout`, orro: `Bell keeper`, vela: `Eclipse weaver`, pip: `Siege engineer`, rook: `Star navigator`, ossa: `Temple guard`, luma: `Shinobi medic`, nix: `Spire prowler` }, y = { sola: `Glide over a low wall and spend the stored sunlight on your next strike.`, vesk: `Leap into a crowd, stun the front line and hold your ground behind a shield of embers.`, kiri: `Send a gust around a corner, then vault the wall to finish the chase.`, orro: `Drop a sky bell into the lane, then spread your wings and sweep over a wall.`, vela: `Draw enemies into orbit and catch them on the return of your ring.`, pip: `Trap a narrow path and close the escape route with a barrage of flares.`, rook: `Find hidden enemies, then draw a line through their ranks from a safe distance.`, ossa: `Lead the charge with twin drums. Shield your squad while they catch up.`, luma: `Bind enemies with silk and send paper swallows to heal your team.`, nix: `Slip across rooftops, vanish under a veil and single out a rival.` }, b = (e2) => `./art/start/${e2}.webp`;
function x(e2) {
  let n2 = e2.id && r.includes(e2.id) ? e2.id : `sola`, i2 = e2.lane;
  return { id: n2, slot: i2 === `bottom` ? e2.role === `support` ? `support` : `carry` : i2 === `jungle` || i2 === `mid` || i2 === `top` ? i2 : t[n2], rank: e2.difficulty === `easy` || e2.difficulty === `hard` ? e2.difficulty : `normal` };
}
var S = class {
  root;
  options;
  motion = `pose`;
  displaySlot;
  displayMotion;
  current;
  preview;
  closed = false;
  paused = false;
  ticket = 0;
  active;
  handlers = new AbortController();
  find = (e2) => this.root.querySelector(e2);
  constructor(e2, t2, i2, f = true) {
    this.root = e2, this.options = i2, this.current = x(t2);
    this.pool = themeIndex(t2?.theme);
    let { slot: p, rank: v2 } = this.current;
    e2.innerHTML = `<div class="sky-draft">
       <div class="sky-distant" aria-hidden="true"></div>${l(20)}
       <header class="pick-head">${a(`home`, `Back to title`, `back`)}<h2><span>Choose your </span>Pilot</h2>
         <div class="pick-arena" role="group" aria-label="Level theme">
           <button type="button" data-arena="aster"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 19 8 8l4 7 4-6 6 10H2ZM11 6l2-4 2 4-2 3Z"/></svg>Aster Reach</button>
           <button type="button" data-arena="palma"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 14V6a3 3 0 0 1 6 0m3 8V6a3 3 0 0 1 6 0M5 8h9m-9 4h9M2 16q2 2 5 0t5 0 5 0 5 0M2 20q2 2 5 0t5 0 5 0 5 0"/></svg>Hotel Palma</button>
           <button type="button" data-arena="jackpot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l5-6h10l5 6-10 12zM2 9h20M12 3L8 9l4 12 4-12z"/></svg>Jackpot City</button>
           <button type="button" id="theme" class="theme-choice" aria-label="Level theme"></button>
         </div>
         <div class="pick-mini"></div>
         ${u(i2.muted)}</header>
       <div class="pick-body">
         <div class="pick-view">
            <div class="pick-astrolabe" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="pick-wash"></div>
            <div class="pick-photo"><img alt="" draggable="false"></div>
            <canvas id="fitting" tabindex="0" aria-label="Rotate the selected Pilot by dragging or using arrow keys"></canvas>
            <div class="pick-trial" role="group" aria-label="Preview motion">
               ${Object.entries(h).map(([e3, t3]) => `<button type="button" data-motion="${e3}" aria-pressed="${e3 === `pose`}">${t3}</button>`).join(``)}
            </div>
            <span class="pick-motion">${s(`turn`)}<span>Drag to turn</span></span>
         </div>
         <section class="pick-browser" aria-label="Pilot roster">
          <div class="roster-filter">
           <label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg><input type="search" enterkeyhint="search" aria-label="Find a pilot or skin" placeholder="Search 200" spellcheck="false" autocomplete="off" maxlength="48"></label>
           <button type="button" class="role-choice" id="draft-role" aria-label="Filter by position"></button>
          </div>
          <nav class="pick-list" aria-label="Pilots"></nav>
          <div class="roster-pages"><button type="button" class="roster-prev" aria-label="Previous pilots">\u2039</button><span class="roster-count"></span><output aria-live="polite"></output><button type="button" class="roster-next" aria-label="Next pilots">\u203A</button></div>
         </section>
         <section class="pick-about">
           <div class="pick-name" aria-live="polite"><h3></h3><p></p></div>
           <div class="pick-tools" role="group" aria-label="Preview abilities"></div>
           <div class="pick-copy" aria-live="polite"><b></b><p></p></div>
         </section>
       </div>
       <footer class="pick-tail">
         <div class="pick-field pick-slot"></div>
         <div class="pick-field pick-rank"></div>
         ${c(`Start match`, `launch`)}
       </footer>
    </div>`;
    let y2 = { signal: this.handlers.signal };
    this.displaySlot = m(this.find(`.pick-slot`), `slot`, `Position`, g, p, (e3) => {
      this.current.slot = e3;
    }, y2.signal), m(this.find(`.pick-rank`), `rank`, `Bot difficulty`, _, v2, (e3) => {
      this.current.rank = e3;
    }, y2.signal), this.displayMotion = m(this.find(`.pick-mini`), `motion`, `Preview motion`, h, this.motion, (e3) => this.setMotion(e3), y2.signal), this.find(`.pick-list`).addEventListener(`click`, (e3) => {
      let t3 = e3.target.closest(`button`)?.dataset.pilot;
      t3 && t3 !== this.current.id ? this.show(t3) : t3 && this.find(`.pick-view`).classList.contains(`still`) && this.fit(t3);
    }, y2), this.find(`.pick-trial`).addEventListener(`click`, (e3) => {
      let t3 = e3.target.closest(`[data-motion]`)?.dataset.motion;
      t3 && Object.hasOwn(h, t3) && this.setMotion(t3);
    }, y2), this.find(`.pick-tools`).addEventListener(`click`, (e3) => {
      let t3 = e3.target.closest(`button`)?.dataset.move;
      t3 && this.move(t3);
    }, y2), window.addEventListener(`resize`, () => this.reveal(), y2), pilotBrowser(this, y2), setupArena(this, y2), f && !i2.saving && !o() && setTimeout(() => this.prime(), 1120);
    let S2 = this.find(`#fitting`), C = false, w = () => d(async () => {
      let { Fitting: e3 } = await import("./portrait-BIrRc5Aw.js").then((e4) => e4.n);
      return { Fitting: e3 };
    }).then(({ Fitting: e3 }) => {
      this.closed || C || this.preview || (this.preview = new e3(S2, this.options.reduced), this.preview.sleep(this.paused), this.fit(this.current.id));
    }).catch((e3) => this.fallback(e3));
    S2.addEventListener(`webglcontextlost`, (e3) => {
      e3.preventDefault(), C = true, this.ticket++, this.find(`.pick-view`).classList.add(`context-lost`), this.preview?.dispose(), this.preview = void 0;
    }, y2), S2.addEventListener(`webglcontextrestored`, () => {
      C = false, w();
    }, y2), w();
  }
  prime() {
    let t2 = () => !this.closed && !this.options.saving && !document.hidden && !o();
    t2() && e(t2);
  }
  fallback(e2) {
    this.closed || (this.find(`.pick-view`).classList.add(`still`), this.find(`.pick-motion span`).textContent = `Pilot portrait`, console.warn(`Preview unavailable`, e2));
  }
  fit(e2) {
    if (!this.preview) return;
    let t2 = ++this.ticket;
    this.find(`.pick-view`).classList.remove(`still`), this.find(`.pick-motion span`).textContent = `Drag to turn`, this.preview.choose(e2, this.pool).then(() => {
      this.closed || t2 !== this.ticket || (this.find(`.pick-view`).classList.remove(`context-lost`), this.preview?.motion(this.motion), this.active && this.preview?.perform(this.active));
    }).catch((e3) => {
      t2 === this.ticket && this.fallback(e3);
    });
  }
  reveal() {
    this.browse?.refresh();
  }
  show(e2, a2 = false) {
    this.current.id = e2, this.active = void 0, a2 || (this.current.slot = t[e2]);
    let o2 = n[e2];
    this.displaySlot(this.current.slot);
    for (let t2 of this.root.querySelectorAll(`[data-pilot]`)) t2.setAttribute(`aria-pressed`, String(t2.dataset.pilot === e2));
    this.find(`.sky-draft`).style.setProperty(`--pilot-light`, [`#ffc76d`, `#ff9867`, `#85f5d6`, `#96d8ff`, `#debdff`, `#ffcd71`, `#82ebff`, `#88ead6`, `#ffafc4`, `#d6b6ff`][r.indexOf(e2)] ?? o2.light), this.find(`.pick-name h3`).textContent = o2.name, this.find(`.pick-name p`).textContent = this.pool === 2 ? cityNames[e2] : this.pool ? palmaNames[e2] : v[e2] ?? o2.title, this.find(`.pick-copy b`).textContent = ``, this.find(`.pick-copy p`).textContent = y[e2] ?? o2.desc, this.find(`.pick-copy`).scrollTop = 0, this.find(`.pick-photo img`).src = this.pool ? "./art/" + themeKey(this.pool) + "/" + e2 + ".webp" : b(e2), this.find(`.pick-tools`).innerHTML = i.map((t2, n2) => `<button data-move="${t2}" aria-label="Preview ${o2.skills[t2].name}" aria-pressed="false" type="button">
      <i style="background-position:${n2 * 100 / 3}% ${r.indexOf(e2) % 10 * 100 / 9}%;${r.indexOf(e2) >= 30 ? "background-image:url(./art/start/deck" + Math.floor(r.indexOf(e2) / 10) + ".webp)" : r.indexOf(e2) >= 20 ? "background-image:url(./art/start/encore.webp)" : o2.family ? "background-image:url(./art/start/flight.webp)" : ""}"></i><b>${t2}</b></button>`).join(``), this.reveal(), this.fit(e2);
  }
  setMotion(e2) {
    this.motion = e2, this.active = void 0, this.displayMotion(e2);
    for (let t2 of this.root.querySelectorAll(`[data-motion]`)) t2.setAttribute(`aria-pressed`, String(t2.dataset.motion === e2));
    for (let e3 of this.root.querySelectorAll(`[data-move]`)) e3.setAttribute(`aria-pressed`, `false`);
    this.find(`.pick-copy b`).textContent = ``, this.find(`.pick-copy p`).textContent = y[this.current.id] ?? n[this.current.id].desc, this.find(`.pick-copy`).scrollTop = 0, this.preview?.motion(e2);
  }
  move(e2) {
    let t2 = n[this.current.id].skills[e2];
    this.active = e2;
    for (let t3 of this.root.querySelectorAll(`[data-move]`)) t3.setAttribute(`aria-pressed`, String(t3.dataset.move === e2));
    this.find(`.pick-copy b`).textContent = t2.name, this.find(`.pick-copy p`).textContent = t2.desc, this.find(`.pick-copy`).scrollTop = 0, this.find(`.pick-view`).classList.contains(`still`) ? this.fit(this.current.id) : this.preview?.perform(e2);
  }
  key(e2) {
    if (e2.target.closest?.(".pick-arena")) {
      if (e2.target.matches("button") && ["ArrowLeft", "ArrowRight"].includes(e2.key)) {
        e2.preventDefault();
        const all = [...this.root.querySelectorAll("[data-arena]")];
        const option = all[(all.indexOf(e2.target) + (e2.key === "ArrowLeft" ? 2 : 1)) % 3];
        option.focus();
        option.click();
      }
      return;
    }
    if (e2.repeat || e2.ctrlKey || e2.altKey || e2.metaKey) return;
    let t2 = e2.key.toUpperCase();
    i.includes(t2) && (e2.preventDefault(), this.move(t2)), (e2.key === `ArrowLeft` || e2.key === `ArrowRight`) && (e2.preventDefault(), this.browse.advance(e2.key === "ArrowLeft" ? -1 : 1), e2.target.closest(`[data-pilot]`) && this.root.querySelector(`[data-pilot][aria-pressed=true]`)?.focus({ preventScroll: true }));
  }
  selection() {
    let { id: e2, slot: t2, rank: n2 } = this.current;
    return { id: e2, theme: themeKey(this.pool), difficulty: n2, ...t2 === `support` || t2 === `carry` ? { lane: `bottom`, role: t2 } : { lane: t2 } };
  }
  pause(e2) {
    this.paused = e2, this.preview?.sleep(e2);
  }
  update(e2) {
    this.options = e2, this.preview?.setMotion(e2.reduced);
  }
  destroy() {
    this.closed = true, this.handlers.abort(), this.ticket++, this.preview?.dispose(), this.preview = void 0;
  }
};
export { S as Select };
const cityNames = {
  "sola": "Scarlet Ace",
  "vesk": "Golden Lion",
  "kiri": "Velvet Curtain",
  "orro": "Midnight Regent",
  "vela": "Ros\xE9 Revue",
  "pip": "Pocket Aces",
  "rook": "The Illusionist",
  "ossa": "Gilded Guard",
  "luma": "Starlight Suite",
  "nix": "House Edge",
  "tor": "Red Velvet",
  "brin": "Deep Fortune",
  "senn": "Fan Dance",
  "eira": "Diamond Club",
  "tarn": "Stage Door",
  "ibis": "High Stakes",
  "fen": "Cherry Soda",
  "quin": "Aurora Lounge",
  "muir": "Pit Boss",
  "rue": "Maraschino",
  "arlo": "Brass Band",
  "nera": "Polar Lights",
  "lyra": "Violet Hour",
  "elio": "Sun King",
  "kest": "Hat Trick",
  "zuri": "Orchid Nights",
  "coda": "Syncopation",
  "wynn": "Blue Note",
  "paz": "Jade Room",
  "tess": "Firefly Cabaret"
};
const themeKey = (pool) => pool === 2 ? "jackpot" : pool ? "palma" : "aster";
const themeIndex = (key) => 0;
const palmaNames = {
  "arlo": "Cabana Crew",
  "nera": "Seabreeze",
  "lyra": "Ocean Terrace",
  "elio": "Daybreak",
  "kest": "Tennis Pro",
  "zuri": "Moonlight Dive",
  "coda": "Poolside DJ",
  "wynn": "Yacht Club",
  "paz": "Mint Cooler",
  "tess": "Melon Sorbet",
  sola: "Pool Patrol",
  vesk: "Garden Club",
  kiri: "Paddle Club",
  orro: "Marina Captain",
  vela: "Citrus Terrace",
  pip: "Snorkel Club",
  rook: "Concierge",
  ossa: "Longboard",
  luma: "Hibiscus",
  nix: "Night Swim",
  tor: "Bell Captain",
  brin: "Reef Dive",
  senn: "Sunset Lounge",
  eira: "Day Spa",
  tarn: "Racquet Club",
  ibis: "Room Service",
  fen: "Ice Pop Cart",
  quin: "Flying Disc",
  muir: "Beach Patrol",
  rue: "Watermelon"
};
function showArena(draft) {
  const pool = draft.pool;
  draft.find(".sky-draft").classList.toggle("palma", pool === true);
  draft.find(".sky-draft").classList.toggle("jackpot", pool === 2);
  for (const option of draft.root.querySelectorAll("[data-arena]"))
    option.setAttribute("aria-pressed", String(option.dataset.arena === themeKey(pool)));
  draft.displayTheme(themeKey(pool));
  draft.show(draft.current.id, true);
}
function setupArena(draft, events) {
  const options = draft.find(".pick-arena");
  function change(key) {
    if (!key || draft.pool === themeIndex(key)) return;
    draft.pool = themeIndex(key);
    showArena(draft);
  }
  options.addEventListener("click", (event) => change(event.target.closest("button")?.dataset.arena), events);
  const themes = Object.fromEntries([...options.querySelectorAll("[data-arena]")].map((tab) => [tab.dataset.arena, tab.textContent]));
  draft.displayTheme = bindChoice(options.querySelector("#theme"), themes, themeKey(draft.pool), change, events.signal);
  showArena(draft);
}
for (const id of r) if (n[id].atlas) {
  palmaNames[id] = n[id].atlas.pool;
  cityNames[id] = n[id].atlas.city;
}
function pilotLookup(phrase) {
  const fold = (value) => (value || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const needle = fold(phrase);
  return (name, ...terms) => {
    if (!needle) return 0;
    const display = fold(name);
    if (display === needle) return 0;
    const tags = terms.map(fold);
    if (tags.includes(needle)) return 1;
    if (display.startsWith(needle)) return 2;
    if (display.includes(needle)) return 3;
    return tags.some((term) => term.includes(needle)) ? 4 : -1;
  };
}
function pilotBrowser(draft, events) {
  const browser = draft.find(".pick-browser"), list = draft.find(".pick-list");
  const field = browser.querySelector("input"), role = browser.querySelector(".role-choice");
  const count = browser.querySelector("output"), back = browser.querySelector(".roster-prev"), next = browser.querySelector(".roster-next");
  let page = 0, all = r, limit = 20, cols = 5, rows = 4, signature = "", start;
  function paint() {
    const pages = Math.max(1, Math.ceil(all.length / limit));
    page = (page + pages) % pages;
    const batch = all.slice(page * limit, (page + 1) * limit);
    const token = [draft.pool, rows, cols, batch.join(",")].join("/");
    list.style.setProperty("--cols", cols);
    list.style.setProperty("--rows", rows);
    if (token !== signature) {
      signature = token;
      if (batch.length) {
        list.replaceChildren(...batch.map((id) => {
          const def = n[id], btn = document.createElement("button"), img = new Image(), medal = document.createElement("i"), label = document.createElement("span");
          btn.type = "button";
          btn.dataset.pilot = id;
          label.textContent = def.name;
          const skin = draft.pool === 2 ? cityNames[id] : draft.pool ? palmaNames[id] : def.title;
          btn.title = def.name + " \xB7 " + g[t[id]] + " \xB7 " + skin;
          btn.setAttribute("aria-label", "Choose " + def.name);
          img.draggable = false;
          img.alt = "";
          img.decoding = "async";
          img.src = draft.pool ? "./art/" + themeKey(draft.pool) + "/" + id + ".webp" : b(id);
          medal.append(img);
          btn.append(medal, label);
          return btn;
        }));
      } else {
        const empty = document.createElement("button");
        empty.type = "button";
        empty.className = "empty-pilots";
        empty.textContent = "No matches \xB7 Clear filters";
        empty.onclick = () => {
          field.value = "";
          resetRoles(role);
          filter();
          field.focus();
        };
        list.replaceChildren(empty);
      }
    }
    for (const btn of list.querySelectorAll("[data-pilot]")) btn.setAttribute("aria-pressed", String(btn.dataset.pilot === draft.current.id));
    count.textContent = all.length ? page + 1 + " / " + pages : "0";
    count.title = all.length + " pilots";
    count.setAttribute("aria-label", all.length + " pilots, page " + (page + 1) + " of " + pages);
    browser.querySelector(".roster-count").textContent = all.length + " pilot" + (all.length === 1 ? "" : "s");
    back.disabled = next.disabled = pages === 1;
  }
  function filter() {
    const score = pilotLookup(field.value), rank = /* @__PURE__ */ new Map();
    all = r.filter((id) => {
      if (role.value && role.value !== t[id]) return false;
      const pilot = n[id], weight = score(pilot.name, pilot.title, palmaNames[id], cityNames[id], pilot.atlas?.district);
      rank.set(id, weight);
      return weight >= 0;
    });
    all.sort((a2, b2) => rank.get(a2) - rank.get(b2));
    page = 0;
    paint();
  }
  function resize() {
    const portrait = matchMedia("(max-aspect-ratio:10/11),(max-width:580px) and (min-height:591px)").matches;
    const small = innerHeight <= 590;
    const current = all.indexOf(draft.current.id), first = page * limit;
    cols = portrait ? Math.min(10, Math.max(5, Math.floor(browser.clientWidth / 56))) : small ? Math.max(3, Math.min(6, Math.floor(browser.clientWidth / 44))) : innerWidth < 1e3 ? 4 : 5;
    rows = portrait ? innerHeight <= 670 ? 1 : 2 : small ? Math.max(2, Math.min(4, Math.floor((browser.clientHeight - 73) / 48))) : 4;
    const newSize = cols * rows;
    if (newSize !== limit) page = Math.floor((current >= first && current < first + limit ? current : first) / newSize);
    limit = newSize;
    paint();
  }
  draft.browse = {
    refresh: paint,
    advance(direction) {
      if (!all.length) return;
      const current = all.indexOf(draft.current.id);
      const i2 = current < 0 || Math.floor(current / limit) !== page ? page * limit : (current + direction + all.length) % all.length;
      page = Math.floor(i2 / limit);
      paint();
      draft.show(all[i2]);
    }
  };
  field.addEventListener("input", filter, events);
  roleFilter(role, filter, events.signal);
  field.addEventListener("keydown", (ev) => {
    ev.stopPropagation();
    if (ev.key === "Escape") {
      ev.preventDefault();
      field.value = "";
      filter();
      field.blur();
    }
    if (ev.key === "Enter" && all.length) {
      ev.preventDefault();
      field.blur();
      draft.show(all[page * limit]);
      list.querySelector("[aria-pressed=true]")?.focus({ preventScroll: true });
    }
  }, events);
  back.addEventListener("click", () => {
    page--;
    paint();
  }, events);
  next.addEventListener("click", () => {
    page++;
    paint();
  }, events);
  list.addEventListener("touchstart", (e2) => {
    start = e2.touches.length === 1 ? e2.touches[0] : null;
  }, events);
  list.addEventListener("touchend", (e2) => {
    if (!start) return;
    const end = e2.changedTouches[0], dx = end.clientX - start.clientX, dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy) * 1.7) {
      page += dx < 0 ? 1 : -1;
      paint();
    }
  }, events);
  window.addEventListener("resize", resize, events);
  resize();
  page = Math.floor(Math.max(0, all.indexOf(draft.current.id)) / limit);
  paint();
}
