const L = require("./_lib");
const sets = [];
const pat = (s, fs) => fs.map(f => f(s) ? "T" : "F").join("");

/* ---------- s16: truth-teller, liar, alternator ---------- */
(function () {
  const N = ["Ravi", "Sunil", "Tejas"], P = ["doctor", "engineer", "lawyer"];
  function* space() {
    for (const p of L.perms(P)) for (const a of L.perms([1, 2, 3])) for (const t of L.perms(["truth-teller", "liar", "alternator"])) {
      const s = { prof: L.zip(N, p), age: L.zip(N, a), type: L.zip(N, t), is: {} }; N.forEach(n => s.is[s.prof[n]] = n); yield s;   // age 1 = oldest
    }
  }
  const ST = {};
  const ok = (n, fs) => s => { ST[n] = fs; const x = pat(s, fs), t = s.type[n]; return t === "truth-teller" ? x === "TTT" : t === "liar" ? x === "FFF" : (x === "TFT" || x === "FTF"); };
  sets.push({
    id: "lg-s16", topic: "Binary Logic", space, N, ST, pat,
    show: s => N.map(n => n + ":" + s.prof[n] + "/" + s.type[n] + "/age" + s.age[n]).join("  "),
    intro: "Ravi, Sunil and Tejas are a doctor, an engineer and a lawyer, in some order, and no two are of the same age. One of them always tells the truth, one always lies, and one alternates between true and false statements (starting with either). Each makes three statements, in the order given.",
    cs: [
      ["Ravi: 'I am the doctor. Sunil is older than Tejas. Tejas is the engineer.'", ok("Ravi", [s => s.prof.Ravi === "doctor", s => s.age.Sunil < s.age.Tejas, s => s.prof.Tejas === "engineer"])],
      ["Sunil: 'Ravi is the lawyer. I am the oldest of the three. Tejas is the doctor.'", ok("Sunil", [s => s.prof.Ravi === "lawyer", s => s.age.Sunil === 1, s => s.prof.Tejas === "doctor"])],
      ["Tejas: 'Sunil is the engineer. Ravi is the youngest of the three. I am not the lawyer.'", ok("Tejas", [s => s.prof.Sunil === "engineer", s => s.age.Ravi === 3, s => s.prof.Tejas !== "lawyer"])]
    ]
  });
})();

/* ---------- s17: five finishers, two statements each, exactly one true ---------- */
(function () {
  const N = ["Anil", "Bimal", "Charu", "Deepak", "Esha"];
  function* space() { for (const p of L.perms([1, 2, 3, 4, 5])) { const r = L.zip(N, p), by = []; N.forEach(n => by[r[n]] = n); yield { r, by }; } }
  const ST = [];
  const one = fs => { ST.push(fs); return s => pat(s, fs).replace(/F/g, "").length === 1; };
  sets.push({
    id: "lg-s17", topic: "Binary Logic", space, N, ST,
    show: s => s.by.slice(1).join(" > "),
    intro: "Anil, Bimal, Charu, Deepak and Esha ran a 400-metre race at the college sports day and finished 1st to 5th with no ties. Afterwards each of them made two statements. For each person, exactly one of the two statements is true and the other is false.",
    cs: [
      ["Anil: 'Charu finished first. I finished third.'", one([s => s.r.Charu === 1, s => s.r.Anil === 3])],
      ["Bimal: 'Deepak finished second. Anil finished ahead of me.'", one([s => s.r.Deepak === 2, s => s.r.Anil < s.r.Bimal])],
      ["Charu: 'Esha finished last. Bimal finished third.'", one([s => s.r.Esha === 5, s => s.r.Bimal === 3])],
      ["Deepak: 'I finished ahead of Charu. Esha finished second.'", one([s => s.r.Deepak < s.r.Charu, s => s.r.Esha === 2])],
      ["Esha: 'Anil finished fourth. Deepak finished first.'", one([s => s.r.Anil === 4, s => s.r.Deepak === 1])]
    ]
  });
})();

/* ---------- s18: two truthful, two liars, who and when ---------- */
(function () {
  const N = ["Gaurav", "Harsh", "Imran", "Jai"], D = ["Monday", "Tuesday", "Wednesday"];
  function* space() { for (const who of N) for (const day of D) for (const liars of L.combos(N, 2)) yield { who, day, liars }; }
  const ok = (n, fs) => s => pat(s, fs) === (s.liars.includes(n) ? "FF" : "TT");
  sets.push({
    id: "lg-s18", topic: "Binary Logic", space, N,
    show: s => s.who + " on " + s.day + ", liars: " + s.liars.join("+"),
    intro: "One of four office colleagues, Gaurav, Harsh, Imran and Jai, broke the printer on Monday, Tuesday or Wednesday of last week. Two of the four always tell the truth and the other two always lie. Each made two statements.",
    cs: [
      ["Gaurav: 'Harsh broke it. It happened on Tuesday.'", ok("Gaurav", [s => s.who === "Harsh", s => s.day === "Tuesday"])],
      ["Harsh: 'I did not break it. It did not happen on Monday.'", ok("Harsh", [s => s.who !== "Harsh", s => s.day !== "Monday"])],
      ["Imran: 'Neither Gaurav nor I broke it. It happened on Wednesday.'", ok("Imran", [s => s.who !== "Gaurav" && s.who !== "Imran", s => s.day === "Wednesday"])],
      ["Jai: 'I did not break it. Imran is one of the two liars.'", ok("Jai", [s => s.who !== "Jai", s => s.liars.includes("Imran")])]
    ]
  });
})();

module.exports = { sets };
