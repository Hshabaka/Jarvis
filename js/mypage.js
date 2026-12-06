/* My pages (Notion-style preview): a page is rows of blocks. Type "/" in an empty text block (or tap + Block) to add a block, drag the grip
   to move a block, drop it beside another to make columns, tap a block for its settings bar. Name, icon, group, order and blocks live in this
   browser (key german-site.cpage.<id>) and sync to his own Dropbox with the other progress data. Uploaded pictures stay on this device
   (IndexedDB). Nothing is stored in the site files. */
(function () {
  'use strict';
  var app = document.getElementById('app'); if (!app) return;
  function h(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var Z = 'html:root:root:root ';
  var css = 'html:root:root:root{--cp-cd:#e9e9e6;--cp-tx:#1f2022;--cp-ac:#0b625b;--cp-mu:#5f6165;--cp-bd:#d3d3cf;--cp-no:#b4310d;--cp-pu:#6d28d9;--cp-rd:#b91c1c;--cp-pp:#fff}'
    + 'html.sn-dark:root:root:root{--cp-cd:#1f2022;--cp-tx:#ececea;--cp-ac:#5eead4;--cp-mu:#a3a5a9;--cp-bd:#3b3c40;--cp-no:#fb923c;--cp-pu:#a78bfa;--cp-rd:#f87171;--cp-pp:#2a2b2f}'
    + Z + 'main.cp{max-width:860px;margin:0 auto;padding:12px 14px 150px;color:var(--cp-tx)}'
    + Z + '.cp-r{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:6px 0 12px}'
    + Z + '.cp-n{flex:1;min-width:160px;height:40px;box-sizing:border-box;padding:0 10px;border:1px solid var(--cp-bd);border-radius:10px;background:transparent;color:inherit;font:inherit;font-size:15px}'
    + Z + '.cp-c{display:inline-flex;align-items:center;justify-content:center;min-width:40px;height:40px;padding:0 12px;box-sizing:border-box;border:1px solid var(--cp-bd);border-radius:999px;background:var(--cp-cd);color:var(--cp-tx);font:700 13px system-ui,sans-serif;cursor:pointer}'
    + Z + '.cp-c svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
    + Z + '.cp-c[aria-pressed=true]{border-color:var(--cp-ac);color:var(--cp-ac);box-shadow:inset 0 0 0 1px var(--cp-ac)}' + Z + '.cp-c.x{color:var(--cp-no)}'
    + Z + '.cp-m{padding:24px 4px;color:var(--cp-mu);font-size:15px;line-height:1.5}'
    + Z + '.cp-rows{display:flex;flex-direction:column;gap:2px}' + Z + '.cp-row{display:flex;gap:12px;align-items:flex-start}'
    + Z + '.cp-b{position:relative;flex:1 1 0;min-width:0;padding:3px 6px 3px 28px;border-radius:10px;border:1px solid transparent;color:var(--kc,var(--cp-tx))}'
    + Z + '.cp-b.sel{border-color:var(--cp-bd);background:rgba(127,127,127,.07)}'
    + Z + '.k1{--kc:var(--cp-ac)}' + Z + '.k2{--kc:var(--cp-no)}' + Z + '.k3{--kc:var(--cp-pu)}' + Z + '.k4{--kc:var(--cp-rd)}'
    + Z + '.gp{position:absolute;left:0;top:4px;width:26px;height:30px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--cp-mu);cursor:grab;touch-action:none;opacity:0;display:flex;align-items:center;justify-content:center}'
    + Z + '.cp-b:hover>.gp,' + Z + '.cp-b.sel>.gp{opacity:1}@media(hover:none){' + Z + '.gp{opacity:.55}}'
    + Z + '.gp svg{width:18px;height:18px;fill:currentColor}'
    + Z + '.cp-b textarea,' + Z + '.cp-b input[type=text],' + Z + '.cp-b input[type=url]{display:block;width:100%;box-sizing:border-box;border:0;border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:var(--fs,16px);line-height:1.5;padding:3px 4px;resize:none;overflow:hidden;outline:0}'
    + Z + '.cp-b textarea::placeholder,' + Z + '.cp-b input::placeholder{color:var(--cp-mu);opacity:.7}'
    + Z + '.cp-h textarea{font-weight:800;line-height:1.25}'
    + Z + '.cp-hr{border:0;border-top:2px solid var(--cp-bd);margin:12px 0}'
    + Z + '.cp-ck{display:flex;align-items:center;gap:8px;margin:1px 0}' + Z + '.cp-ck input[type=checkbox]{width:20px;height:20px;flex:none;accent-color:var(--cp-ac)}' + Z + '.cp-ck.on input[type=text]{text-decoration:line-through;color:var(--cp-mu)}'
    + Z + '.cp-ck .dot{width:20px;flex:none;text-align:center;font-size:20px;line-height:1}'
    + Z + '.cp-co{display:flex;gap:10px;padding:10px 12px;border-radius:12px;border-left:4px solid var(--kc,var(--cp-mu));background:rgba(127,127,127,.12);background:color-mix(in srgb,var(--kc,var(--cp-mu)) 14%,transparent)}' + Z + '.cp-co textarea{flex:1}'
    + Z + '.cp-im{display:block;width:var(--iw,100%);max-width:100%;max-height:75vh;object-fit:contain;border-radius:12px;border:1px solid var(--cp-bd)}'
    + Z + '.cp-ph{padding:16px;border:1px dashed var(--cp-bd);border-radius:12px;color:var(--cp-mu);font-size:14px}'
    + Z + '.cp-yt{position:relative;width:100%;max-width:560px;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px;cursor:pointer;border:0}' + Z + '.cp-yt iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'
    + Z + '.cp-yt b{display:flex;align-items:center;justify-content:center;width:64px;height:44px;border-radius:12px;background:#e11;font-size:22px}'
    + Z + '.cp-lk{display:inline-block;padding:4px;color:var(--kc,var(--cp-ac));font-weight:700;text-decoration:underline;word-break:break-word}'
    + Z + '.cp-pk{display:flex;gap:6px;flex-wrap:wrap;align-items:center}' + Z + '.cp-pk input{flex:1 1 160px;border:1px solid var(--cp-bd)!important;background:var(--cp-cd)!important}'
    + Z + '.cp-bar{position:fixed;z-index:90;left:8px;right:8px;bottom:calc(var(--sbh,60px) + 8px);display:none;flex-wrap:wrap;gap:6px;justify-content:center;padding:8px;border-radius:16px;background:var(--cp-cd);border:1px solid var(--cp-bd);box-shadow:0 6px 24px rgba(0,0,0,.35)}' + Z + '.cp-bar.on{display:flex}'
    + '@media(min-width:900px){' + Z + '.cp-bar{left:calc(50% + 108px);right:auto;bottom:18px;transform:translateX(-50%);max-width:calc(100vw - 260px)}}'
    + Z + '.cp-bar button{height:36px;min-width:36px;padding:0 10px;border:1px solid var(--cp-bd);border-radius:999px;background:transparent;color:var(--cp-tx);font:700 12px system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:4px}'
    + Z + '.cp-bar button svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' + Z + '.cp-bar .ty{border:0;color:var(--cp-mu);cursor:default;padding:0 6px}' + Z + '.cp-bar .sw{width:36px;padding:0}' + Z + '.cp-bar .sw i{width:16px;height:16px;border-radius:50%;background:var(--kc,var(--cp-tx));border:2px solid var(--cp-bd)}'
    + Z + '.cp-menu{position:fixed;z-index:95;width:290px;max-width:calc(100vw - 16px);max-height:min(60vh,420px);overflow:auto;padding:6px;border-radius:14px;background:var(--cp-cd);border:1px solid var(--cp-bd);box-shadow:0 8px 28px rgba(0,0,0,.4)}'
    + '@media(max-width:899px){' + Z + '.cp-menu{left:8px!important;right:8px;width:auto;top:auto!important;bottom:calc(var(--sbh,60px) + 8px)}}'
    + Z + '.cp-menu button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:4px 8px;border:0;border-radius:10px;background:transparent;color:var(--cp-tx);text-align:left;font:inherit;cursor:pointer}' + Z + '.cp-menu button.on,' + Z + '.cp-menu button:hover{background:rgba(127,127,127,.18)}'
    + Z + '.cp-menu i{width:34px;height:34px;flex:none;border:1px solid var(--cp-bd);border-radius:8px;display:flex;align-items:center;justify-content:center;font:800 14px system-ui,sans-serif;font-style:normal;color:var(--cp-ac)}' + Z + '.cp-menu b{display:block;font-size:14px}' + Z + '.cp-menu small{color:var(--cp-mu);font-size:12px}'
    + Z + '.cp-add{display:flex;align-items:center;gap:8px;margin:10px 0 0 28px;color:var(--cp-mu)}'
    + Z + '.cp-ghost{position:fixed;z-index:120;pointer-events:none;max-width:260px;padding:8px 12px;border-radius:12px;background:var(--cp-cd);color:var(--cp-tx);border:1px solid var(--cp-ac);box-shadow:0 12px 28px rgba(0,0,0,.5);opacity:.95;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + Z + '.cp-ind{position:fixed;z-index:119;pointer-events:none;background:var(--cp-ac);border-radius:3px}'
    + Z + '.cp-b.dg{opacity:.35}'
    + '@media(max-width:600px){' + Z + '.cp-row{flex-direction:column;gap:2px;width:100%}' + Z + '.cp-b{width:100%;flex:none}}';
  var st = h('style'); st.textContent = css; document.head.appendChild(st);
  var C = null, timer = 0, curId = '', P = null, sel = '', urls = [], bar = null, menu = null, menuSt = null;
  var NS = 'http://www.w3.org/2000/svg';
  var IUP = '<path d="M6 15l6-6 6 6"/>', IDN = '<path d="M6 9l6 6 6-6"/>', IX = '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>', ICP = '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>';
  var GRIP = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>';
  var TYPES = [['t', 'Text', 'Plain paragraph', 'T'], ['h', 'Heading', 'Big title, 3 sizes', 'H'], ['c', 'To-do list', 'Tick boxes', '\u2611'], ['u', 'Bulleted list', 'Simple bullets', '\u2022'], ['o', 'Callout', 'Highlighted note', '!'], ['i', 'Image', 'Upload or paste a link', '\u25a3'], ['y', 'YouTube', 'Video link', '\u25b6'], ['l', 'Link', 'Title and web address', '\u2197'], ['d', 'Divider', 'A line', '\u2014']];
  function libTypes() { var L = C && C.lib ? C.lib.get() : null; if (!L) return TYPES; var out = []; L.slash.forEach(function (k) { if (L.off.indexOf(k) >= 0) return; TYPES.forEach(function (t) { if (t[0] === k) out.push(t); }); }); return out.length ? out : TYPES; }
  function libCss() { var L = C && C.lib ? C.lib.get() : null, el = document.getElementById('cp-libcss'); if (!el) { el = h('style'); el.id = 'cp-libcss'; document.head.appendChild(el); } var r = ''; if (L) L.colors.forEach(function (c, i) { if (/^#[0-9a-f]{6}$/i.test(c)) r += 'html:root:root:root .k' + (i + 1) + '{--kc:' + c + '}'; }); el.textContent = r; }
  function tname(k) { for (var i = 0; i < TYPES.length; i++) if (TYPES[i][0] === k) return TYPES[i][1]; return ''; }
  var ZT = [14, 16, 22], ZH = [30, 24, 19], ZI = [40, 70, 100];
  function pid() { try { return decodeURIComponent((location.hash || '').slice(1)); } catch (e) { return ''; } }
  function setT(t) { document.title = 'Jarvis: ' + t; var ht = document.querySelector('.hdr .ht'); if (ht) { var c = ht.querySelector('.ht-c') || ht; if (c.textContent !== t) c.textContent = t; } }
  function setHead(p) { setT(p ? p.t : 'Page'); }
  function uid() { return 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function save() { timer = 0; if (P && C.get(P.id)) { C.set(P.id, { rw: P.rw, bl: undefined }); var q = C.get(P.id); if (q) P.u = q.u; } }
  function soon() { if (timer) clearTimeout(timer); timer = setTimeout(save, 400); }
  function flush() { if (timer) { clearTimeout(timer); save(); } }
  function svg(p) { var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.innerHTML = p; return s; }
  function chip(label, on, fn, cls) { var b = h('button', 'cp-c' + (cls ? ' ' + cls : '')); b.type = 'button'; if (typeof label === 'string') b.textContent = label; else b.appendChild(label); if (on != null) b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.addEventListener('click', fn); return b; }
  function fit(t) { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 2) + 'px'; }
  function safeUrl(u) { try { var x = new URL(u, 'https://x.invalid/'); if (/^https?:$/.test(x.protocol) && x.hostname !== 'x.invalid') return x.href; } catch (e) {} return ''; }
  function imgUrl(u) { var m = /drive\.google\.com\/file\/d\/([\w-]+)/.exec(u) || /drive\.google\.com\/open\?id=([\w-]+)/.exec(u); return m ? 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1600' : safeUrl(u); }
  function ytId(u) { var m = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/.exec(u || ''); return m ? m[1] : ''; }
  /* data model: P.rw = rows, each row = 1 to 3 blocks side by side */
  function norm(p) { if (!Array.isArray(p.rw)) { p.rw = (Array.isArray(p.bl) ? p.bl : []).map(function (b) { return [b]; }); } p.rw = p.rw.filter(function (r) { return Array.isArray(r) && r.length; }); p.rw.forEach(function (r) { r.forEach(function (b) { if (!b.id) b.id = uid(); if (b.k === 'c' || b.k === 'u') b.it = b.it && b.it.length ? b.it : [{ x: '', d: 0 }]; }); }); if (!p.rw.length) p.rw.push([{ id: uid(), k: 't', x: '' }]); return p; }
  function find(id) { for (var r = 0; r < P.rw.length; r++) for (var c = 0; c < P.rw[r].length; c++) if (P.rw[r][c].id === id) return { r: r, c: c, b: P.rw[r][c] }; return null; }
  function mk(k) { var b = { id: uid(), k: k }; if (k === 'c' || k === 'u') b.it = [{ x: '', d: 0 }]; if (k === 'h') b.lv = 1; return b; }
  function clean() { P.rw = P.rw.filter(function (r) { return r.length; }); if (!P.rw.length) P.rw.push([mk('t')]); }
  function rm(id) { var f = find(id); if (!f) return; if (f.b.k === 'i' && f.b.img) idbDel(f.b.img); P.rw[f.r].splice(f.c, 1); clean(); }
  function insRow(at, b) { P.rw.splice(at, 0, [b]); }
  function relocate(id, tid, pos) {
    var f = find(id), t = find(tid); if (!f || !t || id === tid) return; var b = f.b;
    P.rw[f.r].splice(f.c, 1); var empty = !P.rw[f.r].length; var tr = P.rw[t.r];
    if (empty) { P.rw.splice(f.r, 1); }
    t = find(tid); tr = P.rw[t.r];
    if ((pos === 'left' || pos === 'right') && tr.length < 3) tr.splice(pos === 'left' ? t.c : t.c + 1, 0, b);
    else P.rw.splice(pos === 'before' || pos === 'left' ? t.r : t.r + 1, 0, [b]);
    clean();
  }
  /* images on this device only */
  var db = null;
  function idb() { return db || (db = new Promise(function (res, rej) { var r = indexedDB.open('german-cpages', 1); r.onupgradeneeded = function () { r.result.createObjectStore('img'); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; })); }
  function idbGet(k) { return idb().then(function (d) { return new Promise(function (res, rej) { var q = d.transaction('img').objectStore('img').get(k); q.onsuccess = function () { res(q.result || null); }; q.onerror = function () { rej(q.error); }; }); }); }
  function idbPut(k, v) { return idb().then(function (d) { return new Promise(function (res, rej) { var t = d.transaction('img', 'readwrite'); t.objectStore('img').put(v, k); t.oncomplete = function () { res(); }; t.onerror = function () { rej(t.error); }; }); }); }
  function idbDel(k) { return idb().then(function (d) { return new Promise(function (res) { var t = d.transaction('img', 'readwrite'); t.objectStore('img').delete(k); t.oncomplete = function () { res(); }; t.onerror = function () { res(); }; }); }).catch(function () {}); }
  /* Pictures follow the Dropbox sign-in like everything else: each new picture is sent once to /german-img/ (add only), and a picture missing here is fetched from there. */
  var IQ = 'german-site.imgq';
  function iqGet() { try { return JSON.parse(localStorage.getItem(IQ)) || {}; } catch (e) { return {}; } }
  function iqSet(m) { try { localStorage.setItem(IQ, JSON.stringify(m)); } catch (e) {} }
  function toText(bl) { return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; r.readAsDataURL(bl); }); }
  function toBlob(t) { var m = /^data:([^;,]+);base64,(.*)$/.exec(t || ''); if (!m) return null; var bin = atob(m[2]), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: m[1] }); }
  var IMG_UP = false; /* stays off until Hossam says OK to write picture files into his Dropbox */
  var pumping = false;
  function pump() {
    var GS = window.GermanSync; if (!IMG_UP || pumping || !GS || !GS.blob || !GS.blob.ok()) return;
    var q = iqGet(), ids = Object.keys(q).filter(function (k) { return !q[k]; }); if (!ids.length) return; pumping = true;
    (function next(i) {
      if (i >= ids.length) { pumping = false; return; }
      idbGet(ids[i]).then(function (bl) { if (!bl) return true; return toText(bl).then(function (t) { return GS.blob.put(ids[i], t); }); })
        .then(function () { var m = iqGet(); m[ids[i]] = 1; iqSet(m); next(i + 1); }, function () { pumping = false; });
    })(0);
  }
  function iqAdd(id) { var m = iqGet(); if (!(id in m)) { m[id] = 0; iqSet(m); } pump(); }
  window.addEventListener('germansync-change', pump); window.addEventListener('online', pump);
  function fetchImg(id) { var GS = window.GermanSync; if (!GS || !GS.blob || !GS.blob.ok()) return Promise.resolve(null); return GS.blob.get(id).then(function (t) { var bl = toBlob(t); if (!bl) return null; return idbPut(id, bl).then(function () { var m = iqGet(); m[id] = 1; iqSet(m); return bl; }); }).catch(function () { return null; }); }
  function shrink(file) { return createImageBitmap(file).then(function (bm) { var m = 1280, sc = Math.min(1, m / Math.max(bm.width, bm.height)), c = document.createElement('canvas'); c.width = Math.round(bm.width * sc); c.height = Math.round(bm.height * sc); var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(bm, 0, 0, c.width, c.height); return new Promise(function (res, rej) { c.toBlob(function (b) { b ? res(b) : rej(new Error('blob')); }, 'image/jpeg', 0.8); }); }); }
  /* focus helpers */
  var want = null;
  function focusBlock(id, end) { var el = document.querySelector('.cp-b[data-id="' + id + '"]'); if (!el) return; var f = el.querySelector('textarea,input[type=text],input[type=url]'); if (f) { f.focus(); if (end && f.setSelectionRange) { var n = f.value.length; f.setSelectionRange(n, n); } } select(id); }
  /* slash / add menu */
  function closeMenu() { if (menu) { menu.remove(); menu = null; menuSt = null; } }
  function openMenu(opts) {
    closeMenu(); menuSt = { filter: '', idx: 0, pick: opts.pick, list: libTypes() }; menu = h('div', 'cp-menu'); menu.setAttribute('role', 'listbox');
    if (opts.rect && window.innerWidth >= 900) { menu.style.left = Math.min(opts.rect.left, window.innerWidth - 300) + 'px'; var t = opts.rect.bottom + 6; if (t > window.innerHeight - 320) t = Math.max(8, opts.rect.top - 330); menu.style.top = t + 'px'; }
    else if (window.innerWidth >= 900) { menu.style.left = Math.max(8, window.innerWidth / 2 + 108 - 145) + 'px'; menu.style.bottom = '80px'; }
    document.body.appendChild(menu); paintMenu(); setFilter(opts.filter || '');
  }
  function setFilter(q) { if (!menuSt) return; menuSt.filter = q; var ql = q.toLowerCase(); menuSt.list = libTypes().filter(function (t) { return !ql || t[1].toLowerCase().indexOf(ql) >= 0 || t[2].toLowerCase().indexOf(ql) >= 0; }); menuSt.idx = 0; paintMenu(); if (!menuSt.list.length) closeMenu(); }
  function paintMenu() { if (!menu) return; menu.textContent = ''; menuSt.list.forEach(function (t, i) { var b = h('button', i === menuSt.idx ? 'on' : ''); b.type = 'button'; b.setAttribute('role', 'option'); var ic = h('i', '', t[3]); var tx = h('span'); tx.appendChild(h('b', '', t[1])); tx.appendChild(h('small', '', t[2])); b.appendChild(ic); b.appendChild(tx); b.addEventListener('pointerdown', function (e) { e.preventDefault(); }); b.addEventListener('click', function () { var p = menuSt.pick; closeMenu(); p(t[0]); }); menu.appendChild(b); }); }
  function menuKey(e) { if (!menu) return false; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); var n = menuSt.list.length; menuSt.idx = (menuSt.idx + (e.key === 'ArrowDown' ? 1 : n - 1)) % n; paintMenu(); return true; } if (e.key === 'Enter') { e.preventDefault(); var t = menuSt.list[menuSt.idx], p = menuSt.pick; closeMenu(); if (t) p(t[0]); return true; } if (e.key === 'Escape') { e.preventDefault(); closeMenu(); return true; } return false; }
  function turn(id, k, clearText) {
    var f = find(id); if (!f) return; var b = f.b, nb = mk(k), x = clearText ? '' : b.x;
    if (b.k === 'i' && b.img && k !== 'i') idbDel(b.img);
    var keep = { id: b.id, c: b.c }; for (var q in nb) b[q] = nb[q]; b.id = keep.id; if (keep.c) b.c = keep.c;
    ['x', 'u', 'img', 'sz', 'z'].forEach(function (q) { if (q !== 'x') delete b[q]; }); if (k === 'c' || k === 'u') { b.it = [{ x: x || '', d: 0 }]; delete b.x; } else if (k === 'h' || k === 't' || k === 'o' || k === 'l') b.x = x || ''; else delete b.x;
    save(); draw(); if (k === 'd') { select(b.id); } else focusBlock(b.id, true);
  }
  /* settings bar */
  function select(id) { sel = id; [].forEach.call(document.querySelectorAll('.cp-b.sel'), function (e) { e.classList.remove('sel'); }); var el = id ? document.querySelector('.cp-b[data-id="' + id + '"]') : null; if (el) el.classList.add('sel'); paintBar(); }
  function zOf(b) { return b.z == null ? (b.k === 'i' ? 2 : 1) : b.z; }
  function paintBar() {
    if (!bar) { bar = h('div', 'cp-bar'); bar.addEventListener('pointerdown', function (e) { if (!/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) e.preventDefault(); }); document.body.appendChild(bar); }
    var f = sel ? find(sel) : null; bar.textContent = ''; bar.classList.toggle('on', !!f); if (!f) return; var b = f.b;
    bar.className = 'cp-bar on' + (b.c ? ' k' + b.c : '');
    function btn(label, fn, ic, cls) { var x = h('button', cls || ''); x.type = 'button'; x.setAttribute('aria-label', label); x.title = label; if (ic) x.appendChild(svg(ic)); else x.textContent = label; x.addEventListener('click', fn); bar.appendChild(x); return x; }
    bar.appendChild(h('button', 'ty', tname(b.k)));
    btn('Turn into', function () { var r = bar.getBoundingClientRect(); openMenu({ rect: { left: r.left, top: r.top - 6, bottom: r.top }, pick: function (k) { turn(b.id, k, false); } }); });
    if (b.k !== 'd' && b.k !== 'y') btn('Size', function () { if (b.k === 'h') b.lv = ((b.lv || 1) % 3) + 1; else b.z = (zOf(b) + 1) % 3; save(); draw(); select(b.id); });
    if (b.k !== 'd' && b.k !== 'i') { var cs = btn('Color', function () { b.c = ((b.c || 0) + 1) % 5; if (!b.c) delete b.c; save(); draw(); select(b.id); }, null, 'sw'); cs.textContent = ''; cs.appendChild(h('i')); cs.setAttribute('aria-label', 'Color'); }
    btn('Move up', function () { var i = find(b.id).r; if (i > 0) { var t = P.rw[i - 1]; P.rw[i - 1] = P.rw[i]; P.rw[i] = t; save(); draw(); select(b.id); } }, IUP);
    btn('Move down', function () { var i = find(b.id).r; if (i < P.rw.length - 1) { var t = P.rw[i + 1]; P.rw[i + 1] = P.rw[i]; P.rw[i] = t; save(); draw(); select(b.id); } }, IDN);
    btn('Duplicate', function () { var f2 = find(b.id), cp = JSON.parse(JSON.stringify(b)); cp.id = uid(); var go = function () { P.rw.splice(f2.r + 1, 0, [cp]); save(); draw(); select(cp.id); }; if (b.k === 'i' && b.img) { idbGet(b.img).then(function (bl) { if (bl) { cp.img = 'm' + uid(); return idbPut(cp.img, bl); } }).then(go); } else go(); }, ICP);
    btn('Delete', function () { var f2 = find(b.id), r = f2.r; rm(b.id); sel = ''; save(); draw(); var rr = P.rw[Math.min(r, P.rw.length - 1)]; if (rr) focusBlock(rr[0].id, true); }, IX);
  }
  /* drag a block by its grip: drop above or below for a new row, on the left or right edge for a column */
  function startDrag(e, id) {
    e.preventDefault(); var g = e.currentTarget, src = document.querySelector('.cp-b[data-id="' + id + '"]'), f = find(id); if (!f) return;
    try { g.setPointerCapture(e.pointerId); } catch (x) {} closeMenu(); if (src) src.classList.add('dg');
    var gh = h('div', 'cp-ghost'), tx = tname(f.b.k) + (f.b.x ? ': ' + f.b.x.slice(0, 40) : ''); gh.textContent = tx; document.body.appendChild(gh);
    var ind = h('div', 'cp-ind'); document.body.appendChild(ind); var tgt = null, pos = '', raf = 0, lx = e.clientX, ly = e.clientY;
    function upd() {
      gh.style.left = (lx + 12) + 'px'; gh.style.top = (ly + 8) + 'px'; tgt = null; pos = ''; ind.style.display = 'none';
      var el = document.elementFromPoint(lx, ly), tb = el && el.closest ? el.closest('.cp-b') : null;
      if (!tb || tb.getAttribute('data-id') === id) { var all = document.querySelectorAll('.cp-b'), last = all[all.length - 1]; var rows = document.querySelector('.cp-rows'); if (rows && last && ly > last.getBoundingClientRect().bottom && last.getAttribute('data-id') !== id) tb = last; else tb = null; if (tb) { tgt = tb.getAttribute('data-id'); pos = 'after'; } }
      else { tgt = tb.getAttribute('data-id'); }
      if (!tgt) return; var r = tb.getBoundingClientRect(), dx = (lx - r.left) / r.width, dy = (ly - r.top) / r.height, tf = find(tgt);
      if (!pos) { if (window.innerWidth > 600 && dx < 0.22 && tf.c >= 0 && P.rw[tf.r].length < 3) pos = 'left'; else if (window.innerWidth > 600 && dx > 0.78 && P.rw[tf.r].length < 3) pos = 'right'; else pos = dy < 0.5 ? 'before' : 'after'; }
      ind.style.display = 'block';
      if (pos === 'left' || pos === 'right') { ind.style.width = '4px'; ind.style.height = r.height + 'px'; ind.style.top = r.top + 'px'; ind.style.left = (pos === 'left' ? r.left - 4 : r.right) + 'px'; }
      else { var rowEl = tb.parentNode.getBoundingClientRect(); ind.style.height = '4px'; ind.style.width = rowEl.width + 'px'; ind.style.left = rowEl.left + 'px'; ind.style.top = (pos === 'before' ? rowEl.top - 3 : rowEl.bottom - 1) + 'px'; }
    }
    function tick() { raf = 0; if (ly < 90) window.scrollBy(0, -14); else if (ly > window.innerHeight - 110) window.scrollBy(0, 14); upd(); if (ly < 90 || ly > window.innerHeight - 110) raf = requestAnimationFrame(tick); }
    function mvE(ev) { lx = ev.clientX; ly = ev.clientY; upd(); if (!raf && (ly < 90 || ly > window.innerHeight - 110)) raf = requestAnimationFrame(tick); }
    function end(ev) { g.removeEventListener('pointermove', mvE); g.removeEventListener('pointerup', end); g.removeEventListener('pointercancel', end); if (raf) cancelAnimationFrame(raf); gh.remove(); ind.remove(); if (src) src.classList.remove('dg'); if (ev.type === 'pointerup' && tgt) { relocate(id, tgt, pos); save(); draw(); select(id); } }
    g.addEventListener('pointermove', mvE); g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end); upd();
  }
  /* blocks */
  function area(b, ph, cls) {
    var t = h('textarea', cls || ''); t.rows = 1; t.value = b.x || ''; t.placeholder = ph; t.setAttribute('data-f', '1');
    t.addEventListener('input', function () {
      b.x = t.value; fit(t); soon();
      if (b.k === 't') { if (/^\/[^\s]*$/.test(t.value)) { if (!menu) { var r = t.getBoundingClientRect(); openMenu({ rect: r, pick: function (k) { turn(b.id, k, true); } }); } setFilter(t.value.slice(1)); } else closeMenu(); }
    });
    t.addEventListener('keydown', function (e) {
      if (menuKey(e)) return;
      if (e.key === 'Enter' && !e.shiftKey && b.k !== 'o') { e.preventDefault(); var f = find(b.id), nb = mk('t'); P.rw.splice(f.r + 1, 0, [nb]); save(); draw(); focusBlock(nb.id); }
      else if (e.key === 'Backspace' && !t.value) { var f2 = find(b.id); if (P.rw.length > 1 || P.rw[0].length > 1) { e.preventDefault(); var prev = f2.c > 0 ? P.rw[f2.r][f2.c - 1] : (f2.r > 0 ? P.rw[f2.r - 1][0] : (P.rw[f2.r + 1] ? P.rw[f2.r + 1][0] : null)); rm(b.id); save(); draw(); if (prev) focusBlock(prev.id, true); } }
    });
    t.addEventListener('blur', function () { flush(); setTimeout(function () { if (menu && document.activeElement !== t) closeMenu(); }, 150); });
    setTimeout(function () { fit(t); }, 0); return t;
  }
  function listBody(c, b) {
    c.textContent = '';
    b.it.forEach(function (it, j) {
      var r = h('div', 'cp-ck' + (b.k === 'c' && it.d ? ' on' : ''));
      if (b.k === 'c') { var cb = h('input'); cb.type = 'checkbox'; cb.checked = !!it.d; cb.setAttribute('aria-label', 'Done'); cb.addEventListener('change', function () { it.d = cb.checked ? 1 : 0; r.classList.toggle('on', !!it.d); save(); }); r.appendChild(cb); } else r.appendChild(h('span', 'dot', '\u2022'));
      var t = h('input'); t.type = 'text'; t.value = it.x || ''; t.placeholder = 'List item'; t.addEventListener('input', function () { it.x = t.value; soon(); }); t.addEventListener('blur', flush);
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); b.it.splice(j + 1, 0, { x: '', d: 0 }); save(); listBody(c, b); c.querySelectorAll('input[type=text]')[j + 1].focus(); } else if (e.key === 'Backspace' && !t.value) { e.preventDefault(); if (b.it.length > 1) { b.it.splice(j, 1); save(); listBody(c, b); var q = c.querySelectorAll('input[type=text]')[Math.max(0, j - 1)]; if (q) q.focus(); } else { var f = find(b.id), nb = mk('t'); P.rw[f.r][f.c] = nb; save(); draw(); focusBlock(nb.id); } } });
      r.appendChild(t); c.appendChild(r);
    });
  }
  function body(b) {
    var c = h('div', 'cp-bc');
    if (b.k === 'h') { c.className += ' cp-h'; c.appendChild(area(b, 'Heading')); }
    else if (b.k === 't') c.appendChild(area(b, 'Type "/" for blocks'));
    else if (b.k === 'o') { var w = h('div', 'cp-co'); w.appendChild(h('span', '', '!')); w.appendChild(area(b, 'Note')); c.appendChild(w); }
    else if (b.k === 'd') c.appendChild(h('hr', 'cp-hr'));
    else if (b.k === 'c' || b.k === 'u') listBody(c, b);
    else if (b.k === 'l') {
      var ur = safeUrl(b.u), row = h('div');
      function showLink() { row.textContent = ''; var a = h('a', 'cp-lk', b.x || ur); a.href = ur; a.target = '_blank'; a.rel = 'noopener noreferrer'; row.appendChild(a); var ed = h('button', 'cp-c', 'Edit'); ed.type = 'button'; ed.style.marginLeft = '8px'; ed.style.height = '30px'; ed.addEventListener('click', function () { ur = ''; showForm(); }); row.appendChild(ed); }
      function showForm() { row.textContent = ''; var p = h('div', 'cp-pk'), n1 = h('input'); n1.type = 'text'; n1.placeholder = 'Link title'; n1.value = b.x || ''; n1.addEventListener('input', function () { b.x = n1.value; soon(); }); var n2 = h('input'); n2.type = 'url'; n2.placeholder = 'https://'; n2.value = b.u || ''; n2.addEventListener('input', function () { b.u = n2.value; soon(); }); var ok = h('button', 'cp-c', 'OK'); ok.type = 'button'; ok.addEventListener('click', function () { flush(); ur = safeUrl(b.u); if (ur) showLink(); }); p.appendChild(n1); p.appendChild(n2); p.appendChild(ok); row.appendChild(p); }
      if (ur) showLink(); else showForm(); c.appendChild(row);
    }
    else if (b.k === 'y') {
      var id = ytId(b.u), box = h('div');
      if (id) { var yt = h('button', 'cp-yt'); yt.type = 'button'; yt.setAttribute('aria-label', 'Play video'); yt.appendChild(h('b', '', '\u25b6')); yt.addEventListener('click', function () { var f = h('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1'; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.setAttribute('allowfullscreen', ''); f.referrerPolicy = 'strict-origin-when-cross-origin'; yt.textContent = ''; yt.appendChild(f); }); box.appendChild(yt);
        var ed = h('button', 'cp-c', 'Change link'); ed.type = 'button'; ed.style.cssText = 'margin-top:6px;height:30px'; ed.addEventListener('click', function () { b.u = ''; save(); draw(); focusBlock(b.id); }); box.appendChild(ed); }
      else { var p = h('div', 'cp-pk'), i2 = h('input'); i2.type = 'url'; i2.placeholder = 'Paste a YouTube link'; var ok = h('button', 'cp-c', 'OK'); ok.type = 'button'; function go() { if (ytId(i2.value)) { b.u = i2.value; save(); draw(); } else i2.style.outline = '2px solid var(--cp-no)'; } ok.addEventListener('click', go); i2.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } }); p.appendChild(i2); p.appendChild(ok); box.appendChild(p); }
      c.appendChild(box);
    }
    else if (b.k === 'i') {
      var bx = h('div'); c.appendChild(bx);
      function pick() { var f = h('input'); f.type = 'file'; f.accept = 'image/*'; f.addEventListener('change', function () { var file = f.files && f.files[0]; if (!file) return; if (file.size > 25 * 1048576) { window.alert('This picture is too big (over 25 MB).'); return; } shrink(file).then(function (bl) { var old = b.img, nid = 'm' + uid(); return idbPut(nid, bl).then(function () { iqAdd(nid); b.img = nid; b.sz = bl.size; delete b.u; save(); if (old) idbDel(old); draw(); select(b.id); }); }).catch(function () { window.alert('Could not add this picture.'); }); }); f.click(); }
      if (!b.img && !b.u) { var p2 = h('div', 'cp-pk'); var ub = h('button', 'cp-c', 'Upload picture'); ub.type = 'button'; ub.addEventListener('click', pick); var li = h('input'); li.type = 'url'; li.placeholder = 'or paste an image link (web or Google Drive)'; var ok2 = h('button', 'cp-c', 'OK'); ok2.type = 'button'; function setU() { var u = imgUrl(li.value); if (u) { b.u = li.value; save(); draw(); select(b.id); } else li.style.outline = '2px solid var(--cp-no)'; } ok2.addEventListener('click', setU); li.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); setU(); } }); p2.appendChild(ub); p2.appendChild(li); p2.appendChild(ok2); bx.appendChild(p2); }
      else if (b.u) { var im = h('img', 'cp-im'); im.src = imgUrl(b.u); im.referrerPolicy = 'no-referrer'; im.alt = 'Picture'; im.addEventListener('error', function () { im.replaceWith(h('div', 'cp-ph', 'This picture could not load (offline, or the link is private).')); }); bx.appendChild(im); }
      else idbGet(b.img).then(function (bl) { return bl ? (iqAdd(b.img), bl) : fetchImg(b.img); }).then(function (bl) { if (!bl) bx.appendChild(h('div', 'cp-ph', 'This picture is on another device. Sign in to Dropbox and sync to get it here.')); else { var im = h('img', 'cp-im'); var u = URL.createObjectURL(bl); urls.push(u); im.src = u; im.alt = 'Picture'; bx.appendChild(im); } }).catch(function () { bx.appendChild(h('div', 'cp-ph', 'Could not open this picture.')); });
    }
    return c;
  }
  function block(b) {
    var w = h('div', 'cp-b' + (b.c ? ' k' + b.c : '')); w.setAttribute('data-id', b.id);
    var g = h('button', 'gp'); g.type = 'button'; g.setAttribute('aria-label', 'Drag block'); g.title = 'Drag'; g.innerHTML = GRIP; g.addEventListener('pointerdown', function (e) { startDrag(e, b.id); });
    w.appendChild(g); w.appendChild(body(b));
    if (b.k === 't' || b.k === 'c' || b.k === 'u' || b.k === 'o') w.style.setProperty('--fs', ZT[zOf(b)] + 'px'); else if (b.k === 'h') w.style.setProperty('--fs', ZH[(b.lv || 1) - 1] + 'px'); else if (b.k === 'i') w.style.setProperty('--iw', ZI[zOf(b)] + '%');
    w.addEventListener('focusin', function () { if (sel !== b.id) select(b.id); }); w.addEventListener('click', function () { if (sel !== b.id) select(b.id); });
    return w;
  }
  /* Locked page: read only. No editing, adding, dragging or arranging. Links and Page settings still work. */
  var LKE = ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'beforeinput', 'input', 'paste', 'cut', 'drop', 'dragstart', 'contextmenu', 'click'];
  function lockOn(m, p) {
    var q = C.get(p.id); if (!q || !q.lk) return;
    m.classList.add('cp-locked');
    var ad = m.querySelector('.cp-add'); if (ad) ad.style.display = 'none';
    [].forEach.call(m.querySelectorAll('[contenteditable]'), function (e) { e.setAttribute('contenteditable', 'false'); });
    [].forEach.call(m.querySelectorAll('.cp-rows input,.cp-rows textarea,.cp-rows select'), function (e) { if (e.type === 'checkbox' || e.type === 'radio') e.disabled = true; else e.readOnly = true; });
    LKE.forEach(function (t) { m.addEventListener(t, function (e) { var x = e.target; if (x && x.closest && x.closest('a[href]')) return; if (t === 'click' && x && x.closest && !x.closest('.cp-rows')) return; e.preventDefault(); e.stopImmediatePropagation(); }, true); });
  }
  function draw() {
    urls.forEach(function (u) { try { URL.revokeObjectURL(u); } catch (e) {} }); urls = []; closeMenu();
    app.textContent = ''; var m = h('main', 'cp'); app.appendChild(m); var p = P; setHead(p);
    var rows = h('div', 'cp-rows'); p.rw.forEach(function (r) { var re = h('div', 'cp-row'); r.forEach(function (b) { re.appendChild(block(b)); }); rows.appendChild(re); }); m.appendChild(rows);
    var ad = h('div', 'cp-add'); ad.appendChild(chip('+ Block', null, function () { var el = document.activeElement; var nb = null; openMenu({ pick: function (k) { nb = mk(k); P.rw.push([nb]); save(); draw(); if (k === 'd' || k === 'i' || k === 'y' || k === 'l') select(nb.id); else focusBlock(nb.id); } }); })); m.appendChild(ad);
    lockOn(m, p);
    if (sel && !find(sel)) sel = ''; paintBar(); var s = sel && document.querySelector('.cp-b[data-id="' + sel + '"]'); if (s) s.classList.add('sel');
  }
  function renderLib() {
    app.textContent = ''; setT('Block library');
    var m = h('main', 'cp'); app.appendChild(m); var L = C.lib.get();
    function put() { C.lib.set(L); libCss(); renderLib(); }
    function sec(t, note) { var x = h('div'); x.style.cssText = 'margin:18px 0 6px;font-weight:800;font-size:16px'; x.textContent = t; m.appendChild(x); if (note) { var n = h('p', 'cp-m', note); n.style.padding = '0 0 6px'; n.style.fontSize = '13px'; m.appendChild(n); } }
    var intro = h('p', 'cp-m', 'This library is separate from your pages. Deleting a page never changes it. It stays on this device and syncs with your other data.'); intro.style.padding = '4px 0'; m.appendChild(intro);
    sec('Slash menu', 'What the "/" menu and "+ Block" show, and in which order.');
    L.slash.forEach(function (k, i) { var r = h('div', 'cp-r'); r.style.padding = '2px 0'; var on = L.off.indexOf(k) < 0; r.appendChild(chip(tname(k), on, function () { if (on) { if (L.slash.length - L.off.length > 1) L.off.push(k); } else L.off.splice(L.off.indexOf(k), 1); put(); })); r.appendChild(chip(svg(IUP), null, function () { if (i > 0) { var t = L.slash[i - 1]; L.slash[i - 1] = k; L.slash[i] = t; put(); } })); r.appendChild(chip(svg(IDN), null, function () { if (i < L.slash.length - 1) { var t = L.slash[i + 1]; L.slash[i + 1] = k; L.slash[i] = t; put(); } })); m.appendChild(r); });
    sec('Block colors', 'The four colors in the settings bar. Empty = the theme color.');
    var cr = h('div', 'cp-r'); ['Teal', 'Orange', 'Purple', 'Red'].forEach(function (nm, i) { var w = h('label'); w.style.cssText = 'display:flex;align-items:center;gap:6px;font-size:13px'; var ci = h('input'); ci.type = 'color'; ci.value = /^#[0-9a-f]{6}$/i.test(L.colors[i]) ? L.colors[i] : ['#0f9d8f', '#e8730c', '#7c4ddb', '#d63a3a'][i]; ci.style.cssText = 'width:44px;height:36px;padding:0;border:1px solid var(--cp-bd);border-radius:8px;background:transparent'; ci.addEventListener('change', function () { L.colors[i] = ci.value; C.lib.set(L); libCss(); }); w.appendChild(ci); w.appendChild(document.createTextNode(nm)); cr.appendChild(w); }); cr.appendChild(chip('Reset', null, function () { L.colors = ['', '', '', '']; put(); })); m.appendChild(cr);
    sec('Page templates', 'Save a page as a template from its Page settings. Pick it when you make a new page with + on Home.');
    if (!L.tpl.length) m.appendChild(h('p', 'cp-m', 'No templates yet.'));
    L.tpl.forEach(function (t, i) { var r = h('div', 'cp-r'); r.style.padding = '2px 0'; var nm = h('span', '', t.n); nm.style.cssText = 'flex:1;font-weight:700'; r.appendChild(nm); r.appendChild(chip('Use', null, function () { var id = C.add('home', t.n); C.set(id, { rw: C.lib.fresh(t.rw) }); (window.__snGo || function (u) { location.href = u; })('mypage/#' + encodeURIComponent(id)); })); r.appendChild(chip('Delete', null, function () { if (window.confirm('Delete template "' + t.n + '"?')) { L.tpl.splice(i, 1); put(); } }, 'x')); m.appendChild(r); });
  }
  function render() {
    flush(); curId = pid(); P = null; sel = ''; paintBar(); libCss(); if (curId === '_lib') { renderLib(); return; } var p = curId ? C.get(curId) : null; setHead(p);
    if (!curId || !p) { app.textContent = ''; var m = h('main', 'cp'); m.appendChild(h('p', 'cp-m', !curId ? 'Pick one of your pages from the sidebar, or add a new one there.' : 'This page is not on this device yet. If you made it on another device, sync there and here, then open it again.')); app.appendChild(m); return; }
    P = norm(p); draw();
    if (P.rw.length === 1 && P.rw[0].length === 1 && P.rw[0][0].k === 't' && !P.rw[0][0].x) focusBlock(P.rw[0][0].id);
  }
  document.addEventListener('pointerdown', function (e) { if (!P) return; if (e.target.closest && (e.target.closest('.cp-b') || e.target.closest('.cp-bar') || e.target.closest('.cp-menu'))) return; if (sel) { sel = ''; [].forEach.call(document.querySelectorAll('.cp-b.sel'), function (x) { x.classList.remove('sel'); }); paintBar(); } closeMenu(); });
  window.addEventListener('pagehide', flush); document.addEventListener('visibilitychange', function () { if (document.hidden) flush(); });
  window.addEventListener('hashchange', function () { if (document.getElementById('app') === app) render(); });
  window.addEventListener('germansync-change', function () { if (P && !menu && document.querySelector('.cp-ph') && !(document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName))) draw(); });
  /* Page actions for the page menu in the top bar (tabbar.js). */
  window.__cpAct = {
    del: function () { if (!P || !window.confirm('Delete this page and everything on it?')) return; P.rw.forEach(function (r) { r.forEach(function (b) { if (b.k === 'i' && b.img) idbDel(b.img); }); }); C.del(P.id); curId = ''; P = null; sel = ''; paintBar(); (window.__snGo || function (u) { location.href = u; })('./'); },
    link: function () { return P ? new URL('mypage/#' + P.id, document.baseURI).href : ''; }
  };
  setInterval(function () { if (!P || !curId || timer || menu || (document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName))) return; var q = C.get(curId); if (!q) return; if (q.u !== P.u) { P = norm(q); draw(); } }, 2500);
  var tries = 0; (function boot() { C = window.__cpg; if (C) { render(); return; } if (tries++ < 80) setTimeout(boot, 50); else { app.textContent = ''; app.appendChild(h('p', 'cp-m', 'Could not load. Refresh the page.')); } })();
})();
