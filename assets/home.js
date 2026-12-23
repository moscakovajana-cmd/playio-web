(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // nadpis se "vyluští" z náhodných znaků
  const noise = '#%&@*+=?/<>{}[]§';
  document.querySelectorAll('#h1 .row').forEach((row, ri) => {
    const txt = row.dataset.text;
    row.setAttribute('aria-hidden', 'true');
    [...txt].forEach((c, i) => {
      const s = document.createElement('span');
      row.appendChild(s);
      if (c === ' ' || reduce) { s.textContent = c; return; }
      s.textContent = noise[Math.floor(Math.random() * noise.length)];
      const stop = 350 + ri * 420 + i * 70 + Math.random() * 120;
      const t0 = Date.now();
      const iv = setInterval(() => {
        if (Date.now() - t0 >= stop) { s.textContent = c; clearInterval(iv); return; }
        s.textContent = noise[Math.floor(Math.random() * noise.length)];
      }, 55);
    });
  });

  // zednářská (pigpen) šifra
  const msg = 'BRZY TO ZACNE';
  const NS = 'http://www.w3.org/2000/svg';
  const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  function glyph(ch) {
    const svg = el('svg', { viewBox: '0 0 26 26', 'aria-hidden': 'true' });
    const k = ch.charCodeAt(0) - 65;
    if (k < 18) { // A–I bez tečky, J–R s tečkou: mřížka #
      const i = k % 9, r = Math.floor(i / 3), c = i % 3;
      if (r > 0) svg.append(el('line', { x1: 2, y1: 2, x2: 24, y2: 2 }));
      if (r < 2) svg.append(el('line', { x1: 2, y1: 24, x2: 24, y2: 24 }));
      if (c > 0) svg.append(el('line', { x1: 2, y1: 2, x2: 2, y2: 24 }));
      if (c < 2) svg.append(el('line', { x1: 24, y1: 2, x2: 24, y2: 24 }));
      if (k >= 9) svg.append(el('circle', { cx: 13, cy: 13, r: 2.6 }));
    } else { // S–V bez tečky, W–Z s tečkou: kříž X
      const i = (k - 18) % 4;
      svg.append(el('polyline', { points: ['2,2 13,22 24,2', '2,2 22,13 2,24', '24,2 4,13 24,24', '2,24 13,4 24,24'][i] }));
      const d = [[13, 9], [9, 13], [17, 13], [13, 17]][i];
      if (k >= 22) svg.append(el('circle', { cx: d[0], cy: d[1], r: 2.4 }));
    }
    return svg;
  }
  const box = document.getElementById('glyphs');
  for (const ch of msg) {
    if (ch === ' ') { const g = document.createElement('span'); g.className = 'gap'; box.append(g); }
    else box.append(glyph(ch));
  }
  // klíč: dvě mřížky # a dva kříže X
  const kg = document.getElementById('keygrid');
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  [0, 1].forEach(dot => {
    const svg = el('svg', { viewBox: '0 0 84 84', 'aria-hidden': 'true' });
    [28, 56].forEach(v => { svg.append(el('line', { x1: v, y1: 2, x2: v, y2: 82 })); svg.append(el('line', { x1: 2, y1: v, x2: 82, y2: v })); });
    for (let i = 0; i < 9; i++) {
      const cx = 14 + (i % 3) * 28, cy = 14 + Math.floor(i / 3) * 28;
      const t = el('text', { x: cx, y: dot ? cy - 3 : cy }); t.textContent = A[dot * 9 + i]; svg.append(t);
      if (dot) svg.append(el('circle', { cx, cy: cy + 8, r: 2.4 }));
    }
    kg.append(svg);
  });
  [0, 1].forEach(dot => {
    const svg = el('svg', { viewBox: '0 0 84 84', 'aria-hidden': 'true' });
    svg.append(el('line', { x1: 6, y1: 6, x2: 78, y2: 78 })); svg.append(el('line', { x1: 78, y1: 6, x2: 6, y2: 78 }));
    const pos = [[42, 16, 42, 30], [16, 42, 30, 42], [68, 42, 54, 42], [42, 68, 42, 54]];
    pos.forEach((p, i) => {
      const t = el('text', { x: p[0], y: p[1] }); t.textContent = A[18 + dot * 4 + i]; svg.append(t);
      if (dot) svg.append(el('circle', { cx: p[2], cy: p[3], r: 2.4 }));
    });
    kg.append(svg);
  });

  const out = document.getElementById('out'), btn = document.getElementById('reveal');
  btn.addEventListener('click', () => {
    const on = !out.textContent;
    out.textContent = on ? 'Brzy to začne' : '';
    btn.textContent = on ? 'Schovat' : 'Ukázat řešení';
  });
})();
