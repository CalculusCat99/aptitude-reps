const L = require("./_lib");
const sets = [];

/* ---------- s01: two rows of five facing each other ---------- */
(function () {
  const R1 = ["A", "B", "C", "D", "E"], R2 = ["P", "Q", "R", "S", "T"];
  // x = seat 0..4 counted from the west. Row 1 faces south (its right is west), row 2 faces north (its right is east).
  function* space() {
    for (const a of L.perms(R1)) for (const b of L.perms(R2)) {
      const x = {}; a.forEach((n, i) => x[n] = i); b.forEach((n, i) => x[n] = i);
      yield { x, r1: a, r2: b };
    }
  }
  sets.push({
    id: "lg-s01", topic: "Linear Arrangement", space,
    show: s => s.r1.join(" ") + " / " + s.r2.join(" "),
    intro: "Ten people sit in two parallel rows of five seats each. A, B, C, D and E sit in Row 1 and face south. P, Q, R, S and T sit in Row 2 and face north. Each person in one row directly faces exactly one person in the other row.",
    cs: [
      ["D sits third to the right of B.", s => s.x.D === s.x.B - 3],
      ["The person facing D sits to the immediate left of S.", s => s.x.S === s.x.D + 1],
      ["P does not sit at an end of the row, and P faces neither B nor D.", s => s.x.P > 0 && s.x.P < 4 && s.x.P !== s.x.B && s.x.P !== s.x.D],
      ["Exactly two people sit between Q and T.", s => Math.abs(s.x.Q - s.x.T) === 3],
      ["A faces a neighbour of Q.", s => Math.abs(s.x.A - s.x.Q) === 1],
      ["C and E are not neighbours.", s => Math.abs(s.x.C - s.x.E) !== 1],
      ["E faces P.", s => s.x.E === s.x.P]
    ],
    cand: [["R faces C", s => s.x.R === s.x.C], ["E faces T", s => s.x.E === s.x.T], ["T at end", s => s.x.T % 4 === 0], ["A faces R", s => s.x.A === s.x.R], ["C at end", s => s.x.C % 4 === 0], ["E faces P", s => s.x.E === s.x.P]]
  });
})();

/* ---------- s02: six floors, six professions ---------- */
(function () {
  const N = ["Amit", "Bina", "Chetan", "Divya", "Eshan", "Farah"], Jb = ["doctor", "lawyer", "teacher", "pilot", "chef", "banker"];
  function* space() {
    for (const a of L.perms(L.range(1, 6))) for (const b of L.perms(Jb)) {
      const fl = L.zip(N, a), job = L.zip(N, b), jf = {}; N.forEach(n => jf[job[n]] = fl[n]);
      yield { fl, job, jf };
    }
  }
  sets.push({
    id: "lg-s02", topic: "Linear Arrangement", space,
    show: s => [6, 5, 4, 3, 2, 1].map(k => { const n = N.find(n => s.fl[n] === k); return k + ":" + n + "(" + s.job[n] + ")"; }).join(" "),
    intro: "Amit, Bina, Chetan, Divya, Eshan and Farah live on different floors of a six-storey building, numbered 1 (lowest) to 6 (highest). Each has a different profession: banker, chef, doctor, lawyer, pilot and teacher.",
    cs: [
      ["The doctor lives on an even-numbered floor, and the pilot lives exactly two floors above the doctor.", s => s.jf.doctor % 2 === 0 && s.jf.pilot === s.jf.doctor + 2],
      ["Chetan lives on the floor immediately above the lawyer.", s => s.fl.Chetan === s.jf.lawyer + 1],
      ["Exactly two people live between Amit and the chef.", s => Math.abs(s.fl.Amit - s.jf.chef) === 3],
      ["Divya lives on an odd-numbered floor, somewhere above Farah.", s => s.fl.Divya % 2 === 1 && s.fl.Divya > s.fl.Farah],
      ["The teacher lives below the banker but not on floor 1.", s => s.jf.teacher < s.jf.banker && s.jf.teacher !== 1],
      ["Eshan is neither the doctor nor the pilot, and lives on a floor adjacent to Bina's.", s => s.job.Eshan !== "doctor" && s.job.Eshan !== "pilot" && Math.abs(s.fl.Eshan - s.fl.Bina) === 1],
      ["Bina lives somewhere above Chetan.", s => s.fl.Bina > s.fl.Chetan]
    ],
    cand: [["Bina above Chetan", s => s.fl.Bina > s.fl.Chetan], ["Farah floor1", s => s.fl.Farah === 1], ["Amit top", s => s.fl.Amit === 6], ["Eshan chef", s => s.job.Eshan === "chef"], ["Divya on 5", s => s.fl.Divya === 5]]
  });
})();

