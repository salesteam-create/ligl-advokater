(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');
  if (toggle && header) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Hero video: respect reduced motion (the poster frame stays as a still image)
  var heroVideo = document.querySelector('video.hero-bg');
  if (heroVideo && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
  }

  // Home: header sits over the hero until the page scrolls
  if (header && header.classList.contains('site-header--overlay')) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 40); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Dropdowns: hover on desktop, tap to expand on small screens
  document.querySelectorAll('.has-sub > button.nav-link').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.parentElement;
      var open = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.has-sub.open').forEach(function (li) {
      if (!li.contains(e.target) && window.innerWidth > 1080) li.classList.remove('open');
    });
  });

  // Placeholder highlight toggle (per viewer only)
  var root = document.documentElement;
  var KEY = 'ligl-ph-off';
  try { if (localStorage.getItem(KEY) === '1') root.classList.add('ph-off'); } catch (e) {}
  var phBtn = document.querySelector('[data-ph-toggle]');
  function syncPh() {
    if (!phBtn) return;
    var off = root.classList.contains('ph-off');
    phBtn.textContent = off ? 'Vis plassholdere' : 'Skjul plassholdere';
    phBtn.setAttribute('aria-pressed', off ? 'false' : 'true');
  }
  if (phBtn) {
    phBtn.addEventListener('click', function () {
      root.classList.toggle('ph-off');
      try { localStorage.setItem(KEY, root.classList.contains('ph-off') ? '1' : '0'); } catch (e) {}
      syncPh();
    });
    syncPh();
  }

  // "Slik jobber vi" in-page index highlight
  var toc = document.querySelectorAll('.toc a');
  if (toc.length && 'IntersectionObserver' in window) {
    var map = {};
    toc.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          toc.forEach(function (a) { a.classList.remove('is-current'); });
          var a = map[en.target.id];
          if (a) a.classList.add('is-current');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.principle[id]').forEach(function (s) { io.observe(s); });
  }

  // "Slik jobber vi": rendered glass stack scrubbed by scroll (canvas image sequence)
  var glass = document.querySelector('[data-glass]');
  if (glass && window.HTMLCanvasElement && glass.getAttribute('data-ready') !== 'false') {
    var N = +glass.getAttribute('data-frames');
    var canvas = glass.querySelector('.glass-canvas');
    var ctx = canvas.getContext('2d');
    var labels = [].slice.call(glass.querySelectorAll('.glass-label'));
    var quote = glass.querySelector('.glass-quote');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var frames = new Array(N), loaded = new Array(N), started = false;
    var set = window.innerWidth <= 760 ? 'm' : 'd';
    var pad = function (i) { return ('000' + (i + 1)).slice(-4); };
    var cur = 0, target = 0, drawn = -10, raf = 0;

    var load = function () {
      if (started) return;
      started = true;
      // first, last and every 8th frame first so scrubbing works early, then fill in
      var order = [], seen = {};
      [0, N - 1].concat(Array.from({ length: N }, function (_, i) { return i; }).filter(function (i) { return i % 8 === 0; }))
        .concat(Array.from({ length: N }, function (_, i) { return i; }))
        .forEach(function (i) { if (!seen[i]) { seen[i] = 1; order.push(i); } });
      order.forEach(function (i) {
        var img = new Image();
        img.decoding = 'async';
        img.onload = function () {
          var ok = function () { loaded[i] = true; if (Math.abs(cur - i) < 2 || drawn < 0) draw(true); };
          if (img.decode) img.decode().then(ok, ok); else ok();
        };
        img.src = 'assets/glass/' + set + '/' + pad(i) + '.webp';
        frames[i] = img;
      });
    };

    var size = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      drawn = -1;
      draw(true);
    };

    var nearest = function (i) {
      for (var d = 0; d < N; d++) {
        if (loaded[i - d]) return i - d;
        if (loaded[i + d]) return i + d;
      }
      return -1;
    };

    var draw = function (force) {
      if (!force && Math.abs(cur - drawn) < 0.004) return;
      var f = Math.max(0, Math.min(N - 1, cur));
      var i0 = nearest(Math.floor(f)), i1 = nearest(Math.min(N - 1, Math.ceil(f)));
      if (i0 < 0) return;
      var mix = i1 !== i0 ? (f - Math.floor(f)) : 0;
      var W = canvas.width, H = canvas.height, base = frames[i0];
      var fw = 1600, fh = 900;
      // fit the frame between the labels (top) and the quote (bottom)
      var dpr = W / canvas.clientWidth, vh = H / dpr;
      var top = Math.min(240, Math.max(200, vh * 0.26)) * dpr;
      var bottom = Math.min(140, Math.max(110, vh * 0.14)) * dpr;
      var areaH = H - top - bottom;
      var s = W / H >= 1 ? Math.min(W / fw, areaH / fh) * 1.08 : (W / fw) * 1.55;
      var dw = fw * s, dh = fh * s;
      var dx = (W - dw) / 2, dy = top + (areaH - dh) / 2;
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(base, dx, dy, dw, dh);
      if (mix > 0.02) { ctx.globalAlpha = mix; ctx.drawImage(frames[i1], dx, dy, dw, dh); ctx.globalAlpha = 1; }
      // feather the frame's edges into the black page so nothing ever looks cut off
      var fade = function (x0, y0, x1, y1, rx, ry, rw, rh) {
        var g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(rx, ry, rw, rh);
      };
      var ft = dh * 0.22, fb = dh * 0.1, fx = dw * 0.12;
      fade(0, dy, 0, dy + ft, dx, dy, dw, ft);
      fade(0, dy + dh, 0, dy + dh - fb, dx, dy + dh - fb, dw, fb);
      fade(dx, 0, dx + fx, 0, dx, dy, fx, dh);
      fade(dx + dw, 0, dx + dw - fx, 0, dx + dw - fx, dy, fx, dh);
      drawn = cur;
    };

    var progress = function () {
      var r = glass.getBoundingClientRect();
      var span = glass.offsetHeight - window.innerHeight;
      var p = Math.min(1, Math.max(0, -r.top / span));
      return Math.min(1, p / 0.9) * (N - 1); // short hold on the finished stack
    };

    var ui = function (f) {
      var active = 0;
      labels.forEach(function (l, i) { if (f + 1 >= +l.getAttribute('data-from')) active = i; });
      var end = f + 1 >= +quote.getAttribute('data-from');
      labels.forEach(function (l, i) { l.classList.toggle('is-on', !end && i === active); });
      quote.classList.toggle('is-on', end);
    };

    var last = 0;
    var tick = function (now) {
      raf = 0;
      var dt = last ? Math.min(64, now - last) : 16;
      last = now;
      cur += (target - cur) * (1 - Math.exp(-dt / 110)); // ~110ms glide toward the scroll position
      if (Math.abs(target - cur) < 0.01) cur = target;
      draw(false);
      ui(cur);
      if (cur !== target) raf = requestAnimationFrame(tick); else last = 0;
    };

    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 40); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Dropdowns: hover on desktop, tap to expand on small screens
  document.querySelectorAll('.has-sub > button.nav-link').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.parentElement;
      var open = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.has-sub.open').forEach(function (li) {
      if (!li.contains(e.target) && window.innerWidth > 1080) li.classList.remove('open');
    });
  });

  // Placeholder highlight toggle (per viewer only)
  var root = document.documentElement;
  var KEY = 'ligl-ph-off';
  try { if (localStorage.getItem(KEY) === '1') root.classList.add('ph-off'); } catch (e) {}
  var phBtn = document.querySelector('[data-ph-toggle]');
  function syncPh() {
    if (!phBtn) return;
    var off = root.classList.contains('ph-off');
    phBtn.textContent = off ? 'Vis plassholdere' : 'Skjul plassholdere';
    phBtn.setAttribute('aria-pressed', off ? 'false' : 'true');
  }
  if (phBtn) {
    phBtn.addEventListener('click', function () {
      root.classList.toggle('ph-off');
      try { localStorage.setItem(KEY, root.classList.contains('ph-off') ? '1' : '0'); } catch (e) {}
      syncPh();
    });
    syncPh();
  }

  // "Slik jobber vi" in-page index highlight
  var toc = document.querySelectorAll('.toc a');
  if (toc.length && 'IntersectionObserver' in window) {
    var map = {};
    toc.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          toc.forEach(function (a) { a.classList.remove('is-current'); });
          var a = map[en.target.id];
          if (a) a.classList.add('is-current');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.principle[id]').forEach(function (s) { io.observe(s); });
  }

  // "Slik jobber vi": rendered glass stack scrubbed by scroll (canvas image sequence)
  var glass = document.querySelector('[data-glass]');
  if (glass && window.HTMLCanvasElement && glass.getAttribute('data-ready') !== 'false') {
    var N = +glass.getAttribute('data-frames');
    var canvas = glass.querySelector('.glass-canvas');
    var ctx = canvas.getContext('2d');
    var labels = [].slice.call(glass.querySelectorAll('.glass-label'));
    var quote = glass.querySelector('.glass-quote');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var frames = new Array(N), loaded = new Array(N), started = false;
    var set = window.innerWidth <= 760 ? 'm' : 'd';
    var pad = function (i) { return ('000' + (i + 1)).slice(-4); };
    var cur = 0, target = 0, drawn = -10, raf = 0;

    var load = function () {
      if (started) return;
      started = true;
      // first, last and every 8th frame first so scrubbing works early, then fill in
      var order = [], seen = {};
      [0, N - 1].concat(Array.from({ length: N }, function (_, i) { return i; }).filter(function (i) { return i % 8 === 0; }))
        .concat(Array.from({ length: N }, function (_, i) { return i; }))
        .forEach(function (i) { if (!seen[i]) { seen[i] = 1; order.push(i); } });
      order.forEach(function (i) {
        var img = new Image();
        img.decoding = 'async';
        img.onload = function () {
          var ok = function () { loaded[i] = true; if (Math.abs(cur - i) < 2 || drawn < 0) draw(true); };
          if (img.decode) img.decode().then(ok, ok); else ok();
        };
        img.src = 'assets/glass/' + set + '/' + pad(i) + '.webp';
        frames[i] = img;
      });
    };

    var size = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      drawn = -1;
      draw(true);
    };

    var nearest = function (i) {
      for (var d = 0; d < N; d++) {
        if (loaded[i - d]) return i - d;
        if (loaded[i + d]) return i + d;
      }
      return -1;
    };

    var draw = function (force) {
      if (!force && Math.abs(cur - drawn) < 0.004) return;
      var f = Math.max(0, Math.min(N - 1, cur));
      var i0 = nearest(Math.floor(f)), i1 = nearest(Math.min(N - 1, Math.ceil(f)));
      if (i0 < 0) return;
      var mix = i1 !== i0 ? (f - Math.floor(f)) : 0;
      var W = canvas.width, H = canvas.height, base = frames[i0];
      var fw = 1600, fh = 900;
      // fit the frame between the labels (top) and the quote (bottom)
      var dpr = W / canvas.clientWidth, vh = H / dpr;
      var top = Math.min(240, Math.max(200, vh * 0.26)) * dpr;
      var bottom = Math.min(140, Math.max(110, vh * 0.14)) * dpr;
      var areaH = H - top - bottom;
      var s = W / H >= 1 ? Math.min(W / fw, areaH / fh) * 1.08 : (W / fw) * 1.55;
      var dw = fw * s, dh = fh * s;
      var dx = (W - dw) / 2, dy = top + (areaH - dh) / 2;
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(base, dx, dy, dw, dh);
      if (mix > 0.02) { ctx.globalAlpha = mix; ctx.drawImage(frames[i1], dx, dy, dw, dh); ctx.globalAlpha = 1; }
      // feather the frame's edges into the black page so nothing ever looks cut off
      var fade = function (x0, y0, x1, y1, rx, ry, rw, rh) {
        var g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(rx, ry, rw, rh);
      };
      var ft = dh * 0.22, fb = dh * 0.1, fx = dw * 0.12;
      fade(0, dy, 0, dy + ft, dx, dy, dw, ft);
      fade(0, dy + dh, 0, dy + dh - fb, dx, dy + dh - fb, dw, fb);
      fade(dx, 0, dx + fx, 0, dx, dy, fx, dh);
      fade(dx + dw, 0, dx + dw - fx, 0, dx + dw - fx, dy, fx, dh);
      drawn = cur;
    };

    var progress = function () {
      var r = glass.getBoundingClientRect();
      var span = glass.offsetHeight - window.innerHeight;
      var p = Math.min(1, Math.max(0, -r.top / span));
      return Math.min(1, p / 0.9) * (N - 1); // short hold on the finished stack
    };

    var ui = function (f) {
      var active = 0;
      labels.forEach(function (l, i) { if (f + 1 >= +l.getAttribute('data-from')) active = i; });
      var end = f + 1 >= +quote.getAttribute('data-from');
      labels.forEach(function (l, i) { l.classList.toggle('is-on', !end && i === active); });
      quote.classList.toggle('is-on', end);
    };

    var tick = function () {
      raf = 0;
      cur += (target - cur) * 0.16; // ease toward the scroll position for a fluid scrub
      if (Math.abs(target - cur) < 0.05) cur = target;
      draw(false);
      ui(cur);
      if (cur !== target) raf = requestAnimationFrame(tick);
    };

    var onScroll = function () {
      target = progress();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    if (!reduce) {
      glass.classList.add('is-scrubbing');
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { if (es[0].isIntersecting) load(); }, { rootMargin: '1500px 0px' }).observe(glass);
      } else { load(); }
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', size);
      size();
      cur = target = progress();
      ui(cur);
    }
  }

  // Booking mock: stands in for the Calendly embed
  var booking = document.querySelector('[data-booking]');
  if (booking) {
    var state = { who: 'Morten', day: null, time: null };
    var out = booking.querySelector('.booking-confirm');
    function pick(group, btn) {
      group.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
    }
    function render() {
      if (state.day && state.time) {
        out.innerHTML = 'Valgt: <strong>' + state.day + ' kl. ' + state.time + '</strong> med ' + state.who + '. I ferdig løsning bekreftes tiden i Calendly.';
      } else {
        out.textContent = 'Velg dag og tid.';
      }
    }
    booking.querySelectorAll('[data-group]').forEach(function (group) {
      group.addEventListener('click', function (e) {
        var btn = e.target.closest('button');
        if (!btn) return;
        pick(group, btn);
        state[group.getAttribute('data-group')] = btn.getAttribute('data-value');
        render();
      });
    });
    render();
  }
})();
