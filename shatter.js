/* PROMPTER — shatter-glass reveal. Canvas 2D, zero dependencies. */
(function () {
  "use strict";

  var TAU = Math.PI * 2;
  var HOLD_MS = 260;   /* glass hangs for a beat while cracks race outward */
  var TAIL_MS = 1150;  /* hard stop for flying shards */

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }

  /* ---------- geometry ---------- */

  function areaCentroid(pts) {
    var a = 0, cx = 0, cy = 0, i, p, q, f;
    for (i = 0; i < pts.length; i++) {
      p = pts[i]; q = pts[(i + 1) % pts.length];
      f = p[0] * q[1] - q[0] * p[1];
      a += f; cx += (p[0] + q[0]) * f; cy += (p[1] + q[1]) * f;
    }
    a *= 0.5;
    if (Math.abs(a) < 1e-4) {
      cx = 0; cy = 0;
      for (i = 0; i < pts.length; i++) { cx += pts[i][0]; cy += pts[i][1]; }
      return { x: cx / pts.length, y: cy / pts.length, area: 0 };
    }
    return { x: cx / (6 * a), y: cy / (6 * a), area: Math.abs(a) };
  }

  /* Sutherland-Hodgman clip of a polygon against [0,W] x [0,H]. */
  function clipRect(pts, W, H) {
    function pass(input, inside, cut) {
      var out = [], i, cur, prev, ci, pi;
      for (i = 0; i < input.length; i++) {
        cur = input[i]; prev = input[(i + input.length - 1) % input.length];
        ci = inside(cur); pi = inside(prev);
        if (ci) {
          if (!pi) out.push(cut(prev, cur));
          out.push(cur);
        } else if (pi) out.push(cut(prev, cur));
      }
      return out;
    }
    function cutX(x0) {
      return function (a, b) {
        var t = (x0 - a[0]) / (b[0] - a[0]);
        return [x0, a[1] + (b[1] - a[1]) * t];
      };
    }
    function cutY(y0) {
      return function (a, b) {
        var t = (y0 - a[1]) / (b[1] - a[1]);
        return [a[0] + (b[0] - a[0]) * t, y0];
      };
    }
    var p = pts;
    p = pass(p, function (q) { return q[0] >= 0; }, cutX(0));
    if (p.length) p = pass(p, function (q) { return q[0] <= W; }, cutX(W));
    if (p.length) p = pass(p, function (q) { return q[1] >= 0; }, cutY(0));
    if (p.length) p = pass(p, function (q) { return q[1] <= H; }, cutY(H));
    return p;
  }

  /* Radial-concentric fracture: jittered rays from the impact point, each
     wedge cut into rings. Pieces tile the pane; clipping trims the edges. */
  function buildShards(W, H, ix, iy) {
    var corners = [[0, 0], [W, 0], [0, H], [W, H]];
    var maxR = 0, c;
    for (c = 0; c < 4; c++) maxR = Math.max(maxR, Math.hypot(corners[c][0] - ix, corners[c][1] - iy));

    var n = Math.round(clamp(Math.sqrt(W * H) / 34, 14, 22));
    var angles = [], step = TAU / n, i;
    for (i = 0; i < n; i++) angles.push(i * step + rand(-0.26, 0.26) * step);
    angles.sort(function (a, b) { return a - b; });

    var shards = [];
    function add(poly) {
      var clipped = clipRect(poly, W, H);
      if (clipped.length < 3) return;
      var cen = areaCentroid(clipped);
      if (cen.area < 45) return;
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, k, p;
      for (k = 0; k < clipped.length; k++) {
        p = clipped[k];
        x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]);
        x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]);
      }
      x0 = Math.max(0, Math.floor(x0) - 1); y0 = Math.max(0, Math.floor(y0) - 1);
      x1 = Math.min(W, Math.ceil(x1) + 1); y1 = Math.min(H, Math.ceil(y1) + 1);
      var local = [], rel = [];
      for (k = 0; k < clipped.length; k++) {
        local.push([clipped[k][0] - x0, clipped[k][1] - y0]);
        rel.push([clipped[k][0] - cen.x, clipped[k][1] - cen.y]);
      }
      shards.push({
        poly: clipped, local: local, rel: rel, x: x0, y: y0, w: x1 - x0, h: y1 - y0,
        cx: cen.x, cy: cen.y, area: cen.area
      });
    }

    for (var w = 0; w < n; w++) {
      var a0 = angles[w], a1 = w === n - 1 ? angles[0] + TAU : angles[w + 1];
      var ca0 = Math.cos(a0), sa0 = Math.sin(a0), ca1 = Math.cos(a1), sa1 = Math.sin(a1);
      var K = 2 + (Math.random() < 0.6 ? 1 : 0) + (Math.random() < 0.2 ? 1 : 0);
      var A = [], B = [], pa = 0, pb = 0, s;
      for (s = 0; s < K; s++) {
        var t = (s + 1) / (K + 0.55);
        var base = Math.pow(t, 1.5) * 0.78 * maxR;
        var ra = Math.max(base * rand(0.86, 1.14), pa + maxR * 0.035);
        var rb = Math.max(base * rand(0.86, 1.14), pb + maxR * 0.035);
        pa = ra; pb = rb;
        A.push([ix + ca0 * ra, iy + sa0 * ra]);
        B.push([ix + ca1 * rb, iy + sa1 * rb]);
      }
      var rOut = maxR * 1.45 + 60;
      var Ao = [ix + ca0 * rOut, iy + sa0 * rOut];
      var Bo = [ix + ca1 * rOut, iy + sa1 * rOut];
      add([[ix, iy], A[0], B[0]]);
      for (var j = 1; j < K; j++) add([A[j - 1], A[j], B[j], B[j - 1]]);
      add([A[K - 1], Ao, Bo, B[K - 1]]);
    }
    return { list: shards, maxR: maxR };
  }

  function strokeShards(g, shards) {
    g.beginPath();
    for (var i = 0; i < shards.length; i++) {
      var p = shards[i].poly;
      g.moveTo(p[0][0], p[0][1]);
      for (var j = 1; j < p.length; j++) g.lineTo(p[j][0], p[j][1]);
      g.closePath();
    }
  }

  /* ---------- glass texture ---------- */

  function noiseTile() {
    var c = document.createElement("canvas");
    c.width = c.height = 160;
    var g = c.getContext("2d");
    var img = g.createImageData(160, 160), d = img.data;
    for (var i = 0; i < d.length; i += 4) {
      d[i] = d[i + 1] = d[i + 2] = 255;
      d[i + 3] = Math.random() * 24;
    }
    g.putImageData(img, 0, 0);
    return c;
  }

  /* Smoked, reflective glass pane with an etched reticle at the impact. */
  function makeGlass(W, H, dpr, ix, iy) {
    var c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(W * dpr));
    c.height = Math.max(1, Math.round(H * dpr));
    var g = c.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    g.fillStyle = "#050505";
    g.fillRect(0, 0, W, H);

    /* black glass: soft graphite body with cream light pooling in it */
    var lg = g.createLinearGradient(0, 0, W, H);
    lg.addColorStop(0, "rgba(255, 253, 242, 0.13)");
    lg.addColorStop(0.26, "rgba(120, 114, 100, 0.12)");
    lg.addColorStop(0.52, "rgba(0, 0, 0, 0.0)");
    lg.addColorStop(0.78, "rgba(255, 253, 242, 0.045)");
    lg.addColorStop(1, "rgba(255, 253, 242, 0.10)");
    g.fillStyle = lg;
    g.fillRect(0, 0, W, H);

    function bloom(x, y, r, color) {
      var rg = g.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, color);
      rg.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = rg;
      g.fillRect(0, 0, W, H);
    }
    bloom(W * 0.18, Math.min(H * 0.3, 260), W * 0.8, "rgba(255, 253, 242, 0.09)");
    bloom(W * 0.9, Math.min(H, 1400) * 0.62, W * 0.75, "rgba(255, 253, 242, 0.055)");
    bloom(ix, iy, W * 0.55, "rgba(255, 253, 242, 0.12)");
    bloom(W * 0.1, H * 0.92, W * 0.7, "rgba(110, 104, 90, 0.10)");

    /* diagonal glints */
    g.save();
    g.translate(W * 0.5, Math.min(H * 0.42, 430));
    g.rotate(-0.52);
    var span = Math.max(W, H) * 1.7;
    var sg = g.createLinearGradient(-span, 0, span, 0);
    sg.addColorStop(0.0, "rgba(255,255,255,0)");
    sg.addColorStop(0.23, "rgba(255,255,255,0)");
    sg.addColorStop(0.275, "rgba(255,253,242,0.035)");
    sg.addColorStop(0.292, "rgba(255,253,242,0.13)");
    sg.addColorStop(0.31, "rgba(255,253,242,0.025)");
    sg.addColorStop(0.36, "rgba(255,253,242,0)");
    sg.addColorStop(0.46, "rgba(255,255,255,0)");
    sg.addColorStop(0.492, "rgba(255,253,242,0.10)");
    sg.addColorStop(0.506, "rgba(255,253,242,0.015)");
    sg.addColorStop(0.55, "rgba(255,255,255,0)");
    sg.addColorStop(0.67, "rgba(255,255,255,0)");
    sg.addColorStop(0.696, "rgba(255,253,242,0.075)");
    sg.addColorStop(0.712, "rgba(255,253,242,0.012)");
    sg.addColorStop(0.75, "rgba(255,255,255,0)");
    sg.addColorStop(1.0, "rgba(255,255,255,0)");
    g.fillStyle = sg;
    g.fillRect(-span, -span, span * 2, span * 2);
    g.restore();

    /* frosted grain */
    var noise = noiseTile();
    g.save();
    g.globalAlpha = 0.75;
    g.fillStyle = g.createPattern(noise, "repeat");
    g.fillRect(0, 0, W, H);
    g.restore();

    /* etched reticle around impact */
    g.save();
    g.strokeStyle = "rgba(255, 253, 242, 0.28)";
    g.lineWidth = 1;
    g.beginPath(); g.arc(ix, iy, 44, 0, TAU); g.stroke();
    g.beginPath(); g.arc(ix, iy, 86, 0, TAU); g.stroke();
    for (var k = 0; k < 4; k++) {
      var a = k * Math.PI / 2 + Math.PI / 4;
      g.beginPath();
      g.moveTo(ix + Math.cos(a) * 98, iy + Math.sin(a) * 98);
      g.lineTo(ix + Math.cos(a) * 112, iy + Math.sin(a) * 112);
      g.stroke();
    }
    /* etched microcopy */
    g.font = "600 10px 'JetBrains Mono', Consolas, monospace";
    g.fillStyle = "rgba(255, 253, 242, 0.42)";
    g.textBaseline = "top";
    g.fillText("P R O M P T E R  / /  S P E C  G L A S S", 20, 18);
    if (W > 560) {
      g.textAlign = "right";
      g.fillText("I M P A C T  R E A D Y", W - 20, 18);
    }
    /* inset rim + corner ticks */
    g.strokeStyle = "rgba(255, 253, 242, 0.12)";
    g.strokeRect(0.5, 0.5, W - 1, H - 1);
    g.strokeStyle = "rgba(255, 253, 242, 0.36)";
    g.beginPath();
    for (var cx = 0; cx < 2; cx++) {
      for (var cy = 0; cy < 2; cy++) {
        var x = cx ? W - 14 : 14, y = cy ? H - 14 : 14, dx = cx ? -1 : 1, dy = cy ? -1 : 1;
        g.moveTo(x + dx * 14, y); g.lineTo(x, y); g.lineTo(x, y + dy * 14);
      }
    }
    g.stroke();
    g.restore();
    return c;
  }

  /* Copy of the pane with the full fracture web baked in. */
  function crackedGlass(base, W, H, dpr, shards) {
    var c = document.createElement("canvas");
    c.width = base.width; c.height = base.height;
    var g = c.getContext("2d");
    g.drawImage(base, 0, 0);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.lineJoin = "round";
    /* layered lines fake the glow; shadowBlur on a full pane costs too much */
    strokeShards(g, shards);
    g.strokeStyle = "rgba(255, 253, 242, 0.16)";
    g.lineWidth = 5.5;
    g.stroke();
    g.strokeStyle = "rgba(255, 253, 242, 0.90)";
    g.lineWidth = 1.5;
    g.stroke();
    g.strokeStyle = "rgba(255, 255, 250, 0.94)";
    g.lineWidth = 0.7;
    g.stroke();
    return c;
  }

  /* Crop each shard out of the cracked pane into its own tiny bitmap. */
  function cutShards(shards, glass, W, H, dpr) {
    for (var i = 0; i < shards.length; i++) {
      var s = shards[i];
      var c = document.createElement("canvas");
      c.width = Math.max(1, Math.ceil(s.w * dpr));
      c.height = Math.max(1, Math.ceil(s.h * dpr));
      var g = c.getContext("2d");
      g.setTransform(dpr, 0, 0, dpr, -s.x * dpr, -s.y * dpr);
      g.beginPath();
      g.moveTo(s.poly[0][0], s.poly[0][1]);
      for (var k = 1; k < s.poly.length; k++) g.lineTo(s.poly[k][0], s.poly[k][1]);
      g.closePath();
      g.clip();
      g.drawImage(glass, 0, 0, W, H);
      s.tex = c;
    }
  }

  /* ---------- break physics (closed form, frame-rate independent) ---------- */

  var K_LIN = 1.55, GRAV = 2500, K_SPIN = 0.85, K_GROW = 1.1;

  function launch(shards, ix, iy, W, H) {
    for (var i = 0; i < shards.length; i++) {
      var s = shards[i];
      var dx = s.cx - ix, dy = s.cy - iy;
      var dist = Math.sqrt(dx * dx + dy * dy) || 1;
      var reach = clamp(dist / (Math.max(W, H) * 0.55), 0, 1);
      var ang = Math.atan2(dy, dx) + rand(-0.42, 0.42);
      var speed = rand(230, 520) * (0.58 + 0.6 * reach);
      s.vx = Math.cos(ang) * speed + rand(-50, 50);
      s.vy = Math.sin(ang) * speed * 0.82 - rand(30, 170);
      s.vr = rand(-1, 1) * (2.2 + 190 / Math.sqrt(s.area + 500));
      s.grow = rand(0.10, 0.42);
      s.delay = Math.min(0.05, dist / 2400) + rand(0, 0.012);
      s.fadeAt = rand(0.26, 0.46);
      s.fadeDur = rand(0.20, 0.32);
      s.edgePhase = rand(0, TAU);
    }
  }

  function makeDust(W, H, ix, iy) {
    var list = [], n = Math.round(clamp(W * H / 24000, 36, 96));
    for (var i = 0; i < n; i++) {
      var ang = rand(0, TAU), sp = rand(90, 780);
      list.push({
        x: ix + Math.cos(ang) * rand(0, 16), y: iy + Math.sin(ang) * rand(0, 16),
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp * 0.8 - rand(0, 130),
        size: rand(0.8, 3.1), rot: rand(0, TAU), vr: rand(-10, 10),
        delay: rand(0, 0.06), life: rand(0.3, 0.85),
        color: Math.random() < 0.58 ? "12,12,10" : (Math.random() < 0.55 ? "0,0,0" : "92,86,72")
      });
    }
    return list;
  }

  /* ---------- synthesized glass crack (WebAudio, no files) ---------- */

  var AUDIO = null;

  function glassSound() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!AUDIO) AUDIO = new AC();
      if (AUDIO.state === "suspended") AUDIO.resume();
      var ac = AUDIO, now = ac.currentTime + 0.012, hit = HOLD_MS / 1000;
      var master = ac.createGain();
      master.gain.value = 0.34;
      master.connect(ac.destination);

      var len = Math.floor(ac.sampleRate * 1.1);
      var buf = ac.createBuffer(1, len, ac.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

      function noise(at, dur, freq, q, gain, type) {
        var src = ac.createBufferSource(); src.buffer = buf;
        var f = ac.createBiquadFilter(); f.type = type || "bandpass";
        f.frequency.value = freq; f.Q.value = q || 1;
        var g = ac.createGain();
        g.gain.setValueAtTime(0.0001, now + at);
        g.gain.exponentialRampToValueAtTime(gain, now + at + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, now + at + dur);
        src.connect(f); f.connect(g); g.connect(master);
        src.start(now + at); src.stop(now + at + dur + 0.03);
      }
      function ping(at, f0, f1, dur, gain, type) {
        var o = ac.createOscillator(); o.type = type || "triangle";
        o.frequency.setValueAtTime(f0, now + at);
        o.frequency.exponentialRampToValueAtTime(Math.max(40, f1), now + at + dur);
        var g = ac.createGain();
        g.gain.setValueAtTime(0.0001, now + at);
        g.gain.exponentialRampToValueAtTime(gain, now + at + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, now + at + dur);
        o.connect(g); g.connect(master);
        o.start(now + at); o.stop(now + at + dur + 0.03);
      }

      /* hairline crack as the web races out */
      noise(0, 0.085, 2800, 0.7, 0.30, "highpass");
      ping(0, 2600, 1100, 0.07, 0.07, "triangle");
      noise(0.03, 0.10, 4200, 0.8, 0.14, "highpass");

      /* the pane lets go */
      noise(hit, 0.11, 2200, 0.7, 0.55, "highpass");
      noise(hit, 0.20, 420, 1.6, 0.26, "bandpass");
      ping(hit, 2300, 520, 0.12, 0.16, "triangle");
      for (var k = 0; k < 15; k++) {
        var at = hit + 0.008 + Math.pow(Math.random(), 1.35) * 0.40;
        var f = 1900 + Math.random() * 5400;
        ping(at, f, f * rand(0.9, 1.03), 0.05 + Math.random() * 0.16, 0.016 + Math.random() * 0.036, Math.random() < 0.35 ? "sine" : "triangle");
        if (Math.random() < 0.55) noise(at, 0.03 + Math.random() * 0.05, 4200 + Math.random() * 4600, 4, 0.05 + Math.random() * 0.07, "bandpass");
      }
      noise(hit + 0.02, 0.62, 5600, 0.5, 0.085, "highpass");
      setTimeout(function () { try { master.disconnect(); } catch (e) {} }, 1700);
    } catch (e) {}
  }

  /* ---------- playback ---------- */

  function play(canvas, opts) {
    opts = opts || {};
    if (!canvas || !canvas.getContext) return null;
    var W = window.innerWidth || document.documentElement.clientWidth || 0;
    var H = window.innerHeight || document.documentElement.clientHeight || 0;
    if (W < 24 || H < 24) return null;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (W * H * dpr * dpr > 7.2e6) dpr = Math.max(1, Math.sqrt(7.2e6 / (W * H)));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    canvas.style.opacity = "1";
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;

    /* The fracture starts exactly where the user clicked COMPILE (viewport
       coords), so the web races outward from the button. Clamp for edges. */
    var edge = 18;
    var ox = typeof opts.x === "number" && isFinite(opts.x) ? opts.x : W * 0.5;
    var oy = typeof opts.y === "number" && isFinite(opts.y) ? opts.y : H * 0.55;
    var ix = clamp(ox, edge, Math.max(edge, W - edge));
    var iy = clamp(oy, edge, Math.max(edge, H - edge));

    var geo = buildShards(W, H, ix, iy);
    var shards = geo.list;
    if (!shards.length) { canvas.style.opacity = "0"; return null; }

    var base = makeGlass(W, H, dpr, ix, iy);
    var glass = crackedGlass(base, W, H, dpr, shards);
    cutShards(shards, glass, W, H, dpr);
    launch(shards, ix, iy, W, H);
    var dust = makeDust(W, H, ix, iy);
    var maxR = geo.maxR;

    var t0 = performance.now();
    var raf = 0, holdTimer = 0, endTimer = 0, cancelled = false, ended = false, broken = false;

    function resetSurface() {
      try {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      } catch (e) {}
      canvas.style.opacity = "0";
    }

    function release() {
      for (var i = 0; i < shards.length; i++) { shards[i].tex = shards[i].local = shards[i].rel = null; }
      base = glass = null;
    }

    function markBreak() {
      if (broken || cancelled || ended) return;
      broken = true;
      if (opts.onBreak) { try { opts.onBreak(); } catch (e) {} }
    }

    function finish() {
      if (ended) return;
      ended = true;
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(holdTimer);
      clearTimeout(endTimer);
      resetSurface();
      release();
      if (opts.onDone) { try { opts.onDone(); } catch (e) {} }
    }

    function cancel() {
      if (ended) return;
      cancelled = true; ended = true;
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(holdTimer);
      clearTimeout(endTimer);
      resetSurface();
      release();
    }

    /* intact pane: cracks grow inside a circle racing out from the impact */
    function drawHold(el) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(base, 0, 0, W, H);

      var prog = easeOut((el - 8) / (HOLD_MS - 30));
      var R = 9 + prog * (maxR + 24);
      if (prog > 0) {
        ctx.save();
        ctx.beginPath(); ctx.arc(ix, iy, R, 0, TAU); ctx.clip();
        ctx.drawImage(glass, 0, 0, W, H);
        ctx.restore();
      }

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      if (prog > 0) {
        ctx.strokeStyle = "rgba(255, 253, 242, " + (0.38 * (1 - prog * 0.7)).toFixed(3) + ")";
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(ix, iy, R, 0, TAU); ctx.stroke();
      }
      var hit = Math.min(1, el / 60);
      var gr = ctx.createRadialGradient(ix, iy, 0, ix, iy, 150);
      gr.addColorStop(0, "rgba(255,253,242," + (0.94 * hit * (1 - 0.3 * prog)).toFixed(3) + ")");
      gr.addColorStop(0.2, "rgba(226,218,198," + (0.40 * hit).toFixed(3) + ")");
      gr.addColorStop(1, "rgba(255,253,242,0)");
      ctx.fillStyle = gr;
      ctx.fillRect(ix - 150, iy - 150, 300, 300);
      ctx.strokeStyle = "rgba(255,253,242, " + (0.6 * hit).toFixed(3) + ")";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (var k = 0; k < 6; k++) {
        var a = k * Math.PI / 3 + 0.35;
        var len = 26 + (k % 2) * 22 + prog * 52;
        ctx.moveTo(ix + Math.cos(a) * 8, iy + Math.sin(a) * 8);
        ctx.lineTo(ix + Math.cos(a) * len, iy + Math.sin(a) * len);
      }
      ctx.stroke();
      ctx.restore();
    }

    /* the pane lets go: each shard flies with drag + gravity and fades */
    function drawBreak(T) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);

      for (var i = 0; i < shards.length; i++) {
        var s = shards[i];
        var age = T - s.delay;
        var alpha = 1, dx = 0, dy = 0, rot = 0, sc = 1;
        if (age > 0) {
          if (age > s.fadeAt + s.fadeDur) continue;
          var e = Math.exp(-K_LIN * age), f = (1 - e) / K_LIN;
          dx = s.vx * f;
          dy = (s.vy - GRAV / K_LIN) * f + (GRAV / K_LIN) * age;
          rot = s.vr * (1 - Math.exp(-K_SPIN * age)) / K_SPIN;
          sc = 1 + s.grow * (1 - Math.exp(-K_GROW * age)) / K_GROW;
          alpha = 1 - smooth((age - s.fadeAt) / s.fadeDur);
          if (alpha <= 0.01) continue;
        }
        var sheen = 0.5 + 0.5 * Math.sin(s.edgePhase + T * 4.2);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(s.cx + dx, s.cy + dy);
        ctx.rotate(rot);
        ctx.scale(sc, sc);
        ctx.drawImage(s.tex, -(s.cx - s.x), -(s.cy - s.y), s.w, s.h);
        ctx.beginPath();
        ctx.moveTo(s.rel[0][0], s.rel[0][1]);
        for (var k = 1; k < s.rel.length; k++) ctx.lineTo(s.rel[k][0], s.rel[k][1]);
        ctx.closePath();
        ctx.lineJoin = "round";
        ctx.strokeStyle = "rgba(255, 253, 242, " + (0.5 + 0.4 * sheen).toFixed(3) + ")";
        ctx.lineWidth = 1.1 / sc;
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      if (T < 0.24) {
        var fa = Math.pow(1 - T / 0.24, 2.2);
        var fr = 90 + easeOut(T / 0.24) * Math.max(W, 520) * 0.52;
        var fg = ctx.createRadialGradient(ix, iy, 0, ix, iy, fr);
        fg.addColorStop(0, "rgba(255,253,242," + (0.92 * fa).toFixed(3) + ")");
        fg.addColorStop(0.3, "rgba(226,216,192," + (0.36 * fa).toFixed(3) + ")");
        fg.addColorStop(1, "rgba(255,253,242,0)");
        ctx.fillStyle = fg;
        ctx.fillRect(ix - fr, iy - fr, fr * 2, fr * 2);
      }
      if (T < 0.075) {
        ctx.fillStyle = "rgba(255, 253, 242, " + (0.26 * (1 - T / 0.075)).toFixed(3) + ")";
        ctx.fillRect(0, 0, W, H);
      }
      if (T < 0.42) {
        var rp = T / 0.42, rr = 22 + easeOut(rp) * Math.max(W, H) * 0.58;
        ctx.strokeStyle = "rgba(255, 253, 242, " + (0.42 * Math.pow(1 - rp, 1.8)).toFixed(3) + ")";
        ctx.lineWidth = 1 + 2.4 * (1 - rp);
        ctx.beginPath(); ctx.arc(ix, iy, rr, 0, TAU); ctx.stroke();
      }
      for (var d = 0; d < dust.length; d++) {
        var p = dust[d], a2 = T - p.delay;
        if (a2 <= 0 || a2 >= p.life) continue;
        var kd = 2.4, ed = Math.exp(-kd * a2), fd = (1 - ed) / kd;
        var x = p.x + p.vx * fd;
        var y = p.y + (p.vy - 1400 / kd) * fd + (1400 / kd) * a2;
        var da = (1 - smooth(a2 / p.life)) * 0.9;
        ctx.save();
        ctx.globalAlpha = da;
        ctx.translate(x, y);
        ctx.rotate(p.rot + p.vr * a2);
        ctx.fillStyle = "rgb(" + p.color + ")";
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.9, p.size * 0.7);
        ctx.lineTo(-p.size * 0.9, p.size * 0.6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }

    function frame(now) {
      if (cancelled || ended) return;
      var el = Math.max(0, now - t0);
      if (el < HOLD_MS) {
        drawHold(el);
      } else {
        markBreak();
        var T = (el - HOLD_MS) / 1000;
        if (T >= TAIL_MS / 1000) { finish(); return; }
        drawBreak(T);
      }
      raf = requestAnimationFrame(frame);
    }

    /* paint the intact pane synchronously so the caller can swap the DOM under it */
    drawHold(0);
    if (opts.sound) glassSound();
    holdTimer = setTimeout(markBreak, HOLD_MS);
    /* safety net: background tabs throttle rAF, so never leave glass hanging */
    endTimer = setTimeout(finish, HOLD_MS + TAIL_MS + 140);
    raf = requestAnimationFrame(frame);
    return { cancel: cancel };
  }

  window.PrompterShatter = { play: play };
})();
