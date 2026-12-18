const L = require("./_lib");
const sets = [];
const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
// Build the small cubes of an a × b × c block. colour(dirIndex) gives the paint on that outer face (or null).
// has(x, y, z) says whether the small cube exists (default: all). paintAll: every exposed face gets this colour.
function block(a, b, c, colour, has, paintAll) {
  const inside = (x, y, z) => x >= 1 && x <= a && y >= 1 && y <= b && z >= 1 && z <= c && (!has || has(x, y, z));
  const out = [];
  for (let x = 1; x <= a; x++) for (let y = 1; y <= b; y++) for (let z = 1; z <= c; z++) {
    if (!inside(x, y, z)) continue;
    const f = [];
    DIRS.forEach((d, i) => { const nx = x + d[0], ny = y + d[1], nz = z + d[2]; if (!inside(nx, ny, nz)) { const outer = nx < 1 || nx > a || ny < 1 || ny > b || nz < 1 || nz > c; const col = paintAll || (outer ? colour(i) : null); if (col) f.push(col); } });
    const touchesHole = has ? DIRS.some(d => { const nx = x + d[0], ny = y + d[1], nz = z + d[2]; return nx >= 1 && nx <= a && ny >= 1 && ny <= b && nz >= 1 && nz <= c && !has(nx, ny, nz); }) : false;
    out.push({ x, y, z, f, touchesHole });
  }
  return out;
}
const cols = c => new Set(c.f).size;

/* ---------- s30: 6 cm cube, three colours on opposite pairs, then the unpainted core repainted ---------- */
sets.push({
  id: "lg-s30", topic: "Cubes",
  p: "A solid wooden cube of side 6 cm is painted red on two opposite faces, blue on two other opposite faces and green on the remaining two faces. It is then cut into 216 small cubes of side 1 cm. All the small cubes that have no paint on them are collected and stacked into a solid cube of side 4 cm. This new cube is painted yellow on all six faces and is then separated into small cubes again. Every question below refers to the 216 small cubes at the end of this process.",
  sols: () => {
    const first = block(6, 6, 6, i => ["green", "green", "blue", "blue", "red", "red"][i]);
    const core = first.filter(c => c.f.length === 0), outer = first.filter(c => c.f.length > 0);
    if (core.length !== 64) throw new Error("core");
    const second = block(4, 4, 4, () => "yellow");
    return [{ cubes: outer.concat(second), outer, second }];
  },
  show: s => JSON.stringify({ n: s.cubes.length, twoCol: L.count(s.cubes, c => cols(c) === 2), redNoGreen: L.count(s.cubes, c => c.f.includes("red") && !c.f.includes("green")), oneFace: L.count(s.cubes, c => c.f.length === 1), oneCol: L.count(s.cubes, c => cols(c) === 1), none: L.count(s.cubes, c => !c.f.length), yellow: L.count(s.cubes, c => c.f.includes("yellow")), red: L.count(s.cubes, c => c.f.includes("red")) }),
  cols
});

/* ---------- s31: 6 × 5 × 4 block, two pairs of faces painted ---------- */
sets.push({
  id: "lg-s31", topic: "Cubes",
  p: "A rectangular wooden block measures 6 cm × 5 cm × 4 cm. Its two largest faces (6 cm × 5 cm) are painted black, its two faces measuring 6 cm × 4 cm are painted white, and its two smallest faces (5 cm × 4 cm) are left unpainted. The block is then cut into 120 small cubes of side 1 cm. No paint is added after cutting, so a small cube has paint only on those of its faces that were part of a painted face of the block.",
  sols: () => [{ cubes: block(6, 5, 4, i => [null, null, "white", "white", "black", "black"][i]), full: block(6, 5, 4, i => ["grey", "grey", "white", "white", "black", "black"][i]) }],
  show: s => JSON.stringify({ none: L.count(s.cubes, c => !c.f.length), both: L.count(s.cubes, c => cols(c) === 2), one: L.count(s.cubes, c => c.f.length === 1), full2: L.count(s.full, c => c.f.length === 2), fullNone: L.count(s.full, c => !c.f.length) }),
  cols
});

/* ---------- s32: 5 cm cube with three tunnels, dipped in paint ---------- */
sets.push({
  id: "lg-s32", topic: "Cubes",
  p: "A solid cube of side 5 cm is made by gluing together 125 small cubes of side 1 cm. Three straight tunnels are then drilled through it. Each tunnel is 1 cm × 1 cm in cross-section, runs from the centre of one face to the centre of the opposite face, and so removes a full line of small cubes; the three tunnels join one pair of opposite faces each and meet at the centre of the cube. The remaining block is dipped in paint, so that every exposed surface, including the walls of the tunnels, is painted. Finally the block is separated into its small cubes.",
  sols: () => [{ cubes: block(5, 5, 5, () => "p", (x, y, z) => !((x === 3 && y === 3) || (x === 3 && z === 3) || (y === 3 && z === 3)), "p") }],
  show: s => JSON.stringify({ n: s.cubes.length, dist: [0, 1, 2, 3, 4].map(k => L.count(s.cubes, c => c.f.length === k)), tunnelAll2: s.cubes.filter(c => c.touchesHole).every(c => c.f.length === 2), unpaintedTouch: s.cubes.filter(c => !c.f.length).every(c => c.touchesHole), nTouch: L.count(s.cubes, c => c.touchesHole) })
});

module.exports = { sets };
