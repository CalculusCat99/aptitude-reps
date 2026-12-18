const L = require("./_lib"), K = L.kin;
const sets = [];
const RULE = " The family has only these members. Each married couple is a husband and a wife, and whenever a member's father or mother is in the family, both parents are, as one of its married couples.";

/* ---------- s23: seven members, professions ---------- */
(function () {
  const N = ["A", "B", "C", "D", "E", "F", "G"], P = ["architect", "banker", "chef", "doctor", "engineer", "lawyer", "teacher"];
  const cs = [
    ["B is the grandmother of G.", s => s.g.B === "F" && K.grandchildren(s, "B").includes("G"), "F"],
    ["E is the daughter-in-law of B.", s => s.g.E === "F" && K.inlawChildren(s, "B").includes("E"), "F"],
    ["D is a sister of E's husband.", s => s.g.D === "F" && s.sp.E && K.sibs(s, s.sp.E).includes("D"), "F"],
    ["F is a brother of G.", s => s.g.F === "M" && K.sibs(s, "G").includes("F"), "F"],
    ["A's only son is the banker.", s => { const so = K.children(s, "A").filter(c => s.g[c] === "M"); return so.length === 1 && s.prof[so[0]] === "banker"; }],
    ["The architect is married to the doctor.", s => s.sp[s.is.architect] === s.is.doctor],
    ["The chef is the mother of the engineer.", s => K.mother(s, s.is.engineer) === s.is.chef],
    ["The teacher is an aunt of the lawyer, and F is not the engineer.", s => s.g[s.is.teacher] === "F" && K.pibs(s, s.is.lawyer).includes(s.is.teacher) && s.prof.F !== "engineer"]
  ];
  function* space() {
    const fam = cs.filter(c => c[2] === "F").map(c => c[1]), perms = L.perms(P);
    for (const f of L.families(N, 2, 3)) { if (!fam.every(p => p(f))) continue; for (const p of perms) { const s = Object.assign({}, f, { prof: L.zip(N, p), is: {} }); N.forEach(n => s.is[s.prof[n]] = n); yield s; } }
  }
  sets.push({
    id: "lg-s23", topic: "Blood Relations", space, cs, N,
    show: s => N.map(n => n + ":" + s.g[n] + s.gen[n] + (s.sp[n] ? "~" + s.sp[n] : "") + (s.par[n] ? "<" + s.par[n].join("") : "") + ":" + s.prof[n]).join("  "),
    intro: "A family of seven, A, B, C, D, E, F and G, spans three generations and has exactly two married couples. The seven are an architect, a banker, a chef, a doctor, an engineer, a lawyer and a teacher, in some order." + RULE
  });
})();

/* ---------- s24: eight members, ages ---------- */
(function () {
  const N = ["P", "Q", "R", "S", "T", "U", "V", "W"];
  const older = (s, a, b) => s.age[a] < s.age[b];   // age rank 1 = oldest
  const cs = [
    ["T is R's wife, and U is S's husband.", s => s.sp.T === "R" && s.g.T === "F" && s.sp.U === "S" && s.g.U === "M", "E"],
    ["R is P's son.", s => s.g.R === "M" && K.parents(s, "R").includes("P"), "F"],
    ["Q is a grandmother of both V and W, who are cousins of each other.", s => s.g.Q === "F" && K.grandchildren(s, "Q").includes("V") && K.grandchildren(s, "Q").includes("W") && K.cousins(s, "V").includes("W"), "F"],
    ["V is a niece of U, and W is a nephew of T.", s => s.g.V === "F" && K.pibs(s, "V").includes("U") && s.g.W === "M" && K.pibs(s, "W").includes("T"), "F"],
    ["Every parent is older than his or her children, and every husband is older than his wife.", s => N.every(x => K.parents(s, x).every(p => older(s, p, x)) && (s.g[x] !== "M" || !s.sp[x] || older(s, x, s.sp[x])))],
    ["U is older than R, and V is older than W.", s => older(s, "U", "R") && older(s, "V", "W")],
    ["Q is the second oldest member of the family.", s => s.age.Q === 2],
    ["T is older than exactly three other members.", s => s.age.T === 5]
  ];
  function* space() {
    const early = cs.filter(c => c[2] === "E").map(c => c[1]), fam = cs.filter(c => c[2] === "F").map(c => c[1]), perms = L.perms(L.range(1, 8));
    for (const f of L.families(N, 3, 3, early)) { if (!fam.every(p => p(f))) continue; for (const p of perms) { const s = Object.assign({}, f, { age: L.zip(N, p) }); s.order = N.slice().sort((a, b) => s.age[a] - s.age[b]); yield s; } }
  }
  sets.push({
    id: "lg-s24", topic: "Blood Relations", space, cs, N, older,
    show: s => N.map(n => n + ":" + s.g[n] + s.gen[n] + (s.sp[n] ? "~" + s.sp[n] : "") + (s.par[n] ? "<" + s.par[n].join("") : "")).join(" ") + "  ages " + s.order.join(">"),
    intro: "A family of eight, P, Q, R, S, T, U, V and W, spans three generations and has exactly three married couples. No two members are of the same age." + RULE
  });
})();

