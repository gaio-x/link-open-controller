// ==UserScript==
// @name         链接打开方式控制器
// @icon         data:image/png;base64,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
// @namespace    gaio-x
// @version      2.0.2
// @description  可自由拖动（支持触屏）的全局悬浮按钮：点击切换信息气泡(popover)显隐，气泡在靠近按钮的方位自动选位平滑展开并稳定常显；使用 GM_openInTab 可靠控制前后台打开，选项持久化；浏览器全屏与视频网页全屏（如B站网页全屏）均自动隐藏
// @author       gaio-x
// @match        *://*/*
// @match        file:///*
// @homepageURL  https://github.com/gaio-x/link-open-controller
// @supportURL   https://github.com/gaio-x/link-open-controller/issues
// @license      MIT
// @updateURL    https://raw.githubusercontent.com/gaio-x/link-open-controller/main/link-open-controller.user.js
// @downloadURL  https://raw.githubusercontent.com/gaio-x/link-open-controller/main/link-open-controller.user.js
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_openInTab
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_setClipboard
// @run-at       document-idle
// ==/UserScript==
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // src/core/rules.js
  var require_rules = __commonJS({
    "src/core/rules.js"(exports, module) {
      "use strict";
      var RULE_MAX = 200;
      var HOST_RE = /^(\*|(\*\.)?[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*)$/;
      function normalizeMode(v) {
        v = parseInt(v, 10);
        return v === 1 || v === 2 ? v : 0;
      }
      function normalizePattern(input) {
        var s = String(input == null ? "" : input).trim();
        if (!s) return "";
        s = s.replace(/^(?:\*|[a-z][a-z0-9+.-]*):\/\//i, "");
        s = s.replace(/^\/+/, function(m) {
          return m.length > 1 ? "" : m;
        });
        if (s.indexOf("//") === 0) s = s.slice(2);
        var cut = s.search(/[?#]/);
        if (cut !== -1) s = s.slice(0, cut);
        if (!s || /\s/.test(s)) return "";
        var slash = s.indexOf("/");
        var host = slash === -1 ? s : s.slice(0, slash);
        var path = slash === -1 ? "" : s.slice(slash);
        host = host.toLowerCase();
        if (!host || !HOST_RE.test(host)) return "";
        if (/^\/+$/.test(path)) path = "";
        if (path && /\\/.test(path)) return "";
        return host + path;
      }
      function escapeHost(s) {
        return s.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*");
      }
      function escapePath(s) {
        return s.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
      }
      var compileCache = {};
      function compilePattern(normalized) {
        if (!normalized) return null;
        if (Object.prototype.hasOwnProperty.call(compileCache, normalized)) return compileCache[normalized];
        var re = null;
        try {
          var slash = normalized.indexOf("/");
          var hostPart = slash === -1 ? normalized : normalized.slice(0, slash);
          var pathPart = slash === -1 ? "" : normalized.slice(slash);
          var hostSrc;
          if (hostPart === "*") hostSrc = "[^/]+";
          else if (hostPart.indexOf("*.") === 0) hostSrc = "(?:[^/]+\\.)?" + escapeHost(hostPart.slice(2));
          else if (hostPart.indexOf("www.") === 0) hostSrc = escapeHost(hostPart);
          else hostSrc = "(?:www\\.)?" + escapeHost(hostPart);
          var pathSrc;
          if (!pathPart) pathSrc = "(?:/.*)?";
          else if (pathPart.charAt(pathPart.length - 1) === "/") pathSrc = escapePath(pathPart.slice(0, -1)) + "(?:/.*)?";
          else pathSrc = escapePath(pathPart) + "/?";
          re = new RegExp("^" + hostSrc + pathSrc + "$");
        } catch (e) {
          re = null;
        }
        compileCache[normalized] = re;
        return re;
      }
      function describe(pattern) {
        var n = normalizePattern(pattern);
        if (!n) return null;
        var slash = n.indexOf("/");
        var hostPart = slash === -1 ? n : n.slice(0, slash);
        var pathPart = slash === -1 ? "" : n.slice(slash);
        var hostTier = hostPart === "*" ? 1 : hostPart.indexOf("*.") === 0 ? 2 : 3;
        var wildcards = (n.match(/\*/g) || []).length;
        return {
          pattern: n,
          hostPart,
          pathPart,
          hostTier,
          pathLen: pathPart.length,
          wildcards,
          score: pathPart.length * 100 + hostTier * 10 - wildcards
        };
      }
      function sortRules(rules) {
        var list = [];
        for (var i = 0; i < (rules || []).length; i++) {
          var r = rules[i];
          var d = r && describe(r.pattern);
          if (!d) continue;
          list.push({
            pattern: d.pattern,
            mode: normalizeMode(r.mode),
            hostTier: d.hostTier,
            pathLen: d.pathLen,
            wildcards: d.wildcards,
            score: d.score,
            index: i
          });
        }
        list.sort(function(a, b) {
          return b.pathLen - a.pathLen || b.hostTier - a.hostTier || a.wildcards - b.wildcards || a.index - b.index;
        });
        return list;
      }
      function matchRule(host, path, rules) {
        host = String(host || "").toLowerCase();
        if (!host) return null;
        path = path || "/";
        var target = host + path;
        var sorted = sortRules(rules);
        for (var i = 0; i < sorted.length; i++) {
          var re = compilePattern(sorted[i].pattern);
          if (!re) continue;
          try {
            if (re.test(target)) {
              return { pattern: sorted[i].pattern, mode: sorted[i].mode, score: sorted[i].score };
            }
          } catch (e) {
          }
        }
        return null;
      }
      function upsertRule(rules, pattern, mode) {
        var p = normalizePattern(pattern);
        if (!p) return false;
        var list = rules || [];
        for (var i = 0; i < list.length; i++) {
          if (normalizePattern(list[i].pattern) === p) {
            list[i].pattern = p;
            list[i].mode = normalizeMode(mode);
            return true;
          }
        }
        if (list.length >= RULE_MAX) list.shift();
        list.push({ pattern: p, mode: normalizeMode(mode) });
        return true;
      }
      function removeRule(rules, pattern) {
        var p = normalizePattern(pattern);
        if (!p || !rules) return false;
        for (var i = 0; i < rules.length; i++) {
          if (normalizePattern(rules[i].pattern) === p) {
            rules.splice(i, 1);
            return true;
          }
        }
        return false;
      }
      function findRule(rules, pattern) {
        var p = normalizePattern(pattern);
        if (!p || !rules) return null;
        for (var i = 0; i < rules.length; i++) {
          if (normalizePattern(rules[i].pattern) === p) return rules[i];
        }
        return null;
      }
      module.exports = {
        RULE_MAX,
        normalizeMode,
        normalizePattern,
        compilePattern,
        describe,
        sortRules,
        matchRule,
        upsertRule,
        removeRule,
        findRule
      };
    }
  });

  // src/core/schema.js
  var require_schema = __commonJS({
    "src/core/schema.js"(exports, module) {
      "use strict";
      var rulesLib4 = require_rules();
      var SCHEMA = 3;
      var APP = "link-open-controller";
      function clampNum(v, min, max, def) {
        var n = typeof v === "number" ? v : parseFloat(v);
        if (!isFinite(n)) return def;
        if (n < min) return min;
        if (n > max) return max;
        return n;
      }
      function normalizeCfg(raw, opts) {
        var iconCount = opts && opts.iconCount || 12;
        raw = raw && typeof raw === "object" ? raw : {};
        var ui = raw.ui && typeof raw.ui === "object" ? raw.ui : {};
        var bh = raw.behavior && typeof raw.behavior === "object" ? raw.behavior : {};
        var cfg2 = {
          schema: SCHEMA,
          app: APP,
          mode: rulesLib4.normalizeMode(raw.mode),
          rules: [],
          siteDisabled: [],
          ui: {
            icon: Math.floor(clampNum(ui.icon, 0, iconCount - 1, 0)),
            opacity: clampNum(ui.opacity, 0.2, 1, 1),
            size: Math.round(clampNum(ui.size, 40, 120, 80)),
            pos: null,
            open: clampNum(ui.open, 0, 1, 0) ? 1 : 0
          },
          behavior: {
            linkify: clampNum(bh.linkify, 0, 1, 0) ? 1 : 0
          }
        };
        if (ui.pos && typeof ui.pos === "object" && typeof ui.pos.x === "number" && typeof ui.pos.y === "number" && isFinite(ui.pos.x) && isFinite(ui.pos.y)) {
          cfg2.ui.pos = { x: Math.round(ui.pos.x), y: Math.round(ui.pos.y) };
        }
        var list = Array.isArray(raw.rules) ? raw.rules : [];
        var index = {};
        for (var i = 0; i < list.length; i++) {
          var r = list[i];
          if (!r || typeof r !== "object") continue;
          var p = rulesLib4.normalizePattern(r.pattern);
          if (!p) continue;
          var m = rulesLib4.normalizeMode(r.mode);
          if (Object.prototype.hasOwnProperty.call(index, p)) {
            cfg2.rules[index[p]].mode = m;
          } else if (cfg2.rules.length < rulesLib4.RULE_MAX) {
            index[p] = cfg2.rules.length;
            cfg2.rules.push({ pattern: p, mode: m });
          }
        }
        var sd = Array.isArray(raw.siteDisabled) ? raw.siteDisabled : [];
        for (var j = 0; j < sd.length && cfg2.siteDisabled.length < rulesLib4.RULE_MAX; j++) {
          if (typeof sd[j] !== "string") continue;
          var h = sd[j].trim().toLowerCase();
          if (!h || /[\/\s?#*]/.test(h)) continue;
          if (cfg2.siteDisabled.indexOf(h) === -1) cfg2.siteDisabled.push(h);
        }
        return cfg2;
      }
      function parseMaybeJson(v, fallback) {
        if (v == null) return fallback;
        if (typeof v === "string") {
          if (!v) return fallback;
          try {
            return JSON.parse(v);
          } catch (e) {
            return fallback;
          }
        }
        return typeof v === "object" ? v : fallback;
      }
      function migrateLegacy(legacy, opts) {
        legacy = legacy || {};
        var raw = {
          mode: legacy.loc_mode,
          rules: [],
          siteDisabled: [],
          ui: {
            icon: legacy.loc_icon,
            opacity: legacy.loc_opacity,
            size: legacy.loc_size,
            pos: parseMaybeJson(legacy.loc_pos, null),
            open: legacy.loc_open !== void 0 ? legacy.loc_open : legacy.loc_pinned
          },
          behavior: { linkify: legacy.loc_linkify }
        };
        var site = parseMaybeJson(legacy.loc_site, null);
        if (site && typeof site === "object") {
          Object.keys(site).forEach(function(k) {
            raw.rules.push({ pattern: k, mode: site[k] });
          });
        }
        var scope = parseMaybeJson(legacy.loc_scope, null);
        if (scope && typeof scope === "object") {
          var modeMap = {};
          if (scope.mode && typeof scope.mode === "object") {
            Object.keys(scope.mode).forEach(function(k) {
              modeMap[String(k).trim().toLowerCase()] = scope.mode[k];
            });
          }
          var on = Array.isArray(scope.on) ? scope.on : [];
          on.forEach(function(h) {
            var host = String(h == null ? "" : h).trim().toLowerCase();
            if (!host) return;
            var m = parseInt(modeMap[host], 10);
            if (!(m === 0 || m === 1 || m === 2)) return;
            var p = rulesLib4.normalizePattern(host);
            if (!p) return;
            var found = false;
            for (var i = 0; i < raw.rules.length; i++) {
              if (rulesLib4.normalizePattern(raw.rules[i].pattern) === p) {
                raw.rules[i].mode = m;
                found = true;
                break;
              }
            }
            if (!found) raw.rules.push({ pattern: p, mode: m });
          });
        }
        return normalizeCfg(raw, opts);
      }
      function fromV2Config(config, opts) {
        config = config || {};
        return migrateLegacy({
          loc_mode: config.mode,
          loc_site: JSON.stringify(config.siteRules || {}),
          loc_scope: JSON.stringify(config.scope || {}),
          loc_icon: config.icon,
          loc_opacity: config.opacity,
          loc_size: config.size,
          loc_pos: config.pos ? JSON.stringify(config.pos) : null,
          loc_open: config.open,
          loc_linkify: config.linkify
        }, opts);
      }
      module.exports = {
        SCHEMA,
        APP,
        normalizeCfg,
        migrateLegacy,
        fromV2Config
      };
    }
  });

  // src/core/decision.js
  var require_decision = __commonJS({
    "src/core/decision.js"(exports, module) {
      "use strict";
      var rulesLib4 = require_rules();
      function resolveMode(host, path, cfg2) {
        cfg2 = cfg2 || {};
        var hit = rulesLib4.matchRule(host, path, cfg2.rules || []);
        if (hit) {
          return { mode: hit.mode, source: "rule", ruleKey: hit.pattern, score: hit.score };
        }
        var m = rulesLib4.normalizeMode(cfg2.mode);
        return { mode: m, source: "global", ruleKey: null, score: 0 };
      }
      module.exports = { resolveMode };
    }
  });

  // src/core/gate.js
  var require_gate = __commonJS({
    "src/core/gate.js"(exports, module) {
      "use strict";
      var REASON_LABELS = {
        "iframe": "iframe 内",
        "cf-challenge": "Cloudflare 质询",
        "third-party": "第三方脚本让行",
        "site-disabled": "本站让行",
        "self-anchor": "脚本自身元素",
        "special-protocol": "特殊协议/空链接",
        "modifier": "修饰键"
      };
      function block(reason, detail) {
        return { allow: false, reason, detail: detail || "" };
      }
      function evaluateGate(ev, env) {
        ev = ev || {};
        env = env || {};
        if (env.iframe) return block("iframe");
        if (env.challenge) return block("cf-challenge");
        if (env.thirdParty && env.thirdParty.active) return block("third-party", env.thirdParty.name || "");
        if (env.siteDisabled) return block("site-disabled");
        if (ev.selfAnchor) return block("self-anchor");
        if (ev.specialProtocol) return block("special-protocol");
        if (ev.modifier) return block("modifier", ev.modifier);
        return { allow: true, reason: "", detail: "" };
      }
      function reasonLabel(reason) {
        return REASON_LABELS[reason] || reason || "";
      }
      module.exports = {
        REASON_LABELS,
        evaluateGate,
        reasonLabel
      };
    }
  });

  // src/icons.js
  var ICON_SKINS = [
    "data:image/webp;base64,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",
    "data:image/webp;base64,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",
    "data:image/webp;base64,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",
    "data:image/webp;base64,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",
    "data:image/webp;base64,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",
    "data:image/webp;base64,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",
    "data:image/webp;base64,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",
    "data:image/webp;base64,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",
    "data:image/webp;base64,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",
    "data:image/webp;base64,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",
    "data:image/webp;base64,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",
    "data:image/webp;base64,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"
  ];
  var ICON_NAMES = ["独角兽", "独角兽2", "独角兽3", "安克雷奇", "贝劳森林", "柴郡", "马克斯·殷麦曼", "四万十", "瓦尔帕莱索", "雅努斯", "时崎狂三", "内置线框"];

  // src/platform/storage.js
  var import_schema = __toESM(require_schema());
  var CFG_KEY = "loc_cfg";
  var LEGACY_KEYS = [
    "loc_mode",
    "loc_site",
    "loc_scope",
    "loc_icon",
    "loc_opacity",
    "loc_size",
    "loc_pos",
    "loc_open",
    "loc_pinned",
    "loc_linkify"
  ];
  function rawGet(key, def) {
    try {
      if (typeof GM_getValue === "function") return GM_getValue(key, def);
    } catch (e) {
    }
    try {
      var v = window.localStorage.getItem(key);
      return v === null ? def : v;
    } catch (e) {
      return def;
    }
  }
  function rawSet(key, val) {
    try {
      if (typeof GM_setValue === "function") {
        GM_setValue(key, val);
        return;
      }
    } catch (e) {
    }
    try {
      window.localStorage.setItem(key, val);
    } catch (e) {
    }
  }
  function loadCfg(iconCount) {
    var raw = rawGet(CFG_KEY, null);
    var obj = null;
    if (typeof raw === "string" && raw) {
      try {
        obj = JSON.parse(raw);
      } catch (e) {
        obj = null;
      }
    } else if (raw && typeof raw === "object") {
      obj = raw;
    }
    if (obj && obj.schema === import_schema.default.SCHEMA) {
      return import_schema.default.normalizeCfg(obj, { iconCount });
    }
    var legacy = {};
    var hasLegacy = false;
    for (var i = 0; i < LEGACY_KEYS.length; i++) {
      var v = rawGet(LEGACY_KEYS[i], void 0);
      legacy[LEGACY_KEYS[i]] = v;
      if (v !== void 0) hasLegacy = true;
    }
    if (hasLegacy) {
      var migrated = import_schema.default.migrateLegacy(legacy, { iconCount });
      rawSet(CFG_KEY, JSON.stringify(migrated));
      return migrated;
    }
    return import_schema.default.normalizeCfg(null, { iconCount });
  }
  function saveCfg(cfg2) {
    rawSet(CFG_KEY, JSON.stringify(cfg2));
  }

  // src/app.js
  var import_rules3 = __toESM(require_rules());
  var import_schema2 = __toESM(require_schema());
  var import_decision3 = __toESM(require_decision());
  var import_gate2 = __toESM(require_gate());

  // src/runtime/click.js
  var import_gate = __toESM(require_gate());
  var import_decision = __toESM(require_decision());

  // src/platform/tabs.js
  function dispatchAnchor(url, background) {
    var a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("data-loc-self", "1");
    document.body.appendChild(a);
    var ev;
    try {
      ev = new MouseEvent("click", {
        view: window,
        bubbles: true,
        cancelable: true,
        ctrlKey: !!background,
        metaKey: !!background
      });
    } catch (e) {
      ev = document.createEvent("MouseEvents");
      ev.initMouseEvent(
        "click",
        true,
        true,
        window,
        0,
        0,
        0,
        0,
        0,
        !!background,
        false,
        false,
        false,
        0,
        null
      );
    }
    a.dispatchEvent(ev);
    if (a.parentNode) a.parentNode.removeChild(a);
  }
  function openTab(url, active2) {
    if (typeof GM_openInTab === "function") {
      try {
        GM_openInTab(url, {
          active: active2,
          setParent: true,
          noopener: true,
          insert: true
        });
        return;
      } catch (e) {
      }
    }
    if (active2) {
      var w = null;
      try {
        w = window.open(url, "_blank");
      } catch (e) {
      }
      if (w) {
        try {
          w.opener = null;
        } catch (e) {
        }
      } else {
        dispatchAnchor(url, false);
      }
    } else {
      dispatchAnchor(url, true);
    }
  }

  // src/runtime/challenge.js
  var challengeMode = false;
  var listeners = [];
  var presenceTimer = null;
  var bootWatchTimer = null;
  function isCloudflareChallenge() {
    try {
      var d = document;
      if (typeof window._cf_chl_opt !== "undefined") return true;
      if (d.getElementById("challenge-stage") || d.getElementById("challenge-running") || d.getElementById("challenge-error-text")) return true;
      if (d.getElementById("challenge-form") || d.getElementById("cf-please-wait") || d.getElementById("cf-challenge-running")) return true;
      var wrap = d.getElementById("cf-wrapper");
      if (wrap && wrap.querySelector("#cf-content,.cf-turnstile,#turnstile-wrapper")) return true;
      var scripts = d.getElementsByTagName("script");
      for (var i = 0; i < scripts.length; i++) {
        var src = scripts[i].src || "";
        if (src.indexOf("/cdn-cgi/challenge-platform/") !== -1 && src.indexOf("orchestrate") !== -1) return true;
      }
    } catch (e) {
    }
    return false;
  }
  function isCloudflareOwnFrame() {
    try {
      var host = (location.hostname || "").toLowerCase();
      var path = location.pathname || "";
      if (host === "challenges.cloudflare.com" || /\.challenges\.cloudflare\.com$/.test(host)) return true;
      if (path.indexOf("/cdn-cgi/challenge-platform/") !== -1) return true;
      if (/\.cloudflare\.com$/.test(host) && path.indexOf("/cdn-cgi/") !== -1) return true;
    } catch (e) {
    }
    return false;
  }
  function isActive() {
    return challengeMode;
  }
  function onChange(fn) {
    listeners.push(fn);
  }
  function setMode(on) {
    if (on === challengeMode) return;
    challengeMode = on;
    try {
      document.documentElement.classList.toggle("loc-challenge", on);
    } catch (e) {
    }
    for (var i = 0; i < listeners.length; i++) {
      try {
        listeners[i](on);
      } catch (e2) {
      }
    }
  }
  function startPresenceWatch() {
    if (window.top !== window.self || presenceTimer) return;
    var startedAt = Date.now();
    function tick() {
      var isCf = isCloudflareChallenge();
      if (isCf && !challengeMode) setMode(true);
      else if (!isCf && challengeMode) setMode(false);
      var delay = challengeMode || Date.now() - startedAt < 15e3 ? 1e3 : 3e3;
      presenceTimer = setTimeout(tick, delay);
    }
    presenceTimer = setTimeout(tick, 1e3);
  }
  function watchThenBoot(onReady) {
    if (bootWatchTimer) return;
    var startedAt = Date.now();
    bootWatchTimer = setInterval(function() {
      if (!isCloudflareChallenge()) {
        clearInterval(bootWatchTimer);
        bootWatchTimer = null;
        if (document.body) onReady();
        return;
      }
      if (Date.now() - startedAt > 10 * 60 * 1e3) {
        clearInterval(bootWatchTimer);
        bootWatchTimer = null;
      }
    }, 500);
  }

  // src/platform/env.js
  function snapshot(ctx2, thirdPartyUiName) {
    return {
      iframe: false,
      challenge: isActive() || isCloudflareChallenge(),
      thirdParty: thirdPartyUiName ? { active: true, name: thirdPartyUiName } : { active: false, name: "" },
      siteDisabled: ctx2.isSiteDisabled()
    };
  }

  // src/runtime/thirdparty.js
  var ADAPTERS = [
    {
      name: "comic-looms",
      label: "漫画织机",
      container: "#ehvp-base",
      detect: function() {
        try {
          return !!document.getElementById("ehvp-base");
        } catch (e) {
          return false;
        }
      },
      readerOpen: function() {
        try {
          var base = document.getElementById("ehvp-base");
          var root = base && base.shadowRoot;
          if (!root) return false;
          var wrap = root.querySelector(".ehvp-root");
          if (wrap && !wrap.classList.contains("ehvp-root-collapse")) return true;
          var big = root.querySelector("#big-img-frame");
          if (big && !big.classList.contains("big-img-frame-collapse")) return true;
        } catch (e) {
        }
        return false;
      }
    }
  ];
  function matchSelector(el, sel) {
    if (!el || el.nodeType !== 1 || !el.matches) return false;
    try {
      return el.matches(sel);
    } catch (e) {
      return false;
    }
  }
  function status() {
    for (var i = 0; i < ADAPTERS.length; i++) {
      try {
        if (ADAPTERS[i].detect()) {
          var open = false;
          try {
            open = !!(ADAPTERS[i].readerOpen && ADAPTERS[i].readerOpen());
          } catch (e) {
          }
          return { active: true, engaged: open, name: ADAPTERS[i].name, label: ADAPTERS[i].label };
        }
      } catch (e) {
      }
    }
    return { active: false, engaged: false, name: "", label: "" };
  }
  function active() {
    return status().active;
  }
  function engagedName() {
    for (var i = 0; i < ADAPTERS.length; i++) {
      var a = ADAPTERS[i];
      try {
        if (a.detect() && a.readerOpen && a.readerOpen()) return a.name;
      } catch (e) {
      }
    }
    return "";
  }
  function uiAncestor(el, path) {
    for (var i = 0; i < ADAPTERS.length; i++) {
      var sel = ADAPTERS[i].container;
      if (!sel) continue;
      if (path && path.length) {
        for (var j = 0; j < path.length; j++) {
          if (matchSelector(path[j], sel)) return ADAPTERS[i].name;
        }
      }
      var cur = el;
      while (cur) {
        if (matchSelector(cur, sel)) return ADAPTERS[i].name;
        if (cur.parentElement) {
          cur = cur.parentElement;
          continue;
        }
        var root = cur.getRootNode ? cur.getRootNode() : null;
        if (root && root.host) {
          cur = root.host;
          continue;
        }
        break;
      }
    }
    return "";
  }
  function yieldName(el, path) {
    var n = uiAncestor(el, path);
    if (n) return n;
    return engagedName();
  }

  // src/runtime/click.js
  var SPECIAL_PROTOCOL_RE = /^(javascript|mailto|tel|sms|data|about|blob|view-source|chrome|chrome-extension|moz-extension|ms-browser-extension|file):/i;
  var PANEL_ID = "loc-panel";
  var FAB_ID = "loc-fab";
  var RULES_ID = "loc-rules";
  var recent = [];
  function getRecent() {
    return recent.slice();
  }
  function record(entry) {
    recent.push(entry);
    if (recent.length > 10) recent.shift();
  }
  function findAnchor(path, target) {
    if (path) {
      for (var i = 0; i < path.length; i++) {
        var n = path[i];
        if (n.nodeType === 1 && n.tagName && n.tagName.toLowerCase() === "a") return n;
      }
      return null;
    }
    return target && target.closest ? target.closest("a") : null;
  }
  function getAnchorUrl(a) {
    var raw = a.getAttribute("href");
    if (raw === null || raw === "") return "";
    if (typeof a.href === "string") return a.href;
    if (a.href && typeof a.href.baseVal === "string") return a.href.baseVal;
    return raw;
  }
  function modifierOf(e) {
    if (e.ctrlKey) return "ctrl";
    if (e.metaKey) return "meta";
    if (e.shiftKey) return "shift";
    if (e.altKey) return "alt";
    return "";
  }
  function onClick(ctx2, e) {
    try {
      if (e.button !== 0) return;
      if (e.defaultPrevented) return;
      var path = typeof e.composedPath === "function" ? e.composedPath() : null;
      var a = findAnchor(path, e.target);
      if (!a) return;
      var rawAttr = a.getAttribute("href");
      var url = getAnchorUrl(a);
      var selfAnchor = !!(a.hasAttribute && a.hasAttribute("data-loc-self")) || !!(a.closest && a.closest("#" + PANEL_ID + ",#" + FAB_ID + ",#" + RULES_ID));
      var special = rawAttr === null || rawAttr === "" || rawAttr.replace(/\s/g, "") === "" || rawAttr.charAt(0) === "#" || !url || SPECIAL_PROTOCOL_RE.test(url) || !!(a.hasAttribute && a.hasAttribute("download"));
      var g = import_gate.default.evaluateGate(
        { modifier: modifierOf(e), specialProtocol: special, selfAnchor },
        snapshot(ctx2, yieldName(a, path))
      );
      if (!g.allow) {
        if (!selfAnchor) {
          record({ t: Date.now(), url: url || "", mode: null, source: "", ruleKey: null, result: "blocked", reason: g.reason });
        }
        return;
      }
      var dec = import_decision.default.resolveMode(ctx2.host(), ctx2.path(), ctx2.cfg);
      if (dec.mode === 0) {
        record({ t: Date.now(), url, mode: 0, source: dec.source, ruleKey: dec.ruleKey, result: "ignored", reason: "" });
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      record({ t: Date.now(), url, mode: dec.mode, source: dec.source, ruleKey: dec.ruleKey, result: "opened", reason: "" });
      openTab(url, dec.mode === 1);
    } catch (err) {
      try {
        console.warn("[链接打开方式控制器] 点击处理异常:", err);
      } catch (x) {
      }
    }
  }
  function init(ctx2) {
    document.addEventListener("click", function(e) {
      onClick(ctx2, e);
    }, true);
  }

  // src/runtime/linkify.js
  var LINKIFY_SKIP_TAGS = {
    SCRIPT: 1,
    STYLE: 1,
    TEXTAREA: 1,
    INPUT: 1,
    SELECT: 1,
    OPTION: 1,
    NOSCRIPT: 1,
    A: 1,
    BUTTON: 1,
    TITLE: 1,
    SVG: 1
  };
  var LINKIFY_TRAIL = ".,!?;:，。、！？；：…";
  var LINKIFY_PAIRS = { ")": "(", "]": "[", "}": "{", "）": "（", "】": "【", "」": "「", "』": "「" };
  var LINKIFY_MAX_NODES = 400;
  var LINKIFY_MAX_ROOTS = 30;
  var PANEL_ID2 = "loc-panel";
  var FAB_ID2 = "loc-fab";
  var observer = null;
  var pending = [];
  var rafScheduled = false;
  var guard = false;
  var seen = null;
  try {
    seen = /* @__PURE__ */ new WeakSet();
  } catch (e) {
    seen = null;
  }
  function createRe() {
    return /https?:\/\/[^\s<>"']+/gi;
  }
  function trimUrl(raw) {
    var end = raw.length;
    while (end > 0) {
      var ch = raw.charAt(end - 1);
      if (LINKIFY_TRAIL.indexOf(ch) !== -1) {
        end--;
        continue;
      }
      var opener = LINKIFY_PAIRS[ch];
      if (opener) {
        var openCount = 0, closeCount = 0;
        for (var k = 0; k < end; k++) {
          if (raw.charAt(k) === opener) openCount++;
          if (raw.charAt(k) === ch) closeCount++;
        }
        if (closeCount > openCount) {
          end--;
          continue;
        }
      }
      break;
    }
    return raw.slice(0, end);
  }
  function isEditable(el) {
    while (el) {
      if (el.isContentEditable === true) return true;
      if (el.getAttribute) {
        var ce = el.getAttribute("contenteditable");
        if (ce === "" || ce === "true") return true;
      }
      el = el.parentElement;
    }
    return false;
  }
  function linkifyTextNode(node) {
    if (seen && seen.has(node)) return;
    var text = node.nodeValue;
    var re = createRe();
    var match, last = 0, frag = null, changed = false;
    while (match = re.exec(text)) {
      var rawUrl = match[0];
      var url = trimUrl(rawUrl);
      if (url.length < 10) continue;
      var endIdx = match.index + url.length;
      if (!frag) frag = document.createDocumentFragment();
      if (match.index > last) {
        frag.appendChild(document.createTextNode(text.slice(last, match.index)));
      }
      var a = document.createElement("a");
      a.href = url;
      a.className = "loc-linkified";
      a.textContent = url;
      frag.appendChild(a);
      last = endIdx;
      changed = true;
    }
    if (!changed || !frag) return;
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    if (seen) seen.add(node);
    var parent = node.parentNode;
    if (parent) {
      guard = true;
      parent.replaceChild(frag, node);
      guard = false;
    }
  }
  function scan(root) {
    if (!root || !root.nodeType) return;
    try {
      var walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: function(n) {
            var v = n.nodeValue;
            if (!v || v.length < 10) return NodeFilter.FILTER_REJECT;
            if (seen && seen.has(n)) return NodeFilter.FILTER_REJECT;
            var p = n.parentElement;
            if (!p) return NodeFilter.FILTER_REJECT;
            if (LINKIFY_SKIP_TAGS[p.tagName]) return NodeFilter.FILTER_REJECT;
            if (p.closest && p.closest("a,#" + PANEL_ID2 + ",#" + FAB_ID2)) return NodeFilter.FILTER_REJECT;
            if (isEditable(p)) return NodeFilter.FILTER_REJECT;
            return createRe().test(v) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
          }
        }
      );
      var nodes = [];
      var cur;
      while (cur = walker.nextNode()) {
        nodes.push(cur);
        if (nodes.length >= LINKIFY_MAX_NODES) break;
      }
      for (var i = 0; i < nodes.length; i++) linkifyTextNode(nodes[i]);
    } catch (e) {
    }
  }
  function scheduleFlush() {
    if (rafScheduled) return;
    rafScheduled = true;
    var raf = window.requestAnimationFrame || function(cb) {
      return window.setTimeout(function() {
        cb(Date.now());
      }, 16);
    };
    raf(function() {
      rafScheduled = false;
      var batch = pending;
      pending = [];
      var roots = [];
      var i, j, n, r, dup;
      for (i = 0; i < batch.length; i++) {
        n = batch[i];
        r = n.nodeType === 3 ? n.parentNode : n;
        if (!r || !r.nodeType) continue;
        dup = false;
        for (j = 0; j < roots.length; j++) {
          if (roots[j] === r || roots[j].contains(r)) {
            dup = true;
            break;
          }
        }
        if (!dup) roots.push(r);
        if (roots.length >= LINKIFY_MAX_ROOTS) {
          i++;
          break;
        }
      }
      for (; i < batch.length; i++) pending.push(batch[i]);
      if (pending.length) scheduleFlush();
      guard = true;
      for (var t = 0; t < roots.length; t++) scan(roots[t]);
      guard = false;
    });
  }
  function onMutations(mutations) {
    if (guard || isActive()) return;
    if (active()) {
      disable();
      return;
    }
    for (var i = 0; i < mutations.length; i++) {
      var m = mutations[i];
      if (m.type === "childList") {
        for (var j = 0; j < m.addedNodes.length; j++) {
          var node = m.addedNodes[j];
          if (node.nodeType === 1 || node.nodeType === 3) pending.push(node);
        }
      } else if (m.type === "characterData") {
        pending.push(m.target);
      }
    }
    if (pending.length) scheduleFlush();
  }
  function enable(ctx2) {
    if (observer || !document.body) return false;
    if (isActive() || active()) return false;
    guard = true;
    scan(document.body);
    guard = false;
    observer = new MutationObserver(onMutations);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return true;
  }
  function disable() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    pending = [];
  }

  // src/ui/tokens.js
  var T = {
    primary: "#3b7bf0",
    primaryHover: "#5a95ff",
    primaryText: "#2563eb",
    primarySoft: "#eef4ff",
    text: "#1f2328",
    textBody: "#333",
    textSecondary: "#5f6368",
    textMuted: "#80868b",
    border: "#dadce0",
    borderSoft: "rgba(0,0,0,.06)",
    card: "#fff",
    surfaceMuted: "#fafbfc",
    warnText: "#8a5a00",
    warnBg: "#fff7e6",
    warnBorder: "rgba(249,171,0,.35)",
    danger: "#d93025",
    radiusPanel: "12px",
    radiusCard: "8px",
    radiusBtn: "6px",
    font: '-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif'
  };

  // src/ui/styles.js
  var PANEL_ID3 = "loc-panel";
  var FAB_ID3 = "loc-fab";
  var STYLE_ID = "loc-style";
  var RULES_ID2 = "loc-rules";
  var TOAST_ID = "loc-toast";
  var PANEL_W = 200;
  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css = "#" + PANEL_ID3 + "{position:fixed;width:" + PANEL_W + "px;left:0;top:0;font-family:" + T.font + ";color:" + T.text + ";background:rgba(255,255,255,var(--loc-alpha,1));border:1px solid rgba(0,0,0,.09);border-radius:" + T.radiusPanel + ";box-shadow:0 8px 28px rgba(0,0,0,.20),0 1px 4px rgba(0,0,0,.10);max-height:calc(100vh - 16px);overflow-x:hidden;overflow-y:auto;-webkit-user-select:none;user-select:none;box-sizing:border-box;transform-origin:bottom right;opacity:0;transform:scale(.9);visibility:hidden;pointer-events:none;transition:opacity .18s ease,transform .2s cubic-bezier(.2,.9,.3,1.2),visibility 0s linear .2s;}#" + PANEL_ID3 + ".loc-open{opacity:1;transform:scale(1);visibility:visible;pointer-events:auto;transition:opacity .18s ease,transform .22s cubic-bezier(.2,.9,.3,1.2),visibility 0s;}#" + PANEL_ID3 + ".loc-translucent{-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);}#" + PANEL_ID3 + " .loc-head{display:flex;align-items:center;justify-content:space-between;padding:6px 8px 6px 10px;border-bottom:1px solid " + T.borderSoft + ";}#" + PANEL_ID3 + " .loc-head-title{font-size:13px;font-weight:600;color:" + T.text + ";}#" + PANEL_ID3 + " .loc-icon-btn{width:20px;height:20px;padding:0;margin:0;border:1px solid " + T.border + ";border-radius:5px;background:transparent;color:" + T.textMuted + ";font:inherit;font-size:12px;line-height:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;}#" + PANEL_ID3 + " .loc-icon-btn:hover{border-color:" + T.primaryHover + ";color:" + T.primaryText + ";}#" + PANEL_ID3 + " .loc-tools{display:flex;align-items:center;gap:5px;padding:6px 8px;border-bottom:1px solid " + T.borderSoft + ";}#" + PANEL_ID3 + " .loc-mini{flex:1 1 0;min-width:0;margin:0;padding:0 4px;height:24px;font:inherit;font-size:11px;line-height:22px;white-space:nowrap;color:" + T.textSecondary + ";background:rgba(255,255,255,var(--loc-alpha,1));border:1px solid " + T.border + ";border-radius:" + T.radiusBtn + ";cursor:pointer;-webkit-appearance:none;appearance:none;overflow:hidden;text-overflow:ellipsis;transition:background-color .12s ease,border-color .12s ease,color .12s ease;}#" + PANEL_ID3 + " .loc-mini:hover{border-color:" + T.primaryHover + ";color:" + T.primaryText + ";background:#f4f8ff;}#" + PANEL_ID3 + " .loc-mini:active{transform:scale(.96);}#" + PANEL_ID3 + " .loc-status{margin:7px 8px 0;padding:7px 9px;border-radius:" + T.radiusCard + ";background:" + T.primarySoft + ";border:1px solid rgba(59,123,240,.18);}#" + PANEL_ID3 + " .loc-status.loc-status-disabled{background:" + T.warnBg + ";border-color:" + T.warnBorder + ";}#" + PANEL_ID3 + " .loc-status-host{font-size:11px;color:" + T.textMuted + ";white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}#" + PANEL_ID3 + " .loc-status-mode{font-size:15px;font-weight:600;color:" + T.text + ";line-height:1.3;margin-top:1px;}#" + PANEL_ID3 + " .loc-status-src{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:2px;font-size:11px;color:" + T.textMuted + ";}#" + PANEL_ID3 + " .loc-src-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}#" + PANEL_ID3 + " .loc-link{flex:none;margin:0;padding:0 2px;border:none;background:transparent;color:" + T.primary + ";font:inherit;font-size:11px;cursor:pointer;text-decoration:underline;}#" + PANEL_ID3 + " .loc-appearance{margin-top:7px;}#" + PANEL_ID3 + " .loc-fold{display:flex;width:100%;box-sizing:border-box;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;margin:0;border:none;border-top:1px solid " + T.borderSoft + ";background:transparent;font:inherit;font-size:11px;color:" + T.text + ";cursor:pointer;text-align:left;}#" + PANEL_ID3 + " .loc-fold-sub{color:" + T.textMuted + ";font-size:11px;white-space:nowrap;}#" + PANEL_ID3 + " .loc-appearance-body{padding:2px 8px 6px;border-top:1px solid rgba(0,0,0,.04);}#" + PANEL_ID3 + " .loc-appearance-body[hidden]{display:none;}#" + PANEL_ID3 + " .loc-skins-label{font-size:11px;color:" + T.textMuted + ";padding:4px 2px;}#" + PANEL_ID3 + " .loc-skins-row{display:flex;flex-wrap:wrap;gap:4px;justify-content:flex-start;max-height:120px;overflow-y:auto;}#" + PANEL_ID3 + " .loc-skin{width:26px;height:26px;padding:1px;margin:0;border:1px solid " + T.border + ";border-radius:6px;background:rgba(255,255,255,var(--loc-alpha,1));cursor:pointer;-webkit-appearance:none;appearance:none;display:flex;align-items:center;justify-content:center;transition:border-color .12s ease,box-shadow .12s ease,transform .08s ease;}#" + PANEL_ID3 + " .loc-skin img{width:100%;height:100%;display:block;object-fit:contain;pointer-events:none;-webkit-user-drag:none;}#" + PANEL_ID3 + " .loc-skin:hover{border-color:" + T.primaryHover + ";}#" + PANEL_ID3 + " .loc-skin:active{transform:scale(.92);}#" + PANEL_ID3 + " .loc-skin.loc-skin-on{border-color:" + T.primary + ";box-shadow:0 0 0 2px rgba(59,123,240,.25);}#" + PANEL_ID3 + " .loc-row{display:flex;align-items:center;gap:6px;padding-top:6px;}#" + PANEL_ID3 + " .loc-row-label{width:52px;flex:none;font-size:11px;color:" + T.textMuted + ";white-space:nowrap;}#" + PANEL_ID3 + " .loc-row input[type=range]{flex:1;min-width:0;margin:0;height:14px;cursor:pointer;accent-color:" + T.primary + ";}#" + PANEL_ID3 + " .loc-size-value{color:" + T.textMuted + ";}#" + PANEL_ID3 + " .loc-core{border-top:1px solid " + T.borderSoft + ";}#" + PANEL_ID3 + " .loc-row-inline{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:8px 10px 6px;}#" + PANEL_ID3 + " .loc-row-inline .loc-label{font-size:12px;color:" + T.text + ";}#" + PANEL_ID3 + " .loc-sec{padding:6px 10px 8px;border-top:1px solid rgba(0,0,0,.05);}#" + PANEL_ID3 + " .loc-sec-label{font-size:11px;color:" + T.textMuted + ";margin-bottom:4px;}#" + PANEL_ID3 + " .loc-seg{display:flex;border:1px solid " + T.border + ";border-radius:" + T.radiusCard + ";overflow:hidden;background:rgba(255,255,255,var(--loc-alpha,1));}#" + PANEL_ID3 + " .loc-seg button{flex:1 1 0;min-width:0;margin:0;padding:0;height:28px;border:none;border-right:1px solid " + T.border + ";background:transparent;font:inherit;font-size:11px;color:" + T.textSecondary + ";cursor:pointer;white-space:nowrap;-webkit-appearance:none;appearance:none;}#" + PANEL_ID3 + " .loc-seg button:last-child{border-right:none;}#" + PANEL_ID3 + " .loc-seg button:hover{background:#f4f8ff;color:" + T.primaryText + ";}#" + PANEL_ID3 + " .loc-seg button.loc-active,#" + PANEL_ID3 + " .loc-seg button.loc-active:hover{background:" + T.primary + ";color:#fff;font-weight:600;}#" + PANEL_ID3 + " .loc-quick{display:flex;align-items:center;gap:5px;}#" + PANEL_ID3 + " .loc-quick-label{font-size:11px;color:" + T.textMuted + ";flex:none;}#" + PANEL_ID3 + " .loc-quick-btn{flex:1 1 0;min-width:0;height:26px;margin:0;padding:0;border:1px solid " + T.border + ";border-radius:13px;background:rgba(255,255,255,var(--loc-alpha,1));font:inherit;font-size:11px;color:" + T.textSecondary + ";cursor:pointer;white-space:nowrap;-webkit-appearance:none;appearance:none;transition:background-color .12s ease,border-color .12s ease,color .12s ease;}#" + PANEL_ID3 + " .loc-quick-btn:hover{border-color:" + T.primaryHover + ";color:" + T.primaryText + ";background:#f4f8ff;}#" + PANEL_ID3 + " .loc-quick-btn:active{transform:scale(.95);}#" + PANEL_ID3 + " .loc-quick-btn.loc-quick-on,#" + PANEL_ID3 + " .loc-quick-btn.loc-quick-on:hover{background:" + T.primary + ";border-color:" + T.primary + ";color:#fff;}#" + PANEL_ID3 + " .loc-switch{position:relative;margin-left:auto;width:34px;height:18px;padding:0;flex:none;border:1px solid " + T.border + ";border-radius:10px;background:#e8eaed;cursor:pointer;-webkit-appearance:none;appearance:none;transition:background-color .15s ease,border-color .15s ease;}#" + PANEL_ID3 + " .loc-switch span{position:absolute;top:1px;left:1px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.3);transition:left .15s ease;}#" + PANEL_ID3 + " .loc-switch.loc-switch-on{background:" + T.primary + ";border-color:" + T.primary + ";}#" + PANEL_ID3 + " .loc-switch.loc-switch-on span{left:17px;}#" + FAB_ID3 + "{position:fixed;right:16px;bottom:16px;width:80px;height:80px;padding:0;margin:0;display:flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:grab;touch-action:none;-webkit-appearance:none;appearance:none;transition:transform .15s ease,opacity .35s ease;}#" + FAB_ID3 + " img{width:100%;height:100%;display:block;object-fit:contain;filter:drop-shadow(0 3px 5px rgba(0,0,0,.35));-webkit-user-drag:none;user-select:none;-webkit-user-select:none;pointer-events:none;transition:filter .15s ease;}#" + FAB_ID3 + ":hover{transform:scale(1.1);}#" + FAB_ID3 + ":hover img{filter:drop-shadow(0 6px 9px rgba(0,0,0,.4));}#" + FAB_ID3 + ":active{transform:scale(.9);}#" + FAB_ID3 + ".loc-grabbing,#" + FAB_ID3 + ".loc-grabbing:hover,#" + FAB_ID3 + ".loc-grabbing:active{cursor:grabbing;transform:none;transition:none;}#" + FAB_ID3 + ".loc-grabbing img,#" + FAB_ID3 + ".loc-grabbing:hover img{transition:none;}#" + FAB_ID3 + ".loc-on img{filter:drop-shadow(0 0 5px rgba(91,150,255,.95))drop-shadow(0 0 2px rgba(59,123,240,.9))drop-shadow(0 3px 5px rgba(0,0,0,.35));}#" + FAB_ID3 + ".loc-fab-idle{opacity:.55;}#" + FAB_ID3 + ".loc-fab-idle:hover,#" + FAB_ID3 + ".loc-grabbing{opacity:1;}#" + RULES_ID2 + "{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:300px;max-width:calc(100vw - 24px);max-height:calc(100vh - 60px);box-sizing:border-box;padding:10px;display:flex;flex-direction:column;gap:8px;font-family:" + T.font + ";font-size:12px;color:" + T.textBody + ";background:#fff;border:1px solid rgba(0,0,0,.1);border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.28);z-index:2147483647;}#" + RULES_ID2 + " .loc-m-title{font-size:12px;font-weight:600;color:#202124;}#" + RULES_ID2 + " .loc-m-hint{font-size:11px;color:" + T.textMuted + ";line-height:1.6;}#" + RULES_ID2 + " .loc-m-list{flex:1 1 auto;overflow-y:auto;max-height:210px;border:1px solid rgba(0,0,0,.07);border-radius:8px;background:" + T.surfaceMuted + ";}#" + RULES_ID2 + " .loc-m-empty{padding:14px 8px;text-align:center;color:#9aa0a6;font-size:11px;}#" + RULES_ID2 + " .loc-m-item{display:flex;align-items:center;gap:6px;padding:6px 8px;border-bottom:1px solid rgba(0,0,0,.05);}#" + RULES_ID2 + " .loc-m-item:last-child{border-bottom:none;}#" + RULES_ID2 + " .loc-m-item.loc-m-hi{background:" + T.primarySoft + ";}#" + RULES_ID2 + " .loc-m-pat{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:monospace;font-size:11px;color:#3c4043;}#" + RULES_ID2 + " .loc-m-mode{flex:0 0 auto;font-size:10px;color:#1a56db;background:#e8f0fe;border-radius:4px;padding:1px 5px;white-space:nowrap;}#" + RULES_ID2 + " .loc-m-del{flex:0 0 auto;width:20px;height:20px;padding:0;margin:0;border:1px solid " + T.border + ";border-radius:4px;background:#fff;color:" + T.textSecondary + ";font-size:12px;line-height:1;cursor:pointer;}#" + RULES_ID2 + " .loc-m-del:hover{border-color:#e8710a;color:#e8710a;}#" + RULES_ID2 + " .loc-m-add{display:flex;gap:6px;align-items:center;}#" + RULES_ID2 + " .loc-m-input{flex:1 1 auto;min-width:0;height:26px;box-sizing:border-box;padding:0 8px;font:inherit;font-size:11px;border:1px solid " + T.border + ";border-radius:6px;background:#fff;color:#333;}#" + RULES_ID2 + " .loc-m-input:focus{outline:none;border-color:" + T.primary + ";}#" + RULES_ID2 + " .loc-m-err{font-size:11px;color:" + T.danger + ";padding:0 2px;min-height:0;}#" + RULES_ID2 + " select{height:26px;font:inherit;font-size:11px;border:1px solid " + T.border + ";border-radius:6px;background:#fff;color:#333;padding:0 4px;}#" + RULES_ID2 + " textarea{width:100%;box-sizing:border-box;height:150px;resize:vertical;padding:8px;font-family:monospace;font-size:11px;line-height:1.5;border:1px solid " + T.border + ";border-radius:8px;background:" + T.surfaceMuted + ";color:#333;}#" + RULES_ID2 + " .loc-diag{font-family:monospace;font-size:11px;line-height:1.65;white-space:pre-wrap;word-break:break-all;background:" + T.surfaceMuted + ";border:1px solid rgba(0,0,0,.07);border-radius:8px;padding:8px;max-height:280px;overflow-y:auto;}#" + RULES_ID2 + " .loc-m-foot{display:flex;gap:6px;justify-content:flex-end;}#" + RULES_ID2 + " .loc-m-foot .loc-mini{flex:0 0 auto;padding:0 10px;}#" + RULES_ID2 + " .loc-m-foot .loc-mini.loc-primary{color:#fff;background:" + T.primary + ";border-color:" + T.primary + ";}#" + TOAST_ID + "{position:fixed;left:50%;bottom:36px;transform:translateX(-50%);padding:6px 12px;border-radius:14px;background:rgba(32,33,36,.92);color:#fff;font:12px/1.4 " + T.font + ";z-index:2147483647;pointer-events:none;opacity:0;transition:opacity .18s ease;}#" + TOAST_ID + ".loc-toast-on{opacity:1;}.loc-challenge #" + FAB_ID3 + ",.loc-challenge #" + PANEL_ID3 + ",.loc-challenge #" + TOAST_ID + "{display:none !important;}.loc-linkified{color:inherit !important;text-decoration:underline;text-decoration-color:rgba(59,123,240,.5);text-underline-offset:2px;cursor:pointer;word-break:break-all;}#" + PANEL_ID3 + ".loc-fs-hidden,#" + FAB_ID3 + ".loc-fs-hidden{display:none !important;}";
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);
  }

  // src/ui/panel.js
  var import_decision2 = __toESM(require_decision());
  var import_rules = __toESM(require_rules());
  var MODE_LABELS = ["不干预", "新窗并切换", "新窗不切换"];
  var SEG_LABELS = ["不干预", "前台新窗", "后台新窗"];
  var SEG_TITLES = [
    "不干预：保持浏览器默认行为",
    "前台新窗：新窗口打开并切换到该窗口",
    "后台新窗：后台打开新窗口，不切换"
  ];
  var QUICK_LABELS = ["不干预", "前台", "后台"];
  function createPanel(ctx2) {
    var el = document.createElement("div");
    el.id = "loc-panel";
    el.style.zIndex = "2147483647";
    var head = document.createElement("div");
    head.className = "loc-head";
    var headTitle = document.createElement("span");
    headTitle.className = "loc-head-title";
    headTitle.textContent = "链接打开方式";
    var btnDiag = document.createElement("button");
    btnDiag.type = "button";
    btnDiag.className = "loc-icon-btn";
    btnDiag.textContent = "?";
    btnDiag.title = "诊断当前页：查看生效模式、来源与最近决策";
    btnDiag.setAttribute("aria-label", "诊断当前页");
    btnDiag.addEventListener("click", function() {
      ctx2.openDiagnostics();
    });
    head.appendChild(headTitle);
    head.appendChild(btnDiag);
    var tools = document.createElement("div");
    tools.className = "loc-tools";
    function mini(text, fn, title) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "loc-mini";
      b.textContent = text;
      if (title) b.title = title;
      b.addEventListener("click", fn);
      return b;
    }
    var btnRules = mini("规则", function() {
      ctx2.openRules();
    }, "管理站点规则（支持 host 通配）");
    var btnExport = mini("导出", function() {
      ctx2.openIo("export");
    }, "导出全部设置（JSON，优先复制到剪贴板）");
    var btnImport = mini("导入", function() {
      ctx2.openIo("import");
    }, "粘贴 JSON 恢复设置");
    tools.appendChild(btnRules);
    tools.appendChild(btnExport);
    tools.appendChild(btnImport);
    var status2 = document.createElement("div");
    status2.className = "loc-status";
    var statusHost = document.createElement("div");
    statusHost.className = "loc-status-host";
    var statusMode = document.createElement("div");
    statusMode.className = "loc-status-mode";
    var statusSrc = document.createElement("div");
    statusSrc.className = "loc-status-src";
    var srcText = document.createElement("span");
    srcText.className = "loc-src-text";
    var editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "loc-link";
    editBtn.textContent = "编辑";
    editBtn.title = "打开规则管理并定位到该规则";
    editBtn.addEventListener("click", function() {
      ctx2.openRules(editBtn.getAttribute("data-rule") || "");
    });
    var restoreBtn = document.createElement("button");
    restoreBtn.type = "button";
    restoreBtn.className = "loc-link";
    restoreBtn.textContent = "恢复";
    restoreBtn.title = "将本站从让行名单移除，恢复功能";
    restoreBtn.addEventListener("click", function() {
      ctx2.restoreSite();
    });
    statusSrc.appendChild(srcText);
    statusSrc.appendChild(editBtn);
    statusSrc.appendChild(restoreBtn);
    status2.appendChild(statusHost);
    status2.appendChild(statusMode);
    status2.appendChild(statusSrc);
    var appearance = document.createElement("div");
    appearance.className = "loc-appearance";
    var fold = document.createElement("button");
    fold.type = "button";
    fold.className = "loc-fold";
    fold.setAttribute("aria-expanded", "false");
    var foldLabel = document.createElement("span");
    foldLabel.textContent = "▸ 外观";
    var foldSub = document.createElement("span");
    foldSub.className = "loc-fold-sub";
    foldSub.textContent = "皮肤 " + ICON_SKINS.length + " · 透明度 · 尺寸";
    fold.appendChild(foldLabel);
    fold.appendChild(foldSub);
    var appBody = document.createElement("div");
    appBody.className = "loc-appearance-body";
    appBody.hidden = true;
    var skinsLabel = document.createElement("div");
    skinsLabel.className = "loc-skins-label";
    skinsLabel.textContent = "图标";
    var skinsRow = document.createElement("div");
    skinsRow.className = "loc-skins-row";
    var skinBtns = [];
    for (var si = 0; si < ICON_SKINS.length; si++) {
      (function(idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "loc-skin";
        b.setAttribute("data-icon", String(idx));
        b.title = ICON_NAMES[idx] || "图标 " + (idx + 1);
        var img = document.createElement("img");
        img.src = ICON_SKINS[idx];
        img.alt = "";
        img.draggable = false;
        b.appendChild(img);
        b.addEventListener("click", function() {
          ctx2.setIcon(idx);
        });
        skinsRow.appendChild(b);
        skinBtns.push(b);
      })(si);
    }
    appBody.appendChild(skinsLabel);
    appBody.appendChild(skinsRow);
    var opRow = document.createElement("div");
    opRow.className = "loc-row";
    var opLabel = document.createElement("span");
    opLabel.className = "loc-row-label";
    opLabel.textContent = "透明度";
    var opRange = document.createElement("input");
    opRange.type = "range";
    opRange.min = "0.2";
    opRange.max = "1";
    opRange.step = "0.05";
    opRange.title = "调整气泡面板背景不透明度";
    opRange.addEventListener("input", function() {
      ctx2.previewOpacity(parseFloat(opRange.value));
    });
    opRange.addEventListener("change", function() {
      ctx2.commitOpacity(parseFloat(opRange.value));
    });
    opRow.appendChild(opLabel);
    opRow.appendChild(opRange);
    appBody.appendChild(opRow);
    var sizeRow = document.createElement("div");
    sizeRow.className = "loc-row";
    var sizeLabel = document.createElement("span");
    sizeLabel.className = "loc-row-label";
    sizeLabel.textContent = "尺寸 ";
    var sizeValue = document.createElement("span");
    sizeValue.className = "loc-size-value";
    sizeLabel.appendChild(sizeValue);
    var sizeRange = document.createElement("input");
    sizeRange.type = "range";
    sizeRange.min = "40";
    sizeRange.max = "120";
    sizeRange.step = "2";
    sizeRange.title = "调整悬浮按钮显示尺寸";
    sizeRange.addEventListener("input", function() {
      sizeValue.textContent = sizeRange.value;
      ctx2.previewSize(parseInt(sizeRange.value, 10));
    });
    sizeRange.addEventListener("change", function() {
      ctx2.commitSize(parseInt(sizeRange.value, 10));
    });
    sizeRow.appendChild(sizeLabel);
    sizeRow.appendChild(sizeRange);
    appBody.appendChild(sizeRow);
    appearance.appendChild(fold);
    appearance.appendChild(appBody);
    var expanded = false;
    function setExpanded(v) {
      expanded = !!v;
      appBody.hidden = !expanded;
      fold.setAttribute("aria-expanded", expanded ? "true" : "false");
      foldLabel.textContent = expanded ? "▾ 外观" : "▸ 外观";
    }
    fold.addEventListener("click", function() {
      setExpanded(!expanded);
    });
    var core = document.createElement("div");
    core.className = "loc-core";
    var lfRow = document.createElement("div");
    lfRow.className = "loc-row-inline";
    var lfLabel = document.createElement("span");
    lfLabel.className = "loc-label";
    lfLabel.textContent = "文本链接可点击";
    var lfSwitch = document.createElement("button");
    lfSwitch.type = "button";
    lfSwitch.className = "loc-switch";
    lfSwitch.setAttribute("role", "switch");
    lfSwitch.title = "自动识别网页中的纯文本网址并转为可点击链接";
    lfSwitch.appendChild(document.createElement("span"));
    lfSwitch.addEventListener("click", function() {
      ctx2.setLinkify(ctx2.cfg.behavior.linkify !== 1);
    });
    lfRow.appendChild(lfLabel);
    lfRow.appendChild(lfSwitch);
    core.appendChild(lfRow);
    var secSite = document.createElement("div");
    secSite.className = "loc-sec";
    var secSiteLabel = document.createElement("div");
    secSiteLabel.className = "loc-sec-label";
    secSiteLabel.textContent = "本站规则";
    var quick = document.createElement("div");
    quick.className = "loc-quick";
    var quickLabel = document.createElement("span");
    quickLabel.className = "loc-quick-label";
    quickLabel.textContent = "加为";
    quick.appendChild(quickLabel);
    var quickBtns = [];
    for (var qi = 0; qi < QUICK_LABELS.length; qi++) {
      (function(m) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "loc-quick-btn";
        b.setAttribute("data-quick", String(m));
        b.textContent = QUICK_LABELS[m];
        b.title = "把当前站点加入规则：" + MODE_LABELS[m] + "（再点一次移除）";
        b.addEventListener("click", function() {
          ctx2.quickRule(m);
        });
        quick.appendChild(b);
        quickBtns.push(b);
      })(qi);
    }
    secSite.appendChild(secSiteLabel);
    secSite.appendChild(quick);
    core.appendChild(secSite);
    var secGlobal = document.createElement("div");
    secGlobal.className = "loc-sec";
    var secGlobalLabel = document.createElement("div");
    secGlobalLabel.className = "loc-sec-label";
    secGlobalLabel.textContent = "全局默认";
    var seg = document.createElement("div");
    seg.className = "loc-seg";
    seg.setAttribute("role", "radiogroup");
    seg.setAttribute("aria-label", "全局默认打开方式");
    var segBtns = [];
    for (var gi = 0; gi < 3; gi++) {
      (function(m) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("data-mode", String(m));
        b.setAttribute("role", "radio");
        b.textContent = SEG_LABELS[m];
        b.title = SEG_TITLES[m];
        b.addEventListener("click", function() {
          ctx2.applyMode(m);
        });
        seg.appendChild(b);
        segBtns.push(b);
      })(gi);
    }
    secGlobal.appendChild(secGlobalLabel);
    secGlobal.appendChild(seg);
    core.appendChild(secGlobal);
    el.appendChild(head);
    el.appendChild(tools);
    el.appendChild(status2);
    el.appendChild(appearance);
    el.appendChild(core);
    var orderLast = null;
    function arrange(nearTop) {
      if (orderLast === nearTop) return;
      orderLast = nearTop;
      var order = nearTop ? [core, appearance, status2, tools] : [tools, status2, appearance, core];
      el.appendChild(head);
      for (var i = 0; i < order.length; i++) el.appendChild(order[i]);
    }
    function refresh() {
      var cfg2 = ctx2.cfg;
      var host = ctx2.host();
      var disabled = ctx2.isSiteDisabled();
      statusHost.textContent = "本站 " + (host || "—");
      if (disabled) {
        status2.classList.add("loc-status-disabled");
        statusMode.textContent = "本站已让行（不介入）";
        srcText.textContent = "来源 本站让行名单";
        editBtn.hidden = true;
        restoreBtn.hidden = false;
      } else {
        status2.classList.remove("loc-status-disabled");
        var dec = import_decision2.default.resolveMode(host, ctx2.path(), cfg2);
        statusMode.textContent = MODE_LABELS[dec.mode];
        srcText.textContent = dec.source === "rule" ? "来源 规则 " + dec.ruleKey : "来源 全局默认";
        editBtn.hidden = dec.source !== "rule";
        editBtn.setAttribute("data-rule", dec.ruleKey || "");
        restoreBtn.hidden = true;
      }
      for (var i = 0; i < segBtns.length; i++) {
        var gm = parseInt(segBtns[i].getAttribute("data-mode"), 10);
        var gOn = gm === cfg2.mode;
        segBtns[i].classList.toggle("loc-active", gOn);
        segBtns[i].setAttribute("aria-checked", gOn ? "true" : "false");
      }
      var exact = host ? import_rules.default.findRule(cfg2.rules, host) : null;
      for (var q = 0; q < quickBtns.length; q++) {
        var qm = parseInt(quickBtns[q].getAttribute("data-quick"), 10);
        var qOn = !!exact && exact.mode === qm;
        quickBtns[q].classList.toggle("loc-quick-on", qOn);
        quickBtns[q].setAttribute("aria-pressed", qOn ? "true" : "false");
      }
      var lf = cfg2.behavior.linkify === 1;
      lfSwitch.classList.toggle("loc-switch-on", lf);
      lfSwitch.setAttribute("aria-checked", lf ? "true" : "false");
      var n = cfg2.rules.length;
      btnRules.textContent = n ? "规则 " + n : "规则";
      btnRules.title = "管理站点规则（当前 " + n + " 条，支持 host 通配）";
      for (var s = 0; s < skinBtns.length; s++) {
        var sOn = parseInt(skinBtns[s].getAttribute("data-icon"), 10) === cfg2.ui.icon;
        skinBtns[s].classList.toggle("loc-skin-on", sOn);
        skinBtns[s].setAttribute("aria-pressed", sOn ? "true" : "false");
      }
      opRange.value = String(cfg2.ui.opacity);
      sizeRange.value = String(cfg2.ui.size);
      sizeValue.textContent = String(cfg2.ui.size);
      el.style.setProperty("--loc-alpha", String(cfg2.ui.opacity));
      el.classList.toggle("loc-translucent", cfg2.ui.opacity < 0.999);
    }
    return {
      el,
      refresh,
      arrange,
      setExpanded,
      isExpanded: function() {
        return expanded;
      }
    };
  }

  // src/ui/fab.js
  var PANEL_ID4 = "loc-panel";
  var FAB_ID4 = "loc-fab";
  var GAP = 8;
  var DRAG_THRESHOLD = 4;
  var SNAP_EDGE = 24;
  var FAB_IDLE_DELAY = 3e3;
  var FAB_MIN = 40;
  var FAB_MAX = 120;
  var FAB_DEFAULT = 80;
  var WEB_FS_SELECTORS = [
    ".bilibili-player-web-fullscreen",
    "#bilibili-player.web-fullscreen",
    ".bwp-player-web-fullscreen",
    ".web-fullscreen",
    ".web-full-screen",
    ".is-webfullscreen",
    ".player-webfullscreen"
  ];
  var WEB_FS_COVER = 0.9;
  var WEB_FS_MAX_DEPTH = 12;
  var PLAYER_LIKE_RE = /player|fullscreen|video|bwp-/i;
  function createFab(ctx2) {
    var panelEl = ctx2.panelEl;
    var el = document.createElement("button");
    el.type = "button";
    el.id = FAB_ID4;
    el.style.zIndex = "2147483646";
    el.setAttribute("aria-controls", PANEL_ID4);
    var img = document.createElement("img");
    img.src = ICON_SKINS[ctx2.cfg.ui.icon] || ICON_SKINS[0];
    img.alt = "";
    img.setAttribute("aria-hidden", "true");
    img.draggable = false;
    el.appendChild(img);
    var fabSize = ctx2.cfg.ui.size || FAB_DEFAULT;
    var popoverOpen = ctx2.cfg.ui.open === 1;
    var lastNormalPos = null;
    var wasFullscreen = false;
    var webFullscreen = false;
    var suppressClick = false;
    var idleTimer = null;
    function clampPos(x, y) {
      var w = el.offsetWidth || fabSize;
      var h = el.offsetHeight || fabSize;
      return {
        x: Math.min(Math.max(0, x), Math.max(0, window.innerWidth - w)),
        y: Math.min(Math.max(0, y), Math.max(0, window.innerHeight - h))
      };
    }
    function isRendered(node) {
      return !!(node && node.offsetWidth && node.offsetHeight);
    }
    function readPos() {
      if (!isRendered(el)) return null;
      var r = el.getBoundingClientRect();
      return { x: r.left, y: r.top };
    }
    function persistPos() {
      var p = readPos();
      if (!p) return;
      lastNormalPos = { x: p.x, y: p.y };
      ctx2.setPos({ x: Math.round(p.x), y: Math.round(p.y) });
    }
    function restorePos() {
      var pos = lastNormalPos;
      if (!pos) pos = ctx2.cfg.ui.pos;
      if (!pos || typeof pos.x !== "number" || typeof pos.y !== "number") {
        pos = {
          x: window.innerWidth - (el.offsetWidth || fabSize) - 16,
          y: window.innerHeight - (el.offsetHeight || fabSize) - 16
        };
      }
      var p = clampPos(pos.x, pos.y);
      el.style.left = p.x + "px";
      el.style.top = p.y + "px";
      el.style.right = "auto";
      el.style.bottom = "auto";
      return p;
    }
    function applySize(size, keepStable) {
      size = parseInt(size, 10);
      if (!(size >= FAB_MIN && size <= FAB_MAX)) size = FAB_DEFAULT;
      fabSize = size;
      el.style.width = size + "px";
      el.style.height = size + "px";
      var pos = readPos();
      if (pos) {
        var c = clampPos(pos.x, pos.y);
        el.style.left = c.x + "px";
        el.style.top = c.y + "px";
        if (!keepStable && popoverOpen && !isFullscreenNow() && !webFullscreen) position();
      }
      return size;
    }
    function scheduleIdle() {
      if (idleTimer) {
        clearTimeout(idleTimer);
        idleTimer = null;
      }
      el.classList.remove("loc-fab-idle");
      idleTimer = setTimeout(function() {
        idleTimer = null;
        if (!popoverOpen && !el.classList.contains("loc-grabbing")) {
          el.classList.add("loc-fab-idle");
        }
      }, FAB_IDLE_DELAY);
    }
    function snapToEdge(p) {
      var w = el.offsetWidth || fabSize;
      var h = el.offsetHeight || fabSize;
      var vw = window.innerWidth;
      var vh = window.innerHeight;
      var x = p.x;
      var y = p.y;
      if (x < SNAP_EDGE) x = 0;
      else if (vw - (x + w) < SNAP_EDGE) x = vw - w;
      if (y < SNAP_EDGE) y = 0;
      else if (vh - (y + h) < SNAP_EDGE) y = vh - h;
      return clampPos(x, y);
    }
    function enableDrag() {
      var startX = 0, startY = 0, offX = 0, offY = 0, moved = false;
      var rafId = 0, pendingX = 0, pendingY = 0, activePointerId = null;
      el.addEventListener("pointerdown", function(e) {
        if (isActive()) return;
        if (e.button !== 0) return;
        e.preventDefault();
        suppressClick = false;
        var rect = el.getBoundingClientRect();
        startX = e.clientX;
        startY = e.clientY;
        offX = e.clientX - rect.left;
        offY = e.clientY - rect.top;
        moved = false;
        activePointerId = e.pointerId;
        try {
          el.setPointerCapture(e.pointerId);
        } catch (err) {
        }
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerup", onUp);
        el.addEventListener("pointercancel", onUp);
      });
      function onMove(e) {
        if (!moved && Math.hypot(e.clientX - startX, e.clientY - startY) > DRAG_THRESHOLD) {
          moved = true;
          el.classList.add("loc-grabbing");
        }
        if (!moved) return;
        pendingX = e.clientX - offX;
        pendingY = e.clientY - offY;
        if (!rafId) rafId = requestAnimationFrame(applyFrame);
      }
      function applyFrame() {
        rafId = 0;
        var p = clampPos(pendingX, pendingY);
        el.style.left = p.x + "px";
        el.style.top = p.y + "px";
        if (popoverOpen) {
          var fw = el.offsetWidth || fabSize;
          var fh = el.offsetHeight || fabSize;
          position({ left: p.x, top: p.y, right: p.x + fw, bottom: p.y + fh });
        }
      }
      function onUp() {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerup", onUp);
        el.removeEventListener("pointercancel", onUp);
        if (activePointerId !== null) {
          try {
            el.releasePointerCapture(activePointerId);
          } catch (e) {
          }
          activePointerId = null;
        }
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
          applyFrame();
        }
        if (moved) {
          el.classList.remove("loc-grabbing");
          var cur = readPos();
          if (cur) {
            var snap = snapToEdge(cur);
            if (Math.abs(snap.x - cur.x) > 0.5 || Math.abs(snap.y - cur.y) > 0.5) {
              el.style.left = snap.x + "px";
              el.style.top = snap.y + "px";
              if (popoverOpen) position();
            }
          }
          persistPos();
          suppressClick = true;
        }
        scheduleIdle();
      }
    }
    function position(fabRect) {
      var r = fabRect || null;
      if (!r) {
        if (!isRendered(el)) return false;
        r = el.getBoundingClientRect();
      }
      var vw = window.innerWidth;
      var vh = window.innerHeight;
      var pw = panelEl.offsetWidth || 200;
      var ph = panelEl.offsetHeight || 120;
      var space = { above: r.top, left: r.left, below: vh - r.bottom, right: vw - r.right };
      var need = { above: ph + GAP, below: ph + GAP, left: pw + GAP, right: pw + GAP };
      var order = ["above", "left", "below", "right"];
      var dir = "";
      for (var i = 0; i < order.length; i++) {
        if (space[order[i]] >= need[order[i]]) {
          dir = order[i];
          break;
        }
      }
      if (!dir) {
        var best = order[0];
        for (var j = 1; j < order.length; j++) {
          if (space[order[j]] > space[best]) best = order[j];
        }
        dir = best;
      }
      ctx2.panel.arrange(dir === "below");
      var x, y;
      if (dir === "above") {
        x = r.right - pw;
        y = r.top - GAP - ph;
      } else if (dir === "below") {
        x = r.right - pw;
        y = r.bottom + GAP;
      } else if (dir === "left") {
        x = r.left - GAP - pw;
        y = r.bottom - ph;
      } else {
        x = r.right + GAP;
        y = r.bottom - ph;
      }
      x = Math.min(Math.max(0, x), Math.max(0, vw - pw));
      y = Math.min(Math.max(0, y), Math.max(0, vh - ph));
      panelEl.style.left = x + "px";
      panelEl.style.top = y + "px";
      panelEl.style.transformOrigin = {
        above: "bottom right",
        below: "top right",
        left: "bottom right",
        right: "bottom left"
      }[dir];
      return true;
    }
    function isFullscreenNow() {
      return !!(document.fullscreenElement || document.webkitFullscreenElement);
    }
    function detectWebFullscreen() {
      try {
        var matched = null;
        try {
          matched = document.querySelector(WEB_FS_SELECTORS.join(","));
        } catch (e) {
        }
        if (matched) return true;
        var videos = document.getElementsByTagName("video");
        if (!videos.length) return false;
        var vw = window.innerWidth;
        var vh = window.innerHeight;
        for (var vi = 0; vi < videos.length; vi++) {
          var video = videos[vi];
          if (!video.offsetWidth || !video.offsetHeight) continue;
          var node = video;
          for (var d = 0; d < WEB_FS_MAX_DEPTH && node && node.nodeType === 1; d++) {
            var st = window.getComputedStyle(node);
            if (st && st.position === "fixed") {
              var rect = node.getBoundingClientRect();
              if (rect.width >= vw * WEB_FS_COVER && rect.height >= vh * WEB_FS_COVER) return true;
            }
            if (node.tagName === "BODY") break;
            node = node.parentElement;
          }
        }
      } catch (e) {
        return false;
      }
      return false;
    }
    var webFsScheduled = false;
    var webFsCandidates = [];
    function isPlayerRelated(node) {
      var depth = 0;
      while (node && node.nodeType === 1 && node !== document.body && depth < 8) {
        var sig = (node.id || "") + " " + (typeof node.className === "string" ? node.className : "");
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
          if (n.nodeType === 1 && n.closest && !n.closest("#" + PANEL_ID4 + ",#" + FAB_ID4)) {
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
        if (isPlayerRelated(candidates[i])) {
          relevant = true;
          break;
        }
      }
      if (!relevant) {
        for (var j = 0; j < candidates.length; j++) {
          try {
            if (window.getComputedStyle(candidates[j]).position === "fixed") {
              relevant = true;
              break;
            }
          } catch (e) {
          }
        }
      }
      if (candidates.length && !relevant) return;
      var v = detectWebFullscreen();
      if (v !== webFullscreen) {
        webFullscreen = v;
        sync();
      }
    }
    function sync() {
      if (!panelEl || !el) return;
      var isFs = isFullscreenNow();
      var hidden = isFs || webFullscreen;
      var justEntered = isFs && !wasFullscreen;
      var justExited = !isFs && wasFullscreen;
      wasFullscreen = isFs;
      if (justEntered) persistPos();
      panelEl.classList.toggle("loc-fs-hidden", hidden);
      el.classList.toggle("loc-fs-hidden", hidden);
      var shouldShow = !hidden && popoverOpen;
      if (justExited) restorePos();
      if (shouldShow) position();
      panelEl.classList.toggle("loc-open", shouldShow);
      el.classList.toggle("loc-on", popoverOpen);
      el.setAttribute("aria-expanded", shouldShow ? "true" : "false");
      el.title = popoverOpen ? "点击隐藏链接控制面板" : "点击显示链接控制面板";
    }
    function setOpen(v) {
      popoverOpen = !!v;
      ctx2.persistOpen(popoverOpen);
      sync();
      if (popoverOpen) el.classList.remove("loc-fab-idle");
      else scheduleIdle();
    }
    function forceClose() {
      if (!popoverOpen) return;
      popoverOpen = false;
      sync();
    }
    el.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      if (isActive()) return;
      setOpen(!popoverOpen);
    });
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("webkitfullscreenchange", sync);
    window.addEventListener("resize", function() {
      if (isRendered(el)) {
        var r = el.getBoundingClientRect();
        var p = clampPos(r.left, r.top);
        el.style.left = p.x + "px";
        el.style.top = p.y + "px";
        if (popoverOpen) sync();
      }
      scheduleWebFsCheck(null);
    });
    var fsObserver = new MutationObserver(function(mutations) {
      if (isActive()) return;
      var nodes = [];
      for (var i = 0; i < mutations.length; i++) nodes.push(mutations[i].target);
      scheduleWebFsCheck(nodes);
    });
    fsObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
      subtree: true
    });
    scheduleWebFsCheck(null);
    onChange(function(on) {
      if (on) forceClose();
    });
    document.body.appendChild(el);
    restorePos();
    enableDrag();
    return {
      el,
      setOpen,
      isOpen: function() {
        return popoverOpen;
      },
      sync,
      position,
      applySize,
      scheduleIdle,
      setIcon: function(idx) {
        img.src = ICON_SKINS[idx] || ICON_SKINS[0];
      }
    };
  }

  // src/runtime/boot.js
  var booted = false;
  function boot(ctx2) {
    if (booted) return;
    booted = true;
    init(ctx2);
    if (ctx2.cfg.behavior.linkify === 1) enable(ctx2);
    if (window.top === window.self && !document.getElementById("loc-panel") && document.body) {
      injectStyles();
      ctx2.panel = createPanel(ctx2);
      ctx2.panelEl = ctx2.panel.el;
      document.body.appendChild(ctx2.panel.el);
      ctx2.fab = createFab(ctx2);
      ctx2.fab.applySize(ctx2.cfg.ui.size, false);
      ctx2.panel.refresh();
      ctx2.fab.sync();
      ctx2.fab.scheduleIdle();
      ctx2.registerMenus();
      startPresenceWatch();
    }
  }
  function init2(ctx2) {
    try {
      if (isCloudflareOwnFrame()) return;
      if (window.top === window.self && !document.getElementById("loc-panel")) {
        if (isCloudflareChallenge()) {
          watchThenBoot(function() {
            boot(ctx2);
          });
          return;
        }
        if (!document.body && document.readyState === "loading") return;
      }
      boot(ctx2);
    } catch (err) {
      try {
        console.warn("[链接打开方式控制器] 初始化异常:", err);
      } catch (x) {
      }
    }
  }

  // src/ui/modal.js
  var import_rules2 = __toESM(require_rules());

  // src/ui/toast.js
  var TOAST_ID2 = "loc-toast";
  var toastTimer = null;
  function toast(msg) {
    if (window.top !== window.self || !document.body) return;
    try {
      var el = document.getElementById(TOAST_ID2);
      if (!el) {
        el = document.createElement("div");
        el.id = TOAST_ID2;
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.classList.add("loc-toast-on");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function() {
        el.classList.remove("loc-toast-on");
        toastTimer = null;
      }, 1900);
    } catch (e) {
    }
  }

  // src/ui/modal.js
  var RULES_ID3 = "loc-rules";
  var modalEl = null;
  var escHandler = null;
  var currentKind = "";
  function closeModal() {
    if (escHandler) {
      document.removeEventListener("keydown", escHandler, true);
      escHandler = null;
    }
    if (modalEl && modalEl.parentNode) modalEl.parentNode.removeChild(modalEl);
    modalEl = null;
    currentKind = "";
  }
  function openShell(kind, titleText, hintText) {
    closeModal();
    currentKind = kind;
    var wrap = document.createElement("div");
    wrap.id = RULES_ID3;
    var title = document.createElement("div");
    title.className = "loc-m-title";
    title.textContent = titleText;
    var hint = document.createElement("div");
    hint.className = "loc-m-hint";
    hint.textContent = hintText;
    wrap.appendChild(title);
    wrap.appendChild(hint);
    document.body.appendChild(wrap);
    modalEl = wrap;
    escHandler = function(e) {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", escHandler, true);
    return { wrap, title };
  }
  function btn(text, primary, fn) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "loc-mini" + (primary ? " loc-primary" : "");
    b.textContent = text;
    b.addEventListener("click", fn);
    return b;
  }
  function copyText(text) {
    var ok = false;
    if (typeof GM_setClipboard === "function") {
      try {
        GM_setClipboard(text, "text");
        ok = true;
      } catch (e) {
      }
    }
    if (!ok) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (e) {
      }
    }
    return ok;
  }
  function renderList(ctx2, listEl, titleEl, highlight) {
    listEl.textContent = "";
    var rules = ctx2.cfg.rules;
    titleEl.textContent = "站点规则 " + rules.length + "/" + import_rules2.default.RULE_MAX;
    if (!rules.length) {
      var empty = document.createElement("div");
      empty.className = "loc-m-empty";
      empty.textContent = "暂无规则，可在面板用「加为」快速添加";
      listEl.appendChild(empty);
      return;
    }
    var sorted = import_rules2.default.sortRules(rules);
    for (var i = 0; i < sorted.length; i++) {
      (function(item) {
        var row = document.createElement("div");
        row.className = "loc-m-item" + (highlight && item.pattern === highlight ? " loc-m-hi" : "");
        var pe = document.createElement("span");
        pe.className = "loc-m-pat";
        pe.textContent = item.pattern;
        pe.title = item.pattern;
        var me = document.createElement("span");
        me.className = "loc-m-mode";
        me.textContent = MODE_LABELS[item.mode];
        var del = document.createElement("button");
        del.type = "button";
        del.className = "loc-m-del";
        del.textContent = "×";
        del.title = "删除该规则";
        del.addEventListener("click", function() {
          ctx2.removeRule(item.pattern);
          renderList(ctx2, listEl, titleEl, "");
        });
        row.appendChild(pe);
        row.appendChild(me);
        row.appendChild(del);
        listEl.appendChild(row);
      })(sorted[i]);
    }
  }
  function openRules(ctx2, highlight) {
    if (window.top !== window.self || !document.body) return;
    if (currentKind === "rules") {
      closeModal();
      return;
    }
    var shell = openShell("rules", "站点规则", "规则优先于全局默认，越具体越优先（精确 host + 路径 > 精确 host > host 通配）。支持：example.com、*.example.com、example.com/docs/*");
    var list = document.createElement("div");
    list.className = "loc-m-list";
    renderList(ctx2, list, shell.title, highlight || "");
    var addRow = document.createElement("div");
    addRow.className = "loc-m-add";
    var input = document.createElement("input");
    input.type = "text";
    input.className = "loc-m-input";
    input.placeholder = "如 example.com 或 *.example.com/docs/*";
    input.setAttribute("aria-label", "站点规则");
    var sel = document.createElement("select");
    sel.setAttribute("aria-label", "新规则对应的打开模式");
    for (var mi = 0; mi < MODE_LABELS.length; mi++) {
      var op = document.createElement("option");
      op.value = String(mi);
      op.textContent = MODE_LABELS[mi];
      sel.appendChild(op);
    }
    var errEl = document.createElement("div");
    errEl.className = "loc-m-err";
    var addBtn = btn("添加", true, function() {
      var raw = input.value.trim();
      if (!raw) {
        errEl.textContent = "请输入规则，如 *.example.com";
        return;
      }
      var norm = import_rules2.default.normalizePattern(raw);
      if (!norm) {
        errEl.textContent = "规则格式无效（示例：example.com、*.example.com、example.com/docs/*）";
        return;
      }
      errEl.textContent = "";
      ctx2.upsertRule(norm, parseInt(sel.value, 10));
      input.value = "";
      renderList(ctx2, list, shell.title, norm);
      toast("已添加：" + norm);
    });
    input.addEventListener("keydown", function(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        addBtn.click();
      }
    });
    addRow.appendChild(input);
    addRow.appendChild(sel);
    addRow.appendChild(addBtn);
    var foot = document.createElement("div");
    foot.className = "loc-m-foot";
    foot.appendChild(btn("清空全部", false, function() {
      if (!ctx2.cfg.rules.length) {
        toast("当前没有规则");
        return;
      }
      ctx2.clearRules();
      renderList(ctx2, list, shell.title, "");
      toast("已清空全部站点规则");
    }));
    foot.appendChild(btn("关闭", false, closeModal));
    shell.wrap.appendChild(list);
    shell.wrap.appendChild(addRow);
    shell.wrap.appendChild(errEl);
    shell.wrap.appendChild(foot);
  }
  function openIo(ctx2, kind) {
    if (window.top !== window.self || !document.body) return;
    var isExport = kind === "export";
    var shell = openShell(
      isExport ? "export" : "import",
      isExport ? "导出设置" : "导入设置",
      isExport ? "包含全局模式、站点规则、让行名单、皮肤、透明度、尺寸、位置与各项开关（schema 3）。点击「复制」写入剪贴板。" : "粘贴此前导出的 JSON 后点击「导入」（兼容 v2 旧导出包；字段逐项校验，非法值忽略）。"
    );
    var ta = document.createElement("textarea");
    ta.setAttribute("aria-label", isExport ? "导出的设置 JSON" : "待导入的设置 JSON");
    if (isExport) {
      ta.value = JSON.stringify(ctx2.buildExport(), null, 2);
      ta.readOnly = true;
    } else {
      ta.placeholder = "在此粘贴 JSON…";
    }
    var ruleModeSel = null;
    if (!isExport) {
      var row = document.createElement("div");
      row.className = "loc-m-add";
      var label = document.createElement("span");
      label.className = "loc-m-hint";
      label.style.whiteSpace = "nowrap";
      label.textContent = "站点规则";
      ruleModeSel = document.createElement("select");
      ruleModeSel.setAttribute("aria-label", "导入时站点规则的处理方式");
      var optMerge = document.createElement("option");
      optMerge.value = "merge";
      optMerge.textContent = "合并（保留现有）";
      var optReplace = document.createElement("option");
      optReplace.value = "replace";
      optReplace.textContent = "覆盖（清空后导入）";
      ruleModeSel.appendChild(optMerge);
      ruleModeSel.appendChild(optReplace);
      ruleModeSel.value = "merge";
      row.appendChild(label);
      row.appendChild(ruleModeSel);
      shell.wrap.appendChild(row);
    }
    var foot = document.createElement("div");
    foot.className = "loc-m-foot";
    if (isExport) {
      foot.appendChild(btn("复制", true, function() {
        toast(copyText(ta.value) ? "已复制到剪贴板" : "复制失败，请手动全选复制");
      }));
    } else {
      foot.appendChild(btn("导入", true, function() {
        try {
          var obj = JSON.parse(ta.value);
          if (!obj || obj.app !== "link-open-controller") throw new Error("不是本脚本导出的配置");
          var mode = ruleModeSel && ruleModeSel.value === "replace" ? "replace" : "merge";
          ctx2.importCfg(obj, mode);
          closeModal();
          toast("导入完成（站点规则：" + (mode === "replace" ? "覆盖" : "合并") + "）");
        } catch (err) {
          toast("导入失败：" + (err && err.message || "格式错误"));
        }
      }));
    }
    foot.appendChild(btn("关闭", false, closeModal));
    shell.wrap.appendChild(ta);
    shell.wrap.appendChild(foot);
    if (isExport) {
      try {
        ta.select();
      } catch (e) {
      }
    }
  }
  function openDiagnostics(ctx2) {
    if (window.top !== window.self || !document.body) return;
    if (currentKind === "diag") {
      closeModal();
      return;
    }
    var shell = openShell("diag", "诊断当前页", "当前页实时判定结果；最近决策仅保存在内存，不上传、不导出。");
    var pre = document.createElement("div");
    pre.className = "loc-diag";
    pre.textContent = ctx2.buildDiagnosticText();
    var foot = document.createElement("div");
    foot.className = "loc-m-foot";
    foot.appendChild(btn("复制诊断信息", true, function() {
      toast(copyText(pre.textContent) ? "已复制诊断信息" : "复制失败，请手动全选复制");
    }));
    foot.appendChild(btn("关闭", false, closeModal));
    shell.wrap.appendChild(pre);
    shell.wrap.appendChild(foot);
  }

  // src/app.js
  var ICON_COUNT = ICON_SKINS.length;
  var cfg = loadCfg(ICON_COUNT);
  var menuIds = [];
  var menusRegistered = false;
  function clamp(v, min, max, def) {
    v = typeof v === "number" ? v : parseFloat(v);
    if (!isFinite(v)) return def;
    if (v < min) return min;
    if (v > max) return max;
    return v;
  }
  var ctx = {
    get cfg() {
      return cfg;
    },
    iconCount: ICON_COUNT,
    icons: ICON_SKINS,
    names: ICON_NAMES,
    panel: null,
    panelEl: null,
    fab: null,
    host: function() {
      try {
        return (location.hostname || "").toLowerCase();
      } catch (e) {
        return "";
      }
    },
    path: function() {
      try {
        return location.pathname || "/";
      } catch (e) {
        return "/";
      }
    },
    isSiteDisabled: function() {
      var h = this.host();
      return !!h && cfg.siteDisabled.indexOf(h) !== -1;
    },
    save: function() {
      saveCfg(cfg);
    },
    refreshAll: function() {
      if (this.panel) this.panel.refresh();
    },
    /* ---- 模式 / 规则 ---- */
    applyMode: function(m) {
      cfg.mode = import_rules3.default.normalizeMode(m);
      this.save();
      this.refreshAll();
      this.registerMenus();
    },
    quickRule: function(m) {
      var host = this.host();
      if (!host) return;
      m = import_rules3.default.normalizeMode(m);
      var existing = import_rules3.default.findRule(cfg.rules, host);
      if (existing && existing.mode === m) {
        import_rules3.default.removeRule(cfg.rules, host);
        this.save();
        this.refreshAll();
        this.registerMenus();
        toast("已移除本站规则：" + host);
        return;
      }
      import_rules3.default.upsertRule(cfg.rules, host, m);
      this.save();
      this.refreshAll();
      this.registerMenus();
      toast("已将 " + host + " 加入规则：" + MODE_LABELS[m]);
    },
    upsertRule: function(pattern, mode) {
      import_rules3.default.upsertRule(cfg.rules, pattern, mode);
      this.save();
      this.refreshAll();
      this.registerMenus();
    },
    removeRule: function(pattern) {
      import_rules3.default.removeRule(cfg.rules, pattern);
      this.save();
      this.refreshAll();
      this.registerMenus();
    },
    clearRules: function() {
      cfg.rules = [];
      this.save();
      this.refreshAll();
      this.registerMenus();
    },
    /* ---- 行为 / 外观 ---- */
    setLinkify: function(on) {
      on = !!on;
      if (on && active()) {
        toast("漫画织机生效的页面暂不启用文本链接识别");
        return;
      }
      if (on && isActive()) {
        toast("Cloudflare 质询期间暂不启用文本链接识别");
        return;
      }
      cfg.behavior.linkify = on ? 1 : 0;
      this.save();
      if (on) enable(this);
      else disable();
      this.refreshAll();
    },
    setIcon: function(idx) {
      if (!(idx >= 0 && idx < ICON_COUNT)) return;
      cfg.ui.icon = idx;
      this.save();
      if (this.fab) this.fab.setIcon(idx);
      this.refreshAll();
    },
    applyOpacityToPanel: function(a) {
      if (!this.panelEl) return;
      this.panelEl.style.setProperty("--loc-alpha", String(a));
      this.panelEl.classList.toggle("loc-translucent", a < 0.999);
    },
    previewOpacity: function(a) {
      this.applyOpacityToPanel(clamp(a, 0.2, 1, 1));
    },
    commitOpacity: function(a) {
      cfg.ui.opacity = clamp(a, 0.2, 1, 1);
      this.save();
      this.applyOpacityToPanel(cfg.ui.opacity);
      this.refreshAll();
    },
    previewSize: function(s) {
      if (this.fab) this.fab.applySize(s, true);
    },
    commitSize: function(s) {
      cfg.ui.size = Math.round(clamp(s, 40, 120, 80));
      this.save();
      if (this.fab) this.fab.applySize(cfg.ui.size, false);
      this.refreshAll();
    },
    setPos: function(p) {
      cfg.ui.pos = { x: Math.round(p.x), y: Math.round(p.y) };
      this.save();
    },
    persistOpen: function(open) {
      cfg.ui.open = open ? 1 : 0;
      this.save();
    },
    /* ---- 本站让行 ---- */
    toggleSiteDisabled: function() {
      var host = this.host();
      if (!host) return;
      var i = cfg.siteDisabled.indexOf(host);
      if (i === -1) {
        cfg.siteDisabled.push(host);
        toast("已让行本站：" + host);
      } else {
        cfg.siteDisabled.splice(i, 1);
        toast("已恢复本站：" + host);
      }
      this.save();
      this.refreshAll();
      this.registerMenus();
    },
    restoreSite: function() {
      var host = this.host();
      if (!host) return;
      var i = cfg.siteDisabled.indexOf(host);
      if (i !== -1) cfg.siteDisabled.splice(i, 1);
      this.save();
      this.refreshAll();
      this.registerMenus();
      toast("已恢复本站功能");
    },
    /* ---- 模态 ---- */
    openRules: function(highlight) {
      openRules(this, highlight || "");
    },
    openIo: function(kind) {
      openIo(this, kind);
    },
    openDiagnostics: function() {
      openDiagnostics(this);
    },
    /* ---- 导入导出 ---- */
    buildExport: function() {
      return {
        app: import_schema2.default.APP,
        schema: import_schema2.default.SCHEMA,
        exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
        config: cfg
      };
    },
    importCfg: function(payload, rulesMode) {
      if (!payload || payload.app !== import_schema2.default.APP) throw new Error("不是本脚本导出的配置");
      if (!payload.config || typeof payload.config !== "object") throw new Error("缺少 config 字段");
      var incoming;
      if (payload.schema === import_schema2.default.SCHEMA) {
        incoming = import_schema2.default.normalizeCfg(payload.config, { iconCount: ICON_COUNT });
      } else {
        incoming = import_schema2.default.fromV2Config(payload.config, { iconCount: ICON_COUNT });
      }
      var next = import_schema2.default.normalizeCfg(cfg, { iconCount: ICON_COUNT });
      next.mode = incoming.mode;
      next.ui.icon = incoming.ui.icon;
      next.ui.opacity = incoming.ui.opacity;
      next.ui.size = incoming.ui.size;
      next.ui.open = incoming.ui.open;
      next.behavior.linkify = incoming.behavior.linkify;
      next.siteDisabled = incoming.siteDisabled.slice();
      if (incoming.ui.pos) next.ui.pos = incoming.ui.pos;
      if (rulesMode === "replace") {
        next.rules = incoming.rules.slice();
      } else {
        incoming.rules.forEach(function(r) {
          import_rules3.default.upsertRule(next.rules, r.pattern, r.mode);
        });
      }
      cfg = next;
      this.save();
      if (this.fab) {
        this.fab.setIcon(cfg.ui.icon);
        this.fab.applySize(cfg.ui.size, false);
      }
      this.applyOpacityToPanel(cfg.ui.opacity);
      if (cfg.behavior.linkify === 1) enable(this);
      else disable();
      this.refreshAll();
      this.registerMenus();
    },
    /* ---- 诊断 ---- */
    buildDiagnosticText: function() {
      var host = this.host();
      var path = this.path();
      var dec = import_decision3.default.resolveMode(host, path, cfg);
      var tp = status();
      var disabled = this.isSiteDisabled();
      var lines = [];
      lines.push("URL          " + location.href);
      lines.push("本站         " + (host || "—") + (path || ""));
      lines.push("生效模式     " + (disabled ? "本站已让行（不介入）" : MODE_LABELS[dec.mode]));
      lines.push("来源         " + (disabled ? "本站让行名单" : dec.source === "rule" ? "规则 " + dec.ruleKey : "全局默认"));
      lines.push("命中链       " + (dec.source === "rule" ? "rule: " + dec.ruleKey + "(score " + dec.score + ") → global: " + MODE_LABELS[cfg.mode] : "global: " + MODE_LABELS[cfg.mode]));
      lines.push("门禁         CF质询: " + (isActive() ? "是" : "否") + " · 漫画织机: " + (tp.active ? tp.engaged ? "是（阅读界面打开，整页让行）" : "是（仅其界面内让行）" : "否") + " · 本站让行: " + (disabled ? "是" : "否"));
      lines.push("最近决策");
      var recent2 = getRecent();
      if (!recent2.length) {
        lines.push("  （暂无）");
      } else {
        recent2.slice().reverse().forEach(function(r) {
          var t = new Date(r.t).toTimeString().slice(0, 8);
          var desc;
          if (r.result === "opened") {
            desc = MODE_LABELS[r.mode] + "(" + (r.source === "rule" ? "rule " + r.ruleKey : "global") + ") · 已执行";
          } else if (r.result === "ignored") {
            desc = "不干预(" + r.source + ") · 未拦截";
          } else {
            desc = "让行 · " + import_gate2.default.reasonLabel(r.reason);
          }
          lines.push("  [" + t + "] " + String(r.url || "").slice(0, 60) + " → " + desc);
        });
      }
      return lines.join("\n");
    },
    /* ---- 油猴菜单（8 项） ---- */
    registerMenus: function() {
      if (window.top !== window.self) return;
      if (typeof GM_registerMenuCommand !== "function") return;
      var canRefresh = typeof GM_unregisterMenuCommand === "function";
      if (!canRefresh && menusRegistered) return;
      if (canRefresh) {
        for (var i = 0; i < menuIds.length; i++) {
          try {
            GM_unregisterMenuCommand(menuIds[i]);
          } catch (e) {
          }
        }
      }
      menuIds = [];
      menusRegistered = true;
      function reg(label, fn) {
        try {
          var id = GM_registerMenuCommand(label, fn);
          if (id !== void 0 && id !== null) menuIds.push(id);
        } catch (e) {
        }
      }
      var self = this;
      var g = cfg.mode;
      reg((g === 0 ? "● " : "○ ") + "模式：不干预", function() {
        self.applyMode(0);
      });
      reg((g === 1 ? "● " : "○ ") + "模式：新窗并切换", function() {
        self.applyMode(1);
      });
      reg((g === 2 ? "● " : "○ ") + "模式：新窗不切换", function() {
        self.applyMode(2);
      });
      reg("站点规则管理…", function() {
        openRules(self);
      });
      reg("导出设置", function() {
        openIo(self, "export");
      });
      reg("导入设置…", function() {
        openIo(self, "import");
      });
      reg("本站让行（全部功能）：" + (this.isSiteDisabled() ? "开" : "关"), function() {
        self.toggleSiteDisabled();
      });
      reg("诊断当前页…", function() {
        openDiagnostics(self);
      });
    }
  };
  (function startCfgSync() {
    if (typeof GM_addValueChangeListener !== "function") return;
    try {
      GM_addValueChangeListener(CFG_KEY, function(name, oldV, newV) {
        try {
          var obj = typeof newV === "string" ? JSON.parse(newV) : newV;
          if (!obj || obj.schema !== import_schema2.default.SCHEMA) return;
          cfg = import_schema2.default.normalizeCfg(obj, { iconCount: ICON_COUNT });
          if (ctx.fab) {
            ctx.fab.setIcon(cfg.ui.icon);
            ctx.fab.applySize(cfg.ui.size, true);
          }
          ctx.applyOpacityToPanel(cfg.ui.opacity);
          ctx.refreshAll();
          ctx.registerMenus();
        } catch (e) {
        }
      });
    } catch (e) {
    }
  })();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      init2(ctx);
    }, { once: true });
  } else {
    init2(ctx);
  }
})();
