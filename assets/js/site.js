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

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---------------- Header: rotating strip + mega menu + mobile drawer ---------------- */
  function initHeader(h) {
    var H = D.header; if (!H) return;
    var props = {}; try { props = JSON.parse(h.getAttribute('data-props') || '{}'); } catch (e) {}
    var active = props.active || 'home';
    var strip = props.strip || active;
    var tick = 0, stripPaused = false;
    var lineEl = $('[data-b="hdr-line"]', h), ctaEl = $('[data-b="hdr-cta"]', h), linkEl = $('[data-ba-href="hdr-href"]', h);
    var stripBar = h.firstElementChild;

    function paintStrip() {
      var st = H.STRIP[strip] || H.STRIP.home;
      if (lineEl) lineEl.textContent = st.lines[tick % st.lines.length];
      if (ctaEl) ctaEl.textContent = st.cta;
      if (linkEl) linkEl.setAttribute('href', st.href);
    }
    setInterval(function () { if (!stripPaused) { tick++; paintStrip(); } }, 4500);
    if (stripBar) {
      stripBar.addEventListener('mouseenter', function () { stripPaused = true; });
      stripBar.addEventListener('mouseleave', function () { stripPaused = false; });
    }
    TD.setStrip = function (k) { strip = k; tick = 0; paintStrip(); };

    /* --- Desktop Mega-Menu Controller --- */
    var buttons = $$('[data-on-click="n.toggle"]', h);
    var open = null, pinned = false, closeTimer = null;

    function clearCloseTimer() {
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    }

    function paintButtons() {
      buttons.forEach(function (b) {
        var key = H.ORDER[+b.getAttribute('data-i')], m = H.MENUS[key];
        var isOpen = open === key;
        b.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        b.style.color = (isOpen || active === key) ? '#FFFFFF' : '#B7C0CC';
        b.style.borderBottomColor = active === key ? m.color : (isOpen ? 'rgba(255,255,255,0.25)' : 'transparent');
        var svg = b.querySelector('svg');
        if (svg) svg.style.transform = isOpen ? 'rotate(180deg)' : 'none';
      });
    }

    function setOpen(k, isPinned) {
      clearCloseTimer();
      if (k === null) pinned = false;
      else if (typeof isPinned === 'boolean') pinned = isPinned;

      if (open === k) { paintButtons(); return; }
      open = k;
      var old = $('.td-drop', h); if (old) old.remove();
      if (k) {
        h.insertAdjacentHTML('beforeend', tpl('td-mega-' + k));
        var drop = $('.td-drop', h);
        if (drop) {
          drop.addEventListener('pointerenter', clearCloseTimer);
        }
      }
      paintButtons();
    }

    function scheduleClose() {
      clearCloseTimer();
      closeTimer = setTimeout(function () {
        if (!pinned) setOpen(null);
      }, 140);
    }

    buttons.forEach(function (b, idx) {
      var key = H.ORDER[+b.getAttribute('data-i')];
      b.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'mouse') return;
        clearCloseTimer();
        if (!pinned) setOpen(key, false);
      });
      b.addEventListener('pointerleave', function (e) {
        if (e.pointerType === 'mouse' && !pinned) scheduleClose();
      });
      b.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (open === key && pinned) {
          setOpen(null);
        } else {
          setOpen(key, true);
        }
      });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          buttons[(idx + 1) % buttons.length].focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          buttons[(idx - 1 + buttons.length) % buttons.length].focus();
        } else if (e.key === 'ArrowDown' && open === key) {
          var firstLink = $('.td-drop a', h);
          if (firstLink) { e.preventDefault(); firstLink.focus(); }
        }
      });
    });

    h.addEventListener('mouseleave', function () {
      pinned = false;
      scheduleClose();
    });
    h.addEventListener('mouseenter', clearCloseTimer);
    h.addEventListener('click', function (e) {
      if (e.target.closest('[data-on-click="close"]')) setOpen(null);
    });

    /* --- Mobile Right-Sliding Drawer Controller (<= 959px) --- */
    var nav = $('nav[aria-label="Main"]', h);
    var mobileOpen = false;
    var BURGER_SVG = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>';
    var CLOSE_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>';
    var CHEV_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>';
    var burger = null, mnav = null, backdrop = null;

    function buildMobileNav() {
      if (mnav || !H.ORDER || !H.MENUS) return;
      backdrop = document.createElement('div');
      backdrop.className = 'td-mnav-backdrop';
      backdrop.setAttribute('aria-hidden', 'true');
      backdrop.addEventListener('click', function () { setMobileOpen(false); });
      document.body.appendChild(backdrop);

      mnav = document.createElement('aside');
      mnav.className = 'td-mnav';
      mnav.setAttribute('aria-label', 'Mobile navigation');
      mnav.setAttribute('aria-hidden', 'true');

      var html = '<div class="td-mnav-head"><span class="td-mnav-title">Traps<span style="color:#9AA4B2">Detect</span></span>';
      html += '<button type="button" class="td-mnav-close" aria-label="Close menu">' + CLOSE_SVG + '</button></div>';
      html += '<div class="td-mnav-body">';
      H.ORDER.forEach(function (key) {
        var m = H.MENUS[key]; if (!m) return;
        var isCurrent = active === key;
        var tmp = document.createElement('div');
        tmp.innerHTML = tpl('td-mega-' + key);
        var overview = $('a[href]', tmp);
        var groups = $$('[data-slot="g.items"]', tmp);
        html += '<div class="td-mnav-group">';
        html += '<button type="button" class="td-mnav-btn" aria-expanded="' + (isCurrent ? 'true' : 'false') + '" data-mnav-cat="' + esc(key) + '">';
        html += '<span class="td-mnav-btn-left"><span class="td-mnav-dot" style="background:' + esc(m.color) + '"></span>' + esc(m.label) + '</span>';
        html += CHEV_SVG + '</button>';
        html += '<div class="td-mnav-panel' + (isCurrent ? ' is-open' : '') + '"><div class="td-mnav-panel-inner">';
        if (overview) {
          var bg = overview.style.background || m.color;
          html += '<a class="td-mnav-overview" href="' + esc(overview.getAttribute('href')) + '" style="background:' + esc(bg) + '">' + esc(overview.textContent) + '</a>';
        }
        groups.forEach(function (g) {
          var label = g.querySelector('span');
          if (label) html += '<span class="td-mnav-sublabel">' + esc(label.textContent) + '</span>';
          $$('a.td-mlink', g).forEach(function (a) {
            html += '<a class="td-mnav-link" href="' + esc(a.getAttribute('href')) + '">' + esc(a.textContent) + '</a>';
          });
        });
        html += '</div></div></div>';
      });
      html += '</div>';
      html += '<div class="td-mnav-foot"><a class="td-mnav-cta" href="contact.html">Talk to an expert →</a></div>';
      mnav.innerHTML = html;
      document.body.appendChild(mnav);

      mnav.addEventListener('click', function (e) {
        if (e.target.closest('.td-mnav-close')) { setMobileOpen(false); return; }
        var btn = e.target.closest('.td-mnav-btn');
        if (btn) {
          var panel = btn.nextElementSibling;
          var willOpen = !panel.classList.contains('is-open');
          $$('.td-mnav-panel', mnav).forEach(function (p) { p.classList.remove('is-open'); });
          $$('.td-mnav-btn', mnav).forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
          if (willOpen) {
            panel.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
          }
          return;
        }
        if (e.target.closest('a')) setMobileOpen(false);
      });

      /* Swipe right to close drawer */
      var startX = 0, startY = 0;
      mnav.addEventListener('touchstart', function (e) {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      mnav.addEventListener('touchend', function (e) {
        if (!mobileOpen || e.changedTouches.length !== 1) return;
        var dx = e.changedTouches[0].clientX - startX;
        var dy = Math.abs(e.changedTouches[0].clientY - startY);
        if (dx > 64 && dy < 48) setMobileOpen(false);
      }, { passive: true });
    }

    function setMobileOpen(on) {
      mobileOpen = !!on;
      if (mobileOpen && !mnav) {
        buildMobileNav();
        if (mnav) void mnav.offsetWidth;
      }
      if (mnav) {
        mnav.classList.toggle('is-open', mobileOpen);
        mnav.setAttribute('aria-hidden', mobileOpen ? 'false' : 'true');
      }
      if (backdrop) backdrop.classList.toggle('is-open', mobileOpen);
      document.documentElement.style.overflow = mobileOpen ? 'hidden' : '';
      if (burger) {
        burger.setAttribute('aria-expanded', mobileOpen ? 'true' : 'false');
        burger.setAttribute('aria-label', mobileOpen ? 'Close menu' : 'Open menu');
        burger.innerHTML = mobileOpen ? CLOSE_SVG : BURGER_SVG;
      }
      if (mobileOpen && mnav) {
        var closeBtn = $('.td-mnav-close', mnav);
        if (closeBtn) closeBtn.focus();
      } else if (!mobileOpen && burger && document.activeElement && mnav && mnav.contains(document.activeElement)) {
        burger.focus();
      }
    }

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (open) {
        var prevBtn = buttons.filter(function (b) { return H.ORDER[+b.getAttribute('data-i')] === open; })[0];
        setOpen(null);
        if (prevBtn) prevBtn.focus();
      }
      if (mobileOpen) setMobileOpen(false);
    });
    document.addEventListener('click', function (e) {
      if (open && !h.contains(e.target)) setOpen(null);
      if (mobileOpen && !h.contains(e.target) && (!mnav || !mnav.contains(e.target))) setMobileOpen(false);
    });

    if (window.matchMedia) {
      var mq = window.matchMedia('(min-width: 960px)');
      var onMq = function (e) { if (e.matches && mobileOpen) setMobileOpen(false); };
      if (mq.addEventListener) mq.addEventListener('change', onMq);
    }

    if (nav) {
      burger = document.createElement('button');
      burger.type = 'button';
      burger.className = 'td-burger';
      burger.setAttribute('aria-label', 'Open menu');
      burger.setAttribute('aria-expanded', 'false');
      burger.innerHTML = BURGER_SVG;
      burger.addEventListener('click', function (e) {
        e.stopPropagation();
        setMobileOpen(!mobileOpen);
      });
      nav.appendChild(burger);
    }

    var lastY = window.scrollY || 0, hdrTick = false;
    window.addEventListener('scroll', function () {
      if (hdrTick) return;
      hdrTick = true;
      window.requestAnimationFrame(function () {
        hdrTick = false;
        if (window.innerWidth > 959 || mobileOpen) { h.classList.remove('td-hdr-hidden'); return; }
        var y = window.scrollY || 0;
        if (y > 90 && y > lastY + 6) h.classList.add('td-hdr-hidden');
        else if (y < lastY - 4 || y <= 40) h.classList.remove('td-hdr-hidden');
        lastY = y;
      });
    }, { passive: true });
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

    var wizStep = 0;
    var wizSteps = $$('[data-wiz-step]', root);
    var wizPills = $$('[data-wiz-goto]', root);
    var wizFill = $('.td-wiz-fill', root);

    function goStep(next) {
      if (!wizSteps.length) return;
      next = Math.max(0, Math.min(wizSteps.length - 1, next));
      var dir = next >= wizStep ? 'td-wiz-in-next' : 'td-wiz-in-prev';
      wizStep = next;
      wizSteps.forEach(function (fs, i) {
        fs.hidden = i !== wizStep;
        fs.classList.remove('td-wiz-in-next', 'td-wiz-in-prev');
        if (i === wizStep) {
          void fs.offsetWidth;
          fs.classList.add(dir);
        }
      });
      wizPills.forEach(function (p, i) {
        p.classList.toggle('is-active', i === wizStep);
        p.classList.toggle('is-done', i < wizStep);
      });
      if (wizFill) wizFill.style.width = ((wizStep + 1) / wizSteps.length * 100) + '%';
    }

    (function preselectFromUrl() {
      var params = new URLSearchParams(location.search);
      var qTeam = params.get('team');
      var qSvc = params.get('service');
      if (qTeam && C.C[qTeam]) setCat(qTeam);
      if (qSvc) {
        var S = window.TD_SERVICES || {};
        var targetTitle = (S[qSvc] && S[qSvc].title) ? S[qSvc].title : qSvc;
        var norm = targetTitle.toLowerCase();
        var items = list();
        for (var i = 0; i < items.length; i++) {
          if (items[i].toLowerCase() === norm || norm.indexOf(items[i].toLowerCase().replace(/\s*\([^)]*\)/, '')) !== -1) {
            picked[cat + ':' + items[i]] = true;
            break;
          }
        }
        paintServices();
        goStep(2);
      } else if (qTeam && C.C[qTeam]) {
        goStep(1);
      }
    })();

    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-wiz-next]')) { goStep(wizStep + 1); return; }
      if (e.target.closest('[data-wiz-prev]')) { goStep(wizStep - 1); return; }
      var gotoBtn = e.target.closest('[data-wiz-goto]');
      if (gotoBtn) { goStep(+gotoBtn.getAttribute('data-wiz-goto')); return; }

      var el = e.target.closest('[data-on-click]'); if (!el) return;
      var a = el.getAttribute('data-on-click');
      if (a === 'c.pick') setCat(C.KEYS[+el.getAttribute('data-i')]);
      else if (a === 's.flip') {
        var key = cat + ':' + list()[+el.getAttribute('data-i')];
        picked[key] = !picked[key];
        paintChip(el, picked[key]);
      } else if (a === 'reset') {
        picked = {}; if (form) form.reset(); paintServices(); setSent(false); goStep(0);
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
        var firstName = (fields.name || '').trim().split(/\s+/)[0];
        var teamLabel = C.C[cat].sentenceLabel || C.C[cat].label;
        var chosen = fields.services.filter(function (s) { return s !== 'Not sure yet, please advise'; });
        var servicesClause = chosen.length === 0 ? ', and we\u2019ll help you choose the right services'
          : ' for ' + (chosen.length === 1 ? chosen[0] : chosen.slice(0, -1).join(', ') + ' and ' + chosen[chosen.length - 1]);
        var method = (fields.contact_method || 'email').toLowerCase();
        var msg = 'Thanks' + (firstName ? ', ' + firstName : '') + '. Your request is with ' + teamLabel + servicesClause + '. A specialist will reply within 24 hours by ' + method + '.';
        setText('confirmMsg', msg, root);
        show(root, 'urgent', fields.urgency === 'Urgent: something is happening now');
        setSent(true);
        window.scrollTo({ top: Math.max(0, root.getBoundingClientRect().top + window.scrollY - 20), behavior: 'smooth' });
      });
    });
  }

  /* ---------------- Cookie consent + help chat ---------------- */
  function initCookieBot(root) {
    var K = D.cookie; if (!K) return;
    var KEY = K.KEY || 'td-cookie-consent';
    var s = { consent: storage(function (ls) { return ls.getItem(KEY); }), settingsOpen: false, chatOpen: false, teaser: false, topic: null, done: false, mode: 'all' };
    s.teaser = !!s.consent;
    var prefKeys = [null, 'functional', 'analytics', 'marketing'];
    var topicsBox = $('[data-slot="topics"]', root);
    var defaultTopicsHTML = topicsBox ? topicsBox.innerHTML : '';

    var MODE_TOPICS = {
      offense: [
        { type: 'pick', i: 0, color: '#FF5A64', label: 'Start an offense / pentest chat' },
        { type: 'link', href: 'service.html?s=vulnerability-assessment-penetration-testing-vapt', color: '#FF5A64', label: 'VAPT · Web & Host Exploitation' },
        { type: 'link', href: 'service.html?s=api-penetration-testing', color: '#FF5A64', label: 'API Penetration Testing' },
        { type: 'link', href: 'service.html?s=network-penetration-testing-internal-external', color: '#FF5A64', label: 'Network & Active Directory Pentest' },
        { type: 'link', href: 'service.html?s=ai-llm-security-assessments', color: '#E879F9', label: 'AI & LLM Red Teaming' },
        { type: 'link', href: 'red-team.html', color: '#4D8DFF', label: 'Explore all Red Team services →' }
      ],
      defense: [
        { type: 'pick', i: 2, color: '#4D8DFF', label: 'Improve our defenses (Chat)' },
        { type: 'pick', i: 1, color: '#F87171', label: 'I think I have been hacked (Urgent)' },
        { type: 'link', href: 'service.html?s=vulnerability-exposure-management', color: '#4D8DFF', label: 'Exposure & Vulnerability Management' },
        { type: 'link', href: 'service.html?s=identity-access-management-iam', color: '#4D8DFF', label: 'IAM, Cloud & Endpoint Hardening' },
        { type: 'link', href: 'service.html?s=runtime-ai-guardrails-anomaly-detection', color: '#E879F9', label: 'Runtime AI Guardrails' },
        { type: 'link', href: 'shield.html', color: '#2DD4BF', label: 'Shield Home / Office / Creator →' }
      ]
    };

    function renderTopics() {
      if (!topicsBox) return;
      if (s.mode !== 'offense' && s.mode !== 'defense') {
        topicsBox.innerHTML = defaultTopicsHTML;
        return;
      }
      var list = MODE_TOPICS[s.mode];
      topicsBox.innerHTML = list.map(function (item) {
        var dot = '<span style="width:8px;height:8px;border-radius:50%;background:' + item.color + ';flex:none"></span>';
        if (item.type === 'pick') {
          return '<button type="button" data-on-click="q.pick" data-i="' + item.i + '" class="td-qr" style="text-align:left;min-height:44px;padding:10px 14px;border-radius:12px;border:1px solid rgba(255,255,255,0.14);background:transparent;color:#E8ECF2;font:500 14px Inter,sans-serif;cursor:pointer;display:flex;align-items:center;gap:10px">' + dot + esc(item.label) + '</button>';
        }
        return '<a href="' + item.href + '" class="td-qr" style="text-align:left;min-height:44px;padding:10px 14px;border-radius:12px;border:1px solid rgba(255,255,255,0.14);background:transparent;color:#E8ECF2;font:500 14px Inter,sans-serif;text-decoration:none;display:flex;align-items:center;gap:10px">' + dot + esc(item.label) + '</a>';
      }).join('');
    }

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
      var dialog = $('[data-if="chatOpen"] > [role="dialog"]', root);
      if (dialog) {
        dialog.style.left = s.mode === 'defense' ? '20px' : 'auto';
        dialog.style.right = s.mode === 'defense' ? 'auto' : '20px';
      }
      renderTopics();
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
        case 'openChat': s.mode = 'all'; s.chatOpen = true; s.teaser = false; break;
        case 'closeChat': s.chatOpen = false; break;
        case 'toggleChat': s.mode = 'all'; s.chatOpen = !s.chatOpen; s.teaser = false; break;
        case 'toggleOffense':
          if (s.chatOpen && s.mode === 'offense') { s.chatOpen = false; }
          else { s.mode = 'offense'; s.topic = null; s.done = false; s.chatOpen = true; s.teaser = false; }
          break;
        case 'toggleDefense':
          if (s.chatOpen && s.mode === 'defense') { s.chatOpen = false; }
          else { s.mode = 'defense'; s.topic = null; s.done = false; s.chatOpen = true; s.teaser = false; }
          break;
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

  /* ---------------- Dedicated Service Page ---------------- */
  function initServicePage(root) {
    var S = window.TD_SERVICES || {};
    var keys = Object.keys(S);
    if (!keys.length) return;
    var params = new URLSearchParams(location.search);
    var slug = params.get('s');
    var svc = (slug && S[slug]) ? S[slug] : S[keys[0]];

    if (svc.theme) {
      setVars({
        '--t-btn': svc.theme.btn,
        '--t-text': svc.theme.text,
        '--t-soft': svc.theme.soft,
        '--t-line': svc.theme.line
      });
    }
    document.title = 'TrapsDetect — ' + svc.title;
    var metaDesc = $('meta[name="description"]');
    if (metaDesc && svc.metaDescription) metaDesc.setAttribute('content', svc.metaDescription);
    if (TD.setStrip) TD.setStrip(svc.cat);

    var teamLink = $('#svc-team-link', root);
    if (teamLink) { teamLink.textContent = svc.team; teamLink.setAttribute('href', svc.page); }
    var crumb = $('#svc-crumb', root); if (crumb) crumb.textContent = svc.title;
    var badge = $('#svc-badge', root); if (badge) badge.textContent = (svc.tagline || (svc.team + ' · ' + svc.teamFull)).toUpperCase();
    var titleEl = $('#svc-title', root); if (titleEl) titleEl.textContent = svc.title;
    var summaryEl = $('#svc-summary', root); if (summaryEl) summaryEl.textContent = svc.summary || '';
    var overviewEl = $('#svc-overview', root); if (overviewEl) overviewEl.textContent = svc.overview || '';
    var idealEl = $('#svc-ideal', root); if (idealEl) idealEl.textContent = svc.idealFor || '';
    var moreTeam = $('#svc-more-team', root); if (moreTeam) moreTeam.textContent = svc.team;

    var tagsEl = $('#svc-tags', root);
    if (tagsEl) {
      tagsEl.textContent = '';
      (svc.tags || []).forEach(function (t) {
        var sp = document.createElement('span');
        sp.style.cssText = 'padding:6px 12px;border-radius:8px;background:#141A23;border:1px solid rgba(255,255,255,0.08);font-size:13px;font-weight:600;color:#C3CBD6';
        sp.textContent = t;
        tagsEl.appendChild(sp);
      });
    }

    function fillList(id, items) {
      var ul = $(id, root);
      if (!ul) return;
      ul.textContent = '';
      (items || []).forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
      });
    }
    fillList('#svc-includes', svc.includes);
    fillList('#svc-deliverables', svc.deliverables);

    var faqEl = $('#svc-faq', root);
    if (faqEl) {
      faqEl.textContent = '';
      (svc.faq || []).forEach(function (pair) {
        var box = document.createElement('div');
        box.style.cssText = 'padding:16px 18px;border-radius:14px;background:#10151D;border:1px solid rgba(255,255,255,0.07);display:flex;flex-direction:column;gap:6px';
        var q = document.createElement('strong');
        q.style.cssText = 'font-size:15.5px;color:#FFFFFF';
        q.textContent = pair.q;
        var a = document.createElement('span');
        a.style.cssText = 'font-size:14.5px;line-height:1.55;color:#A9B3C1';
        a.textContent = pair.a;
        box.appendChild(q);
        box.appendChild(a);
        faqEl.appendChild(box);
      });
    }

    var quoteCta = $('#svc-quote-cta', root);
    if (quoteCta) quoteCta.setAttribute('href', 'contact.html?team=' + encodeURIComponent(svc.cat) + '&service=' + encodeURIComponent(svc.slug));

    var relEl = $('#svc-related', root);
    if (relEl) {
      relEl.textContent = '';
      var relSlugs = (svc.related && svc.related.length) ? svc.related : keys.filter(function (k) { return S[k].cat === svc.cat && k !== svc.slug; }).slice(0, 4);
      relSlugs.forEach(function (k) {
        var r = S[k]; if (!r) return;
        var a = document.createElement('a');
        a.href = 'service.html?s=' + encodeURIComponent(r.slug);
        a.style.cssText = 'padding:14px 16px;border-radius:12px;background:#10151D;border:1px solid rgba(255,255,255,0.08);color:#E8ECF2;font-size:14.5px;font-weight:600;text-decoration:none;display:flex;align-items:center;justify-content:space-between;gap:10px';
        var label = document.createElement('span');
        label.textContent = r.title;
        var arrow = document.createElement('span');
        arrow.style.color = 'var(--t-text)';
        arrow.textContent = '→';
        a.appendChild(label);
        a.appendChild(arrow);
        relEl.appendChild(a);
      });
    }

    var qForm = $('#svc-quote-form', root);
    if (qForm) {
      qForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = $('button[type="submit"]', qForm);
        var orig = btn ? btn.textContent : '';
        if (btn) { btn.disabled = true; btn.style.opacity = '0.7'; }
        var f = formFields(qForm);
        f.team = svc.team;
        f.service = svc.title;
        sendLead(CFG.contactEndpoint, 'service-quote', f).then(function (ok) {
          if (btn) { btn.disabled = false; btn.style.opacity = ''; }
          if (!ok) {
            if (btn) { btn.textContent = 'Could not send. Please try again'; setTimeout(function () { btn.textContent = orig; }, 4000); }
            return;
          }
          var sentEl = $('#svc-quote-sent', root);
          if (sentEl) sentEl.hidden = false;
          qForm.reset();
        });
      });
    }
  }

  /* ---------------- Category Service Cards: Quick-Details Dropdown ---------------- */
  function initServiceCards() {
    var S = window.TD_SERVICES || {};
    var cards = $$('[data-slot="g.services"] > article.td-lift, [data-slot="plans"] > article.td-lift');
    if (!cards.length) return;
    cards.forEach(function (card) {
      if ($('.td-card-dd', card)) return;
      var detailsLink = $('a[href^="service.html?s="]', card);
      if (!detailsLink) return;
      var slug = detailsLink.getAttribute('href').split('s=')[1];
      var svc = S[slug];
      if (!svc) return;
      var actions = $('[data-slot="s.actions"]', card);
      if (!actions) return;

      var wrap = document.createElement('div');
      wrap.className = 'td-card-dd';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'td-card-dd-btn';
      btn.setAttribute('aria-expanded', 'false');
      var btnTxt = document.createElement('span');
      btnTxt.textContent = 'Quick details';
      btn.appendChild(btnTxt);
      btn.insertAdjacentHTML('beforeend', '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>');

      var panel = document.createElement('div');
      panel.className = 'td-card-dd-panel';
      var inner = document.createElement('div');
      inner.className = 'td-card-dd-inner';
      var body = document.createElement('div');
      body.className = 'td-card-dd-body';

      if (svc.includes && svc.includes.length) {
        var ul = document.createElement('ul');
        ul.className = 'td-card-dd-list';
        svc.includes.slice(0, 3).forEach(function (item) {
          var li = document.createElement('li');
          li.textContent = item;
          ul.appendChild(li);
        });
        body.appendChild(ul);
      }
      if (svc.idealFor) {
        var ideal = document.createElement('p');
        ideal.className = 'td-card-dd-ideal';
        ideal.textContent = 'Best for: ' + svc.idealFor;
        body.appendChild(ideal);
      }

      inner.appendChild(body);
      panel.appendChild(inner);
      wrap.appendChild(btn);
      wrap.appendChild(panel);
      card.insertBefore(wrap, actions);

      btn.addEventListener('click', function () {
        var open = !panel.classList.contains('is-open');
        panel.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  }

  function boot() {
    $$('[data-dc="Header"]').forEach(initHeader);
    var home = $('[data-dc="Main"]'); if (home) initHome(home);
    var contact = $('[data-dc="Contact"]'); if (contact) initContact(contact);
    var svcPage = $('[data-dc="ServicePage"]'); if (svcPage) initServicePage(svcPage);
    initServiceCards();
    $$('[data-dc="CookieBot"]').forEach(initCookieBot);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
