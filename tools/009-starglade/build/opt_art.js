// 用 sharp 把美术资源重新编码到目标体积。只做白名单内的处理，不改变文件名和扩展名。
const sharp = require('D:/Data/TeleAgent的工作空间/.temp/build/node_modules/sharp');
const fs = require('fs');
const path = require('path');

const SRC = process.argv[2];
const OUT = process.argv[3];
const LIST = process.argv[4]; // JSON: [{rel, kind}]

const RULES = {
  portrait: { width: null, quality: 60 },
  expressions: { width: null, quality: 50 },
  sky: { width: 1100, quality: 68 },
  dawn: { width: 520, quality: 68 },
  logo: { width: null, quality: 72 },
  moves: { width: 300, quality: 64 },
  encore: { width: 300, quality: 64 },
  flight: { width: 300, quality: 64 },
  gallery: { width: null, quality: 62 },
  vault: { width: 800, quality: 62 },
  star: { width: 160, quality: 80 },
  icon: { width: null, quality: 80 },
  touch: { width: 128, quality: 80 },
  deck: { width: null, quality: 64 },
  outcome: { width: 760, quality: 62 },
  surfaceColor: { width: null, quality: 58 },
  surfaceBig: { width: 512, quality: 60 },
  surfaceData: { width: null, quality: 82 },
  png: { width: null, quality: null },
};

(async () => {
  const items = JSON.parse(fs.readFileSync(LIST, 'utf8'));
  let before = 0;
  let after = 0;
  const rows = [];
  for (const it of items) {
    const src = path.join(SRC, it.rel);
    const dst = path.join(OUT, it.rel);
    if (!fs.existsSync(src)) { console.log('MISSING', it.rel); continue; }
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    const rule = RULES[it.kind];
    if (!rule) { console.log('NO RULE', it.kind, it.rel); continue; }
    const s0 = fs.statSync(src).size;
    before += s0;
    const isPng = it.rel.toLowerCase().endsWith('.png');
    if (isPng) {
      let img = sharp(src);
      if (rule.width) img = img.resize({ width: rule.width });
      await img.png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(dst);
    } else {
      let img = sharp(src);
      if (rule.width) img = img.resize({ width: rule.width });
      await img.webp({ quality: rule.quality, effort: 6, smartSubsample: true }).toFile(dst);
    }
    const s1 = fs.statSync(dst).size;
    after += s1;
    rows.push([it.rel, it.kind, (s0 / 1024).toFixed(1), (s1 / 1024).toFixed(1)]);
  }
  for (const r of rows) console.log(r[0].padEnd(44), r[1].padEnd(13), String(r[2]).padStart(8) + ' KB ->' + String(r[3]).padStart(8) + ' KB');
  console.log('TOTAL', (before / 1048576).toFixed(2), 'MB ->', (after / 1048576).toFixed(2), 'MB');
})();
