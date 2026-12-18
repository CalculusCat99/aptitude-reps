const L = require("./_lib");
const sets = [];

/* ---------- s09: five people, department, city, experience ---------- */
(function () {
  const N = ["Asha", "Bhanu", "Chitra", "Dinesh", "Ela"], D = ["Finance", "HR", "IT", "Marketing", "Sales"], C = ["Chennai", "Delhi", "Kolkata", "Mumbai", "Pune"], Y = [2, 4, 6, 8, 10];
  function* space() {
    const pd = L.perms(D), pc = L.perms(C), py = L.perms(Y);
    for (const d of pd) for (const c of pc) for (const y of py) {
      const s = { dep: L.zip(N, d), city: L.zip(N, c), yr: L.zip(N, y), byDep: {}, byCity: {}, byYr: {} };
      N.forEach((n, i) => { s.byDep[d[i]] = n; s.byCity[c[i]] = n; s.byYr[y[i]] = n; });
      yield s;
    }
  }
  sets.push({
    id: "lg-s09", topic: "Matching Puzzles", space, N,
    show: s => N.map(n => n + ":" + s.dep[n] + "/" + s.city[n] + "/" + s.yr[n]).join("  "),
    intro: "Asha, Bhanu, Chitra, Dinesh and Ela work in five different departments of a company (Finance, HR, IT, Marketing and Sales) and come from five different cities (Chennai, Delhi, Kolkata, Mumbai and Pune). Their work experience is 2, 4, 6, 8 and 10 years, in some order.",
    cs: [
      ["The person from Pune has exactly 4 years more experience than the person in HR.", s => s.yr[s.byCity.Pune] === s.yr[s.byDep.HR] + 4],
      ["Asha, who is not in IT, has less experience than both Chitra and the person from Delhi.", s => s.dep.Asha !== "IT" && s.yr.Asha < s.yr.Chitra && s.city.Asha !== "Delhi" && s.yr.Asha < s.yr[s.byCity.Delhi]],
      ["The person in Marketing comes from Chennai or Kolkata and has more experience than Dinesh.", s => ["Chennai", "Kolkata"].includes(s.city[s.byDep.Marketing]) && s.yr[s.byDep.Marketing] > s.yr.Dinesh],
      ["Bhanu comes from Mumbai and works in neither Finance nor Sales.", s => s.city.Bhanu === "Mumbai" && s.dep.Bhanu !== "Finance" && s.dep.Bhanu !== "Sales"],
      ["The person with 10 years of experience neither works in Finance nor comes from Chennai.", s => s.dep[s.byYr[10]] !== "Finance" && s.city[s.byYr[10]] !== "Chennai"],
      ["Ela has exactly twice as much experience as the person in IT.", s => s.yr.Ela === 2 * s.yr[s.byDep.IT]],
      ["The person in Sales has less experience than the person in Finance.", s => s.yr[s.byDep.Sales] < s.yr[s.byDep.Finance]]
    ],
    cand: [["Sales from Delhi", s => s.city[s.byDep.Sales] === "Delhi"], ["Chitra not Kolkata", s => s.city.Chitra !== "Kolkata"], ["Dinesh more than Bhanu", s => s.yr.Dinesh > s.yr.Bhanu], ["Finance has 6", s => s.yr[s.byDep.Finance] === 6], ["Kolkata > Chennai", s => s.yr[s.byCity.Kolkata] > s.yr[s.byCity.Chennai]], ["Sales<Finance", s => s.yr[s.byDep.Sales] < s.yr[s.byDep.Finance]], ["Dinesh not Pune", s => s.city.Dinesh !== "Pune"], ["Chitra HR", s => s.dep.Chitra === "HR"], ["Delhi person in Finance", s => s.dep[s.byCity.Delhi] === "Finance"]]
  });
})();

