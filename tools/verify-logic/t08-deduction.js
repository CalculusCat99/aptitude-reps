const L = require("./_lib");
const sets = [];

/* ---------- s26: panel of five from five engineers and four managers ---------- */
(function () {
  const E = ["A", "B", "C", "D", "E"], M = ["W", "X", "Y", "Z"], ALL = E.concat(M);
  function* space() { for (const c of L.combos(ALL, 5)) { const s = { in: {}, list: c }; ALL.forEach(x => s.in[x] = c.includes(x)); s.ne = L.count(E, x => s.in[x]); yield s; } }
  sets.push({
    id: "lg-s26", topic: "Logical Deduction", space, ALL, E, M,
    show: s => s.list.join(""),
    intro: "A five-member project panel is to be chosen from nine people: five engineers A, B, C, D and E, and four managers W, X, Y and Z.",
    cs: [
      ["The panel must have at least two engineers and at least two managers.", s => s.ne >= 2 && s.ne <= 3],
      ["If A is chosen, B is not chosen.", s => !(s.in.A && s.in.B)],
      ["C can be chosen only if W is chosen.", s => !s.in.C || s.in.W],
      ["If X is chosen, both D and Y must be chosen.", s => !s.in.X || (s.in.D && s.in.Y)],
      ["Exactly one of E and Z is chosen.", s => s.in.E !== s.in.Z],
      ["If neither A nor B is chosen, Y cannot be chosen.", s => s.in.A || s.in.B || !s.in.Y],
      ["If W is chosen, Z is not chosen.", s => !(s.in.W && s.in.Z)],
      ["D can be chosen only if A is chosen.", s => !s.in.D || s.in.A]
    ],
    cand: [["If W then not Z", s => !(s.in.W && s.in.Z)], ["If D then A", s => !s.in.D || s.in.A], ["If Y then not C", s => !(s.in.Y && s.in.C)], ["If B then W", s => !s.in.B || s.in.W], ["D or C (at least one)", s => s.in.D || s.in.C], ["If E then X", s => !s.in.E || s.in.X], ["If Z then C", s => !s.in.Z || s.in.C]]
  });
})();

/* ---------- s27: eight employees, three projects of sizes 3, 3, 2 ---------- */
(function () {
  const N = ["F", "G", "H", "I", "J", "K", "L", "M"];
  const asg = [...new Set(L.perms(["A", "A", "A", "B", "B", "B", "C", "C"]).map(a => a.join("")))];
  function* space() { for (const a of asg) { const p = {}; N.forEach((n, i) => p[n] = a[i]); yield { p }; } }
  sets.push({
    id: "lg-s27", topic: "Logical Deduction", space, N,
    show: s => ["A", "B", "C"].map(t => ({ A: "Alpha", B: "Beta", C: "Gamma" })[t] + ":" + N.filter(n => s.p[n] === t).join("")).join(" "),
    intro: "Eight employees F, G, H, I, J, K, L and M are to be assigned to three projects. Alpha and Beta need three people each and Gamma needs two. Each employee works on exactly one project.",
    cs: [
      ["F and G cannot work on the same project.", s => s.p.F !== s.p.G],
      ["If H is on Alpha, I must be on Beta.", s => s.p.H !== "A" || s.p.I === "B"],
      ["J can be on Gamma only if K is also on Gamma.", s => s.p.J !== "C" || s.p.K === "C"],
      ["L must work on the same project as F.", s => s.p.L === s.p.F],
      ["M is not on Alpha, and if M is on Beta, H must be on Gamma.", s => s.p.M !== "A" && (s.p.M !== "B" || s.p.H === "C")],
      ["I and K must work on the same project.", s => s.p.I === s.p.K],
      ["H and M cannot work on the same project.", s => s.p.H !== s.p.M]
    ],
    cand: [["G not Gamma", s => s.p.G !== "C"], ["If G on Beta then J on Alpha", s => s.p.G !== "B" || s.p.J === "A"], ["H, J different", s => s.p.H !== s.p.J], ["F not Beta", s => s.p.F !== "B"], ["If K on Alpha then G on Beta", s => s.p.K !== "A" || s.p.G === "B"], ["H and M different", s => s.p.H !== s.p.M], ["J not with G", s => s.p.J !== s.p.G]]
  });
})();

