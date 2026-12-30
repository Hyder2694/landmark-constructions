// Animated hero: a Hyderabad apartment building going up, floor by floor.
(() => {
  const cv = document.getElementById('build'); if (!cv) return;
  const g = cv.getContext('2d'), LOOP = 27, N = 7, BW = 360, FH = 58, BAY = BW / 4;
  let W = 0, H = 0;
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const ph = (t, s, d) => { const x = cl((t - s) / d); return x * x * (3 - 2 * x); };
  const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k))})`; };
  const rnd = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  const R = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const L = (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  const O = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };

  function sky(k, gy) {
    const s = g.createLinearGradient(0, 0, 0, gy);
    s.addColorStop(0, mix('#2f6397', '#07182f', k)); s.addColorStop(.55, mix('#86aecb', '#33466f', k)); s.addColorStop(1, mix('#f6d9a4', '#dd8a4c', k));
    g.fillStyle = s; g.fillRect(0, 0, W, gy + 2);
  }
  function skyline(k, gy, sc) {
    const c = mix('#9fb6c6', '#3d4767', k);
    for (let i = 0, x = -10; x < W; i++) { const w = (26 + rnd(i) * 46) * sc, h = (40 + rnd(i + 50) * 125) * sc; R(c, x, gy - h, w, h);
      if (k > .1) for (let j = 0; j < 7; j++) if (rnd(i * 9 + j) > .45) R(`rgba(255,208,130,${.55 * k})`, x + w * (.15 + .6 * rnd(i + j * 3)), gy - h * (.15 + .75 * rnd(i * 2 + j)), 2.4 * sc, 3.4 * sc);
      x += w + rnd(i + 9) * 16 * sc; }
  }
  function charminar(k, x, gy, s) {
    g.save(); g.translate(x, gy); g.scale(s, s); const c = mix('#b99f82', '#59506a', k);
    R(c, -44, -66, 88, 66); R(c, -40, -86, 80, 20);
    g.fillStyle = mix('#dfc7a0', '#a9694f', k); g.beginPath(); g.moveTo(-20, 0); g.lineTo(-20, -30); g.quadraticCurveTo(-18, -46, 0, -56); g.quadraticCurveTo(18, -46, 20, -30); g.lineTo(20, 0); g.fill();
    for (const m of [-46, 46]) { R(c, m - 6, -140, 12, 140); for (const y of [-68, -92, -116]) R(c, m - 9, y, 18, 4); O(c, m, -142, 8); R(c, m - 1, -160, 2, 14); }
    for (const m of [-27, 27]) { R(c, m - 4, -122, 8, 40); O(c, m, -123, 5.5); }
    g.restore();
  }
  function palm(x, y, s, t, k) {
    g.save(); g.translate(x, y); g.scale(s, s); const sw = Math.sin(t * .9 + x) * 4;
    g.strokeStyle = mix('#6f5638', '#2c2a35', k); g.lineWidth = 7; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(8, -60, sw, -122); g.stroke();
    g.strokeStyle = mix('#3f7a45', '#1c3f3c', k); g.lineWidth = 5; g.lineCap = 'round';
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * .105) + sw * .008, ex = Math.cos(a) * 54, ey = Math.sin(a) * 34; g.beginPath(); g.moveTo(sw, -122); g.quadraticCurveTo(sw + ex * .6, -130 + ey * 1.2, sw + ex, -112 + ey * .5 + Math.abs(ex) * .32); g.stroke(); }
    g.lineCap = 'butt'; g.restore();
  }
  function worker(x, y, t, i) {
    const b = Math.sin(t * 5 + i * 2) * 3; R('#26364d', x - 3.5, y - 9, 3, 9); R('#26364d', x + .8, y - 9, 3, 9);
    R(i % 2 ? '#f07f2e' : '#d8e04a', x - 5, y - 20, 10, 12); L('#8a5a3c', 2.6, x + 4, y - 17, x + 10, y - 13 + b); O('#8a5a3c', x, y - 23.5, 3.6);
    g.fillStyle = '#ffd23c'; g.beginPath(); g.arc(x, y - 24.5, 4.8, Math.PI, 0); g.fill();
  }
  function auto(x, y, s, k) {
    g.save(); g.translate(x, y); g.scale(s, s);
    if (k > .2) { const l = g.createLinearGradient(44, 0, 120, 0); l.addColorStop(0, `rgba(255,232,170,${.5 * k})`); l.addColorStop(1, 'rgba(255,232,170,0)'); g.fillStyle = l; g.beginPath(); g.moveTo(42, -18); g.lineTo(120, -30); g.lineTo(120, 0); g.fill(); }
    g.fillStyle = '#1d2430'; g.beginPath(); g.moveTo(-34, -28); g.quadraticCurveTo(-32, -50, -14, -50); g.lineTo(18, -50); g.quadraticCurveTo(28, -48, 33, -28); g.fill();
    R('#f4bd1d', -36, -28, 72, 20); g.fillStyle = '#f4bd1d'; g.beginPath(); g.moveTo(33, -28); g.quadraticCurveTo(45, -22, 44, -8); g.lineTo(30, -8); g.fill();
    R(mix('#cfe3ea', '#6b7f95', k), -8, -45, 20, 17); R('#f4bd1d', 0, -46, 3, 20); O('#fff3c4', 42, -18, 3);
    for (const w of [-22, 32]) { O('#12161d', w, -6, 8); O('#8b93a0', w, -6, 3.4); } g.restore();
  }

  function building(t, k) {
    const st = f => .6 + f * 1.45, done = st(N - 1) + 1.5;
    const Y = f => -f * FH, scaf = 1 - ph(t, 17.4, 2.2), frameTop = cl((t - .6) / 1.45, 0, N);
    // concrete frame, brick, then paint
    for (let f = 0; f < N; f++) {
      const p = cl((t - st(f)) / 1.45); if (p <= 0) break;
      const col = cl(p / .6), slab = ph(p, .55, .45), y = Y(f), br = ph(t, st(f) + 3, 1.7), pt = ph(t, 12.6 + f * .55, 1);
      const conc = mix('#b3aea4', '#767488', k);
      if (p >= 1) R(mix('#6f706e', '#2c3148', k), 0, y - FH, BW, FH);
      if (br > 0) { const h = (FH - 7) * br; R(mix('#b3603f', '#74435a', k), 0, y - h, BW, h); g.globalAlpha = .28; for (let r = 5; r < h; r += 6) L('#f0c9ae', .8, 0, y - r, BW, y - r); g.globalAlpha = 1; }
      if (pt > 0) {
        g.save(); g.beginPath(); g.rect(-20, y - FH, (BW + 40) * pt, FH + 2); g.clip();
        R(mix('#f4e9d2', '#a99bab', k), 0, y - FH, BW, FH); R(mix('#bf5b36', '#7a3f50', k), BAY * 2 - 18, y - FH, 36, FH);
        if (f === 0) { for (const b of [0, 3]) { R('#33404f', b * BAY + 12, y - 42, BAY - 24, 42); for (let r = 0; r < 6; r++) L('#5d6b7c', 1, b * BAY + 12, y - 38 + r * 7, b * BAY + BAY - 12, y - 38 + r * 7); }
          R('#5b3524', BAY * 2 - 12, y - 40, 24, 40); R('#c4964a', BAY * 2 + 6, y - 20, 2.4, 5); }
        else for (let b = 0; b < 4; b++) {
          const bx = b * BAY, on = k * (rnd(f * 7 + b) > .25 ? ph(t, 20 + rnd(f * 3 + b) * 2, .5) : 0), glass = on > 0 ? mix('#33476a', '#ffcf73', on) : mix('#7fa6bd', '#33476a', k);
          const wx = b === 1 ? bx + 14 : b === 2 ? bx + 30 : bx + 20, ww = b === 0 || b === 3 ? BAY - 40 : 46;
          R(mix('#ffffff', '#c9bfcb', k), wx - 3, y - 47, ww + 6, 40); R(glass, wx, y - 44, ww, 36); L(mix('#ffffff', '#c9bfcb', k), 2, wx + ww / 2, y - 44, wx + ww / 2, y - 8);
          R(mix('#d8c6a4', '#8b7d92', k), wx - 7, y - 52, ww + 14, 4);
          if (b === 0 || b === 3) { R(mix('#e2d3b5', '#94879a', k), bx + 6, y - 5, BAY - 12, 6); L('#39424f', 1.6, bx + 8, y - 22, bx + BAY - 8, y - 22); for (let r = 0; r <= 9; r++) L('#39424f', 1.1, bx + 8 + r * (BAY - 16) / 9, y - 22, bx + 8 + r * (BAY - 16) / 9, y - 4);
            if (rnd(f + b * 4) > .35) { O('#4c8f4f', bx + 18, y - 25, 6); O('#e2507a', bx + 21, y - 28, 2); O('#e2507a', bx + 15, y - 26, 2); } }
        }
        g.restore();
      }
      if (pt < 1) { g.globalAlpha = 1 - pt; for (let c = 0; c < 5; c++) R(conc, c * (BW - 12) / 4, y - FH * col, 12, FH * col); g.globalAlpha = 1; }
      R(pt > .5 ? mix('#ffffff', '#b9aebd', k) : conc, -5, y - FH - 1, (BW + 10) * slab, 8);
    }
    const top = Y(Math.min(N, Math.floor(frameTop)));
    // rebar and workers on the working floor
    if (t > .8 && t < 16) { const a = 1 - ph(t, 14, 1.4), ty = Y(frameTop); g.globalAlpha = a;
      for (let c = 0; c < 5; c++) for (const d of [2, 5, 8, 11]) L('#8f4f2e', 1.4, c * (BW - 12) / 4 + d, ty, c * (BW - 12) / 4 + d, ty - 17 - (d % 3) * 3);
      if (frameTop >= 1) [[55], [150], [238], [318]].forEach(([x], i) => worker(x + Math.sin(t * .7 + i * 2) * 16, top - 1, t, i)); g.globalAlpha = 1; }
    // roof: parapet, stair room, water tanks
    const rf = ph(t, done + 3.4, 1.4); if (rf > 0) { const y = Y(N); g.save(); g.translate(0, y); g.scale(1, rf);
      R(mix('#f4e9d2', '#a99bab', k), 134, -40, 92, 40); R(mix('#bf5b36', '#7a3f50', k), 128, -45, 104, 7);
      for (const x of [262, 296]) { R('#1f2530', x, -40, 26, 28); g.fillStyle = '#1f2530'; g.beginPath(); g.ellipse(x + 13, -40, 13, 6, 0, 0, 7); g.fill(); for (const r of [-32, -24, -17]) L('#404a5b', 1.3, x, r, x + 26, r); }
      R(mix('#ffffff', '#b9aebd', k), -5, -14, BW + 10, 14); g.restore(); }
    // bamboo scaffolding and safety net, taken down from the top
    if (t > 1.6 && scaf > 0) { const lvl = Math.min(frameTop + .35, N + .3) * FH, vis = lvl * scaf; g.save(); g.beginPath(); g.rect(-60, -vis, BW + 120, vis + 4); g.clip();
      g.fillStyle = 'rgba(40,140,92,.5)'; g.beginPath(); g.moveTo(BAY * 2.45, 0); g.lineTo(BAY * 2.45, -lvl + 22);
      for (let i = 0; i <= 8; i++) g.lineTo(BAY * 2.45 + i * (BAY * 1.55 + 22) / 8, -lvl + 22 + Math.sin(t * 1.6 + i) * 3); g.lineTo(BW + 22 + Math.sin(t * 1.3) * 3, 0); g.fill();
      for (let y = 14; y < lvl; y += 14) L('rgba(18,84,54,.22)', 1, BAY * 2.45, -y, BW + 22, -y);
      for (let x = -22; x <= BW + 23; x += 45) L('#b98a4e', 3.4, x, 0, x + (rnd(x) - .5) * 5, -lvl);
      for (let y = 26; y < lvl; y += 29) L('#a87a42', 2.6, -30, -y, BW + 30, -y - 2);
      for (let y = 0; y < lvl; y += 116) L('#c79a5e', 2.2, -22, -y, 113, -y - 116);
      g.restore(); }
  }
  function crane(t, k) {
    const a = 1 - ph(t, 16.6, 1.6); if (a <= 0) return; g.globalAlpha = a;
    const x = BW + 62, top = -(N * FH + 92), c = mix('#eeb02f', '#a5743d', k), sw = Math.sin(t * .55), j = -230 - sw * 40;
    for (let y = 0; y > top; y -= 20) { L(c, 1.8, x - 7, y, x + 7, y - 20); L(c, 1.8, x + 7, y, x - 7, y - 20); } L(c, 3.4, x - 7, 0, x - 7, top); L(c, 3.4, x + 7, 0, x + 7, top);
    L(c, 4, x + 74, top, x + j, top); L(c, 2, x + 74, top, x, top - 38, x + j, top); L(c, 2, x, top, x, top - 38); for (let i = 0; i > j; i -= 18) L(c, 1.4, x + i, top, x + i - 9, top - 9 + 8 * (i / j), x + i - 18, top);
    R('#5b6470', x + 52, top, 24, 18); R(mix('#e9f1f5', '#7d8aa0', k), x - 11, top + 3, 17, 16);
    const hx = x + j * (.55 + .25 * Math.sin(t * .8)), fl = Y0(t) - 46, hy = Math.max(top + 24, fl - 26 - 24 * Math.sin(t * 1.25)); L('#39424f', 1.5, hx, top, hx, hy); L('#39424f', 1.3, hx - 20, hy + 13, hx, hy, hx + 20, hy + 13); R('#a9a59c', hx - 25, hy + 13, 50, 8);
    g.globalAlpha = 1;
  }
  const Y0 = t => -Math.min(N, cl((t - .6) / 1.45, 0, N)) * FH;

  function draw(t) {
    const k = ph(t, 17, 4) * (1 - ph(t, 25, 1.8)), small = W < 760, gy = small ? H * .41 : H * .87;
    const s = small ? Math.min(W / 500, gy / 600) : Math.min(gy / 590, W * .40 / 480), bx = small ? W / 2 - 215 * s : W * .73 - 200 * s;
    g.clearRect(0, 0, W, H); sky(k, gy);
    O(mix('#fff0c9', '#f7b36a', k), small ? W * .14 : W * .56, gy * (.3 + .4 * k), 24 * s);
    skyline(k, gy, s * 1.1); charminar(k, bx - (small ? 62 : 108) * s, gy, s * (small ? .7 : 1.05));
    R(mix('#b9966a', '#3a3040', k), 0, gy, W, H - gy); 
    g.save(); g.translate(bx, gy); g.scale(s, s); g.globalAlpha = 1;
    const out = 1 - ph(t, 25.2, 1.5);
    crane(t, k); g.save(); if (out < 1) { g.beginPath(); g.rect(-80, -620 * out, 620, 620 * out + 6); g.clip(); } building(t, k); g.restore();
    const m = 1 - ph(t, 16.5, 1.5); if (m > 0) { g.globalAlpha = m; g.fillStyle = '#d3ab6d'; g.beginPath(); g.moveTo(-92, 4); g.quadraticCurveTo(-62, -36, -28, 4); g.fill(); for (let r = 0; r < 4; r++) for (let c = 0; c < 6 - r; c++) R(r % 2 ? '#b35a39' : '#a24f31', BW + 78 + c * 11 + r * 5, -6 - r * 7, 10, 6); g.globalAlpha = 1; }
    g.restore(); palm(bx + (BW + 118) * s, gy + 5, s * .95, t + 2, k);
    const rh = 46 * s; R(mix('#d9cdb8', '#5a5063', k), 0, gy + 5 * s, W, 6 * s); R(mix('#4d5660', '#1b2233', k), 0, gy + 11 * s, W, rh);
    for (let x = 0; x < W; x += 60 * s) R('rgba(255,255,255,.5)', x, gy + 34 * s, 28 * s, 2.4 * s);
    if (!small || H - gy > rh) R(mix('#0e2c4d', '#071a31', k), 0, gy + 11 * s + rh, W, H);
    const at = (t + 3) % 13.5; auto(-90 * s + at / 9 * (W + 180 * s), gy + 46 * s, s * .95, k);
  }

  const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); draw(time); };
  const fixed = cv.dataset.frame, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const btn = document.querySelector('.pause');
  let time = fixed ? +fixed : still ? 23.5 : 6, playing = !fixed && !still, seen = true, last = 0;
  const label = () => { btn.textContent = playing ? 'Pause animation' : 'Play animation'; };
  function tick(n) { if (!playing || !seen) { last = 0; return; } if (!last) last = n; const d = n - last; if (d > 30) { time = (time + Math.min(d, 100) / 1000 * 1.35) % LOOP; last = n; draw(time); } requestAnimationFrame(tick); }
  btn.addEventListener('click', () => { playing = !playing; label(); last = 0; if (playing) requestAnimationFrame(tick); });
  new IntersectionObserver(e => { const was = seen; seen = e[0].isIntersecting; if (seen && !was && playing) requestAnimationFrame(tick); }).observe(cv);
  new ResizeObserver(size).observe(cv); label(); size(); if (playing) requestAnimationFrame(tick);
})();