/* ---------- s10: six talks over three days, two slots a day ---------- */
(function () {
  const N = ["Farhan", "Gita", "Hemant", "Indu", "Jaya", "Kunal"], T = ["AI", "Biotech", "Climate", "Design", "Energy", "Finance"];
  // slot 0..5: Mon am, Mon pm, Tue am, Tue pm, Wed am, Wed pm
  function* space() {
    for (const a of L.perms(L.range(0, 5))) for (const b of L.perms(T)) {
      const sl = L.zip(N, a), top = L.zip(N, b), ts = {}, at = []; N.forEach(n => { ts[top[n]] = sl[n]; at[sl[n]] = n; });
      yield { sl, top, ts, at };
    }
  }
  const day = x => x >> 1, pm = x => x % 2 === 1;
  sets.push({
    id: "lg-s10", topic: "Matching Puzzles", space, day, pm, N,
    show: s => s.at.map(n => n + "(" + s.top[n] + ")").join(" "),
    intro: "A three-day seminar has six talks: one in the morning and one in the afternoon on each of Monday, Tuesday and Wednesday. The speakers are Farhan, Gita, Hemant, Indu, Jaya and Kunal. Each gives exactly one talk, on a different topic: AI, Biotech, Climate, Design, Energy and Finance.",
    cs: [
      ["Gita speaks on the day after the Climate talk.", s => day(s.sl.Gita) === day(s.ts.Climate) + 1],
      ["The AI talk and the Design talk are on the same day.", s => day(s.ts.AI) === day(s.ts.Design)],
      ["Hemant speaks in an afternoon, on an earlier day than Indu.", s => pm(s.sl.Hemant) && day(s.sl.Hemant) < day(s.sl.Indu)],
      ["The Finance talk is the very next talk after Farhan's.", s => s.ts.Finance === s.sl.Farhan + 1],
      ["Jaya speaks on Monday, and her topic is neither Climate nor Energy.", s => day(s.sl.Jaya) === 0 && s.top.Jaya !== "Climate" && s.top.Jaya !== "Energy"],
      ["The Energy talk is not on Wednesday.", s => day(s.ts.Energy) !== 2],
      ["The Biotech talk and the Design talk are both in the afternoon.", s => pm(s.ts.Biotech) && pm(s.ts.Design)],
      ["Farhan speaks in a morning, and Kunal and Indu speak on different days.", s => !pm(s.sl.Farhan) && day(s.sl.Kunal) !== day(s.sl.Indu)]
    ],
    cand: [["Kunal am", s => !pm(s.sl.Kunal)], ["Kunal, Indu diff days", s => day(s.sl.Kunal) !== day(s.sl.Indu)], ["Biotech pm", s => pm(s.ts.Biotech)], ["Gita not Finance", s => s.top.Gita !== "Finance"], ["Kunal not Biotech", s => s.top.Kunal !== "Biotech"], ["Indu AI or Design", s => ["AI", "Design"].includes(s.top.Indu)], ["Farhan am", s => !pm(s.sl.Farhan)], ["Hemant not AI/Design", s => !["AI", "Design"].includes(s.top.Hemant)], ["Kunal before Gita", s => s.sl.Kunal < s.sl.Gita]]
  });
})();