/* ---------- s03: seven in a row, facing north or south ---------- */
(function () {
  const N = ["A", "B", "C", "D", "E", "F", "G"];
  function* space() {
    for (const a of L.perms(L.range(1, 7))) for (let m = 0; m < 128; m++) {
      const pos = L.zip(N, a), face = {}, at = []; N.forEach((n, i) => { face[n] = m >> i & 1 ? "S" : "N"; at[pos[n]] = n; });
      yield { pos, face, at };
    }
  }
  // seat numbers run west to east; a north-facer's left is west.
  const left = (s, n, k) => s.pos[n] + (s.face[n] === "N" ? -k : k);
  sets.push({
    id: "lg-s03", topic: "Linear Arrangement", space, left,
    show: s => L.range(1, 7).map(k => s.at[k] + s.face[s.at[k]].toLowerCase()).join(" "),
    intro: "Seven people A, B, C, D, E, F and G sit in a row of seven seats that runs from west to east. Some of them face north and the others face south.",
    cs: [
      ["Exactly three of the seven face south.", s => L.count(N, n => s.face[n] === "S") === 3],
      ["G sits third to the left of B.", s => s.pos.G === left(s, "B", 3)],
      ["The people at the two ends of the row face opposite directions.", s => s.face[s.at[1]] !== s.face[s.at[7]]],
      ["D sits second to the right of F, and D and F face opposite directions.", s => s.pos.D === left(s, "F", -2) && s.face.D !== s.face.F],
      ["A's two neighbours face the same direction as each other, and A faces the opposite direction.", s => s.pos.A > 1 && s.pos.A < 7 && s.face[s.at[s.pos.A - 1]] === s.face[s.at[s.pos.A + 1]] && s.face.A !== s.face[s.at[s.pos.A - 1]]],
      ["C sits to the immediate right of E.", s => s.pos.C === left(s, "E", -1)],
      ["G does not sit at an end of the row.", s => s.pos.G > 1 && s.pos.G < 7]
    ],
    cand: [["B north", s => s.face.B === "N"], ["B not at end", s => s.pos.B > 1 && s.pos.B < 7], ["E and C same dir", s => s.face.E === s.face.C], ["G at an end", s => s.pos.G % 6 === 1], ["A middle", s => s.pos.A === 4], ["F south", s => s.face.F === "S"], ["C and G adjacent", s => Math.abs(s.pos.C - s.pos.G) === 1]]
  });
})();

/* ---------- s04: eight chairs, six people ---------- */
(function () {
  const N = ["J", "K", "L", "M", "N", "P"];
  function* space() {
    for (const ch of L.combos(L.range(1, 8), 6)) for (const a of L.perms(N)) {
      const pos = L.zip(a, ch), at = []; a.forEach((n, i) => at[ch[i]] = n);
      yield { pos, at, vac: L.range(1, 8).filter(c => !at[c]) };
    }
  }
  const isVac = (s, c) => c >= 1 && c <= 8 && !s.at[c];
  sets.push({
    id: "lg-s04", topic: "Linear Arrangement", space,
    show: s => L.range(1, 8).map(k => s.at[k] || "_").join(" "),
    intro: "Eight chairs numbered 1 to 8 from left to right stand in a row. Six people J, K, L, M, N and P sit on six of them, all facing north, and two chairs stay vacant.",
    cs: [
      ["The two vacant chairs are not next to each other, and neither is at an end of the row.", s => s.vac[1] - s.vac[0] > 1 && s.vac[0] > 1 && s.vac[1] < 8],
      ["K sits exactly three chairs to the right of M.", s => s.pos.K === s.pos.M + 3],
      ["N sits at one of the ends, and the chair next to N is occupied.", s => (s.pos.N === 1 && s.at[2]) || (s.pos.N === 8 && s.at[7])],
      ["There are exactly two chairs between J and P, and exactly one of these two chairs is vacant.", s => Math.abs(s.pos.J - s.pos.P) === 3 && L.count([1, 2], k => isVac(s, Math.min(s.pos.J, s.pos.P) + k)) === 1],
      ["No chair next to M is vacant.", s => !isVac(s, s.pos.M - 1) && !isVac(s, s.pos.M + 1)]
    ],
    cand: [["P left of K", s => s.pos.P < s.pos.K], ["M not next to vacant", s => !isVac(s, s.pos.M - 1) && !isVac(s, s.pos.M + 1)], ["J next to N", s => Math.abs(s.pos.J - s.pos.N) === 1], ["L left of M", s => s.pos.L < s.pos.M], ["K next to vacant", s => isVac(s, s.pos.K - 1) || isVac(s, s.pos.K + 1)], ["J not adjacent to K", s => Math.abs(s.pos.J - s.pos.K) !== 1], ["chair 4 vacant", s => !s.at[4]]]
  });
})();

module.exports = { sets };
