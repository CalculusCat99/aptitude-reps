// Checks the question files. Run from the aptitude-reps folder:
//   node tools/check.js                  check every file
//   node tools/check.js gen-arith.js     check lib.js + questions.js + the named file(s)
//   node tools/check.js --show pct.succ  print 3 sample questions from generators whose id starts with the text
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..");
const args = process.argv.slice(2);
const showAt = args.indexOf("--show");
const show = showAt >= 0 ? args[showAt + 1] : null;
const named = args.filter((a, i) => a.endsWith(".js") && (showAt < 0 || i !== showAt + 1));
global.window = {};
const all = fs.readdirSync(dir).filter(f => /^(bank|gen)-.*\.js$/.test(f)).sort();
const files = ["lib.js", "questions.js"].concat(named.length ? named : all);
const owner = {};
for (const f of files) {
  const before = new Set((window.QUESTIONS || []).map(q => q.id).concat((window.GEN || []).map(g => g.id)));
  try { (0, eval)(fs.readFileSync(path.join(dir, f), "utf8")); }
  catch (e) { console.log("LOAD ERROR in " + f + ": " + e.message); process.exit(1); }
  for (const x of (window.QUESTIONS || []).concat(window.GEN || [])) if (!before.has(x.id) && !owner[x.id]) owner[x.id] = f;
}
const Q = window.QUESTIONS, GEN = window.GEN, T = window.TIPS, G = window.G;
const SECTIONS = ["Quant", "Verbal", "Data & Logic"];
const problems = [], ids = new Set();
const bad = s => typeof s !== "string" || !s.trim() || /NaN|undefined|Infinity|\[object|\d\.\d{4,}/.test(s);
const meta = (x, where) => {
  if (ids.has(x.id)) problems.push("duplicate id " + x.id + " (" + where + ")");
  ids.add(x.id);
  if (!SECTIONS.includes(x.s)) problems.push("bad section " + x.id);
  if (!/^(G|C|GC)$/.test(x.x)) problems.push("bad exam tag " + x.id);
  if (![1, 2, 3].includes(x.d)) problems.push("bad difficulty " + x.id);
  if (!x.t || !T[x.t] || !T[x.t].length) problems.push("no tips for topic '" + x.t + "' (" + x.id + ")");
};
const body = (q, tag) => {
  if (bad(q.q)) problems.push("bad question text " + tag);
  if (bad(q.e)) problems.push("bad explanation " + tag);
  if (!Array.isArray(q.o) || q.o.length < 4 || q.o.length > 5) return problems.push("needs 4 or 5 options " + tag);
  if (q.o.some(bad)) problems.push("bad option text " + tag);
  if (new Set(q.o.map(s => String(s).trim())).size !== q.o.length) problems.push("repeated option " + tag);
  if (!(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length)) problems.push("bad answer index " + tag);
  if (q.tbl && !(Array.isArray(q.tbl.h) && Array.isArray(q.tbl.r) && q.tbl.r.every(r => r.length === q.tbl.h.length))) problems.push("bad table " + tag);
};
for (const q of Q) { meta(q, owner[q.id]); body(q, q.id); }
const RUNS = 300;
for (const g of GEN) {
  meta(g, owner[g.id]);
  if (typeof g.make !== "function") { problems.push("no make() " + g.id); continue; }
  const texts = new Set(); let fail = null;
  for (let i = 0; i < RUNS && !fail; i++) {
    try {
      const q = G.build(g), n0 = problems.length;
      body(q, g.id + " run " + i);
      if (problems.length > n0) fail = JSON.stringify(q);
      texts.add(q.q);
    } catch (e) { fail = e.message; problems.push("generator threw " + g.id + ": " + e.message); }
  }
  if (fail && !/threw/.test(problems[problems.length - 1] || "")) problems.push("  sample: " + fail.slice(0, 400));
  if (!fail && texts.size < 15) problems.push("too little variety in " + g.id + ": only " + texts.size + " different questions in " + RUNS + " runs");
}
if (show) {
  for (const g of GEN.filter(g => g.id.startsWith(show))) for (let i = 0; i < 3; i++) {
    const q = G.build(g);
    console.log("\n[" + g.id + " | " + g.t + " | d" + g.d + "]\n" + (q.p ? q.p + "\n" : "") + (q.tbl ? JSON.stringify(q.tbl) + "\n" : "") + q.q + "\n" + q.o.map((o, k) => (k === q.a ? " * " : "   ") + o).join("\n") + "\n=> " + q.e);
  }
}
const count = {};
for (const x of Q) { const c = (count[owner[x.id]] ||= { written: 0, generators: 0 }); c.written++; }
for (const x of GEN) { const c = (count[owner[x.id]] ||= { written: 0, generators: 0 }); c.generators++; }
console.log("\nfiles:"); for (const f in count) console.log("  " + f + ": " + count[f].written + " written, " + count[f].generators + " generators");
const byTopic = {};
for (const x of Q) (byTopic[x.t] ||= [0, 0])[0]++;
for (const x of GEN) (byTopic[x.t] ||= [0, 0])[1]++;
console.log("topics (written, generators):"); for (const t of Object.keys(byTopic).sort()) console.log("  " + t + ": " + byTopic[t].join(", "));
console.log("totals: " + Q.length + " written, " + GEN.length + " generators");
console.log(problems.length ? "\nPROBLEMS (" + problems.length + "):\n" + problems.slice(0, 60).join("\n") : "\nno problems found");
process.exit(problems.length ? 1 : 0);
