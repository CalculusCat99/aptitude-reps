const L = require("./_lib");
const sets = [];

/* ---------- s05: eight around a circle, facing in or out ---------- */
(function () {
  const N = ["A", "B", "C", "D", "E", "F", "G", "H"];
  // seats 0..7 clockwise seen from above. Facing the centre, a person's left is the clockwise side. A is fixed at seat 0.
  function* space() {
    for (const a of L.perms(L.range(1, 7))) for (let m = 0; m < 256; m++) {
      const pos = { A: 0 }, face = {}, at = ["A"]; N.slice(1).forEach((n, i) => { pos[n] = a[i]; at[a[i]] = n; }); N.forEach((n, i) => face[n] = m >> i & 1 ? "out" : "in");
      yield { pos, face, at };
    }
  }
  const left = (s, n, k) => (s.pos[n] + (s.face[n] === "in" ? k : -k) + 16) % 8;
  const nb = (s, n) => [s.at[(s.pos[n] + 1) % 8], s.at[(s.pos[n] + 7) % 8]];
  sets.push({
    id: "lg-s05", topic: "Circular Arrangement", space, left, nb,
    show: s => s.at.map(n => n + (s.face[n] === "in" ? "+" : "-")).join(" "),
    intro: "Eight friends A, B, C, D, E, F, G and H sit at equal distances around a circular table. Some of them face the centre and the others face away from it.",
    cs: [
      ["Exactly three of them face away from the centre.", s => L.count(N, n => s.face[n] === "out") === 3],
      ["B sits second to the left of A.", s => s.pos.B === left(s, "A", 2)],
      ["C sits opposite E, and C and E face opposite directions (one towards the centre, one away).", s => (s.pos.C + 4) % 8 === s.pos.E && s.face.C !== s.face.E],
      ["D sits to the immediate right of F, and D and F face the same direction.", s => s.pos.D === left(s, "F", -1) && s.face.D === s.face.F],
      ["Both neighbours of G face away from the centre.", s => nb(s, "G").every(n => s.face[n] === "out")],
      ["H sits third to the right of C.", s => s.pos.H === left(s, "C", -3)]
    ],
    cand: [["A,B same", s => s.face.A === s.face.B], ["A in", s => s.face.A === "in"], ["G in", s => s.face.G === "in"], ["H not nb of A", s => !nb(s, "A").includes("H")], ["E nb of B", s => nb(s, "B").includes("E")], ["G opposite A", s => s.pos.G === 4], ["F out", s => s.face.F === "out"], ["H faces same as E", s => s.face.H === s.face.E], ["G nb of A", s => nb(s, "A").includes("G")]]
  });
})();

/* ---------- s06: six around a circle with drinks ---------- */
(function () {
  const N = ["Kiran", "Lata", "Manoj", "Nisha", "Omar", "Pooja"], D = ["coffee", "juice", "lassi", "milk", "soda", "tea"];
  // all face the centre: left = clockwise = seat + 1. Kiran fixed at seat 0.
  function* space() {
    for (const a of L.perms(L.range(1, 5))) for (const b of L.perms(D)) {
      const pos = { Kiran: 0 }, at = ["Kiran"]; N.slice(1).forEach((n, i) => { pos[n] = a[i]; at[a[i]] = n; });
      const dr = L.zip(N, b), dp = {}; N.forEach(n => dp[dr[n]] = pos[n]);
      yield { pos, at, dr, dp };
    }
  }
  const adj = (a, b) => (a - b + 6) % 6 === 1 || (b - a + 6) % 6 === 1;
  sets.push({
    id: "lg-s06", topic: "Circular Arrangement", space, adj,
    show: s => s.at.map(n => n + "(" + s.dr[n] + ")").join(" "),
    intro: "Kiran, Lata, Manoj, Nisha, Omar and Pooja sit at equal distances around a circular table, all facing the centre. Each of them orders a different drink: coffee, juice, lassi, milk, soda and tea.",
    cs: [
      ["Kiran sits opposite the person who orders tea.", s => s.dp.tea === 3],
      ["The person who orders coffee sits to the immediate left of Lata.", s => s.dp.coffee === (s.pos.Lata + 1) % 6],
      ["Manoj sits second to the right of the person who orders juice.", s => s.pos.Manoj === (s.dp.juice + 4) % 6],
      ["Nisha and Omar are not neighbours.", s => !adj(s.pos.Nisha, s.pos.Omar)],
      ["Pooja orders neither tea nor coffee and sits next to Kiran.", s => s.dr.Pooja !== "tea" && s.dr.Pooja !== "coffee" && adj(s.pos.Pooja, 0)],
      ["The person who orders milk is a neighbour of Nisha.", s => adj(s.dp.milk, s.pos.Nisha)],
      ["The persons who order lassi and soda are neighbours.", s => adj(s.dp.lassi, s.dp.soda)]
    ],
    cand: [["lassi opp soda", s => (s.dp.lassi + 3) % 6 === s.dp.soda], ["Omar not juice", s => s.dr.Omar !== "juice"], ["Lata not tea", s => s.dr.Lata !== "tea"], ["Kiran lassi", s => s.dr.Kiran === "lassi"], ["soda left of lassi imm", s => s.dp.soda === (s.dp.lassi + 1) % 6], ["Manoj next to Lata", s => adj(s.pos.Manoj, s.pos.Lata)], ["Omar no soda & not nb Kiran", s => s.dr.Omar !== "soda" && !adj(s.pos.Omar, 0)], ["Kiran not milk", s => s.dr.Kiran !== "milk"]]
  });
})();

