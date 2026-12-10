/**
 * 构建：src/app.js + src/icons.js → link-open-controller.user.js（单文件可安装产物）
 *
 * 设计取舍：
 * - 产物仍是"单文件 userscript"，这是安装形态决定的，不改；
 * - 但源码拆成 banner / icons / app，日常只改 src/app.js（约 2.5k 行，无 base64）；
 * - 图标由 tools/optimize-icons.js 生成到 src/icons.js，构建时直接内联；
 * - @version 从 package.json 注入，避免手改头部与包版本不一致。
 *
 * 运行：npm run build
 */
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'link-open-controller.user.js');
const SRC_APP = path.join(ROOT, 'src', 'app.js');
const SRC_BANNER = path.join(ROOT, 'src', 'banner.txt');
const ICON_FILE = path.join(ROOT, 'assets', 'icon.txt');

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const version = pkg.version;

let banner = fs.readFileSync(SRC_BANNER, 'utf8').replace(/__VERSION__/g, version);
const iconUri = fs.existsSync(ICON_FILE) ? fs.readFileSync(ICON_FILE, 'utf8').trim() : '';
if (iconUri) {
  banner = banner.replace(/__ICON__/g, iconUri);
} else {
  // 没有图标资产时删掉整行，避免产出非法的 @icon
  banner = banner.replace(/^.*__ICON__.*\r?\n?/m, '');
}
if (/__[A-Z]+__/.test(banner)) {
  throw new Error('banner 仍有未替换的占位符: ' + banner.match(/__[A-Z]+__/g).join(','));
}

const before = fs.existsSync(OUT) ? fs.statSync(OUT).size : 0;

esbuild.buildSync({
  entryPoints: [SRC_APP],
  bundle: true,
  format: 'iife',
  target: ['es2017'],
  charset: 'utf8',
  banner: { js: banner.trimEnd() },
  outfile: OUT,
  legalComments: 'none',
  minify: false,
  logLevel: 'warning'
});

const after = fs.statSync(OUT).size;
const kb = (n) => (n / 1024).toFixed(1) + ' KB';
console.log('version    : ' + version);
console.log('产物        : link-open-controller.user.js  ' + kb(before) + ' -> ' + kb(after));
console.log('源码        : src/app.js ' + kb(fs.statSync(SRC_APP).size) +
  ' | src/icons.js ' + kb(fs.statSync(path.join(ROOT, 'src', 'icons.js')).size));
