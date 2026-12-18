const L = require("./_lib");
const sets = [];

/* ---------- s13: six people ranked by height and by weight ---------- */
(function () {
  const N = ["Gopal", "Hina", "Irfan", "Jyoti", "Kamal", "Leela"];
  function* space() {
    const P = L.perms(L.range(1, 6));
    for (const a of P) for (const b of P) { const h = L.zip(N, a), w = L.zip(N, b), hb = [], wb = []; N.forEach(n => { hb[h[n]] = n; wb[w[n]] = n; }); yield { h, w, hb, wb }; }
  }
  sets.push({
    id: "lg-s13", topic: "Ordering & Ranking", space, N,
    show: s => "H: " + s.hb.slice(1).join(">") + "  W: " + s.wb.slice(1).join(">"),
    intro: "Six friends Gopal, Hina, Irfan, Jyoti, Kamal and Leela are ranked from 1 to 6 by height (1 = tallest) and, separately, from 1 to 6 by weight (1 = heaviest). No two have the same height or the same weight.",
    cs: [
      ["Gopal is taller than Hina but lighter than her.", s => s.h.Gopal < s.h.Hina && s.w.Gopal > s.w.Hina],
      ["The tallest of the six is the second lightest, and the shortest is the second heaviest.", s => s.w[s.hb[1]] === 5 && s.w[s.hb[6]] === 2],
      ["Irfan's rank by weight is exactly two places better than his rank by height.", s => s.w.Irfan === s.h.Irfan - 2],
      ["Jyoti is shorter than Kamal and heavier than Leela.", s => s.h.Jyoti > s.h.Kamal && s.w.Jyoti < s.w.Leela],
      ["Leela is taller than Gopal.", s => s.h.Leela < s.h.Gopal],
      ["The heaviest of the six is third by height.", s => s.h[s.wb[1]] === 3],
      ["Jyoti's two ranks add up to 7.", s => s.h.Jyoti + s.w.Jyoti === 7]
    ],
    cand: [["Kamal not tallest", s => s.h.Kamal !== 1], ["Kamal not lightest", s => s.w.Kamal !== 6], ["shortest is 2nd heaviest", s => s.w[s.hb[6]] === 2], ["Hina heavier than Jyoti", s => s.w.Hina < s.w.Jyoti], ["Kamal heavier than Gopal", s => s.w.Kamal < s.w.Gopal], ["Leela-Gopal adjacent height", s => s.h.Gopal - s.h.Leela === 1], ["lightest is 4th by height", s => s.h[s.wb[6]] === 4], ["Jyoti rank sum 7", s => s.h.Jyoti + s.w.Jyoti === 7], ["Irfan taller than Jyoti", s => s.h.Irfan < s.h.Jyoti]]
  });
})();

/* ---------- s14: five distinct scores from 10 to 20 adding to 75 ---------- */
(function () {
  const N = ["Mira", "Nakul", "Ojas", "Parul", "Rishi"], primes = [11, 13, 17, 19];
  function* space() {
    for (const c of L.combos(L.range(10, 20), 5)) { if (L.sum(c) !== 75) continue; for (const p of L.perms(c)) { const sc = L.zip(N, p); yield { sc, order: N.slice().sort((a, b) => sc[b] - sc[a]) }; } }
  }
  sets.push({
    id: "lg-s14", topic: "Ordering & Ranking", space, N,
    show: s => s.order.map(n => n + " " + s.sc[n]).join(" > "),
    intro: "Mira, Nakul, Ojas, Parul and Rishi took a 20-question quiz at their school last week in which each correct answer earned one point and there was no negative marking. Their scores are five different whole numbers from 10 to 20, and the five scores add up to 75.",
    cs: [
      ["Mira scored exactly 3 more than Nakul.", s => s.sc.Mira === s.sc.Nakul + 3],
      ["Ojas's score is the average of Parul's score and Rishi's score.", s => 2 * s.sc.Ojas === s.sc.Parul + s.sc.Rishi],
      ["Exactly two of the five scores are prime numbers.", s => L.count(N, n => primes.includes(s.sc[n])) === 2],
      ["Parul did not get the lowest score.", s => s.order[4] !== "Parul"]
    ],
    cand: [["Rishi > Mira", s => s.sc.Rishi > s.sc.Mira], ["Nakul not lowest", s => s.order[4] !== "Nakul"], ["Ojas odd", s => s.sc.Ojas % 2 === 1], ["top is even", s => s.sc[s.order[0]] % 2 === 0], ["Parul > Rishi", s => s.sc.Parul > s.sc.Rishi], ["Mira prime", s => primes.includes(s.sc.Mira)], ["no two consecutive scores", s => [0, 1, 2, 3].every(i => s.sc[s.order[i]] - s.sc[s.order[i + 1]] > 1)], ["Ojas not middle", s => s.order[2] !== "Ojas"], ["Mira is top", s => s.order[0] === "Mira"]]
  });
})();

