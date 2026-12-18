const L = require("./_lib");
const sets = [];
// every simple path from a to b in an undirected graph given as [[u, v, w], ...]
function paths(edges, a, b, closed) {
  const adj = {}; edges.forEach(([u, v, w]) => { if (closed && closed.some(c => (c[0] === u && c[1] === v) || (c[0] === v && c[1] === u))) return; (adj[u] = adj[u] || []).push([v, w]); (adj[v] = adj[v] || []).push([u, w]); });
  const out = [];
  (function rec(node, seen, len) { if (node === b) { out.push({ path: seen.slice(), len }); return; } for (const [v, w] of adj[node] || []) if (!seen.includes(v)) { seen.push(v); rec(v, seen, len + w); seen.pop(); } })(a, [a], 0);
  return out;
}
const best = (ps, f) => { f = f || (p => p.len); const m = Math.min.apply(null, ps.map(f)); return { min: m, list: ps.filter(p => f(p) === m) }; };

/* ---------- s33: road network with tolls ---------- */
(function () {
  const E = [["A", "B", 6], ["A", "C", 4], ["B", "C", 3], ["B", "D", 8], ["B", "E", 5], ["C", "E", 9], ["C", "F", 11], ["D", "E", 2], ["D", "G", 7], ["E", "F", 4], ["E", "G", 10], ["F", "H", 6], ["G", "H", 5], ["D", "H", 13]];
  const TOLL = { D: 40, F: 60 };
  const cost = p => 10 * p.len + L.sum(p.path.slice(1, -1).map(t => TOLL[t] || 0));
  sets.push({
    id: "lg-s33", topic: "Routes & Networks", E, cost, paths, best,
    tbl: { cap: "Roads and their lengths (km)", h: ["Road", "km", "Road", "km"], r: [0, 1, 2, 3, 4, 5, 6].map(i => [E[i][0] + "–" + E[i][1], String(E[i][2]), E[i + 7][0] + "–" + E[i + 7][1], String(E[i + 7][2])]) },
    p: "Eight towns A, B, C, D, E, F, G and H are joined by the fourteen two-way roads listed in the table; there are no other roads. A courier van has to travel from A to H and never passes through the same town twice. Fuel costs ₹10 per km. In addition, the van must pay a toll of ₹40 each time it passes through town D and ₹60 each time it passes through town F. No toll is charged in any other town. The total cost of a trip is the fuel cost plus the tolls paid.",
    sols: () => [{ all: paths(E, "A", "H") }],
    show: s => JSON.stringify({ n: s.all.length, shortest: best(s.all).list.map(p => p.path.join("") + ":" + p.len), cheapest: best(s.all, cost).list.map(p => p.path.join("") + ":" + cost(p)), viaG: best(s.all.filter(p => p.path.includes("G"))).list.map(p => p.path.join("") + ":" + p.len), viaC: best(s.all.filter(p => p.path.includes("C"))).list.map(p => p.path.join("") + ":" + p.len), noBE: best(paths(E, "A", "H", [["B", "E"]])).list.map(p => p.path.join("") + ":" + p.len), noDE: best(paths(E, "A", "H", [["D", "E"]])).list.map(p => p.path.join("") + ":" + p.len), noFH: best(paths(E, "A", "H", [["F", "H"]])).list.map(p => p.path.join("") + ":" + p.len), cheapNoToll: best(s.all.filter(p => !p.path.includes("D") && !p.path.includes("F")), cost).list.map(p => p.path.join("") + ":" + cost(p)) })
  });
})();

/* ---------- s34: pipelines with capacities ---------- */
(function () {
  const E = [["W", "A", 12], ["W", "B", 10], ["A", "B", 4], ["A", "C", 7], ["B", "C", 5], ["B", "D", 8], ["C", "D", 3], ["C", "Z", 9], ["D", "Z", 11]];
  const mid = ["A", "B", "C", "D"];
  // maximum flow = smallest total capacity over every way of splitting the stations into a source side and a sink side
  const maxflow = edges => Math.min.apply(null, L.subsets(mid).map(S => { const src = ["W"].concat(S); return L.sum(edges.filter(e => src.includes(e[0]) && !src.includes(e[1])).map(e => e[2])); }));
  const without = (a, b) => E.filter(e => !(e[0] === a && e[1] === b));
  const plus = (a, b, k) => E.map(e => e[0] === a && e[1] === b ? [a, b, e[2] + k] : e);
  sets.push({
    id: "lg-s34", topic: "Routes & Networks", E, maxflow, without, plus,
    tbl: { cap: "Pipelines (one-way) and capacities in kilolitres per hour", h: ["From", "To", "Capacity"], r: E.map(e => [e[0], e[1], String(e[2])]) },
    p: "A waterworks W supplies a town reservoir Z through four pumping stations A, B, C and D. Water flows only along the nine one-way pipelines listed in the table, and the flow in a pipeline can never exceed its capacity. A pumping station cannot store water: whatever flows into it in an hour must flow out of it in the same hour. The waterworks can supply as much water as the pipelines leaving it can carry. The 'supply' is the amount of water reaching Z per hour.",
    sols: () => [{ E }],
    show: s => JSON.stringify({ max: maxflow(E), drop: E.map(e => e[0] + e[1] + ":" + maxflow(without(e[0], e[1]))).join(" "), plus3: E.map(e => e[0] + e[1] + ":" + maxflow(plus(e[0], e[1], 3))).join(" "), plus10: E.map(e => e[0] + e[1] + ":" + maxflow(plus(e[0], e[1], 100))).join(" ") })
  });
})();

