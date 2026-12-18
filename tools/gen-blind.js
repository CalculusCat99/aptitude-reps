// Independent answer check for generators: fixes a few sample questions per generator and grades a blind solver.
//   node tools/gen-blind.js export gen-arith.js [samples]   writes tools/blind/gen-arith.questions.json and .key.json
//   node tools/gen-blind.js grade gen-arith.js              compares tools/blind/gen-arith.answers.json with the key
// The answers file is { "sample-id": { "a": optionIndex, "note": "optional doubt" }, ... }.
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, ".."), out = path.join(__dirname, "blind");
const [mode, file, samples] = process.argv.slice(2);
const base = path.join(out, file.replace(/\.js$/, ""));
fs.mkdirSync(out, { recursive: true });
if (mode === "export") {
  global.window = {};
  for (const f of ["lib.js", file]) (0, eval)(fs.readFileSync(path.join(dir, f), "utf8"));
  const list = [], key = {};
  for (const g of window.GEN) for (let i = 1; i <= (Number(samples) || 2); i++) {
    const q = window.G.build(g), id = g.id + "#" + i;
    const item = { id, topic: g.t, q: q.q, options: q.o.map((o, k) => k + ": " + o) };
    if (q.p) item.text = q.p;
    if (q.tbl) item.table = q.tbl;
    list.push(item);
    key[id] = { a: q.a, e: q.e };
  }
  fs.writeFileSync(base + ".questions.json", JSON.stringify({ questions: list }, null, 1));
  fs.writeFileSync(base + ".key.json", JSON.stringify(key, null, 1));
  console.log(list.length + " sample questions written to " + base + ".questions.json");
} else {
  const key = JSON.parse(fs.readFileSync(base + ".key.json", "utf8"));
  const ans = JSON.parse(fs.readFileSync(base + ".answers.json", "utf8"));
  let agree = 0; const diff = [], missing = [], notes = [];
  for (const id in key) {
    const r = ans[id];
    if (!r) { missing.push(id); continue; }
    if (r.a === key[id].a) { agree++; if (r.note) notes.push(id + ": " + r.note); }
    else diff.push(id + ": key " + key[id].a + ", checker " + r.a + (r.note ? " | " + r.note : "") + "\n   key's explanation: " + key[id].e);
  }
  console.log(file + ": " + agree + " of " + Object.keys(key).length + " agree");
  if (missing.length) console.log("not answered: " + missing.join(", "));
  if (diff.length) console.log("DISAGREE:\n" + diff.join("\n"));
  if (notes.length) console.log("doubts on agreed answers:\n" + notes.join("\n"));
}
