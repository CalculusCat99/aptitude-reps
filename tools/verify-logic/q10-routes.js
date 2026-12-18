const L = require("./_lib");
module.exports = function (H) {
  const Q = {};
  const R = H.s33, mn = (ps, f) => Math.min.apply(null, ps.map(f || (p => p.len)));
  Q.s33 = [
    { d: 2, type: "val", q: "What is the shortest possible distance from A to H?", o: ["20 km", "21 km", "23 km", "25 km"], val: s => mn(s.all) + " km",
      e: "Label outwards from A: C 4, B 6, E 11 (via B), D 13 (via E), F 15 (via E or C), G 20 (via D). H is reached from F at 15 + 6 = 21, from G at 25 and from D at 26. So the shortest distance is 21 km, by A–B–E–F–H or A–C–F–H." },
    { d: 3, type: "val", q: "What is the least possible total cost of a trip from A to H?", o: ["₹250", "₹260", "₹270", "₹290"], val: s => "₹" + mn(s.all, R.cost),
      e: "Both 21 km routes pass through F and cost 210 + 60 = ₹270. The shortest route that avoids both toll towns is A–B–E–G–H: 6 + 5 + 10 + 5 = 26 km, costing ₹260. Going A–B–E–D–G–H is 25 km but pays ₹40 at D, ₹290. So the least cost is ₹260, on a route that is not the shortest in distance." },
    { d: 3, type: "val", q: "What is the shortest possible distance from A to H for a trip that passes through G?", o: ["24 km", "25 km", "26 km", "28 km"], val: s => mn(s.all.filter(p => p.path.includes("G"))) + " km",
      e: "G must be followed by H directly (5 km), since any other continuation from G only adds distance. The shortest way from A to G is A–B–E–D–G = 6 + 5 + 2 + 7 = 20 km, shorter than A–B–E–G = 21 km. So the trip is 20 + 5 = 25 km." },
    { d: 3, type: "val", q: "The toll at F is to be reduced so that a trip along a shortest-distance route (21 km) is no costlier than any other trip. By at least how much must the toll at F be reduced?", o: ["₹10", "₹20", "₹30", "₹50"],
      val: s => { for (let r = 0; r <= 60; r += 10) { const c = p => 10 * p.len + (p.path.slice(1, -1).includes("D") ? 40 : 0) + (p.path.slice(1, -1).includes("F") ? 60 - r : 0); const m = mn(s.all, c); if (s.all.some(p => p.len === 21 && c(p) === m)) return "₹" + r; } },
      e: "A 21 km route costs ₹210 plus the toll at F. The cheapest trip that avoids F is A–B–E–G–H at ₹260 (the 25 km route through D costs ₹290). So the toll at F must be at most ₹50, a reduction of at least ₹10 from ₹60." }
  ];
  const F = H.s34, E34 = F.E, mod = ch => E34.map(e => { const c = ch.find(x => x[0] === e[0] && x[1] === e[1]); return c ? [e[0], e[1], e[2] + c[2]] : e; });
  Q.s34 = [
    { d: 2, type: "val", q: "What is the maximum possible supply, in kilolitres per hour?", o: ["18", "20", "21", "22"], val: s => F.maxflow(E34),
      e: "W can send out 12 + 10 = 22, but only 9 + 11 = 20 can enter Z. A flow of 20 is achievable: W→A 10, W→B 10, A→C 7, A→B 3, B→C 5, B→D 8, C→D 3, C→Z 9, D→Z 11. So the maximum supply is 20. The pipes A→C, B→C and B→D (7 + 5 + 8 = 20) form a second bottleneck." },
    { d: 3, type: "val", q: "If the pipeline from B to D is shut for repairs, what is the maximum possible supply?", o: ["11", "12", "14", "17"], val: s => F.maxflow(F.without("B", "D")),
      e: "Without B→D, all water must pass through C: the pipes into C carry at most 7 + 5 = 12. From C, 9 can go straight to Z and 3 via D, which is exactly 12. So the supply drops to 12." },
    { d: 3, type: "val", q: "Shutting which one of the following pipelines would reduce the maximum supply the most?", o: ["W→A", "C→Z", "W→B", "D→Z"], val: s => { const pairs = [["W", "A"], ["C", "Z"], ["W", "B"], ["D", "Z"]]; const v = pairs.map(p => F.maxflow(F.without(p[0], p[1]))); const m = Math.min.apply(null, v); return pairs[v.indexOf(m)].join("→"); },
      e: "Without D→Z only C→Z's 9 can reach Z. Without C→Z, 11 can reach Z through D (B→D 8 plus C→D 3). Without W→A, W sends only 10. Without W→B, W sends 12 but A can pass on only 4 + 7 = 11. So closing D→Z hurts most, leaving a supply of 9." },
    { d: 3, type: "must", q: "Each option raises the capacity of two pipelines by 3 kilolitres per hour each. Which one of these changes would increase the maximum supply?",
      o: [["A→C and C→D", s => F.maxflow(mod([["A", "C", 3], ["C", "D", 3]])) > 20], ["W→A and W→B", s => F.maxflow(mod([["W", "A", 3], ["W", "B", 3]])) > 20], ["B→D and D→Z", s => F.maxflow(mod([["B", "D", 3], ["D", "Z", 3]])) > 20], ["C→D and D→Z", s => F.maxflow(mod([["C", "D", 3], ["D", "Z", 3]])) > 20]],
      e: "There are two bottlenecks of 20: the pipes into Z (C→Z, D→Z) and the pipes A→C, B→C, B→D out of the first two stations. A change helps only if it widens both. Raising B→D and D→Z does (each bottleneck becomes 23, and the supply rises to 22, the limit at W). The other options leave at least one of the two bottlenecks at 20." }
  ];
  const G = H.s35;
  Q.s35 = [
    { d: 2, type: "val", q: "How many different routes can the rider take from the depot to the head office?", o: ["60", "66", "96", "126"], val: s => s.r.length,
      e: "With no closure there are C(9, 4) = 126 routes (5 east moves and 4 north moves in any order). Routes through (2, 2): C(4, 2) × C(5, 2) = 6 × 10 = 60. So 126 − 60 = 66 routes avoid the closed junction." },
    { d: 3, type: "val", q: "How many of the rider's possible routes do not use the toll road?", o: ["44", "49", "52", "56"], val: s => L.count(s.r, r => !G.seg(r, [4, 3], [5, 3])),
      e: "A route uses the toll road if it reaches (4, 3), goes east to (5, 3) and then north. Routes from the depot to (4, 3): C(7, 3) = 35, of which C(4, 2) × C(3, 1) = 18 pass through the closed junction, leaving 17. So 66 − 17 = 49 routes avoid the toll road." },
    { d: 3, type: "val", q: "How many of the rider's possible routes pass the fuel station but do not use the toll road?", o: ["24", "28", "32", "40"], val: s => L.count(s.r, r => G.via(r, 3, 1) && !G.seg(r, [4, 3], [5, 3])),
      e: "Routes through (3, 1): C(4, 1) = 4 ways to reach it and C(5, 2) = 10 ways onward, 40 in all; none of them can touch (2, 2), which is west and north of the station. Of the onward legs, those using the toll road go from (3, 1) to (4, 3) in C(3, 1) = 3 ways. So 4 × (10 − 3) = 28." },
    { d: 2, type: "val", q: "Suppose junction (2, 2) is reopened and the junction (3, 1) is closed instead. How many routes from the depot to the head office are then possible?", o: ["76", "80", "86", "90"], val: s => s.alt.length,
      e: "All 126 routes are now allowed except those through (3, 1). Routes through (3, 1): C(4, 1) × C(5, 2) = 4 × 10 = 40. So 126 − 40 = 86." }
  ];
  const srt = (s, f) => s.all.filter(f || (() => true)).sort((a, b) => a.len - b.len);
  Q.s36 = [
    { d: 3, type: "val", q: "What is the length of the shortest possible tour, including the return to H?", o: ["70 km", "74 km", "77 km", "80 km"], val: s => srt(s)[0].len + " km",
      e: "Use the short roads: Q–S 9, P–Q 10, R–T 11, H–P 12, S–T 13, H–R 15. The tour H, P, Q, S, T, R, H uses exactly these six: 12 + 10 + 9 + 13 + 11 + 15 = 70 km. They are the six shortest roads that can form a round trip (Q–R 14 would give Q three roads or close a small loop), so no tour can be shorter." },
    { d: 2, type: "val", q: "In the shortest tour, which town is the third one she visits after leaving H?", o: ["Q", "R", "S", "T"], val: s => { const b = srt(s).filter(o => o.len === srt(s)[0].len); const v = [...new Set(b.map(o => o.t[2]))]; return v.length === 1 ? v[0] : "?"; },
      e: "The shortest tour is H, P, Q, S, T, R, H (70 km), or the same loop in reverse: H, R, T, S, Q, P, H. In either direction the third town visited is S, the middle of the five." },
    { d: 3, type: "val", q: "If she has to visit S first, straight from H, what is the length of the shortest tour she can make?", o: ["80 km", "85 km", "87 km", "94 km"], val: s => srt(s, o => o.t[0] === "S")[0].len + " km",
      e: "H–S costs 25. From S the remaining towns P, Q, R, T must be chained and the last one joined to H. The best is S, T, R, Q, P, H: 13 + 11 + 14 + 10 + 12 = 60, total 85 km. Starting S–Q (9) looks tempting but then P, R and T are awkward: S, Q, P, T, R, H is 25 + 9 + 10 + 24 + 11 + 15 = 94 km." },
    { d: 3, type: "val", q: "If the road between Q and S is closed for the day, what is the length of the shortest tour?", o: ["77 km", "80 km", "84 km", "85 km"], val: s => srt(s, o => !/QS|SQ/.test(o.t.join("")))[0].len + " km",
      e: "The 70 km and 77 km tours (H, P, Q, S, T, R and H, P, Q, S, R, T) both use Q–S, as does the 80 km tour H, P, S, Q, R, T. Without that road the best is H, P, Q, R, S, T, H: 12 + 10 + 14 + 17 + 13 + 18 = 84 km. Next is H, P, Q, R, T, S, H at 85 km." }
  ];
  return Q;
};
