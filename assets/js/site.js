/* TrapsDetect site behaviour: header menus and rotating lines, home team switching,
   contact form, cookie consent and help chat. Plain JavaScript, no dependencies. */
(function () {
  'use strict';
  var D = window.TD_DATA || {};
  var CFG = window.TD_CONFIG || {};
  var TD = (window.TD = window.TD || {});

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function tpl(id) { var t = document.getElementById(id); return t ? t.innerHTML : ''; }
  function setText(key, value, root) { $$('[data-b="' + key + '"]', root).forEach(function (el) { el.textContent = value; }); }
  function setAttr(attr, key, value, root) { $$('[data-ba-' + attr + '="' + key + '"]', root).forEach(function (el) { el.setAttribute(attr, value); }); }
  function show(root, name, on) { $$('[data-if="' + name + '"]', root).forEach(function (el) { el.hidden = !on; }); }
  function setVars(vars) { var s = document.documentElement.style; Object.keys(vars).forEach(function (k) { s.setProperty(k, vars[k]); }); }
  function storage(fn) { try { return fn(window.localStorage); } catch (e) { return null; } }

  function sendLead(endpoint, source, fields) {
    var lead = Object.assign({ source: source, page: location.pathname }, fields);
    if (typeof CFG.onLead === 'function') { try { CFG.onLead(lead); } catch (e) { console.error(e); } }
    if (!endpoint) return Promise.resolve(true);
    var body = new FormData();
    Object.keys(lead).forEach(function (k) { body.append(k, Array.isArray(lead[k]) ? lead[k].join(', ') : lead[k]); });
    return fetch(endpoint, { method: 'POST', body: body, headers: { Accept: 'application/json' } })
      .then(function (r) { return r.ok; })
      .catch(function () { return false; });
  }
  function formFields(form) {
    var out = {};
    new FormData(form).forEach(function (v, k) { out[k] = v; });
    return out;
  }

  /* ---------------- Header: rotating strip + mega menu ---------------- */
  function initHeader(h) {
    var H = D.header; if (!H) return;
    var props = {}; try { props = JSON.parse(h.getAttribute('data-props') || '{}'); } catch (e) {}
    var active = props.active || 'home';
    var strip = props.strip || active;
    var tick = 0;
    var lineEl = $('[data-b="hdr-line"]', h), ctaEl = $('[data-b="hdr-cta"]', h), linkEl = $('[data-ba-href="hdr-href"]', h);

    function paintStrip() {
      var st = H.STRIP[strip] || H.STRIP.home;
      if (lineEl) lineEl.textContent = st.lines[tick % st.lines.length];
      if (ctaEl) ctaEl.textContent = st.cta;
      if (linkEl) linkEl.setAttribute('href', st.href);
    }
    setInterval(function () { tick++; paintStrip(); }, 4500);
    TD.setStrip = function (k) { strip = k; tick = 0; paintStrip(); };

    var buttons = $$('[data-on-click="n.toggle"]', h);
    var open = null;
    function setOpen(k) {
      if (open === k) return;
      open = k;
      var old = $('.td-drop', h); if (old) old.remove();
      if (k) h.insertAdjacentHTML('beforeend', tpl('td-mega-' + k));
      buttons.forEach(function (b) {
        var key = H.ORDER[+b.getAttribute('data-i')], m = H.MENUS[key];
        var isOpen = open === key;
        b.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        b.style.color = (isOpen || active === key) ? '#FFFFFF' : '#B7C0CC';
        b.style.borderBottomColor = active === key ? m.color : (isOpen ? 'rgba(255,255,255,0.25)' : 'transparent');
        var svg = b.querySelector('svg'); if (svg) svg.style.transform = isOpen ? 'rotate(180deg)' : 'none';
      });
    }
    buttons.forEach(function (b) {
      var key = H.ORDER[+b.getAttribute('data-i')];
      b.addEventListener('mouseenter', function () { setOpen(key); });
      b.addEventListener('click', function () { setOpen(open === key && !b.matches(':hover') ? null : key); });
    });
    h.addEventListener('mouseleave', function () { setOpen(null); });
    h.addEventListener('click', function (e) { if (e.target.closest('[data-on-click="close"]')) setOpen(null); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(null); });
    document.addEventListener('click', function (e) { if (open && !h.contains(e.target)) setOpen(null); });
  }

  /* ---------------- Home: team switching ---------------- */
  function initHome(root) {
    var M = D.main; if (!M) return;
    var mode = M.TD_KEYS[0];
    function setMode(k) {
      if (k === mode || !M.TD[k]) return;
      mode = k;
      var t = M.TD[k], isRed = k === 'red', isBlue = k === 'blue';
      setVars({
        '--t-btn': t.btn, '--t-text': t.text, '--t-soft': t.soft, '--t-line': t.line,
        '--tg-red-bg': isRed ? '#E11D2E' : 'transparent', '--tg-red-fg': isRed ? '#FFFFFF' : '#C3CBD6',
        '--tg-blue-bg': isBlue ? '#1D5FE0' : 'transparent', '--tg-blue-fg': isBlue ? '#FFFFFF' : '#C3CBD6'
      });
      ['label', 'full', 'blurb', 'a1', 'a1t', 'a2', 'a2t'].forEach(function (key) { setText(key, t[key], root); });
      setAttr('href', 'href', t.href, root);
      setAttr('aria-pressed', 'redOn', isRed ? 'true' : 'false', root);
      setAttr('aria-pressed', 'blueOn', isBlue ? 'true' : 'false', root);
      var tabs = $('[data-slot="tabs"]', root), groups = $('[data-slot="groups"]', root);
      if (tabs) tabs.innerHTML = tpl('td-tabs-' + k);
      if (groups) groups.innerHTML = tpl('td-groups-' + k);
      if (TD.setStrip) TD.setStrip(k);
    }
    root.addEventListener('click', function (e) {
      var el = e.target.closest('[data-on-click]'); if (!el) return;
      var a = el.getAttribute('data-on-click');
      if (a === 'pickRed') setMode('red');
      else if (a === 'pickBlue') setMode('blue');
      else if (a === 'tab.pick') setMode(M.TD_KEYS[+el.getAttribute('data-i')]);
    });
  }

  /* ---------------- Contact form ---------------- */
  var CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>';
  function initContact(root) {
    var C = D.contact; if (!C) return;
    var cat = C.KEYS[0], picked = {};
    var form = $('form[data-on-submit="submit"]', root);
    function list() { return C.C[cat].services.concat(['Not sure yet, please advise']); }
    function paintChip(el, on) {
      var t = C.C[cat];
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
      el.style.background = on ? t.soft : '#10151D';
      el.style.borderColor = on ? t.text : 'rgba(255,255,255,0.12)';
      el.style.color = on ? '#FFFFFF' : '#C3CBD6';
      var svg = el.querySelector('svg');
      if (on && !svg) el.insertAdjacentHTML('afterbegin', CHECK);
      if (!on && svg) svg.remove();
    }
    function paintServices() {
      var box = $('[data-slot="services"]', root); if (!box) return;
      box.innerHTML = tpl('td-services-' + cat);
      $$('[data-on-click="s.flip"]', box).forEach(function (el) {
        if (picked[cat + ':' + list()[+el.getAttribute('data-i')]]) paintChip(el, true);
      });
    }
    function selected() { return list().filter(function (n) { return picked[cat + ':' + n]; }); }
    function setCat(k) {
      if (!C.C[k]) return;
      cat = k;
      var t = C.C[k];
      setVars({ '--t-btn': t.btn, '--t-text': t.text, '--t-soft': t.soft, '--t-line': t.line });
      setText('label', t.label, root); setText('pitch', t.pitch, root);
      var cats = $('[data-slot="cats"]', root); if (cats) cats.innerHTML = tpl('td-cats-' + k);
      paintServices();
      if (TD.setStrip) TD.setStrip(k);
    }
    function setSent(on) { show(root, 'sent', on); show(root, 'notSent', !on); }

    root.addEventListener('click', function (e) {
      var el = e.target.closest('[data-on-click]'); if (!el) return;
      var a = el.getAttribute('data-on-click');
      if (a === 'c.pick') setCat(C.KEYS[+el.getAttribute('data-i')]);
      else if (a === 's.flip') {
        var key = cat + ':' + list()[+el.getAttribute('data-i')];
        picked[key] = !picked[key];
        paintChip(el, picked[key]);
      } else if (a === 'reset') {
        picked = {}; if (form) form.reset(); paintServices(); setSent(false);
      }
    });
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = $('button[type="submit"]', form), original = btn ? btn.innerHTML : '';
      if (btn) { btn.disabled = true; btn.style.opacity = '0.7'; }
      var fields = formFields(form);
      fields.team = C.C[cat].label;
      fields.services = selected();
      sendLead(CFG.contactEndpoint, 'contact-form', fields).then(function (ok) {
        if (btn) { btn.disabled = false; btn.style.opacity = ''; }
        if (!ok) { if (btn) { btn.innerHTML = 'Could not send. Please try again'; setTimeout(function () { btn.innerHTML = original; }, 4000); } return; }
        setText('pickedCount', String(fields.services.length), root);
        setSent(true);
        window.scrollTo({ top: Math.max(0, root.getBoundingClientRect().top + window.scrollY - 20), behavior: 'smooth' });
      });
    });
  }

  /* ---------------- Cookie consent + help chat ---------------- */
  function initCookieBot(root) {
    var K = D.cookie; if (!K) return;
    var KEY = K.KEY || 'td-cookie-consent';
    var s = { consent: storage(function (ls) { return ls.getItem(KEY); }), settingsOpen: false, chatOpen: false, teaser: false, topic: null, done: false };
    s.teaser = !!s.consent;
    var prefKeys = [null, 'functional', 'analytics', 'marketing'];

    function paint() {
      show(root, 'showCookie', !s.consent);
      show(root, 'settingsOpen', s.settingsOpen);
      show(root, 'chatOpen', s.chatOpen);
      show(root, 'showLauncher', !!s.consent);
      show(root, 'showTeaser', !!s.consent && s.teaser && !s.chatOpen);
      show(root, 'noTopic', !s.topic);
      show(root, 'hasTopic', !!s.topic);
      show(root, 'notDone', !s.done);
      show(root, 'done', s.done);
      setAttr('aria-expanded', 'chatExp', s.chatOpen ? 'true' : 'false', root);
      var topic = s.topic ? K.TOPICS.filter(function (x) { return x.k === s.topic; })[0] : null;
      setText('topicText', topic ? topic.t : '', root);
      setText('reply', topic ? topic.r : '', root);
    }
    function prefs() {
      var p = {};
      $$('[data-on-change="p.flip"]', root).forEach(function (el) {
        var k = prefKeys[+el.getAttribute('data-i')]; if (k) p[k] = el.checked;
      });
      return p;
    }
    function decide(value) {
      var p = value === 'all' ? { functional: true, analytics: true, marketing: true }
        : value === 'essential' ? { functional: false, analytics: false, marketing: false } : prefs();
      storage(function (ls) { ls.setItem(KEY, value); ls.setItem(KEY + '-prefs', JSON.stringify(p)); });
      s.consent = value; s.settingsOpen = false; s.chatOpen = true; s.teaser = false;
      if (typeof CFG.onConsent === 'function') { try { CFG.onConsent({ value: value, prefs: p }); } catch (e) { console.error(e); } }
      document.dispatchEvent(new CustomEvent('td:consent', { detail: { value: value, prefs: p } }));
      paint();
    }
    if (s.consent && typeof CFG.onConsent === 'function') {
      var saved = storage(function (ls) { return JSON.parse(ls.getItem(KEY + '-prefs') || '{}'); }) || {};
      try { CFG.onConsent({ value: s.consent, prefs: saved }); } catch (e) { console.error(e); }
    }

    root.addEventListener('click', function (e) {
      var el = e.target.closest('[data-on-click]'); if (!el) return;
      switch (el.getAttribute('data-on-click')) {
        case 'toggleSettings': s.settingsOpen = !s.settingsOpen; break;
        case 'accept': return decide('all');
        case 'reject': return decide('essential');
        case 'save': return decide('custom');
        case 'openChat': s.chatOpen = true; s.teaser = false; break;
        case 'closeChat': s.chatOpen = false; break;
        case 'toggleChat': s.chatOpen = !s.chatOpen; s.teaser = false; break;
        case 'q.pick': s.topic = K.TOPICS[+el.getAttribute('data-i')].k; s.done = false; break;
        case 'back': s.topic = null; s.done = false; break;
        default: return;
      }
      paint();
    });
    var chatForm = $('form[data-on-submit="connect"]', root);
    if (chatForm) chatForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var topic = K.TOPICS.filter(function (x) { return x.k === s.topic; })[0];
      var fields = formFields(chatForm); fields.topic = topic ? topic.t : '';
      sendLead(CFG.chatEndpoint, 'help-chat', fields).then(function () { s.done = true; chatForm.reset(); paint(); });
    });
    paint();
  }

  function boot() {
    $$('[data-dc="Header"]').forEach(initHeader);
    var home = $('[data-dc="Main"]'); if (home) initHome(home);
    var contact = $('[data-dc="Contact"]'); if (contact) initContact(contact);
    $$('[data-dc="CookieBot"]').forEach(initCookieBot);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
