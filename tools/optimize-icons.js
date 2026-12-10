/**
 * 图标优化：把 图片/*.png 压成 160px WebP 并回写进 userscript 的 ICON_SKINS。
 * 运行：node tools/optimize-icons.js
 *
 * 之所以要 160px 而不是 96px：FAB 最大可调到 120px，源图不足 120 会被放大糊。
 * 160px 留 1.33x 余量，同时体积仍远小于原 PNG。
 *
 * 安全性：脚本会先校验"当前 ICON_SKINS 的顺序"是否与 SKINS 清单一致（按内容哈希），
 * 不一致则直接退出，避免把皮肤名字和图片对错位。
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(ROOT, 'link-open-controller.user.js');
const IMG_DIR = path.join(ROOT, '图片');
const OUT_DIR = path.join(ROOT, 'assets', 'icons');
const OUT_JSON = path.join(ROOT, 'assets', 'icons.json');

const SIZE = 160;
const QUALITY = 80;

// 自绘内置皮肤：双窗叠加（"新窗口"隐喻），不依赖任何第三方素材。
// 曾试过"方框+外链箭头"，在 160px 下箭头与方框粘连成一团，故改用叠加方窗。
const BUILTIN_SVG = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">',
  '<rect x="66" y="28" width="66" height="66" rx="15" fill="none" stroke="#9dbdf0" stroke-width="7"/>',
  '<rect x="28" y="66" width="66" height="66" rx="15" fill="none" stroke="#3b7bf0" stroke-width="8"/>',
  '</svg>'
].join('');

// 顺序即 ICON_SKINS 顺序，运行时通过校验保证不错位
const SKINS = [
  { name: '独角兽', file: '独角兽.png' },
  { name: '独角兽2', file: '独角兽2.png' },
  { name: '独角兽3', file: '独角兽3.png' },
  { name: '安克雷奇', file: '安克雷奇.png' },
  { name: '贝劳森林', file: '贝劳森林.png' },
  { name: '柴郡', file: '柴郡.png' },
  { name: '马克斯·殷麦曼', file: '马克斯·殷麦曼.png' },
  { name: '四万十', file: '四万十.png' },
  { name: '瓦尔帕莱索', file: '瓦尔帕莱索.png' },
  { name: '雅努斯', file: '雅努斯.png' },
  { name: '时崎狂三', file: '时崎狂三.png' },
  { name: '内置线框', builtin: true }
];

const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

// 括号配对定位数组结尾，避免因缺少分号而越界到下一个数组
function findArrayEnd(src, open) {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    const c = src.charAt(i);
    if (c === '[') depth++;
    else if (c === ']') {
      depth--;
      if (depth === 0) return i + 1; // 指向 ] 之后
    }
  }
  return -1;
}

function parseCurrentSkins(src) {
  const start = src.indexOf('var ICON_SKINS = [');
  if (start === -1) throw new Error('未找到 ICON_SKINS 定义');
  const open = src.indexOf('[', start);
  let end = findArrayEnd(src, open);
  if (end === -1) throw new Error('ICON_SKINS 未闭合');
  if (src.charAt(end) === ';') end += 1; // 可选分号一并替换，保证回写后语法一致
  const block = src.slice(open, end);
  const list = block.match(/'data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+'/g) || [];
  return {
    start: open,
    end: end,
    raw: block,
    items: list.map((s) => s.slice(1, -1))
  };
}

function decodeDataUri(uri) {
  const m = /^data:image\/[a-z]+;base64,(.*)$/.exec(uri);
  return m ? Buffer.from(m[1], 'base64') : null;
}

async function toWebp(buffer, opts) {
  return sharp(buffer).resize(SIZE, SIZE, {
    fit: 'contain',
    background: { r: 0, g: 0, b: 0, alpha: 0 }
  }).webp({ quality: QUALITY, alphaQuality: 90, effort: 5 }).toBuffer();
}

(async () => {
  const src = fs.readFileSync(SCRIPT, 'utf8');
  const cur = parseCurrentSkins(src);

  // 1) 校验当前顺序与清单一致（按内容哈希反查文件名）
  const fileHashes = {};
  for (const s of SKINS) {
    if (s.builtin) continue;
    const p = path.join(IMG_DIR, s.file);
    if (!fs.existsSync(p)) throw new Error('缺少源图: ' + p);
    fileHashes[sha(fs.readFileSync(p))] = s.file;
  }
  const derived = cur.items.map((uri) => {
    const buf = decodeDataUri(uri);
    return buf ? fileHashes[sha(buf)] || '(未知图片)' : '(非图片)';
  });
  const expected = SKINS.filter((s) => !s.builtin).map((s) => s.file);
  const alreadyWebp = cur.items.every((u) => u.indexOf('data:image/webp') === 0);
  const sameOrder = derived.length === expected.length &&
    derived.every((f, i) => f === expected[i]);
  if (!sameOrder && !alreadyWebp) {
    console.error('!! ICON_SKINS 顺序与清单不一致，已中止（避免皮肤名字错位）');
    console.error('   脚本内实际顺序:', derived);
    console.error('   清单期望顺序  :', expected);
    process.exit(1);
  }
  if (!sameOrder && alreadyWebp) {
    console.log('· 检测到已转换为 WebP，跳过顺序校验（以 SKINS 清单为准重建）');
  }

  // 2) 生成 WebP 并输出
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const uris = [];
  const meta = [];
  let before = 0;
  let after = 0;

  for (const s of SKINS) {
    let buf;
    let srcBytes;
    if (s.builtin) {
      srcBytes = Buffer.byteLength(BUILTIN_SVG);
      buf = await toWebp(Buffer.from(BUILTIN_SVG));
    } else {
      const p = path.join(IMG_DIR, s.file);
      const raw = fs.readFileSync(p);
      srcBytes = raw.length;
      buf = await toWebp(raw);
      before += raw.length;
    }
    after += buf.length;
    const uri = 'data:image/webp;base64,' + buf.toString('base64');
    uris.push(uri);
    const fileName = s.name === '内置线框' ? 'builtin.webp' : s.file.replace(/\.png$/, '.webp');
    fs.writeFileSync(path.join(OUT_DIR, fileName), buf);
    meta.push({ name: s.name, file: fileName, bytes: buf.length, sourceBytes: srcBytes });
  }

  // 3) 回写 ICON_SKINS
  const lines = uris.map((u) => "        '" + u + "'").join(',\n');
  const newBlock = '[\n' + lines + '\n    ];';
  let out = src.slice(0, cur.start) + newBlock + src.slice(cur.end);

  // 4) 回写 ICON_NAMES
  const namesRe = /var ICON_NAMES = \[[^\]]*\];/;
  const namesLiteral = 'var ICON_NAMES = [' + SKINS.map((s) => '"' + s.name + '"').join(',') + '];';
  if (!namesRe.test(out)) throw new Error('未找到 ICON_NAMES 定义');
  out = out.replace(namesRe, namesLiteral);

  fs.writeFileSync(SCRIPT, out);
  fs.writeFileSync(OUT_JSON, JSON.stringify({
    generatedAt: new Date().toISOString(),
    size: SIZE,
    quality: QUALITY,
    icons: meta
  }, null, 2));

  // 5) 元数据 @icon 一并瘦身：脚本列表图标，保留 PNG（兼容性优先）但降到 128px 调色板
  const iconRe = /(\/\/ @icon\s+)data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+/;
  const iconMatch = iconRe.exec(out);
  let metaBefore = 0;
  let metaAfter = 0;
  if (iconMatch) {
    const oldB64 = iconMatch[0].replace(/^\/\/ @icon\s+data:image\/[a-z]+;base64,/, '');
    metaBefore = oldB64.length;
    const oldBuf = Buffer.from(oldB64, 'base64');
    // 幂等保护：已经是 ≤128px 且足够小的图标就不再重压，避免每次运行反复有损压缩导致画质递减
    const info = await sharp(oldBuf).metadata();
    const alreadySmall = info.width <= 128 && info.height <= 128 && oldB64.length < 15000;
    if (alreadySmall) {
      console.log('· @icon 已是优化后尺寸（' + info.width + 'px, ' + Math.round(metaBefore / 1024) + ' KB），跳过重压');
      metaAfter = metaBefore;
    } else {
      const newBuf = await sharp(oldBuf).resize(128, 128, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      }).png({ compressionLevel: 9, palette: true, quality: 80, effort: 9 }).toBuffer();
      metaAfter = Buffer.from(newBuf.toString('base64')).length;
      out = out.replace(iconRe, iconMatch[1] + 'data:image/png;base64,' + newBuf.toString('base64'));
      fs.writeFileSync(SCRIPT, out);
    }
  }
  const fmt = (n) => (n / 1024 / 1024 >= 1 ? (n / 1024 / 1024).toFixed(2) + ' MB' : (n / 1024).toFixed(1) + ' KB');
  console.log('源图合计   : ' + fmt(before));
  console.log('WebP 合计  : ' + fmt(after) + '  (压缩率 ' + (100 - after / before * 100).toFixed(1) + '%)');
  if (metaBefore) {
    console.log('@icon      : ' + fmt(metaBefore) + ' -> ' + fmt(metaAfter) + ' (128px 调色板 PNG)');
  }
  console.log('脚本体积   : ' + fmt(src.length) + ' -> ' + fmt(out.length));
  console.log('皮肤数量   : ' + uris.length + '（含自绘内置）');
  console.log('资产清单   : assets/icons.json');
})().catch((e) => {
  console.error('FAILED:', e.message);
  process.exit(1);
});
