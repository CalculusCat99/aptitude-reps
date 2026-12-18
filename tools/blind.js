// Independent answer check for written questions.
//   node tools/blind.js export bank-cr.js       writes tools/blind/bank-cr.questions.json (no answers, no explanations)
//   node tools/blind.js grade bank-cr.js        compares tools/blind/bank-cr.answers.json with the answer key
// The answers file is { "question-id": { "a": optionIndex, "note": "optional doubt" }, ... }.
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, ".."), out = path.join(__dirname, "blind");
const [mode, file] = process.argv.slice(2);
global.window = {};
(0, eval)(fs.readFileSync(path.join(dir, "lib.js"), "utf8"));
if (file !== "questions.js") (0, eval)(fs.readFileSync(path.join(dir, "questions.js"), "utf8"));
const skip = new Set(window.QUESTIONS.map(q => q.id));
(0, eval)(fs.readFileSync(path.join(dir, file), "utf8"));
const qs = window.QUESTIONS.filter(q => file === "questions.js" || !skip.has(q.id));
const base = path.join(out, file.replace(/\.js$/, ""));
fs.mkdirSync(out, { recursive: true });
if (mode === "export") {
  const passages = {}, list = [];
  for (const q of qs) {
    const item = { id: q.id, topic: q.t, q: q.q, options: q.o.map((o, i) => i + ": " + o) };
    if (q.p) { const k = passages[q.p] || (passages[q.p] = "P" + (Object.keys(passages).length + 1)); item.passage = k; }
    if (q.tbl) item.table = q.tbl;
    list.push(item);
  }
  const texts = {}; for (const p in passages) texts[passages[p]] = p;
  fs.writeFileSync(base + ".questions.json", JSON.stringify({ passages: texts, questions: list }, null, 1));
  console.log(list.length + " questions written to " + base + ".questions.json");
} else {
  const ans = JSON.parse(fs.readFileSync(base + ".answers.json", "utf8"));
  let agree = 0; const diff = [], missing = [], notes = [];
  for (const q of qs) {
    const r = ans[q.id];
    if (!r) { missing.push(q.id); continue; }
    if (r.a === q.a) agree++; else diff.push(q.id + ": key " + q.a + ", checker " + r.a + (r.note ? " | " + r.note : ""));
    if (r.note && r.a === q.a) notes.push(q.id + ": " + r.note);
  }
  console.log(file + ": " + agree + " of " + qs.length + " agree");
  if (missing.length) console.log("not answered: " + missing.join(", "));
  if (diff.length) console.log("DISAGREE:\n" + diff.join("\n"));
  if (notes.length) console.log("doubts on agreed answers:\n" + notes.join("\n"));
}
