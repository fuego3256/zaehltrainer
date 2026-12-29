// Lektionen für die Regeln von Swiss Casinos Zürich und Pfäffikon.
// Schritt: d = Dealer, p = Spieler, t = Text, a = richtige Aktion (H S D P), c = Count-Anzeige
const LESSONS = [
  { n: 'Ablauf am Tisch', s: [
    { d: '9', p: 'K', t: 'Du setzt, dann wird offen ausgeteilt. Du und die Bank bekommen eine Karte.' },
    { d: '9', p: 'K 4', t: 'Nur du bekommst eine zweite Karte. Die Bank hat vorerst eine einzige Karte, ohne verdeckte zweite.' },
    { d: '9', p: 'K 4 5', t: 'Du ziehst, bis du halten willst. Hier hast du 19.' },
    { d: '9 6 4', p: 'K 4 5', t: 'Erst jetzt zieht die Bank. Bis 16 muss sie nehmen, ab 17 darf sie nicht mehr. Beide haben 19: Unentschieden, du behältst den Einsatz.' },
    { d: '9', p: 'A K', t: 'Ass und Zehnerwert in den ersten zwei Karten sind Blackjack. Er zahlt 3:2, also CHF 15 Gewinn bei CHF 10 Einsatz.' } ] },
  { n: 'Harte Hände', s: [
    { d: '6', p: '10 3', a: 'S', t: '13 gegen 6: halten. Bei 2 bis 6 überkauft sich die Bank oft, also lass sie ziehen.' },
    { d: '2', p: '9 4', a: 'S', t: 'Mit 13 bis 16 hältst du gegen jede Karte von 2 bis 6.' },
    { d: '10', p: '10 6', a: 'H', t: '16 gegen 10: Karte. Es ist eine schlechte Hand, aber Halten verliert noch etwas mehr.' },
    { d: '7', p: '9 5', a: 'H', t: 'Gegen 7 oder höher ziehst du mit 12 bis 16, bis du mindestens 17 hast.' },
    { d: '3', p: '10 2', a: 'H', t: 'Die Ausnahme ist 12: Gegen 2 und 3 nimmst du eine Karte.' },
    { d: '5', p: '10 2', a: 'S', t: 'Mit 12 hältst du nur gegen 4, 5 und 6.' },
    { d: 'A', p: '10 7', a: 'S', t: 'Ab harten 17 hältst du immer, auch gegen ein Ass.' } ] },
  { n: 'Hände mit Ass', s: [
    { d: '9', p: 'A 6', a: 'H', t: 'Soft 17: Das Ass zählt 11 oder 1. Du kannst dich mit einer Karte nicht überkaufen, also halte hier nie.' },
    { d: '4', p: 'A 6', a: 'D', t: 'Gegen 3 bis 6 verdoppelst du Ass und 6.' },
    { d: '5', p: 'A 7', a: 'D', t: 'Soft 18 verdoppelst du ebenfalls gegen 3 bis 6.' },
    { d: '8', p: 'A 7', a: 'S', t: 'Gegen 2, 7 und 8 hältst du soft 18.' },
    { d: '10', p: 'A 7', a: 'H', t: 'Gegen 9, 10 und Ass reicht 18 nicht. Nimm eine Karte.' },
    { d: '6', p: 'A 8', a: 'S', t: 'Soft 19 und 20 sind stark genug. Immer halten.' } ] },
  { n: 'Verdoppeln', s: [
    { d: '6', p: '6 5', a: 'D', t: 'Beim Verdoppeln legst du den Einsatz nochmals hin und bekommst genau eine Karte. Das geht nur mit den ersten zwei Karten.' },
    { d: '9', p: '7 4', a: 'D', t: '11 verdoppelst du gegen 2 bis 9.' },
    { d: '8', p: '6 4', a: 'D', t: '10 verdoppelst du ebenfalls gegen 2 bis 9.' },
    { d: '4', p: '5 4', a: 'D', t: '9 verdoppelst du nur gegen 3 bis 6.' },
    { d: '10', p: '7 4', a: 'H', t: 'Vorsicht: 11 gegen 10 verdoppelst du hier nicht. Hat die Bank am Ende Blackjack, wäre auch der zweite Einsatz weg.' } ] },
  { n: 'Teilen', s: [
    { d: '6', p: '8 8', a: 'P', t: 'Zwei gleichwertige Karten darfst du teilen. Aus schwachen 16 werden zwei Hände, die mit 8 beginnen.' },
    { d: '7', p: 'A A', a: 'P', t: 'Asse teilst du gegen 2 bis 10. Auf jedes Ass kommt nur eine Karte, und 21 zählt danach nicht als Blackjack.' },
    { d: '6', p: 'K Q', a: 'S', t: 'Zwei Zehnerwerte teilst du nie. 20 ist zu gut.' },
    { d: '9', p: '9 9', a: 'P', t: '9 und 9 teilst du gegen 2 bis 6 sowie 8 und 9. Gegen 7, 10 und Ass hältst du.' },
    { d: '8', p: '5 5', a: 'D', t: '5 und 5 spielst du als 10: verdoppeln statt teilen.' },
    { d: '4', p: '2 2', a: 'P', t: '2er und 3er teilst du gegen 4 bis 7. Darfst du nach dem Teilen verdoppeln, auch gegen 2 und 3. Frag das vor dem Spielen nach.' } ] },
  { n: 'Was US-Videos anders sagen', s: [
    { d: '10', p: '8 8', a: 'H', t: 'In den USA prüft die Bank sofort auf Blackjack. Hier nicht. Darum: 8 und 8 gegen 10 nicht teilen, sondern Karte.' },
    { d: 'A', p: '8 8', a: 'H', t: 'Dasselbe gegen ein Ass: Karte statt teilen.' },
    { d: 'A', p: 'A A', a: 'H', t: 'Zwei Asse gegen ein Ass: ebenfalls Karte. Gegen 10 teilst du sie weiterhin.' },
    { d: '10', p: '6 5', a: 'H', t: '11 gegen 10: Karte. US-Tabellen sagen verdoppeln.' },
    { d: 'A', p: '6 5', a: 'H', t: 'Merksatz: Zeigt die Bank 10 oder Ass, legst du kein zusätzliches Geld nach. Einzige Ausnahme sind zwei Asse gegen 10.' } ] },
  { n: 'Versicherung', s: [
    { d: 'A', p: '10 9', a: 'S', t: 'Zeigt die Bank ein Ass, bietet sie eine Versicherung für den halben Einsatz an. Sie zahlt 2:1, wenn die Bank Blackjack hat.' },
    { d: 'A', p: '10 9', a: 'S', t: 'Weniger als ein Drittel der Karten sind Zehnerwerte. Darum verlierst du mit der Versicherung auf Dauer. Lehne ab.' },
    { d: 'A', p: 'A K', t: 'Das gilt auch, wenn du selbst Blackjack hast.' },
    { d: 'A', p: '10 9', a: 'S', c: 'True Count +3', t: 'Nur wer korrekt zählt, nimmt sie ab True Count +3.' } ] },
  { n: 'Tisch mit Mischmaschine', s: [
    { p: '', c: 'Count immer 0', t: 'Steckt der Dealer die gespielten Karten nach jeder Runde zurück ins Gerät, ist jede Runde wie frisch gemischt. Zählen bringt hier nichts.' },
    { d: '10', p: '10 6', a: 'H', t: 'Was bleibt, ist die Basisstrategie. Spiele jede Hand nach Tabelle, auch die unangenehmen wie 16 gegen 10.' },
    { p: '', c: 'Immer das Minimum', t: 'Ohne Count gibt es keinen guten Moment für hohe Einsätze. Setze jede Runde das Tischminimum. Systeme wie Verdoppeln nach Verlust ändern den Nachteil nicht.' },
    { p: '', c: '30 Einsätze', t: 'Lege vorher fest, wie viel du höchstens verlierst, zum Beispiel 30 Einsätze. Ist das Geld weg, stehst du auf.' },
    { d: 'A', p: '10 9', a: 'S', t: 'Keine Versicherung und keine Zusatzwetten. Dort ist der Vorteil der Bank deutlich grösser.' },
    { p: '', c: 'Am Tisch üben', t: 'Stell im Bereich Tisch unter «Karten kommen aus» die Mischmaschine ein. Der Trainer führt dann dein Budget mit.' } ] },
  { n: 'Zählen und setzen', s: [
    { p: '2 5 6', c: 'Running Count +3', t: '2 bis 6 zählen +1. Drei kleine Karten: +3.' },
    { p: '2 5 6 7 9', c: 'Running Count +3', t: '7 bis 9 zählen 0. Es bleibt bei +3.' },
    { p: '2 5 6 7 9 K A', c: 'Running Count +1', t: 'Zehner, Bilder und Asse zählen −1. Jetzt steht der Count bei +1.' },
    { p: '', c: '+8 ÷ 4 Decks = +2', t: 'Teile durch die verbleibenden Decks. Running Count +8 bei 4 Decks ergibt True Count +2.' },
    { p: '', c: '+1 → 1, +2 → 2, +3 → 4', t: 'Bis True Count +1 setzt du das Minimum, bei +2 zwei Einheiten, bei +3 vier. In Pfäffikon sind das 10, 20 und 40 Franken, in Zürich 15, 30 und 60.' },
    { p: '', c: 'Zuerst hinschauen', t: 'Wandern gespielte Karten nach jeder Runde zurück in eine Mischmaschine, bringt Zählen nichts. Dann hilft nur die Basisstrategie mit kleinem Einsatz.' } ] },
];
const lessonCards = s => (s || '').split(' ').filter(Boolean).map((x, i) => (i * 2 + x.length) % 4 * 13 + ({ A: 0, J: 10, Q: 11, K: 12 }[x] ?? x - 1));
if (typeof module !== 'undefined') module.exports = { LESSONS, lessonCards };