/* ---------- s35: grid routes ---------- */
(function () {
  // junction (x, y): x blocks east and y blocks north of the depot (0, 0); the office is at (5, 4); moves are one block east or north.
  const routes = (closed) => { const out = []; (function rec(x, y, path) { if (closed.some(c => c[0] === x && c[1] === y)) return; if (x === 5 && y === 4) { out.push(path.slice()); return; } if (x < 5) { path.push([x + 1, y]); rec(x + 1, y, path); path.pop(); } if (y < 4) { path.push([x, y + 1]); rec(x, y + 1, path); path.pop(); } })(0, 0, [[0, 0]]); return out; };
  const via = (r, x, y) => r.some(p => p[0] === x && p[1] === y);
  const seg = (r, a, b) => r.some((p, i) => i + 1 < r.length && p[0] === a[0] && p[1] === a[1] && r[i + 1][0] === b[0] && r[i + 1][1] === b[1]);
  sets.push({
    id: "lg-s35", topic: "Routes & Networks", routes, via, seg,
    p: "The roads of a town form a rectangular grid. A junction is named (x, y) if it lies x blocks east and y blocks north of the depot, which is at (0, 0). The head office is at (5, 4), so the grid is 5 blocks wide and 4 blocks tall and has a junction at every pair of whole numbers in between. A delivery rider goes from the depot to the head office and at every junction moves one block east or one block north, never west or south. The junction (2, 2) is closed for repairs and cannot be used. There is a fuel station at junction (3, 1). The one-block stretch of road from (4, 3) to (5, 3) is a toll road.",
    sols: () => [{ r: routes([[2, 2]]), alt: routes([[3, 1]]) }],
    show: s => JSON.stringify({ n: s.r.length, fuel: L.count(s.r, r => via(r, 3, 1)), toll: L.count(s.r, r => seg(r, [4, 3], [5, 3])), noToll: L.count(s.r, r => !seg(r, [4, 3], [5, 3])), fuelNoToll: L.count(s.r, r => via(r, 3, 1) && !seg(r, [4, 3], [5, 3])), alt: s.alt.length, neither: L.count(s.r, r => !via(r, 3, 1) && !seg(r, [4, 3], [5, 3])) })
  });
})();

/* ---------- s36: round trip through five towns ---------- */
(function () {
  const T = ["P", "Q", "R", "S", "T"];
  const D = { HP: 12, HQ: 20, HR: 15, HS: 25, HT: 18, PQ: 10, PR: 22, PS: 16, PT: 24, QR: 14, QS: 9, QT: 21, RS: 17, RT: 11, ST: 13 };
  const d = (a, b) => D[a + b] || D[b + a];
  const len = t => { let s = d("H", t[0]) + d(t[t.length - 1], "H"); for (let i = 0; i + 1 < t.length; i++) s += d(t[i], t[i + 1]); return s; };
  const all = L.perms(T).map(t => ({ t, len: len(t) }));
  const names = ["H"].concat(T);
  sets.push({
    id: "lg-s36", topic: "Routes & Networks", T, d, all,
    tbl: { cap: "Road distances (km)", h: [""].concat(names), r: names.map(a => [a].concat(names.map(b => a === b ? "–" : String(d(a, b))))) },
    p: "A sales officer lives in town H. On a field day she must visit each of five other towns P, Q, R, S and T exactly once and then return to H. Every pair of towns is joined by a direct road, and the table gives the road distance between each pair in km. She always drives along the direct road from one town on her list to the next. A 'tour' is the order in which she visits the five towns; a tour and the same tour driven in reverse have the same length.",
    sols: () => [{ all }],
    show: s => { const srt = s.all.slice().sort((a, b) => a.len - b.len); const f = (g) => { const x = s.all.filter(g).sort((a, b) => a.len - b.len); return x.slice(0, 3).map(o => o.t.join("") + ":" + o.len).join(" "); }; return JSON.stringify({ top: srt.slice(0, 6).map(o => o.t.join("") + ":" + o.len), worst: srt[119].len, startS: f(o => o.t[0] === "S"), startQ: f(o => o.t[0] === "Q"), noQS: f(o => !o.t.join("").includes("QS") && !o.t.join("").includes("SQ")), noRT: f(o => !/RT|TR/.test(o.t.join(""))), PlastOrFirst: f(o => o.t[0] !== "P" && o.t[4] !== "P") }); }
  });
})();

module.exports = { sets, tips: { "Routes & Networks": [
  "Shortest route: work outwards from the start, writing beside each town the smallest distance found so far, and only then extend from the town with the smallest label. Do not trust the route with the fewest roads.",
  "A condition such as 'must pass through G' splits the trip: best(start to G) + best(G to end), as long as the two halves do not share a town.",
  "When tolls or halts are charged at towns, add the charge to every road entering that town and then treat it as an ordinary shortest-route problem.",
  "Maximum flow through pipelines equals the smallest total capacity of any set of pipelines whose removal separates source from destination (the minimum cut). Check the pipes leaving the source, the pipes entering the destination and a few cuts in between.",
  "Grid routes with only east and north moves: routes from (0, 0) to (a, b) number C(a + b, a). Through a point: multiply the counts of the two legs. Avoiding a point: total minus through."
] } };
