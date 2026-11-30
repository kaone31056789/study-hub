// Exam-style figures for Computer Networks, drawn as SVG (theme colours + draw-in animation come from
// the .cn-svg rules in ascii.css). Each entry replaces the topic's dg spec.
let I = 0;
const r1 = v => Math.round(v * 10) / 10;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const o = () => ` style="--i:${I++}"`;
const MK = id => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" class="${id === 'cn-ah' ? 'mk' : 'mka'}"/></marker>`;
const DEFS = `<defs>${MK('cn-ah')}${MK('cn-aha')}</defs>`;
const fig = (w, h, f) => { I = 0; return { svg: `<svg viewBox="0 0 ${w} ${h}" class="cn-svg" role="img" xmlns="http://www.w3.org/2000/svg">${DEFS}${f()}</svg>` }; };

// primitives
const T = (x, y, t, c = 'tx', a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" class="${c}" text-anchor="${a}"${o()}>${esc(t)}</text>`;
const P = (d, c = 'ln', arrow = false) => {
  const dash = /\bdash\b/.test(c);
  return `<path d="${d}"${dash ? '' : ' pathLength="1"'} class="${dash ? '' : 'd '}${c}"${arrow ? ` marker-end="url(#${/\bac\b/.test(c) ? 'cn-aha' : 'cn-ah'})"` : ''}${o()}/>`;
};
const L = (pts, c = 'ln', arrow = false) => P('M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L'), c, arrow);
const A = (x1, y1, x2, y2, c = 'ln', label, lc = 'lb', dy = -6) => L([[x1, y1], [x2, y2]], c, true) + (label ? T((x1 + x2) / 2, (y1 + y2) / 2 + dy, label, lc) : '');
const R = (x, y, w, h, t, s, c = '', rx = 7) => `<g class="bx ${c}"${o()}><rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}"/>${t != null && t !== '' ? `<text x="${r1(x + w / 2)}" y="${r1(y + h / 2 + (s ? -2 : 4.5))}" class="bt" text-anchor="middle">${esc(t)}</text>` : ''}${s ? `<text x="${r1(x + w / 2)}" y="${r1(y + h / 2 + 12)}" class="bs" text-anchor="middle">${esc(s)}</text>` : ''}</g>`;
const N = (cx, cy, r, t, c = '') => `<g class="bx ${c}"${o()}><circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r}"/>${t ? `<text x="${r1(cx)}" y="${r1(cy + 4.5)}" class="bt" text-anchor="middle">${esc(t)}</text>` : ''}</g>`;
const E = (a, b, c = 'ln', arrow = false, ra = 18, rb = ra) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), k = rb + (arrow ? 2 : 0);
  return L([[a[0] + dx / d * ra, a[1] + dy / d * ra], [b[0] - dx / d * k, b[1] - dy / d * k]], c, arrow);
};
const nd = (x, y, c = '') => N(x, y, 8, '', c);
const hub = (x, y, t = 'hub') => R(x - 19, y - 10, 38, 20, t, null, 'a sm', 4);
const pc = (x, y, t = 'PC', c = '') => R(x - 18, y - 11, 36, 22, t, null, c + ' sm', 4);

// sequence diagram: lifelines at xa / xb, msgs [y, dir(+1 a→b), label, {lost, c, dy}]
const seq = (xa, xb, y0, y1, ta, tb, msgs, notes = [], hw = 45) =>
  R(xa - hw, y0 - 30, hw * 2, 24, ta, null, 'u1') + R(xb - hw, y0 - 30, hw * 2, 24, tb, null, 'u2') +
  L([[xa, y0 - 6], [xa, y1]], 'ln dim') + L([[xb, y0 - 6], [xb, y1]], 'ln dim') +
  msgs.map(([y, dir, label, m = {}]) => {
    const x1 = dir > 0 ? xa : xb, x2 = dir > 0 ? xb : xa, dy = m.dy ?? 16, k = m.lost ? 0.55 : 1;
    const ex = x1 + (x2 - x1) * k, ey = y + dy * k;
    return L([[x1, y], [ex, ey]], m.c || 'ln', !m.lost) + T((x1 + ex) / 2, (y + ey) / 2 - 6, label, m.lc || 'lb') + (m.lost ? T(ex + (dir > 0 ? 9 : -9), ey + 5, '✗', 'xx') : '');
  }).join('') + notes.map(([x, y, t, c = 'hn', a = 'middle']) => T(x, y, t, c, a)).join('');

// protocol header: rows of [label, bits, class]; a row may be {c: cells, h}
const hdr = (x, y, W, rows, rh = 36) => {
  let s = [0, 8, 16, 24, 31].map(b => T(x + (b === 31 ? W : b / 32 * W), y - 6, b, 'tm', b === 31 ? 'end' : b ? 'middle' : 'start')).join(''), yy = y;
  rows.forEach(row => {
    const cells = Array.isArray(row) ? row : row.c, h = Array.isArray(row) ? rh : row.h;
    let xx = x;
    cells.forEach(([t, bits, c = '', sub]) => { const w = bits / 32 * W; s += R(xx, yy, w, h, t, sub || (bits < 32 ? bits + ' bits' : null), c, 0); xx += w; });
    yy += h;
  });
  return s;
};
const brace = (x, y1, y2, label) => L([[x + 6, y1], [x, y1], [x, y2], [x + 6, y2]], 'ln') + T(x - 6, (y1 + y2) / 2 + 4, label, 'mono', 'end');
const pts = (n, cx, cy, r, a0 = -90) => Array.from({ length: n }, (_, k) => [cx + r * Math.cos((a0 + k * 360 / n) * Math.PI / 180), cy + r * Math.sin((a0 + k * 360 / n) * Math.PI / 180)]);
const curve = (x0, x1, y, f, c = 'ac', n = 80) => L(Array.from({ length: n + 1 }, (_, i) => [x0 + (x1 - x0) * i / n, y + f(i / n, i)]), c);

// CRC long division, computed from the bits so it can't be wrong
function crcFig(msg, gen) {
  const n = msg.length, r = gen.length - 1, d = (msg + '0'.repeat(r)).split(''), rows = [], q = [];
  for (let i = 0; i < n; i++) {
    q.push(d[i]);
    if (d[i] !== '1') continue;
    rows.push({ k: 'div', at: i });
    for (let j = 0; j <= r; j++) d[i + j] = String(+d[i + j] ^ +gen[j]);
    let nx = -1; for (let j = i + 1; j < n; j++) if (d[j] === '1') { nx = j; break; }
    rows.push(nx < 0 ? { k: 'rem', at: n, bits: d.slice(n).join('') } : { k: 'bits', at: nx, bits: d.slice(nx, nx + r + 1).join('') });
  }
  const cw = 20, x0 = 230, H = 70 + rows.length * 22 + 92, rem = d.slice(n).join('');
  return fig(640, H, () => {
    let s = '', y = 30;
    q.forEach((b, i) => { s += T(x0 + (i + r) * cw + cw / 2, y, b, 'mono mu2'); });
    s += T(x0 - 14, y, 'quotient', 'mu', 'end');
    s += L([[x0 - 4, 38], [x0 + (n + r) * cw + 4, 38]], 'ln');
    y = 58;
    s += T(x0 - 14, y, gen + ' )', 'mono b', 'end');
    (msg + '0'.repeat(r)).split('').forEach((b, i) => { s += T(x0 + i * cw + cw / 2, y, b, i >= n ? 'mono mu2' : 'mono b'); });
    rows.forEach(row => {
      y += 22;
      if (row.k === 'div') {
        s += T(x0 + row.at * cw - 6, y, '⊕', 'mu', 'end');
        gen.split('').forEach((b, j) => { s += T(x0 + (row.at + j) * cw + cw / 2, y, b, 'mono ac2'); });
        s += L([[x0 + row.at * cw + 2, y + 6], [x0 + (row.at + r + 1) * cw - 2, y + 6]], 'ln');
      } else {
        if (row.k === 'rem') s += R(x0 + row.at * cw - 3, y - 15, r * cw + 6, 21, '', null, 'ok', 4) + T(x0 + (row.at + r) * cw + 12, y, '← remainder', 'hn', 'start');
        row.bits.split('').forEach((b, j) => { s += T(x0 + (row.at + j) * cw + cw / 2, y, b, row.k === 'rem' ? 'mono ok2' : 'mono b'); });
      }
    });
    y += 44;
    s += T(320, y, `send: ${msg} ${rem}`, 'mono big', 'middle');
    s += T(320, y + 20, `the ${r} appended zeros are replaced by the remainder · ⊕ = XOR, no borrow`, 'mu');
    s += T(320, y + 42, `${gen} = generator (degree ${r} → append ${r} zeros)`, 'hn');
    return s;
  });
}

