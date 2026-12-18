const L = require("./_lib");
const sets = [];

/* ---------- s19: four-team football league, scores to reconstruct ---------- */
(function () {
  const T = ["Arrows", "Blazers", "Cobras", "Dynamos"], GF = { Arrows: 6, Blazers: 4, Cobras: 2, Dynamos: 1 }, GA = { Arrows: 2, Blazers: 3, Cobras: 3, Dynamos: 5 };
  const M = L.combos(T, 2);
  // every set of six scores whose goals for and against match the table
  function* space() {
    const gf = {}, ga = {}; T.forEach(t => { gf[t] = 0; ga[t] = 0; });
    const sc = [];
    function* rec(i) {
      if (i === 6) { if (T.every(t => gf[t] === GF[t] && ga[t] === GA[t])) { const s = { sc: sc.map(x => x.slice()), pts: {}, w: {}, d: {}, l: {}, res: {} }; T.forEach(t => { s.pts[t] = 0; s.w[t] = 0; s.d[t] = 0; s.l[t] = 0; }); M.forEach((m, k) => { const [x, y] = s.sc[k]; s.res[m[0] + "-" + m[1]] = [x, y]; s.res[m[1] + "-" + m[0]] = [y, x]; if (x > y) { s.pts[m[0]] += 3; s.w[m[0]]++; s.l[m[1]]++; } else if (x < y) { s.pts[m[1]] += 3; s.w[m[1]]++; s.l[m[0]]++; } else { s.pts[m[0]]++; s.pts[m[1]]++; s.d[m[0]]++; s.d[m[1]]++; } }); yield s; } return; }
      const [a, b] = M[i];
      for (let x = 0; x <= Math.min(GF[a] - gf[a], GA[b] - ga[b]); x++) for (let y = 0; y <= Math.min(GF[b] - gf[b], GA[a] - ga[a]); y++) {
        gf[a] += x; ga[b] += x; gf[b] += y; ga[a] += y; sc.push([x, y]);
        yield* rec(i + 1);
        sc.pop(); gf[a] -= x; ga[b] -= x; gf[b] -= y; ga[a] -= y;
      }
    }
    yield* rec(0);
  }
  sets.push({
    id: "lg-s19", topic: "Games & Tournaments", space, T, M,
    show: s => M.map((m, k) => m[0][0] + m[1][0] + " " + s.sc[k].join("-")).join("  ") + "  pts " + T.map(t => s.pts[t]).join(","),
    tbl: { cap: "Goals in the league", h: ["Team", "Played", "Goals for", "Goals against"], r: T.map(t => [t, "3", String(GF[t]), String(GA[t])]) },
    intro: "Four football teams, Arrows, Blazers, Cobras and Dynamos, played a single round-robin league over three weekends, in which each team met every other team exactly once. A win earned 3 points, a draw 1 point and a loss 0, and the final standings were decided on points alone. The table shows the goals scored by and against each team over its three matches.",
    cs: [
      ["Arrows did not lose a match, and Dynamos did not win one.", s => s.l.Arrows === 0 && s.w.Dynamos === 0],
      ["Blazers and Cobras finished level on points.", s => s.pts.Blazers === s.pts.Cobras],
      ["No match ended 0-0.", s => s.sc.every(x => x[0] + x[1] > 0)]
    ],
    cand: [["A 7 pts", s => s.pts.Arrows === 7], ["exactly 2 draws", s => L.sum(T.map(t => s.d[t])) === 4], ["D scored vs B", s => s.res["Dynamos-Blazers"][0] === 1], ["no 0-0", s => s.sc.every(x => x[0] + x[1] > 0)], ["B beat C", s => s.res["Blazers-Cobras"][0] > s.res["Blazers-Cobras"][1]], ["each team drew exactly once? A", s => s.d.Arrows === 1], ["D 1 pt", s => s.pts.Dynamos === 1], ["A biggest win by 3", s => s.sc.some((x, k) => M[k].includes("Arrows") && Math.abs(x[0] - x[1]) === 3)], ["no team scored more than 3 in a match", s => s.sc.every(x => x[0] <= 3 && x[1] <= 3)]]
  });
})();