/* ---------- s28: four of seven cities, in order ---------- */
(function () {
  const C = ["Agra", "Bhopal", "Cuttack", "Dehradun", "Erode", "Faridabad", "Guwahati"];
  function* space() { for (const c of L.combos(C, 4)) for (const p of L.perms(c)) { const pos = {}; C.forEach(x => pos[x] = 0); p.forEach((x, i) => pos[x] = i + 1); yield { tour: p, pos }; } }
  sets.push({
    id: "lg-s28", topic: "Logical Deduction", space, C,
    show: s => s.tour.join(" > "),
    intro: "A theatre troupe will perform in exactly four of seven cities, Agra, Bhopal, Cuttack, Dehradun, Erode, Faridabad and Guwahati, one city after another. The choice of cities and the order of the tour must obey the following rules.",
    cs: [
      ["Agra is on the tour, and it is neither the first nor the last city.", s => s.pos.Agra > 1 && s.pos.Agra < 4],
      ["Bhopal and Cuttack are either both on the tour or both left out. If they are on the tour, Cuttack is visited immediately after Bhopal.", s => (!s.pos.Bhopal && !s.pos.Cuttack) || (s.pos.Bhopal && s.pos.Cuttack === s.pos.Bhopal + 1)],
      ["Dehradun can be on the tour only if Erode is visited at some point before it.", s => !s.pos.Dehradun || (s.pos.Erode && s.pos.Erode < s.pos.Dehradun)],
      ["If Faridabad is left out, Guwahati must be the last city of the tour.", s => s.pos.Faridabad || s.pos.Guwahati === 4],
      ["If both Erode and Guwahati are on the tour, they are not visited one right after the other.", s => !(s.pos.Erode && s.pos.Guwahati) || Math.abs(s.pos.Erode - s.pos.Guwahati) !== 1],
      ["Faridabad is never the first city, and if both Faridabad and Guwahati are on the tour, Faridabad is visited before Guwahati.", s => s.pos.Faridabad !== 1 && (!(s.pos.Faridabad && s.pos.Guwahati) || s.pos.Faridabad < s.pos.Guwahati)]
    ],
    cand: [["Faridabad not first", s => s.pos.Faridabad !== 1], ["If Agra then Guwahati", s => !s.pos.Agra || s.pos.Guwahati], ["Fbd not adjacent to Agra", s => !(s.pos.Faridabad && s.pos.Agra) || Math.abs(s.pos.Faridabad - s.pos.Agra) !== 1], ["If Erode then first or second", s => !s.pos.Erode || s.pos.Erode <= 2], ["Fbd and Dehradun not both", s => !(s.pos.Faridabad && s.pos.Dehradun)], ["If Cuttack then Agra out", s => !(s.pos.Cuttack && s.pos.Agra)], ["Guwahati in => Faridabad before it", s => !s.pos.Guwahati || !s.pos.Faridabad || s.pos.Faridabad < s.pos.Guwahati]]
  });
})();

/* ---------- s29: five friends, tea or coffee, sugar or not ---------- */
(function () {
  const N = ["P", "Q", "R", "S", "T"];
  function* space() { for (let m = 0; m < 1024; m++) { const s = { tea: {}, sug: {} }; N.forEach((n, i) => { s.tea[n] = !!(m >> (2 * i) & 1); s.sug[n] = !!(m >> (2 * i + 1) & 1); }); yield s; } }
  const same = (s, a, b) => s.tea[a] === s.tea[b] && s.sug[a] === s.sug[b];
  sets.push({
    id: "lg-s29", topic: "Logical Deduction", space, N, same,
    show: s => N.map(n => n + ":" + (s.tea[n] ? "tea" : "coffee") + (s.sug[n] ? "+" : "-")).join(" "),
    intro: "Five friends P, Q, R, S and T each order one drink at a café. Each orders either tea or coffee, and each takes it either with sugar or without sugar.",
    cs: [
      ["Exactly three of the five take sugar.", s => L.count(N, n => s.sug[n]) === 3],
      ["If P orders tea, Q orders coffee.", s => !s.tea.P || !s.tea.Q],
      ["No two of P, Q and R place exactly the same order.", s => !same(s, "P", "Q") && !same(s, "P", "R") && !same(s, "Q", "R")],
      ["S and T order the same drink, but only one of them takes sugar.", s => s.tea.S === s.tea.T && s.sug.S !== s.sug.T],
      ["If R takes sugar, neither P nor S takes sugar.", s => !s.sug.R || (!s.sug.P && !s.sug.S)],
      ["Anyone who orders coffee without sugar is the only person to place that order.", s => L.count(N, n => !s.tea[n] && !s.sug[n]) <= 1],
      ["Exactly two of the five order tea.", s => L.count(N, n => s.tea[n]) === 2]
    ],
    cand: [["exactly two tea", s => L.count(N, n => s.tea[n]) === 2], ["exactly three tea", s => L.count(N, n => s.tea[n]) === 3], ["If Q sugar then T tea", s => !s.sug.Q || s.tea.T], ["R and S different drinks", s => s.tea.R !== s.tea.S], ["If S tea then P coffee", s => !s.tea.S || !s.tea.P], ["Q and T differ on sugar", s => s.sug.Q !== s.sug.T], ["P tea iff R coffee", s => s.tea.P !== s.tea.R]]
  });
})();

module.exports = { sets };