/* ---------- s25: seven members with known genders, three games ---------- */
(function () {
  const N = ["Mohan", "Naresh", "Omkar", "Pavan", "Rekha", "Sudha", "Tulsi"], FG = { Mohan: "M", Naresh: "M", Omkar: "M", Pavan: "M", Rekha: "F", Sudha: "F", Tulsi: "F" };
  const games = [...new Set(L.perms(["chess", "chess", "chess", "carrom", "carrom", "tennis", "tennis"]).map(a => a.join()))].map(x => x.split(","));
  const cs = [
    ["Rekha is the mother-in-law of Tulsi.", s => K.inlawParents(s, "Tulsi").includes("Rekha"), "F"],
    ["Sudha is unmarried and is an aunt of Pavan.", s => !s.sp.Sudha && K.pibs(s, "Pavan").includes("Sudha"), "F"],
    ["Omkar is a grandson of Mohan.", s => K.grandchildren(s, "Mohan").includes("Omkar"), "F"],
    ["No one plays the same game as his or her spouse.", s => N.every(x => !s.sp[x] || s.game[x] !== s.game[s.sp[x]])],
    ["Sudha plays a different game from each of her brothers and sisters.", s => K.sibs(s, "Sudha").every(x => s.game[x] !== s.game.Sudha)],
    ["Exactly one of the three chess players is a woman.", s => L.count(N, x => s.game[x] === "chess" && s.g[x] === "F") === 1],
    ["Each of the two grandparents plays the same game as exactly one of the grandchildren.", s => ["Mohan", "Rekha"].every(gp => K.grandchildren(s, gp).length > 0 && L.count(K.grandchildren(s, gp), c => s.game[c] === s.game[gp]) === 1)]
  ];
  function* space() {
    const fam = cs.filter(c => c[2] === "F").map(c => c[1]);
    for (const f of L.families(N, 2, 3, [], FG)) { if (!fam.every(p => p(f))) continue; for (const p of games) { const s = Object.assign({}, f, { game: L.zip(N, p) }); yield s; } }
  }
  const sameAsParent = (s, x) => K.parents(s, x).some(p => s.game[p] === s.game[x]);
  sets.push({
    id: "lg-s25", topic: "Blood Relations", space, cs, N, sameAsParent,
    show: s => N.map(n => n.slice(0, 2) + (s.sp[n] ? "~" + s.sp[n].slice(0, 2) : "") + (s.par[n] ? "<" + s.par[n].map(x => x.slice(0, 2)).join("") : "") + ":" + s.game[n]).join("  "),
    intro: "A family of seven spans three generations and has exactly two married couples. Its men are Mohan, Naresh, Omkar and Pavan, and its women are Rekha, Sudha and Tulsi. Each member plays exactly one game: three play chess, two play carrom and two play tennis." + RULE,
    cand: [["grandparents each share game with exactly one grandchild", s => ["Mohan", "Rekha"].every(gp => L.count(K.grandchildren(s, gp), c => s.game[c] === s.game[gp]) === 1)], ["no child plays same as father", s => N.every(x => !s.par[x] || s.game[x] !== s.game[s.par[x][0]])], ["Omkar, Pavan differ", s => s.game.Omkar !== s.game.Pavan], ["Tulsi same as father-in-law", s => s.game.Tulsi === s.game.Mohan], ["Omkar same as mother", s => s.par.Omkar && s.game.Omkar === s.game[s.par.Omkar[1]]], ["Pavan same game as aunt", s => s.game.Pavan === s.game.Sudha], ["exactly one child shares a parent's game", s => L.count(N, x => sameAsParent(s, x)) === 1], ["Mohan chess", s => s.game.Mohan === "chess"], ["Rekha not chess", s => s.game.Rekha !== "chess"]]
  });
})();

module.exports = { sets };