/* ---------- s11: six students, three teams of two, three languages (two each), ranks ---------- */
(function () {
  const N = ["Pranav", "Qadir", "Rhea", "Sahil", "Tanvi", "Urvi"], TM = ["Alpha", "Beta", "Gamma"], LG = ["Java", "Python", "R"];
  const splits = [...new Set(L.perms([0, 0, 1, 1, 2, 2]).map(a => a.join("")))].map(x => x.split("").map(Number));
  function* space() {
    for (const t of splits) for (const g of splits) for (const r of L.perms(L.range(1, 6))) {
      const s = { team: {}, lang: {}, rank: L.zip(N, r), mate: {}, byRank: [] };
      N.forEach((n, i) => { s.team[n] = TM[t[i]]; s.lang[n] = LG[g[i]]; s.byRank[r[i]] = n; });
      N.forEach(n => s.mate[n] = N.find(m => m !== n && s.team[m] === s.team[n]));
      yield s;
    }
  }
  sets.push({
    id: "lg-s11", topic: "Matching Puzzles", space, N,
    show: s => TM.map(t => t + ": " + N.filter(n => s.team[n] === t).map(n => n + "(" + s.lang[n] + "," + s.rank[n] + ")").join("+")).join("  "),
    intro: "Six students Pranav, Qadir, Rhea, Sahil, Tanvi and Urvi form three project teams, Alpha, Beta and Gamma, of two students each. Each student codes in exactly one of Java, Python and R, and each language is used by exactly two of them. In the last test the six took ranks 1 (best) to 6, with no ties.",
    cs: [
      ["No team has two students who code in the same language.", s => N.every(n => s.lang[n] !== s.lang[s.mate[n]])],
      ["Rhea is in Alpha, and her teammate codes in Java.", s => s.team.Rhea === "Alpha" && s.lang[s.mate.Rhea] === "Java"],
      ["The two students in Beta have consecutive ranks.", s => { const b = N.filter(n => s.team[n] === "Beta"); return Math.abs(s.rank[b[0]] - s.rank[b[1]]) === 1; }],
      ["The student ranked 1 codes in Python and is not in Gamma.", s => s.lang[s.byRank[1]] === "Python" && s.team[s.byRank[1]] !== "Gamma"],
      ["Sahil codes in R and has a better rank than his teammate.", s => s.lang.Sahil === "R" && s.rank.Sahil < s.rank[s.mate.Sahil]],
      ["Urvi is ranked immediately above Tanvi, and they are in different teams.", s => s.rank.Urvi === s.rank.Tanvi - 1 && s.team.Urvi !== s.team.Tanvi],
      ["Pranav and Qadir code in the same language, and Pranav has the worse rank of the two.", s => s.lang.Pranav === s.lang.Qadir && s.rank.Pranav > s.rank.Qadir],
      ["Rhea and Tanvi code in the same language.", s => s.lang.Rhea === s.lang.Tanvi]
    ],
    cand: [["rank6 in Gamma", s => s.team[s.byRank[6]] === "Gamma"], ["Sahil rank 3", s => s.rank.Sahil === 3], ["Rhea better than Sahil", s => s.rank.Rhea < s.rank.Sahil], ["Java ranks sum 7", s => L.sum(N.filter(n => s.lang[n] === "Java").map(n => s.rank[n])) === 7], ["Gamma ranks differ by 3+", s => { const b = N.filter(n => s.team[n] === "Gamma"); return Math.abs(s.rank[b[0]] - s.rank[b[1]]) >= 3; }], ["Qadir not Alpha", s => s.team.Qadir !== "Alpha"], ["Tanvi Python", s => s.lang.Tanvi === "Python"], ["two R coders ranks consecutive", s => { const b = N.filter(n => s.lang[n] === "R"); return Math.abs(s.rank[b[0]] - s.rank[b[1]]) === 1; }], ["rank 6 codes Java", s => s.lang[s.byRank[6]] === "Java"]]
  });
})();

/* ---------- s12: duty roster, five doctors, five days, two a day ---------- */
(function () {
  const N = ["Anand", "Bose", "Chopra", "Desai", "Elias"], DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const pairs = L.combos(N, 2);
  function* space() {
    for (const c of L.product(pairs, pairs, pairs, pairs, pairs)) {
      const days = {}; N.forEach(n => days[n] = []);
      c.forEach((p, d) => p.forEach(n => days[n].push(d)));
      if (N.every(n => days[n].length === 2)) yield { on: c, days };
    }
  }
  const tog = (s, a, b) => s.on.some(p => p.includes(a) && p.includes(b));
  sets.push({
    id: "lg-s12", topic: "Matching Puzzles", space, N, tog,
    show: s => s.on.map((p, d) => DAYS[d] + ":" + p.join("+")).join("  "),
    intro: "A clinic is open from Monday to Friday. Its five doctors Anand, Bose, Chopra, Desai and Elias share the evening duty. Exactly two doctors are on duty each evening, and each doctor is on duty on exactly two evenings of the week.",
    cs: [
      ["No doctor is on duty on two consecutive evenings.", s => N.every(n => s.days[n][1] - s.days[n][0] > 1)],
      ["Anand is on duty on Monday.", s => s.days.Anand[0] === 0],
      ["Chopra and Desai are never on duty together.", s => !tog(s, "Chopra", "Desai")],
      ["Elias's first duty of the week comes later than Bose's first duty.", s => s.days.Elias[0] > s.days.Bose[0]],
      ["There are exactly two evenings between Desai's two duties.", s => s.days.Desai[1] - s.days.Desai[0] === 3]
    ],
    cand: [["Chopra Wed", s => s.days.Chopra.includes(2)], ["Anand+Elias together once", s => tog(s, "Anand", "Elias")], ["Desai not Mon", s => s.days.Desai[0] !== 0], ["Anand, Bose never together", s => !tog(s, "Anand", "Bose")], ["Desai's duties 3 apart", s => s.days.Desai[1] - s.days.Desai[0] === 3], ["Elias Fri", s => s.days.Elias[1] === 4], ["no pair repeats", s => new Set(s.on.map(p => p.join())).size === 5], ["Chopra before Desai first", s => s.days.Chopra[0] < s.days.Desai[0]], ["Anand not Thu", s => !s.days.Anand.includes(3)]]
  });
})();

module.exports = { sets };
