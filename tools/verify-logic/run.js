// Brute-force verifier and builder for bank-logic.js.
//   node tools/verify-logic/run.js            verify every set, compare with bank-logic.js
//   node tools/verify-logic/run.js s07        verify one set and print its solutions
//   node tools/verify-logic/run.js --build    verify, then write bank-logic.js (only if everything passes)
// Questions for the sets of tNN-x.js live in qNN-x.js (a function that returns { s01: [questions], ... }).
// Each t*.js file exports { sets: [...], tips: {topic: [...]} }. A set has either
//   space() + cs: [[condition text, predicate], ...]   (every candidate is tested against every condition), or
//   p + sols()                                        (a custom enumerator).
// Question types: must (true in all solutions, no other option is), could (true in at least one, others in none),
// cannot (true in none, others in at least one), notmust (false in at least one, others true in all),
// A question may carry given (an extra condition) or drop: [n] (condition n of the caselet is set aside for that question).
// val (a value that is the same in every solution, or "Cannot be determined"), agg (a value computed from the whole solution list).
const fs = require("fs"), path = require("path");
const args = process.argv.slice(2), build = args.includes("--build"), only = args.find(a => /^s\d+$/.test(a));
const onlyFile = args.find(a => /^t\d+$/.test(a));   // e.g. t06: check the sets of one file only
const files = fs.readdirSync(__dirname).filter(f => /^t\d+.*\.js$/.test(f) && (!onlyFile || f.startsWith(onlyFile))).sort();
let fails = 0, out = [], tipsOut = [], stats = { 1: 0, 2: 0, 3: 0 }, perTopic = {}, nq = 0;
const J = s => JSON.stringify(s);
const words = s => s.split(/\s+/).filter(w => w && w !== "•").length;
const dropArg = args.indexOf("--drop") >= 0 ? args[args.indexOf("--drop") + 1].split(",").map(Number) : [];
function solve(set) {
  if (set.sols) return { sols: set.sols() };
  const addArg = args.indexOf("--add") >= 0 ? args[args.indexOf("--add") + 1].split(",").map(Number) : [];
  const cs = set.cs.filter((c, i) => !dropArg.includes(i + 1)).concat((set.cand || []).filter((c, i) => addArg.includes(i + 1))), need = cs.map(() => 0), sols = [], cand = set.cand || [], cc = cand.map(() => 0);
  for (const s of set.space()) {
    let f = 0, fi = -1;
    for (let i = 0; i < cs.length && f < 2; i++) if (!cs[i][1](s)) { f++; fi = i; }
    if (f === 0) { sols.push(s); cand.forEach((c, i) => { if (c[1](s)) cc[i]++; }); } else if (f === 1) need[fi]++;
  }
  return { sols, need, cc };
}
for (const file of files) {
  const mod = require(path.join(__dirname, file));
  const qfile = path.join(__dirname, file.replace(/^t/, "q"));
  if (fs.existsSync(qfile)) { const H = {}; mod.sets.forEach(s => H[s.id.replace("lg-", "")] = s); const Q = require(qfile)(H); mod.sets.forEach(s => { s.qs = Q[s.id.replace("lg-", "")] || s.qs; }); }
  for (const t in (mod.tips || {})) tipsOut.push("  G.tips(" + J(t) + ", " + JSON.stringify(mod.tips[t], null, 2).replace(/\n/g, "\n  ") + ");");
  for (const set of mod.sets) {
    const sid = set.id.replace("lg-", "");
    if (only && sid !== only) continue;
    const bad = m => { fails++; console.log("  FAIL " + m); };
    const p = set.p || (set.intro + "\n" + set.cs.map(c => "• " + c[0]).join("\n") + (set.outro ? "\n" + set.outro : ""));
    const r = solve(set), sols = r.sols;
    console.log("\n== " + set.id + " [" + set.topic + "] solutions: " + sols.length + ", caselet words: " + words(p));
    if (!sols.length) bad("no solution");
    if (words(p) < 80 || words(p) > 180) bad("caselet length " + words(p));
    if (r.need) r.need.forEach((n, i) => { if (!n && !set.cs[i][2]) console.log("  note: condition " + (i + 1) + " is implied by the others"); else if (only) console.log("  without condition " + (i + 1) + ": +" + n + " solutions"); });
    if (only && r.cc) (set.cand || []).forEach((c, i) => console.log("  candidate '" + c[0] + "': " + r.cc[i]));
    if (only) { console.log(p); sols.slice(0, 40).forEach(s => console.log("  " + (set.show ? set.show(s) : J(s)))); }
    const v = "S" + sid.slice(1);
    if (set.tbl) out.push("\n  var " + v + "T = " + J(set.tbl) + ";");
    out.push("\n  var " + v + " = " + J(p) + ";", "  f = G.add(\"Data & Logic\", " + J(set.topic) + ", \"C\");");
    (set.qs || []).forEach((q, qi) => {
      const id = set.id + "-q" + (qi + 1), base = q.drop ? [...set.space()].filter(s => set.cs.every((c, i) => q.drop.includes(i + 1) || c[1](s))) : sols, pool = q.given ? base.filter(q.given) : base;
      let a = -1, opts, line = "";
      if (!pool.length) return bad(id + ": the extra condition leaves no solution");
      if (q.type === "val" || q.type === "agg") {
        opts = q.o;
        let val;
        if (q.type === "agg") val = String(q.agg(pool));
        else { const vs = [...new Set(pool.map(s => String(q.val(s))))]; val = vs.length === 1 ? vs[0] : null; line = " values: " + vs.join(" | "); }
        a = val === null ? opts.findIndex(o => /cannot be determined/i.test(o)) : opts.indexOf(val);
        if (val !== null && opts.some(o => /cannot be determined/i.test(o)) && q.type === "val") line += " (unique)";
        if (a < 0) bad(id + ": computed value " + val + " is not among the options;" + line);
        else line = " = " + opts[a] + line;
      } else {
        opts = q.o.map(o => o[0]);
        const st = q.o.map(o => { const n = pool.filter(o[1]).length; return n === pool.length ? "all" : n ? "some" : "none"; });
        const hit = { must: s => s === "all", could: s => s !== "none", cannot: s => s === "none", notmust: s => s !== "all" }[q.type];
        const others = { must: s => true, could: s => true, cannot: s => true, notmust: s => true }[q.type];
        if (!hit) return bad(id + ": unknown type " + q.type);
        const idx = st.map((s, i) => hit(s) ? i : -1).filter(i => i >= 0);
        line = " [" + st.join(", ") + "] over " + pool.length + " solutions";
        if (idx.length !== 1) bad(id + " (" + q.type + "): " + idx.length + " options qualify;" + line); else a = idx[0];
      }
      if (opts.length !== 4 || new Set(opts).size !== 4) bad(id + ": needs 4 distinct options");
      if (!q.e || q.e.length < 60) bad(id + ": explanation missing");
      console.log("  " + id + " d" + q.d + " " + q.type + ":" + (a >= 0 ? " answer " + (a + 1) : "") + line);
      stats[q.d]++; nq++; perTopic[set.topic] = perTopic[set.topic] || new Set(); perTopic[set.topic].add(set.id);
      const ex = ["p: " + v]; if (set.tbl) ex.push("tbl: " + v + "T"); if (q.k) ex.push("k: " + J(q.k)); if (q.fix) ex.push("fix: 1");
      out.push("  f(" + J(id) + ", " + q.d + ", " + J(q.q) + ",\n    " + J(opts) + ", " + a + ",\n    " + J(q.e) + ", { " + ex.join(", ") + " });");
      q._a = a;
    });
    if (!only && (set.qs || []).length !== 4) bad(set.id + ": has " + (set.qs || []).length + " questions");
  }
}
console.log("\nquestions: " + nq + "  d1/d2/d3: " + stats[1] + "/" + stats[2] + "/" + stats[3]);
for (const t in perTopic) console.log("  " + t + ": " + perTopic[t].size + " sets");
const bank = path.join(__dirname, "..", "..", "bank-logic.js");
const text = "// Data & Logic: CAT-level logic sets. Generated by tools/verify-logic/run.js --build from the t*.js files there;\n// every answer index is computed by brute force over all arrangements that fit the caselet. Edit those files, not this one.\n(function () {\n  \"use strict\";\n  var G = window.G, f;\n" + tipsOut.join("\n") + "\n" + out.join("\n") + "\n})();\n";
if (fails) { console.log("\n" + fails + " FAILURES"); process.exit(1); }
if (build && !only && !onlyFile) { fs.writeFileSync(bank, text); console.log("\nall sets pass; wrote bank-logic.js"); }
else if (onlyFile) console.log("\nall sets of " + onlyFile + " pass");
else if (!only) console.log("\nall sets pass" + (fs.existsSync(bank) ? (fs.readFileSync(bank, "utf8") === text ? "; bank-logic.js matches the verified answers" : "; bank-logic.js is OUT OF DATE, run with --build") : ""));
