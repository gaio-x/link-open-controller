import { ICON_SKINS, ICON_NAMES } from './icons.js';


(function () {
    'use strict';

    // 存储键
    var KEY_MODE = 'loc_mode';       // 模式：0=无 1=新窗并切换 2=新窗不切换
    var KEY_POS = 'loc_pos';         // 悬浮按钮位置 {x, y}
    var KEY_OPEN = 'loc_open';       // 气泡常显：0=否 1=是
    var KEY_ICON = 'loc_icon';       // 图标皮肤索引
    var KEY_OPACITY = 'loc_opacity'; // 面板背景不透明度 0.2~1
    var KEY_FABSIZE = 'loc_size';    // 悬浮按钮尺寸 40~120
    var KEY_LINKIFY = 'loc_linkify'; // 文本链接自动可点击：0=关 1=开
    var KEY_SITE = 'loc_site';       // 站点规则（JSON 字符串）：{"pattern": mode}
    var KEY_HOTKEY = 'loc_hotkey';   // 快捷键 Alt+Shift+L：0=关 1=开
    var KEY_ALTREV = 'loc_altrev';   // Alt+点击反转：0=关 1=开
    var KEY_MID = 'loc_mid';         // 中键行为：0=尊重浏览器 1=强制后台 2=强制前台
    var KEY_SD = 'loc_sd';           // 超级拖拽：0=关 1=开
    var KEY_SD_OFF = 'loc_sd_off';   // 超级拖拽站点黑名单（JSON 数组，存 hostname）
    var PANEL_ID = 'loc-panel';
    var FAB_ID = 'loc-fab';
    var STYLE_ID = 'loc-style';
    var RULES_ID = 'loc-rules';
    var TOAST_ID = 'loc-toast';
    var SITE_RULE_MAX = 200;         // 规则条数上限，超出按插入顺序淘汰最旧

    var PANEL_W = 168;  // 气泡宽度
    var GAP = 8;        // 气泡与按钮间距
    var DRAG_THRESHOLD = 4; // 点击/拖拽判定阈值
    var FAB_SIZE = 80, FAB_MIN = 40, FAB_MAX = 120; // 当前尺寸与可调范围

    // 悬浮按钮图标皮肤：全部 PNG 均以 base64 内嵌（脚本运行于任意网页，
    // 无法引用本地 file:// 路径；内嵌可保证跨浏览器、跨机器可用）
    
    // 各皮肤名称（用于缩略图悬停提示），与 ICON_SKINS 一一对应
    

    var currentMode = 0;
    var panel = null;
    var fab = null;

    // 面板分区：按气泡方位调整排列顺序
    var titleEl = null;
    var btnsEl = null;
    var skinsEl = null;
    var siteSwitchEl = null;   // 「仅本站生效」开关
    var rulesCountEl = null;   // 「规则 N」按钮
    var linkifySwitchEl = null;

    var popoverOpen = false;   // 气泡显隐，仅由 FAB 点击切换（持久化）
    var lastNormalPos = null;  // 进入全屏前位置快照
    var wasFullscreen = false; // 上一次同步时的浏览器全屏状态
    var webFullscreen = false; // 视频网页全屏（不触发 Fullscreen API，需单独检测）

    // 存储封装：优先 GM API，回退 localStorage
    var storage = {
        get: function (key, def) {
            try {
                if (typeof GM_getValue === 'function') return GM_getValue(key, def);
            } catch (e) {}
            try {
                var v = window.localStorage.getItem(key);
                return v === null ? def : v;
            } catch (e) {
                return def;
            }
        },
        set: function (key, val) {
            try {
                if (typeof GM_setValue === 'function') { GM_setValue(key, val); return; }
            } catch (e) {}
            try {
                window.localStorage.setItem(key, val);
            } catch (e) {}
        }
    };

    // 模式值归一化：兼容数字/字符串，仅返回 0/1/2
    function normalizeMode(v) {
        v = parseInt(v, 10);
        return (v === 1 || v === 2) ? v : 0;
    }

    function loadMode() {
        return normalizeMode(storage.get(KEY_MODE, 0));
    }

    /* ===== 站点级规则：显式开关 + host 通配 =====
       存储为 JSON 字符串，兼容 GM 与 localStorage 两种后端。
       优先级：站点规则 > 全局模式 > 0（不干预）。
       通配写法（协议前缀会被自动剥离，尾部斜杠忽略）：
         example.com            精确 host，任意路径
         *.example.com          含本身与其所有子域，任意路径
         example.com/docs/*     路径段通配
         *://*.example.com/*    完整写法同样支持
       条数上限 SITE_RULE_MAX，超出按插入顺序淘汰最旧。 */

    function loadSiteRules() {
        var raw = storage.get(KEY_SITE, null);
        var obj = null;
        if (typeof raw === 'string' && raw) {
            try { obj = JSON.parse(raw); } catch (e) { obj = null; }
        } else if (raw && typeof raw === 'object') {
            obj = raw; // 兼容直接存对象的旧写入
        }
        var rules = {};
        if (!obj) return rules;
        var keys = Object.keys(obj);
        for (var i = 0; i < keys.length && i < SITE_RULE_MAX; i++) {
            var m = parseInt(obj[keys[i]], 10);
            if (m === 0 || m === 1 || m === 2) rules[keys[i]] = m;
        }
        return rules;
    }

    function saveSiteRules() {
        try { storage.set(KEY_SITE, JSON.stringify(siteRules)); } catch (e) {}
    }

    var siteRules = loadSiteRules();
    var siteScopeOn = false; // 当前页是否已有生效站点规则（由规则推导，不持久化）

    function currentHostname() {
        try { return (location.hostname || '').toLowerCase(); } catch (e) { return ''; }
    }

    function currentPathname() {
        try { return location.pathname || '/'; } catch (e) { return '/'; }
    }

    // 转义正则元字符，* 保留为通配：host 段不跨 /，路径段可跨
    function escapeRuleHost(s) {
        return s.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*');
    }
    function escapeRulePath(s) {
        return s.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
    }

    var ruleReCache = {}; // pattern -> RegExp | false（无效规则）

    function compileSiteRule(pattern) {
        if (ruleReCache.hasOwnProperty(pattern)) return ruleReCache[pattern];
        var re = false;
        try {
            var s = String(pattern).trim().toLowerCase();
            s = s.replace(/^[a-z*]+:\/\//, '');
            s = s.replace(/\/+$/, '');
            if (s) {
                var slash = s.indexOf('/');
                var hostPart = slash === -1 ? s : s.slice(0, slash);
                var pathPart = slash === -1 ? '' : s.slice(slash);
                var hostSrc = hostPart.indexOf('*.') === 0
                    ? '(?:[^/]+\\.)?' + escapeRuleHost(hostPart.slice(2))
                    : escapeRuleHost(hostPart);
                var pathSrc = pathPart
                    ? escapeRulePath(pathPart)
                    : '(?:/.*)?';
                re = new RegExp('^' + hostSrc + pathSrc + '$');
            }
        } catch (e) {
            re = false;
        }
        ruleReCache[pattern] = re;
        return re;
    }

    /* 规则具体程度评分：解决「后加的精确规则永不生效」
       排序优先级（高→低）：精确 host（含路径更优先）> 精确 host > host 通配 > 全通配
       同一档内通配符越少越优先，再按长度与插入顺序兜底 */
    function ruleScore(p) {
        var wild = (p.match(/\*/g) || []).length;
        var hasPath = p.indexOf('/') !== -1;
        var hostExact = p.split('/')[0].indexOf('*') === -1;
        return (hostExact ? 100000 : 0) +
            (hasPath ? 10000 : 0) +
            (1000 - wild * 10) +
            Math.min(p.length, 500);
    }

    var ruleOrder = null; // 按具体程度排序后的 pattern 列表，规则变更时失效

    function invalidateRuleOrder() {
        ruleOrder = null;
    }

    function sortedRuleKeys() {
        if (ruleOrder) return ruleOrder;
        var keys = Object.keys(siteRules);
        var scored = [];
        for (var i = 0; i < keys.length; i++) {
            scored.push({ p: keys[i], s: ruleScore(keys[i]), i: i });
        }
        scored.sort(function (a, b) {
            return b.s - a.s || a.i - b.i; // 分数相同时保持插入顺序
        });
        ruleOrder = [];
        for (var j = 0; j < scored.length; j++) ruleOrder.push(scored[j].p);
        return ruleOrder;
    }

    // 命中则返回 {pattern, mode}，否则 null
    function matchSiteRule() {
        var host = currentHostname();
        if (!host) return null;
        var target = host + currentPathname();
        var keys = sortedRuleKeys();
        for (var i = 0; i < keys.length; i++) {
            var re = compileSiteRule(keys[i]);
            if (!re) continue;
            try {
                if (re.test(target)) {
                    return { pattern: keys[i], mode: siteRules[keys[i]] };
                }
            } catch (e) {}
        }
        return null;
    }

    // 生效模式：站点规则优先，其次全局
    function resolveMode() {
        var hit = matchSiteRule();
        if (hit) return hit.mode;
        return modeSyncActive ? currentMode : loadMode();
    }

    function setSiteRule(pattern, mode) {
        var p = String(pattern).trim();
        if (!p || !compileSiteRule(p)) return false;
        var keys = Object.keys(siteRules);
        if (!siteRules.hasOwnProperty(p) && keys.length >= SITE_RULE_MAX) {
            delete siteRules[keys[0]]; // 淘汰最旧
        }
        siteRules[p] = normalizeMode(mode);
        invalidateRuleOrder();
        saveSiteRules();
        refreshSiteScope();
        return true;
    }

    function removeSiteRule(pattern) {
        if (!siteRules.hasOwnProperty(pattern)) return false;
        delete siteRules[pattern];
        invalidateRuleOrder();
        saveSiteRules();
        refreshSiteScope();
        return true;
    }

    function clearSiteRules() {
        var had = Object.keys(siteRules).length > 0;
        siteRules = {};
        invalidateRuleOrder();
        saveSiteRules();
        if (had) refreshSiteScope();
    }

    // 跨帧/跨标签监听模式与规则变更，使点击路径免读存储
    function enableModeSync() {
        if (typeof GM_addValueChangeListener !== 'function') return false;
        try {
            GM_addValueChangeListener(KEY_MODE, function (name, oldV, newV) {
                currentMode = normalizeMode(newV);
                refreshActiveButtons();
            });
            GM_addValueChangeListener(KEY_SITE, function () {
                siteRules = loadSiteRules();
                invalidateRuleOrder();
                refreshSiteScope();
                refreshActiveButtons();
            });
            return true;
        } catch (e) {
            return false;
        }
    }

    var modeSyncActive = false; // 是否已启用跨帧监听

    currentMode = loadMode();

    var currentIcon = parseInt(storage.get(KEY_ICON, 0), 10);
    if (!(currentIcon >= 0 && currentIcon < ICON_SKINS.length)) currentIcon = 0;

    // 气泡显隐；旧版本键 loc_pinned 惰性回读
    var openRaw = storage.get(KEY_OPEN, null);
    if (openRaw === null) openRaw = storage.get('loc_pinned', 0);
    popoverOpen = parseInt(openRaw, 10) === 1;

    var bgAlpha = parseFloat(storage.get(KEY_OPACITY, 1));
    if (!(bgAlpha >= 0.2 && bgAlpha <= 1)) bgAlpha = 1;

    var savedFabSize = parseInt(storage.get(KEY_FABSIZE, FAB_SIZE), 10);
    if (!(savedFabSize >= FAB_MIN && savedFabSize <= FAB_MAX)) savedFabSize = FAB_SIZE;

    // 文本链接自动可点击（默认关闭，降低对陌生站点的影响面）
    var linkifyEnabled = parseInt(storage.get(KEY_LINKIFY, 0), 10) === 1;

    // 快捷键（默认开）、Alt 点击反转（默认关）、中键行为（默认尊重浏览器）
    var hotkeyOn = parseInt(storage.get(KEY_HOTKEY, 1), 10) === 1;
    var altReverse = parseInt(storage.get(KEY_ALTREV, 0), 10) === 1;
    var midMode = parseInt(storage.get(KEY_MID, 0), 10);
    if (!(midMode >= 0 && midMode <= 2)) midMode = 0;

    var MODE_LABELS = ['无', '新窗并切换', '新窗不切换'];
    var MID_LABELS = ['尊重浏览器', '强制后台新窗', '强制前台新窗'];

    // 超级拖拽（默认关闭：多数人用不到，强开会干扰"拖链接到书签栏"的原生行为）
    var superDragOn = parseInt(storage.get(KEY_SD, 0), 10) === 1;
    var sdOffSites = loadSdOffSites();

    /* ===== 与“漫画织机 Comic Looms”的兼容 =====
       漫画织机同样全局注入(匹配所有 http/https 页面)，由其内部各站点适配器的
       workURLs 正则匹配当前地址决定是否生效；生效后会在 body 元素之后的兄弟位置
       挂载 #ehvp-base（内含 .ehvp-root 阅读界面），由它接管页面的阅读与翻页交互。
       为避免功能冲突与重复拦截，本脚本在漫画织机生效的页面上整体让行：
       1) 静态排除：内置其 v4.16.1 全部站点适配器的默认 workURLs 正则
          （照抄源码便于日后对照更新），覆盖其界面挂载前(约300ms)的窗口期；
       2) 动态识别：检测到 #ehvp-base 即视为生效，可覆盖用户在漫画织机中
          自定义的生效正则及未来版本新增站点，此时立即停用 Linkify；
       3) 漫画织机仅在顶层窗口运行，iframe 中不受静态排除影响。 */
    var COMIC_LOOMS_BASE_ID = 'ehvp-base';
    var COMIC_LOOMS_WORK_URLS = [
        /(18|jm)comic.*?\/album\/\d+/,                                            // 禁漫
        /jm18c-.*?\/album\/\d+/,
        /comic18j-codi.net\/album\/\d+/,
        /3hentai.net\/d\/\d+$/,                                                   // 3Hentai
        /akuma.moe\/g\/\w+\/?$/,                                                  // Akuma.moe
        /arca.live\/b\/\w*\/\d+/,                                                 // Arcalive
        /artstation.com\/[-\w]+(\/albums\/\d+)?$/,                                // Art Station
        /asmhentai.com\/g\/\d+\/?$/,                                              // AsmHentai
        /colamanga.com\/manga-\w*\/?$/,                                           // colamanga
        /e621.net\/((posts|favorites)(?!\/)|$)/,                                  // e621
        /rule34.xxx\/index.php\?page=(post&s=list|favorites&s=view)/,             // rule34
        /rule34.us\/index.php\?r=posts\/index/,                                   // rule34.US
        /rule34.us\/index.php\?r=favorites\/view/,
        /gelbooru.com\/index.php\?page=post&s=list/,                              // gelbooru
        /danbooru.donmai.us\/(posts(?!\/)|$)/,                                    // danbooru
        /booru.allthefallen.moe\/(posts(?!\/)|$)/,                                // AllTheFallen
        /douban.com\/people\/[^\/]+\/photos/,                                     // 豆瓣相册
        /eahentai.com\/a\/\d+\/?$/,                                               // eahentai
        /e[-x]hentai(.*)?.(org|onion)\/g\/\w+/,                                   // e-hentai
        /github.com\/MapoMagpie\/comic-looms$/,                                   // Github 项目页
        /hanime1.me\/comic\/\d+\/?$/,                                             // hanime1.me
        /hdoujin.org\/g\/\d+\/\w+$/,                                              // hdoujin
        /hentainexus.com\/view\/\d+/,                                             // hentainexus
        /hentaizap.com\/gallery\/\w+\/?/,                                         // HentaiZap
        /hitomi.la\/(?!reader)\w+\/.*\d+\.html/,                                  // hitomi
        /imhentai.xxx\/gallery\/\d+\//,                                           // im-hentai
        /instagram.com\/(?!(home|explore|direct|reels|stories))\w+/,              // Instagram
        /jandan.net\/(pic|ooxx|top)/,                                             // 煎蛋网
        /komiic.com\/comic\/\d+\/?$/,                                             // komiic.com
        /konachan.com\/post(?!\/show\/.*)/,                                       // konachan
        /kone\.gg\/s\/[\w-]+\/[\w-]+/,                                            // Kone
        /kuaikanmanhua.com\/web\/topic\/\d+\//,                                   // 快看漫画
        /(mangacopy|copymanga|copy4000).*?\/comic\/[^\/]*\/?$/,                   // 拷贝漫画
        /mangadex.org\/title\/[^\/]+\//,                                          // MangaDex
        /manhuagui.com\/comic\/\d+\/?$/,                                          // 漫画柜
        /mh160mh.com\/kanmanhua\/\w+\/$/,                                         // 漫画160
        /.*:41021/,                                                               // Mini Serve
        /mycomic.com\/(\w+\/)?comics\/\d+(#.*)?$/,                                // My Comic
        /nhentai.net\/g\/\d+\/?$/,                                                // nhentai
        /nhentai.xxx\/g\/\d+\/?$/,                                                // nhentai.xxx
        /(niyaniya.moe|shupogaki.moe|hoshino.one)\/(g|reader)\/\d+\/\w+/,         // niyaniya.moe
        /pawchive.pw\/\w+\/user\/\w+(\/post\/\w+)?(\?\w=.*)?$/,                   // pawchive
        /pinterest\.[^/]+\/?([?#].*)?$/,                                          // Pinterest
        /pinterest\.[^/]+\/search\/pins\/.*[?&]q=/,
        /pinterest\.[^/]+\/pin\/\d+/,
        /pixiv.net\/(\w*\/|illustration)?(artworks\/.*|users\/.*|$)/,             // Pixiv
        /rokuhentai.com\/\w+$/,                                                   // rokuhentai
        /se8.us\/index.php\/comic\/[^/]*$/,                                       // 韩漫库
        /seqingman.com\/series\/[^/]*$/,                                          // 色情漫
        /steamcommunity.com\/id\/[^/]+\/screenshots.*/,                           // Steam Screenshots
        /(\/x|twitter).com\/(?!(explore|notifications|messages|jobs|lists)$|i\/(?!list)|search\?)\w+/, // Twitter | X
        /(wnacg.(com|ru)|wn\d{2}.(cc|ru))\/photos-(index|slide)/,                 // 绅士漫画
        /yabai.si\/g\/\w+\/?$/,                                                   // Yabai.si
        /yande.re\/post(?!\/show\/.*)/,                                           // yande.re
        /ykmh.net\/manhua\/\w+\/?$/                                               // 优酷漫画
    ];

    var comicLoomsCheckedUrl = null; // 静态正则判定结果按地址缓存，SPA 跳转自动失效
    var comicLoomsUrlMatched = false;

    // 漫画织机是否在当前页面生效：其界面已挂载，或（顶层窗口时）地址命中默认正则
    function isComicLoomsActive() {
        try {
            if (document.getElementById(COMIC_LOOMS_BASE_ID)) return true;
        } catch (e) {}
        if (window.top !== window.self) return false;
        var url = location.href;
        if (url !== comicLoomsCheckedUrl) {
            comicLoomsCheckedUrl = url;
            comicLoomsUrlMatched = false;
            for (var i = 0; i < COMIC_LOOMS_WORK_URLS.length; i++) {
                try {
                    if (COMIC_LOOMS_WORK_URLS[i].test(url)) {
                        comicLoomsUrlMatched = true;
                        break;
                    }
                } catch (e) {}
            }
        }
        return comicLoomsUrlMatched;
    }

    /* 链接拦截：document 捕获阶段单监听器，SPA 动态加载的链接同样生效 */
    var SPECIAL_PROTOCOL_RE =
        /^(javascript|mailto|tel|sms|data|about|blob|view-source|chrome|chrome-extension|moz-extension|ms-browser-extension|file):/i;

    // 从事件路径找 <a>；无 composedPath 时回退 closest
    function findAnchor(path, target) {
        if (path) {
            for (var i = 0; i < path.length; i++) {
                var n = path[i];
                if (n.nodeType === 1 && n.tagName && n.tagName.toLowerCase() === 'a') return n;
            }
            return null;
        }
        return target && target.closest ? target.closest('a') : null;
    }

    // 真实地址：兼容 SVG <a> 的 href.baseVal
    function getAnchorUrl(a) {
        var raw = a.getAttribute('href');
        if (raw === null || raw === '') return '';
        if (typeof a.href === 'string') return a.href;
        if (a.href && typeof a.href.baseVal === 'string') return a.href.baseVal;
        return raw;
    }

    function shouldSkip(a, url) {
        var rawAttr = a.getAttribute('href');
        if (rawAttr === null) return true;
        // 空 href / 页内锚点不拦截
        if (rawAttr === '' || rawAttr.replace(/\s/g, '') === '' || rawAttr.charAt(0) === '#') return true;
        if (SPECIAL_PROTOCOL_RE.test(url)) return true;
        if (a.hasAttribute && a.hasAttribute('download')) return true;
        return false;
    }

    function handleLinkClick(e) {
        try {
            if (sdSuppressClick) {                                // 超级拖拽刚结束，抑制紧随的 click
                sdSuppressClick = false;
                e.preventDefault();
                e.stopPropagation();
                return;
            }
            var isMid = e.button === 1;                           // 中键可配置，见 KEY_MID
            if (!isMid && e.button !== 0) return;                 // 其余按键完全不干预
            if (e.defaultPrevented) return;                       // 站点已自行处理
            if (isComicLoomsActive()) return;                     // 漫画织机生效页面：整体让行，不做任何拦截

            var path = typeof e.composedPath === 'function' ? e.composedPath() : null;
            var a = findAnchor(path, e.target);
            if (!a) return;
            if (a.hasAttribute && a.hasAttribute('data-loc-self')) return; // 脚本合成的锚点
            if (a.closest && a.closest('#' + PANEL_ID + ',#' + FAB_ID + ',#' + RULES_ID)) return;

            var url = getAnchorUrl(a);
            if (!url || shouldSkip(a, url)) return;

            // 中键：默认尊重浏览器，配置后才接管
            if (isMid) {
                if (midMode === 0) return;
                e.preventDefault();
                e.stopPropagation();
                openLink(url, midMode === 2);
                return;
            }

            if (e.ctrlKey || e.metaKey || e.shiftKey) return;     // 其余修饰键一律尊重默认
            if (e.altKey && !altReverse) return;                  // 未开启反转时 Alt 让行

            var mode = resolveMode();

            // Alt+点击反转：无 → 前台新窗；前台新窗/后台新窗 → 当前页直达
            if (e.altKey && altReverse) {
                e.preventDefault();
                e.stopPropagation();
                if (mode === 1) openSamePage(url);
                else openLink(url, true);
                return;
            }

            if (mode === 0) return;

            e.preventDefault();
            e.stopPropagation();
            openLink(url, mode === 1);
        } catch (err) {
            try { console.warn('[链接打开方式控制器] 点击处理异常:', err); } catch (x) {}
        }
    }

    /* 新标签打开统一入口：active 控制是否切换到新标签 */
    function openLink(url, active) {
        // 首选 GM_openInTab：前后台语义由扩展保证
        if (typeof GM_openInTab === 'function') {
            try {
                GM_openInTab(url, {
                    active: active,
                    setParent: true,
                    noopener: true,
                    insert: true
                });
                return;
            } catch (e) {}
        }

        if (active) {
            // 不能带 noopener 特性串：window.open 会返回 null 被误判拦截（曾导致重复开两个标签）
            var w = null;
            try {
                w = window.open(url, '_blank');
            } catch (e) {}
            if (w) {
                try { w.opener = null; } catch (e) {}
            } else {
                dispatchAnchor(url, false);
            }
        } else {
            dispatchAnchor(url, true);
        }
    }

    // 当前页直达（Alt 反转的目标）：不走新窗，直接导航
    function openSamePage(url) {
        try { location.assign(url); } catch (e) {
            try { location.href = url; } catch (x) {}
        }
    }

    // 合成锚点兜底：挂入文档、data-loc-self 防拦截器递归；background 带修饰键模拟 Ctrl+点击
    function dispatchAnchor(url, background) {
        var a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.setAttribute('data-loc-self', '1');
        document.body.appendChild(a);

        var ev;
        try {
            ev = new MouseEvent('click', {
                view: window,
                bubbles: true,
                cancelable: true,
                ctrlKey: !!background,
                metaKey: !!background
            });
        } catch (e) {
            // 极旧内核兜底
            ev = document.createEvent('MouseEvents');
            ev.initMouseEvent('click', true, true, window, 0,
                0, 0, 0, 0, !!background, false, false, false, 0, null);
        }

        a.dispatchEvent(ev);
        if (a.parentNode) a.parentNode.removeChild(a);
    }

    function injectStyles() {
        if (document.getElementById(STYLE_ID)) return;
        var css = '' +
            '#' + PANEL_ID + '{' +
            'position:fixed;' +
            'width:' + PANEL_W + 'px;' +
            'left:0;top:0;' +
            'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;' +
            'color:#333;' +
            'background:rgba(255,255,255,var(--loc-alpha,1));' +
            'border:1px solid rgba(0,0,0,.09);' +
            'border-radius:10px;' +
            'box-shadow:0 8px 28px rgba(0,0,0,.20),0 1px 4px rgba(0,0,0,.10);' +
            'max-height:calc(100vh - 16px);' +
            'overflow-x:hidden;overflow-y:auto;' +
            '-webkit-user-select:none;user-select:none;' +
            'box-sizing:border-box;' +
            'transform-origin:bottom right;' +
            'opacity:0;' +
            'transform:scale(.9);' +
            'visibility:hidden;' +
            'pointer-events:none;' +
            'transition:opacity .18s ease,' +
            'transform .2s cubic-bezier(.2,.9,.3,1.2),' +
            'visibility 0s linear .2s;' +
            '}' +
            '#' + PANEL_ID + '.loc-open{' +
            'opacity:1;' +
            'transform:scale(1);' +
            'visibility:visible;' +
            'pointer-events:auto;' +
            'transition:opacity .18s ease,' +
            'transform .22s cubic-bezier(.2,.9,.3,1.2),' +
            'visibility 0s;' +
            '}' +
            '#' + PANEL_ID + ' .loc-title{' +
            'padding:5px 10px;' +
            'font-size:11px;font-weight:normal;color:#80868b;' +
            'background:linear-gradient(' +
            'rgba(255,255,255,var(--loc-alpha,1)),' +
            'rgba(241,243,245,var(--loc-alpha,1)));' +
            'border-bottom:1px solid rgba(0,0,0,.06);' +
            '}' +
            '#' + PANEL_ID + ' .loc-btns{display:flex;flex-direction:row;gap:6px;padding:7px;}' +
            '#' + PANEL_ID + ' .loc-btns button{' +
            'flex:1 1 0;min-width:0;' +
            'height:40px;' +
            'margin:0;padding:0;' +
            'box-sizing:border-box;' +
            'display:flex;align-items:center;justify-content:center;' +
            'font:inherit;font-size:11px;line-height:1.25;' +
            'white-space:pre-line;' +
            'color:#80868b;text-align:center;' +
            'background:rgba(255,255,255,var(--loc-alpha,1));border:1px solid #dadce0;border-radius:6px;' +
            'cursor:pointer;-webkit-appearance:none;appearance:none;' +
            'transition:background-color .12s ease,border-color .12s ease,color .12s ease,transform .08s ease,box-shadow .12s ease;' +
            '}' +
            '#' + PANEL_ID + ' .loc-btns button:hover{' +
            'border-color:#5a95ff;color:#2563eb;background:#f4f8ff;' +
            '}' +
            '#' + PANEL_ID + ' .loc-btns button:active{transform:scale(.95);}' +
            '#' + PANEL_ID + ' .loc-btns button.loc-active,' +
            '#' + PANEL_ID + ' .loc-btns button.loc-active:hover{' +
            'color:#fff;' +
            'background:linear-gradient(#5b96ff,#3b7bf0);' +
            'border-color:#3b7bf0;' +
            'box-shadow:0 1px 3px rgba(59,123,240,.45);' +
            '}' +
            '#' + FAB_ID + '{' +
            'position:fixed;right:16px;bottom:16px;' +
            'width:' + FAB_SIZE + 'px;height:' + FAB_SIZE + 'px;padding:0;margin:0;' +
            'display:flex;align-items:center;justify-content:center;' +
            'background:transparent;' +
            'border:none;' +
            'cursor:grab;' +
            'touch-action:none;' +
            '-webkit-appearance:none;appearance:none;' +
            'transition:transform .15s ease;' +
            '}' +
            '#' + FAB_ID + ' img{' +
            'width:100%;height:100%;display:block;' +
            'object-fit:contain;' +
            'filter:drop-shadow(0 3px 5px rgba(0,0,0,.35));' +
            '-webkit-user-drag:none;' +
            'user-select:none;-webkit-user-select:none;' +
            'pointer-events:none;' +
            'transition:filter .15s ease;' +
            '}' +
            '#' + FAB_ID + ':hover{' +
            'transform:scale(1.1);' +
            '}' +
            '#' + FAB_ID + ':hover img{' +
            'filter:drop-shadow(0 6px 9px rgba(0,0,0,.4));' +
            '}' +
            '#' + FAB_ID + ':active{transform:scale(.9);}' +
            '#' + FAB_ID + '.loc-grabbing,' +
            '#' + FAB_ID + '.loc-grabbing:hover,' +
            '#' + FAB_ID + '.loc-grabbing:active{' +
            'cursor:grabbing;' +
            'transform:none;' +
            'transition:none;' +
            '}' +
            '#' + FAB_ID + '.loc-grabbing img,' +
            '#' + FAB_ID + '.loc-grabbing:hover img{transition:none;}' +
            '#' + FAB_ID + '.loc-on img{' +
            'filter:drop-shadow(0 0 5px rgba(91,150,255,.95))' +
            'drop-shadow(0 0 2px rgba(59,123,240,.9))' +
            'drop-shadow(0 3px 5px rgba(0,0,0,.35));' +
            '}' +
            '#' + PANEL_ID + ' .loc-skins{' +
            'border-top:1px solid rgba(0,0,0,.08);padding:5px 7px 7px;' +
            '}' +
            '#' + PANEL_ID + ' .loc-skins-label{' +
            'font-size:11px;color:#80868b;padding:0 2px 4px;' +
            '}' +
            '#' + PANEL_ID + ' .loc-skins-row{' +
            'display:flex;flex-wrap:wrap;gap:6px;justify-content:center;' +
            'max-height:164px;overflow-y:auto;' +
            '}' +
            '#' + PANEL_ID + ' .loc-skin{' +
            'width:36px;height:36px;padding:2px;margin:0;' +
            'border:1px solid #dadce0;border-radius:8px;' +
            'background:rgba(255,255,255,var(--loc-alpha,1));' +
            'cursor:pointer;-webkit-appearance:none;appearance:none;' +
            'display:flex;align-items:center;justify-content:center;' +
            'transition:border-color .12s ease,box-shadow .12s ease,transform .08s ease;' +
            '}' +
            '#' + PANEL_ID + ' .loc-skin img{' +
            'width:100%;height:100%;display:block;object-fit:contain;' +
            'pointer-events:none;-webkit-user-drag:none;' +
            '}' +
            '#' + PANEL_ID + ' .loc-skin:hover{border-color:#5a95ff;}' +
            '#' + PANEL_ID + ' .loc-skin:active{transform:scale(.92);}' +
            '#' + PANEL_ID + ' .loc-skin.loc-skin-on{' +
            'border-color:#3b7bf0;box-shadow:0 0 0 2px rgba(59,123,240,.3);' +
            '}' +
            '#' + PANEL_ID + ' .loc-opacity{' +
            'display:flex;align-items:center;gap:6px;padding-top:7px;' +
            '}' +
            '#' + PANEL_ID + ' .loc-opacity-label{' +
            'display:flex;align-items:center;justify-content:flex-start;gap:3px;' +
            'width:52px;flex-shrink:0;' +
            'font-size:11px;color:#80868b;white-space:nowrap;' +
            '}' +
            '#' + PANEL_ID + ' .loc-opacity-range{' +
            'flex:1;min-width:0;margin:0;height:14px;cursor:pointer;' +
            'accent-color:#3b7bf0;' +
            '}' +
            '#' + PANEL_ID + ' .loc-size-value{color:#80868b;}' +
            '#' + PANEL_ID + '.loc-skins-top .loc-skins{' +
            'border-top:none;border-bottom:1px solid rgba(0,0,0,.08);' +
            'padding:7px;' +
            '}' +
            '#' + PANEL_ID + ' .loc-linkify{' +
            'display:flex;align-items:center;gap:6px;padding-top:7px;' +
            '}' +
            '#' + PANEL_ID + ' .loc-linkify-label{' +
            'font-size:11px;color:#80868b;white-space:nowrap;' +
            '}' +
            '#' + PANEL_ID + ' .loc-switch{' +
            'position:relative;margin-left:auto;' +
            'width:34px;height:18px;padding:0;' +
            'border:1px solid #dadce0;border-radius:10px;' +
            'background:#e8eaed;cursor:pointer;flex-shrink:0;' +
            '-webkit-appearance:none;appearance:none;' +
            'transition:background-color .15s ease,border-color .15s ease;' +
            '}' +
            '#' + PANEL_ID + ' .loc-switch span{' +
            'position:absolute;top:1px;left:1px;' +
            'width:14px;height:14px;border-radius:50%;' +
            'background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.3);' +
            'transition:left .15s ease;' +
            '}' +
            '#' + PANEL_ID + ' .loc-switch.loc-switch-on{' +
            'background:#3b7bf0;border-color:#3b7bf0;' +
            '}' +
            '#' + PANEL_ID + ' .loc-switch.loc-switch-on span{left:17px;}' +
            // 底部工具行：导出 / 导入 / 规则
            '#' + PANEL_ID + ' .loc-tools{' +
            'display:flex;align-items:center;gap:6px;' +
            'margin-top:8px;padding-top:8px;' +
            'border-top:1px solid rgba(0,0,0,.06);' +
            '}' +
            '#' + PANEL_ID + ' .loc-mini{' +
            'flex:1 1 0;min-width:0;margin:0;padding:0 4px;height:24px;' +
            'font:inherit;font-size:11px;line-height:22px;white-space:nowrap;' +
            'color:#5f6368;background:rgba(255,255,255,var(--loc-alpha,1));' +
            'border:1px solid #dadce0;border-radius:6px;cursor:pointer;' +
            '-webkit-appearance:none;appearance:none;' +
            'overflow:hidden;text-overflow:ellipsis;' +
            'transition:background-color .12s ease,border-color .12s ease,color .12s ease;' +
            '}' +
            '#' + PANEL_ID + ' .loc-mini:hover{' +
            'border-color:#5a95ff;color:#2563eb;background:#f4f8ff;' +
            '}' +
            '#' + PANEL_ID + ' .loc-mini:active{transform:scale(.96);}' +
            '#' + RULES_ID + '{' +
            'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);' +
            'width:300px;max-width:calc(100vw - 24px);max-height:calc(100vh - 60px);' +
            'box-sizing:border-box;padding:10px;' +
            'display:flex;flex-direction:column;gap:8px;' +
            'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;' +
            'font-size:12px;color:#333;' +
            'background:#fff;border:1px solid rgba(0,0,0,.1);border-radius:12px;' +
            'box-shadow:0 12px 40px rgba(0,0,0,.28);' +
            'z-index:2147483647;' +
            '}' +
            '#' + RULES_ID + ' .loc-m-title{' +
            'font-size:12px;font-weight:normal;color:#202124;' +
            '}' +
            '#' + RULES_ID + ' .loc-m-hint{' +
            'font-size:11px;color:#80868b;line-height:1.6;' +
            '}' +
            '#' + RULES_ID + ' .loc-m-list{' +
            'flex:1 1 auto;overflow-y:auto;max-height:210px;' +
            'border:1px solid rgba(0,0,0,.07);border-radius:8px;background:#fafbfc;' +
            '}' +
            '#' + RULES_ID + ' .loc-m-empty{' +
            'padding:14px 8px;text-align:center;color:#9aa0a6;font-size:11px;' +
            '}' +
            '#' + RULES_ID + ' .loc-m-item{' +
            'display:flex;align-items:center;gap:6px;padding:6px 8px;' +
            'border-bottom:1px solid rgba(0,0,0,.05);' +
            '}' +
            '#' + RULES_ID + ' .loc-m-item:last-child{border-bottom:none;}' +
            '#' + RULES_ID + ' .loc-m-pat{' +
            'flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;' +
            'white-space:nowrap;font-family:monospace;font-size:11px;color:#3c4043;' +
            '}' +
            '#' + RULES_ID + ' .loc-m-mode{' +
            'flex:0 0 auto;font-size:10px;color:#1a56db;background:#e8f0fe;' +
            'border-radius:4px;padding:1px 5px;white-space:nowrap;' +
            '}' +
            '#' + RULES_ID + ' .loc-m-del{' +
            'flex:0 0 auto;width:20px;height:20px;padding:0;margin:0;' +
            'border:1px solid #dadce0;border-radius:4px;background:#fff;' +
            'color:#5f6368;font-size:12px;line-height:1;cursor:pointer;' +
            '}' +
            '#' + RULES_ID + ' .loc-m-del:hover{border-color:#e8710a;color:#e8710a;}' +
            '#' + RULES_ID + ' .loc-m-add{display:flex;gap:6px;}' +
            '#' + RULES_ID + ' .loc-m-input{' +
            'flex:1 1 auto;min-width:0;height:26px;box-sizing:border-box;padding:0 8px;' +
            'font:inherit;font-size:11px;border:1px solid #dadce0;border-radius:6px;' +
            'background:#fff;color:#333;' +
            '}' +
            '#' + RULES_ID + ' .loc-m-input:focus{outline:none;border-color:#3b7bf0;}' +
            '#' + RULES_ID + ' select{' +
            'height:26px;font:inherit;font-size:11px;border:1px solid #dadce0;' +
            'border-radius:6px;background:#fff;color:#333;padding:0 4px;' +
            '}' +
            '#' + RULES_ID + ' textarea{' +
            'width:100%;box-sizing:border-box;height:150px;resize:vertical;padding:8px;' +
            'font-family:monospace;font-size:11px;line-height:1.5;' +
            'border:1px solid #dadce0;border-radius:8px;background:#fafbfc;color:#333;' +
            '}' +
            '#' + RULES_ID + ' .loc-m-foot{display:flex;gap:6px;justify-content:flex-end;}' +
            '#' + TOAST_ID + '{' +
            'position:fixed;left:50%;bottom:36px;transform:translateX(-50%);' +
            'padding:6px 12px;border-radius:14px;' +
            'background:rgba(32,33,36,.92);color:#fff;' +
            'font:12px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;' +
            'z-index:2147483647;pointer-events:none;' +
            'opacity:0;transition:opacity .18s ease;' +
            '}' +
            '#' + TOAST_ID + '.loc-toast-on{opacity:1;}' +
            '#' + FAB_ID + '{transition:transform .15s ease,opacity .35s ease;}' +
            '#' + FAB_ID + '.loc-fab-idle{opacity:.55;}' +
            '#' + FAB_ID + '.loc-fab-idle:hover,' +
            '#' + FAB_ID + '.loc-grabbing{opacity:1;}' +
            '#loc-drag-hint{' +
            'position:fixed;transform:translate(-50%,0);' +
            'padding:4px 10px;border-radius:12px;' +
            'background:rgba(32,33,36,.92);color:#fff;white-space:nowrap;' +
            'font:12px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;' +
            'z-index:2147483647;pointer-events:none;' +
            'opacity:0;transition:opacity .12s ease;' +
            '}' +
            '#loc-drag-hint.loc-drag-hint-on{opacity:1;}' +
            '.loc-linkified{' +
            'color:inherit !important;' +
            'text-decoration:underline;text-decoration-color:rgba(59,123,240,.5);' +
            'text-underline-offset:2px;cursor:pointer;word-break:break-all;' +
            '}' +
            '#' + PANEL_ID + '.loc-translucent{' +
            '-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);' +
            '}' +
            '#' + PANEL_ID + '.loc-fs-hidden,' +
            '#' + FAB_ID + '.loc-fs-hidden{display:none !important;}';
        var style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = css;
        document.head.appendChild(style);
    }

    function buildPanel() {
        panel = document.createElement('div');
        panel.id = PANEL_ID;
        panel.style.zIndex = '2147483647';

        var title = document.createElement('div');
        title.className = 'loc-title';
        title.textContent = '链接打开方式';
        titleEl = title;

        var btnsWrap = document.createElement('div');
        btnsWrap.className = 'loc-btns';
        btnsEl = btnsWrap;
        var options = [
            { mode: 0, label: '无', desc: '不干预，保持浏览器默认行为' },
            { mode: 1, label: '新窗\n并切换', desc: '打开新窗并切换到该窗口' },
            { mode: 2, label: '新窗\n不切换', desc: '后台打开新窗，不切换窗口' }
        ];
        for (var i = 0; i < options.length; i++) {
            (function (opt) {
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.setAttribute('data-mode', String(opt.mode));
                btn.textContent = opt.label;
                btn.title = opt.desc;
                btn.addEventListener('click', function () {
                    applyMode(opt.mode);
                });
                btnsWrap.appendChild(btn);
            })(options[i]);
        }

        panel.appendChild(title);
        panel.appendChild(btnsWrap);

        var skinsWrap = document.createElement('div');
        skinsWrap.className = 'loc-skins';
        skinsEl = skinsWrap;
        var skinsLabel = document.createElement('div');
        skinsLabel.className = 'loc-skins-label';
        skinsLabel.textContent = '图标';
        var skinsRow = document.createElement('div');
        skinsRow.className = 'loc-skins-row';
        for (var si = 0; si < ICON_SKINS.length; si++) {
            (function (idx) {
                var skinBtn = document.createElement('button');
                skinBtn.type = 'button';
                skinBtn.className = 'loc-skin';
                skinBtn.setAttribute('data-icon', String(idx));
                skinBtn.title = ICON_NAMES[idx] || ('图标 ' + (idx + 1));
                var skinImg = document.createElement('img');
                skinImg.src = ICON_SKINS[idx];
                skinImg.alt = '';
                skinImg.draggable = false;
                skinBtn.appendChild(skinImg);
                skinBtn.addEventListener('click', function () {
                    currentIcon = idx;
                    storage.set(KEY_ICON, idx);
                    var fabImg = fab.querySelector('img'); // 仅换图，位置与交互状态全部保留
                    if (fabImg) fabImg.src = ICON_SKINS[idx];
                    refreshActiveSkins();
                });
                skinsRow.appendChild(skinBtn);
            })(si);
        }
        skinsWrap.appendChild(skinsLabel);
        skinsWrap.appendChild(skinsRow);

        // 背景透明滑条
        var opWrap = document.createElement('div');
        opWrap.className = 'loc-opacity';
        var opLabel = document.createElement('span');
        opLabel.className = 'loc-opacity-label';
        opLabel.textContent = '背景透明';
        var opRange = document.createElement('input');
        opRange.type = 'range';
        opRange.className = 'loc-opacity-range';
        opRange.min = '0.2';
        opRange.max = '1';
        opRange.step = '0.05';
        opRange.value = String(bgAlpha);
        opRange.title = '调整气泡面板背景不透明度';
        opRange.addEventListener('input', function () {
            applyAlpha(parseFloat(opRange.value));
        });
        opRange.addEventListener('change', function () {
            storage.set(KEY_OPACITY, parseFloat(opRange.value));
        });
        opWrap.appendChild(opLabel);
        opWrap.appendChild(opRange);
        skinsWrap.appendChild(opWrap);

        // 尺寸滑条：拖动中气泡锁定不动，松手后重定位一次
        var sizeWrap = document.createElement('div');
        sizeWrap.className = 'loc-opacity';
        var sizeLabel = document.createElement('span');
        sizeLabel.className = 'loc-opacity-label';
        var sizeLabelText = document.createElement('span');
        sizeLabelText.textContent = '尺寸';
        var sizeValue = document.createElement('span');
        sizeValue.className = 'loc-size-value';
        sizeValue.textContent = FAB_SIZE;
        sizeLabel.appendChild(sizeLabelText);
        sizeLabel.appendChild(sizeValue);
        var sizeRange = document.createElement('input');
        sizeRange.type = 'range';
        sizeRange.className = 'loc-opacity-range loc-size-range';
        sizeRange.min = String(FAB_MIN);
        sizeRange.max = String(FAB_MAX);
        sizeRange.step = '2';
        sizeRange.value = String(FAB_SIZE);
        sizeRange.title = '调整悬浮按钮显示尺寸';
        sizeRange.addEventListener('input', function () {
            applyFabSize(parseInt(sizeRange.value, 10), false, true);
        });
        sizeRange.addEventListener('change', function () {
            var s = parseInt(sizeRange.value, 10);
            storage.set(KEY_FABSIZE, s);
            applyFabSize(s, false, false);
        });
        sizeWrap.appendChild(sizeLabel);
        sizeWrap.appendChild(sizeRange);
        skinsWrap.appendChild(sizeWrap);

        // 文本链接自动可点击开关：开启后立即首扫，关闭后停用监测
        var lfWrap = document.createElement('div');
        lfWrap.className = 'loc-linkify';
        var lfLabel = document.createElement('span');
        lfLabel.className = 'loc-linkify-label';
        lfLabel.textContent = '文本链接可点击';
        var lfSwitch = document.createElement('button');
        lfSwitch.type = 'button';
        lfSwitch.className = 'loc-switch' + (linkifyEnabled ? ' loc-switch-on' : '');
        lfSwitch.title = '自动识别网页中的纯文本网址并转为可点击链接';
        lfSwitch.setAttribute('aria-pressed', String(linkifyEnabled));
        var lfKnob = document.createElement('span');
        lfSwitch.appendChild(lfKnob);
        linkifySwitchEl = lfSwitch;
        lfSwitch.addEventListener('click', function () {
            if (!linkifyEnabled && isComicLoomsActive()) {
                // 漫画织机生效页面保持让行，开关不生效
                lfSwitch.title = '漫画织机(Comic Looms)生效的页面暂不启用';
                return;
            }
            linkifyEnabled = !linkifyEnabled;
            storage.set(KEY_LINKIFY, linkifyEnabled ? 1 : 0);
            lfSwitch.classList.toggle('loc-switch-on', linkifyEnabled);
            lfSwitch.setAttribute('aria-pressed', String(linkifyEnabled));
            if (linkifyEnabled) enableLinkify(); else disableLinkify();
        });
        lfWrap.appendChild(lfLabel);
        lfWrap.appendChild(lfSwitch);
        skinsWrap.appendChild(lfWrap);

        // 站点级规则：显式开关。开启后模式按钮只写入当前站点规则
        var siteWrap = document.createElement('div');
        siteWrap.className = 'loc-linkify';
        var siteLabel = document.createElement('span');
        siteLabel.className = 'loc-linkify-label';
        siteLabel.textContent = '仅本站生效';
        var siteSwitch = document.createElement('button');
        siteSwitch.type = 'button';
        siteSwitch.className = 'loc-switch';
        siteSwitch.setAttribute('aria-pressed', 'false');
        siteSwitch.appendChild(document.createElement('span'));
        siteSwitch.addEventListener('click', toggleSiteScope);
        siteWrap.appendChild(siteLabel);
        siteWrap.appendChild(siteSwitch);
        skinsWrap.appendChild(siteWrap);
        siteSwitchEl = siteSwitch;

        // 底部工具：导出 / 导入 / 规则
        var tools = document.createElement('div');
        tools.className = 'loc-tools';
        var btnExport = miniBtn('导出', function () { openIoPanel('export'); });
        btnExport.title = '导出全部设置（JSON，优先复制到剪贴板）';
        var btnImport = miniBtn('导入', function () { openIoPanel('import'); });
        btnImport.title = '粘贴 JSON 恢复设置';
        var btnRules = miniBtn('规则', openRulesPanel);
        btnRules.title = '管理站点规则（支持 host 通配）';
        rulesCountEl = btnRules;
        tools.appendChild(btnExport);
        tools.appendChild(btnImport);
        tools.appendChild(btnRules);
        skinsWrap.appendChild(tools);

        panel.appendChild(skinsWrap);
        document.body.appendChild(panel);

        refreshActiveButtons();
        refreshActiveSkins();
        applyAlpha(bgAlpha);
        refreshSiteScope();
    }

    function miniBtn(text, fn) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'loc-mini';
        b.textContent = text;
        b.addEventListener('click', fn);
        return b;
    }

    function applyAlpha(a) {
        if (!(a >= 0.2 && a <= 1)) a = 1;
        bgAlpha = a;
        if (panel) {
            panel.style.setProperty('--loc-alpha', String(a));
            panel.classList.toggle('loc-translucent', a < 0.999);
        }
    }

    // 调整 FAB 尺寸：宽高更新后以左上角为锚裁剪入视口；keepStable 时气泡保持原位
    function applyFabSize(size, persist, keepStable) {
        size = parseInt(size, 10);
        if (!(size >= FAB_MIN && size <= FAB_MAX)) size = FAB_SIZE;
        FAB_SIZE = size;

        if (fab) {
            fab.style.width = size + 'px';
            fab.style.height = size + 'px';
            var pos = readFabPos(); // 隐藏期间返回 null，退出全屏后恢复
            if (pos) {
                var c = clampFabPosition(pos.x, pos.y);
                fab.style.left = c.x + 'px';
                fab.style.top = c.y + 'px';
                if (!keepStable && popoverOpen && !isFullscreenNow() && !webFullscreen) {
                    positionPopover();
                }
            }
        }

        if (panel) {
            var sr = panel.querySelector('.loc-size-range');
            if (sr) sr.value = String(size);
            var sv = panel.querySelector('.loc-size-value');
            if (sv) sv.textContent = size;
        }

        if (persist) storage.set(KEY_FABSIZE, size);
    }

    /* 分区重排：模式按钮区始终贴靠 FAB 一侧，皮肤区在远端（仅顺序变化时移动节点） */
    var modeFirstLast = null;
    function arrangeSections(modeFirst) {
        if (modeFirstLast === modeFirst) return;
        modeFirstLast = modeFirst;
        if (modeFirst) {
            panel.appendChild(titleEl);
            panel.appendChild(btnsEl);
            panel.appendChild(skinsEl);
        } else {
            panel.appendChild(skinsEl);
            panel.appendChild(titleEl);
            panel.appendChild(btnsEl);
        }
        panel.classList.toggle('loc-skins-top', !modeFirst);
    }

    function refreshActiveSkins() {
        if (!panel) return;
        var sbtns = panel.querySelectorAll('button[data-icon]');
        for (var i = 0; i < sbtns.length; i++) {
            var active = parseInt(sbtns[i].getAttribute('data-icon'), 10) === currentIcon;
            sbtns[i].classList.toggle('loc-skin-on', active);
            sbtns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
        }
    }

    function refreshActiveButtons() {
        if (!panel) return;
        var eff = resolveMode(); // 高亮的是"当前生效模式"，而非全局值
        var btns = panel.querySelectorAll('button[data-mode]');
        for (var i = 0; i < btns.length; i++) {
            var active = parseInt(btns[i].getAttribute('data-mode'), 10) === eff;
            btns[i].classList.toggle('loc-active', active);
            btns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
        }
    }

    // 由当前页命中的规则反推开关状态，同步开关、规则计数与按钮高亮
    function refreshSiteScope() {
        var hit = matchSiteRule();
        siteScopeOn = !!hit;
        if (siteSwitchEl) {
            siteSwitchEl.classList.toggle('loc-switch-on', siteScopeOn);
            siteSwitchEl.setAttribute('aria-pressed', siteScopeOn ? 'true' : 'false');
            siteSwitchEl.title = siteScopeOn
                ? '本站由规则「' + hit.pattern + '」接管；点击可移除精确站点规则'
                : '开启后模式切换只对当前站点生效；通配规则请在「规则」中添加';
        }
        if (rulesCountEl) {
            var n = Object.keys(siteRules).length;
            rulesCountEl.textContent = n ? '规则 ' + n : '规则';
            rulesCountEl.title = '管理站点规则（当前 ' + n + ' 条，支持 host 通配）';
        }
        refreshActiveButtons();
    }

    // 统一模式落地入口：站点开关打开时写站点规则，否则写全局
    function applyMode(m) {
        m = normalizeMode(m);
        var written = false;
        if (siteScopeOn) {
            var host = currentHostname();
            var hit = matchSiteRule();
            var target = (hit && !siteRules.hasOwnProperty(host)) ? hit.pattern : host;
            if (target) written = setSiteRule(target, m);
        }
        if (!written) {
            currentMode = m;
            storage.set(KEY_MODE, m);
        }
        refreshSiteScope();
        registerMenus();
    }

    function toggleSiteScope() {
        var host = currentHostname();
        if (!host) return;
        if (siteRules.hasOwnProperty(host)) {
            removeSiteRule(host);
            toast('已移除本站规则，回退到全局模式');
            return;
        }
        var hit = matchSiteRule();
        if (hit) {
            toast('本站由通配规则「' + hit.pattern + '」接管，请在「规则」中修改');
            return;
        }
        var ok = setSiteRule(host, resolveMode());
        toast(ok ? '已为 ' + host + ' 记录：' + MODE_LABELS[resolveMode()] : '无法添加本站规则');
    }

    var toastTimer = null;
    function toast(msg) {
        if (window.top !== window.self || !document.body) return;
        try {
            var el = document.getElementById(TOAST_ID);
            if (!el) {
                el = document.createElement('div');
                el.id = TOAST_ID;
                document.body.appendChild(el);
            }
            el.textContent = msg;
            el.classList.add('loc-toast-on');
            if (toastTimer) clearTimeout(toastTimer);
            toastTimer = setTimeout(function () {
                el.classList.remove('loc-toast-on');
                toastTimer = null;
            }, 1900);
        } catch (e) {}
    }

    /* ===== 模态容器：规则管理 / 导入导出共用 RULES_ID ===== */
    var rulesPanelEl = null;
    var modalEscHandler = null;

    function closeModal() {
        if (modalEscHandler) {
            document.removeEventListener('keydown', modalEscHandler, true);
            modalEscHandler = null;
        }
        if (rulesPanelEl && rulesPanelEl.parentNode) {
            rulesPanelEl.parentNode.removeChild(rulesPanelEl);
        }
        rulesPanelEl = null;
    }

    function openModalShell(titleText, hintText) {
        closeModal();
        var wrap = document.createElement('div');
        wrap.id = RULES_ID;
        var title = document.createElement('div');
        title.className = 'loc-m-title';
        title.textContent = titleText;
        var hint = document.createElement('div');
        hint.className = 'loc-m-hint';
        hint.textContent = hintText;
        wrap.appendChild(title);
        wrap.appendChild(hint);
        document.body.appendChild(wrap);
        rulesPanelEl = wrap;
        modalEscHandler = function (e) {
            if (e.key === 'Escape') closeModal();
        };
        document.addEventListener('keydown', modalEscHandler, true);
        return { wrap: wrap, title: title };
    }

    function modalBtn(text, primary, onClick) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'loc-mini';
        b.style.flex = '0 0 auto';
        b.style.padding = '0 10px';
        b.textContent = text;
        if (primary) {
            b.style.color = '#fff';
            b.style.background = '#3b7bf0';
            b.style.borderColor = '#3b7bf0';
        }
        b.addEventListener('click', onClick);
        return b;
    }

    function renderRulesList(listEl, titleElOut) {
        listEl.textContent = '';
        var keys = Object.keys(siteRules);
        if (!keys.length) {
            var empty = document.createElement('div');
            empty.className = 'loc-m-empty';
            empty.textContent = '暂无规则，所有站点使用全局模式';
            listEl.appendChild(empty);
            return;
        }
        for (var i = 0; i < keys.length; i++) {
            (function (pat) {
                var row = document.createElement('div');
                row.className = 'loc-m-item';
                var pe = document.createElement('span');
                pe.className = 'loc-m-pat';
                pe.textContent = pat;
                pe.title = pat;
                var me = document.createElement('span');
                me.className = 'loc-m-mode';
                me.textContent = MODE_LABELS[siteRules[pat]];
                var del = document.createElement('button');
                del.type = 'button';
                del.className = 'loc-m-del';
                del.textContent = '×';
                del.title = '删除该规则';
                del.addEventListener('click', function () {
                    removeSiteRule(pat);
                    if (titleElOut) {
                        titleElOut.textContent = '站点规则（' + Object.keys(siteRules).length + '）';
                    }
                    renderRulesList(listEl, titleElOut);
                });
                row.appendChild(pe);
                row.appendChild(me);
                row.appendChild(del);
                listEl.appendChild(row);
            })(keys[i]);
        }
    }

    function openRulesPanel() {
        if (window.top !== window.self || !document.body) return;
        if (rulesPanelEl) { closeModal(); return; } // 再次点击同一入口即关闭

        var shell = openModalShell(
            '站点规则（' + Object.keys(siteRules).length + '）',
            '规则优先于全局模式，越具体越优先（精确 host + 路径 > 精确 host > host 通配）。支持通配：example.com、*.example.com、example.com/docs/*'
        );
        var list = document.createElement('div');
        list.className = 'loc-m-list';
        renderRulesList(list, shell.title);

        var addRow = document.createElement('div');
        addRow.className = 'loc-m-add';
        var input = document.createElement('input');
        input.type = 'text';
        input.className = 'loc-m-input';
        input.placeholder = '如 *.example.com';
        input.setAttribute('aria-label', '站点规则通配模式');
        var sel = document.createElement('select');
        sel.setAttribute('aria-label', '新规则对应的打开模式');
        for (var mi = 0; mi < MODE_LABELS.length; mi++) {
            var op = document.createElement('option');
            op.value = String(mi);
            op.textContent = MODE_LABELS[mi];
            sel.appendChild(op);
        }
        sel.value = String(resolveMode());
        var addBtn = modalBtn('添加', true, function () {
            var pat = input.value.trim();
            if (!pat) { toast('请输入规则，如 *.example.com'); return; }
            if (!compileSiteRule(pat)) { toast('规则格式无效'); return; }
            setSiteRule(pat, parseInt(sel.value, 10));
            input.value = '';
            shell.title.textContent = '站点规则（' + Object.keys(siteRules).length + '）';
            renderRulesList(list, shell.title);
            toast('已添加：' + pat);
        });
        input.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') { e.preventDefault(); addBtn.click(); }
        });
        addRow.appendChild(input);
        addRow.appendChild(sel);
        addRow.appendChild(addBtn);

        var foot = document.createElement('div');
        foot.className = 'loc-m-foot';
        foot.appendChild(modalBtn('清空全部', false, function () {
            if (!Object.keys(siteRules).length) { toast('当前没有规则'); return; }
            clearSiteRules();
            shell.title.textContent = '站点规则（0）';
            renderRulesList(list, shell.title);
            toast('已清空全部站点规则');
        }));
        foot.appendChild(modalBtn('关闭', false, closeModal));

        shell.wrap.appendChild(list);
        shell.wrap.appendChild(addRow);
        shell.wrap.appendChild(foot);
    }

    /* ===== 设置导入导出 ===== */
    function buildExportPayload() {
        var pos = readFabPos();
        return {
            app: 'link-open-controller',
            schema: 2,
            version: '1.3.0',
            exportedAt: new Date().toISOString(),
            config: {
                mode: currentMode,
                icon: currentIcon,
                opacity: bgAlpha,
                size: FAB_SIZE,
                linkify: linkifyEnabled ? 1 : 0,
                open: popoverOpen ? 1 : 0,
                hotkey: hotkeyOn ? 1 : 0,
                altReverse: altReverse ? 1 : 0,
                mid: midMode,
                pos: pos ? { x: Math.round(pos.x), y: Math.round(pos.y) } : null,
                superDrag: superDragOn ? 1 : 0,
                superDragOff: sdOffSites,
                siteRules: siteRules
            }
        };
    }

    // 导入：逐字段校验与钳制，坏字段忽略而不整体失败
    // rulesMode: 'merge'（默认，保留现有规则）| 'replace'（先清空再导入）
    function applyImportedConfig(obj, rulesMode) {
        var c = obj && obj.config;
        if (!c || typeof c !== 'object') throw new Error('缺少 config 字段');

        if (c.mode !== undefined) {
            currentMode = normalizeMode(c.mode);
            storage.set(KEY_MODE, currentMode);
        }
        if (c.icon !== undefined) {
            var icon = parseInt(c.icon, 10);
            if (icon >= 0 && icon < ICON_SKINS.length) {
                currentIcon = icon;
                storage.set(KEY_ICON, icon);
                var img = fab && fab.querySelector('img');
                if (img) img.src = ICON_SKINS[icon];
            }
        }
        if (c.opacity !== undefined) {
            var op = parseFloat(c.opacity);
            if (op >= 0.2 && op <= 1) {
                storage.set(KEY_OPACITY, op);
                applyAlpha(op);
            }
        }
        if (c.size !== undefined) {
            var sz = parseInt(c.size, 10);
            if (sz >= FAB_MIN && sz <= FAB_MAX) {
                storage.set(KEY_FABSIZE, sz);
                applyFabSize(sz, false, false);
            }
        }
        if (c.linkify !== undefined) {
            var lf = parseInt(c.linkify, 10) === 1;
            if (lf !== linkifyEnabled) {
                linkifyEnabled = lf;
                storage.set(KEY_LINKIFY, lf ? 1 : 0);
                if (lf) enableLinkify(); else disableLinkify();
            }
            if (linkifySwitchEl) {
                linkifySwitchEl.classList.toggle('loc-switch-on', linkifyEnabled);
                linkifySwitchEl.setAttribute('aria-pressed', String(linkifyEnabled));
            }
        }
        if (c.open !== undefined) setOpen(parseInt(c.open, 10) === 1);
        if (c.hotkey !== undefined) {
            hotkeyOn = parseInt(c.hotkey, 10) === 1;
            storage.set(KEY_HOTKEY, hotkeyOn ? 1 : 0);
        }
        if (c.altReverse !== undefined) {
            altReverse = parseInt(c.altReverse, 10) === 1;
            storage.set(KEY_ALTREV, altReverse ? 1 : 0);
        }
        if (c.mid !== undefined) {
            var mm = parseInt(c.mid, 10);
            if (mm >= 0 && mm <= 2) {
                midMode = mm;
                storage.set(KEY_MID, mm);
            }
        }
        if (c.superDrag !== undefined) {
            superDragOn = parseInt(c.superDrag, 10) === 1;
            storage.set(KEY_SD, superDragOn ? 1 : 0);
        }
        if (c.superDragOff && Array.isArray(c.superDragOff)) {
            sdOffSites = c.superDragOff
                .filter(function (x) { return typeof x === 'string' && x; })
                .slice(0, 200);
            saveSdOffSites();
        }
        if (c.pos && typeof c.pos.x === 'number' && typeof c.pos.y === 'number') {
            var p = clampFabPosition(c.pos.x, c.pos.y);
            storage.set(KEY_POS, JSON.stringify({ x: Math.round(p.x), y: Math.round(p.y) }));
            if (fab) {
                fab.style.left = p.x + 'px';
                fab.style.top = p.y + 'px';
            }
        }
        if (c.siteRules && typeof c.siteRules === 'object') {
            if (rulesMode === 'replace') siteRules = {};
            var keys = Object.keys(c.siteRules);
            for (var i = 0; i < keys.length; i++) {
                if (Object.keys(siteRules).length >= SITE_RULE_MAX) break;
                var pm = parseInt(c.siteRules[keys[i]], 10);
                if ((pm === 0 || pm === 1 || pm === 2) && compileSiteRule(keys[i])) {
                    siteRules[keys[i]] = pm;
                }
            }
            invalidateRuleOrder();
            saveSiteRules();
        }

        refreshActiveSkins();
        refreshSiteScope();
        registerMenus();
    }

    function openIoPanel(kind) {
        if (window.top !== window.self || !document.body) return;
        var isExport = kind === 'export';
        var shell = openModalShell(
            isExport ? '导出设置' : '导入设置',
            isExport
                ? '包含模式、站点规则、皮肤、透明度、尺寸、位置与各项开关。点击「复制」写入剪贴板。'
                : '粘贴此前导出的 JSON 后点击「导入」（字段逐项校验，非法值忽略）。'
        );
        var ta = document.createElement('textarea');
        ta.setAttribute('aria-label', isExport ? '导出的设置 JSON' : '待导入的设置 JSON');
        if (isExport) {
            ta.value = JSON.stringify(buildExportPayload(), null, 2);
            ta.readOnly = true;
        } else {
            ta.placeholder = '在此粘贴 JSON…';
        }

        // 导入时的规则冲突处理：默认合并，避免一次误导入清空全部规则
        var ruleModeSel = null;
        if (!isExport) {
            var ruleModeRow = document.createElement('div');
            ruleModeRow.className = 'loc-m-add';
            var rmLabel = document.createElement('span');
            rmLabel.className = 'loc-m-hint';
            rmLabel.style.whiteSpace = 'nowrap';
            rmLabel.textContent = '站点规则';
            ruleModeSel = document.createElement('select');
            ruleModeSel.setAttribute('aria-label', '导入时站点规则的处理方式');
            var optMerge = document.createElement('option');
            optMerge.value = 'merge';
            optMerge.textContent = '合并（保留现有）';
            var optReplace = document.createElement('option');
            optReplace.value = 'replace';
            optReplace.textContent = '覆盖（清空后导入）';
            ruleModeSel.appendChild(optMerge);
            ruleModeSel.appendChild(optReplace);
            ruleModeSel.value = 'merge';
            ruleModeRow.appendChild(rmLabel);
            ruleModeRow.appendChild(ruleModeSel);
            shell.wrap.appendChild(ruleModeRow);
        }

        var foot = document.createElement('div');
        foot.className = 'loc-m-foot';

        if (isExport) {
            foot.appendChild(modalBtn('复制', true, function () {
                var ok = false;
                if (typeof GM_setClipboard === 'function') {
                    try { GM_setClipboard(ta.value, 'text'); ok = true; } catch (e) {}
                }
                if (!ok) {
                    try { ta.select(); ok = document.execCommand('copy'); } catch (e) {}
                }
                toast(ok ? '已复制到剪贴板' : '复制失败，请手动全选复制');
            }));
        } else {
            foot.appendChild(modalBtn('导入', true, function () {
                try {
                    var obj = JSON.parse(ta.value);
                    if (!obj || obj.app !== 'link-open-controller') {
                        throw new Error('不是本脚本导出的配置');
                    }
                    var mode = ruleModeSel && ruleModeSel.value === 'replace' ? 'replace' : 'merge';
                    applyImportedConfig(obj, mode);
                    closeModal();
                    toast('导入完成（站点规则：' + (mode === 'replace' ? '覆盖' : '合并') + '）');
                } catch (err) {
                    toast('导入失败：' + ((err && err.message) || '格式错误'));
                }
            }));
        }
        foot.appendChild(modalBtn('关闭', false, closeModal));

        shell.wrap.appendChild(ta);
        shell.wrap.appendChild(foot);
        if (isExport) {
            try { ta.select(); } catch (e) {}
        }
    }

    function buildFab() {
        fab = document.createElement('button');
        fab.type = 'button';
        fab.id = FAB_ID;
        fab.style.zIndex = '2147483646';
        fab.setAttribute('aria-controls', PANEL_ID);

        var icon = document.createElement('img');
        icon.src = ICON_SKINS[currentIcon];
        icon.alt = '';
        icon.setAttribute('aria-hidden', 'true');
        icon.draggable = false;
        fab.appendChild(icon);

        // 点击切换气泡；拖拽后的 click 由 suppressClick 抑制
        fab.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            if (suppressClick) {
                suppressClick = false;
                return;
            }
            setOpen(!popoverOpen);
        });

        document.body.appendChild(fab);
        restoreFabPosition();
        enableFabDrag();
    }

    function clampFabPosition(x, y) {
        var w = fab.offsetWidth || FAB_SIZE;
        var h = fab.offsetHeight || FAB_SIZE;
        return {
            x: Math.min(Math.max(0, x), Math.max(0, window.innerWidth - w)),
            y: Math.min(Math.max(0, y), Math.max(0, window.innerHeight - h))
        };
    }

    // display:none 时 getBoundingClientRect 得到零矩形，必须先判定已渲染
    function isRendered(el) {
        return !!(el && el.offsetWidth && el.offsetHeight);
    }

    function readFabPos() {
        if (!isRendered(fab)) return null;
        var r = fab.getBoundingClientRect();
        return { x: r.left, y: r.top };
    }

    // 位置持久化：拖拽释放与进入全屏共用
    function persistFabPosition() {
        var p = readFabPos();
        if (!p) return;
        lastNormalPos = { x: p.x, y: p.y };
        storage.set(KEY_POS, JSON.stringify({
            x: Math.round(p.x),
            y: Math.round(p.y)
        }));
    }

    // 恢复：内存快照 → 持久化记录 → 右下角默认；全程 left+top（清空 right/bottom）
    function restoreFabPosition() {
        var pos = lastNormalPos;
        if (!pos) {
            try {
                pos = JSON.parse(storage.get(KEY_POS, null));
            } catch (e) {
                pos = null;
            }
        }
        if (!pos || typeof pos.x !== 'number' || typeof pos.y !== 'number') {
            pos = {
                x: window.innerWidth - (fab.offsetWidth || FAB_SIZE) - 16,
                y: window.innerHeight - (fab.offsetHeight || FAB_SIZE) - 16
            };
        }
        var p = clampFabPosition(pos.x, pos.y);
        fab.style.left = p.x + 'px';
        fab.style.top = p.y + 'px';
        fab.style.right = 'auto';
        fab.style.bottom = 'auto';
        return p;
    }

    /* ===== 超级拖拽：只接管"起按对象是 <a>"的情况 =====
       刻意不做拖文字搜索、拖图片保存：那两类与站点原生拖拽、文本选择冲突最重，
       收益也最低（浏览器右键菜单已覆盖）。只做拖链接，冲突面从源头收窄。
       三重逃生口：菜单总开关 / Alt 临时让行 / 按站点禁用。 */
    var SD_THRESHOLD = 8;      // 判定为拖拽的位移
    var SD_FG_DISTANCE = 48;   // 向上拖动超过此距离 → 前台新窗，否则后台
    var sdState = null;
    var sdSuppressClick = false;
    var sdHintEl = null;

    function loadSdOffSites() {
        try {
            var arr = JSON.parse(storage.get(KEY_SD_OFF, '[]'));
            if (!Array.isArray(arr)) return [];
            return arr.filter(function (x) { return typeof x === 'string' && x; });
        } catch (e) {
            return [];
        }
    }

    function saveSdOffSites() {
        storage.set(KEY_SD_OFF, JSON.stringify(sdOffSites));
    }

    function sdDisabledHere() {
        var host = currentHostname();
        return host ? sdOffSites.indexOf(host) !== -1 : false;
    }

    function sdHint(text) {
        if (!sdHintEl) {
            sdHintEl = document.createElement('div');
            sdHintEl.id = 'loc-drag-hint';
            document.body.appendChild(sdHintEl);
        }
        sdHintEl.textContent = text;
        sdHintEl.classList.add('loc-drag-hint-on');
    }

    function sdHintMove(x, y) {
        if (!sdHintEl) return;
        sdHintEl.style.left = x + 'px';
        sdHintEl.style.top = (y + 18) + 'px';
    }

    function sdHintHide() {
        if (sdHintEl && sdHintEl.parentNode) sdHintEl.parentNode.removeChild(sdHintEl);
        sdHintEl = null;
    }

    function sdCleanup() {
        document.removeEventListener('pointermove', onSdMove, true);
        document.removeEventListener('pointerup', onSdUp, true);
        document.removeEventListener('pointercancel', onSdCancel, true);
        document.removeEventListener('dragstart', onSdDragStart, true);
        document.removeEventListener('selectstart', onSdSelectStart, true);
    }

    function onSdSelectStart(e) {
        if (sdState && sdState.moved) e.preventDefault();
    }

    // 开启后接管链接的原生拖拽，否则会与我们的手势叠加（并弹原生拖影）
    function onSdDragStart(e) {
        if (sdState) {
            e.preventDefault();
            e.stopPropagation();
        }
    }

    function onSdDown(e) {
        sdSuppressClick = false;
        if (!superDragOn || sdState) return;
        if (e.button !== 0) return;
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return; // Alt = 临时让行
        if (e.defaultPrevented) return;
        if (isComicLoomsActive() || sdDisabledHere()) return;
        var t = e.target;
        if (!t || !t.closest) return;
        var a = t.closest('a');
        if (!a) return;
        if (a.closest && a.closest('#' + PANEL_ID + ',#' + FAB_ID + ',#' + RULES_ID)) return;
        if (a.hasAttribute('data-loc-self') || a.hasAttribute('download')) return;
        var url = getAnchorUrl(a);
        if (!url || shouldSkip(a, url)) return;

        sdState = {
            x: e.clientX, y: e.clientY, url: url,
            pid: e.pointerId, moved: false, fg: false
        };
        document.addEventListener('pointermove', onSdMove, true);
        document.addEventListener('pointerup', onSdUp, true);
        document.addEventListener('pointercancel', onSdCancel, true);
        document.addEventListener('dragstart', onSdDragStart, true);
        document.addEventListener('selectstart', onSdSelectStart, true);
    }

    function onSdMove(e) {
        if (!sdState || e.pointerId !== sdState.pid) return;
        var dx = e.clientX - sdState.x;
        var dy = e.clientY - sdState.y;
        if (!sdState.moved) {
            if (Math.hypot(dx, dy) < SD_THRESHOLD) return;
            sdState.moved = true;
        }
        if (e.cancelable) e.preventDefault();
        var fg = dy < -SD_FG_DISTANCE;
        if (fg !== sdState.fg || !sdHintEl) {
            sdState.fg = fg;
            sdHint(fg ? '松手：前台新窗' : '松手：后台新窗');
        }
        sdHintMove(e.clientX, e.clientY);
    }

    function onSdUp(e) {
        sdCleanup();
        var s = sdState;
        sdState = null;
        sdHintHide();
        if (!s) return;
        if (!s.moved) return;                 // 位移不足：当普通点击，交给 click 流程
        if (e && e.cancelable) e.preventDefault();
        sdSuppressClick = true;
        setTimeout(function () { sdSuppressClick = false; }, 200);
        openLink(s.url, !!s.fg);
    }

    function onSdCancel() {
        sdCleanup();
        sdState = null;
        sdHintHide();
    }

    function enableSuperDrag() {
        if (superDragBound) return;
        superDragBound = true;
        document.addEventListener('pointerdown', onSdDown, true);
    }

    var superDragBound = false;

    var suppressClick = false; // 拖拽释放后一次性抑制 click

    /* FAB 空闲淡出与靠边吸附：只降低视觉干扰，不改变可点区域 */
    var SNAP_EDGE = 24;
    var FAB_IDLE_DELAY = 3000;
    var fabIdleTimer = null;

    function scheduleFabIdle() {
        if (!fab) return;
        if (fabIdleTimer) { clearTimeout(fabIdleTimer); fabIdleTimer = null; }
        fab.classList.remove('loc-fab-idle');
        fabIdleTimer = setTimeout(function () {
            fabIdleTimer = null;
            if (!popoverOpen && !fab.classList.contains('loc-grabbing')) {
                fab.classList.add('loc-fab-idle');
            }
        }, FAB_IDLE_DELAY);
    }

    // 松手后仅在阈值内吸附到最近边，避免位置抖动
    function snapFabToEdge(p) {
        var w = fab.offsetWidth || FAB_SIZE;
        var h = fab.offsetHeight || FAB_SIZE;
        var vw = window.innerWidth;
        var vh = window.innerHeight;
        var x = p.x;
        var y = p.y;
        if (x < SNAP_EDGE) x = 0;
        else if (vw - (x + w) < SNAP_EDGE) x = vw - w;
        if (y < SNAP_EDGE) y = 0;
        else if (vh - (y + h) < SNAP_EDGE) y = vh - h;
        return clampFabPosition(x, y);
    }

    /* FAB 拖拽（Pointer Events 统一鼠标/触屏）：阈值区分点击与拖拽，
       setPointerCapture 锁定指针，rAF 节流；气泡开时传入已知矩形免重排 */
    function enableFabDrag() {
        var startX = 0;
        var startY = 0;
        var offX = 0;
        var offY = 0;
        var moved = false;
        var rafId = 0;
        var pendingX = 0;
        var pendingY = 0;
        var activePointerId = null;

        fab.addEventListener('pointerdown', function (e) {
            if (e.button !== 0) return;
            e.preventDefault();
            suppressClick = false;
            var rect = fab.getBoundingClientRect();
            startX = e.clientX;
            startY = e.clientY;
            offX = e.clientX - rect.left;
            offY = e.clientY - rect.top;
            moved = false;
            activePointerId = e.pointerId;
            try { fab.setPointerCapture(e.pointerId); } catch (err) {}
            fab.addEventListener('pointermove', onMove);
            fab.addEventListener('pointerup', onUp);
            fab.addEventListener('pointercancel', onUp);
        });

        function onMove(e) {
            if (!moved &&
                Math.hypot(e.clientX - startX, e.clientY - startY) > DRAG_THRESHOLD) {
                moved = true;
                fab.classList.add('loc-grabbing');
            }
            if (!moved) return;

            pendingX = e.clientX - offX;
            pendingY = e.clientY - offY;
            if (!rafId) rafId = requestAnimationFrame(applyFrame);
        }

        function applyFrame() {
            rafId = 0;
            var p = clampFabPosition(pendingX, pendingY);
            fab.style.left = p.x + 'px';
            fab.style.top = p.y + 'px';
            if (popoverOpen) {
                // 传入已知矩形，避免“先写后读”的强制重排
                var fw = fab.offsetWidth || FAB_SIZE;
                var fh = fab.offsetHeight || FAB_SIZE;
                positionPopover({
                    left: p.x,
                    top: p.y,
                    right: p.x + fw,
                    bottom: p.y + fh
                });
            }
        }

        function onUp() {
            fab.removeEventListener('pointermove', onMove);
            fab.removeEventListener('pointerup', onUp);
            fab.removeEventListener('pointercancel', onUp);
            if (activePointerId !== null) {
                try { fab.releasePointerCapture(activePointerId); } catch (e) {}
                activePointerId = null;
            }

            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
                applyFrame();
            }

            if (moved) {
                fab.classList.remove('loc-grabbing');
                var cur = readFabPos();
                if (cur) {
                    var snap = snapFabToEdge(cur);
                    if (Math.abs(snap.x - cur.x) > 0.5 || Math.abs(snap.y - cur.y) > 0.5) {
                        fab.style.left = snap.x + 'px';
                        fab.style.top = snap.y + 'px';
                        if (popoverOpen) positionPopover();
                    }
                }
                persistFabPosition();
                suppressClick = true; // 紧随其后的 click 跳过，避免拖拽误切换
            }
            scheduleFabIdle();
        }
    }

    // 显隐状态唯一入口
    function setOpen(v) {
        popoverOpen = !!v;
        storage.set(KEY_OPEN, popoverOpen ? 1 : 0);
        syncPopover();
        if (popoverOpen) {
            if (fab) fab.classList.remove('loc-fab-idle');
        } else {
            scheduleFabIdle();
        }
    }

    function isFullscreenNow() {
        return !!(document.fullscreenElement || document.webkitFullscreenElement);
    }

    /* 视频“网页全屏”检测（如 B站）：网页全屏不触发 Fullscreen API，
       站点仅给播放器容器加特征类并以 fixed 铺满视口，故需单独检测。
       特征类快速命中；否则在可见 video 的祖先中找 fixed 且覆盖视口 ≥90% 的容器。 */
    var WEB_FS_SELECTORS = [
        '.bilibili-player-web-fullscreen',
        '#bilibili-player.web-fullscreen',
        '.bwp-player-web-fullscreen',
        '.web-fullscreen',
        '.web-full-screen',
        '.is-webfullscreen',
        '.player-webfullscreen'
    ];
    var WEB_FS_COVER = 0.9;
    var WEB_FS_MAX_DEPTH = 12;

    function detectWebFullscreen() {
        try {
            var matched = null;
            try { matched = document.querySelector(WEB_FS_SELECTORS.join(',')); } catch (e) {}
            if (matched) return true;

            var videos = document.getElementsByTagName('video');
            if (!videos.length) return false;
            var vw = window.innerWidth;
            var vh = window.innerHeight;
            for (var vi = 0; vi < videos.length; vi++) {
                var video = videos[vi];
                if (!video.offsetWidth || !video.offsetHeight) continue;
                var node = video;
                for (var d = 0;
                    d < WEB_FS_MAX_DEPTH && node && node.nodeType === 1;
                    d++) {
                    var st = window.getComputedStyle(node);
                    if (st && st.position === 'fixed') {
                        var rect = node.getBoundingClientRect();
                        if (rect.width >= vw * WEB_FS_COVER &&
                            rect.height >= vh * WEB_FS_COVER) return true;
                    }
                    if (node.tagName === 'BODY') break;
                    node = node.parentElement;
                }
            }
        } catch (e) {
            return false;
        }
        return false;
    }

    /* 检测调度：observer 收集变更节点，rAF 中先预过滤（播放器相关命名，
       或自身为 fixed 的节点），通过后才执行完整检测——规避弹幕运行时
       高频 class 变更带来的无谓开销；resize 触发时直接完整检测。 */
    var webFsScheduled = false;
    var webFsCandidates = [];
    var PLAYER_LIKE_RE = /player|fullscreen|video|bwp-/i;

    function isPlayerRelated(node) {
        var depth = 0;
        while (node && node.nodeType === 1 && node !== document.body && depth < 8) {
            var sig = (node.id || '') + ' ' +
                (typeof node.className === 'string' ? node.className : '');
            if (PLAYER_LIKE_RE.test(sig)) return true;
            node = node.parentElement;
            depth++;
        }
        return false;
    }

    function scheduleWebFsCheck(nodes) {
        if (nodes) {
            for (var i = 0; i < nodes.length && webFsCandidates.length < 16; i++) {
                var n = nodes[i];
                if (n.nodeType === 1 && n.closest &&
                    !n.closest('#' + PANEL_ID + ',#' + FAB_ID)) {
                    webFsCandidates.push(n);
                }
            }
        }
        if (!webFsScheduled) {
            webFsScheduled = true;
            requestAnimationFrame(runWebFsCheck);
        }
    }

    function runWebFsCheck() {
        webFsScheduled = false;
        var candidates = webFsCandidates;
        webFsCandidates = [];

        var relevant = false;
        for (var i = 0; i < candidates.length; i++) {
            if (isPlayerRelated(candidates[i])) { relevant = true; break; }
        }
        if (!relevant) {
            for (var j = 0; j < candidates.length; j++) {
                try {
                    if (window.getComputedStyle(candidates[j]).position === 'fixed') {
                        relevant = true;
                        break;
                    }
                } catch (e) {}
            }
        }
        // observer 触发但无相关节点：跳过本次；resize 触发(candidates 为空)：完整检测
        if (candidates.length && !relevant) return;

        var v = detectWebFullscreen();
        if (v !== webFullscreen) {
            webFullscreen = v;
            syncPopover();
        }
    }

    function enableWebFullscreenAware() {
        var observer = new MutationObserver(function (mutations) {
            var nodes = [];
            for (var i = 0; i < mutations.length; i++) nodes.push(mutations[i].target);
            scheduleWebFsCheck(nodes);
        });
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class', 'style'],
            subtree: true
        });
        scheduleWebFsCheck(null); // 初始检测
    }

    // 唯一的视口变化处理：FAB 裁剪入视口 + 网页全屏检测（仅绑定一个 resize 监听）
    function onViewportResize() {
        if (isRendered(fab)) {
            var r = fab.getBoundingClientRect();
            var p = clampFabPosition(r.left, r.top);
            fab.style.left = p.x + 'px';
            fab.style.top = p.y + 'px';
            if (popoverOpen) syncPopover();
        }
        scheduleWebFsCheck(null);
    }

    /* 气泡定位：以 FAB 为锚点按视口剩余空间选方位（上→左→下→右），
       放得下即用，否则选空间最大方向；全程 left+top，隐藏态也可测量 */
    function positionPopover(fabRect) {
        var r = fabRect || null; // 优先用调用方已知矩形（拖拽帧，避免重排）
        if (!r) {
            if (!isRendered(fab)) return false;
            r = fab.getBoundingClientRect();
        }
        var vw = window.innerWidth;
        var vh = window.innerHeight;
        var pw = panel.offsetWidth || PANEL_W;
        var ph = panel.offsetHeight || 120;

        var space = {
            above: r.top,
            left: r.left,
            below: vh - r.bottom,
            right: vw - r.right
        };
        var need = {
            above: ph + GAP,
            below: ph + GAP,
            left: pw + GAP,
            right: pw + GAP
        };

        var order = ['above', 'left', 'below', 'right'];
        var dir = '';
        for (var i = 0; i < order.length; i++) {
            if (space[order[i]] >= need[order[i]]) {
                dir = order[i];
                break;
            }
        }
        if (!dir) {
            // 都放不下：选剩余空间最大的方向
            var best = order[0];
            for (var j = 1; j < order.length; j++) {
                if (space[order[j]] > space[best]) best = order[j];
            }
            dir = best;
        }

        // 分区重排不改变面板总尺寸，已测得的 ph 仍有效
        arrangeSections(dir === 'below');

        var x;
        var y;
        if (dir === 'above') {
            x = r.right - pw;
            y = r.top - GAP - ph;
        } else if (dir === 'below') {
            x = r.right - pw;
            y = r.bottom + GAP;
        } else if (dir === 'left') {
            x = r.left - GAP - pw;
            y = r.bottom - ph;
        } else {
            x = r.right + GAP;
            y = r.bottom - ph;
        }

        x = Math.min(Math.max(0, x), Math.max(0, vw - pw));
        y = Math.min(Math.max(0, y), Math.max(0, vh - ph));

        panel.style.left = x + 'px';
        panel.style.top = y + 'px';

        panel.style.transformOrigin = {
            above: 'bottom right',
            below: 'top right',
            left: 'bottom right',
            right: 'bottom left'
        }[dir];
        return true;
    }

    /* 同步：可见性 = popoverOpen 且非浏览器全屏且非网页全屏。
       进入浏览器全屏时先保存位置，退出时先恢复再定位，防止零矩形把按钮写到左上角 */
    function syncPopover() {
        if (!panel || !fab) return;

        var isFs = isFullscreenNow();
        var hidden = isFs || webFullscreen;

        var justEntered = isFs && !wasFullscreen;
        var justExited = !isFs && wasFullscreen;
        wasFullscreen = isFs;

        if (justEntered) {
            // 进入时先保存位置（此刻仍可测量）
            persistFabPosition();
        }

        // 先切隐藏类再测量，杜绝零矩形
        panel.classList.toggle('loc-fs-hidden', hidden);
        fab.classList.toggle('loc-fs-hidden', hidden);

        var shouldShow = !hidden && popoverOpen;

        if (justExited) {
            restoreFabPosition();
        }

        if (shouldShow) {
            positionPopover(); // 展开前先定位，避免在旧位置闪现
        }

        panel.classList.toggle('loc-open', shouldShow);
        fab.classList.toggle('loc-on', popoverOpen);

        fab.setAttribute('aria-expanded', shouldShow ? 'true' : 'false');
        fab.title = popoverOpen
            ? '点击隐藏链接控制面板'
            : '点击显示链接控制面板';
    }

    // 全屏感知（含 webkit 前缀，兼容旧内核/Safari）
    function enableFullscreenAware() {
        document.addEventListener('fullscreenchange', syncPopover);
        document.addEventListener('webkitfullscreenchange', syncPopover);
    }

    function enableViewportAware() {
        window.addEventListener('resize', onViewportResize);
    }

    /* ===== Linkify：纯文本 http(s) 链接自动转为可点击 <a> =====
       TreeWalker 只扫描文本节点；新锚点不加内联事件，由全局 click 捕获
       处理器 handleLinkClick 按当前模式接管（模式0原生跳转，模式1/2新窗）。
       MutationObserver 收集变更 + rAF 批处理；guard 标志与 WeakSet 双重
       防护，避免自身替换引发循环。 */
    var LINKIFY_SKIP_TAGS = {
        SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1,
        NOSCRIPT: 1, A: 1, BUTTON: 1, TITLE: 1, SVG: 1
    };
    // 句尾中英文标点（非配对，直接修剪）
    var LINKIFY_TRAIL = '.,!?;:，。、！？；：…';
    // 右括号 -> 对应左括号：右括号多于左括号时逐个修剪
    var LINKIFY_PAIRS = {
        ')': '(', ']': '[', '}': '{',
        '）': '（', '】': '【', '」': '「', '』': '「'
    };
    var LINKIFY_MAX_NODES = 400; // 单次扫描文本节点上限
    var LINKIFY_MAX_ROOTS = 30;  // 单帧处理根节点上限

    var linkifyObserver = null;
    var linkifyPending = [];
    var linkifyRafScheduled = false;
    var linkifyGuard = false;
    var linkifySeen = null;
    try { linkifySeen = new WeakSet(); } catch (e) { linkifySeen = null; }

    // 每次调用返回全新正则（字符类线性匹配，无回溯风险）
    function createLinkifyRe() {
        return /https?:\/\/[^\s<>"']+/gi;
    }

    // 修剪 URL 尾部不属于链接的标点（含括号配对计数）
    function trimLinkifyUrl(raw) {
        var end = raw.length;
        while (end > 0) {
            var ch = raw.charAt(end - 1);
            if (LINKIFY_TRAIL.indexOf(ch) !== -1) { end--; continue; }
            var opener = LINKIFY_PAIRS[ch];
            if (opener) {
                var openCount = 0, closeCount = 0;
                for (var k = 0; k < end; k++) {
                    if (raw.charAt(k) === opener) openCount++;
                    if (raw.charAt(k) === ch) closeCount++;
                }
                if (closeCount > openCount) { end--; continue; }
            }
            break;
        }
        return raw.slice(0, end);
    }

    // 元素自身或祖先处于可编辑状态则跳过（保护输入内容不被破坏）
    function isLinkifyEditable(el) {
        while (el) {
            if (el.isContentEditable === true) return true;
            if (el.getAttribute) {
                var ce = el.getAttribute('contenteditable');
                if (ce === '' || ce === 'true') return true;
            }
            el = el.parentElement;
        }
        return false;
    }

    // 单个文本节点：拆分为「前文 + 锚点 + 后文」
    function linkifyTextNode(node) {
        if (linkifySeen && linkifySeen.has(node)) return;
        var text = node.nodeValue;
        var re = createLinkifyRe();
        var match, last = 0, frag = null, changed = false;
        while ((match = re.exec(text))) {
            var rawUrl = match[0];
            var url = trimLinkifyUrl(rawUrl);
            // 过短（无有效域名）忽略；re 已自然前进，不影响后续匹配
            if (url.length < 10) continue;
            var endIdx = match.index + url.length;
            if (!frag) frag = document.createDocumentFragment();
            if (match.index > last) {
                frag.appendChild(document.createTextNode(text.slice(last, match.index)));
            }
            var a = document.createElement('a');
            a.href = url;
            a.className = 'loc-linkified';
            a.textContent = url;
            frag.appendChild(a);
            last = endIdx;
            changed = true;
        }
        if (!changed || !frag) return;
        if (last < text.length) {
            frag.appendChild(document.createTextNode(text.slice(last)));
        }
        if (linkifySeen) linkifySeen.add(node);
        var parent = node.parentNode;
        if (parent) {
            linkifyGuard = true;
            parent.replaceChild(frag, node);
            linkifyGuard = false;
        }
    }

    // TreeWalker 扫描根节点下符合条件的文本节点并逐个转换
    function linkifyScan(root) {
        if (!root || !root.nodeType) return;
        try {
            var walker = document.createTreeWalker(
                root,
                NodeFilter.SHOW_TEXT,
                {
                    acceptNode: function (n) {
                        var v = n.nodeValue;
                        if (!v || v.length < 10) return NodeFilter.FILTER_REJECT;
                        if (linkifySeen && linkifySeen.has(n)) return NodeFilter.FILTER_REJECT;
                        var p = n.parentElement;
                        if (!p) return NodeFilter.FILTER_REJECT;
                        if (LINKIFY_SKIP_TAGS[p.tagName]) return NodeFilter.FILTER_REJECT;
                        // 文本位于已有链接或面板/FAB 内部则跳过（防嵌套锚点、自污染）
                        if (p.closest &&
                            p.closest('a,#' + PANEL_ID + ',#' + FAB_ID)) {
                            return NodeFilter.FILTER_REJECT;
                        }
                        if (isLinkifyEditable(p)) return NodeFilter.FILTER_REJECT;
                        var re = createLinkifyRe();
                        return re.test(v) ?
                            NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
                    }
                }
            );
            var nodes = [];
            var cur;
            while ((cur = walker.nextNode())) {
                nodes.push(cur);
                if (nodes.length >= LINKIFY_MAX_NODES) break;
            }
            for (var i = 0; i < nodes.length; i++) {
                linkifyTextNode(nodes[i]);
            }
        } catch (e) {}
    }

    function scheduleLinkifyFlush() {
        if (linkifyRafScheduled) return;
        linkifyRafScheduled = true;
        var raf = window.requestAnimationFrame ||
            function (cb) { return window.setTimeout(function () { cb(Date.now()); }, 16); };
        raf(function () {
            linkifyRafScheduled = false;
            var batch = linkifyPending;
            linkifyPending = [];
            var roots = [];
            var i, j, n, r, dup;
            for (i = 0; i < batch.length; i++) {
                n = batch[i];
                r = n.nodeType === 3 ? n.parentNode : n;
                if (!r || !r.nodeType) continue;
                dup = false;
                for (j = 0; j < roots.length; j++) {
                    if (roots[j] === r || roots[j].contains(r)) { dup = true; break; }
                }
                if (!dup) roots.push(r);
                if (roots.length >= LINKIFY_MAX_ROOTS) { i++; break; }
            }
            // 超出本帧上限的节点重新排队，下一帧继续
            for (; i < batch.length; i++) {
                linkifyPending.push(batch[i]);
            }
            if (linkifyPending.length) scheduleLinkifyFlush();

            linkifyGuard = true;
            for (var t = 0; t < roots.length; t++) {
                linkifyScan(roots[t]);
            }
            linkifyGuard = false;
        });
    }

    function onLinkifyMutations(mutations) {
        if (linkifyGuard) return;
        // 漫画织机在页面加载约300ms后才挂载界面，启用期间检测到其生效则立即停用
        if (isComicLoomsActive()) {
            disableLinkify();
            return;
        }
        for (var i = 0; i < mutations.length; i++) {
            var m = mutations[i];
            if (m.type === 'childList') {
                for (var j = 0; j < m.addedNodes.length; j++) {
                    var node = m.addedNodes[j];
                    if (node.nodeType === 1 || node.nodeType === 3) {
                        linkifyPending.push(node);
                    }
                }
            } else if (m.type === 'characterData') {
                linkifyPending.push(m.target);
            }
        }
        if (linkifyPending.length) scheduleLinkifyFlush();
    }

    function enableLinkify() {
        if (linkifyObserver || !document.body) return;
        if (isComicLoomsActive()) return; // 漫画织机生效页面不启用文本链接识别
        linkifyGuard = true;
        linkifyScan(document.body);
        linkifyGuard = false;
        linkifyObserver = new MutationObserver(onLinkifyMutations);
        linkifyObserver.observe(document.body, {
            childList: true, subtree: true, characterData: true
        });
    }

    function disableLinkify() {
        if (linkifyObserver) {
            linkifyObserver.disconnect();
            linkifyObserver = null;
        }
        linkifyPending = [];
        // 已转换的锚点不还原，仅停止新的识别与监测
    }

    /* Cloudflare 整页质询（5 秒盾 / 新版 Turnstile 托管验证）检测。
       仅用质询页强特征；页面内嵌 Turnstile 登录组件不算整页质询，避免误判 */
    function isCloudflareChallenge() {
        try {
            var d = document;
            // 旧版质询 DOM 标记
            if (d.getElementById('challenge-form') ||
                d.getElementById('cf-please-wait') ||
                d.getElementById('cf-challenge-running')) return true;

            var wrap = d.getElementById('cf-wrapper');
            if (wrap && wrap.querySelector('#cf-content,.cf-turnstile,#turnstile-wrapper')) return true;

            // 整页质询编排脚本（chl_page 为整页质询独有，页面内嵌 Turnstile 不会加载）
            var scripts = d.getElementsByTagName('script');
            for (var i = 0; i < scripts.length; i++) {
                var src = scripts[i].src || '';
                if (src.indexOf('/cdn-cgi/challenge-platform/') !== -1 &&
                    src.indexOf('orchestrate/chl_page') !== -1) return true;
            }
        } catch (e) {}
        return false;
    }

    /* ===== 油猴菜单 + 快捷键 =====
       GM_registerMenuCommand 无法绑定快捷键，故快捷键单独用 keydown 实现；
       菜单标签需随状态刷新，管理器支持注销时整体重注册。 */
    var menuIds = [];
    var menusRegistered = false;
    var hotkeyBound = false;

    function clearMenus() {
        if (typeof GM_unregisterMenuCommand !== 'function') return;
        for (var i = 0; i < menuIds.length; i++) {
            try { GM_unregisterMenuCommand(menuIds[i]); } catch (e) {}
        }
        menuIds = [];
    }

    function regMenu(label, fn) {
        try {
            var id = GM_registerMenuCommand(label, fn);
            if (id !== undefined && id !== null) menuIds.push(id);
        } catch (e) {}
    }

    function registerMenus() {
        if (window.top !== window.self) return;
        if (typeof GM_registerMenuCommand !== 'function') return;
        var canRefresh = typeof GM_unregisterMenuCommand === 'function';
        // 无法注销时只注册一次，避免每次切换都堆积重复菜单项
        if (!canRefresh && menusRegistered) return;
        clearMenus();
        menusRegistered = true;

        var eff = resolveMode();
        regMenu((eff === 0 ? '● ' : '○ ') + '模式：无', function () { applyMode(0); });
        regMenu((eff === 1 ? '● ' : '○ ') + '模式：新窗并切换', function () { applyMode(1); });
        regMenu((eff === 2 ? '● ' : '○ ') + '模式：新窗不切换', function () { applyMode(2); });
        regMenu('站点规则管理…', openRulesPanel);
        regMenu('导出设置', function () { openIoPanel('export'); });
        regMenu('导入设置…', function () { openIoPanel('import'); });
        regMenu('快捷键 Alt+Shift+L：' + (hotkeyOn ? '开' : '关'), function () {
            hotkeyOn = !hotkeyOn;
            storage.set(KEY_HOTKEY, hotkeyOn ? 1 : 0);
            registerMenus();
            toast('快捷键已' + (hotkeyOn ? '开启' : '关闭'));
        });
        regMenu('Alt+点击反转：' + (altReverse ? '开' : '关'), function () {
            altReverse = !altReverse;
            storage.set(KEY_ALTREV, altReverse ? 1 : 0);
            registerMenus();
            toast('Alt+点击反转已' + (altReverse ? '开启' : '关闭'));
        });
        regMenu('中键行为：' + MID_LABELS[midMode], function () {
            midMode = (midMode + 1) % 3;
            storage.set(KEY_MID, midMode);
            registerMenus();
            toast('中键：' + MID_LABELS[midMode]);
        });
        regMenu('超级拖拽：' + (superDragOn ? '开' : '关'), function () {
            superDragOn = !superDragOn;
            storage.set(KEY_SD, superDragOn ? 1 : 0);
            registerMenus();
            toast(superDragOn ? '超级拖拽已开启：拖链接开新窗，向上拖为前台' : '超级拖拽已关闭');
        });
        regMenu('本站禁用超级拖拽：' + (sdDisabledHere() ? '是' : '否'), function () {
            var host = currentHostname();
            if (!host) return;
            var i = sdOffSites.indexOf(host);
            if (i === -1) sdOffSites.push(host);
            else sdOffSites.splice(i, 1);
            saveSdOffSites();
            registerMenus();
            toast(i === -1 ? '已在本站禁用超级拖拽' : '已在本站恢复超级拖拽');
        });
    }

    // Alt+Shift+L 循环切换 0→1→2，仅顶层窗口且开关打开时生效
    function enableHotkey() {
        if (window.top !== window.self || hotkeyBound) return;
        hotkeyBound = true;
        document.addEventListener('keydown', function (e) {
            if (!hotkeyOn) return;
            if (!e.altKey || !e.shiftKey) return;
            if (e.code !== 'KeyL' && e.key !== 'l' && e.key !== 'L') return;
            e.preventDefault();
            e.stopPropagation();
            applyMode((resolveMode() + 1) % 3);
            toast('模式：' + MODE_LABELS[resolveMode()]);
        }, true);
    }

    function boot() {
        modeSyncActive = enableModeSync();
        document.addEventListener('click', handleLinkClick, true);
        // 中键在现代浏览器只触发 auxclick，click 监听收不到
        document.addEventListener('auxclick', handleLinkClick, true);
        enableSuperDrag();
        if (linkifyEnabled) enableLinkify();

        if (window.top === window.self &&
            !document.getElementById(PANEL_ID) && document.body) {
            injectStyles();
            buildPanel();
            buildFab();
            applyFabSize(savedFabSize, false);
            enableFullscreenAware();
            enableViewportAware();
            enableWebFullscreenAware();
            syncPopover();
            enableHotkey();
            registerMenus();
            refreshSiteScope();
            scheduleFabIdle();
        }
    }

    /* 质询期间不构建 UI、不拦截点击：避免高 z-index 悬浮按钮遮挡 Turnstile，
       也避免全局 MutationObserver 增加验证计时开销。质询通常以整页跳转结束
       （新文档会重新 init）；此处轮询兜底原地替换 DOM 的场景 */
    function watchChallengeThenBoot() {
        var tries = 0;
        var timer = setInterval(function () {
            tries++;
            if (tries > 120 || !isCloudflareChallenge()) {
                clearInterval(timer);
                if (document.body) boot();
            }
        }, 500);
    }

    /* 初始化：UI 与拦截解耦——所有框架拦截链接，仅顶层窗口构建 UI；
       Cloudflare 质询页与 Turnstile 验证 iframe 延迟/完全跳过介入 */
    function init() {
        try {
            // Turnstile 验证运行在 challenges.cloudflare.com 跨域 iframe 内，不注入任何监听
            if (window.top !== window.self &&
                location.hostname === 'challenges.cloudflare.com') return;

            if (window.top === window.self &&
                !document.getElementById(PANEL_ID) && document.body &&
                isCloudflareChallenge()) {
                watchChallengeThenBoot();
                return;
            }
            boot();
        } catch (err) {
            try { console.warn('[链接打开方式控制器] 初始化异常:', err); } catch (x) {}
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
