// Einsatzsysteme und Chancen für Tische mit Mischmaschine.
// ROUND_DIST: Ergebnis einer Runde in Einsätzen und seine Häufigkeit, aus 24 Millionen simulierten Runden
// (Basisstrategie, 6 Decks, Bank hält bei 17, zweite Bankkarte am Ende, Verdoppeln nach Teilen, Blackjack 3:2).
const ROUND_DIST = [[-1,0.440449],[1,0.333741],[0,0.0879276],[2,0.051349],[1.5,0.0453131],[-2,0.035597],[3,0.00229183],[-3,0.00187158],[4,0.000709333],[-4,0.000454958],[5,0.000143042],[-5,0.00008775],[6,0.0000374583],[-6,0.000018125],[7,0.00000633333],[-7,0.00000204167],[8,5.83333e-7],[-8,2.91667e-7]];
const BETSYS = {
  min: { n: 'Immer Minimum', t: 'Jede Runde das Tischminimum.' },
  mart: { n: 'Martingale', t: 'Nach jedem Verlust den Einsatz verdoppeln, nach einem Gewinn zurück aufs Minimum.' },
  paroli: { n: 'Paroli', t: 'Nach einem Gewinn verdoppeln, höchstens dreimal in Folge. Nach einem Verlust zurück aufs Minimum.' },
  s1326: { n: '1-3-2-6', t: 'Nach jedem Gewinn einen Schritt weiter in der Folge 1, 3, 2, 6. Nach einem Verlust zurück auf 1.' },
  dal: { n: "D'Alembert", t: 'Nach einem Verlust einen Einsatz mehr, nach einem Gewinn einen weniger.' },
};
// Nächster Einsatz in Einheiten. st = { b: 1, k: 0 }, r = Ergebnis der letzten Runde (undefined am Anfang)
function betNext(sys, st, r) {
  if (sys === 'mart') { if (r > 0) st.b = 1; else if (r < 0) st.b *= 2; return st.b; }
  if (sys === 'paroli') {
    if (r > 0 && st.k < 3) { st.b *= 2; st.k++; } else if (r) { st.b = 1; st.k = 0; }
    return st.b;
  }
  if (sys === 's1326') { if (r > 0) st.k = (st.k + 1) % 4; else if (r < 0) st.k = 0; return [1, 3, 2, 6][st.k]; }
  if (sys === 'dal') { if (r < 0) st.b++; else if (r > 0) st.b = Math.max(1, st.b - 1); return st.b; }
  return 1;
}
// o = { bud, max, rounds, target } in Einheiten; liefert Anteile und den Schnitt in Einheiten
function simSessions(sys, o, n) {
  const cum = []; let a = 0;
  for (const x of ROUND_DIST) { a += x[1]; cum.push(a); }
  let plus = 0, bust = 0, sum = 0;
  for (let s = 0; s < n; s++) {
    const st = { b: 1, k: 0 }; let net = 0, r;
    for (let i = 0; i < o.rounds; i++) {
      const left = o.bud + net;
      if (left < 1 || o.target && net >= o.target) break;
      const b = Math.min(betNext(sys, st, r), o.max, Math.floor(left)), x = Math.random();
      let j = 0; while (cum[j] < x && j < cum.length - 1) j++;
      r = ROUND_DIST[j][0]; net += r * b;
    }
    if (net > 0) plus++; if (o.bud + net < 1) bust++; sum += net;
  }
  return { plus: plus / n, bust: bust / n, mean: sum / n };
}
if (typeof module !== 'undefined') module.exports = { ROUND_DIST, BETSYS, betNext, simSessions };
