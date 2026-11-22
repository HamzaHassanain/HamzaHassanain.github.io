(function () {
  'use strict';

  var GH_USER = 'HamzaHassanain';
  var CF_HANDLES = ['GreatShinobiOwl', 'Hmzaawy'];
  var root = document.documentElement;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function getJSON(url) {
    return fetch(url, { headers: { Accept: 'application/json' } }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }

  /* Theme toggle */
  var themeBtn = $('#theme-toggle');
  function effectiveTheme() {
    var t = root.dataset.theme;
    if (t === 'light' || t === 'dark') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      store('theme', next);
    });
  }

  /* Live durations and year */
  function monthsBetween(start, end) {
    var p = start.split('-');
    return (end.getFullYear() - +p[0]) * 12 + (end.getMonth() + 1 - +p[1]) + 1;
  }
  function fmtDuration(m) {
    var y = Math.floor(m / 12), r = m % 12, out = [];
    if (y) out.push(y + (y === 1 ? ' yr' : ' yrs'));
    if (r) out.push(r + (r === 1 ? ' mo' : ' mos'));
    return out.join(' ') || '1 mo';
  }
  $all('.js-duration').forEach(function (el) {
    el.textContent = fmtDuration(monthsBetween(el.dataset.start, new Date()));
  });
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Refresh star counts for highlighted repos */
  var starEls = $all('[data-repo-stars]');
  if (starEls.length) {
    getJSON('https://api.github.com/users/' + GH_USER + '/repos?per_page=100&type=owner&sort=pushed')
      .then(function (list) {
        var byName = {};
        list.forEach(function (r) { byName[r.name] = r; });
        starEls.forEach(function (el) {
          var r = byName[el.dataset.repoStars];
          if (r && typeof r.stargazers_count === 'number') {
            el.textContent = r.stargazers_count + ' stars';
          }
        });
      })
      .catch(function () {});
  }

  /* Refresh Codeforces ratings */
  getJSON('https://codeforces.com/api/user.info?handles=' + CF_HANDLES.join(';'))
    .then(function (res) {
      if (res.status !== 'OK') return;
      res.result.forEach(function (u) {
        var item = $('#cf-list .cf-item[data-handle="' + u.handle + '"]');
        if (!item) return;
        if (u.rank) item.dataset.rank = u.rank;
        var meta = $('.cf-meta', item);
        if (meta) {
          meta.innerHTML = esc(u.rank || 'unrated') + ' · <strong class="cf-rating">' + esc(u.rating || '-') + '</strong> (max ' + esc(u.maxRating || '-') + ')';
        }
      });
    })
    .catch(function () {});

  /* Refresh dev.to articles */
  getJSON('https://dev.to/api/articles?username=hamzahassanain0&per_page=20')
    .then(function (posts) {
      if (!posts || !posts.length) return;
      var ul = $('#posts');
      if (!ul) return;
      ul.innerHTML = posts.map(function (p) {
        return '<li>' +
          '<span class="date mono">' + esc((p.published_at || '').slice(0, 10)) + '</span>' +
          '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.title) + '</a>' +
          '<span class="read mono">' + (p.reading_time_minutes || 1) + ' min</span>' +
          '</li>';
      }).join('');
    })
    .catch(function () {});
})();