/* ---------- s20: 16-player seeded knockout ---------- */
(function () {
  function* space() {
    for (let m = 0; m < 1 << 15; m++) {
      let bit = 0; const play = (a, b) => (m >> bit++ & 1) ? Math.max(a, b) : Math.min(a, b);   // bit set = upset (higher seed number wins)
      const s = { r1: [], qf: [], sf: [], ups: [0, 0, 0, 0], lostTo: {}, lostIn: {}, met: [] };
      const game = (a, b, rd) => { const w = play(a, b), l = a + b - w; if (w > l) s.ups[rd]++; s.lostTo[l] = w; s.lostIn[l] = rd; s.met.push([a, b, rd]); return w; };
      for (let i = 1; i <= 8; i++) s.r1.push(game(i, 17 - i, 0));
      for (let i = 0; i < 4; i++) s.qf.push(game(s.r1[i], s.r1[7 - i], 1));
      s.sf.push(game(s.qf[0], s.qf[3], 2)); s.sf.push(game(s.qf[1], s.qf[2], 2));
      s.ch = game(s.sf[0], s.sf[1], 3); s.ru = s.sf[0] + s.sf[1] - s.ch; s.lostIn[s.ch] = 4;
      yield s;
    }
  }
  sets.push({
    id: "lg-s20", topic: "Games & Tournaments", space,
    show: s => "QF players " + s.r1.join(",") + " | SF " + s.qf.join(",") + " | F " + s.sf.join(",") + " | champ " + s.ch + " ups " + s.ups.join(""),
    intro: "Sixteen players, seeded 1 (strongest) to 16, play a knockout tennis tournament. In round 1, seed 1 plays seed 16 (match 1), seed 2 plays seed 15 (match 2), and so on up to seed 8 against seed 9 (match 8). In the quarter-finals the winner of match 1 plays the winner of match 8, match 2's winner plays match 7's, match 3's plays match 6's and match 4's plays match 5's. In the semi-finals the winner of the first quarter-final plays the winner of the fourth, and the winners of the second and third meet. An upset is a win by the lower-ranked player (the one with the larger seed number).",
    cs: [
      ["There were exactly three upsets in round 1 and exactly one in the quarter-finals.", s => s.ups[0] === 3 && s.ups[1] === 1],
      ["Seed 1 lost in the semi-finals.", s => s.lostIn[1] === 2],
      ["Seed 12 won exactly one match.", s => s.lostIn[12] === 1],
      ["No player with a two-digit seed reached the semi-finals.", s => s.qf.every(x => x < 10)],
      ["Seed 4 lost the final to a player with an even seed number.", s => s.ru === 4 && s.ch % 2 === 0]
    ],
    cand: [["seed 2 lost R1", s => s.lostIn[2] === 0], ["seed 3 lost QF", s => s.lostIn[3] === 1], ["final upset", s => s.ups[3] === 1], ["total ups 6", s => L.sum(s.ups) === 6], ["seed 6 in final", s => s.sf.includes(6)], ["finalists sum 10", s => s.sf[0] + s.sf[1] === 10], ["seed 7 lost R1", s => s.lostIn[7] === 0], ["seed 9 won R1", s => s.lostIn[9] > 0], ["seed 2 lost in QF", s => s.lostIn[2] === 1], ["champ beat seed 3", s => s.lostTo[3] === s.ch]]
  });
})();

/* ---------- s21: five teams, points table ---------- */
(function () {
  const T = ["Kings", "Lions", "Mavericks", "Ninjas", "Orcas"], M = L.combos(T, 2);
  function* space() {
    for (let m = 0; m < 59049; m++) {
      const s = { pts: {}, w: {}, d: {}, l: {}, res: {} }; T.forEach(t => { s.pts[t] = 0; s.w[t] = 0; s.d[t] = 0; s.l[t] = 0; });
      let x = m;
      for (const [a, b] of M) { const r = x % 3; x = (x - r) / 3; if (r === 0) { s.pts[a] += 3; s.w[a]++; s.l[b]++; s.res[a + b] = "W"; s.res[b + a] = "L"; } else if (r === 1) { s.pts[b] += 3; s.w[b]++; s.l[a]++; s.res[a + b] = "L"; s.res[b + a] = "W"; } else { s.pts[a]++; s.pts[b]++; s.d[a]++; s.d[b]++; s.res[a + b] = "D"; s.res[b + a] = "D"; } }
      s.draws = L.sum(T.map(t => s.d[t])) / 2;
      yield s;
    }
  }
  sets.push({
    id: "lg-s21", topic: "Games & Tournaments", space, T, M,
    show: s => T.map(t => t[0] + ":" + s.pts[t] + "(" + s.w[t] + "-" + s.d[t] + "-" + s.l[t] + ")").join(" ") + "  " + M.map(m => m[0][0] + m[1][0] + "=" + s.res[m[0] + m[1]]).join(" "),
    intro: "Five hockey teams, Kings, Lions, Mavericks, Ninjas and Orcas, played a league in which each team met every other team exactly once. A win earned 3 points, a draw 1 point and a loss 0.",
    cs: [
      ["The five teams finished on five different totals, with Kings first, Lions second, Mavericks third, Ninjas fourth and Orcas last.", s => s.pts.Kings > s.pts.Lions && s.pts.Lions > s.pts.Mavericks && s.pts.Mavericks > s.pts.Ninjas && s.pts.Ninjas > s.pts.Orcas],
      ["Exactly three of the ten matches were drawn.", s => s.draws === 3],
      ["Kings were the only team that did not lose a match, and Orcas were the only team that did not win one.", s => T.every(t => (s.l[t] === 0) === (t === "Kings") && (s.w[t] === 0) === (t === "Orcas"))],
      ["Lions scored exactly 2 points more than Mavericks.", s => s.pts.Lions === s.pts.Mavericks + 2],
      ["Kings beat Mavericks.", s => s.res.KingsMavericks === "W"]
    ],
    cand: [["Kings 8", s => s.pts.Kings === 8], ["Kings 10", s => s.pts.Kings === 10], ["Orcas 2", s => s.pts.Orcas === 2], ["Orcas 1", s => s.pts.Orcas === 1], ["Ninjas beat Lions", s => s.res.NinjasLions === "W"], ["Mavericks beat Lions", s => s.res.MavericksLions === "W"], ["Kings drew twice", s => s.d.Kings === 2], ["Ninjas no draw", s => s.d.Ninjas === 0], ["Orcas drew Kings", s => s.res.OrcasKings === "D"], ["Lions no draw", s => s.d.Lions === 0], ["Mavericks drew exactly one", s => s.d.Mavericks === 1]]
  });
})();

