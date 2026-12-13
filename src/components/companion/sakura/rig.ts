
/* eslint-disable */
// @ts-nocheck
/* Sakura rig physics, ported from the "Sakura Scene Options" artifact. Returns a cleanup function. */
export function initSakuraRig(): () => void {
  "use strict";
  var dead = false, io = null;
  var NS = "http://www.w3.org/2000/svg";
  var root = document.getElementById("sakura-rig");
  if (!root) return function () {};

  /* ---------- EDIT HERE: the badges, left to right ---------- */
  var ITEMS = [
    { name: "Cursor",      logo: "/companion/sakura/logos/cursor.svg",      url: "" },
    { name: "Pi",          logo: "/companion/sakura/logos/pi.svg",          url: "" },
    { name: "Claude Code", logo: "/companion/sakura/logos/claude-code.svg", url: "" },
    { name: "Grok Build",        logo: "/companion/sakura/logos/grok.svg",        url: "" },
    { name: "Oh My Pi",    logo: "/companion/sakura/logos/oh-my-pi.svg",    url: "" },
    { name: "Sparx",       logo: "/companion/sakura/logos/sparx.svg",       url: "" },
    { name: "OpenCode",    logo: "/icons/localai/opencode.png",    url: "" },
    { name: "Codex",       logo: "/companion/sakura/logos/codex.svg",       url: "" }
  ];
  /* ---------------------------------------------------------- */

  var RIG = {"s": 1.6, "tx": 72, "ty": -102, "px": 1185, "py": 330};            // branch placement (from build)
  // Anchor points on the branch, string lengths. Spread a little tighter to the left so Codex
  // hangs fully on screen; lengths keep each badge at its original height.
  var SLOTS = [
    {"lx": 83.12, "ly": 193.75, "len": 208, "order": 7},
    {"lx": 158, "ly": 229.0, "len": 342, "order": 6},
    {"lx": 233, "ly": 242.66, "len": 200, "order": 5},
    {"lx": 308, "ly": 248.0, "len": 351, "order": 4},
    {"lx": 383, "ly": 225.67, "len": 247, "order": 3},
    {"lx": 458, "ly": 214.33, "len": 435, "order": 2},
    {"lx": 532, "ly": 213.33, "len": 317, "order": 1},
    {"lx": 604, "ly": 235.0, "len": 172, "order": 0}
  ];
  var INTRO_END = 2.71;

  var R = 54;                   // badge radius
  var SEG = 8;                 // rope segments
  var GRAV = 900;              // px/s^2
  var motion = matchMedia("(prefers-reduced-motion: reduce)");
  var reduce = motion.matches;

  var rigEl = document.getElementById("rig");
  var tree = document.getElementById("tree");
  var stringsEl = document.getElementById("strings");
  var badgesEl = document.getElementById("badges");
  var shadowsEl = document.getElementById("shadows");
  var shedEl = document.getElementById("shed");
  var atmoEl = document.getElementById("atmo");
  var pollenEl = document.getElementById("pollen");
  function fx(n) { return root.classList.contains("fx-" + n); }

  // ---- branch: damped torsion spring around the trunk ----
  var br = { th: 0, w: 0, K: 4.6, C: 0.55, tau: 0 };
  var cosT = 1, sinT = 0;
  function anchorOf(s) {
    var bx = RIG.tx + RIG.s * s.lx, by = RIG.ty + RIG.s * s.ly;
    var dx = bx - RIG.px, dy = by - RIG.py;
    return [RIG.px + dx * cosT - dy * sinT, RIG.py + dx * sinT + dy * cosT];
  }

  // ---- build ropes + badges ----
  var ropes = [];
  ITEMS.forEach(function (it, i) {
    var s = SLOTS[i]; if (!s) return;
    var path = document.createElementNS(NS, "path");
    path.setAttribute("class", "thread");
    stringsEl.appendChild(path);
    var leaves = [];
    for (var lf = 0; lf < 4; lf++) {
      var leaf = document.createElementNS(NS, "path");
      leaf.setAttribute("class", "leaf");
      leaf.setAttribute("d", "M0,0 C2.5,-3.6 8,-4.2 12,0 C8,4.2 2.5,3.6 0,0Z");
      stringsEl.appendChild(leaf); leaves.push(leaf);
    }
    var knot = document.createElementNS(NS, "circle");
    knot.setAttribute("r", "2.2"); knot.setAttribute("class", "knot");
    stringsEl.appendChild(knot);

    var g = document.createElementNS(NS, "g");
    g.setAttribute("class", "badge"); g.style.opacity = 0;
    // Scale only the shell on hover and drag so small logos and labels stay sharp.
    g.innerHTML =
      '<g class="b-in">' +
      '<circle class="b-glow" cy="8" r="72"/>' +
      '<circle class="b-ripple" r="' + R + '"/>' +
      '<circle class="b-face" r="' + R + '"/>' +
      '<ellipse class="b-shine" cx="-15" cy="-30" rx="21" ry="8" transform="rotate(-22 -15 -30)"/>' +
      '</g>' +
      '<circle class="b-loop" cy="' + (-R) + '" r="3"/>' +
      '<g class="b-mark" transform="translate(0,-12)">' +
      '<text class="b-mono" y="7">' + it.name.charAt(0) + '</text>' +
      '<image class="b-logo" x="-16" y="-16" width="32" height="32" preserveAspectRatio="xMidYMid meet"/>' +
      '</g>' +
      '<text class="b-name" y="28">' + it.name + '</text>';
    badgesEl.appendChild(g);
    var img = g.querySelector(".b-logo"), mono = g.querySelector(".b-mono");
    img.addEventListener("load", function () { mono.style.display = "none"; });
    img.addEventListener("error", function () { img.style.display = "none"; mono.style.display = ""; });
    if (it.logo) img.setAttribute("href", it.logo); else img.style.display = "none";
    g.setAttribute("role", it.url ? "link" : "img");
    g.setAttribute("aria-label", it.name);

    var sh = document.createElementNS(NS, "ellipse");
    sh.setAttribute("class", "b-shadow"); sh.setAttribute("rx", R * 1.02); sh.setAttribute("ry", R * 0.98);
    shadowsEl.appendChild(sh);
    var n = SEG + 1, P = new Float32Array(n * 4); // x,y,px,py
    var rope = {
      i: i, s: s, L: s.len, cur: 0, path: path, knot: knot, g: g, P: P, n: n,
      start: INTRO_END + 0.15 + s.order * 0.14, started: false, dur: 0.75 + s.len / 650,
      rot: 0, scale: 0.4, drag: false, url: it.url, leaves: leaves, sh: sh, cd: 0
    };
    ropes.push(rope);
    g.addEventListener("pointerdown", function (e) {
      startDrag(rope, e);
    });
  });

  function placeCollapsed(r) {
    r.started = false;
    var a = anchorOf(r.s), P = r.P;
    for (var k = 0; k < r.n; k++) { P[k*4] = P[k*4+2] = a[0]; P[k*4+1] = P[k*4+3] = a[1] + k * 0.01; }
  }
  ropes.forEach(placeCollapsed);

  // ---- petals shaken loose by interaction (small pool, reused) ----
  var parts = [];
  for (var pi = 0; pi < 26; pi++) {
    var u = document.createElementNS(NS, "use");
    u.setAttribute("href", "#petal"); u.style.opacity = 0; shedEl.appendChild(u);
    parts.push({ el: u, life: 0 });
  }
  function shed(x, y, count, kick) {
    if (!fx("shed") || reduce) return;
    for (var c = 0; c < count; c++) {
      var q = null; for (var j = 0; j < parts.length; j++) if (parts[j].life <= 0) { q = parts[j]; break; }
      if (!q) return;
      q.x = x + (Math.random() - 0.5) * 30; q.y = y + (Math.random() - 0.5) * 12;
      q.vx = -20 - Math.random() * 50 + (kick || 0) * (Math.random() - 0.3);
      q.vy = -10 + Math.random() * 30; q.r = Math.random() * 360; q.vr = (Math.random() - 0.5) * 240;
      q.s = 1.1 + Math.random() * 0.6; q.max = q.life = 2.6 + Math.random() * 1.6; q.ph = Math.random() * 6;
    }
  }
  function updateParts(dt) {
    for (var j = 0; j < parts.length; j++) {
      var q = parts[j]; if (q.life <= 0) continue;
      q.life -= dt; q.ph += dt * 3;
      q.vy += 70 * dt; q.vy *= 0.985; q.vx *= 0.99;
      q.x += (q.vx + Math.sin(q.ph) * 18) * dt; q.y += q.vy * dt; q.r += q.vr * dt;
      var k = q.life / q.max, op = k < 0.3 ? k / 0.3 : (k > 0.92 ? (1 - k) / 0.08 : 1);
      var flip = 0.35 + 0.65 * Math.abs(Math.cos(q.ph * 0.8));
      q.el.style.opacity = q.life > 0 ? (op * 0.95).toFixed(2) : 0;
      q.el.setAttribute("transform", "translate(" + q.x.toFixed(1) + " " + q.y.toFixed(1) + ") rotate(" + q.r.toFixed(0) + ") scale(" + (q.s * flip).toFixed(2) + " " + q.s.toFixed(2) + ")");
    }
  }

  // ---- pointer ----
  var ptr = { x: -9999, y: -9999, vx: 0, vy: 0, t: 0, inside: false };
  var dragRope = null, downAt = null;
  function toLocal(e) {
    var m = root.getScreenCTM(); if (!m) return [0, 0];
    var p = root.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    p = p.matrixTransform(m.inverse()); return [p.x, p.y];
  }
  root.addEventListener("pointermove", function (e) {
    if (reduce || (e.pointerType === "touch" && !dragRope)) return;
    var q = toLocal(e), now = performance.now();
    var dt = Math.max(8, now - ptr.t) / 1000;
    if (ptr.inside) { ptr.vx = (q[0] - ptr.x) / dt; ptr.vy = (q[1] - ptr.y) / dt; }
    ptr.x = q[0]; ptr.y = q[1]; ptr.t = now; ptr.inside = true;
  });
  root.addEventListener("pointerleave", function () { ptr.inside = false; ptr.vx = ptr.vy = 0; });
  function startDrag(r, e) {
    if (reduce || dragRope || r.cur < r.L * 0.9) return;
    e.preventDefault();
    dragRope = r; r.drag = true; r.g.classList.add("grab");
    downAt = { x: e.clientX, y: e.clientY, t: performance.now() };
    try { root.setPointerCapture(e.pointerId); } catch (_) {}
    var q = toLocal(e); ptr.x = q[0]; ptr.y = q[1]; ptr.inside = true;
    var a0 = anchorOf(r.s); shed(a0[0], a0[1], 2, 0);
  }
  function endDrag(e) {
    if (!dragRope) return;
    var r = dragRope; r.drag = false;
    var e4 = (r.n - 1) * 4, P = r.P;
    var flick = Math.hypot(P[e4] - P[e4+2], P[e4+1] - P[e4+3]);
    if (flick > 2.5) { var a1 = anchorOf(r.s); shed(a1[0], a1[1], Math.min(4, 1 + (flick / 4) | 0), 60); } P[e4+2] += (P[e4] - P[e4+2]) * 0.6; P[e4+3] += (P[e4+1] - P[e4+3]) * 0.6; r.g.classList.remove("grab"); dragRope = null;
    br.tau = 0;
    if (r.url && downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 6 &&
        performance.now() - downAt.t < 350) window.open(r.url, "_blank", "noopener");
  }
  root.addEventListener("pointerup", endDrag);
  root.addEventListener("pointercancel", endDrag);

  // tap the branch: it jolts, threads whip (petal burst is SMIL on #tree)
  tree.addEventListener("pointerdown", function (e) {
    if (reduce) return;
    var q = toLocal(e);
    br.w += (q[0] < RIG.px - 300 ? -1 : 1) * (reduce ? 0.02 : 0.06);
    for (var k = 0; k < 3; k++) { var rr = ropes[(Math.random() * ropes.length) | 0], an = anchorOf(rr.s); shed(an[0], an[1], 1, 40); }
  });

  // ---- sim ----
  function smil() { try { return root.getCurrentTime(); } catch (_) { return performance.now() / 1000; } }
  function easeOutBack(x) { var c1 = 1.15, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
  var windAmp = reduce ? 0 : 1;

  function step(dt, t) {
    // branch
    var W = windAmp * 0.032 * (Math.sin(t * 0.71) + 0.55 * Math.sin(t * 1.93 + 1.3) + 0.25 * Math.sin(t * 3.7 + 2.1));
    br.w += (-br.K * br.th - br.C * br.w + W + br.tau) * dt;
    br.th += br.w * dt;
    if (br.th > 0.06) { br.th = 0.06; br.w *= -0.3; } if (br.th < -0.06) { br.th = -0.06; br.w *= -0.3; }
    cosT = Math.cos(br.th); sinT = Math.sin(br.th);
    br.tau = 0;

    for (var ri = 0; ri < ropes.length; ri++) {
      var r = ropes[ri], P = r.P, n = r.n, a = anchorOf(r.s);
      var p = (t - r.start) / r.dur;
      if (p <= 0) continue;
      r.cur = p >= 1 ? r.L : r.L * easeOutBack(Math.min(1, p));
      var rest = Math.max(0.5, r.cur / SEG);
      if (!r.started) {            // lay the thread straight down so it unspools cleanly
        r.started = true;
        for (var q = 0; q < n; q++) { P[q*4] = P[q*4+2] = a[0]; P[q*4+1] = P[q*4+3] = a[1] + q * rest; }
      }

      var wx = windAmp * (12 * Math.sin(t * 0.6 + ri * 1.1) + 5 * Math.sin(t * 1.4 + ri * 2.3));
      var dt2 = dt * dt;
      for (var k = 1; k < n; k++) {
        var o = k * 4, x = P[o], y = P[o+1];
        var vx = (x - P[o+2]) * 0.984, vy = (y - P[o+3]) * 0.984;
        P[o+2] = x; P[o+3] = y;
        var ax = (k === n - 1 ? wx : wx * 0.25);
        P[o] = x + vx + ax * dt2; P[o+1] = y + vy + GRAV * dt2;
      }
      P[0] = a[0]; P[1] = a[1];

      if (r.drag) {
        var tx = ptr.x, ty = ptr.y - 2, ddx = tx - a[0], ddy = ty - a[1], dd = Math.hypot(ddx, ddy) || 1;
        var lim = r.L * 1.02, excess = dd - lim;
        if (excess > 0) {
          var f = Math.min(excess, 150) * 2.4e-6, rx = a[0] - RIG.px, ry = a[1] - RIG.py;
          br.tau += (rx * (ddy / dd) - ry * (ddx / dd)) * f;
          tx = a[0] + ddx / dd * lim; ty = a[1] + ddy / dd * lim;
        }
        var e = (n - 1) * 4; P[e] += (tx - P[e]) * 0.18; P[e+1] += (ty - P[e+1]) * 0.18;
      }

      if (p >= 1) {
        var ee = (n - 1) * 4, rx2 = a[0] - RIG.px, ry2 = a[1] - RIG.py;
        var dpx = Math.max(-200, Math.min(200, P[ee] - a[0])), dpy = Math.max(-200, Math.min(200, P[ee+1] - (a[1] + r.L)));
        br.tau += (r.drag ? 1.6e-6 : 0.5e-6) * (rx2 * dpy - ry2 * dpx);
      }
      for (var it = 0; it < 7; it++) {
        for (var k2 = 0; k2 < SEG; k2++) {
          var i0 = k2 * 4, i1 = i0 + 4;
          var dx = P[i1] - P[i0], dy = P[i1+1] - P[i0+1], d = Math.sqrt(dx*dx + dy*dy) || 1e-4;
          var w0 = k2 === 0 ? 0 : 1, w1 = (k2 + 1 === SEG) ? (r.drag ? 0.05 : 0.22) : 1;
          var diff = (d - rest) / (d * (w0 + w1));
          P[i0] += dx * diff * w0; P[i0+1] += dy * diff * w0;
          P[i1] -= dx * diff * w1; P[i1+1] -= dy * diff * w1;
        }
      }
    }

    // badges keep personal space
    for (var i = 0; i < ropes.length; i++) for (var j = i + 1; j < ropes.length; j++) {
      var A = ropes[i], B = ropes[j]; if (A.cur < 1 || B.cur < 1) continue;
      var ea = (A.n - 1) * 4, eb = (B.n - 1) * 4;
      var cx = B.P[eb] - A.P[ea], cy = B.P[eb+1] - A.P[ea+1], cd = Math.hypot(cx, cy), min = R * 2 + 6;
      if (cd > 0 && cd < min) {
        var push = (min - cd) / cd * 0.5;
        if (!A.drag) { A.P[ea] -= cx * push; A.P[ea+1] -= cy * push; }
        if (!B.drag) { B.P[eb] += cx * push; B.P[eb+1] += cy * push; }
      }
    }
  }

  function brush(dt) {
    if (!ptr.inside || dragRope) return;
    var sp = Math.hypot(ptr.vx, ptr.vy); if (sp < 60) return;
    var mvx = Math.max(-700, Math.min(700, ptr.vx)) * dt, mvy = Math.max(-700, Math.min(700, ptr.vy)) * dt;
    for (var i = 0; i < ropes.length; i++) {
      var r = ropes[i]; if (r.cur < r.L * 0.9) continue;
      var P = r.P;
      for (var k = 2; k < r.n; k++) {
        var o = k * 4, rad = k === r.n - 1 ? R + 14 : 30;
        var bx = P[o], by = P[o+1] + (k === r.n - 1 ? R : 0);
        var d = Math.hypot(ptr.x - bx, ptr.y - by);
        if (d < rad) { var f = (1 - d / rad) * (k === r.n - 1 ? 0.07 : 0.12); P[o] += mvx * f; P[o+1] += mvy * f * 0.6;
          if (k === r.n - 1 && sp > 900 && r.cd <= 0) { var a2 = anchorOf(r.s); shed(a2[0], a2[1], 1, 30); r.cd = 1.2; } }
      }
    }
  }

  var par = { x: 0, y: 0 }, lastR = 0;
  function render(t) {
    var nowR = performance.now(), rdt = lastR ? Math.min(0.05, (nowR - lastR) / 1000) : 0.016; lastR = nowR;
    updateParts(rdt);
    for (var c2 = 0; c2 < ropes.length; c2++) if (ropes[c2].cd > 0) ropes[c2].cd -= rdt;
    var tx = 0, ty = 0;
    if (fx("parallax") && ptr.inside && !reduce) { tx = -(ptr.x - 600) / 600 * 16; ty = -(ptr.y - 440) / 440 * 9; }
    par.x += (tx - par.x) * 0.06; par.y += (ty - par.y) * 0.06;
    if (atmoEl) atmoEl.setAttribute("transform", "translate(" + par.x.toFixed(2) + " " + par.y.toFixed(2) + ")");
    if (pollenEl) pollenEl.setAttribute("transform", "translate(" + (par.x * 1.8).toFixed(2) + " " + (par.y * 1.8).toFixed(2) + ")");
    var shOn = fx("shadow");
    var angle = (br.th * 57.29578).toFixed(3);
    rigEl.setAttribute("transform", "rotate(" + angle + " " + RIG.px + " " + RIG.py + ")");
    for (var i = 0; i < ropes.length; i++) {
      var r = ropes[i], P = r.P, n = r.n, p = (t - r.start) / r.dur;
      if (p <= 0 && r.hidden) continue;
      r.hidden = p <= 0;
      if (p <= 0) { r.path.setAttribute("d", ""); r.g.style.opacity = 0; r.knot.style.opacity = 0; r.sh.style.opacity = 0;
        for (var z = 0; z < 4; z++) r.leaves[z].setAttribute("transform", "scale(0)"); continue; }
      var d = "M" + P[0].toFixed(1) + " " + P[1].toFixed(1);
      for (var k = 1; k < n - 1; k++) {
        var o = k * 4, mx = (P[o] + P[o+4]) / 2, my = (P[o+1] + P[o+5]) / 2;
        d += "Q" + P[o].toFixed(1) + " " + P[o+1].toFixed(1) + " " + mx.toFixed(1) + " " + my.toFixed(1);
      }
      var e = (n - 1) * 4;
      d += "L" + P[e].toFixed(1) + " " + P[e+1].toFixed(1);
      r.path.setAttribute("d", d);
      var lg = Math.min(1, p * 1.3);
      for (var z = 0; z < 4; z++) {                     // tiny leaves along the stem (vine style)
        var nk = 1 + z * 2, ok = nk * 4, a1 = Math.atan2(P[ok+5] - P[ok+1], P[ok+4] - P[ok]) * 57.29578;
        var side = z % 2 ? 1 : -1, ls = lg * (1.05 + 0.12 * z);
        r.leaves[z].setAttribute("transform", "translate(" + P[ok].toFixed(1) + " " + P[ok+1].toFixed(1) + ") rotate(" + (a1 + side * 58).toFixed(1) + ") scale(" + ls.toFixed(2) + ")");
      }
      r.knot.setAttribute("cx", P[0].toFixed(1)); r.knot.setAttribute("cy", P[1].toFixed(1)); r.knot.style.opacity = 1;

      var dx = P[e] - P[e-4], dy = P[e+1] - P[e-3], dl = Math.hypot(dx, dy) || 1;
      var ux = dx / dl, uy = dy / dl;
      var target = -Math.atan2(ux, uy) * 57.29578 * 0.6;
      if (p < 1) target = Math.max(-25, Math.min(25, target));
      r.rot += (target - r.rot) * 0.1;
      var sp = Math.min(1, p * 1.6), sc = sp >= 1 ? 1 : 0.45 + 0.55 * easeOutBack(sp);
      var ar = r.rot / 57.29578;          // loop is always exactly where the string ends
      var cx = P[e] - R * sc * Math.sin(ar), cy = P[e+1] + R * sc * Math.cos(ar);
      r.g.setAttribute("transform", "translate(" + cx.toFixed(1) + " " + cy.toFixed(1) + ") rotate(" + r.rot.toFixed(2) + ") scale(" + sc.toFixed(3) + ")");
      r.g.style.opacity = Math.min(1, p * 4);
      if (shOn) {           // soft shadow on the "wall" behind, offset by depth, trailing the swing
        var swing = (cx - P[0]) * 0.08;
        r.sh.setAttribute("cx", (cx + 16 + swing).toFixed(1)); r.sh.setAttribute("cy", (cy + 24).toFixed(1));
        r.sh.setAttribute("transform", "rotate(" + (r.rot * 0.5).toFixed(1) + " " + (cx + 16).toFixed(1) + " " + (cy + 24).toFixed(1) + ")");
        r.sh.style.opacity = (Math.min(1, p * 2) * sc).toFixed(2);
      } else r.sh.style.opacity = 0;
    }
  }

  // ---- loop: fixed substeps, paused when hidden/off-screen ----
  var visible = true, last = 0, acc = 0, H = 1 / 120;
  var frameId = 0;
  function syncPlayback() {
    last = lastR = acc = 0;
    cancelAnimationFrame(frameId);
    frameId = 0;
    if (reduce || !visible || document.hidden) {
      root.pauseAnimations();
      if (reduce) {
        root.setCurrentTime(INTRO_END + 3);
        windAmp = br.th = br.w = br.tau = 0;
        ropes.forEach(function (r) { r.rot = 0; placeCollapsed(r); });
        step(H, smil());
        render(smil());
      }
      return;
    }
    root.unpauseAnimations();
    req();
  }
  function onMotion() {
    reduce = motion.matches;
    windAmp = reduce ? 0 : 1;
    syncPlayback();
  }
  if ("IntersectionObserver" in window) {
    visible = false;
    io = new IntersectionObserver(function ([entry]) {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    io.observe(root);
  }
  function req() { frameId = requestAnimationFrame(frame); }
  function frame(now) {
    if (dead) return;
    if (!visible || document.hidden || reduce) return;
    var t = smil();
    var dt = last ? Math.min(0.05, (now - last) / 1000) : H; last = now;
    acc += dt; var steps = 0;
    brush(H);
    while (acc >= H && steps < 6) {
      acc -= H;
      step(H, t - acc);
      steps++;
    }
    ptr.vx *= 0.55; ptr.vy *= 0.55;
    if (steps) render(t);
    req();
  }
  document.addEventListener("visibilitychange", syncPlayback);
  motion.addEventListener("change", onMotion);
  syncPlayback();
  return function () {
    dead = true;
    cancelAnimationFrame(frameId);
    motion.removeEventListener("change", onMotion);
    document.removeEventListener("visibilitychange", syncPlayback);
    if (io) io.disconnect();
  };
}