/* ---------- s15: six athletes, ranks in the heats and in the final ---------- */
(function () {
  const N = ["Aditi", "Bhavna", "Chetna", "Deepa", "Farida", "Geeta"];
  function* space() {
    const P = L.perms(L.range(1, 6));
    for (const a of P) for (const b of P) { const h = L.zip(N, a), f = L.zip(N, b), hb = [], fb = []; N.forEach(n => { hb[h[n]] = n; fb[f[n]] = n; }); yield { h, f, hb, fb }; }
  }
  sets.push({
    id: "lg-s15", topic: "Ordering & Ranking", space, N,
    show: s => "Heats: " + s.hb.slice(1).join(",") + "  Final: " + s.fb.slice(1).join(","),
    intro: "Six swimmers Aditi, Bhavna, Chetna, Deepa, Farida and Geeta swam a heat and then a final. In each race they were ranked 1 to 6 with no ties. A swimmer 'improved' if her rank in the final was better than her rank in the heat.",
    cs: [
      ["No swimmer had the same rank in both races, and exactly three swimmers improved.", s => N.every(n => s.h[n] !== s.f[n]) && L.count(N, n => s.f[n] < s.h[n]) === 3],
      ["Aditi improved by exactly three places.", s => s.f.Aditi === s.h.Aditi - 3],
      ["Bhavna was ahead of Chetna in the heat but behind her in the final.", s => s.h.Bhavna < s.h.Chetna && s.f.Bhavna > s.f.Chetna],
      ["The winner of the final was fourth in the heat.", s => s.h[s.fb[1]] === 4],
      ["Farida finished immediately behind Geeta in the heat, and immediately ahead of her in the final.", s => s.h.Farida === s.h.Geeta + 1 && s.f.Farida === s.f.Geeta - 1],
      ["Deepa's two ranks add up to 7.", s => s.h.Deepa + s.f.Deepa === 7],
      ["Aditi did not win the final.", s => s.f.Aditi !== 1]
    ],
    cand: [["heat winner last in final", s => s.f[s.hb[1]] === 6], ["heat winner not last", s => s.f[s.hb[1]] !== 6], ["Chetna improved by 1", s => s.f.Chetna === s.h.Chetna - 1], ["Bhavna dropped exactly 2", s => s.f.Bhavna === s.h.Bhavna + 2], ["Deepa improved", s => s.f.Deepa < s.h.Deepa], ["Geeta not top2 heat", s => s.h.Geeta > 2], ["Aditi won final", s => s.f.Aditi === 1], ["Aditi not win", s => s.f.Aditi !== 1], ["nobody moved by 5", s => N.every(n => Math.abs(s.h[n] - s.f[n]) < 5)], ["Chetna ahead of Deepa both", s => s.h.Chetna < s.h.Deepa && s.f.Chetna < s.f.Deepa]]
  });
})();

module.exports = { sets };