/* ---------- s07: square table, corners face in, mid-sides face out ---------- */
(function () {
  const N = ["S", "T", "U", "V", "W", "X", "Y", "Z"];
  // seats 0..7 clockwise; even = corner (faces the centre, left = clockwise), odd = middle of a side (faces out, left = anticlockwise).
  // Rotating by two seats changes nothing, so S is kept in seat 0 or 1.
  function* space() {
    for (const a of L.perms(L.range(0, 7))) { if (a[0] > 1) continue; const pos = L.zip(N, a), at = []; N.forEach(n => at[pos[n]] = n); yield { pos, at }; }
  }
  const left = (s, n, k) => (s.pos[n] + (s.pos[n] % 2 === 0 ? k : -k) + 16) % 8;
  const corner = (s, n) => s.pos[n] % 2 === 0;
  const adj = (s, a, b) => [1, 7].includes((s.pos[a] - s.pos[b] + 8) % 8);
  const opp = (s, a, b) => (s.pos[a] + 4) % 8 === s.pos[b];
  sets.push({
    id: "lg-s07", topic: "Circular Arrangement", space, left, corner, adj, opp,
    show: s => s.at.map((n, i) => n + (i % 2 ? "m" : "c")).join(" "),
    intro: "Eight people S, T, U, V, W, X, Y and Z sit around a square table, one at each corner and one at the middle of each side. Those at the corners face the centre of the table. Those at the middle of the sides face away from the centre.",
    cs: [
      ["T sits third to the right of S.", s => s.pos.T === left(s, "S", -3)],
      ["V sits second to the left of W.", s => s.pos.V === left(s, "W", 2)],
      ["X sits at the middle of a side and is not a neighbour of S.", s => !corner(s, "X") && !adj(s, "X", "S")],
      ["Y sits to the immediate left of Z.", s => s.pos.Y === left(s, "Z", 1)],
      ["W sits opposite Y.", s => opp(s, "W", "Y")]
    ],
    cand: [["S corner", s => corner(s, "S")], ["S mid", s => !corner(s, "S")], ["W corner", s => corner(s, "W")], ["Z faces out", s => !corner(s, "Z")], ["V nb X", s => adj(s, "V", "X")], ["W opp Y", s => opp(s, "W", "Y")], ["Y nb S", s => adj(s, "Y", "S")], ["W nb T", s => adj(s, "W", "T")], ["V not nb U", s => !adj(s, "V", "U")]]
  });
})();

/* ---------- s08: four couples around a circle ---------- */
(function () {
  const M = ["Arun", "Bala", "Chirag", "Deep"], W = ["Rita", "Sima", "Tara", "Uma"], N = M.concat(W);
  // all face the centre: left = seat + 1 (clockwise). Arun fixed at seat 0. wife[m] is unknown too.
  function* space() {
    const ws = L.perms(W);
    for (const a of L.perms(L.range(1, 7))) {
      const pos = { Arun: 0 }, at = ["Arun"]; N.slice(1).forEach((n, i) => { pos[n] = a[i]; at[a[i]] = n; });
      for (const w of ws) { const sp = {}; M.forEach((m, i) => { sp[m] = w[i]; sp[w[i]] = m; }); yield { pos, at, sp }; }
    }
  }
  const adj = (s, a, b) => [1, 7].includes((s.pos[a] - s.pos[b] + 8) % 8);
  const opp = (s, a, b) => (s.pos[a] + 4) % 8 === s.pos[b];
  const isM = n => M.includes(n);
  sets.push({
    id: "lg-s08", topic: "Circular Arrangement", space, adj, opp, M, W,
    show: s => s.at.join(" ") + " | " + M.map(m => m + "-" + s.sp[m]).join(" "),
    intro: "Four married couples sit at equal distances around a circular table, all facing the centre. The husbands are Arun, Bala, Chirag and Deep. The wives are Rita, Sima, Tara and Uma, not necessarily in that order.",
    cs: [
      ["Exactly one couple sit next to each other.", s => L.count(M, m => adj(s, m, s.sp[m])) === 1],
      ["Arun sits opposite Tara. Neither Tara nor Rita is Arun's wife.", s => s.pos.Tara === 4 && s.sp.Arun !== "Tara" && s.sp.Arun !== "Rita"],
      ["Bala sits second to the left of his wife.", s => s.pos.Bala === (s.pos[s.sp.Bala] + 2) % 8],
      ["Rita sits to the immediate right of Chirag's wife.", s => s.pos.Rita === (s.pos[s.sp.Chirag] + 7) % 8],
      ["No three men sit in three consecutive seats.", s => L.range(0, 7).every(k => !(isM(s.at[k]) && isM(s.at[(k + 1) % 8]) && isM(s.at[(k + 2) % 8])))],
      ["Deep sits opposite his wife.", s => opp(s, "Deep", s.sp.Deep)]
    ],
    cand: [["Uma nb Arun", s => adj(s, "Uma", "Arun")], ["Sima opp Bala", s => opp(s, "Sima", "Bala")], ["Chirag nb Tara", s => adj(s, "Chirag", "Tara")], ["Uma not nb man other", s => !adj(s, "Uma", "Bala")], ["Rita not Arun wife", s => s.sp.Arun !== "Rita"], ["Sima imm left of Arun", s => s.pos.Sima === 1], ["Bala nb Arun", s => adj(s, "Bala", "Arun")], ["alternate", s => L.range(0, 7).every(k => isM(s.at[k]) !== isM(s.at[(k + 1) % 8]))], ["Uma is Bala's wife", s => s.sp.Bala === "Uma"]]
  });
})();

module.exports = { sets };
