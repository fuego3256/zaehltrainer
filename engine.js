// Spiellogik ohne Oberfläche. Karte = Zahl 0..51: Rang = c % 13 (0 = Ass), Farbe = c / 13.
const BJ = (() => {
  const rank = c => c % 13 + 1;
  const val = c => { const r = rank(c); return r === 1 ? 11 : Math.min(r, 10); };
  // Zählwerte nach Kartenwert 2..11
  const SYSTEMS = {
    hilo:  { name: 'Hi-Lo',    v: [1, 1, 1, 1, 1, 0, 0, 0, -1, -1] },
    ko:    { name: 'KO',       v: [1, 1, 1, 1, 1, 1, 0, 0, -1, -1] },
    hiopt: { name: 'Hi-Opt I', v: [0, 1, 1, 1, 1, 0, 0, 0, -1, 0] },
    omega: { name: 'Omega II', v: [1, 1, 2, 2, 2, 1, 0, -1, -2, 0] },
  };
  const tag = (c, sys = 'hilo') => SYSTEMS[sys].v[val(c) - 2];

  function total(cards) {
    let t = 0, aces = 0;
    for (const c of cards) { const v = val(c); t += v; if (v === 11) aces++; }
    while (t > 21 && aces) { t -= 10; aces--; }
    return { t, soft: aces > 0 };
  }
  const isBJ = cards => cards.length === 2 && total(cards).t === 21;

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const shoe = decks => shuffle(Array.from({ length: 52 * decks }, (_, i) => i % 52));

  // Basisstrategie für 4 bis 8 Decks.
  // kind: hard (Summe), soft (Summe), pair (Kartenwert 2..11); u: Dealerkarte 2..11
  // r: { h17, das, ls, peek }
  // H Karte, S Halten, D Verdoppeln sonst Karte, Ds Verdoppeln sonst Halten,
  // P Teilen, R Aufgeben sonst Karte, Rs sonst Halten, Rp sonst Teilen
  function code(kind, n, u, r) {
    const ls = r.ls && (r.peek || u !== 11), eu = !r.peek;
    const in_ = (a, b) => u >= a && u <= b;
    if (kind === 'pair') {
      if (n === 11) return eu && u === 11 ? 'H' : 'P';
      if (n === 10) return 'S';
      if (n === 9) return in_(2, 6) || in_(8, 9) ? 'P' : 'S';
      if (n === 8) {
        if (ls && eu && u === 10) return 'R';
        if (ls && r.h17 && u === 11) return 'Rp';
        return eu && u >= 10 ? 'H' : 'P';
      }
      if (n === 7 && in_(2, 7)) return 'P';
      if (n === 6 && in_(r.das ? 2 : 3, 6)) return 'P';
      if (n === 4 && r.das && in_(5, 6)) return 'P';
      if (n <= 3 && in_(r.das ? 2 : 4, 7)) return 'P';
      return code('hard', n * 2, u, r);
    }
    if (kind === 'soft') {
      if (n >= 20) return 'S';
      if (n === 19) return r.h17 && u === 6 ? 'Ds' : 'S';
      if (n === 18) return in_(r.h17 ? 2 : 3, 6) ? 'Ds' : u <= 8 ? 'S' : 'H';
      if (n === 17) return in_(3, 6) ? 'D' : 'H';
      if (n >= 15) return in_(4, 6) ? 'D' : 'H';
      if (n >= 13) return in_(5, 6) ? 'D' : 'H';
      return 'H';
    }
    if (ls) {
      if (n === 16 && u >= 9) return 'R';
      if (n === 15 && u === 10) return 'R';
      if (n === 14 && u === 10 && eu) return 'R';
      if (r.h17 && u === 11 && n === 15) return 'R';
      if (r.h17 && u === 11 && n === 17) return 'Rs';
    }
    if (n >= 17) return 'S';
    if (n >= 13) return u <= 6 ? 'S' : 'H';
    if (n === 12) return in_(4, 6) ? 'S' : 'H';
    if (n === 11) return u <= 9 || (!eu && (u === 10 || r.h17)) ? 'D' : 'H';
    if (n === 10) return u <= 9 ? 'D' : 'H';
    if (n === 9) return in_(3, 6) ? 'D' : 'H';
    return 'H';
  }

  // Indexspiele nach Hi-Lo: ab True Count i gilt hi, darunter lo (oder Basisstrategie)
  const DEV = [
    { k: 'hard', n: 16, u: 10, i: 0, hi: 'S', lo: 'H' },
    { k: 'hard', n: 15, u: 10, i: 4, hi: 'S', lo: 'H' },
    { k: 'pair', n: 10, u: 5, i: 5, hi: 'P', lo: 'S' },
    { k: 'pair', n: 10, u: 6, i: 4, hi: 'P', lo: 'S' },
    { k: 'hard', n: 10, u: 10, i: 4, hi: 'D', lo: 'H', ok: r => r.peek },
    { k: 'hard', n: 12, u: 3, i: 2, hi: 'S', lo: 'H' },
    { k: 'hard', n: 12, u: 2, i: 3, hi: 'S', lo: 'H' },
    { k: 'hard', n: 11, u: 11, i: 1, hi: 'D', lo: 'H', ok: r => r.peek && !r.h17 },
    { k: 'hard', n: 9, u: 2, i: 1, hi: 'D', lo: 'H' },
    { k: 'hard', n: 10, u: 11, i: 4, hi: 'D', lo: 'H', ok: r => r.peek },
    { k: 'hard', n: 9, u: 7, i: 3, hi: 'D', lo: 'H' },
    { k: 'hard', n: 16, u: 9, i: 5, hi: 'S', lo: 'H' },
    { k: 'hard', n: 13, u: 2, i: -1, hi: 'S', lo: 'H' },
    { k: 'hard', n: 12, u: 4, i: 0, hi: 'S', lo: 'H' },
    { k: 'hard', n: 12, u: 5, i: -2, hi: 'S', lo: 'H' },
    { k: 'hard', n: 12, u: 6, i: -1, hi: 'S', lo: 'H' },
    { k: 'hard', n: 13, u: 3, i: -2, hi: 'S', lo: 'H' },
  ];
  const DEV_R = [
    { k: 'hard', n: 14, u: 10, i: 3, hi: 'R', lo: 'H' },
    { k: 'hard', n: 15, u: 10, i: 0, hi: 'R', lo: 'H' },
    { k: 'hard', n: 15, u: 9, i: 2, hi: 'R', lo: 'H' },
    { k: 'hard', n: 15, u: 11, i: 1, hi: 'R', lo: 'H', ok: r => !r.h17 },
  ];

  function resolve(c, can) {
    if (c[0] === 'R') return can.surrender ? 'R' : c === 'Rs' ? 'S' : c === 'Rp' && can.split ? 'P' : 'H';
    if (c[0] === 'D') return can.double ? 'D' : c === 'Ds' ? 'S' : 'H';
    return c;
  }
  // tc = null: reine Basisstrategie. Liefert { a, dev } mit dev = benutztes Indexspiel
  function advise(cards, u, r, can, tc = null) {
    const { t, soft } = total(cards);
    let kind = soft ? 'soft' : 'hard', n = t;
    if (can.split && cards.length === 2 && val(cards[0]) === val(cards[1])) {
      const v = val(cards[0]);
      if (v === 10 || v === 11 || resolve(code('pair', v, u, r), can) === 'P') { kind = 'pair'; n = v; }
    }
    const c = code(kind, n, u, r), hit = d => d.k === kind && d.n === n && d.u === u && (!d.ok || d.ok(r));
    const base = resolve(c, can);
    if (tc === null) return { a: base, base, dev: null };
    let a = base, dev = null;
    if (can.surrender && r.ls && r.peek) {
      const d = DEV_R.find(hit);
      if (d) { a = tc >= d.i ? 'R' : resolve(c, { ...can, surrender: false }); if (a !== base) dev = d; }
    }
    if (a !== 'R') {
      const d = DEV.find(hit);
      if (d) {
        const x = tc >= d.i ? d.hi : d.lo;
        if (!(x === 'D' && !can.double)) { if (x !== a || !dev) dev = x !== base ? d : null; a = x; }
      }
    }
    return { a, base, dev };
  }

  // Restdecks auf halbe Decks gerundet, True Count abgerundet
  const decksLeft = cards => Math.max(.5, Math.round(cards / 26) / 2);
  const trueCount = (rc, decks) => Math.floor(rc / decks) || 0;
  const units = tc => tc <= 1 ? 1 : tc === 2 ? 2 : tc === 3 ? 4 : tc === 4 ? 6 : 8;

  return { rank, val, tag, SYSTEMS, total, isBJ, shuffle, shoe, code, DEV, DEV_R, resolve, advise, decksLeft, trueCount, units };
})();
if (typeof module !== 'undefined') module.exports = BJ;