/* ---------- s22: six players, round robin, no draws ---------- */
(function () {
  const P = ["Arjun", "Bhuvan", "Chetan", "Daksh", "Eklavya", "Firoz"], M = L.combos(P, 2);
  function* space() {
    for (let m = 0; m < 1 << 15; m++) {
      const s = { w: {}, beat: {} }; P.forEach(p => { s.w[p] = 0; s.beat[p] = []; });
      M.forEach(([a, b], k) => { const x = m >> k & 1 ? a : b, y = x === a ? b : a; s.w[x]++; s.beat[x].push(y); });
      yield s;
    }
  }
  const b = (s, x, y) => s.beat[x].includes(y);
  sets.push({
    id: "lg-s22", topic: "Games & Tournaments", space, P, b,
    show: s => P.map(p => p[0] + s.w[p] + ">" + s.beat[p].map(x => x[0]).join("")).join("  "),
    intro: "Six players, Arjun, Bhuvan, Chetan, Daksh, Eklavya and Firoz, played a table-tennis league at their club in which each player met every other player exactly once. No match was drawn, so every match had a winner and a loser.",
    cs: [
      ["Arjun won more matches than any other player, but he did not win all his matches.", s => s.w.Arjun < 5 && P.every(p => p === "Arjun" || s.w[p] < s.w.Arjun)],
      ["Bhuvan and Chetan won the same number of matches, and Chetan beat Bhuvan.", s => s.w.Bhuvan === s.w.Chetan && b(s, "Chetan", "Bhuvan")],
      ["Firoz won exactly one match.", s => s.w.Firoz === 1],
      ["Daksh beat Arjun.", s => b(s, "Daksh", "Arjun")],
      ["Eklavya won fewer matches than Daksh.", s => s.w.Eklavya < s.w.Daksh]
    ],
    cand: [["E beat B", s => b(s, "Eklavya", "Bhuvan")], ["F beat D", s => b(s, "Firoz", "Daksh")], ["F beat E", s => b(s, "Firoz", "Eklavya")], ["E beat D", s => b(s, "Eklavya", "Daksh")], ["E beat F", s => b(s, "Eklavya", "Firoz")], ["B beat D", s => b(s, "Bhuvan", "Daksh")], ["C beat D", s => b(s, "Chetan", "Daksh")], ["E beat C", s => b(s, "Eklavya", "Chetan")], ["D lost to B and C", s => b(s, "Bhuvan", "Daksh") && b(s, "Chetan", "Daksh")], ["F beat C", s => b(s, "Firoz", "Chetan")], ["F beat B", s => b(s, "Firoz", "Bhuvan")], ["B,C won 3", s => s.w.Bhuvan === 3], ["D won 2", s => s.w.Daksh === 2], ["E won 1", s => s.w.Eklavya === 1], ["D beat E", s => b(s, "Daksh", "Eklavya")], ["E beat exactly players with more wins", s => s.beat.Eklavya.every(x => s.w[x] > s.w.Eklavya)]]
  });
})();

module.exports = { sets };