// IP class bar
const bar = (x, y, W, cells, h = 26) => { let s = '', xx = x; cells.forEach(([t, bits, c]) => { const w = bits / 32 * W; s += R(xx, y, w, h, t, null, c + ' sm', 0); xx += w; }); return s; };

const FIG = {
  'c0-story': [
    { h: 'Each layer adds its own header going down (encapsulation)' },
    fig(640, 285, () => {
      const rows = [['Application', 'message', [['DATA', 'a', 140]]], ['Transport', 'segment', [['TCP', 'u3', 60], ['DATA', 'a', 140]]], ['Network', 'packet', [['IP', 'u2', 60], ['TCP', 'u3', 60], ['DATA', 'a', 140]]], ['Data link', 'frame', [['MAC', 'u1', 60], ['IP', 'u2', 60], ['TCP', 'u3', 60], ['DATA', 'a', 140], ['CRC', 'u1', 50]]]];
      let s = '';
      rows.forEach(([layer, pdu, cells], r) => {
        const y = 20 + r * 50; s += T(20, y + 21, layer, 'tx b', 'start') + T(625, y + 21, pdu, 'mono mu2', 'end');
        const hdrs = cells.filter(c => c[0] !== 'DATA' && c[0] !== 'CRC');
        let x = 330 - hdrs.length * 60;
        cells.forEach(([t, c, w]) => { s += R(x, y, w, 32, t, null, c, 4); x += w; });
      });
      s += T(20, 241, 'Physical', 'tx b', 'start') + T(625, 241, 'bits', 'mono mu2', 'end');
      s += T(335, 241, '0 1 1 0 1 0 0 1 1 1 0 1 0 0 1 0 1 1 0 1', 'mono ac2');
      s += curve(150, 520, 262, t => -6 * Math.sin(t * Math.PI * 24), 'ac');
      s += L([[135, 24], [135, 250]], 'ln', true);
      return s;
    }),
    { note: 'At Google\'s server the envelopes are opened in reverse (bottom → top). Port = which app · IP = which computer · MAC = which network card.' }
  ],

  'c0-basics': [
    { h: 'Five components' },
    fig(640, 300, () =>
      R(30, 70, 120, 44, 'Sender', 'your phone', 'u1') + R(490, 70, 120, 44, 'Receiver', 'the server', 'u2') +
      R(30, 18, 120, 30, 'Protocol', null, 'dim dash') + R(490, 18, 120, 30, 'Protocol', null, 'dim dash') +
      T(320, 37, 'same rules on both sides: syntax · semantics · timing', 'hn') +
      R(270, 56, 100, 26, 'Message', null, 'a sm', 5) +
      A(150, 92, 488, 92, 'ac') + T(320, 112, 'Medium (cable · fibre · air)', 'mu') +
      T(20, 160, 'DATA FLOW', 'th', 'start') +
      [['Simplex', 'keyboard, TV', 195], ['Half-duplex', 'walkie-talkie', 235], ['Full-duplex', 'phone call', 275]].map(([n, ex, y], k) =>
        T(20, y - 3, n, 'tx b', 'start') + T(20, y + 15, ex, 'mu', 'start') + R(170, y - 16, 70, 28, 'A', null, 'u1 sm') + R(470, y - 16, 70, 28, 'B', null, 'u2 sm') +
        (k === 0 ? A(242, y - 2, 466, y - 2, 'ac') : k === 1 ? A(242, y - 7, 466, y - 7, 'ln', 'time 1') + A(468, y + 5, 244, y + 5, 'ln', 'time 2', 'lb', 14) : A(242, y - 6, 466, y - 6, 'ac') + A(468, y + 4, 244, y + 4, 'ac'))
      ).join('')
    )
  ],

  'c1-types': [
    { h: 'From a room to the world' },
    fig(640, 290, () =>
      R(10, 10, 620, 270, '', null, 'a', 16) + T(26, 34, 'WAN · > 50 km · countries (Internet)', 'tx b', 'start') +
      R(40, 48, 470, 222, '', null, 'u3', 14) + T(56, 72, 'MAN · 5–50 km · a city', 'tx b', 'start') +
      R(70, 86, 320, 174, '', null, 'u2', 12) + T(86, 110, 'LAN · ≤ 2 km · building / campus', 'tx b', 'start') +
      R(100, 124, 170, 120, '', null, 'u1', 10) + T(116, 148, 'PAN · 1–100 m', 'tx b', 'start') +
      pc(140, 190, '📱') + pc(220, 190, '🎧') + L([[158, 190], [202, 190]], 'ln dash') + T(180, 222, 'Bluetooth', 'mu') +
      pc(320, 150) + pc(320, 200) + pc(355, 175) + T(330, 240, 'college lab', 'mu') +
      R(420, 110, 70, 46, 'LAN', 'office', 'u2 sm') + R(420, 180, 70, 46, 'LAN', 'school', 'u2 sm') +
      R(530, 70, 86, 50, 'MAN', 'other city', 'u3 sm') + R(530, 150, 86, 50, 'MAN', 'abroad', 'u3 sm') +
      T(573, 238, 'area ↑  speed ↓', 'hn')
    )
  ],

  'c1-topology': [
    { h: 'Draw these six shapes' },
    fig(640, 330, () => {
      const C = [[107, 72], [320, 72], [533, 72], [107, 232], [320, 232], [533, 232]];
      let s = '';
      { const [cx, cy] = C[0]; s += L([[cx - 85, cy + 15], [cx + 85, cy + 15]], 'ac') + R(cx - 92, cy + 9, 7, 12, '', null, 'a', 1) + R(cx + 85, cy + 9, 7, 12, '', null, 'a', 1); [-60, -20, 20, 60].forEach(dx => { s += L([[cx + dx, cy + 15], [cx + dx, cy - 12]], 'ln') + nd(cx + dx, cy - 20); }); s += T(cx, cy + 50, 'Bus · one backbone', 'tx b'); }
      { const [cx, cy] = C[1]; s += P(`M${cx - 45} ${cy - 5}a45 45 0 1 0 90 0a45 45 0 1 0 -90 0`, 'ac'); pts(6, cx, cy - 5, 45).forEach(p => { s += nd(p[0], p[1]); }); s += T(cx, cy + 62, 'Ring · closed loop', 'tx b'); }
      { const [cx, cy] = C[2], P5 = pts(5, cx, cy - 2, 50); P5.forEach(p => { s += L([[cx, cy - 2], p], 'ln'); }); s += hub(cx, cy - 2); P5.forEach(p => { s += nd(p[0], p[1]); }); s += T(cx, cy + 66, 'Star · central hub', 'tx b'); }
      { const [cx, cy] = C[3], P5 = pts(5, cx, cy - 5, 48); P5.forEach((a, i) => P5.slice(i + 1).forEach(b => { s += L([a, b], 'ln'); })); P5.forEach(p => { s += nd(p[0], p[1], 'a'); }); s += T(cx, cy + 62, 'Mesh · n(n−1)/2 links', 'tx b'); }
      { const [cx, cy] = C[4]; const H = [[cx - 50, cy - 2], [cx + 50, cy - 2]], Lv = [[cx - 75, cy + 40], [cx - 25, cy + 40], [cx + 25, cy + 40], [cx + 75, cy + 40]]; H.forEach(h => { s += L([[cx, cy - 45], h], 'ln'); }); Lv.forEach((l, i) => { s += L([H[i < 2 ? 0 : 1], l], 'ln'); }); s += hub(cx, cy - 45, 'root') + hub(H[0][0], H[0][1]) + hub(H[1][0], H[1][1]); Lv.forEach(l => { s += nd(l[0], l[1]); }); s += T(cx, cy + 72, 'Tree · hierarchy of stars', 'tx b'); }
      { const [cx, cy] = C[5], h0 = [cx - 50, cy - 15], NN = [[cx - 90, cy - 40], [cx - 92, cy + 8], [cx - 30, cy - 52]]; NN.forEach(p => { s += L([h0, p], 'ln'); }); s += L([h0, [cx - 50, cy + 35]], 'ln') + L([[cx - 50, cy + 35], [cx + 85, cy + 35]], 'ac'); [cx + 10, cx + 55].forEach(x => { s += L([[x, cy + 35], [x, cy + 8]], 'ln') + nd(x, cy); }); s += hub(h0[0], h0[1]); NN.forEach(p => { s += nd(p[0], p[1]); }); s += T(cx, cy + 72, 'Hybrid · star + bus', 'tx b'); }
      return s;
    }),
    { note: 'Mesh of 6 devices: 6 × 5 / 2 = 15 links, each device needs 5 ports.' }
  ],

  'c1-devices': [
    { h: 'Which device works at which OSI layer' },
    fig(640, 405, () => {
      const names = ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data link', 'Physical'], cls = ['a', 'a', 'a', 'u3', 'u2', 'u1', 'dim'];
      const y = i => 10 + (7 - i) * 34; let s = '';
      names.forEach((n, k) => { s += R(30, y(7 - k), 200, 30, `${7 - k}  ${n}`, null, cls[k] + ' sm', 4); });
      s += R(330, y(7), 280, 132, 'Gateway', 'protocol converter (L4–L7)', 'a') + A(232, y(5) + 15, 326, y(5) + 15);
      s += R(330, y(3), 280, 30, 'Router · IP address', null, 'u2 sm', 4) + A(232, y(3) + 15, 326, y(3) + 15);
      s += R(330, y(2), 280, 30, 'Bridge · Switch · NIC · MAC address', null, 'u1 sm', 4) + A(232, y(2) + 15, 326, y(2) + 15);
      s += R(330, y(1), 280, 30, 'Repeater · Hub · cables (bits)', null, 'dim sm', 4) + A(232, y(1) + 15, 326, y(1) + 15);
      s += T(20, 268, 'HUB VS SWITCH · PC1 SENDS A FRAME TO PC3', 'th', 'start');
      [[0, 'Hub: copies to ALL ports'], [320, 'Switch: only to PC3 (MAC table)']].forEach(([ox, lab], k) => {
        s += pc(ox + 45, 310, 'PC1') + A(ox + 64, 310, ox + 128, 310, 'ac') + R(ox + 130, 299, 60, 22, k ? 'switch' : 'hub', null, 'a sm', 4);
        [[ox + 95, 'PC2'], [ox + 160, 'PC3'], [ox + 225, 'PC4']].forEach(([x, t], j) => { const hit = !k || j === 1; s += L([[ox + 160, 321], [x, 356]], hit ? 'ac' : 'ln dim', hit) + pc(x, 368, t, hit ? '' : 'dim'); });
        s += T(ox + 160, 398, lab, 'hn');
      });
      return s;
    })
  ],

  'c1-osi': [
    { h: 'Data goes down the sender, across the wire, up the receiver' },
    fig(640, 335, () => {
      const names = ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data link', 'Physical'], cls = ['a', 'a', 'a', 'u3', 'u2', 'u1', 'dim'], tag = ['+H7', '+H6', '+H5', '+H4', '+H3', '+H2 … T2', 'bits'];
      const y = k => 30 + k * 36; let s = T(130, 20, 'Sender', 'tx b') + T(510, 20, 'Receiver', 'tx b') + T(320, 20, 'peer-to-peer protocols', 'hn');
      names.forEach((n, k) => { s += R(40, y(k), 180, 30, `${7 - k} ${n}`, null, cls[k] + ' sm', 4) + R(420, y(k), 180, 30, `${7 - k} ${n}`, null, cls[k] + ' sm', 4) + T(226, y(k) + 19, tag[k], 'mono ac2', 'start') + (k < 6 ? L([[288, y(k) + 15], [416, y(k) + 15]], 'ln dash') : ''); });
      s += L([[28, 32], [28, 278]], 'ac', true) + L([[612, 278], [612, 32]], 'ac', true);
      s += L([[130, 282], [130, 304]], 'ac') + curve(130, 510, 304, t => -5 * Math.sin(t * Math.PI * 18), 'ac') + L([[510, 304], [510, 284]], 'ac', true);
      s += T(320, 326, 'physical medium: bits as signals', 'mu');
      return s;
    }),
    { note: 'ISO · work began 1977 · published 1984 (ISO 7498). Units: data → segment → packet → frame → bits.' }
  ],

  'c1-tcpip': [
    { h: 'OSI (7) vs TCP/IP (4)' },
    fig(640, 290, () => {
      const names = ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data link', 'Physical'], y = k => 30 + k * 36;
      let s = T(135, 20, 'OSI', 'tx b') + T(505, 20, 'TCP/IP', 'tx b');
      names.forEach((n, k) => { s += R(40, y(k), 190, 30, n, null, 'dim sm', 4); });
      [[0, 3, 'Application', 'HTTP · FTP · DNS · SMTP', 'a'], [3, 1, 'Transport', 'TCP · UDP', 'u3'], [4, 1, 'Internet', 'IP · ICMP · ARP', 'u2'], [5, 2, 'Host-to-network', 'Ethernet · Wi-Fi', 'u1']].forEach(([k, n, t, sub, c]) => {
        const top = y(k), h = n * 36 - 6; s += R(410, top, 190, h, t, sub, c) + L([[234, top + 2], [244, top + 2], [244, top + h - 2], [234, top + h - 2]], 'ln') + A(246, top + h / 2, 406, top + h / 2, 'ln dash');
      });
      return s;
    })
  ],

  'c1-design': [
    { h: 'Service primitives in a client–server exchange' },
    fig(640, 330, () => seq(190, 450, 50, 320, 'Client', 'Server', [
      [95, 1, 'CONNECT (request)'], [130, -1, 'ACCEPT'], [175, 1, 'SEND request', { c: 'ac' }], [225, -1, 'SEND reply', { c: 'ac' }], [270, 1, 'DISCONNECT'], [300, -1, 'DISCONNECT']
    ], [[500, 70, 'LISTEN (waits)', 'hn', 'start'], [500, 198, 'RECEIVE', 'hn', 'start'], [140, 248, 'RECEIVE', 'hn', 'end'], [40, 120, 'connection-oriented =', 'mu', 'start'], [40, 136, 'set up → use → release', 'mu', 'start']]))
  ],

  'c1-signals': [
    { h: 'Signals and what damages them' },
    fig(640, 190, () => {
      let s = '';
      const panel = (x0, path, t, sub) => L([[x0, 85], [x0 + 145, 85]], 'ln dim') + path + T(x0 + 72, 158, t, 'tx b') + T(x0 + 72, 175, sub, 'mu');
      s += panel(10, curve(10, 150, 85, t => -30 * Math.sin(t * Math.PI * 4)), 'Analog', 'continuous values');
      const bits = [1, 0, 1, 1, 0, 1, 0], dp = []; bits.forEach((b, i) => { const yy = b ? 55 : 115; dp.push([170 + i * 20, yy], [190 + i * 20, yy]); });
      s += panel(170, L(dp, 'ac'), 'Digital', 'discrete 0 / 1');
      s += panel(330, curve(330, 470, 85, t => -32 * (1 - 0.82 * t) * Math.sin(t * Math.PI * 6)), 'Attenuation', 'weaker with distance');
      s += panel(490, curve(490, 630, 85, (t, i) => -26 * Math.sin(t * Math.PI * 4) + (((i * 7919) % 13) - 6) * 1.6), 'Noise', 'junk added');
      return s;
    }),
    { grid: [{ t: 'Nyquist', s: 'no noise · bit rate = 2B log₂L', tone: 'u2' }, { t: 'Shannon', s: 'with noise · C = B log₂(1 + SNR)', tone: 'u3' }] },
    { note: '3000 Hz, L = 2 → 2 × 3000 × 1 = 6 kbps · 4 kHz, 100 kbps → log₂(1 + SNR) = 25 → SNR ≈ 75.26 dB' }
  ],

  'c1-media': [
    { h: 'Guided media: what each cable looks like' },
    fig(640, 230, () =>
      curve(25, 195, 75, t => 14 * Math.sin(t * Math.PI * 8), 'ln u1s') + curve(25, 195, 75, t => -14 * Math.sin(t * Math.PI * 8), 'ac') +
      T(110, 175, 'Twisted pair', 'tx b') + T(110, 192, 'copper · UTP / STP · RJ-45', 'mu') + T(110, 120, 'twists cancel interference', 'hn') +
      N(310, 78, 40, '', 'dim') + N(310, 78, 31, '', 'u2') + N(310, 78, 21, '', 'dim') + N(310, 78, 8, '', 'a') +
      T(360, 40, 'jacket', 'mu', 'start') + T(360, 56, 'shield (braid)', 'mu', 'start') + T(360, 72, 'insulator', 'mu', 'start') + T(360, 88, 'copper core', 'mu', 'start') +
      T(310, 175, 'Coaxial cable', 'tx b') + T(310, 192, 'RG-59 / RG-6 · BNC · cable TV', 'mu') +
      R(440, 50, 190, 56, '', null, 'u2', 28) + R(440, 66, 190, 24, '', null, 'a', 12) +
      L([[446, 70], [478, 86], [510, 70], [542, 86], [574, 70], [606, 86], [626, 78]], 'ac', true) +
      T(535, 44, 'cladding (lower refractive index)', 'mu') + T(535, 122, 'core · light bounces (TIR)', 'mu') +
      T(535, 175, 'Optical fibre', 'tx b') + T(535, 192, 'light · fastest · immune to EMI', 'mu') +
      T(320, 222, 'cost & speed: twisted pair  <  coax  <  fibre', 'hn')
    ),
    { tree: { t: 'Transmission media', tone: 'a', kids: [{ t: 'Guided (wired)', tone: 'u1', kids: ['Twisted pair', 'Coaxial', 'Optical fibre'] }, { t: 'Unguided (wireless)', tone: 'u2', kids: ['Radio · omni', 'Microwave · line of sight', 'Infrared · short range'] }] } }
  ],

  'c1-mux': [
    { h: 'Many signals, one link' },
    fig(640, 200, () => {
      let s = '';
      [[50, 'Signal 1', 'u1s'], [100, 'Signal 2', 'u2s'], [150, 'Signal 3', 'u3s']].forEach(([y, t, c]) => { s += T(20, y - 6, t, 'mu', 'start') + L([[20, y], [148, y]], 'ln ' + c); });
      s += P('M150 30L210 62L210 138L150 170Z', 'ac') + T(182, 104, 'MUX', 'tx b');
      s += L([[210, 100], [430, 100]], 'ac');
      ['1', '2', '3', '1', '2', '3'].forEach((t, k) => { s += R(236 + k * 28, 68, 26, 22, t, null, 'u' + t + ' sm', 3); });
      s += T(320, 60, 'TDM frame: each source gets its slot', 'hn') + T(320, 124, 'one link (FDM · TDM · WDM)', 'mu');
      s += P('M430 62L490 30L490 170L430 138Z', 'ac') + T(462, 104, 'DEMUX', 'tx b');
      [50, 100, 150].forEach((y, k) => { s += A(490, y, 618, y, 'ln u' + (k + 1) + 's'); });
      return s;
    }),
    { grid: [{ t: 'FDM', s: 'frequency bands · analog', tone: 'u1' }, { t: 'TDM', s: 'time slots · digital', tone: 'u2' }, { t: 'WDM', s: 'light wavelengths · fibre', tone: 'u3' }] }
  ],

  'c1-wireless': [
    { h: 'Wi-Fi BSS and Bluetooth' },
    fig(640, 220, () =>
      pc(60, 60, '💻') + pc(160, 60, '💻') + pc(110, 135, '💻') + L([[78, 60], [142, 60]], 'ln dash') + L([[68, 72], [102, 124]], 'ln dash') + L([[152, 72], [118, 124]], 'ln dash') +
      T(110, 190, 'Ad hoc BSS', 'tx b') + T(110, 206, 'no access point', 'mu') +
      R(298, 40, 44, 26, 'AP', null, 'a sm', 5) + L([[320, 40], [320, 20]], 'ln') + T(320, 15, 'to wired network', 'mu') +
      [[250, 140], [320, 150], [390, 140]].map(([x, y]) => L([[320, 66], [x, y - 12]], 'ln dash') + pc(x, y, '📱')).join('') +
      T(320, 190, 'Infrastructure BSS', 'tx b') + T(320, 206, 'stations talk via the AP', 'mu') +
      N(475, 70, 15, 'P', 'a') + [[445, 140], [495, 145]].map(([x, y]) => L([[475, 70], [x, y]], 'ln dash') + N(x, y, 12, 'S', 'u1')).join('') +
      L([[475, 70], [555, 105]], 'ln dash') + N(555, 105, 15, 'S/P', 'u3') + [[610, 55], [612, 150]].map(([x, y]) => L([[555, 105], [x, y]], 'ln dash') + N(x, y, 12, 'S', 'u2')).join('') +
      T(530, 190, 'Bluetooth: piconets → scatternet', 'tx b') + T(530, 206, '1 primary + up to 7 secondaries', 'mu')
    )
  ],

  'c2-dll': [
    { h: 'A frame, and hop-to-hop delivery' },
    fig(640, 230, () =>
      R(60, 20, 110, 40, 'Header', 'MAC addresses', 'u1', 0) + R(170, 20, 300, 40, 'Payload', 'packet from the network layer', 'a', 0) + R(470, 20, 110, 40, 'Trailer', 'CRC check bits', 'u1', 0) +
      T(320, 80, 'frame = header + payload + trailer', 'hn') +
      A(60, 112, 580, 112, 'ln dash', 'network layer: source → destination (end to end)', 'mu') +
      R(25, 140, 70, 34, 'Host A', null, 'u1 sm') + R(195, 140, 60, 34, 'R1', null, 'a sm') + R(375, 140, 60, 34, 'R2', null, 'a sm') + R(545, 140, 70, 34, 'Host B', null, 'u2 sm') +
      A(96, 157, 192, 157, 'ac', 'hop 1') + A(256, 157, 372, 157, 'ac', 'hop 2') + A(436, 157, 542, 157, 'ac', 'hop 3') +
      T(320, 205, 'data link layer: one hop at a time, a new frame on every link', 'mu')
    )
  ],

  'c2-error': [
    { h: 'Hamming code (m = 4 data bits, r = 3 parity bits)' },
    fig(640, 205, () => {
      const lab = ['P1', 'P2', 'D3', 'P4', 'D5', 'D6', 'D7'], par = [0, 1, 3]; let s = '';
      lab.forEach((t, i) => { const x = 140 + i * 62; s += T(x + 28, 22, i + 1, 'tm') + R(x, 30, 56, 30, t, null, par.includes(i) ? 'a' : 'dim', 4) + T(x + 28, 76, (i + 1).toString(2).padStart(3, '0'), 'tm'); });
      [['P1 checks 1, 3, 5, 7', [0, 2, 4, 6], 110], ['P2 checks 2, 3, 6, 7', [1, 2, 5, 6], 140], ['P4 checks 4, 5, 6, 7', [3, 4, 5, 6], 170]].forEach(([t, ps, y]) => {
        s += T(20, y + 4, t, 'mu', 'start') + L([[140, y], [574, y]], 'ln dim'); ps.forEach(p => { s += N(168 + p * 62, y, 6, '', 'a'); });
      });
      s += T(320, 198, 'parity bits sit at powers of 2 · 2ʳ ≥ m + r + 1 → 8 ≥ 4 + 3 + 1', 'hn');
      return s;
    }),
    { h: 'Hamming distance = XOR, then count the 1s' },
    { cells: ['0', '0', '0', '0', '0'], cap: 'word 1' },
    { cells: ['1', '0', '1', '0', '1'], cap: 'word 2' },
    { cells: ['1', '0', '1', '0', '1'], cap: 'XOR → three 1s → distance 3', hl: true }
  ],

  'c2-crc': [
    { h: 'PYQ Q8 · long division (mod-2)' },
    crcFig('11001001', '1001'),
    { note: 'Receiver: divide 11001001011 by 1001 → remainder 000 → no error.' }
  ],

  'c2-sliding': [
    { h: 'Sender window (Go-Back-N, m = 3)' },
    fig(640, 95, () => {
      let s = ''; ['0', '1', '2', '3', '4', '5', '6', '7', '0', '1'].forEach((t, k) => { s += R(120 + k * 40, 30, 36, 28, t, null, k < 2 ? 'dim sm' : k < 9 ? 'u2 sm' : 'sm', 3); });
      s += R(198, 24, 7 * 40 + 2, 40, '', null, 'a dash', 6) + T(140, 18, 'sent + ACKed', 'mu') + T(338, 18, 'window = 2³ − 1 = 7 frames may be in flight', 'hn') + T(500, 80, 'slides right as ACKs arrive →', 'mu') + T(20, 48, 'sender', 'tx b', 'start');
      return s;
    }),
    { h: 'Frame 2 is lost: what each protocol does' },
    fig(640, 400, () => {
      let s = '';
      s += T(105, 18, 'Stop-and-Wait ARQ', 'tx b') + seq(45, 175, 62, 380, 'S', 'R', [[80, 1, 'F0'], [112, -1, 'ACK1'], [144, 1, 'F1', { lost: true }], [230, 1, 'F1 (again)', { c: 'ac' }], [262, -1, 'ACK0']], [[52, 200, 'timeout', 'hn', 'start']], 24);
      s += T(320, 18, 'Go-Back-N', 'tx b') + seq(260, 390, 62, 380, 'S', 'R', [[80, 1, 'F0'], [104, 1, 'F1'], [128, 1, 'F2', { lost: true }], [152, 1, 'F3'], [190, -1, 'ACK2'], [250, 1, 'F2', { c: 'ac' }], [278, 1, 'F3', { c: 'ac' }], [320, -1, 'ACK4']], [[398, 176, 'F3 discarded', 'hn', 'start'], [266, 232, 'timeout', 'hn', 'start']], 24);
      s += T(535, 18, 'Selective Repeat', 'tx b') + seq(475, 605, 62, 380, 'S', 'R', [[80, 1, 'F0'], [104, 1, 'F1'], [128, 1, 'F2', { lost: true }], [152, 1, 'F3'], [196, -1, 'NAK2', { c: 'bad' }], [246, 1, 'F2 only', { c: 'ac' }], [292, -1, 'ACK4']], [[598, 176, 'F3 buffered', 'hn', 'end']], 24);
      s += T(320, 396, 'GBN resends 2 AND 3 · SR resends only 2', 'hn');
      return s;
    })
  ],

  'c2-hdlc': [
    { h: 'PPP frame' },
    fig(640, 215, () => {
      let s = '', x = 20;
      [['Flag', 70, '01111110', 'a'], ['Address', 80, '11111111', 'u1'], ['Control', 80, '00000011', 'u1'], ['Protocol', 80, '1–2 bytes', 'u2'], ['Information', 150, 'variable', 'dim'], ['FCS', 70, '2–4 bytes', 'u3'], ['Flag', 70, '01111110', 'a']].forEach(([t, w, v, c]) => { s += R(x, 12, w, 34, t, null, c, 0) + T(x + w / 2, 64, v, 'tm'); x += w; });
      s += T(160, 100, 'HDLC · Unbalanced (NRM)', 'tx b') + R(105, 112, 110, 30, 'Primary', null, 'a sm') + [[50, 'Secondary'], [270, 'Secondary']].map(([cx, t]) => L([[160, 142], [cx, 178]], 'ln', true) + R(cx - 50, 180, 100, 28, t, null, 'u1 sm')).join('') + T(160, 168, 'commands ↓ responses ↑', 'mu');
      s += T(480, 100, 'HDLC · Balanced (ABM)', 'tx b') + R(360, 150, 100, 30, 'Combined', null, 'u2 sm') + R(520, 150, 100, 30, 'Combined', null, 'u2 sm') + A(462, 160, 516, 160, 'ac') + A(518, 172, 464, 172, 'ac') + T(490, 140, 'both send commands + responses', 'mu');
      return s;
    }),
    { h: 'PPP phases' },
    { flow: [{ t: 'Dead', tone: 'dim' }, { t: 'Establish', s: 'LCP', tone: 'u1' }, { t: 'Authenticate', s: 'PAP/CHAP', tone: 'u2' }, { t: 'Network', s: 'NCP', tone: 'u3' }, { t: 'Open', s: 'data', tone: 'ok' }, { t: 'Terminate', tone: 'warn' }] }
  ],

  'c2-mac': [
    { h: 'Pure ALOHA: frames overlap → collision' },
    fig(640, 235, () =>
      T(20, 55, 'Station A', 'tx b', 'start') + T(20, 100, 'Station B', 'tx b', 'start') + T(20, 145, 'Station C', 'tx b', 'start') +
      R(165, 38, 90, 26, 'frame A', null, 'bad sm', 3) + R(240, 83, 90, 26, 'frame B', null, 'bad sm', 3) + R(430, 128, 90, 26, 'frame C', null, 'ok sm', 3) +
      T(250, 28, '✗ collision: both lost', 'xx2') + T(475, 118, '✓ alone, delivered', 'mu') +
      A(100, 180, 625, 180, 'ln') + T(625, 198, 'time', 'mu', 'end') +
      L([[150, 166], [150, 194]], 'ac') + L([[330, 166], [330, 194]], 'ac') + L([[150, 190], [330, 190]], 'ac') + T(240, 215, 'vulnerable time = 2 × Tfr (any start here collides with B)', 'hn') +
      L([[240, 112], [240, 176]], 'ln dash')
    ),
    { grid: [{ t: 'Pure ALOHA', s: 'S = G e^(−2G) · max 18.4% at G = ½', tone: 'warn' }, { t: 'Slotted ALOHA', s: 'S = G e^(−G) · max 36.8% at G = 1', tone: 'ok' }, { t: 'CSMA/CD', s: 'L ≥ 2 · Tp · B (Ethernet)', tone: 'u2' }, { t: 'CSMA/CA', s: 'IFS · contention window · RTS/CTS (Wi-Fi)', tone: 'u3' }] },
    { tree: { t: 'Multiple access', tone: 'a', kids: [{ t: 'Random', tone: 'u1', kids: ['ALOHA', 'CSMA', 'CSMA/CD', 'CSMA/CA'] }, { t: 'Controlled', tone: 'u2', kids: ['Reservation', 'Polling', 'Token passing'] }, { t: 'Channelization', tone: 'u3', kids: ['FDMA', 'TDMA', 'CDMA'] }] } }
  ],

  'c2-netlayer': [
    { h: 'Datagram vs virtual circuit' },
    fig(640, 220, () => {
      const P0 = { H1: [30, 100], A: [130, 100], B: [260, 40], C: [260, 160], E: [400, 100], F: [510, 100], H2: [605, 100] };
      let s = '';
      [['A', 'B'], ['A', 'C'], ['B', 'C'], ['B', 'E'], ['C', 'E'], ['E', 'F']].forEach(([a, b]) => { s += E(P0[a], P0[b], 'ln dim', false, 17); });
      s += E(P0.H1, P0.A, 'ln', false, 18, 17) + E(P0.F, P0.H2, 'ln', false, 17, 18);
      s += E(P0.A, P0.B, 'ac', true, 17) + E(P0.B, P0.E, 'ac', true, 17) + E(P0.A, P0.C, 'ln dash', true, 17) + E(P0.C, P0.E, 'ln dash', true, 17);
      s += T(185, 55, 'packet 1', 'hn') + T(185, 160, 'packet 2', 'hn');
      ['A', 'B', 'C', 'E', 'F'].forEach(k => { s += N(P0[k][0], P0[k][1], 17, k, 'a'); });
      s += pc(30, 100, 'H1') + pc(605, 100, 'H2');
      s += T(320, 200, 'datagram: each packet routed on its own · virtual circuit: one fixed path, set up first', 'mu');
      return s;
    })
  ],

  'c2-ipaddr': [
    { h: 'Classful IPv4: the first bits decide the class' },
    fig(640, 235, () => {
      const rows = [['A · 0–127', '/8 · 255.0.0.0', [['0', 1, 'a'], ['network 7', 7, 'u2'], ['host 24', 24, 'dim']]], ['B · 128–191', '/16 · 255.255.0.0', [['10', 2, 'a'], ['network 14', 14, 'u2'], ['host 16', 16, 'dim']]], ['C · 192–223', '/24 · 255.255.255.0', [['110', 3, 'a'], ['network 21', 21, 'u2'], ['host 8', 8, 'dim']]], ['D · 224–239', 'multicast', [['1110', 4, 'a'], ['multicast group', 28, 'u3']]], ['E · 240–255', 'reserved', [['1111', 4, 'a'], ['reserved', 28, 'dim']]]];
      let s = [0, 8, 16, 24, 31].map(b => T(170 + (b === 31 ? 450 : b / 32 * 450), 14, b, 'tm', b === 31 ? 'end' : b ? 'middle' : 'start')).join('');
      rows.forEach(([n, m, cells], k) => { const y = 22 + k * 42; s += T(20, y + 10, n, 'tx b', 'start') + T(20, y + 31, m, 'mu', 'start') + bar(170, y, 450, cells, 28); });
      return s;
    })
  ],

  'c2-subnet': [
    { h: 'PYQ Q2 · 25 hosts → /27 → 255.255.255.224' },
    fig(640, 240, () => {
      let s = ''; const x0 = 40, cw = 17.5;
      for (let b = 0; b < 32; b++) s += R(x0 + b * cw, 34, cw, 24, b < 27 ? '1' : '0', null, (b < 27 ? 'a' : 'u2') + ' xs', 0);
      [8, 16, 24].forEach(b => { s += L([[x0 + b * cw, 28], [x0 + b * cw, 64]], 'ln'); });
      ['255', '255', '255', '224'].forEach((v, k) => { s += T(x0 + (k * 8 + 4) * cw, 80, v, 'mono b'); });
      s += T(x0 + 13.5 * cw, 22, 'network bits = 27', 'hn') + T(x0 + 29.5 * cw, 22, 'host = 5', 'hn');
      s += T(320, 110, '2⁵ − 2 = 30 ≥ 25 hosts ✓  (2⁴ − 2 = 14 is too few)', 'mu');
      const lx = 60, lw = 520, X = v => lx + v / 31 * lw;
      s += L([[lx, 160], [lx + lw, 160]], 'ac');
      [[0, '.0', 'network', 0, 0, 188], [1, '.1', 'gateway / 1st host', 6, 52, 204], [30, '.30', 'last host', -8, -48, 188], [31, '.31', 'broadcast', 8, 22, 204]].forEach(([v, t, d, tx, dx, dy]) => { s += L([[X(v), 150], [X(v), 170]], 'ln') + T(X(v) + tx, 142, t, 'mono b') + T(X(v) + dx, dy, d, 'mu'); });
      s += T(320, 228, 'subnet 192.168.1.0/27 → usable hosts 192.168.1.1 – 192.168.1.30', 'hn');
      return s;
    }),
    { h: '/24 split into four /26 subnets' },
    { cells: ['.0 – .63', '.64 – .127', '.128 – .191', '.192 – .255'], cap: 'mask 255.255.255.192 · 62 hosts each' }
  ],

  'c2-routing': [
    { h: 'PYQ Q7 · Dijkstra from R1 (shortest-path tree in colour)' },
    fig(640, 265, () => {
      const P0 = { R1: [60, 130], R2: [215, 50], R3: [215, 210], R4: [400, 50], R5: [400, 210], R6: [565, 130] };
      const ed = [['R1', 'R2', 6, 0], ['R1', 'R3', 3, 1], ['R2', 'R3', 2, 1], ['R2', 'R4', 7, 1], ['R3', 'R5', 9, 1], ['R4', 'R5', 1, 0], ['R4', 'R6', 8, 0], ['R5', 'R6', 4, 1]];
      const dist = { R1: 0, R2: 5, R3: 3, R4: 12, R5: 12, R6: 16 };
      let s = '';
      ed.forEach(([a, b, w, on]) => { const A0 = P0[a], B0 = P0[b]; s += E(A0, B0, on ? 'ac' : 'ln dim', false, 21); s += T((A0[0] + B0[0]) / 2 + (a === 'R2' && b === 'R3' ? 12 : 0), (A0[1] + B0[1]) / 2 - 7, w, on ? 'w ac2' : 'w'); });
      Object.entries(P0).forEach(([k, [x, y]]) => { s += N(x, y, 21, k, k === 'R1' ? 'a' : 'u2') + T(x, y + (y > 130 ? 38 : y < 130 ? -28 : 38), `d = ${dist[k]}`, 'mono ac2'); });
      return s;
    }),
    { cells: ['R3 = 3', 'R2 = 5 (via R3)', 'R4 = 12', 'R5 = 12', 'R6 = 16 (via R5)'], cap: 'routing table of R1' }
  ],

  'c2-congestion': [
    { h: 'Leaky bucket vs token bucket' },
    fig(640, 240, () => {
      let s = '';
      [[95, 14, 10], [112, 22, 8], [125, 8, 12], [140, 26, 9], [150, 12, 7], [168, 20, 11], [182, 8, 8]].forEach(([x, y, w]) => { s += R(x, y, w, w, '', null, 'a', 2); });
      s += T(225, 24, 'bursty input', 'mu', 'start') + A(160, 44, 160, 64);
      s += P('M90 66L230 66L205 150L115 150Z', 'ln') + L([[100, 100], [220, 100]], 'ln u2s dash') + T(160, 128, 'queue', 'mu');
      s += L([[230, 66], [262, 52]], 'ln', true) + T(268, 50, 'full → packets dropped', 'xx3', 'start');
      [166, 186, 206].forEach(y => { s += R(155, y, 10, 10, '', null, 'ok', 2); });
      s += T(180, 196, 'steady, fixed rate', 'hn', 'start') + T(160, 232, 'Leaky bucket', 'tx b');
      s += T(480, 16, '1 token every Δt', 'hn') + [30, 46].map(y => N(480, y, 5, '', 'a')).join('') + A(480, 52, 480, 64);
      s += P('M410 66L550 66L525 150L435 150Z', 'ln') + [[450, 135], [468, 135], [486, 135], [504, 135], [459, 120], [477, 120], [495, 120]].map(([x, y]) => N(x, y, 6, '', 'a')).join('') + T(480, 104, 'saved tokens', 'mu');
      [350, 366, 382].forEach(x => { s += R(x, 175, 12, 12, '', null, 'u2', 2); });
      s += A(398, 181, 468, 181) + R(470, 170, 22, 22, '🔑', null, 'a sm', 4) + A(494, 181, 600, 181, 'ac') + T(565, 172, 'send with a token', 'lb') + T(520, 210, 'saved tokens → bursts allowed', 'hn');
      s += T(480, 232, 'Token bucket', 'tx b');
      return s;
    }),
    { tree: { t: 'Congestion control', tone: 'a', kids: [{ t: 'Open loop (prevent)', tone: 'u1', kids: ['Retransmission', 'Window', 'Acknowledgement', 'Discarding', 'Admission'] }, { t: 'Closed loop (remove)', tone: 'u2', kids: ['Back pressure', 'Choke packet', 'Implicit signalling', 'Explicit signalling'] }] } }
  ],

  'c3-ipv6': [
    { h: 'IPv4 header (20–60 bytes)' },
    fig(640, 265, () => hdr(120, 22, 480, [[['Version', 4], ['HLEN', 4], ['Service type', 8], ['Total length', 16]], [['Identification', 16], ['Flags', 3], ['Fragment offset', 13]], [['TTL', 8], ['Protocol', 8], ['Header checksum', 16, 'u2']], [['Source IP address', 32, 'a']], [['Destination IP address', 32, 'a']], [['Options + padding (0–40 B)', 32, 'dim']]]) + brace(108, 22, 202, '20 B')),
    { h: 'IPv6 base header (fixed 40 bytes)' },
    fig(640, 200, () => hdr(120, 22, 480, [[['Ver', 4], ['Traffic class', 8], ['Flow label', 20, 'u3']], [['Payload length', 16], ['Next header', 8], ['Hop limit', 8]], { c: [['Source address (128 bits)', 32, 'a']], h: 50 }, { c: [['Destination address (128 bits)', 32, 'a']], h: 50 }]) + brace(108, 22, 194, '40 B')),
    { grid: [{ t: 'IPv4', s: '32-bit · checksum · fragments in routers', tone: 'u1' }, { t: 'IPv6', s: '128-bit · no checksum · flow label · IPsec built in', tone: 'u2' }] }
  ],

  'c3-tcp': [
    { h: 'Open → data → close' },
    fig(640, 375, () => seq(190, 470, 50, 360, 'Client', 'Server', [
      [80, 1, 'SYN · seq = 8000'], [118, -1, 'SYN + ACK · seq = 15000, ack = 8001'], [156, 1, 'ACK · ack = 15001'],
      [200, 1, 'seq = 8001 · bytes 8001–9000', { c: 'ac' }], [240, -1, 'ACK · ack = 9001'],
      [282, 1, 'FIN'], [314, -1, 'FIN + ACK'], [344, 1, 'ACK']
    ], [[40, 120, '1 · open', 'th', 'start'], [40, 125 + 14, '3-way handshake', 'mu', 'start'], [40, 222, '2 · data', 'th', 'start'], [40, 316, '3 · close', 'th', 'start']])),
    { h: 'TCP header (20–60 bytes)' },
    fig(640, 265, () => hdr(120, 22, 480, [[['Source port', 16], ['Destination port', 16]], [['Sequence number', 32, 'a']], [['Acknowledgement number', 32, 'a']], [['HLEN', 4], ['Rsvd', 6], ['Flags', 6, 'u3', 'U A P R S F'], ['Window size', 16]], [['Checksum', 16, 'u2'], ['Urgent pointer', 16]], [['Options + padding (0–40 B)', 32, 'dim']]]) + brace(108, 22, 202, '20 B')),
    { h: 'PYQ Q12(b) · seq = number of the first byte' },
    { cells: ['10001', '11001', '12001', '13001', '14001'], cap: 'each segment carries 1000 bytes → +1000' }
  ],

  'c3-udp': [
    { h: 'PYQ Q13(b) · UDP header 0045000D0058FE20' },
    fig(640, 185, () => hdr(80, 22, 520, [[['Source port: 0045 = 69', 16, 'u1'], ['Dest. port: 000D = 13', 16, 'u2']], [['Total length: 0058 = 88 B', 16, 'a'], ['Checksum: FE20', 16, 'dim']], { c: [['Data = 88 − 8 = 80 bytes', 32, 'ok']], h: 40 }]) + brace(68, 22, 94, '8 B') + T(340, 175, 'cut the hex into 4-digit groups · 0x45 = 4 × 16 + 5 = 69 · 0x58 = 5 × 16 + 8 = 88', 'hn')),
    { grid: [{ t: 'TCP', s: 'connection · reliable · ordered · 20–60 B header', tone: 'u2' }, { t: 'UDP', s: 'connectionless · fast · no ACK · 8 B header', tone: 'u3' }] }
  ],

  'c3-dns': [
    { h: 'Domain name space (inverted tree)' },
    fig(640, 300, () => {
      const nodes = { root: [320, 28, '.'], arpa: [70, 95, 'arpa'], com: [195, 95, 'com'], edu: [320, 95, 'edu'], org: [445, 95, 'org'], in: [570, 95, 'in'], google: [150, 165, 'google'], mhhe: [240, 165, 'mhhe'], fhda: [320, 165, 'fhda'], atc: [320, 220, 'atc'], ch: [320, 275, 'challenger'] };
      const ed = [['root', 'arpa'], ['root', 'com'], ['root', 'edu', 1], ['root', 'org'], ['root', 'in'], ['com', 'google'], ['com', 'mhhe'], ['edu', 'fhda', 1], ['fhda', 'atc', 1], ['atc', 'ch', 1]];
      let s = '';
      ed.forEach(([a, b, on]) => { s += L([[nodes[a][0], nodes[a][1] + 12], [nodes[b][0], nodes[b][1] - 12]], on ? 'ac' : 'ln'); });
      Object.entries(nodes).forEach(([k, [x, y, t]]) => { const w = t.length * 8 + 22; s += R(x - w / 2, y - 12, w, 24, t, null, ['edu', 'fhda', 'atc', 'ch'].includes(k) ? 'a sm' : k === 'root' ? 'u2 sm' : 'sm', 12); });
      s += T(390, 280, '← FQDN: challenger.atc.fhda.edu.', 'hn', 'start') + T(40, 60, 'root', 'mu', 'start') + T(40, 128, 'top-level domains', 'mu', 'start');
      return s;
    }),
    { h: 'Recursive resolution of google.com' },
    fig(640, 190, () =>
      pc(45, 95, '💻') + R(150, 78, 110, 34, 'Local DNS', 'resolver (ISP)', 'u1') + R(420, 10, 150, 32, 'Root server', null, 'a sm') + R(420, 80, 150, 32, 'TLD server (.com)', null, 'u2 sm') + R(420, 150, 150, 32, 'Authoritative', null, 'u3 sm') +
      A(64, 90, 146, 90, 'ln', '① google.com?') + A(146, 104, 66, 104, 'ac', '⑧ 142.250.x.x', 'lb', 16) +
      A(262, 84, 416, 30, 'ln', '② ③') + A(262, 95, 416, 96, 'ln', '④ ⑤') + A(262, 106, 416, 164, 'ln', '⑥ ⑦') +
      T(320, 186, 'recursive: the local server asks everyone and returns the final answer', 'mu')
    )
  ],

  'c3-app': [
    { h: 'How an email travels' },
    fig(640, 215, () =>
      R(15, 30, 90, 40, 'Alice', 'user agent', 'u1') + A(107, 50, 153, 50, 'ln') + R(155, 30, 100, 40, 'MTA client', null, 'a sm') +
      A(257, 50, 290, 50, 'ac', 'SMTP') + P('M300 30q15-24 45-10q20-18 45 2q30 0 25 25q12 24-20 25q-15 18-40 4q-30 14-50-6q-25 0-15-20q-10-22 10-20z', 'ln') + T(343, 54, 'Internet', 'tx b') +
      A(392, 50, 430, 50, 'ac', 'SMTP') + R(432, 30, 100, 40, 'MTA server', null, 'a sm') +
      A(482, 72, 482, 118) + R(437, 120, 90, 36, 'Mailbox', null, 'u2 sm') + A(529, 138, 568, 138, 'ln', 'POP3 / IMAP') + R(570, 120, 60, 40, 'Bob', 'UA', 'u2') +
      T(320, 196, 'SMTP pushes mail (port 25) · POP3 (110) downloads · IMAP (143) keeps it on the server', 'mu')
    ),
    { h: 'Ports to remember' },
    { cells: ['FTP 20/21', 'SSH 22', 'TELNET 23', 'SMTP 25', 'DNS 53', 'TFTP 69', 'HTTP 80', 'POP3 110', 'IMAP 143', 'SNMP 161', 'HTTPS 443'] }
  ],

  'c3-crypto': [
    { h: 'Symmetric vs asymmetric' },
    fig(640, 260, () => {
      const row = (y, k1, k2, kc1, kc2) => R(15, y, 90, 34, 'Plaintext', 'Alice', 'u1') + A(107, y + 17, 143, y + 17) + R(145, y, 100, 34, 'Encrypt', null, 'a') + A(247, y + 17, 283, y + 17, 'ac') + R(285, y, 100, 34, 'x#9@q!', 'ciphertext', 'bad') + A(387, y + 17, 423, y + 17, 'ac') + R(425, y, 100, 34, 'Decrypt', null, 'a') + A(527, y + 17, 543, y + 17) + R(545, y, 85, 34, 'Plaintext', 'Bob', 'u2') + R(145, y - 40, 100, 26, k1, null, kc1 + ' sm', 13) + L([[195, y - 14], [195, y - 2]], 'ln', true) + R(425, y - 40, 100, 26, k2, null, kc2 + ' sm', 13) + L([[475, y - 14], [475, y - 2]], 'ln', true);
      return T(20, 18, 'SYMMETRIC · one shared secret key', 'th', 'start') + row(70, '🔑 key K', '🔑 same key K', 'u3', 'u3') + L([[247, 43], [423, 43]], 'ln dash') + T(335, 38, 'shared secretly', 'mu') +
        T(20, 148, 'ASYMMETRIC · public key locks, private key unlocks', 'th', 'start') + row(205, '🔓 Bob\'s public', '🔐 Bob\'s private', 'u2', 'u1') + T(335, 252, 'anyone can lock with Bob\'s public key · only Bob can unlock', 'hn');
    })
  ],

  'c3-firewall': [
    { h: 'A firewall checks every packet against its rules' },
    fig(640, 235, () =>
      R(15, 35, 210, 150, '', null, 'ok dash', 14) + T(120, 58, 'Internal network', 'tx b') + T(120, 74, 'trusted · private', 'mu') + pc(70, 115) + pc(120, 150) + pc(170, 115) +
      R(290, 20, 50, 180, '', null, 'a', 3) + [40, 70, 100, 130, 160].map(y => L([[290, y], [340, y]], 'ln')).join('') + T(315, 14, 'firewall', 'hn') +
      R(405, 35, 220, 150, '', null, 'bad dash', 14) + T(515, 58, 'Internet', 'tx b') + T(515, 74, 'untrusted · public', 'mu') +
      A(470, 100, 344, 100, 'ac', '✓ HTTPS :443 allowed') + A(286, 100, 196, 112, 'ac') +
      A(470, 150, 345, 150, 'ln') + T(430, 142, 'telnet :23 blocked', 'lb') + T(352, 155, '✗', 'xx', 'start') +
      A(195, 165, 286, 178, 'ln') + A(344, 178, 470, 178, 'ln', 'outgoing checked too', 'lb', 14) +
      T(320, 222, 'rules: source / destination IP · port · protocol · connection state · default deny', 'mu')
    ),
    { h: 'Digital signature' },
    fig(640, 140, () =>
      R(10, 20, 90, 36, 'Message', null, 'u1') + A(102, 38, 128, 38) + R(130, 20, 80, 36, 'Hash', null, 'dim') + A(212, 38, 238, 38) + R(240, 20, 90, 36, 'Digest', null, 'dim') + A(332, 38, 358, 38) +
      R(360, 20, 150, 36, 'Encrypt', 'sender\'s PRIVATE key', 'a') + A(512, 38, 538, 38, 'ac') + R(540, 20, 90, 36, 'Signature', null, 'ok') +
      T(320, 92, 'receiver decrypts with the sender\'s PUBLIC key and compares hashes', 'mu') + T(320, 116, 'gives authentication · integrity · non-repudiation', 'hn')
    ),
    { grid: [{ t: '1st gen', s: 'packet filter · IP/TCP headers', tone: 'u1' }, { t: '2nd gen', s: 'stateful inspection', tone: 'u2' }, { t: '3rd gen', s: 'application layer', tone: 'u3' }] }
  ],

  'c3-case': [
    { h: 'Campus Area Network · three tiers' },
    fig(720, 285, () => {
      let s = R(270, 8, 100, 28, 'Internet', null, 'dim sm', 14) + L([[320, 36], [320, 52]], 'ln') + R(265, 52, 110, 28, 'Firewall + IDS', null, 'bad sm', 4) + L([[320, 80], [215, 110]], 'ln') + L([[320, 80], [425, 110]], 'ln');
      s += R(160, 110, 110, 30, 'Core switch', null, 'u3 sm', 4) + R(370, 110, 110, 30, 'Core switch', null, 'u3 sm', 4) + L([[270, 125], [370, 125]], 'ac') + T(320, 118, 'redundant', 'mu');
      const D = [[90, 'Block A'], [320, 'Library'], [550, 'Hostel']];
      D.forEach(([x, t]) => {
        s += L([[215, 140], [x, 175]], 'ln dim') + L([[425, 140], [x, 175]], 'ln dim') + R(x - 50, 175, 100, 28, t, null, 'u2 sm', 4);
        [[x - 35, 'switch'], [x + 35, 'AP']].forEach(([ax, at]) => { s += L([[x, 203], [ax, 225]], 'ln') + R(ax - 28, 225, 56, 22, at, null, 'u1 sm', 4) + L([[ax, 247], [ax, 258]], 'ln') + T(ax, 272, at === 'AP' ? '📱💻' : '🖥🖥', 'mu'); });
      });
      s += T(708, 128, 'core', 'th', 'end') + T(708, 192, 'distribution', 'th', 'end') + T(708, 240, 'access', 'th', 'end');
      return s;
    }),
    { h: 'Campus Wi-Fi rollout' },
    { flow: [{ t: 'Site survey', tone: 'u1' }, { t: 'AP + channel plan', s: '1 / 6 / 11', tone: 'u2' }, { t: 'Controller', tone: 'u3' }, { t: 'WPA3 / 802.1X', tone: 'a' }, { t: 'Monitor', tone: 'ok' }] }
  ]
};

export default FIG;
