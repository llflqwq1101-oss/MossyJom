/*!
 * ui-hide.js · 《极光圣诞树》网页版附加功能
 * 隐藏/显示全部界面元素，只保留 3D 场景本体；原有灯光、按钮、面板逻辑一律不改。
 * 与主程序完全解耦：只操作 .app 的直接子元素，不碰 React 状态。
 */
(function () {
  'use strict';

  if (window.__dshUiHide) return;

  var APP = '.app';
  var WORLD = '.world';
  var HIDDEN_CLASS = 'dsh-ui-hidden';
  var BTN_ID = 'dsh-ui-hide-btn';
  var OVERLAY_ID = 'dsh-ui-hide-overlay';
  var STYLE_ID = 'dsh-ui-hide-style';

  var hiddenEls = [];      // 被隐藏的节点（恢复时逐个还原）
  var hidden = false;

  /* ---------- 样式 ---------- */
  var css = [
    '#' + BTN_ID + '{position:fixed;z-index:2147482000;top:calc(env(safe-area-inset-top,0px) + 76px);' +
      'right:max(14px,env(safe-area-inset-right,0px));width:42px;height:42px;display:none;' +
      'align-items:center;justify-content:center;padding:0;margin:0;border-radius:50%;' +
      'border:1px solid rgba(234,209,165,.38);background:rgba(12,28,39,.72);color:#ead1a5;' +
      'backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);' +
      'box-shadow:0 4px 18px rgba(3,11,22,.45);cursor:pointer;' +
      '-webkit-tap-highlight-color:transparent;transition:opacity .25s ease,transform .25s ease}',
    '#' + BTN_ID + '.is-ready{display:flex}',
    '#' + BTN_ID + ':active{transform:scale(.94)}',
    '#' + BTN_ID + ' svg{width:21px;height:21px;display:block}',
    '.' + HIDDEN_CLASS + ' .dsh-ui-hidden-el{visibility:hidden !important}',
    '.' + HIDDEN_CLASS + ' dialog::backdrop{background:transparent !important}',
    '#' + OVERLAY_ID + '{position:fixed;inset:0;z-index:2147482100;display:none;' +
      'background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '#' + OVERLAY_ID + '.is-on{display:block}',
    '#dsh-ui-hide-tip{position:absolute;left:50%;bottom:max(28px,env(safe-area-inset-bottom,0px));' +
      'transform:translateX(-50%);padding:9px 15px;border-radius:999px;font:12px/1 -apple-system,system-ui,"PingFang SC","Noto Sans SC",sans-serif;' +
      'letter-spacing:.08em;color:#e9dcc0;background:rgba(8,18,28,.62);border:1px solid rgba(234,209,165,.22);' +
      'backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);white-space:nowrap;' +
      'pointer-events:none;opacity:1;transition:opacity 1.6s ease 2.4s}',
    '#dsh-ui-hide-tip.is-faded{opacity:0}'
  ].join('\n');

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  var eyeOff = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>' +
    '<path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>' +
    '<path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>' +
    '<line x1="2" y1="2" x2="22" y2="22"/></svg>';

  function createButton() {
    var btn = document.getElementById(BTN_ID);
    if (btn) return btn;
    btn = document.createElement('button');
    btn.id = BTN_ID;
    btn.type = 'button';
    btn.title = '隐藏界面';
    btn.setAttribute('aria-label', '隐藏界面');
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = eyeOff;
    btn.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      hideUI();
    });
    document.body.appendChild(btn);
    return btn;
  }

  function createOverlay() {
    var layer = document.getElementById(OVERLAY_ID);
    if (layer) return layer;
    layer = document.createElement('div');
    layer.id = OVERLAY_ID;
    layer.setAttribute('role', 'button');
    layer.setAttribute('tabindex', '-1');
    layer.setAttribute('aria-label', '轻点屏幕显示界面');
    var tip = document.createElement('div');
    tip.id = 'dsh-ui-hide-tip';
    tip.textContent = '轻点屏幕 · 显示界面';
    layer.appendChild(tip);
    layer.addEventListener('pointerdown', function (event) {
      event.preventDefault();
      event.stopPropagation();
    });
    var restore = function (event) {
      event.preventDefault();
      event.stopPropagation();
      showUI();
    };
    layer.addEventListener('click', restore);
    layer.addEventListener('touchend', restore);
    document.body.appendChild(layer);
    return layer;
  }

  function walk(nodes, fn) {
    for (var i = 0; i < nodes.length; i++) fn(nodes[i]);
  }

  // 音频/视频/脚本/样式不是界面元素，隐藏它们没有意义，还可能影响播放
  var NOT_UI = { AUDIO: 1, VIDEO: 1, SCRIPT: 1, STYLE: 1, LINK: 1, TEMPLATE: 1 };

  function isUiNode(node) {
    if (node.id === BTN_ID || node.id === OVERLAY_ID) return false;
    if (node.matches(WORLD)) return false;
    return !NOT_UI[node.tagName];
  }

  // 收集需要隐藏的界面节点：.app 里除场景容器以外的直接子元素，以及 body 下除 #root 以外的遮挡层
  function collectTargets() {
    var targets = [];
    var app = document.querySelector(APP);
    if (app) {
      walk(app.children, function (child) {
        if (isUiNode(child)) targets.push(child);
      });
    }
    walk(document.body.children, function (child) {
      if (child.id === 'root') return;
      if (isUiNode(child)) targets.push(child);
    });
    return targets;
  }

  function hideUI() {
    if (hidden) return;
    var targets = collectTargets();
    if (!targets.length) return;
    hiddenEls = targets;
    hidden = true;
    document.documentElement.classList.add(HIDDEN_CLASS);
    walk(targets, function (el) { el.classList.add('dsh-ui-hidden-el'); });
    var btn = document.getElementById(BTN_ID);
    if (btn) {
      btn.setAttribute('aria-pressed', 'true');
      btn.style.display = 'none';
    }
    var layer = createOverlay();
    layer.classList.add('is-on');
    var tip = document.getElementById('dsh-ui-hide-tip');
    if (tip) {
      tip.classList.remove('is-faded');
      setTimeout(function () { tip.classList.add('is-faded'); }, 30);
    }
    try {
      window.dispatchEvent(new CustomEvent('dsh:ui-hide', { detail: { hidden: true } }));
    } catch (err) {}
  }

  function showUI() {
    if (!hidden) return;
    hidden = false;
    walk(hiddenEls, function (el) { el.classList.remove('dsh-ui-hidden-el'); });
    hiddenEls = [];
    document.documentElement.classList.remove(HIDDEN_CLASS);
    var layer = document.getElementById(OVERLAY_ID);
    if (layer) layer.classList.remove('is-on');
    var btn = document.getElementById(BTN_ID);
    if (btn) {
      btn.setAttribute('aria-pressed', 'false');
      btn.style.display = '';
    }
    try {
      window.dispatchEvent(new CustomEvent('dsh:ui-hide', { detail: { hidden: false } }));
    } catch (err) {}
  }

  function toggle() {
    if (hidden) showUI(); else hideUI();
  }

  /* ---------- 就绪探测：场景 canvas 生成后才显示按钮 ---------- */
  function isReady() {
    var world = document.querySelector(APP + ' ' + WORLD);
    return !!(world && world.querySelector('canvas'));
  }

  function armButton() {
    if (isReady()) {
      var btn = createButton();
      btn.classList.add('is-ready');
      return true;
    }
    return false;
  }

  function boot() {
    injectStyle();
    if (armButton()) return;
    var timer = setInterval(function () {
      if (armButton()) clearInterval(timer);
    }, 400);
    setTimeout(function () { clearInterval(timer); }, 5 * 60 * 1000);
  }

  document.addEventListener('keydown', function (event) {
    if (!hidden) return;
    if (event.key === 'Escape' || event.key === 'h' || event.key === 'H') {
      event.preventDefault();
      showUI();
    }
  });

  window.__dshUiHide = { hide: hideUI, show: showUI, toggle: toggle, isHidden: function () { return hidden; }, isReady: isReady };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
