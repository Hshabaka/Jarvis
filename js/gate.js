/* Dropbox lock: every page stays closed until this device has signed in to the owner's Dropbox account at least once.
   The account is checked by looking for the owner's sync file (/german-progress.json) in the app folder: another account does not have it.
   The device then remembers it (works offline). This is a lock on the screen, not file protection: direct file addresses stay downloadable. */
(function () {
  var BASE = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/js\/gate\.js[^\/]*$/, '') : '';
  var root = document.documentElement;
  var KEY = 'german-unlocked', KOK = 'german-gate.ok', KPEND = 'german-gate.pend', KRET = 'german-gate.ret', KD = 'german-dbx.v1';
  var DBX_KEY = 'h10czia4kzs8g54', REDIR = 'https://hshabaka.github.io/Jarvis/', FILE = '/german-progress.json', SCOPE = 'files.metadata.read files.content.read files.content.write', RECHECK = 12 * 3600 * 1000;
  try { localStorage.removeItem('german-unlocked-v2'); } catch (e) {}
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function drop(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function b64u(buf) { var b = new Uint8Array(buf), s = ''; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function rnd(n) { var a = new Uint8Array(n); crypto.getRandomValues(a); return b64u(a); }
  function mk(tag, attrs, text) { var e = document.createElement(tag); for (var k in (attrs || {})) e.setAttribute(k, attrs[k]); if (text) e.textContent = text; return e; }
  function remembered() { var o = get(KOK); return !!(o && o.t); }
  function unlock() { try { sessionStorage.setItem(KEY, '1'); } catch (e) {} root.classList.remove('locked'); var g = document.getElementById('gate'); if (g) g.remove(); addLockButton(); }
  function lock() { try { sessionStorage.removeItem(KEY); } catch (e) {} drop(KOK); var b = document.getElementById('lock-btn'); if (b) b.remove(); var u = document.getElementById('upd-btn'); if (u) u.remove(); showGate(); }
  function addLockButton() {
    if (document.getElementById('lock-btn')) return;
    var b = mk('button', { id: 'lock-btn', type: 'button', 'aria-label': 'Lock screen' }, 'Lock 🔒');
    b.addEventListener('click', lock); document.body.appendChild(b);
    var u = mk('button', { id: 'upd-btn', type: 'button', 'aria-label': 'Refresh the site and clear cached files' }, 'Refresh ↻');
    u.setAttribute('style', 'position:fixed;top:52px;left:10px;z-index:50;border:1px solid rgba(28,25,23,.35);border-radius:999px;padding:7px 14px;background:rgba(255,253,251,.92);color:#1c1917;font-size:13px;cursor:pointer');
    u.addEventListener('click', refreshSite); document.body.appendChild(u);
  }
  /* Dropbox calls. Most pages block Dropbox in their security policy, so the site's service worker makes the call (same helper the sync uses). */
  function viaWorker(url, init) {
    return new Promise(function (res, rej) {
      var tries = 0;
      (function wait() {
        var sw = navigator.serviceWorker && navigator.serviceWorker.controller;
        if (!sw) { if (tries++ < 40 && navigator.serviceWorker) return setTimeout(wait, 100); return rej(new Error('noworker')); }
        var ch = new MessageChannel(), t = setTimeout(function () { rej(new Error('net')); }, 20000);
        ch.port1.onmessage = function (e) { clearTimeout(t); var d = e.data || {}; if (!d.ok) rej(new Error(d.err === 'net' ? 'net' : 'noworker')); else res({ status: d.status, text: d.text || '' }); };
        sw.postMessage({ t: 'gsync-fetch', url: url, headers: init.headers || {}, body: init.body }, [ch.port2]);
      })();
    });
  }
  function net(url, init) {
    return viaWorker(url, init).catch(function (e) {
      if (e.message !== 'noworker') throw e;
      return fetch(url, { method: 'POST', headers: init.headers, body: init.body }).then(function (r) { return r.text().then(function (t) { return { status: r.status, text: t }; }); });
    });
  }
  function form(p) { return { headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(p).toString() }; }
  function tokenPost(p) { return net('https://api.dropboxapi.com/oauth2/token', form(p)).then(function (r) { var j = {}; try { j = JSON.parse(r.text); } catch (e) {} return { ok: r.status >= 200 && r.status < 300, status: r.status, j: j }; }); }
  /* Is this token the owner's? 'ok' (owner file found), 'wrong' (another account), 'out' (sign-in no longer valid), 'down' (could not check). */
  function ask(at) { return net('https://api.dropboxapi.com/2/files/get_metadata', { headers: { Authorization: 'Bearer ' + at, 'Content-Type': 'application/json' }, body: JSON.stringify({ path: FILE }) }); }
  function judge(r) { if (r.status === 200) return 'ok'; if (r.status === 409 && /not_found/.test(r.text)) return 'wrong'; if (r.status === 401) return 'out'; return 'down'; }
  function verifyToken(at) { return ask(at).then(judge, function () { return 'down'; }); }
  function verifyStored() {
    var d = get(KD); if (!d || !d.rt) return Promise.resolve('none');
    var fresh = d.at && d.exp > Date.now() + 60000;
    function refresh() {
      return tokenPost({ grant_type: 'refresh_token', refresh_token: d.rt, client_id: DBX_KEY }).then(function (r) {
        if (!r.ok) return r.j && r.j.error === 'invalid_grant' ? 'out' : 'down';
        d.at = r.j.access_token; d.exp = Date.now() + (r.j.expires_in || 14400) * 1000; put(KD, d); return verifyToken(d.at);
      }, function () { return 'down'; });
    }
    if (!fresh) return refresh();
    return verifyToken(d.at).then(function (v) { return v === 'out' ? refresh() : v; });
  }
  function remember() { put(KOK, { t: Date.now() }); }
  function beginSignIn(again) {
    if (!window.crypto || !crypto.subtle) { setMsg('This browser cannot start the sign-in.'); return; }
    var v = rnd(48), st = rnd(16);
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)).then(function (dg) {
      put(KPEND, { v: v, st: st, t: Date.now() });
      try { sessionStorage.setItem(KRET, location.pathname + location.search + location.hash); } catch (e) {}
      var p = { client_id: DBX_KEY, response_type: 'code', code_challenge: b64u(dg), code_challenge_method: 'S256', redirect_uri: REDIR, token_access_type: 'offline', scope: SCOPE, state: st };
      if (again) p.force_reauthentication = 'true';
      location.href = 'https://www.dropbox.com/oauth2/authorize?' + new URLSearchParams(p).toString();
    }, function () { setMsg('This browser cannot start the sign-in.'); });
  }
  function goBack() {
    var r = ''; try { r = sessionStorage.getItem(KRET) || ''; sessionStorage.removeItem(KRET); } catch (e) {}
    var here = location.pathname + location.search + location.hash;
    if (r && r.indexOf('/') === 0 && r.indexOf('//') !== 0 && r !== here) { location.replace(r); return; }
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
    unlock();
  }
  function revoke(at) { net('https://api.dropboxapi.com/2/auth/token/revoke', { headers: { Authorization: 'Bearer ' + at } }).catch(function () {}); }
  /* Back from Dropbox with a code: swap it for a token, check the account, and keep the token only for the owner's account. */
  function finishSignIn(qs) {
    var pend = get(KPEND); drop(KPEND);
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
    showGate('Checking your Dropbox account…', true);
    if (qs.get('error') || !pend || pend.st !== qs.get('state') || Date.now() - pend.t > 15 * 60000) { showGate('Sign-in was cancelled or expired. Try again.'); return; }
    tokenPost({ code: qs.get('code'), grant_type: 'authorization_code', client_id: DBX_KEY, redirect_uri: REDIR, code_verifier: pend.v }).then(function (r) {
      if (!r.ok || !r.j.refresh_token) { showGate('Dropbox did not accept the sign-in. Try again.'); return; }
      return verifyToken(r.j.access_token).then(function (v) {
        if (v === 'ok') { put(KD, { rt: r.j.refresh_token, at: r.j.access_token, exp: Date.now() + (r.j.expires_in || 14400) * 1000 }); remember(); goBack(); return; }
        revoke(r.j.access_token);
        if (v === 'wrong') showGate('This Dropbox account is not allowed. Only the owner\'s account opens this site.', false, true);
        else showGate('Could not check the account. Check the internet and try again.');
      });
    }).catch(function () { showGate('Could not reach Dropbox. Check the internet and try again.'); });
  }
  var msgEl = null;
  function setMsg(t) { if (msgEl) msgEl.textContent = t; }
  function showGate(text, busy, other) {
    root.classList.add('locked');
    var old = document.getElementById('gate'); if (old) old.remove();
    var box = mk('div', { id: 'gate' });
    var card = mk('div', { class: 'gate-card' });
    card.appendChild(mk('h1', {}, 'Jarvis'));
    var nt = mk('p', { class: 'gate-note' }, 'Sign in with Dropbox to open.'); nt.setAttribute('style', 'margin:0;font-size:15px;color:#57504b'); card.appendChild(nt);
    var btn = mk('button', { type: 'button' }, other ? 'Try another account' : 'Sign in with Dropbox');
    if (busy) btn.disabled = true;
    msgEl = mk('p', { class: 'gate-msg', role: 'alert' }, text || '');
    btn.addEventListener('click', function () {
      if (btn.disabled) return;
      if (navigator.onLine === false) { setMsg('Needs internet to sign in the first time.'); return; }
      if (!other && get(KD)) {
        btn.disabled = true; setMsg('Checking your Dropbox account…');
        verifyStored().then(function (v) {
          if (v === 'ok') { remember(); unlock(); return; }
          btn.disabled = false;
          if (v === 'wrong') { drop(KD); showGate('This Dropbox account is not allowed. Only the owner\'s account opens this site.', false, true); }
          else if (v === 'down') setMsg('Could not check Dropbox. Try again.');
          else beginSignIn(false);
        });
        return;
      }
      beginSignIn(!!other);
    });
    card.appendChild(btn); card.appendChild(msgEl); box.appendChild(card);
    (document.body || root).appendChild(box);
  }
  /* Refresh: needs internet. Builds the new copy of every page and code file first, writing over the old ones one by one,
     so the saved pages are never emptied. Saved audio and video are not touched. Progress shows on screen. */
  function refreshSite() {
    var u = document.getElementById('upd-btn');
    var msg = document.getElementById('rf-msg');
    if (!msg) { msg = document.createElement('div'); msg.id = 'rf-msg'; msg.setAttribute('role', 'status'); msg.setAttribute('style', 'position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:100000;max-width:90vw;padding:10px 16px;border-radius:12px;background:#0b625b;color:#fff;font:600 14px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.3);display:none'); document.body.appendChild(msg); }
    var say = function (t, ms) { msg.textContent = t; msg.style.display = 'block'; if (ms) setTimeout(function () { msg.style.display = 'none'; }, ms); };
    if (window.__refreshing) return;
    if (navigator.onLine === false || !window.caches || !window.fetch) { say('Needs internet. Nothing was changed.', 4000); return; }
    window.__refreshing = 1;
    if (u) { u.disabled = true; u.textContent = 'Saving…'; }
    var finish = function () { window.__refreshing = 0; if (u) { u.disabled = false; u.textContent = 'Refresh ↻'; } };
    var MEDIA = /\.(mp4|m4a|wav|mp3|webm|ogg|mov)(\?|$)|\/(audio\/|data\/la\/|data\/training-media\/|js\/audio-)/;
    var abs = function (p) { return new URL(BASE + p, location.href).href; };
    say('Saving pages... wait until it finishes');
    fetch(BASE + 'data/offline-manifest.json', { cache: 'reload' }).then(function (r) { if (!r.ok) throw new Error('manifest'); return r.json(); }).then(function (man) {
      var files = man.files.map(function (f) { return f[0]; }).filter(function (p) { return !MEDIA.test(p); });
      files.push('sw.js');
      return caches.open('german-site-live100').then(function (c) {
        var i = 0, done = 0, fails = 0, total = files.length;
        var one = function (p) {
          return fetch(abs(p), { cache: 'reload', credentials: 'same-origin' }).then(function (r) {
            if (!r.ok) { fails++; return; }
            var pr = [c.put(abs(p), r.clone())];
            if (/\/$/.test(p)) pr.push(c.put(abs(p) + 'index.html', r.clone()));
            return Promise.all(pr);
          }).catch(function () { fails++; }).then(function () { done++; say('Saving pages... ' + done + ' of ' + total + '. Wait until it finishes.'); });
        };
        var worker = function () { if (i >= total || fails > Math.max(10, total * 0.05)) return Promise.resolve(); return one(files[i++]).then(worker); };
        return Promise.all([worker(), worker(), worker(), worker()]).then(function () {
          if (fails > Math.max(10, total * 0.05)) { say('Not finished. Old pages are still saved. Try again with internet.', 6000); finish(); return; }
          return (navigator.serviceWorker && navigator.serviceWorker.getRegistration ? navigator.serviceWorker.getRegistration().then(function (g) { return g && g.update(); }) : Promise.resolve()).catch(function () {}).then(function () {
            say('Done. Reloading...');
            var q = location.search.replace(/[?&]_r=\d+/, ''); location.replace(location.pathname + (q ? q + '&' : '?') + '_r=' + Date.now() + location.hash);
          });
        });
      });
    }).catch(function () { say('Needs internet. Nothing was changed.', 4000); finish(); });
  }
  /* Pull first: when signed in to Dropbox sync, the page stays closed (it already is, behind the lock) until the newest saved
     progress is merged, at most about 2 seconds. Nothing newer, slow, offline or signed out: continue with local data. */
  function afterPull(fn) {
    var d = null; try { d = JSON.parse(localStorage.getItem('german-dbx.v1')); } catch (e) {}
    var hubPage = (location.origin + location.pathname === BASE || location.origin + location.pathname === BASE + 'index.html') || /\/progress\/(index\.html)?$/.test(location.pathname);
    if (!d || !d.rt) { fn(); return; }
    var done = false;
    function go(changed) {
      if (done) return; done = true;
      var again = false; try { again = sessionStorage.getItem('german-sync.reload') === '1'; } catch (e) {}
      if (changed && !again) { try { sessionStorage.setItem('german-sync.reload', '1'); } catch (e) {} location.reload(); return; }
      try { sessionStorage.removeItem('german-sync.reload'); } catch (e) {}
      fn();
    }
    setTimeout(function () { go(false); }, 2300);
    var s = document.createElement('script'); s.src = BASE + 'js/sync.js';
    s.onload = function () { if (window.GermanSync) window.GermanSync.firstPull(2000).then(go, function () { go(false); }); else go(false); };
    s.onerror = function () { go(false); };
    document.head.appendChild(s);
  }
  function open() { afterPull(function () { unlock(); }); }
  /* A remembered device opens at once (also offline). At most every 12 hours, while online, the account is checked again quietly:
     only a clear "another account" or a revoked sign-in locks it. Dropbox being down or slow never locks it. */
  function recheck() {
    var o = get(KOK); if (!o || Date.now() - o.t < RECHECK || navigator.onLine === false) return;
    verifyStored().then(function (v) {
      if (v === 'ok') remember();
      else if (v === 'wrong' || v === 'out') { drop(KD); lock(); }
    });
  }
  function start() {
    var qs = new URLSearchParams(location.search);
    if (qs.get('state') && (qs.get('code') || qs.get('error')) && get(KPEND)) { finishSignIn(qs); }
    else if (remembered()) { open(); setTimeout(recheck, 3000); }
    else if (get(KD) && navigator.onLine !== false) {
      showGate('Checking your Dropbox account…', true);
      verifyStored().then(function (v) {
        if (v === 'ok') { remember(); open(); }
        else if (v === 'wrong') { drop(KD); showGate('This Dropbox account is not allowed. Only the owner\'s account opens this site.', false, true); }
        else showGate(v === 'down' ? 'Could not check Dropbox. Try again.' : '');
      });
    } else showGate();
    try { if (BASE && !document.querySelector('link[rel=manifest]')) { var ml = document.createElement('link'); ml.rel = 'manifest'; ml.href = BASE + 'manifest.webmanifest'; document.head.appendChild(ml); } } catch (e) {}
    if ('serviceWorker' in navigator) { try { navigator.serviceWorker.register(BASE + 'sw.js', { updateViaCache: 'none' }).then(function (r) { return r.update(); }).catch(function () {}); } catch (e) {} }
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
