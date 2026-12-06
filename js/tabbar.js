/* Bottom tab bar (shared by every page that loads it): Home, Learning, Health, Notes. Sits outside the page content so it stays while pages swap. */
(function () {
  if (window.__sbar) return; window.__sbar = 1;
  /* sitenav.js records every timer, observer and listener a page script makes and removes them on a page swap. This bar must outlive swaps, so it runs unrecorded. */
  function SQ(f) { var r = window.__snr; return r && r.quiet ? r.quiet(f) : f(); }
  var setInterval = function (f, t) { return SQ(function () { return window.setInterval(f, t); }); };
  var MutationObserver = function (cb) { return SQ(function () { return new window.MutationObserver(cb); }); };
  SQ(function () {
  var ROOT = new URL('./', document.baseURI).pathname;
  var IC = { lay_list: '<path d="M4 6h16M4 12h16M4 18h16"/>', lay_cards: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/>', lay_tiles: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>', zoom: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6M11 8v6"/>', home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', learning: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M7 10v5c0 1.5 2.5 3 5 3s5-1.5 5-3v-5"/>', health: '<path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"/>', notes: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>', minus: '<path d="M5 12h14"/>', plus: '<path d="M12 5v14M5 12h14"/>', refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>', download: '<path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 20h16"/>', layout: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>' };
  var TABS = [['home', 'Home', './'], ['learning', 'Learning', 'learning/'], ['health', 'Health', 'training/'], ['notes', 'Notes', 'notes/']];
  var SUBS = { learning: [['Deutsch', 'learning/deutsch/', [['A1', 'learning/deutsch/a1/'], ['A2', 'learning/deutsch/a2/'], ['B1', 'learning/deutsch/b1/'], ['Training & Exam', 'learning/deutsch/exam/']]]], health: [['Exercise Library', 'training/'], ['Workout plan', 'training/program/']] };
  var DESK = window.matchMedia ? window.matchMedia('(min-width:900px)') : { matches: false };
  var OPEN = {}; try { OPEN = JSON.parse(localStorage.getItem('german-site.sbopen') || '{}') || {}; } catch (e) {}
  /* One store for built-in rows: names (l), order per container (o), hidden rows (h), full-width pages (fw), kept-offline pages (of), stamp (u). Synced as its own section; replaces the old per-device labels key. */
  var CFG = 'german-site.sbcfg', CF = cfgLoad(), LB = CF.l;
  function cfgLoad() {
    var v = null; try { v = JSON.parse(localStorage.getItem(CFG)); } catch (e) {} v = v && typeof v === 'object' ? v : {};
    var o = { l: v.l && typeof v.l === 'object' ? v.l : {}, o: v.o && typeof v.o === 'object' ? v.o : {}, h: Array.isArray(v.h) ? v.h : [], fw: Array.isArray(v.fw) ? v.fw : [], of: Array.isArray(v.of) ? v.of : [], fs: v.fs && typeof v.fs === 'object' ? v.fs : {}, u: v.u || 0 };
    try { var old = localStorage.getItem('german-site.sblabels'); if (old) { var ol = JSON.parse(old) || {}; for (var k in ol) if (o.l[k] == null) o.l[k] = ol[k]; localStorage.removeItem('german-site.sblabels'); o.u = Date.now(); localStorage.setItem(CFG, JSON.stringify(o)); } } catch (e) {}
    return o;
  }
  function cfgSave() { CF.u = Date.now(); try { localStorage.setItem(CFG, JSON.stringify(CF)); } catch (e) {} }
  function isOpen(k) { return OPEN[k] !== 0; }
  function setOpen(k, v) { OPEN[k] = v ? 1 : 0; try { localStorage.setItem('german-site.sbopen', JSON.stringify(OPEN)); } catch (e) {} }
  function saveLB() { cfgSave(); }
  var ICN = { eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', eyeoff: '<path d="M3 3l18 18"/><path d="M10.6 6.2A9.5 9.5 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.2 3.8M6.4 7.6A16 16 0 0 0 2 12s4 7 10 7a9.7 9.7 0 0 0 4-.9"/>', chev: '<path d="M9 6l6 6-6 6"/>', pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>' };
  ICN.up = '<path d="M6 15l6-6 6 6"/>'; ICN.down = '<path d="M6 9l6 6 6-6"/>'; ICN.trash = '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'; ICN.plus = '<path d="M12 5v14M5 12h14"/>'; ICN.grip = '<circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/>';
  IC.pen = ICN.pen;
  function mkSl(key, def) { var sp = document.createElement('span'); sp.className = 'sl'; sp.setAttribute('data-k', key); sp.setAttribute('data-d', def); sp.textContent = LB[key] || def; return sp; }
  function mkBtn(cls, label, ic, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.title = label; b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICN[ic] + '</svg>'; b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); fn(b); }); return b; }
  function kOf(el) { var r = el.classList.contains('sgrp') ? el.firstElementChild : el, sl = r && r.querySelector ? r.querySelector('.sl') : null, k = sl ? sl.getAttribute('data-k') : null; return k && /^[tp]:/.test(k) ? k : null; }
  function itemOf(r) { var p = r.parentNode; return p && (p.classList.contains('sgrp') || p.classList.contains('cpf')) && p.firstElementChild === r ? p : r; }
  function ctOf(it) { var c = it.parentNode; if (c === bar) return '_top'; var g = c.parentNode; return g && g.classList && g.classList.contains('sgrp') ? kOf(g) || '' : ''; }
  function keyed(c) { return [].filter.call(c.children, function (x) { return kOf(x); }); }
  function applyCfg() {
    var cs = [bar].concat([].slice.call(bar.querySelectorAll('.ssub')));
    cs.forEach(function (c) {
      var ks = keyed(c); if (ks.length < 2) return; var id = c === bar ? '_top' : kOf(c.parentNode) || '', ord = CF.o[id]; if (!ord) return;
      var srt = ks.slice().sort(function (x, y) { var i = ord.indexOf(kOf(x)), j = ord.indexOf(kOf(y)); return (i < 0 ? 999 : i) - (j < 0 ? 999 : j); });
      if (srt.every(function (x, n) { return x === ks[n]; })) return;
      var anchor = ks[ks.length - 1].nextSibling; srt.forEach(function (x) { c.insertBefore(x, anchor); });
    });
    [].forEach.call(bar.querySelectorAll('.sgrp,.srow'), function (x) { var k = kOf(x); if (k && !(x.classList.contains('srow') && x.parentNode.classList.contains('sgrp') && x.parentNode.firstElementChild === x)) x.classList.toggle('sbhid', CF.h.indexOf(k) >= 0); });
    [].forEach.call(bar.querySelectorAll('a[data-cp]'), function (a) { var id = a.getAttribute('data-cp'), r = a.closest('.srow'); if (id && id !== '_lib' && r) itemOf(r).classList.toggle('sbhid', CF.h.indexOf('c:' + id) >= 0); });
    document.documentElement.classList.toggle('sb-fw', fwOn());
  }
  function cfgReload() { CF = cfgLoad(); LB = CF.l; [].forEach.call(bar.querySelectorAll('.sl[data-k]'), function (sp) { var v = LB[sp.getAttribute('data-k')] || sp.getAttribute('data-d'); if (v != null && sp.textContent !== v && !sp.parentNode.querySelector('.sin')) sp.textContent = v; }); applyCfg(); }
  function stamp(n, k) { CF.fs[n + '|' + k] = Date.now(); }
  function togHide(k) { if (!k || k === 't:home') return; var i = CF.h.indexOf(k); if (i < 0) CF.h.push(k); else CF.h.splice(i, 1); stamp('h', k); cfgSave(); applyCfg(); }
  function togList(name, k) { if (!k) return false; var l = CF[name], i = l.indexOf(k); if (i < 0) l.push(k); else l.splice(i, 1); stamp(name, k); cfgSave(); return i < 0; }

  /* Drag and drop ordering (Settings mode). Mouse: drag a row. Touch: hold the row for a moment, or drag the grip at once. */
  var DR = null, dJust = 0;
  function dSibs(it) { var c = it.parentNode; if (it.classList.contains('cprow')) return [].filter.call(c.children, function (x) { var a = x.querySelector && x.querySelector('a[data-cp]'); return x.classList.contains('cprow') && a && a.getAttribute('data-cp') !== '_lib'; }); return keyed(c); }
  function dTop(x) { var r = (x.classList.contains('sgrp') || x.classList.contains('cpf') ? x.firstElementChild : x).getBoundingClientRect(); return r.top + Math.min(r.height, 40) / 2; }
  function dMove(y) {
    var it = DR.it, sb = dSibs(it).filter(function (x) { return x !== it; }), before = null;
    for (var i = 0; i < sb.length; i++) { if (dTop(sb[i]) > y) { before = sb[i]; break; } }
    var pos = before || (sb.length ? sb[sb.length - 1].nextSibling : null);
    if (before ? it.nextSibling !== before : (sb.length && it.previousSibling !== sb[sb.length - 1])) it.parentNode.insertBefore(it, pos);
    var r = bar.getBoundingClientRect(); if (y < r.top + 60) bar.scrollTop -= 10; else if (y > r.bottom - 60) bar.scrollTop += 10;
  }
  function dEnd(ok) {
    if (!DR) return; var it = DR.it; clearTimeout(DR.t); it.classList.remove('drg'); window.removeEventListener('pointermove', dPm, true); window.removeEventListener('pointerup', dPu, true); window.removeEventListener('pointercancel', dPc, true);
    var was = DR.on; DR = null; if (!was) return; dJust = Date.now();
    if (it.classList.contains('cprow')) { window.__cpg.reorder(dSibs(it).map(function (x) { return x.querySelector('a[data-cp]').getAttribute('data-cp'); })); }
    else { CF.o[ctOf(it)] = keyed(it.parentNode).map(kOf); cfgSave(); applyCfg(); }
  }
  function dPm(e) { if (!DR || e.pointerId !== DR.id) return; var dy = Math.abs(e.clientY - DR.y), dx = Math.abs(e.clientX - DR.x); if (!DR.on) { if (DR.touch && !DR.grip) { if (dx + dy > 8) dEnd(); return; } if (dx + dy < 5) return; dStart(); } e.preventDefault(); dMove(e.clientY); }
  function dPu() { dEnd(); } function dPc() { dEnd(); }
  function dStart() { DR.on = true; DR.it.classList.add('drg'); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} }
  function dInit() {
  bar.addEventListener('pointerdown', function (e) {
    if (!SET_ON || DR || (e.pointerType === 'mouse' && e.button !== 0)) return;
    var t = e.target; if (!t.closest || t.closest('button.sed,button.stg,#spanel,.sbhd')) return;
    var row = t.closest('.srow'); if (!row) return; var it = itemOf(row);
    if (!(kOf(it) || (it.classList.contains('cprow') && dSibs(it).indexOf(it) >= 0))) return;
    var grip = !!t.closest('.sgrip'), touch = e.pointerType !== 'mouse';
    DR = { it: it, id: e.pointerId, x: e.clientX, y: e.clientY, touch: touch, grip: grip, on: false, t: 0 };
    if (touch && !grip) DR.t = setTimeout(function () { if (DR && !DR.on) dStart(); }, 320); else if (grip) dStart();
    window.addEventListener('pointermove', dPm, true); window.addEventListener('pointerup', dPu, true); window.addEventListener('pointercancel', dPc, true);
  });
  bar.addEventListener('touchmove', function (e) { if (DR && DR.on) e.preventDefault(); }, { passive: false });
  bar.addEventListener('contextmenu', function (e) { if (DR) e.preventDefault(); });
  bar.addEventListener('click', function (e) { if (Date.now() - dJust < 400) { e.preventDefault(); e.stopPropagation(); } }, true);
  }
  function mkGrip() { var g = document.createElement('span'); g.className = 'sgrip'; g.setAttribute('aria-hidden', 'true'); g.innerHTML = '<svg viewBox="0 0 24 24">' + ICN.grip + '</svg>'; return g; }
  function mkRow(a, grp, tg) { var r = document.createElement('div'); r.className = 'srow'; var kk = a.querySelector('.sl') && a.querySelector('.sl').getAttribute('data-k'); if (kk && /^[tp]:/.test(kk) && kk !== 't:home') r.appendChild(mkGrip()); r.appendChild(a); if (tg) r.appendChild(tg); a.setAttribute('draggable', 'false'); return r; }
  function mkTg(key, grp) { function pa() { var o = isOpen(key); b.setAttribute('aria-expanded', o ? 'true' : 'false'); grp.classList.toggle('shut', !o); } var b = mkBtn('stg', 'Show or hide', 'chev', function () { setOpen(key, !isOpen(key)); pa(); }); pa(); return b; }
  function mkSub(u, key) { var a = document.createElement('a'); a.href = u[1]; a.setAttribute('data-p', u[1]); a.appendChild(mkSl(key || 'p:' + u[1], u[0])); return a; }
  /* My pages (private): one localStorage key per page, german-site.cpage.<id>. They sync to his own Dropbox through GermanSync and are never in the site files. */
  var CP = 'german-site.cpage.', CG = ['home', 'learning', 'health', 'notes'], CL = { home: 'Home', learning: 'Learning', health: 'Health', notes: 'Notes' };
  var CI = { star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>', heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/>', bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>', flag: '<path d="M5 21V4h12l-2 4 2 4H5"/>', list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>' };
  var cpDirty = true, cpSig = '';
  function cpAll() { var a = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(CP) === 0) { var v = JSON.parse(localStorage.getItem(k)); if (v && v.id && CG.indexOf(v.g) >= 0) a.push(v); } } } catch (e) {} return a.sort(function (x, y) { return (x.o || 0) - (y.o || 0) || String(x.id).localeCompare(String(y.id)); }); }
  function cpGet(id) { try { var v = JSON.parse(localStorage.getItem(CP + id)); return v && v.id ? v : null; } catch (e) { return null; } }
  function cpPut(v) { v.u = Date.now(); try { localStorage.setItem(CP + v.id, JSON.stringify(v)); } catch (e) { window.alert('Not enough space on this device.'); } cpDirty = true; }
  function cpList(g) { return cpAll().filter(function (v) { return v.g === g; }); }
  /* the page library: one separate store (german-site.clib). It is never touched when a page is deleted. */
  var CLIB = 'german-site.clib', LIBD = { v: 1, slash: ['t', 'h', 'c', 'u', 'o', 'i', 'y', 'l', 'd'], off: [], colors: ['', '', '', ''], tpl: [] };
  function libGet() { var v = null; try { v = JSON.parse(localStorage.getItem(CLIB)); } catch (e) {} v = v && typeof v === 'object' ? v : {}; var o = {}; for (var k in LIBD) o[k] = v[k] != null ? v[k] : JSON.parse(JSON.stringify(LIBD[k])); o.u = v.u || 0; LIBD.slash.forEach(function (k) { if (o.slash.indexOf(k) < 0) o.slash.push(k); }); return o; }
  function libSet(o) { o.u = Date.now(); try { localStorage.setItem(CLIB, JSON.stringify(o)); } catch (e) { window.alert('Not enough space on this device.'); } cpDirty = true; }
  function cpSlug(name) { var s = String(name || '').toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'page'; if (s.charAt(0) === '_') s = 'p' + s; var id = s, n = 2; while (localStorage.getItem(CP + id)) id = s + '-' + (n++); return id; }
  function cpFresh(rw) { return JSON.parse(JSON.stringify(rw)).map(function (r) { return r.map(function (b) { b.id = 'b' + Math.random().toString(36).slice(2, 8); if (b.k === 'i') { delete b.img; delete b.sz; } return b; }); }); }
  window.__cpg = {
    lib: { get: libGet, set: libSet, fresh: cpFresh, slug: cpSlug },
    get: cpGet, all: function () { return cpAll(); }, list: function (g) { return cpList(g).filter(function (v) { return !v.f; }); },
    set: function (id, patch) { var v = cpGet(id); if (!v) return; for (var k in patch) v[k] = patch[k]; cpPut(v); },
    add: function (g, name, ex) { var nm = (name || 'New page').trim().slice(0, 40) || 'New page', id = cpSlug(nm), l = cpList(g), mx = l.length ? l[l.length - 1].o || 0 : 0, v = ex && ex.f ? { id: id, t: nm, ic: 'star', g: g, o: mx + 1, f: 1 } : { id: id, t: nm, ic: 'star', g: g, o: mx + 1, rw: [[{ id: 'b' + Date.now().toString(36), k: 't', x: '' }]] }; if (ex && ex.p) v.p = ex.p; if (ex && ex.b) v.b = ex.b; cpPut(v); return id; },
    reorder: function (ids) { ids.forEach(function (id, n) { var x = cpGet(id); if (x && (x.o || 0) !== n + 1) { x.o = n + 1; cpPut(x); } }); },
    del: function (id) { var kids = cpAll().filter(function (v) { return v.p === id; }); kids.forEach(function (v) { window.__cpg.del(v.id); }); var rec = cpGet(id), G = window.GermanSync; if (rec && rec.rw && G && G.blob) rec.rw.forEach(function (r) { r.forEach(function (b) { if (b && b.k === 'i' && b.img) G.blob.del(b.img); }); }); try { localStorage.removeItem(CP + id); } catch (e) {} cpDirty = true; }
  };
  /* Sync of the menu settings (sbcfg). Two devices never ask a question: lists (hidden, full width, keep offline) merge item by item,
     the newest toggle of each item wins; names and order merge per entry, the newer device wins a clash. Nothing is ever dropped without a newer toggle. */
  function cfgJoin(a, b) {
    var x = a.val || {}, y = b.val || {}, nw = (b.u || 0) > (a.u || 0) ? y : x, ow = nw === x ? y : x, o = { l: {}, o: {}, h: [], fw: [], of: [], fs: {}, u: Math.max(a.u || 0, b.u || 0) }, cut = Date.now() - 90 * 864e5;
    [ow.fs, nw.fs].forEach(function (m) { Object.keys(m || {}).forEach(function (k) { if ((m[k] || 0) > cut) o.fs[k] = Math.max(o.fs[k] || 0, m[k]); }); });
    ['h', 'fw', 'of'].forEach(function (n) {
      var xl = Array.isArray(x[n]) ? x[n] : [], yl = Array.isArray(y[n]) ? y[n] : [], seen = {};
      xl.concat(yl).forEach(function (k) {
        if (seen[k]) return; seen[k] = 1; var inx = xl.indexOf(k) >= 0, iny = yl.indexOf(k) >= 0;
        if (inx && iny) { o[n].push(k); return; }
        var tm = ((inx ? x : y).fs || {})[n + '|' + k] || 0, to = ((inx ? y : x).fs || {})[n + '|' + k] || 0;
        if (tm >= to) o[n].push(k);
      });
    });
    [ow.l, nw.l].forEach(function (m) { if (m && typeof m === 'object') Object.keys(m).forEach(function (k) { o.l[k] = m[k]; }); });
    [ow.o, nw.o].forEach(function (m) { if (m && typeof m === 'object') Object.keys(m).forEach(function (k) { o.o[k] = m[k]; }); });
    return { val: o, u: o.u };
  }
  function cfgMerge(L, R) {
    var o = {}; Object.keys(L).concat(Object.keys(R)).forEach(function (k) { if (o[k]) return; var a = L[k], b = R[k]; o[k] = !a ? b : !b ? a : (a.del || b.del) ? ((b.u || 0) > (a.u || 0) ? b : a) : cfgJoin(a, b); });
    return o;
  }
  (function () { var n = 0, t = setInterval(function () { var G = window.GermanSync; if (G && G.register) { clearInterval(t); G.register({ id: 'cpages', prefix: CP, strategy: 'newest', whole: true }); G.register({ id: 'clib', keys: [CLIB], strategy: 'newest', whole: true }); G.register({ id: 'sbcfg', keys: [CFG], strategy: cfgMerge, quiet: true }); try { G.on(function () { cpDirty = true; cfgReload(); }); } catch (e) {} } else if (++n > 100) clearInterval(t); }, 150); })();
  window.addEventListener('storage', function (e) { cpDirty = true; if (e.key === CFG) cfgReload(); });
  var SET_ON = false;
  var st = document.createElement('style'); st.id = 'sbar-css';
  st.textContent = '.sbpop{position:fixed;z-index:120;width:200px;box-sizing:border-box;padding:6px;border-radius:14px;background:#1b1c1f;border:1px solid #2c2e32;box-shadow:0 12px 32px rgba(0,0,0,.45);display:flex;flex-direction:column;gap:2px}.sbpop button{display:flex;align-items:center;justify-content:space-between;height:38px;padding:0 12px;border:0;border-radius:9px;background:transparent;color:#e8e9eb;font:600 14px system-ui,sans-serif;cursor:pointer;text-align:left}.sbpop button:hover:not(:disabled){background:#2a2c30}.sbpop button:disabled{opacity:.38;cursor:default}.sbpop .tk{color:#5eead4}html.sb-fw .wrap,html.sb-fw main.cp{max-width:none!important}#sb-tg,#sb-bd,#sbar .sgrip{display:none}#sbar:not(.seton) .sbhid{display:none!important}#sbar.seton .sbhid{opacity:.45}:root{--sbh:calc(60px + env(safe-area-inset-bottom))}#sbar{position:fixed;left:0;right:0;bottom:0;z-index:70;display:flex;height:var(--sbh);padding-bottom:env(safe-area-inset-bottom);background:var(--paper,#e9e9e6);border-top:1px solid var(--hairline,#d3d3d0)}'
    + '#sbar a{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:44px;font:600 11px/1.1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink-3,#5a5d62);text-decoration:none;-webkit-tap-highlight-color:transparent}'
    + '#sbar a svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
    + 'html #sbar a.fsel{background:rgba(20,184,166,.2);font-weight:700}'
    + '#sbar a[aria-current]{color:var(--teal,#0b625b)}html.locked #sbar{display:none}'
    + '#sbar a,#sbar .sg{flex:1}#sbar .sg{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:44px;background:none;border:0;padding:0;font:600 11px/1.1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink-3,#5a5d62);-webkit-tap-highlight-color:transparent;cursor:pointer}'
    + '#sbar .sg svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
    + ''
    + '#sbar .ssub,#sbar .stg,#sbar .sed,#sbar #spanel{display:none}#sbar .sgrp,#sbar .srow{display:contents}'
    + '@media (max-width:899px){html #sbar{position:fixed;left:auto;top:auto;right:14px;bottom:calc(180px + env(safe-area-inset-bottom,0px));width:min(300px,calc(100vw - 28px));height:auto;max-height:min(70vh,calc(100vh - 120px));transform:translateY(8px) scale(.97);transform-origin:100% 100%;z-index:90;display:flex;flex-direction:column;align-items:stretch;gap:2px;padding:0 6px 6px;border:1px solid #2c2e32;border-radius:18px;background:#1b1c1f;color:#e8e9eb;box-shadow:0 12px 40px rgba(0,0,0,.45);overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;opacity:0;visibility:hidden;transition:opacity .16s,transform .16s,visibility 0s .16s}html.sb-dr #sbar{opacity:1;transform:none;visibility:visible;transition:opacity .16s,transform .16s}html #sbar .sbhd{display:flex;flex-direction:column;gap:6px;position:sticky;top:0;z-index:3;margin:0 -6px 4px;padding:8px 8px 6px;background:#1b1c1f}html #sbar .hrow{display:flex;align-items:center;gap:6px}html #sbar .hrow>.srow{flex:1;min-width:0}html #sbar #sgear{display:flex;flex:none;align-self:center;align-items:center;justify-content:center;box-sizing:border-box;width:32px;height:32px;min-height:0;max-height:32px;padding:0;border:0;border-radius:50%;background:#2a2c30;color:#c9ccd0;cursor:pointer}html #sbar #sgear svg{display:block;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8}html #sbar.seton #sgear{color:#5eead4}html #sbar #smn{display:flex;flex:none;align-items:center;justify-content:center;width:40px;height:32px;padding:0;border:0;border-radius:10px;background:#2a2c30;color:#c9ccd0;cursor:pointer}html #sbar #smn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}html #sbar #sb-close{display:flex;align-items:center;justify-content:center;flex:none;width:32px;height:32px;padding:0;border:0;border-radius:50%;background:#2a2c30;color:#c9ccd0;cursor:pointer}html #sbar .srow.hh>a{font-size:13px;min-height:32px;padding-top:0;padding-bottom:0}html #sbar .srow.hh>a svg{width:16px;height:16px}html #sbar #sb-close span{display:none}html #sbar #sb-close svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}html #sbar .sgrp{display:flex;flex-direction:column;gap:2px}html #sbar .srow{display:flex;align-items:center;gap:2px}html #sbar a{position:relative;display:flex;flex:1;flex-direction:row;justify-content:flex-start;text-align:left;gap:0;min-width:0;align-items:center;height:38px;padding:0 10px;border-radius:10px;background:transparent;color:#e8e9eb;font:600 15px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-decoration:none;box-sizing:border-box;-webkit-tap-highlight-color:transparent}html #sbar a>svg{display:none}html #sbar a .sl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}html #sbar a:active{background:#26282c}html #sbar a[aria-current]{background:rgba(20,184,166,.16);color:#5eead4}html #sbar .cprow a>svg.cpi{display:block;width:15px;height:15px;margin-right:8px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;opacity:.7}html #sbar .stg{display:flex;flex:none;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:0;border-radius:8px;background:transparent;color:#8d9197;cursor:pointer}html #sbar .stg svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transform:rotate(0);transition:transform .15s}html #sbar .stg[aria-expanded=true] svg{transform:rotate(90deg)}html #sbar .sgrp[data-g=home]>.ssub{margin-left:0;padding-left:0;border-left:0}html #sbar .ssub{display:flex;flex-direction:column;gap:2px;margin:0 0 4px 14px;padding:0 0 0 6px;border:0;border-left:1px solid #2f3236}html #sbar .shut>.ssub{display:none}html #sbar .ssub a{height:34px;font-size:14px;font-weight:500;color:#c3c6cb}html #sbar .ssub a[aria-current]{color:#5eead4;font-weight:600}html #sbar .ssub .stg{width:30px;height:30px}html #sbar .cphost{display:flex;flex-direction:column;gap:2px}html #sbar .sed{display:none}html #sbar.seton .sed{display:flex;flex:none;align-items:center;justify-content:center;width:30px;height:30px;padding:0;border:0;border-radius:8px;background:transparent;color:#9a9ea4}html #sbar .sed svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}html #sbar .sgrip{display:none}html #sbar.seton .sgrip{display:flex;flex:none;align-items:center;justify-content:center;width:26px;height:34px;margin-right:-2px;color:#6f737a;touch-action:none;cursor:grab}html #sbar .sgrip svg{width:14px;height:14px;fill:currentColor;stroke:none}html #sbar.seton{user-select:none;-webkit-user-select:none}html #sbar .drg{position:relative;z-index:2;background:#2a2c30;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.5);opacity:.95}html #sbar #spanel{display:none;flex-direction:column;gap:2px;padding:6px 4px;margin:0;border-radius:12px;background:#222427;color:#e8e9eb}html #sbar.seton #spanel{display:flex}html #sbar #spanel .pr{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:34px;font:500 13px system-ui,sans-serif;color:#e8e9eb}html #sbar #spanel .pg{display:flex;gap:4px;align-items:center}html #sbar #spanel .pw{display:flex;flex-direction:column;gap:2px}html #sbar #spanel button,html #sbar #spanel a.pb{display:flex;align-items:center;justify-content:center;gap:6px;min-height:30px;min-width:30px;padding:0 10px;border:1px solid #3a3d42;border-radius:8px;background:transparent;color:#e8e9eb;font:600 12px system-ui,sans-serif;cursor:pointer;text-decoration:none;flex:none;height:auto}html #sbar #spanel a.pb::before,html #sbar #spanel a.pb::after{display:none}html #sbar #spanel button[aria-pressed=true]{background:var(--teal,#14b8a6);border-color:var(--teal,#14b8a6);color:#fff}html #sbar #spanel svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;display:block}html #sb-bd{display:none;position:fixed;inset:0;z-index:85;background:rgba(15,16,18,.34);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}html.sb-dr #sb-bd{display:block;animation:sbfade .16s}@keyframes sbfade{from{opacity:0}to{opacity:1}}html #sb-tg{position:fixed;right:14px;bottom:calc(112px + env(safe-area-inset-bottom,0px));z-index:95;width:56px;height:56px;padding:0;border-radius:50%;border:0;background:rgba(98,104,100,.88);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.3);-webkit-tap-highlight-color:transparent}html #sb-tg svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}html.locked #sb-tg,html.locked #sb-bd{display:none}html #sb-tg{transition:transform .15s}html.sb-dr #sb-tg{transform:scale(.92)}:root{--sbh:env(safe-area-inset-bottom,0px)}}'
    + '@media (min-width:900px){html{scrollbar-gutter:stable}'
    + '#sbar{left:0;right:auto;top:0;bottom:0;width:216px;height:auto;transform:none;flex-direction:column;align-items:stretch;gap:2px;padding:64px 10px 12px;border:0;border-right:1px solid var(--hairline,#d3d3d0);border-radius:0;overflow-y:auto;box-sizing:border-box}'
    + '#sbar .sgrp{display:block}#sbar .srow{display:flex;align-items:center;gap:2px;position:relative}'
    + '#sbar a,#sbar.seton a[data-t]{display:flex;flex:1;min-width:0;flex-direction:row;justify-content:flex-start;align-items:center;gap:12px;padding:0 10px;min-height:40px;border-radius:10px;font-size:14px}'
    + '#sbar a .sl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '#sbar a[aria-current]{background:var(--sand-2,#dcdcd9)}#sbar a:hover{background:rgba(0,0,0,.05)}#sbar a[aria-current]:hover{background:var(--sand-2,#dcdcd9)}'
    + '#sbar .stg,#sbar .sed{display:flex;flex:none;align-items:center;justify-content:center;width:26px;height:30px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--ink-3,#5a5d62);cursor:pointer}'
    + '#sbar .stg:hover,#sbar .sed:hover{background:rgba(0,0,0,.07)}#sbar .stg svg,#sbar .sed svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .15s}'
    + '#sbar .stg[aria-expanded=true] svg{transform:rotate(90deg)}#sbar .sed{width:22px}#sbar:not(.seton) .sed{display:none!important}#sbar.seton .sgrip{display:flex;flex:none;align-items:center;justify-content:center;width:16px;height:30px;color:var(--ink-3,#5a5d62);touch-action:none;cursor:grab}#sbar .sgrip svg{width:13px;height:13px;fill:currentColor;stroke:none}#sbar.seton{user-select:none;-webkit-user-select:none}#sbar .drg{position:relative;z-index:2;background:var(--sand-2,#dcdcd9);border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.25)}'
    + '#sbar .ssub{display:block;margin:0 0 4px 20px;padding-left:4px;border-left:1px solid var(--hairline,#d3d3d0)}#sbar .shut>.ssub{display:none}'
    + '#sbar .cprow .cpi{width:15px;height:15px;flex:none;margin-right:8px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}#sbar .cprow a{gap:0}#sbar:not(.seton) .ssub.cpe{display:none}'
    + '#sbar .ssub a{min-height:30px;padding:0 10px;border-radius:8px;font-size:13px;font-weight:500;gap:0}'
    + '#sbar .ssub a[aria-current]{color:var(--teal,#0b625b);font-weight:700}'
    + ''
    + '#sbar #spanel{margin:0;flex-direction:column;gap:4px;padding:8px 6px;border-radius:10px;background:var(--sand-2,#dcdcd9)}#sbar.seton #spanel{display:flex}'
    + '#sbar #spanel .pr{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:34px;font:600 13px system-ui,sans-serif;color:var(--ink-2,#333)}'
    + '#sbar #spanel button,#sbar #spanel a.pb{display:flex;align-items:center;justify-content:center;gap:6px;min-height:30px;padding:0 10px;border:1px solid var(--hairline,#d3d3d0);border-radius:8px;background:transparent;color:inherit;font:600 12px system-ui,sans-serif;cursor:pointer;text-decoration:none;flex:none}'
    + '#sbar #spanel button[aria-pressed=true]{background:var(--teal,#0b625b);border-color:var(--teal,#0b625b);color:#fff}#sbar #spanel .pg{display:flex;gap:4px}#sbar #spanel .pw{display:flex;flex-direction:column;gap:6px}#sbar #spanel .zv{min-width:28px;text-align:center}'
    + '#sbar #spanel svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
    + '#sbar .sbhd{display:flex;flex-direction:column;gap:6px;margin:0 0 6px}#sbar .hrow{display:flex;align-items:center;gap:6px}#sbar .hrow>.srow{flex:1;min-width:0}#sbar #sb-close{display:none}#sbar .srow.hh>a{font-size:12px;min-height:30px;padding-top:0;padding-bottom:0}#sbar .srow.hh>a svg{width:15px;height:15px}#sbar #sgear{display:flex;flex:none;align-self:center;align-items:center;justify-content:center;box-sizing:border-box;width:28px;height:28px;min-height:0;max-height:28px;padding:0;border:0;border-radius:50%;background:var(--sand-2,#dcdcd9);color:var(--ink-3,#5a5d62);cursor:pointer}#sbar #sgear svg{display:block;width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.8}#sbar.seton #sgear{color:var(--teal,#0b625b)}#sbar #smn{display:flex;flex:none;align-items:center;justify-content:center;width:34px;height:28px;padding:0;border:0;border-radius:8px;background:var(--sand-2,#dcdcd9);color:var(--ink-3,#5a5d62);cursor:pointer}#sbar #smn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}#sbar .sgrp[data-g=home]>.ssub{margin-left:0;padding-left:0;border-left:0}'
    + 'html body{padding-bottom:0;padding-left:216px}'
    + 'body .nt-dk>.nt-lt,body .nt-dk>.nt-dv:nth-child(2){display:none!important}body .nt-dk{grid-template-columns:minmax(280px,1fr) 8px var(--wr,360px)!important}body .nt-dk.two{grid-template-columns:minmax(280px,1fr)!important}'
    + '}#app main.lx:has(>a[href="learning/"]):has(>a[href="training/"])>*:not(.gsu-view){display:none!important}'
    + 'body:has(.nt-gv,.nt-ov) header.hdr{z-index:101!important}body:has(.nt-gv,.nt-ov) .np-pop{z-index:120!important}body:has(.nt-gv,.nt-ov) .nt-gv,body:has(.nt-gv,.nt-ov) .nt-ov{top:48px!important}'
    + 'html body .nt-top .nt-bar.dk{position:fixed!important;top:auto!important;bottom:14px!important;left:calc(50% - 56px)!important;transform:translateX(-50%)!important;padding:0!important;gap:8px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}'
    + 'html body .nt-top .nt-bar.dk button{width:32px!important;height:32px!important;min-width:32px!important;padding:0!important;border-radius:50%!important;background:var(--chipbg)!important;color:var(--chipfg)!important;border:1px solid var(--hairline)!important;box-shadow:0 1px 4px rgba(0,0,0,.12)!important;font-size:14px!important;font-weight:600!important}'
    + 'html body .nt-top .nt-bar.dk button svg{width:19px!important;height:19px!important}html body .nt-top .nt-bar.dk button.on{border-color:var(--teal,#0b625b)!important}';
    var bar = document.createElement('nav'); bar.id = 'sbar'; bar.setAttribute('aria-label', 'Main');
  var nt = document.createElement('div'); nt.className = 'ntree';
  TABS.forEach(function (t) {
    var grp = document.createElement('div'); grp.className = 'sgrp'; grp.setAttribute('data-g', t[0]);
    var a = document.createElement('a'); a.href = t[2]; a.setAttribute('data-t', t[0]); a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[t[0]] + '</svg>'; a.appendChild(mkSl('t:' + t[0], t[1]));
    if (t[0] === 'health') { var hf = function () { a.setAttribute('href', DESK.matches ? 'health/' : 'training/'); }; hf(); try { DESK.addEventListener('change', hf); } catch (e) { try { DESK.addListener(hf); } catch (e2) {} } }
    var has = !!(SUBS[t[0]] || t[0] === 'notes'); if (t[0] === 'notes') { a.setAttribute('href', 'notes/#home'); a.setAttribute('data-drop', ''); }
    grp.appendChild(mkRow(a, grp, has ? mkTg('t:' + t[0], grp) : null));
    if (has) {
      var sd = document.createElement('div'); sd.className = 'ssub';
      if (t[0] === 'notes') sd.appendChild(nt);
      else SUBS[t[0]].forEach(function (u) {
        if (u[2]) { var g2 = document.createElement('div'); g2.className = 'sgrp'; var s2 = document.createElement('div'); s2.className = 'ssub'; u[2].forEach(function (c) { var ca = mkSub(c); s2.appendChild(mkRow(ca, g2, null)); }); g2.appendChild(mkRow(mkSub(u), g2, mkTg('p:' + u[1], g2))); g2.appendChild(s2); sd.appendChild(g2); }
        else sd.appendChild(mkRow(mkSub(u), grp, null));
      });
      grp.appendChild(sd);
    }
    bar.appendChild(grp);
  });
  /* Notes folders: read-only mirror of the Notes page folders (never writes notes data) */
  var nDirty = true, nSig = '';
  function nId() { var m = /^#home(?:=(.+))?$/.exec(location.hash || ''); try { return m && m[1] ? decodeURIComponent(m[1]) : ''; } catch (e) { return ''; } }
  function buildN() {
    if (!nDirty) return; if (nt.querySelector('.editing')) return; nDirty = false;
    var it = {}; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf('jarvis-notes.item.') === 0) { var v = JSON.parse(localStorage.getItem(k)); if (v && v.ty === 'folder' && !v.x && v.id) it[v.id] = v; } } } catch (e) {}
    var kidsOf = function (pid) { return Object.keys(it).map(function (x) { return it[x]; }).filter(function (x) { return (x.p || '') === pid; }).sort(function (a, b) { return (a.o || 0) - (b.o || 0) || String(a.id).localeCompare(String(b.id)); }); };
    var tt = function (f) { return (f.t || '').split('\n')[0] || 'Untitled'; };
    var sig = JSON.stringify(Object.keys(it).map(function (x) { return [x, it[x].p, it[x].o, it[x].t]; })) + JSON.stringify(LB) + JSON.stringify(OPEN);
    if (sig === nSig) { paintN(); return; } nSig = sig; nt.textContent = '';
    function node(id, label, host, kids) {
      var g = document.createElement('div'); g.className = 'sgrp'; var a = document.createElement('a'); a.href = 'notes/#home' + (id ? '=' + encodeURIComponent(id) : ''); a.className = 'nf'; a.setAttribute('data-nid', id); a.setAttribute('data-drop', id); a.appendChild(mkSl('n:' + id, label));
      g.appendChild(mkRow(a, g, kids.length ? mkTg('n:' + id, g) : null));
      if (kids.length) { var sd = document.createElement('div'); sd.className = 'ssub'; kids.forEach(function (f) { node(f.id, tt(f), sd, kidsOf(f.id)); }); g.appendChild(sd); }
      host.appendChild(g);
    }
    kidsOf('').forEach(function (f) { node(f.id, tt(f), nt, kidsOf(f.id)); });
    paintN();
  }
  function paintN() { if (nt.parentNode && nt.querySelector(':scope>.sgrp')) nt.parentNode.classList.remove('cpe'); var c = cur() === 'notes' ? nId() : null; [].forEach.call(nt.querySelectorAll('a.nf'), function (a) { if (c !== null && a.getAttribute('data-nid') === c) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }
  window.addEventListener('storage', function () { nDirty = true; }); window.addEventListener('hashchange', function () { nDirty = true; });
  var nObs = null, nApp = null;
  function nWatch() { var ap = document.getElementById('app'); if (ap === nApp) return; nApp = ap; try { if (nObs) nObs.disconnect(); if (ap) { nObs = new MutationObserver(function () { nDirty = true; }); nObs.observe(ap, { childList: true }); } } catch (e) {} }
  var gear = document.createElement('button'); gear.type = 'button'; gear.id = 'sgear'; gear.className = 'sg'; gear.setAttribute('aria-label', 'Settings');
  gear.title = 'Settings'; gear.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC.gear + '</svg>';
  function S() { return window.__snSet; }
  function zoomNow() { var s = S(); return s ? Math.round(s.getZoom() * 100) : 80; }
  function zoomTo(p) { var s = S(); if (!s) return; s.setZoom(p / 100); }
  function clickId(id) { var o = document.getElementById(id); if (o) o.click(); }
  function setPaint() { zv2.textContent = String(zoomNow()); var s1 = S(); if (s1) { var lm2 = s1.layMode(); pLay.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC['lay_' + lm2] + '</svg>'; pLay.title = 'Layout: ' + lm2; pLay.setAttribute('aria-label', 'Layout: ' + lm2); } pr1.style.display = document.getElementById('upd-btn') ? '' : 'none'; }
  gear.addEventListener('click', function () { SET_ON = !SET_ON; bar.classList.toggle('seton', SET_ON); gear.setAttribute('aria-pressed', SET_ON ? 'true' : 'false'); setPaint(); });
  setInterval(function () { if (SET_ON) setPaint(); }, 700);
  /* Notes (desktop): divider reaches the page bottom, + sits at the top of the list, tab row centred between sidebar edge and divider */
  function notesLay() {
    try {
      var dk = document.querySelector('.nt-dk'), bar2 = document.querySelector('.nt-top .nt-bar.dk'), app = document.getElementById('app');
      if (!dk || !app || window.innerWidth < 900) return;
      var z = parseFloat(getComputedStyle(app).zoom) || 1, dvs = dk.querySelectorAll(':scope>.nt-dv'), dv = dvs[dvs.length - 1], mp = dk.querySelector(':scope>.nt-mp');
      var dr = dv ? dv.getBoundingClientRect() : null, mr = mp ? mp.getBoundingClientRect() : null, side = 216;
      var bottomV = window.innerHeight;
      var hh = Math.max(200, (bottomV - (dr ? dr.top : 56)) / z);
      dk.style.minHeight = hh + 'px';
      var rightEdge = dr && dr.width > 0 ? dr.left : window.innerWidth;
      if (bar2) { bar2.style.setProperty('left', ((side + rightEdge) / 2 / z) + 'px', 'important'); }
    } catch (e) {}
  }
  setInterval(notesLay, 250);
  try { var nlq = 0; new MutationObserver(function () { if (!nlq) nlq = requestAnimationFrame(function () { nlq = 0; notesLay(); }); }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  (function () {
    var st = document.createElement('style'); st.id = 'nt-cal-css';
    st.textContent = 'html body input[type=datetime-local]::-webkit-calendar-picker-indicator{opacity:.75;cursor:pointer;filter:none}html[data-ntdark] body input[type=datetime-local]::-webkit-calendar-picker-indicator{filter:none;opacity:1}html[data-ntdark] body input[type=datetime-local]{color-scheme:dark}';
    (document.head || document.documentElement).appendChild(st);
    function th() { try { var m = (getComputedStyle(document.body).backgroundColor.match(/\d+/g) || [255, 255, 255]).map(Number); var dk = (m[0] * 299 + m[1] * 587 + m[2] * 114) / 1000 < 128; if (dk) document.documentElement.setAttribute('data-ntdark', ''); else document.documentElement.removeAttribute('data-ntdark'); } catch (e) {} }
    th(); setInterval(th, 500);
  })();

  var pnl = document.createElement('div'); pnl.id = 'spanel';
  function pb(txt, ic, fn) { var b = document.createElement('button'); b.type = 'button'; if (ic) b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[ic] + '</svg>'; if (txt) b.appendChild(document.createTextNode(txt)); b.addEventListener('click', fn); return b; }
  var pz = document.createElement('div'); pz.className = 'pr'; var pzl = document.createElement('span'); pzl.className = 'pzi'; pzl.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC.zoom + '</svg>'; pzl.title = 'Zoom'; var pzg = document.createElement('div'); pzg.className = 'pg'; var zv2 = document.createElement('span'); zv2.className = 'zv'; zv2.style.alignSelf = 'center';
  var zmb = pb('', 'minus', function () { zoomTo(Math.max(60, zoomNow() - 5)); zv2.textContent = String(zoomNow()); }); zmb.setAttribute('aria-label', 'Smaller'); zmb.title = 'Smaller'; var zpb = pb('', 'plus', function () { zoomTo(Math.min(150, zoomNow() + 5)); zv2.textContent = String(zoomNow()); }); zpb.setAttribute('aria-label', 'Bigger'); zpb.title = 'Bigger';
  pzg.appendChild(zmb); pzg.appendChild(zv2); pzg.appendChild(zpb); pz.appendChild(pzl); pz.appendChild(pzg); pnl.appendChild(pz);
  function ib(ic, label, fn) { var b = pb('', ic, fn); b.setAttribute('aria-label', label); b.title = label; b.style.flex = '1'; return b; }
  var pLay = ib('lay_tiles', 'Layout', function () { var s0 = S(); if (!s0) return; var o = ['list', 'cards', 'tiles']; s0.setLay(o[(o.indexOf(s0.layMode()) + 1) % 3]); setPaint(); });
  var pr1 = ib('refresh', 'Refresh', function () { clickId('upd-btn'); });
  var pdl = document.createElement('a'); pdl.className = 'pb'; pdl.href = 'downloads/'; pdl.setAttribute('aria-label', 'Downloads'); pdl.title = 'Downloads'; pdl.style.flex = '1'; pdl.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC.download + '</svg>';
  var prw = document.createElement('div'); prw.className = 'pg'; prw.appendChild(pLay); prw.appendChild(pr1); prw.appendChild(pdl); pnl.appendChild(prw);
  applyCfg();
  bar.appendChild(st);
  document.body.appendChild(bar);
  /* custom pages in the sidebar tree (desktop). Shown under Home, Learning, Health, Notes. Edit buttons show only in settings mode. */
  var cpHost = {};
  function cpOpen(id) { var u = 'mypage/#' + encodeURIComponent(id); var a = document.createElement('a'); a.href = u; document.body.appendChild(a); a.click(); a.remove(); }
  function cpBuild() {
    if (!cpDirty) return; cpDirty = false;
    var all = cpAll(), sig = JSON.stringify(all.map(function (v) { return [v.id, v.g, v.o, v.t, v.ic, v.f, v.p, v.b]; }));
    if (sig === cpSig) return; cpSig = sig;
    var FI = '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>';
    function cpRow(v) {
      var r = document.createElement('div'); r.className = 'srow cprow'; r.appendChild(mkGrip());
      var a = document.createElement('a'); a.href = 'mypage/#' + encodeURIComponent(v.id); a.setAttribute('data-cp', v.id); a.setAttribute('draggable', 'false');
      a.innerHTML = '<svg class="cpi" viewBox="0 0 24 24" aria-hidden="true">' + (CI[v.ic] || CI.star) + '</svg>'; var sp = document.createElement('span'); sp.className = 'sl'; sp.textContent = v.t; a.appendChild(sp); r.appendChild(a);
      r.appendChild(mkBtn('sed', 'Delete page', 'trash', function () { if (window.confirm('Delete "' + v.t + '" and everything on it?')) { window.__cpg.del(v.id); if (location.hash === '#' + encodeURIComponent(v.id) && /mypage/.test(location.pathname)) location.href = ROOT; } }));
      return r;
    }
    function cpFolder(v, kids) {
      var it = document.createElement('div'); it.className = 'cprow cpf'; var r = document.createElement('div'); r.className = 'srow'; r.appendChild(mkGrip());
      var a = document.createElement('a'); a.href = '#'; a.setAttribute('data-cp', v.id); a.setAttribute('data-cf', ''); a.setAttribute('draggable', 'false');
      a.innerHTML = '<svg class="cpi" viewBox="0 0 24 24" aria-hidden="true">' + FI + '</svg>'; var sp = document.createElement('span'); sp.className = 'sl'; sp.textContent = v.t; a.appendChild(sp); r.appendChild(a);
      r.appendChild(mkBtn('sed', 'Delete folder', 'trash', function () { if (window.confirm('Delete folder "' + v.t + '" and every page inside it?')) window.__cpg.del(v.id); }));
      var key = 'c:' + v.id, tgb = mkTg(key, it); r.appendChild(tgb); a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); selFolder = v.id; tgb.click(); paintCp(); });
      it.appendChild(r); var sd = document.createElement('div'); sd.className = 'ssub cpsub'; kids.forEach(function (k) { sd.appendChild(k); }); it.appendChild(sd); return it;
    }
    CG.forEach(function (g) {
      var grp = bar.querySelector('.sgrp[data-g="' + g + '"]'); if (!grp) return;
      var host = cpHost[g];
      if (!host) { host = document.createElement('div'); host.className = 'cphost'; var sd = grp.querySelector(':scope>.ssub'); if (!sd) { sd = document.createElement('div'); sd.className = 'ssub cpe'; grp.appendChild(sd); } sd.appendChild(host); cpHost[g] = host; }
      host.textContent = '';
      if (g === 'home') { var lr = document.createElement('div'); lr.className = 'srow cprow'; var la = document.createElement('a'); la.href = 'mypage/#_lib'; la.setAttribute('data-cp', '_lib'); la.innerHTML = '<svg class="cpi" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><path d="M16.500 13v7M13 16.500h7"/></svg>'; var ls = document.createElement('span'); ls.className = 'sl'; ls.textContent = 'Block library'; la.appendChild(ls); lr.appendChild(la); host.appendChild(lr); }
      var gl = cpList(g), ids = {}; gl.forEach(function (v) { ids[v.id] = 1; });
      function level(par, bk) { return gl.filter(function (v) { return par ? v.p === par : ((!v.p || !ids[v.p]) && eb(v) === (bk || '')); }).map(function (v) { return v.f ? cpFolder(v, level(v.id)) : cpRow(v); }); }
      var anc = {}; [].forEach.call(grp.querySelectorAll('.sgrp:not([data-g])'), function (sg) { var al = sg.querySelector(':scope>.srow a[data-p]'), sb = sg.querySelector(':scope>.ssub'); if (al && sb) anc[al.getAttribute('data-p')] = sb; });
      function eb(v) { return v.b && anc[v.b] ? v.b : ''; }
      level('').forEach(function (n) { host.appendChild(n); });
      Object.keys(anc).forEach(function (bk) {
        var hk = g + '|' + bk, hs = cpHost[hk];
        if (!hs || !hs.parentNode) { hs = document.createElement('div'); hs.className = 'cphost'; anc[bk].appendChild(hs); cpHost[hk] = hs; }
        hs.textContent = ''; level('', bk).forEach(function (n) { hs.appendChild(n); });
      });
      var sd2 = host.parentNode; sd2.classList.toggle('cpe', g !== 'home' && !all.some(function (v) { return v.g === g; }) && !sd2.querySelector(':scope>a,:scope>.srow,:scope>.sgrp,:scope>.ntree>.sgrp'));
    });
    paintCp(); applyCfg();
  }
  var selFolder = '';
  function paintCp() { if (selFolder && !window.__cpg.get(selFolder)) selFolder = ''; [].forEach.call(bar.querySelectorAll('a[data-cf]'), function (a) { a.classList.toggle('fsel', a.getAttribute('data-cp') === selFolder); }); var onp = /mypage/.test(location.pathname) ? decodeURIComponent((location.hash || '').slice(1)) : null; [].forEach.call(bar.querySelectorAll('a[data-cp]:not([data-cf])'), function (a) { if (onp !== null && a.getAttribute('data-cp') === onp) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }
  window.addEventListener('hashchange', function () { selFolder = ''; paintCp(); });
  bar.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a && !a.hasAttribute('data-cf') && selFolder) { selFolder = ''; paintCp(); } });
  /* Home: round + at the top right makes a new page. A name gives its link (mypage/#name). Pick a template or start blank. */
  var hp = document.createElement('button'); hp.type = 'button'; hp.id = 'cp-plus'; hp.setAttribute('aria-label', 'New page'); hp.title = 'New page';
  hp.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  hp.style.cssText = 'position:fixed;right:14px;top:62px;z-index:81;width:44px;height:44px;padding:0;border-radius:50%;border:1px solid var(--hairline,#d3d3d0);background:var(--paper,#e9e9e6);color:var(--teal,#0b625b);display:none;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.2)';
  hp.firstChild.style.cssText = 'width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round';
  function npDialog(g, p, bk) {
    if (document.getElementById('cp-np')) return;
    var ov = document.createElement('div'); ov.id = 'cp-np'; ov.style.cssText = 'position:fixed;inset:0;z-index:130;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:12px';
    var cd = document.createElement('div'); cd.style.cssText = 'width:100%;max-width:380px;box-sizing:border-box;padding:16px;border-radius:16px;background:var(--paper,#fff);color:var(--ink,#1f2022);border:1px solid var(--hairline,#d3d3d0);box-shadow:0 10px 36px rgba(0,0,0,.4);font:600 14px system-ui,sans-serif;display:flex;flex-direction:column;gap:10px';
    var ti = document.createElement('div'); ti.textContent = 'New page'; ti.style.cssText = 'font-size:17px;font-weight:800'; cd.appendChild(ti);
    var inp = document.createElement('input'); inp.type = 'text'; inp.maxLength = 40; inp.placeholder = 'Page name'; inp.setAttribute('aria-label', 'Page name'); inp.style.cssText = 'height:42px;box-sizing:border-box;padding:0 12px;border:1px solid var(--hairline,#d3d3d0);border-radius:10px;background:transparent;color:inherit;font:inherit;font-size:16px'; cd.appendChild(inp);
    var lk = document.createElement('div'); lk.style.cssText = 'font-weight:500;font-size:12px;color:var(--ink-3,#5a5d62);word-break:break-all'; cd.appendChild(lk);
    var tp = libGet().tpl, pick = -1, tr = document.createElement('div'); tr.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px';
    function chips() { tr.textContent = ''; [{ n: 'Blank' }].concat(tp).forEach(function (x, i) { var c = document.createElement('button'); c.type = 'button'; c.textContent = x.n; var on = pick === i - 1; c.setAttribute('aria-pressed', on ? 'true' : 'false'); c.style.cssText = 'height:34px;padding:0 12px;border-radius:999px;border:1px solid ' + (on ? 'var(--teal,#0b625b)' : 'var(--hairline,#d3d3d0)') + ';background:transparent;color:' + (on ? 'var(--teal,#0b625b)' : 'inherit') + ';font:inherit;font-size:13px'; c.addEventListener('click', function () { pick = i - 1; chips(); }); tr.appendChild(c); }); }
    chips(); if (tp.length) cd.appendChild(tr);
    function slugNow() { return cpSlug(inp.value.trim() || 'New page'); }
    function upd() { lk.textContent = 'Link: ' + new URL('mypage/#' + slugNow(), document.baseURI).href; } inp.addEventListener('input', upd); upd();
    var rw = document.createElement('div'); rw.style.cssText = 'display:flex;gap:8px;justify-content:flex-end';
    function mkb(txt, main, fn) { var b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.style.cssText = 'height:40px;padding:0 16px;border-radius:999px;border:1px solid ' + (main ? 'var(--teal,#0b625b)' : 'var(--hairline,#d3d3d0)') + ';background:' + (main ? 'var(--teal,#0b625b)' : 'transparent') + ';color:' + (main ? '#fff' : 'inherit') + ';font:inherit;font-weight:700'; b.addEventListener('click', fn); rw.appendChild(b); }
    function close() { ov.remove(); }
    function make() { var id = window.__cpg.add(typeof g === 'string' ? g : 'home', inp.value.trim() || 'New page', p || bk ? { p: p, b: bk } : null); if (pick >= 0 && tp[pick]) window.__cpg.set(id, { rw: cpFresh(tp[pick].rw) }); close(); cpOpen(id); }
    mkb('Cancel', false, close); mkb('Create', true, make); cd.appendChild(rw);
    inp.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); make(); } else if (e.key === 'Escape') close(); }); inp.addEventListener('keyup', function (e) { e.stopPropagation(); });
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.appendChild(cd); document.body.appendChild(ov); inp.focus();
  }
  hp.addEventListener('click', function () { npDialog(); }); document.body.appendChild(hp);
  /* Phone: no bottom bar. One round icon (top left) opens the same tree as the desktop sidebar as a drawer. */
  var tg = document.createElement('button'); tg.type = 'button'; tg.id = 'sb-tg'; tg.setAttribute('aria-label', 'Menu'); tg.setAttribute('aria-expanded', 'false');
  tg.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>';
  var bd = document.createElement('div'); bd.id = 'sb-bd';
  function drawer(on) { closePop(); document.documentElement.classList.toggle('sb-dr', on); tg.setAttribute('aria-expanded', on ? 'true' : 'false'); if (!on && SET_ON) gear.click(); }
  tg.addEventListener('click', function () { drawer(!document.documentElement.classList.contains('sb-dr')); });
  bd.addEventListener('click', function () { drawer(false); });
  bar.addEventListener('click', function (e) { if (e.target === bar) { drawer(false); return; } var a = e.target.closest && e.target.closest('a[href]'); if (a && !a.classList.contains('sg') && !a.hasAttribute('data-cf')) drawer(false); });
  window.addEventListener('hashchange', function () { drawer(false); }); window.addEventListener('popstate', function () { drawer(false); });
  window.addEventListener('resize', function () { if (window.innerWidth >= 900) drawer(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (pop) closePop(); else drawer(false); } });
  var cb = document.createElement('button'); cb.type = 'button'; cb.id = 'sb-close'; cb.innerHTML = '<span>Close</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'; cb.addEventListener('click', function () { drawer(false); });
  var mn = document.createElement('button'); mn.type = 'button'; mn.id = 'smn'; mn.setAttribute('aria-label', 'Page menu'); mn.setAttribute('aria-haspopup', 'menu'); mn.setAttribute('aria-expanded', 'false'); mn.title = 'Page menu'; mn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14"/></svg>';
  var hrow = document.createElement('div'); hrow.className = 'hrow'; var hh = bar.querySelector('.sgrp[data-g="home"]>.srow'); if (hh) { hh.classList.add('hh'); hrow.appendChild(hh); } hrow.appendChild(gear); hrow.appendChild(mn); hrow.appendChild(cb);
  var hd = document.createElement('div'); hd.className = 'sbhd'; hd.appendChild(hrow); hd.appendChild(pnl); bar.insertBefore(hd, bar.firstChild); document.body.appendChild(bd); document.body.appendChild(tg);
  setInterval(function () { if (!tg.isConnected && document.body) { document.body.appendChild(bd); document.body.appendChild(tg); } }, 500);
  /* Name dialog (rename, new folder). */
  function askName(title, val, ok) {
    if (document.getElementById('sb-ask')) return;
    var ov = document.createElement('div'); ov.id = 'sb-ask'; ov.style.cssText = 'position:fixed;inset:0;z-index:130;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:12px';
    var cd = document.createElement('div'); cd.style.cssText = 'width:100%;max-width:340px;box-sizing:border-box;padding:16px;border-radius:16px;background:var(--paper,#fff);color:var(--ink,#1f2022);border:1px solid var(--hairline,#d3d3d0);box-shadow:0 10px 36px rgba(0,0,0,.4);font:600 14px system-ui,sans-serif;display:flex;flex-direction:column;gap:10px';
    var ti = document.createElement('div'); ti.textContent = title; ti.style.cssText = 'font-size:17px;font-weight:800'; cd.appendChild(ti);
    var inp = document.createElement('input'); inp.type = 'text'; inp.maxLength = 40; inp.value = val || ''; inp.setAttribute('aria-label', title); inp.style.cssText = 'height:42px;box-sizing:border-box;padding:0 12px;border:1px solid var(--hairline,#d3d3d0);border-radius:10px;background:transparent;color:inherit;font:inherit;font-size:16px'; cd.appendChild(inp);
    var rw = document.createElement('div'); rw.style.cssText = 'display:flex;gap:8px;justify-content:flex-end';
    function close() { ov.remove(); }
    function go() { var v = inp.value; close(); ok(v); }
    function mkb(txt, main, fn) { var b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.style.cssText = 'height:40px;padding:0 16px;border-radius:999px;border:1px solid ' + (main ? 'var(--teal,#0b625b)' : 'var(--hairline,#d3d3d0)') + ';background:' + (main ? 'var(--teal,#0b625b)' : 'transparent') + ';color:' + (main ? '#fff' : 'inherit') + ';font:inherit;font-weight:700'; b.addEventListener('click', fn); rw.appendChild(b); }
    mkb('Cancel', false, close); mkb('OK', true, go); cd.appendChild(rw);
    inp.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); go(); } else if (e.key === 'Escape') close(); }); inp.addEventListener('keyup', function (e) { e.stopPropagation(); });
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.appendChild(cd); document.body.appendChild(ov); inp.focus(); inp.select();
  }
  /* The page he is on: the row marked current in the tree. The 3-bar menu acts on it. */
  function curTarget() {
    var a = bar.querySelector('a.fsel') || bar.querySelector('a[data-cp][aria-current]') || bar.querySelector('a[data-p][aria-current]') || bar.querySelector('a.nf[aria-current]') || bar.querySelector('a[data-t][aria-current]');
    var row = a && a.closest('.srow'); if (!row) return null;
    var cid = a.getAttribute('data-cp'), rec = cid && cid !== '_lib' && window.__cpg ? window.__cpg.get(cid) : null;
    return { a: a, row: row, rec: rec, key: rec ? 'c:' + rec.id : (row.classList.contains('hh') ? 't:home' : kOf(itemOf(row))) };
  }
  function fwOn() { var T = curTarget(); return !!(T && T.key && CF.fw.indexOf(T.key) >= 0); }
  function renameT(T) {
    var sp = T && T.row.querySelector('.sl'); if (!sp) return; var key = sp.getAttribute('data-k'), def = sp.getAttribute('data-d'), rec = T.rec; if (!key && !rec) return;
    askName('Rename', rec ? rec.t : sp.textContent, function (v) { v = v.trim().slice(0, 40); if (rec) { if (v) window.__cpg.set(rec.id, { t: v }); } else { if (!v || v === def) delete LB[key]; else LB[key] = v; saveLB(); cfgReload(); } });
  }
  function ROOT_ABS() { return document.baseURI; }
  /* One list dialog for Move to and Icon. */
  function listDlg(title, fill) {
    if (document.getElementById('sb-ask')) return;
    var ov = document.createElement('div'); ov.id = 'sb-ask'; ov.style.cssText = 'position:fixed;inset:0;z-index:130;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:12px';
    var cd = document.createElement('div'); cd.style.cssText = 'width:100%;max-width:340px;max-height:80vh;box-sizing:border-box;padding:16px;border-radius:16px;background:var(--paper,#fff);color:var(--ink,#1f2022);border:1px solid var(--hairline,#d3d3d0);box-shadow:0 10px 36px rgba(0,0,0,.4);font:600 14px system-ui,sans-serif;display:flex;flex-direction:column;gap:8px';
    var ti = document.createElement('div'); ti.textContent = title; ti.style.cssText = 'font-size:17px;font-weight:800'; cd.appendChild(ti);
    var bx = document.createElement('div'); bx.style.cssText = 'display:flex;flex-direction:column;gap:4px;overflow-y:auto'; cd.appendChild(bx);
    function close() { ov.remove(); }
    function btn(txt, fn, ind, cur) { var b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.style.cssText = 'height:38px;text-align:left;padding:0 12px 0 ' + (12 + (ind || 0) * 16) + 'px;border-radius:10px;border:1px solid ' + (cur ? 'var(--teal,#0b625b)' : 'var(--hairline,#d3d3d0)') + ';background:transparent;color:inherit;font:inherit;cursor:pointer'; b.addEventListener('click', function () { close(); fn(); }); bx.appendChild(b); return b; }
    fill({ btn: btn, box: bx, close: close });
    var cn = document.createElement('button'); cn.type = 'button'; cn.textContent = 'Cancel'; cn.style.cssText = 'height:40px;border-radius:999px;border:1px solid var(--hairline,#d3d3d0);background:transparent;color:inherit;font:inherit;font-weight:700;cursor:pointer'; cn.addEventListener('click', close); cd.appendChild(cn);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); }); document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
    ov.appendChild(cd); document.body.appendChild(ov);
  }
  function kidsOf(id) { var o = []; window.__cpg.all().forEach(function (v) { if (v.p === id) { o.push(v); kidsOf(v.id).forEach(function (x) { o.push(x); }); } }); return o; }
  function moveTo(rec, g, fid) {
    var C = window.__cpg, set = { g: g, o: Date.now(), p: fid || undefined, b: undefined };
    C.set(rec.id, set); if (rec.f) kidsOf(rec.id).forEach(function (k) { C.set(k.id, { g: g }); });
  }
  function anc(b) { var l = bar.querySelector('a[data-p="' + b + '"] .sl'); return l ? ' (in ' + l.textContent.trim() + ')' : ''; }
  function moveDlg(rec) {
    if (!rec) return; var C = window.__cpg, bad = {}; bad[rec.id] = 1; if (rec.f) kidsOf(rec.id).forEach(function (k) { bad[k.id] = 1; });
    listDlg('Move "' + rec.t + '" to', function (d) {
      CG.forEach(function (g) {
        d.btn(CL[g] + ' (top level)', function () { moveTo(rec, g, ''); }, 0, rec.g === g && !rec.p);
        (function walk(par, ind) { C.all().filter(function (v) { return v.f && !bad[v.id] && v.g === g && (par ? v.p === par : !v.p || !C.get(v.p)); }).forEach(function (f) { d.btn(f.t + (f.b && !f.p ? anc(f.b) : ''), function () { moveTo(rec, g, f.id); }, ind, rec.p === f.id); walk(f.id, ind + 1); }); })('', 1);
      });
    });
  }
  function iconDlg(rec) {
    if (!rec) return; listDlg('Icon', function (d) {
      d.box.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;overflow-y:auto';
      Object.keys(CI).forEach(function (k) { var b = d.btn('', function () { window.__cpg.set(rec.id, { ic: k }); }, 0, rec.ic === k); b.style.cssText = 'width:44px;height:44px;padding:0;display:flex;align-items:center;justify-content:center;border-radius:10px;border:1px solid ' + (rec.ic === k ? 'var(--teal,#0b625b)' : 'var(--hairline,#d3d3d0)') + ';background:transparent;color:inherit;cursor:pointer'; b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + CI[k] + '</svg>'; b.setAttribute('aria-label', 'Icon ' + k); });
    });
  }
  var pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; mn.setAttribute('aria-expanded', 'false'); } }
  function openPop() {
    if (pop) { closePop(); return; }
    var T = curTarget(), g = 'home', p = '', bk = '';
    if (T) { var gg = T.row.classList.contains('hh') ? null : T.row.closest('.sgrp[data-g]'); g = gg ? gg.getAttribute('data-g') : 'home'; if (T.rec) { p = T.rec.f ? T.rec.id : (T.rec.p || ''); bk = T.rec.b || ''; } else { var sg = T.row.closest('.sgrp:not([data-g])'), sl = sg && sg.querySelector(':scope>.srow a[data-p]'); bk = sl ? sl.getAttribute('data-p') : ''; } } else g = cur() || 'home';
    var CPG = window.__cpg, hid = !!(T && T.key && CF.h.indexOf(T.key) >= 0), lkd = !!(T && T.rec && T.rec.lk), fw = fwOn(), of = !!(T && T.key && CF.of.indexOf(T.key) >= 0);
    var rc = T && T.rec, isF = !!(rc && rc.f), isP = !!(rc && !rc.f), onPg = isP && /mypage/.test(location.pathname) && decodeURIComponent((location.hash || '').slice(1)) === rc.id, ACT = window.__cpAct;
    var items = [
      ['Rename', !T || !(T.rec || T.row.querySelector('.sl[data-k]')), function () { renameT(T); }],
      ['New Folder', false, function () { askName('New folder', '', function (v) { var id = CPG.add(g, v.trim() || 'New folder', { f: 1, p: p, b: bk }); setOpen('c:' + id, true); }); }],
      ['New Page', false, function () { npDialog(g, p, bk); }],
      ['Move to\u2026', !rc, function () { moveDlg(rc); }],
      ['Icon\u2026', !isP, function () { iconDlg(rc); }],
      [hid ? 'Show page' : 'Hide page', !T || !T.key || T.key === 't:home' || isF, function () { togHide(T.key); }],
      [lkd ? 'Unlock page' : 'Lock page', !isP, function () { CPG.set(rc.id, { lk: !rc.lk }); if (/mypage/.test(location.pathname)) window.dispatchEvent(new Event('hashchange')); }],
      ['Full Width', !(T && T.key) || isF, function () { togList('fw', T.key); applyCfg(); }, fw],
      ['Keep offline', !(T && T.key) || isF, function () { if (togList('of', T.key)) { try { fetch(T.a.href, { cache: 'reload' }).catch(function () {}); } catch (e) {} } }, of],
      ['Copy link', !isP, function () { var u = new URL('mypage/#' + rc.id, ROOT_ABS()).href; try { navigator.clipboard.writeText(u); } catch (e) { window.prompt('Page link', u); } }],
      [isF ? 'Delete folder' : 'Delete page', !rc, function () { if (isF) { if (window.confirm('Delete folder "' + rc.t + '" and every page inside it?')) CPG.del(rc.id); } else if (onPg && ACT) ACT.del(); else if (window.confirm('Delete "' + rc.t + '" and everything on it?')) CPG.del(rc.id); }]
    ];
    pop = document.createElement('div'); pop.className = 'sbpop'; pop.setAttribute('role', 'menu');
    items.forEach(function (it) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'menuitem'); b.textContent = it[0]; if (it[3]) { var k = document.createElement('span'); k.className = 'tk'; k.textContent = '\u2713'; b.appendChild(k); } if (it[1]) b.disabled = true; else b.addEventListener('click', function (e) { e.stopPropagation(); closePop(); it[2](); }); pop.appendChild(b); });
    document.body.appendChild(pop); var r = mn.getBoundingClientRect(), w = 200; pop.style.maxHeight = Math.max(160, window.innerHeight - r.bottom - 20) + 'px'; pop.style.overflowY = 'auto';
    pop.style.top = (r.bottom + 6) + 'px'; pop.style.left = Math.max(8, Math.min(r.right - w, window.innerWidth - w - 8)) + 'px'; mn.setAttribute('aria-expanded', 'true');
  }
  mn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openPop(); });
  document.addEventListener('pointerdown', function (e) { if (pop && !pop.contains(e.target) && !mn.contains(e.target)) closePop(); }, true);
  window.addEventListener('hashchange', closePop); window.addEventListener('resize', closePop);
  function paintPlus() { var on = window.innerWidth >= 900 && cur() === 'home' && !/mypage/.test(location.pathname); hp.style.display = on ? 'flex' : 'none'; if (on && !hp.isConnected) document.body.appendChild(hp); }
  function cur() {
    var p = location.pathname.indexOf(ROOT) === 0 ? location.pathname.slice(ROOT.length) : location.pathname;
    if (p === '' || p === 'index.html' || p === 'home.html') return 'home';
    if (/^(learning|a1|a2|b1|lessons|materials)/.test(p)) return 'learning';
    if (/^(training|health)/.test(p)) return 'health';
    if (/^notes/.test(p)) return 'notes';
    if (/^mypage/.test(p)) { var hq = decodeURIComponent((location.hash || '').slice(1)); if (hq === '_lib') return 'home'; var q = cpGet(hq); return q ? q.g : ''; }
    return '';
  }
  var last = null;
  function paintSub() { var p = location.pathname.indexOf(ROOT) === 0 ? location.pathname.slice(ROOT.length) : location.pathname, best = null; [].forEach.call(bar.querySelectorAll('.ssub a[data-p]'), function (x) { var h = x.getAttribute('data-p'); if (p === h || p === h + 'index.html' || (p.indexOf(h) === 0 && h !== 'training/' && h !== 'learning/deutsch/')) best = x; }); [].forEach.call(bar.querySelectorAll('.ssub a[data-p]'), function (x) { if (x === best) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); }); }

  function paint() { nWatch(); buildN(); cpBuild(); paintPlus(); paintCp(); paintSub(); document.documentElement.classList.toggle('sb-fw', fwOn()); var c = cur(); if (c === last) return; last = c; [].forEach.call(bar.querySelectorAll('a[data-t]'), function (a) { if (a.getAttribute('data-t') === c) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }
  function keep() { try { if (!tg.isConnected && document.body) { document.body.appendChild(bd); document.body.appendChild(tg); } if (!bar.isConnected && document.body) { document.body.appendChild(bar); last = null; paint(); } } catch (e) {} }
  try { new MutationObserver(keep).observe(document.documentElement, { childList: true, subtree: false }); if (document.body) new MutationObserver(keep).observe(document.body, { childList: true }); } catch (e) {}
  window.__sbarKeep = function () { keep(); nDirty = true; last = null; paint(); };
  setInterval(keep, 500);
  dInit(); paint(); setInterval(paint, 300); window.addEventListener('popstate', paint);
  });
})();
