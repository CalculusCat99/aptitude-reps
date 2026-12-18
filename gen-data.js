// Generators for Data & Logic: data interpretation tables, Venn caselets, tournaments,
// ranking, cubes, clocks and two-part analysis. Every answer is computed in code.
(function () {
  "use strict";
  var G = window.G, ri = G.ri, pick = G.pick, n = G.n;
  var SEC = "Data & Logic", DI = "Data Interpretation";

  var COMP = ["Arvee", "Bharati", "Cauvery", "Deccan", "Everest", "Falcon", "Ganga", "Himadri", "Indus", "Jyoti", "Konark", "Lotus", "Malwa", "Nilgiri"];
  var CITY = ["Agra", "Bhopal", "Coimbatore", "Indore", "Jaipur", "Kanpur", "Kochi", "Lucknow", "Mysuru", "Nagpur", "Patna", "Pune", "Ranchi", "Surat", "Vadodara"];
  var STATE = ["Assam", "Bihar", "Goa", "Gujarat", "Haryana", "Kerala", "Odisha", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana"];
  var SITE = ["Bazaari", "Chalo", "Dukaan", "Kharido", "Mela", "Nukkad", "Saman", "Thela", "Haat", "Zaroor"];
  var MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var GIRLS = ["Anu", "Charu", "Esha", "Gauri", "Isha", "Kavya", "Meera", "Priya", "Sana", "Uma", "Zoya"];
  var BOYS = ["Bharat", "Dev", "Farid", "Hari", "Jatin", "Lalit", "Nikhil", "Ojas", "Rohan", "Tarun", "Varun"];

  function sum(a) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s; }
  function imax(a) { var k = 0; for (var i = 1; i < a.length; i++) if (a[i] > a[k]) k = i; return k; }
  function imin(a) { var k = 0; for (var i = 1; i < a.length; i++) if (a[i] < a[k]) k = i; return k; }
  function desc(a) { return a.slice().sort(function (x, y) { return y - x; }); }
  function asc(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  function r1(x) { return G.round(x, 1); }
  function f1(x) { return n(r1(x)); }
  function cap1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function yr() { return ri(2013, 2023); }
  function ord(k) { var t = k % 100, u = k % 10; return k + (t >= 11 && t <= 13 ? "th" : u === 1 ? "st" : u === 2 ? "nd" : u === 3 ? "rd" : "th"); }
  function tb(cap, h, rows) {
    return { cap: cap, h: h, r: rows.map(function (r) { return r.map(function (c) { return typeof c === "number" ? n(c) : String(c); }); }) };
  }
  // Four of the row names as options, in table order, always including the answer.
  function nameOpts(names, ans, prefs) {
    var set = [ans];
    prefs.concat(G.shuffle(names.map(function (_, i) { return i; }))).forEach(function (i) { if (set.length < 4 && set.indexOf(i) < 0) set.push(i); });
    set.sort(function (a, b) { return a - b; });
    return { o: set.map(function (i) { return names[i]; }), a: set.indexOf(ans) };
  }
  // k parts, each at least min, adding up to total.
  function comp(total, k, min) {
    var rest = total - k * min, cuts = [], parts = [], prev = 0;
    for (var i = 0; i < k - 1; i++) cuts.push(ri(0, rest));
    cuts.sort(function (a, b) { return a - b; }); cuts.push(rest);
    cuts.forEach(function (c) { parts.push(min + c - prev); prev = c; });
    return parts;
  }
  // A copy of a list of shares with a few points moved between heads (still the same total).
  function drift(a, lo) {
    var b = a.slice(), t, i, j, d;
    for (t = 0; t < 4; t++) { i = ri(0, b.length - 1); j = ri(0, b.length - 1); d = ri(2, 8); if (i !== j && b[i] - d >= lo) { b[i] -= d; b[j] += d; } }
    return b;
  }
  function ranks(a) { return a.map(function (v) { return a.filter(function (w) { return w > v; }).length + 1; }); }
  function spaced(k, lo, hi, gap) {
    for (var t = 0; t < 300; t++) {
      var a = [], ok = true, i;
      for (i = 0; i < k; i++) a.push(ri(lo, hi));
      var s = asc(a);
      for (i = 1; i < k; i++) if (s[i] - s[i - 1] < gap) ok = false;
      if (ok) return a;
    }
    return null;
  }
  // f returns a question, or null to try again with new numbers.
  function gen(id, t, x, d, f, k) {
    var def = { id: "dl." + id, s: SEC, t: t, x: x, d: d, make: function () { for (var i = 0; i < 50000; i++) { var r = f(); if (r) return r; } throw new Error("no valid instance"); } };
    if (k) def.k = k;
    G.gen(def);
  }

  /* ================= Data Interpretation ================= */

  gen("di.growth", DI, "GC", 2, function () {
    var c = pick([
      { pool: COMP, ent: "company", what: "sales", cap: "Sales of five companies (₹ crore)" },
      { pool: CITY, ent: "city", what: "metro ridership", cap: "Average daily metro ridership in five cities (thousand trips)" },
      { pool: STATE, ent: "state", what: "exports", cap: "Exports of five states (₹ hundred crore)" },
      { pool: CITY, ent: "plant", what: "cement output", cap: "Cement output of five plants (thousand tonnes)" }
    ]);
    var names = G.sample(c.pool, 5).sort(), y = yr(), from = pick([0, 1]);
    var v = names.map(function () { var a = ri(8, 90) * 5, b = Math.round(a * (100 + ri(5, 75)) / 100), m = Math.round(a + (b - a) * ri(-20, 120) / 100); return [a, m, b]; });
    var g = v.map(function (r) { return (r[2] - r[from]) / r[from] * 100; }), ab = v.map(function (r) { return r[2] - r[from]; });
    if (ab.some(function (x) { return x <= 0; })) return null;
    var best = imax(g), s = desc(g), big = imax(ab), sa = desc(ab);
    if (s[0] - s[1] < 4 || big === best || sa[0] === sa[1]) return null;
    var op = nameOpts(names, best, [big, imax(v.map(function (r) { return r[2]; })), g.indexOf(s[1])]);
    return {
      tbl: tb(c.cap, [cap1(c.ent), String(y), String(y + 1), String(y + 2)], names.map(function (nm, i) { return [nm].concat(v[i]); })),
      q: "Which " + c.ent + " recorded the highest percentage growth in " + c.what + " from " + (y + from) + " to " + (y + 2) + "?",
      o: op.o, a: op.a,
      e: "Growth from " + (y + from) + " to " + (y + 2) + ": " + names.map(function (nm, i) { return nm + " " + n(v[i][from]) + " to " + n(v[i][2]) + " is " + f1(g[i]) + "%"; }).join("; ") + ". " + names[best] + " is highest. " + names[big] + " has the largest absolute rise (" + n(ab[big]) + ") but on a much bigger base, which is the trap."
    };
  });

  gen("di.qshare", DI, "GC", 3, function () {
    var y = yr();
    var c = pick([
      { pool: COMP, ent: "Company", ents: "companies", what: "sales", cap: "Quarterly sales of five companies in " + y + " (₹ crore)" },
      { pool: SITE, ent: "Website", ents: "websites", what: "visits", cap: "Quarterly visits to five shopping websites in " + y + " (lakh)" },
      { pool: CITY, ent: "Depot", ents: "bus depots", what: "ticket revenue", cap: "Quarterly ticket revenue of five bus depots in " + y + " (₹ lakh)" }
    ]);
    var names = G.sample(c.pool, 5).sort(), cols = ["Q1", "Q2", "Q3", "Q4"], R = ri(0, 4), hi = pick([true, false]);
    var v = names.map(function () { return cols.map(function () { return ri(20, 160); }); });
    var tot = cols.map(function (_, j) { return sum(v.map(function (r) { return r[j]; })); });
    var sh = cols.map(function (_, j) { return v[R][j] / tot[j] * 100; });
    var s = hi ? desc(sh) : asc(sh), best = hi ? imax(sh) : imin(sh), raw = hi ? imax(v[R]) : imin(v[R]);
    if (Math.abs(s[0] - s[1]) < 1.5 || raw === best) return null;
    return {
      tbl: tb(c.cap, [c.ent].concat(cols), names.map(function (nm, i) { return [nm].concat(v[i]); })),
      q: "In which quarter of " + y + " was " + names[R] + "'s share of the combined " + c.what + " of the five " + c.ents + " the " + (hi ? "highest" : "lowest") + "?",
      o: cols, a: best,
      e: "Column totals: " + cols.map(function (q, j) { return q + " " + n(tot[j]); }).join(", ") + ". " + names[R] + "'s share: " + cols.map(function (q, j) { return q + " " + n(v[R][j]) + "/" + n(tot[j]) + " = " + f1(sh[j]) + "%"; }).join("; ") + ". The " + (hi ? "highest" : "lowest") + " share is in " + cols[best] + ", although its own figure is " + (hi ? "largest" : "smallest") + " in " + cols[raw] + ". Share depends on the column total too."
    };
  });

  gen("di.ppshare", DI, "GC", 2, function () {
    var c = pick([
      { cap: "Budget of a city corporation by head (₹ crore)", what: "budget", heads: ["Roads", "Water supply", "Health", "Education", "Sanitation", "Parks", "Street lighting", "Housing"] },
      { cap: "Annual spending of a company by head (₹ lakh)", what: "spending", heads: ["Marketing", "Research", "Salaries", "Logistics", "IT", "Training", "Rent", "Travel"] }
    ]);
    var heads = G.sample(c.heads, 5), y = yr(), k = pick([0, 1]) ? pick([[3, 4], [4, 5], [2, 3], [7, 10]]) : pick([[6, 5], [5, 4], [7, 5], [3, 2], [8, 5]]);
    var T1 = pick([400, 500, 600, 800, 1000, 1200]), T2 = T1 * k[0] / k[1];
    if (T2 % 100 !== 0) return null;
    var s1 = comp(100, 5, 8), s2 = drift(s1, 6), X = ri(0, 4);
    var v1 = s1.map(function (s) { return s * T1 / 100; }), v2 = s2.map(function (s) { return s * T2 / 100; });
    var d = s2[X] - s1[X], dv = v2[X] - v1[X];
    if (Math.abs(d) < 2 || dv === 0 || (d > 0) === (dv > 0)) return null;
    var w = function (up, mag) { return "It " + (up ? "rose" : "fell") + " by " + f1(mag) + " percentage points"; };
    var ad = Math.abs(d), pv = Math.abs(dv) / v1[X] * 100;
    return {
      tbl: tb(c.cap, ["Head", String(y), String(y + 1)], heads.map(function (h, i) { return [h, v1[i], v2[i]]; })),
      q: "How did the share of " + heads[X] + " in the total " + c.what + " change from " + y + " to " + (y + 1) + "?",
      ans: w(d > 0, ad),
      wrong: [w(d < 0, ad), w(dv > 0, pv), w(d > 0, ad / s1[X] * 100), w(T2 > T1, Math.abs(T2 - T1) / T1 * 100), w(d > 0, ad + 2), w(d < 0, ad + 1)],
      e: "Totals: " + n(T1) + " in " + y + " and " + n(T2) + " in " + (y + 1) + ". Share of " + heads[X] + ": " + n(v1[X]) + "/" + n(T1) + " = " + s1[X] + "% and " + n(v2[X]) + "/" + n(T2) + " = " + s2[X] + "%. So the share " + (d > 0 ? "rose" : "fell") + " by " + ad + " percentage points, even though the amount itself " + (dv > 0 ? "rose" : "fell") + " by " + f1(pv) + "%. The amount and the share moved in opposite directions because the total changed faster."
    };
  });

  gen("di.ratio", DI, "GC", 3, function () {
    var y = yr(), org = pick(COMP);
    var c = pick([
      { cap: "Employees of " + org + " Ltd by department, " + y, h: ["Department", "Men", "Women"], rows: ["Sales", "Finance", "Operations", "Design", "Support", "Legal", "Research", "Purchase"], ent: "department", rat: "ratio of women to men", pre: "At " + org + " Ltd in " + y },
      { cap: "Customers of " + org + " Bank by region, " + y + " (thousand)", h: ["Region", "Urban", "Rural"], rows: ["North", "South", "East", "West", "Central", "North-East"], ent: "region", rat: "ratio of rural to urban customers", pre: "For " + org + " Bank in " + y },
      { cap: "Cargo handled at five ports of " + org + " Shipping, " + y + " (lakh tonnes)", h: ["Port", "Imports", "Exports"], rows: ["Kandla", "Paradip", "Haldia", "Tuticorin", "Mormugao", "Ennore", "Mangaluru"], ent: "port", rat: "ratio of exports to imports", pre: "For " + org + " Shipping in " + y }
    ]);
    var names = G.sample(c.rows, 5);
    var a = names.map(function () { return ri(12, 90) * 10; }), b = a.map(function (x) { return Math.max(20, Math.round(x * ri(30, 160) / 1000) * 10); });
    var R = sum(b) / sum(a), r = a.map(function (x, i) { return b[i] / x; }), df = r.map(function (x) { return Math.abs(x - R); });
    var best = imin(df), s = asc(df);
    if (s[0] > 0.5 * s[1] || s[1] - s[0] < 0.05 || s[0] < 0.005) return null;
    var S = sum(b) / (sum(a) + sum(b)), df2 = a.map(function (x, i) { return Math.abs(b[i] / (x + b[i]) - S); });
    if (imin(df2) !== best || asc(df2)[0] > 0.6 * asc(df2)[1]) return null;
    var op = nameOpts(names, best, [df.indexOf(s[1]), df.indexOf(s[2])]);
    return {
      tbl: tb(c.cap, c.h, names.map(function (nm, i) { return [nm, a[i], b[i]]; })),
      q: c.pre + ", in which " + c.ent + " is the " + c.rat + " closest to the same ratio for all five " + c.ent + "s taken together?",
      o: op.o, a: op.a,
      e: "All five together: " + n(sum(b)) + "/" + n(sum(a)) + " = " + n(G.round(R, 2)) + ". By " + c.ent + ": " + names.map(function (nm, i) { return nm + " " + n(b[i]) + "/" + n(a[i]) + " = " + n(G.round(r[i], 2)); }).join("; ") + ". " + names[best] + " is closest. Find the overall ratio from the two column totals, not by averaging the five ratios."
    };
  });

  gen("di.meanmed", DI, "GC", 2, function () {
    var names = G.names(5).sort(), subs = G.sample(["Physics", "Chemistry", "Maths", "English", "Biology", "Economics", "History"], 4);
    var m = names.map(function () { return subs.map(function () { return ri(35, 98); }); });
    var k = pick([2, 2, 3, 4]), idx = G.sample([0, 1, 2, 3], k).sort();
    var cs = m.map(function (r) { return sum(idx.map(function (j) { return r[j]; })); });
    var tot = sum(cs), srt = asc(cs);
    if (tot % 5 !== 0 || new Set(cs).size < 5) return null;
    var mean = tot / 5, med = srt[2], d = Math.abs(mean - med), d2 = Math.abs(mean - cs[2]);
    if (d < 2) return null;
    var lab = k === 4 ? "all four subjects" : idx.map(function (j) { return subs[j]; }).join(k === 2 ? " and " : ", ").replace(/, ([^,]*)$/, " and $1");
    var w = function (meanHi, x) { return "The " + (meanHi ? "mean" : "median") + " is higher by " + n(x); };
    var alt = d2 !== d && d2 > 0 ? d2 : d + 3;
    return {
      tbl: tb("Marks out of 100 in a term test", ["Student"].concat(subs), names.map(function (nm, i) { return [nm].concat(m[i]); })),
      q: "Take each student's combined score in " + lab + ". How does the mean of the five combined scores compare with their median?",
      ans: w(mean > med, d),
      wrong: [w(mean < med, d), w(mean > med, alt), w(mean < med, alt), w(mean > med, d + 2), w(mean < med, d + 1)],
      e: "Combined scores: " + names.map(function (nm, i) { return nm + " " + cs[i]; }).join(", ") + ". In order: " + srt.join(", ") + ", so the median is " + med + ". Mean = " + tot + "/5 = " + mean + ". The " + (mean > med ? "mean" : "median") + " is higher by " + d + ". Sort before picking the middle value: the third row of the table is not the median."
    };
  });

  gen("di.twocond", DI, "GC", 2, function () {
    var y = yr(), names = G.sample(CITY, 6).sort(), rows, m1, m2, ok1, ok2, t1, t2, cap, h, q, l1, l2;
    if (pick([0, 1])) {
      t1 = pick([30, 35, 40, 45, 50]); t2 = pick([6, 8, 10]);
      rows = names.map(function () { var beds = ri(8, 45) * 10, doc = Math.max(4, Math.round(beds * 10 / ri(40, 130))), adm = Math.round(beds * ri(22, 65) / 10) * 10; return [beds, doc, adm]; });
      m1 = rows.map(function (r) { return r[2] / r[0]; }); m2 = rows.map(function (r) { return r[0] / r[1]; });
      ok1 = function (x) { return x > t1; }; ok2 = function (x) { return x < t2; };
      cap = "Six district hospitals (named by town), " + y; h = ["Hospital", "Beds", "Doctors", "Admissions"];
      q = "In " + y + ", how many of the six hospitals had more than " + t1 + " admissions per bed and also fewer than " + t2 + " beds per doctor?";
      l1 = " admissions per bed"; l2 = " beds per doctor";
    } else {
      t1 = pick([25, 30, 35, 40]); t2 = pick([70, 75, 80, 85]);
      rows = names.map(function () { var st = ri(24, 120) * 10, te = Math.max(5, Math.round(st * 10 / ri(180, 460))), ps = Math.round(st * ri(55, 96) / 100); return [st, te, ps]; });
      m1 = rows.map(function (r) { return r[0] / r[1]; }); m2 = rows.map(function (r) { return r[2] / r[0] * 100; });
      ok1 = function (x) { return x < t1; }; ok2 = function (x) { return x > t2; };
      cap = "Class 10 board results of six schools (named by town), " + y; h = ["School", "Students", "Teachers", "Passed"];
      q = "In " + y + ", how many of the six schools had fewer than " + t1 + " students per teacher and also a pass percentage above " + t2 + "?";
      l1 = " students per teacher"; l2 = "% passed";
    }
    if (m1.some(function (x) { return Math.abs(x - t1) / t1 < 0.06; }) || m2.some(function (x) { return Math.abs(x - t2) / t2 < 0.05; })) return null;
    var a1 = m1.map(ok1), a2 = m2.map(ok2), c1 = a1.filter(Boolean).length, c2 = a2.filter(Boolean).length;
    var both = a1.filter(function (x, i) { return x && a2[i]; }).length;
    if (both < 1 || both > 4 || both === c1 || both === c2 || both === 1 && pick([0, 1])) return null;
    return {
      tbl: tb(cap, h, names.map(function (nm, i) { return [nm].concat(rows[i]); })),
      q: q, ans: String(both),
      wrong: [String(c1), String(c2), String(c1 + c2 - both), String(both + 1), String(both - 1), String(both + 2)],
      e: names.map(function (nm, i) { return nm + ": " + f1(m1[i]) + l1 + ", " + f1(m2[i]) + l2 + (a1[i] && a2[i] ? " (both)" : ""); }).join("; ") + ". " + c1 + " meet the first condition and " + c2 + " meet the second, but only " + both + " meet both."
    };
  });

  gen("di.perunit", DI, "GC", 2, function () {
    var y = yr(), org = pick(COMP);
    var c = pick([
      { cap: "Five stores of " + org + " Retail, " + y, h: ["Store", "Revenue (₹ lakh)", "Employees", "Floor area (sq m)"], ents: "stores", per: "revenue per employee", d: [8, 60, 1], r: [60, 260], x: [20, 90, 10] },
      { cap: "Five farms of " + org + " Agro, " + y, h: ["Farm", "Wheat output (tonnes)", "Area (hectares)", "Workers"], ents: "farms", per: "output per hectare", d: [20, 150, 1], r: [20, 56], x: [6, 40, 1] },
      { cap: "Five plants of " + org + " Motors, " + y, h: ["Plant", "Cars made", "Workers", "Robots"], ents: "plants", per: "number of cars made per worker", d: [10, 90, 10], r: [40, 150], x: [5, 60, 1] }
    ]);
    var names = G.sample(CITY, 5).sort();
    var den = names.map(function () { return ri(c.d[0], c.d[1]) * c.d[2]; }), num = den.map(function (x) { return Math.round(x * ri(c.r[0], c.r[1]) / 10); });
    var per = num.map(function (x, i) { return x / den[i]; }), all = sum(num) / sum(den), simple = sum(per) / 5;
    if (per.some(function (x) { return Math.abs(x - all) / all < 0.04; })) return null;
    var cnt = per.filter(function (x) { return x > all; }).length, cntS = per.filter(function (x) { return x > simple; }).length;
    if (cnt === cntS || cnt < 1 || cnt > 4) return null;
    return {
      tbl: tb(c.cap, c.h, names.map(function (nm, i) { return [nm, num[i], den[i], ri(c.x[0], c.x[1]) * c.x[2]]; })),
      q: "For how many of the five " + c.ents + " of " + org + " in " + y + " is the " + c.per + " higher than the " + c.per + " for the five " + c.ents + " taken together?",
      ans: String(cnt),
      wrong: [String(cntS), String(cnt + 1), String(cnt - 1), String(cnt + 2), String(cnt - 2)].filter(function (s) { return +s >= 0 && +s <= 5; }),
      e: "Taken together: " + n(sum(num)) + " ÷ " + n(sum(den)) + " = " + n(G.round(all, 2)) + ". Individually: " + names.map(function (nm, i) { return nm + " " + n(G.round(per[i], 2)); }).join(", ") + ". " + cnt + " of these are above " + n(G.round(all, 2)) + ". Averaging the five ratios gives " + n(G.round(simple, 2)) + ", the wrong benchmark, and a count of " + cntS + "."
    };
  });

  gen("di.rank", DI, "GC", 3, function () {
    var y = yr(), ind = pick(["paint", "cement", "pharma", "textile", "steel", "software"]), up = pick([true, false]);
    var names = G.sample(COMP, 6).sort(), p1 = spaced(6, 8, 130, 4), p2 = spaced(6, 8, 130, 4);
    if (!p1 || !p2) return null;
    var k1 = ranks(p1), k2 = ranks(p2), mv = k1.map(function (r, i) { return up ? r - k2[i] : k2[i] - r; });
    var best = imax(mv), s = desc(mv);
    if (s[0] < 2 || s[0] === s[1]) return null;
    var rev1 = p1.map(function () { return ri(15, 90) * 10; }), rev2 = rev1.map(function (r) { return Math.round(r * ri(85, 135) / 1000) * 10; });
    var rows = names.map(function (nm, i) { return [nm, rev1[i], rev1[i] - p1[i], rev2[i], rev2[i] - p2[i]]; });
    if (rows.some(function (r) { return r[2] <= 0 || r[4] <= 0; })) return null;
    var dp = p2.map(function (p, i) { return up ? p - p1[i] : p1[i] - p; });
    var op = nameOpts(names, best, [imax(dp), mv.indexOf(s[1]), up ? imax(p2) : imin(p2)]);
    return {
      tbl: tb("Six " + ind + " companies (₹ crore)", ["Company", "Revenue " + y, "Cost " + y, "Revenue " + (y + 1), "Cost " + (y + 1)], rows),
      q: "Rank the six " + ind + " companies by profit (revenue − cost) in each year, rank 1 being the highest profit. Which company " + (up ? "moved up" : "slipped") + " the most places from " + y + " to " + (y + 1) + "?",
      o: op.o, a: op.a,
      e: "Profit and rank, " + y + " then " + (y + 1) + ": " + names.map(function (nm, i) { return nm + " " + p1[i] + " (" + k1[i] + ") then " + p2[i] + " (" + k2[i] + ")"; }).join("; ") + ". " + names[best] + " goes from rank " + k1[best] + " to rank " + k2[best] + ", a move of " + s[0] + " places, more than any other. Compare ranks, not the size of the change in profit."
    };
  });

  gen("di.target", DI, "GC", 2, function () {
    var y = yr(), names = G.sample(CITY, 5).sort(), X = ri(0, 4), useAvg = pick([true, false]), p = pick([20, 25, 30, 40, 50, 60, 75]);
    var rows = names.map(function () { var a = ri(10, 60) * 10, b = ri(10, 60) * 10, c = ri(10, 60) * 10; return [a, b, c, a + b + c + Math.round(c * ri(90, 160) / 1000) * 10]; });
    var q1 = ri(10, 60) * 10, q2 = ri(10, 60) * 10, q3, base;
    if (useAvg) { base = ri(12, 50) * 10; q3 = 3 * base - q1 - q2; if (q3 < 100 || q3 > 700) return null; }
    else { q3 = ri(8, 35) * 20; base = q3; }
    var need = base * (100 + p) / 100;
    if (!G.isInt(need)) return null;
    var target = q1 + q2 + q3 + need, avg = (q1 + q2 + q3) / 3, other = useAvg ? q3 : avg;
    rows[X] = [q1, q2, q3, target];
    var pc = function (x) { return f1(x) + "%"; };
    if (Math.abs((need - other) / other * 100 - p) < 3) return null;
    return {
      tbl: tb("Sales of five branches in " + y + " (₹ lakh)", ["Branch", "Q1", "Q2", "Q3", "Annual target"], names.map(function (nm, i) { return [nm].concat(rows[i]); })),
      q: "To meet its annual target for " + y + " exactly, the " + names[X] + " branch's Q4 sales must exceed " + (useAvg ? "its average sales of the first three quarters" : "its Q3 sales") + " by what percent?",
      ans: pc(p),
      wrong: [(need - other) / other * 100, (need - base) / need * 100, need / target * 100, (target / 4 - base) / base * 100, p + 10, p - 5, p + 15].filter(function (v) { return v > 1; }).map(pc),
      e: "First three quarters: " + n(q1) + " + " + n(q2) + " + " + n(q3) + " = " + n(q1 + q2 + q3) + ". Needed in Q4: " + n(target) + " − " + n(q1 + q2 + q3) + " = " + n(need) + ". " + (useAvg ? "Average of the three quarters = " + n(base) : "Q3 sales = " + n(base)) + ", so the excess is " + n(need - base) + "/" + n(base) + " = " + p + "%. The base is the figure being exceeded, not the Q4 figure."
    };
  });

  gen("di.true", DI, "GC", 3, function () {
    var names = G.sample(SITE, 5).sort(), mon = pick(MONTH), y = yr(), K = {};
    var vis = names.map(function () { return ri(4, 40) * 10; });
    var su = vis.map(function (v) { return Math.round(v * ri(20, 90) / 100) * 100; });
    var pay = su.map(function (s) { return Math.round(s * ri(10, 45) / 1000) * 10; });
    if (new Set(vis).size < 5 || new Set(pay).size < 5 || new Set(su).size < 5) return null;
    var rate = su.map(function (s, i) { return s / (vis[i] * 10); }), conv = pay.map(function (p, i) { return p / su[i] * 100; }), ppv = pay.map(function (p, i) { return p / vis[i]; });
    var s, i, j;
    // A: highest sign-up rate
    s = desc(rate);
    if (s[0] >= 1.08 * s[1]) {
      var top = imax(rate), alt = imax(su);
      if (alt === top) alt = rate.indexOf(s[1]);
      K.A = {
        t: { s: names[top] + " has the highest sign-up rate (sign-ups per visit).", w: names[top] + " has the highest sign-up rate, " + f1(rate[top]) + "% (next is " + f1(s[1]) + "%)." },
        f: { s: names[alt] + " has the highest sign-up rate (sign-ups per visit).", w: "The highest sign-up rate is " + names[top] + "'s (" + f1(rate[top]) + "%), not " + names[alt] + "'s (" + f1(rate[alt]) + "%)." }
      };
    }
    // B: share of sign-ups from two sites
    var two = G.sample([0, 1, 2, 3, 4], 2), sh = (su[two[0]] + su[two[1]]) / sum(su) * 100;
    var wB = names[two[0]] + " and " + names[two[1]] + " have " + n(su[two[0]] + su[two[1]]) + " of the " + n(sum(su)) + " sign-ups, which is " + f1(sh) + "%.";
    var sB = function (t) { return names[two[0]] + " and " + names[two[1]] + " together account for more than " + t + "% of all sign-ups."; };
    K.B = { t: { s: sB(Math.floor((sh - 2.5) / 5) * 5), w: wB }, f: { s: sB(Math.ceil((sh + 2.5) / 5) * 5), w: wB } };
    // C: conversion of sign-ups into paying users
    var prs = [];
    for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) if (i !== j && conv[i] >= 1.12 * conv[j] && pay[i] < pay[j]) prs.push([i, j]);
    if (prs.length) {
      var pr = pick(prs), wC = names[pr[0]] + " converts " + n(pay[pr[0]]) + "/" + n(su[pr[0]]) + " = " + f1(conv[pr[0]]) + "% of its sign-ups into paying users, " + names[pr[1]] + " only " + f1(conv[pr[1]]) + "%.";
      K.C = {
        t: { s: names[pr[0]] + " turns a larger share of its sign-ups into paying users than " + names[pr[1]] + " does.", w: wC },
        f: { s: names[pr[1]] + " turns a larger share of its sign-ups into paying users than " + names[pr[0]] + " does.", w: wC }
      };
    }
    // D: average visits
    var mean = sum(vis) / 5, wD = "Average visits = " + n(sum(vis)) + "/5 = " + n(mean) + " thousand.";
    K.D = {
      t: { s: "The average number of visits per site is more than " + (Math.floor(mean * 0.93 / 5) * 5) + " thousand.", w: wD },
      f: { s: "The average number of visits per site is more than " + (Math.ceil(mean * 1.07 / 5) * 5) + " thousand.", w: wD }
    };
    // E: how many sites exceed a paying-users-per-thousand-visits mark
    var ths = G.shuffle([4, 5, 6, 8, 10, 12, 15, 20, 25, 30]).filter(function (q) {
      var c = ppv.filter(function (x) { return x > q; }).length;
      return c >= 1 && c <= 4 && !ppv.some(function (x) { return Math.abs(x - q) / q < 0.08; });
    });
    if (ths.length) {
      var q0 = ths[0], cE = ppv.filter(function (x) { return x > q0; }).length, cF = cE + pick([1, -1]);
      var wE = "Paying users per thousand visits: " + names.map(function (nm, k) { return nm + " " + f1(ppv[k]); }).join(", ") + ", so " + cE + " are above " + q0 + ".";
      var sE = function (c) { return "Exactly " + c + " of the five sites " + (c === 1 ? "has" : "have") + " more than " + q0 + " paying users per thousand visits."; };
      K.E = { t: { s: sE(cE), w: wE }, f: { s: sE(cF), w: wE } };
    }
    // F: extremes line up or not
    var hiV = imax(vis), hiP = imax(pay), wF = "Most visits: " + names[hiV] + ". Most paying users: " + names[hiP] + ".";
    var sF = "The site with the most visits also has the most paying users.";
    K.F = hiV === hiP ? { t: { s: sF, w: wF } } : { f: { s: sF, w: wF } };
    var keys = G.shuffle(Object.keys(K)), tk = null, fs = [];
    keys.forEach(function (k) { if (!tk && K[k].t) tk = k; });
    if (!tk) return null;
    keys.forEach(function (k) { if (k !== tk && K[k].f && fs.length < 3) fs.push(K[k].f); });
    if (fs.length < 3) return null;
    return {
      tbl: tb("Five shopping sites, " + mon + " " + y, ["Site", "Visits (thousand)", "Sign-ups", "Paying users"], names.map(function (nm, k) { return [nm, vis[k], su[k], pay[k]]; })),
      q: "The table gives figures for five shopping sites for " + mon + " " + y + ". Which one of the following statements is true?",
      ans: K[tk].t.s, wrong: fs.map(function (f) { return f.s; }),
      e: "True: " + K[tk].t.w + " The other three fail. " + fs.map(function (f) { return f.w; }).join(" ")
    };
  });

  gen("di.cutoff", DI, "GC", 2, function () {
    var names = G.names(6).sort(), secs = pick([["VARC", "DILR", "QA"], ["Verbal", "Quant", "Data Insights"], ["English", "Reasoning", "Maths"]]);
    var sc = [ri(24, 38), ri(24, 38), ri(24, 38)], oc = ri(105, 128);
    var m = names.map(function () { return [ri(16, 60), ri(16, 60), ri(16, 60)]; });
    var okS = m.map(function (r) { return r.every(function (x, j) { return x >= sc[j]; }); }), okO = m.map(function (r) { return sum(r) >= oc; });
    var cS = okS.filter(Boolean).length, cO = okO.filter(Boolean).length, all = okS.filter(function (x, i) { return x && okO[i]; }).length;
    if (all < 1 || all > 4 || cS === all || cO === all || all === 1 && pick([0, 1, 1])) return null;
    return {
      tbl: tb("Scores of six candidates in a mock test", ["Candidate"].concat(secs), names.map(function (nm, i) { return [nm].concat(m[i]); })),
      q: "To be shortlisted, a candidate needs at least " + sc[0] + " in " + secs[0] + ", at least " + sc[1] + " in " + secs[1] + ", at least " + sc[2] + " in " + secs[2] + " and a total of at least " + oc + ". How many of the six candidates are shortlisted?",
      ans: String(all),
      wrong: [String(cO), String(cS), String(all + 1), String(all - 1), String(cO + 1), String(all + 2)],
      e: names.map(function (nm, i) {
        var fail = secs.filter(function (_, j) { return m[i][j] < sc[j]; });
        return nm + " " + sum(m[i]) + (okS[i] && okO[i] ? " (in)" : fail.length ? " (misses " + fail.join(", ") + (okO[i] ? "" : " and the total") + ")" : " (misses the total)");
      }).join("; ") + ". " + cO + " reach the total and " + cS + " clear every section, but only " + all + (all === 1 ? " does" : " do") + " both."
    };
  });

  gen("di.pctdist", DI, "GC", 2, function () {
    var y = yr(), org = pick(COMP), k = pick([0, 1]) ? pick([[3, 4], [4, 5], [9, 10], [2, 3]]) : pick([[6, 5], [5, 4], [3, 2], [8, 5], [7, 5]]);
    var T1 = pick([40, 50, 60, 80, 100, 120, 200]), T2 = T1 * k[0] / k[1];
    if (!G.isInt(T2)) return null;
    var a = ri(10, 36), b = ri(8, 36), ch = b * k[0] * 100 / (a * k[1]) - 100;
    if (a === b || !G.isInt(ch) || ch === 0 || (ch > 0) === (b > a) || Math.abs(ch) < 4) return null;
    ch = Math.round(ch);
    var heads = G.sample(["Raw materials", "Salaries", "Power", "Marketing", "Transport", "Rent", "Interest", "Repairs"], 5), X = ri(0, 4);
    var o1 = comp(100 - a, 4, 6), o2 = drift(o1, 8), left = a - b, s1 = o1.slice(), s2;
    while (left !== 0) { var ix = ri(0, 3), st = left > 0 ? 1 : -1; if (o2[ix] + st >= 4) { o2[ix] += st; left -= st; } }
    s2 = o2.slice();
    s1.splice(X, 0, a); s2.splice(X, 0, b);
    var w = function (up, mag) { return "It " + (up ? "rose" : "fell") + " by " + f1(mag) + "%"; };
    return {
      tbl: tb("Spending of " + org + " Ltd by head, as % of total. Total: ₹" + T1 + " crore in " + y + ", ₹" + n(T2) + " crore in " + (y + 1), ["Head", String(y), String(y + 1)], heads.map(function (h, i) { return [h, s1[i] + "%", s2[i] + "%"]; })),
      q: "How did the amount that " + org + " Ltd spent on " + heads[X] + " change from " + y + " to " + (y + 1) + "?",
      ans: w(ch > 0, Math.abs(ch)),
      wrong: [w(b > a, Math.abs(b - a) / a * 100), w(b > a, Math.abs(b - a)), w(T2 > T1, Math.abs(T2 - T1) / T1 * 100), w(ch < 0, Math.abs(ch)), w(ch > 0, Math.abs(ch) + 5)],
      e: heads[X] + ": " + a + "% of " + T1 + " = ₹" + n(a * T1 / 100) + " crore, then " + b + "% of " + n(T2) + " = ₹" + n(b * T2 / 100) + " crore. Change = " + n(G.round(Math.abs(b * T2 / 100 - a * T1 / 100), 2)) + " on " + n(a * T1 / 100) + ", which is " + (ch > 0 ? "a rise" : "a fall") + " of " + Math.abs(ch) + "%. The share moved from " + a + "% to " + b + "%, but the total changed too, so the amount moved the other way."
    };
  });

  gen("di.yoy", DI, "GC", 3, function () {
    var y = yr() - 4, org = pick(COMP), th = pick([8, 10, 12, 15, 20]), fell = pick([true, false]);
    var item = pick(["tractors", "scooters", "pumps", "sewing machines", "water purifiers"]);
    var sales = [ri(20, 60) * 10], ex = [], i;
    for (i = 1; i < 6; i++) sales.push(Math.round(sales[i - 1] * (100 + ri(-6, 30)) / 100));
    var es = ri(18, 42);
    for (i = 0; i < 6; i++) { ex.push(Math.round(sales[i] * es / 100)); es = Math.min(50, Math.max(12, es + pick([-1, 1]) * ri(2, 7))); }
    var gr = [], shr = ex.map(function (x, k) { return x / sales[k] * 100; }), a1 = [], a2 = [];
    for (i = 1; i < 6; i++) {
      gr.push((sales[i] - sales[i - 1]) / sales[i - 1] * 100);
      if (Math.abs(gr[i - 1] - th) < 1.5 || Math.abs(shr[i] - shr[i - 1]) < 1) return null;
      a1.push(gr[i - 1] > th); a2.push(fell ? shr[i] < shr[i - 1] : shr[i] > shr[i - 1]);
    }
    var c1 = a1.filter(Boolean).length, c2 = a2.filter(Boolean).length, both = a1.filter(function (x, k) { return x && a2[k]; }).length;
    if (both < 1 || both > 3 || both === c1 || both === c2 || both === 1 && pick([0, 1, 1])) return null;
    var rows = sales.map(function (s, k) { return [String(y + k), s, ex[k]]; });
    return {
      tbl: tb(org + " Ltd: " + item + " sold (thousand units)", ["Year", "Total sales", "Of which exports"], rows),
      q: "In how many of the years from " + (y + 1) + " to " + (y + 5) + " did " + org + "'s total sales grow by more than " + th + "% over the previous year while exports formed a " + (fell ? "smaller" : "larger") + " share of total sales than in the previous year?",
      ans: String(both),
      wrong: [String(c1), String(c2), String(both + 1), String(both - 1), String(c1 + c2 - both), String(both + 2)],
      e: "Export share by year: " + shr.map(function (x, k) { return (y + k) + " " + f1(x) + "%"; }).join(", ") + ". Sales growth: " + gr.map(function (x, k) { return (y + k + 1) + " " + (x > 0 ? "+" : "−") + f1(Math.abs(x)) + "%" + (a1[k] && a2[k] ? " (counts)" : ""); }).join(", ") + ". Growth beats " + th + "% in " + c1 + " years and the export share " + (fell ? "falls" : "rises") + " in " + c2 + ", but both happen together in only " + both + "."
    };
  });

  gen("di.missing", DI, "GC", 3, function () {
    var secs = ["A", "B", "C", "D"], test = pick(["a unit test", "the half-yearly exam", "a science quiz", "the annual exam", "a maths olympiad round"]);
    var nb = secs.map(function () { return ri(12, 30); }), ng = secs.map(function () { return ri(12, 30); });
    var ab = secs.map(function () { return ri(48, 84); }), ag = secs.map(function () { return ri(48, 84); });
    var X = ri(0, 3), girls = pick([true, false]), cnt = girls ? ng[X] : nb[X], N = sum(nb) + sum(ng);
    var known = sum(nb.map(function (b, i) { return b * ab[i]; })) + sum(ng.map(function (g, i) { return g * ag[i]; })) - cnt * (girls ? ag[X] : ab[X]);
    var cands = [];
    for (var m = 45; m <= 92; m++) if ((known + cnt * m) * 2 % N === 0) cands.push(m);
    if (!cands.length) return null;
    m = pick(cands);
    var M = (known + cnt * m) / N, otherAvg = girls ? ab[X] : ag[X], otherCnt = girls ? nb[X] : ng[X];
    var simple = Math.round(8 * M - (sum(ab) + sum(ag) - (girls ? ag[X] : ab[X])));
    var secOnly = Math.round((M * (cnt + otherCnt) - otherCnt * otherAvg) / cnt);
    var rows = secs.map(function (s, i) { return [s, nb[i], !girls && i === X ? "?" : ab[i], ng[i], girls && i === X ? "?" : ag[i]]; });
    var okW = function (x) { return x >= 20 && x <= 100; };
    return {
      tbl: tb("Class 9 results in " + test, ["Section", "Boys", "Boys' average", "Girls", "Girls' average"], rows),
      q: "The average score of all the Class 9 students of the four sections in " + test + " is " + n(M) + ". What is the average score of the " + (girls ? "girls" : "boys") + " of section " + secs[X] + ", shown as ? in the table?",
      ans: String(m),
      wrong: [simple, secOnly, Math.round(M), m + 4, m - 3, m + 7, m - 6].filter(okW).map(String),
      e: "There are " + N + " students, so all the marks add up to " + N + " × " + n(M) + " = " + n(N * M) + ". The seven known groups add up to " + n(known) + " (each count × its average). The " + cnt + " " + (girls ? "girls" : "boys") + " of section " + secs[X] + " therefore have " + n(N * M - known) + " marks, an average of " + m + ". Weight each average by its head count; treating the eight averages as equal gives a wrong value."
    };
  });

  /* ================= Venn caselets (three sets) ================= */

  var TRIO = [
    { ppl: "students", v: "play", i: ["cricket", "football", "hockey"] },
    { ppl: "employees", v: "speak", i: ["Hindi", "Marathi", "Gujarati"] },
    { ppl: "residents", v: "read", i: ["the Herald", "the Courier", "the Sentinel"] },
    { ppl: "club members", v: "like", i: ["tea", "coffee", "lassi"] },
    { ppl: "students", v: "have opted for", i: ["Physics", "Economics", "History"] },
    { ppl: "households", v: "own", i: ["a car", "a scooter", "a bicycle"] },
    { ppl: "tourists", v: "have visited", i: ["Jaipur", "Udaipur", "Jodhpur"] }
  ];
  function regions() {
    var r = { a: ri(6, 30), b: ri(6, 30), c: ri(6, 30), ab: ri(3, 15), bc: ri(3, 15), ac: ri(3, 15), t: ri(2, 10), none: pick([0, ri(3, 18), ri(3, 18)]) };
    r.A = r.a + r.ab + r.ac + r.t; r.B = r.b + r.ab + r.bc + r.t; r.C = r.c + r.ac + r.bc + r.t;
    r.e1 = r.a + r.b + r.c; r.e2 = r.ab + r.bc + r.ac; r.U = r.e1 + r.e2 + r.t; r.N = r.U + r.none; r.S = r.A + r.B + r.C;
    return r;
  }
  function vennIntro(c, r) {
    return "In a survey of " + r.N + " " + c.ppl + ", " + r.A + " " + c.v + " " + c.i[0] + ", " + r.B + " " + c.v + " " + c.i[1] + " and " + r.C + " " + c.v + " " + c.i[2] + ". ";
  }
  function noneText(c, r) { return r.none ? r.none + " " + c.v + " none of the three. " : "All of them " + c.v + " at least one of the three. "; }
  function pos(list) { return list.filter(function (x) { return x >= 0 && G.isInt(x); }).map(String); }

  gen("di.venn.ie", DI, "GC", 2, function () {
    var c = pick(TRIO), r = regions(), I = c.i, x = r.ab + r.t, y = r.bc + r.t, z = r.ac + r.t, P = x + y + z, ask = ri(0, 3);
    var ans = [r.e2, r.e1, r.a, r.e2 + r.t][ask];
    var qs = [c.v + " exactly two of the three", c.v + " exactly one of the three", c.v + " " + I[0] + " but neither of the other two", c.v + " at least two of the three"];
    var how = [
      "Exactly two = " + P + " − 3 × " + r.t + " = " + r.e2 + ", because each pairwise figure includes the " + r.t + " who are in all three.",
      "Exactly two = " + P + " − 3 × " + r.t + " = " + r.e2 + ", so exactly one = " + r.U + " − " + r.e2 + " − " + r.t + " = " + r.e1 + ".",
      "Only " + I[0] + " = " + r.A + " − " + x + " − " + z + " + " + r.t + " = " + r.a + " (the " + r.t + " in all three were subtracted twice, so add them back once).",
      "At least two = " + P + " − 2 × " + r.t + " = " + (r.e2 + r.t) + ", because the " + r.t + " in all three are counted in all three pairwise figures."
    ];
    return {
      q: vennIntro(c, r) + "Of these, " + x + " " + c.v + " both " + I[0] + " and " + I[1] + ", " + y + " " + c.v + " both " + I[1] + " and " + I[2] + ", and " + z + " " + c.v + " both " + I[0] + " and " + I[2] + ". " + noneText(c, r) + "How many " + c.ppl + " " + qs[ask] + "?",
      ans: String(ans),
      wrong: pos([[P - r.t, P - 2 * r.t, P], [r.U - P, r.U - (P - 2 * r.t), r.U - P + r.t], [r.A - x - z, r.A - x - z + 2 * r.t, r.A - x], [P - r.t, P - 3 * r.t, P]][ask].concat([ans + r.t, ans - r.t, ans + 2, ans + 5])),
      e: "At least one: " + r.N + " − " + r.none + " = " + r.U + ". Then " + r.U + " = " + r.A + " + " + r.B + " + " + r.C + " − (" + x + " + " + y + " + " + z + ") + all three, so all three = " + r.t + ". " + how[ask]
    };
  }, "Venn caselet");

  gen("di.venn.exact", DI, "GC", 3, function () {
    var c = pick(TRIO), r = regions(), giveTwo = pick([true, false]), askT = pick([true, false]);
    var E = r.S - r.U, ans = askT ? r.t : giveTwo ? r.e1 : r.e2;
    var what = askT ? "all three" : giveTwo ? "exactly one of the three" : "exactly two of the three";
    var e = "Those in at least one: " + r.U + ". The three counts add up to " + r.S + ", which counts a person in two groups twice and a person in all three thrice. ";
    if (giveTwo) e += "So " + r.S + " − " + r.U + " = " + E + " = (exactly two) + 2 × (all three) = " + r.e2 + " + 2 × (all three), giving all three = " + r.t + "." + (askT ? "" : " Exactly one = " + r.U + " − " + r.e2 + " − " + r.t + " = " + r.e1 + ".");
    else e += "Exactly two + all three = " + r.U + " − " + r.e1 + " = " + (r.U - r.e1) + ", and exactly two + 2 × all three = " + r.S + " − " + r.U + " = " + E + ". Subtracting, all three = " + r.t + (askT ? "." : " and exactly two = " + r.e2 + ".");
    return {
      q: vennIntro(c, r) + noneText(c, r) + "" + (giveTwo ? r.e2 + " " + c.v + " exactly two" : r.e1 + " " + c.v + " exactly one") + " of the three. How many " + c.ppl + " " + c.v + " " + what + "?",
      ans: String(ans),
      wrong: pos((giveTwo ? [E - r.e2, r.U - r.e2, E, Math.round(E / 2), askT ? r.e1 : r.t] : [E, r.U - r.e1, askT ? r.e2 : r.t, r.S - r.N, Math.round(E / 2)]).concat([ans + 3, ans - 2, ans + 6])),
      e: e
    };
  }, "Venn caselet");

  // Is there a valid three-set diagram with exactly t in all three? all = nobody outside the three sets.
  function vennOK(N, A, B, C, t, all) {
    var S = A + B + C, ab, ac, hi, lo;
    for (ab = 0; ab <= Math.min(A, B) - t; ab++) for (ac = 0; ac <= Math.min(A - t - ab, C - t); ac++) {
      hi = Math.min(B - t - ab, C - t - ac); lo = S - 2 * t - ab - ac - N;
      if (hi < 0) continue;
      if (all ? (lo >= 0 && lo <= hi) : Math.max(0, lo) <= hi) return true;
    }
    return false;
  }
  // Fewest people in at least one set when exactly t are in all three (or -1).
  function vennMinUnion(N, A, B, C, t) {
    var S = A + B + C, best = 1e9, ab, ac, hi, u;
    for (ab = 0; ab <= Math.min(A, B) - t; ab++) for (ac = 0; ac <= Math.min(A - t - ab, C - t); ac++) {
      hi = Math.min(B - t - ab, C - t - ac);
      if (hi < 0) continue;
      u = S - 2 * t - ab - ac - hi;
      if (u <= N && u < best) best = u;
    }
    return best === 1e9 ? -1 : best;
  }

  gen("di.venn.minmax", DI, "GC", 3, function () {
    var c = pick(TRIO), N = ri(8, 24) * 5, wantMin = pick([true, false]), A, B, C, t, lo, ans, wrong, e, q, S, mn, mx;
    if (wantMin) {
      A = ri(Math.round(N * 0.6), Math.round(N * 0.9)); B = ri(Math.round(N * 0.6), Math.round(N * 0.9)); C = ri(Math.round(N * 0.6), Math.round(N * 0.9));
      S = A + B + C; ans = S - 2 * N; mn = Math.min(A, B, C); mx = Math.max(A, B, C);
      if (ans < 3 || new Set([A, B, C]).size < 3) return null;
      for (t = 0; t <= mn; t++) if (vennOK(N, A, B, C, t, false)) break;
      if (t !== ans) return null;
      q = "What is the smallest possible number of " + c.ppl + " who " + c.v + " all three?";
      wrong = pos([S - A - B - C + A + B - N, asc([A, B, C])[0] + asc([A, B, C])[1] - N, Math.floor((S - N) / 2), mn - (N - mx), S - N - mn, ans + 5, ans + 2]);
      e = "Count those who miss each one: " + (N - A) + ", " + (N - B) + " and " + (N - C) + ", " + (3 * N - S) + " in all. At worst these are all different " + c.ppl + ", so at most " + (3 * N - S) + " miss something and at least " + N + " − " + (3 * N - S) + " = " + ans + " " + c.v + " all three. Shortcut: sum − 2 × total = " + S + " − " + (2 * N) + ". The two-set rule (add two counts, subtract the total) stops one step short.";
      return { q: vennIntro(c, { N: N, A: A, B: B, C: C }) + q, ans: String(ans), wrong: wrong, e: e };
    }
    A = ri(Math.round(N * 0.35), Math.round(N * 0.7)); B = ri(Math.round(N * 0.35), Math.round(N * 0.7)); C = ri(Math.round(N * 0.35), Math.round(N * 0.7));
    S = A + B + C; mn = Math.min(A, B, C); lo = Math.floor((S - N) / 2);
    if (S - N < 6 || lo >= mn - 2 || new Set([A, B, C]).size < 3) return null;
    for (t = mn; t >= 0; t--) if (vennOK(N, A, B, C, t, true)) break;
    if (t !== lo) return null;
    return {
      q: vennIntro(c, { N: N, A: A, B: B, C: C }) + "Each of them " + (c.v === "have opted for" ? "has opted for" : c.v === "have visited" ? "has visited" : c.v + "s") + " at least one of the three. What is the largest possible number of " + c.ppl + " who " + c.v + " all three?",
      ans: String(lo),
      wrong: pos([mn, S - N, S - 2 * N, asc([A, B, C])[0] + asc([A, B, C])[1] - N, lo + 3, lo - 2, lo + 6].filter(function (x) { return x > 0; })),
      e: "The three counts add up to " + S + ", but there are only " + N + " " + c.ppl + ", each counted at least once. That leaves " + S + " − " + N + " = " + (S - N) + " extra counts. A person in all three uses up 2 of them, so at most " + (S - N) + "/2" + ((S - N) % 2 ? ", rounded down," : "") + " = " + lo + " can be in all three, and this can be arranged. The smallest of the three counts (" + mn + ") is not reachable because everyone must be in at least one group."
    };
  }, "Venn caselet");

  gen("di.venn.none", DI, "GC", 3, function () {
    var c = pick(TRIO), N = ri(10, 30) * 5, A = ri(15, Math.round(N * 0.55)), B = ri(15, Math.round(N * 0.55)), C = ri(15, Math.round(N * 0.55));
    var t = ri(3, 12), S = A + B + C, a = A - t, b = B - t, cc = C - t, s2 = a + b + cc, mx = Math.max(a, b, cc);
    if (Math.min(a, b, cc) < 5 || new Set([A, B, C]).size < 3) return null;
    var need = Math.max(mx, Math.ceil(s2 / 2)), u = vennMinUnion(N, A, B, C, t);
    if (u !== t + need || N - u < 4 || mx > s2 / 2 && pick([0, 1, 1])) return null;
    var ans = N - u;
    return {
      q: vennIntro(c, { N: N, A: A, B: B, C: C }) + "Exactly " + t + " " + c.v + " all three. What is the largest possible number of " + c.ppl + " who " + c.v + " none of the three?",
      ans: String(ans),
      wrong: pos([N - Math.max(A, B, C), N - Math.ceil(S / 2), N - (S - 2 * t), N - (t + s2 / 2 + t), N - Math.ceil((S - t) / 2), ans + 4, ans - 3, ans + 7].filter(function (x) { return x > 0; })),
      e: "To leave the most people outside, pack the three groups into as few people as possible. Set aside the " + t + " who are in all three. The remaining counts are " + a + ", " + b + " and " + cc + " (total " + s2 + "), and none of these people can be in all three, so each is counted at most twice. That needs at least " + s2 + "/2" + (s2 % 2 ? ", rounded up," : "") + " = " + Math.ceil(s2 / 2) + " people" + (mx > s2 / 2 ? ", and also at least " + mx + " for the largest group, so " + need : "") + ". So at least " + t + " + " + need + " = " + u + " are in some group and at most " + N + " − " + u + " = " + ans + " are in none."
    };
  }, "Venn caselet");

  /* ================= Games & Tournaments ================= */
  var GT = "Games & Tournaments";

  gen("gt.format", GT, "C", 2, function () {
    var g = pick([2, 4, 8]), m = pick([4, 5, 6]), legs = pick([1, 2]), adv = pick([1, 2, 2, 4]), K = g * adv;
    if ([4, 8, 16].indexOf(K) < 0 || adv > m - 2) return null;
    var third = pick([true, false]), sport = pick(["hockey", "football", "kabaddi", "volleyball", "basketball", "handball"]), askT = pick([true, true, false]);
    var per = legs * m * (m - 1) / 2, grp = g * per, ko = K - 1 + (third ? 1 : 0), rounds = Math.log2(K), total = grp + ko, champ = legs * (m - 1) + rounds;
    var q = "A " + sport + " tournament has " + (g * m) + " teams in " + g + " groups of " + m + ". Within a group, every team plays every other team " + (legs === 1 ? "once" : "twice") + ". The top " + (adv === 1 ? "team" : adv === 2 ? "two teams" : "four teams") + " of each group " + (adv === 1 ? "enters" : "enter") + " a knockout stage that runs up to the final." + (third ? " The two losing semi-finalists also play a match for third place." : "") + " ";
    if (askT) return {
      q: q + "How many matches are played in the whole tournament?",
      ans: String(total),
      wrong: pos([per + ko, grp + K + (third ? 1 : 0), g * (3 - legs) * m * (m - 1) / 2 + ko, grp + K - 1 + (third ? 0 : 1), g * m * (g * m - 1) / 2, total + g, total - 2, total + 3]),
      e: "Each group: " + (legs === 2 ? "2 × " : "") + "C(" + m + ", 2) = " + per + " matches, so " + g + " groups play " + grp + ". The knockout has " + K + " teams and needs " + (K - 1) + " matches to remove all but one" + (third ? ", plus 1 for third place" : "") + ". Total = " + grp + " + " + ko + " = " + total + "."
    };
    return {
      q: q + "How many matches does the team that wins the tournament play in all?",
      ans: String(champ),
      wrong: pos([champ + 1, champ - 1, legs * m + rounds, (3 - legs) * (m - 1) + rounds, legs * (m - 1) + K / 2, legs * (m - 1) + K - 1, champ + 2]),
      e: "In its group it plays the other " + (m - 1) + " teams " + (legs === 1 ? "once" : "twice") + ": " + (legs * (m - 1)) + " matches. The knockout starts with " + K + " teams, which is " + rounds + " rounds (" + K + " halves down to 1), and the winner plays in every round. Total = " + (legs * (m - 1)) + " + " + rounds + " = " + champ + "."
    };
  });

  gen("gt.draws", GT, "C", 2, function () {
    var nT = ri(5, 10), legs = pick([1, 1, 2]), M = legs * nT * (nT - 1) / 2, sc = pick([[3, 1], [3, 1], [5, 2], [4, 1]]);
    var lost = sc[0] - 2 * sc[1], D = ri(2, Math.min(M - 3, 24)), total = sc[0] * M - lost * D, askD = pick([true, false]);
    var ans = askD ? D : M - D;
    return {
      q: nT + " teams play a league in which every team plays every other team " + (legs === 1 ? "once" : "twice") + ". A win earns " + sc[0] + " points, a draw earns " + sc[1] + " point" + (sc[1] > 1 ? "s" : "") + " for each side and a loss earns nothing. When the league ends, the points of all the teams add up to " + total + ". How many matches " + (askD ? "ended in a draw" : "produced a winner") + "?",
      ans: String(ans),
      wrong: pos([askD ? M - D : D, sc[0] * M - total, total - 2 * sc[1] * M, Math.round(total / sc[0]), M - Math.round(total / sc[0]), ans + 2, ans - 1, ans + 4]),
      e: "Matches: " + (legs === 2 ? "2 × " : "") + "C(" + nT + ", 2) = " + M + ". If every match had a winner the total would be " + sc[0] + " × " + M + " = " + (sc[0] * M) + ". A draw hands out " + (2 * sc[1]) + " points instead of " + sc[0] + ", so each draw costs " + lost + ". The shortfall is " + (sc[0] * M - total) + ", so there were " + (lost > 1 ? (sc[0] * M - total) + " ÷ " + lost + " = " : "") + D + " draws and " + (M - D) + " matches with a winner."
    };
  });

  var seqCache = {};
  // All possible sets of win totals for a round-robin with no draws (Landau's condition), each in ascending order.
  function scoreSeqs(nT) {
    if (seqCache[nT]) return seqCache[nT];
    var out = [], tot = nT * (nT - 1) / 2, arr = [];
    (function rec(i, minV, s0) {
      if (i === nT) { if (s0 === tot) out.push(arr.slice()); return; }
      for (var v = minV; v <= nT - 1; v++) {
        var s = s0 + v;
        if (s < (i + 1) * i / 2) continue;
        if (s + v * (nT - i - 1) > tot) break;
        arr.push(v); rec(i + 1, v, s); arr.pop();
      }
    })(0, 0, 0);
    return (seqCache[nT] = out);
  }

  gen("gt.qualify", GT, "C", 3, function () {
    var nT = ri(6, 10), k = ri(2, 4), sure = pick([true, false]), seqs = scoreSeqs(nT), ans, f, wrong, q, e;
    if (k > nT - 3) return null;
    var intro = nT + " " + pick(["kabaddi", "volleyball", "basketball", "kho-kho", "badminton", "table tennis"]) + " teams play a round-robin: each team plays every other team once and there are no draws. The " + ["", "", "two", "three", "four"][k] + " teams with the most wins go to the next round. Teams level on wins are separated by drawing lots. ";
    if (sure) {
      ans = 1 + Math.max.apply(null, seqs.map(function (s) { return s[nT - k - 1]; }));
      f = nT - k - 1 + Math.floor(k / 2) + 1;
      if (f !== ans) return null;
      q = "What is the smallest number of wins that makes a team certain of going through, whatever happens in the other matches and in the lots?";
      wrong = pos([ans - 1, nT - k, nT - k - 1, Math.ceil((nT - 1) / 2) + 1, ans + 1, ans - 2]);
      e = "Ask how many wins " + (k + 1) + " teams can all reach, since then one of them misses out. Let those " + (k + 1) + " teams beat all " + (nT - k - 1) + " others and split their own C(" + (k + 1) + ", 2) = " + (k * (k + 1) / 2) + " matches as evenly as possible: each can have " + (nT - k - 1) + " + " + Math.floor(k / 2) + " = " + (ans - 1) + " wins. So " + (ans - 1) + " wins can still lose out on lots, and " + (k + 1) + " teams cannot all reach " + ans + ". The answer is " + ans + ".";
    } else {
      ans = Math.min.apply(null, seqs.map(function (s) { return s[nT - k]; }));
      f = Math.ceil((nT - k) / 2);
      if (f !== ans) return null;
      q = "What is the smallest number of wins with which a team could still go through?";
      wrong = pos([ans + 1, ans - 1, nT - k, Math.floor((nT - 1) / 2), nT - k - 1, ans + 2, 1]);
      e = "Make the rest as weak as possible. Let " + (k - 1) + " team" + (k > 2 ? "s" : "") + " beat everyone below " + (k > 2 ? "them" : "it") + ". The other " + (nT - k + 1) + " teams then win only among themselves: C(" + (nT - k + 1) + ", 2) = " + ((nT - k + 1) * (nT - k) / 2) + " wins shared by " + (nT - k + 1) + " teams, an average of " + n((nT - k) / 2) + ". The best of them has at least " + ans + " wins, and with " + ans + " it can take the last place" + ((nT - k) % 2 ? "" : ", by lots if needed") + ". So the answer is " + ans + ".";
    }
    return { q: intro + q, ans: String(ans), wrong: wrong, e: e };
  });

  // Seeded knockout. Seed (N + 1 − x) beats seed x in round 1 and keeps winning up to round w; otherwise the better seed wins.
  function knock(N, x, w) {
    var u = x ? N + 1 - x : -1, cur = [], rounds = [], r = 1, i;
    for (i = 1; i <= N; i++) cur.push(i);
    while (cur.length > 1) {
      var L = cur.length, nx = [], ms = [];
      for (i = 0; i < L / 2; i++) {
        var a = cur[i], b = cur[L - 1 - i], win = (a === u || b === u) && r <= w ? u : Math.min(a, b);
        ms.push([a, b, win]); nx.push(win);
      }
      rounds.push(ms); cur = nx; r++;
    }
    return rounds;
  }
  function roundName(N, r) { var left = N / Math.pow(2, r - 1); return left === 2 ? "the final" : left === 4 ? "the semi-finals" : left === 8 ? "the quarter-finals" : "round " + r; }

  gen("gt.seed", GT, "C", 3, function () {
    var N = pick([16, 32, 32, 64]), L = Math.log2(N), x = ri(2, N / 4), u = N + 1 - x, w = pick([1, 1, 2]), sport = pick(["tennis", "badminton", "chess", "squash", "table tennis", "carrom"]);
    var base = knock(N, 0, 0), sim = knock(N, x, w), cands = [], r, j;
    for (r = 2; r <= L; r++) for (j = 0; j < sim[r - 1].length; j++) {
      var s = sim[r - 1][j], b = base[r - 1][j];
      if (s[0] === b[0] && s[1] !== b[1]) cands.push([r, s[0], s[1], b[1]]);
      else if (s[1] === b[1] && s[0] !== b[0]) cands.push([r, s[1], s[0], b[0]]);
    }
    if (!cands.length) return null;
    var c = pick(cands), R = c[0], y = c[1], ans = c[2], was = c[3];
    // trace the slot that seed x would have held
    var idx = x - 1, len = N, trace = [];
    for (r = 1; r <= R; r++) {
      if (idx >= len / 2) idx = len - 1 - idx;
      var mt = sim[r - 1][idx];
      trace.push(cap1(roundName(N, r)) + ": seed " + mt[0] + " v seed " + mt[1] + (r < R ? ", won by seed " + mt[2] : ""));
      len /= 2;
    }
    var sd = function (k) { return "Seed " + k; };
    return {
      q: N + " " + sport + " players, seeded 1 to " + N + ", play a knockout. In round 1, seed 1 plays seed " + N + ", seed 2 plays seed " + (N - 1) + ", and so on. In each later round the winners are paired in the same way: the winner of the first match of the previous round plays the winner of the last match, the winner of the second plays the winner of the second-last, and so on. Seed " + u + " beat seed " + x + " in round 1" + (w === 2 ? " and also won its round 2 match" : "") + ". In every other match of the tournament the better seed (the smaller number) won. Whom did seed " + y + " play in " + roundName(N, R) + "?",
      ans: sd(ans),
      wrong: [was, u, x, N / Math.pow(2, R - 2) + 1 - y, N / Math.pow(2, R - 1) + 1 - ans, ans + 1, ans - 1, was + 1].filter(function (k) { return k >= 1 && k <= N && k !== y; }).map(sd),
      e: "With no upsets the two seeds in any match of round r add up to (players left in that round) + 1, so seed " + y + " would meet seed " + was + " in " + roundName(N, R) + ". Follow seed " + x + "'s place in the draw instead. " + trace.join(". ") + ". So seed " + y + " played seed " + ans + "."
    };
  });

  /* ================= Ordering & Ranking ================= */
  var OR = "Ordering & Ranking";

  gen("or.between", OR, "C", 2, function () {
    var a = ri(5, 24), b = ri(5, 24), m = ri(2, 12), nm = G.names(2), who = pick(["children", "students", "cadets", "runners", "people"]);
    var res = [], T, pb;
    for (T = Math.max(a, b); T <= a + b + m + 2; T++) { pb = T - b + 1; if (Math.abs(a - pb) === m + 1) res.push(T); }
    if (!res.length || a === b) return null;
    var over = a + b - m - 2, apart = a + b + m, valid = res.length === 2, ans = res[0];
    if (!valid && (over < 2 || pick([0, 0, 1]))) return null;
    return {
      q: "In a row of " + who + " facing north, " + nm[0] + " is " + ord(a) + " from the left end and " + nm[1] + " is " + ord(b) + " from the right end. Exactly " + m + " " + who + " stand between them. What is the smallest number of " + who + " there can be in the row?",
      ans: String(ans),
      wrong: pos(valid ? [apart, a + b - m, a + b - m - 1, over + 1, over - 1, apart - 1] : [over, apart - 1, apart + 1, a + b - m, apart - 2, apart + 2].filter(function (v) { return v > 1; })),
      e: valid
        ? "Two pictures fit. If " + nm[1] + " is to the right of " + nm[0] + ", the total is " + a + " + " + m + " + " + b + " = " + apart + ". If " + nm[1] + " is to the left of " + nm[0] + ", the two counts overlap and the total is " + a + " + " + b + " − " + m + " − 2 = " + over + ". This works because both " + a + " and " + b + " are at least " + (m + 2) + ". The smallest is " + over + "."
        : "If the two counts overlapped (" + nm[1] + " to the left of " + nm[0] + "), the total would be " + a + " + " + b + " − " + m + " − 2 = " + over + ". But that needs both " + a + " and " + b + " to be at least " + (m + 2) + ", and " + Math.min(a, b) + " is not: there is no room for " + m + " people and the other person on that side. So " + nm[1] + " is to the right of " + nm[0] + " and the total is " + a + " + " + m + " + " + b + " = " + apart + ". The overlap formula is the trap here."
    };
  });

  gen("or.mixed", OR, "C", 2, function () {
    var N = ri(30, 60), Gn = ri(12, N - 12), Bn = N - Gn, seq = [], i;
    for (i = 0; i < N; i++) seq.push(i < Gn ? "g" : "b");
    seq = G.shuffle(seq);
    var gi = [], bi = [];
    seq.forEach(function (s, k) { (s === "g" ? gi : bi).push(k); });
    var girl = pick(GIRLS), boy = pick(BOYS), gp = pick(gi), bp = pick(bi), ask = ri(0, 3);
    if (gp > bp || bp - gp < 6 || gp < 4 || bp > N - 4) return null;
    var r = gp + 1, R = bp + 1, g = gi.indexOf(gp) + 1, b = bi.indexOf(bp) + 1;
    var cnt = function (s, lo, hi) { var c = 0; for (var k = lo; k < hi; k++) if (seq[k] === s) c++; return c; };
    var A = [cnt("b", gp + 1, N), cnt("g", gp + 1, bp), cnt("b", gp + 1, bp), cnt("g", bp + 1, N)];
    var qs = ["How many boys rank below " + girl + "?", "How many girls rank between " + girl + " and " + boy + "?", "How many boys rank between " + girl + " and " + boy + "?", "How many girls rank below " + boy + "?"];
    var how = [
      "Boys above " + girl + " = " + r + " − " + g + " = " + (r - g) + " (the " + (r - 1) + " students above her include " + (g - 1) + " girls). There are " + N + " − " + Gn + " = " + Bn + " boys, so " + Bn + " − " + (r - g) + " = " + A[0] + " rank below her.",
      "Girls above " + boy + " = " + R + " − " + b + " = " + (R - b) + ". Of these, " + g + " are " + girl + " and the girls above her. So " + (R - b) + " − " + g + " = " + A[1] + " girls lie between them.",
      "Boys above " + boy + " = " + (b - 1) + ". Boys above " + girl + " = " + r + " − " + g + " = " + (r - g) + ". So " + (b - 1) + " − " + (r - g) + " = " + A[2] + " boys lie between them.",
      "Girls above " + boy + " = " + R + " − " + b + " = " + (R - b) + " (the " + (R - 1) + " students above him include " + (b - 1) + " boys). So " + Gn + " − " + (R - b) + " = " + A[3] + " girls rank below him."
    ];
    if (A[ask] < 1) return null;
    return {
      q: "A class has " + N + " students, of whom " + Gn + " are girls. No two students have the same rank. " + girl + ", a girl, ranks " + ord(r) + " in the class and " + ord(g) + " among the girls. " + boy + ", a boy, ranks " + ord(R) + " in the class and " + ord(b) + " among the boys. " + qs[ask],
      ans: String(A[ask]),
      wrong: pos([[Bn - (r - g) - 1, N - r, Bn - (r - g) + 1, Gn - g], [R - b - g + 1, R - r - 1, R - b - g - 1, A[2]], [b - (r - g), R - r - 1, b - 2 - (r - g), A[1]], [Gn - (R - b) + 1, N - R, Gn - (R - b) - 1, Bn - b]][ask].concat([A[ask] + 2, A[ask] - 2, A[ask] + 3])),
      e: how[ask] + " Overall rank minus rank within one's own group gives the number of the other group ranked above."
    };
  });

  var PERM6 = null;
  function perm6() {
    if (PERM6) return PERM6;
    PERM6 = [];
    (function rec(a, rest) {
      if (!rest.length) { PERM6.push(a); return; }
      rest.forEach(function (v, i) { rec(a.concat(v), rest.slice(0, i).concat(rest.slice(i + 1))); });
    })([], [0, 1, 2, 3, 4, 5]);
    return PERM6;
  }
  var ATTR = [
    { c: "taller", i: "shorter", top: "tallest", bot: "shortest", by: "height" },
    { c: "older", i: "younger", top: "oldest", bot: "youngest", by: "age" },
    { c: "heavier", i: "lighter", top: "heaviest", bot: "lightest", by: "weight" },
    { c: "faster", i: "slower", top: "fastest", bot: "slowest", by: "speed" }
  ];
  var NUMW = ["zero", "one", "two", "three", "four", "five", "six"];
  // One true clue about the order p (p[i] = place of person i, 0 = top).
  function clue(p, nm, A) {
    var ix = G.sample([0, 1, 2, 3, 4, 5], 3).sort(function (u, v) { return p[u] - p[v]; }), a = ix[0], b = ix[1], c = ix[2], k;
    switch (pick(["gt", "gt", "sand", "btw", "btw", "adj", "not", "least"])) {
      case "gt": return { ty: "gt", s: nm[a] + " is " + A.c + " than " + nm[c] + ".", f: function (q) { return q[a] < q[c]; } };
      case "sand": return { ty: "sand", s: nm[b] + " is " + A.c + " than " + nm[c] + " but " + A.i + " than " + nm[a] + ".", f: function (q) { return q[a] < q[b] && q[b] < q[c]; } };
      case "btw":
        k = p[c] - p[a] - 1;
        if (k < 1) return null;
        return { ty: "btw", s: "In order of " + A.by + ", exactly " + NUMW[k] + " of the six " + (k === 1 ? "comes" : "come") + " between " + (pick([0, 1]) ? nm[a] + " and " + nm[c] : nm[c] + " and " + nm[a]) + ".", f: function (q) { return Math.abs(q[c] - q[a]) === k + 1; } };
      case "adj":
        if (p[b] - p[a] !== 1) return null;
        return { ty: "adj", s: nm[a] + " is " + A.c + " than " + nm[b] + ", and nobody comes between the two.", f: function (q) { return q[b] - q[a] === 1; } };
      case "not":
        if (p[a] === 0) return { ty: "not", s: nm[b] + " is not the " + A.top + ".", f: function (q) { return q[b] !== 0; } };
        return { ty: "not", s: nm[a] + " is not the " + A.bot + ".", f: function (q) { return q[a] !== 5; } };
      default:
        k = pick([2, 3]);
        if (5 - p[b] >= k) return { ty: "least", s: nm[b] + " is " + A.c + " than at least " + NUMW[k] + " of the others.", f: function (q) { return 5 - q[b] >= k; } };
        return { ty: "least", s: "At least " + NUMW[k] + " of the others are " + A.c + " than " + nm[b] + ".", f: function (q) { return q[b] >= k; } };
    }
  }

  gen("or.clues", OR, "C", 3, function () {
    var nm = G.names(6).sort(), A = pick(ATTR), p = G.shuffle([0, 1, 2, 3, 4, 5]), cands = perm6(), clues = [], tries = 0, cl, nx;
    while (cands.length > 1 && tries++ < 300) {
      cl = clue(p, nm, A);
      if (!cl || clues.some(function (x) { return x.s === cl.s; })) continue;
      nx = cands.filter(cl.f);
      if (nx.length < cands.length) { clues.push(cl); cands = nx; }
    }
    if (cands.length !== 1) return null;
    G.shuffle(clues.slice()).forEach(function (x) {
      var rest = clues.filter(function (y) { return y !== x; });
      if (perm6().filter(function (q) { return rest.every(function (y) { return y.f(q); }); }).length === 1) clues = rest;
    });
    if (clues.length < 4 || clues.length > 6 || clues.filter(function (x) { return x.ty === "adj"; }).length > 2) return null;
    var order = [0, 1, 2, 3, 4, 5].sort(function (u, v) { return p[u] - p[v]; }).map(function (i) { return nm[i]; });
    var intro = "Six friends, " + nm.slice(0, 5).join(", ") + " and " + nm[5] + ", all differ in " + A.by + ".\n" + G.shuffle(clues).map(function (x) { return "• " + x.s; }).join("\n") + "\n\n";
    var e0 = "Only one order satisfies every clue. From " + A.top + " to " + A.bot + ": " + order.join(", ") + ". Start with the clue that fixes a gap or a neighbour, then test the few placements it allows against the rest. ";
    if (pick([0, 1])) {
      var place = ri(1, 4), lab = ["", "second " + A.top, "third " + A.top, "third " + A.bot, "second " + A.bot][place], who = order[place];
      var op = nameOpts(nm, nm.indexOf(who), [nm.indexOf(order[place - 1]), nm.indexOf(order[place + 1])]);
      return { q: intro + "Who is the " + lab + "?", o: op.o, a: op.a, e: e0 + "So " + who + " is the " + lab + "." };
    }
    var X = ri(0, 5), cnt = p[X], lo = Math.max(0, Math.min(cnt - ri(0, 3), 2)), o = [lo, lo + 1, lo + 2, lo + 3];
    return { q: intro + "How many of the six are " + A.c + " than " + nm[X] + "?", o: o.map(String), a: o.indexOf(cnt), e: e0 + "So " + cnt + " of them " + (cnt === 1 ? "is" : "are") + " " + A.c + " than " + nm[X] + "." };
  });

  /* ================= Cubes ================= */
  var CB = "Cubes";
  // p[axis] = how many of the two faces across that axis are painted. Returns counts of unit cubes with 0, 1, 2, 3 painted faces.
  function paintCount(dims, p) {
    var c = [0, 0, 0, 0], x, y, z;
    for (x = 0; x < dims[0]; x++) for (y = 0; y < dims[1]; y++) for (z = 0; z < dims[2]; z++) {
      var k = 0;
      [x, y, z].forEach(function (v, ax) { if (p[ax] >= 1 && v === 0) k++; if (p[ax] === 2 && v === dims[ax] - 1) k++; });
      c[k]++;
    }
    return c;
  }

  gen("cb.cuboid", CB, "C", 2, function () {
    var d = asc([ri(3, 9), ri(3, 9), ri(3, 9)]), a = d[0], b = d[1], c = d[2], ask = ri(0, 3);
    if (a === c) return null;
    var cnt = paintCount(d, [2, 2, 2]), s = a + b + c, face = (a - 2) * (b - 2) + (b - 2) * (c - 2) + (a - 2) * (c - 2);
    var ans = [cnt[2], cnt[1], cnt[0], cnt[2] + cnt[3]][ask];
    var lab = ["on exactly two faces", "on exactly one face", "on no face at all", "on at least two faces"][ask];
    var wrong = [
      [4 * s, 4 * s - 16, 12 * (b - 2), 4 * s - 12, cnt[2] + 8],
      [2 * (a * b + b * c + a * c), 2 * ((a - 1) * (b - 1) + (b - 1) * (c - 1) + (a - 1) * (c - 1)), 6 * (b - 2) * (b - 2), face, 2 * face + 8],
      [(a - 1) * (b - 1) * (c - 1), a * b * c - 2 * (a * b + b * c + a * c), Math.pow(b - 2, 3), a * b * c - cnt[1] - cnt[2], cnt[0] + face],
      [cnt[2], 4 * s, cnt[2] + 4, 4 * s - 8, cnt[2] + 12]
    ][ask];
    var how = [
      "Two-face cubes lie along the 12 edges, leaving out the corners: 4 × [(" + a + " − 2) + (" + b + " − 2) + (" + c + " − 2)] = " + cnt[2] + ".",
      "One-face cubes lie inside the faces: 2 × [(" + a + " − 2)(" + b + " − 2) + (" + b + " − 2)(" + c + " − 2) + (" + a + " − 2)(" + c + " − 2)] = 2 × " + face + " = " + cnt[1] + ".",
      "Strip one layer off every face: (" + a + " − 2)(" + b + " − 2)(" + c + " − 2) = " + cnt[0] + ".",
      "Along the edges, leaving out corners: 4 × [(" + a + " − 2) + (" + b + " − 2) + (" + c + " − 2)] = " + cnt[2] + " with two faces. Add the 8 corner cubes, which have three: " + (cnt[2] + 8) + "."
    ][ask];
    return {
      q: "A wooden block measuring " + a + " cm × " + b + " cm × " + c + " cm is painted on all six faces and then cut into 1 cm cubes. How many of the small cubes have paint " + lab + "?",
      ans: String(ans), wrong: pos(wrong.concat([ans + 4, ans - 4, ans + 6])),
      e: how + " The cube formulas with a single n do not apply: use each dimension minus 2."
    };
  });

  gen("cb.twocol", CB, "C", 3, function () {
    var nn = ri(4, 8), sch = ri(0, 2), cols = G.sample(["red", "blue", "green", "yellow", "white"], 2), c1 = cols[0], c2 = cols[1], ask = ri(0, 3);
    var pat = ["RRBBBB", "RBRBRB", "RBRBBB"][sch], erb = [8, 6, 6][sch];
    var txt = [
      "Two opposite faces are painted " + c1 + " and the other four faces " + c2 + ".",
      "Three faces that meet at one corner are painted " + c1 + " and the other three faces " + c2 + ".",
      "Two faces that share an edge are painted " + c1 + " and the other four faces " + c2 + "."
    ][sch];
    var R = 0, B = 0, both = 0, x, y, z;
    for (x = 0; x < nn; x++) for (y = 0; y < nn; y++) for (z = 0; z < nn; z++) {
      var f = [x === 0, x === nn - 1, y === 0, y === nn - 1, z === 0, z === nn - 1], hr = false, hb = false;
      f.forEach(function (on, i) { if (on) { if (pat.charAt(i) === "R") hr = true; else hb = true; } });
      if (hr) R++; if (hb) B++; if (hr && hb) both++;
    }
    var P = nn * nn * nn - Math.pow(nn - 2, 3);
    if (R + B - both !== P) return null;
    var ans = [both, R - both, B - both, P - both][ask];
    var lab = ["paint of both colours", c1 + " paint but no " + c2 + " paint", c2 + " paint but no " + c1 + " paint", "paint of exactly one colour"][ask];
    var wrong = [
      [erb * (nn - 2), erb * nn, erb * (nn - 1), 12 * (nn - 2), both + 8],
      [R, R - erb * (nn - 2), R - erb * nn, P - R, (R - both) + (nn - 2)],
      [B, B - erb * (nn - 2), B - erb * nn, P - B, (B - both) + (nn - 2)],
      [P, P - erb * (nn - 2), P - erb * nn, 6 * (nn - 2) * (nn - 2), P - both + 8]
    ][ask];
    var fin = [
      "Both colours = " + R + " + " + B + " − " + P + " = " + both + ".",
      "Only " + c1 + " = " + P + " − " + B + " = " + (R - both) + ".",
      "Only " + c2 + " = " + P + " − " + R + " = " + (B - both) + ".",
      "Both colours = " + R + " + " + B + " − " + P + " = " + both + ", so exactly one colour = " + P + " − " + both + " = " + (P - both) + "."
    ][ask];
    return {
      q: "A cube of side " + nn + " cm is painted on all six faces. " + txt + " It is then cut into 1 cm cubes. How many of the small cubes have " + lab + "?",
      ans: String(ans), wrong: pos(wrong.concat([ans + 4, ans - 4, ans + 2 * nn]).filter(function (v) { return v > 0; })),
      e: "Cubes with any paint: " + nn + "³ − " + (nn - 2) + "³ = " + P + ". Cubes touching a " + c1 + " face: " + R + ". Cubes touching a " + c2 + " face: " + B + " (count the block that avoids those faces and subtract from " + (nn * nn * nn) + "). " + fin + " The two-colour cubes lie along the " + erb + " edges where the colours meet, and the corners on those edges must be counted once each."
    };
  });

  gen("cb.cuts", CB, "C", 2, function () {
    var thing = pick(["cube of cheese", "cube of paneer", "wooden cube", "cube of clay", "cube of soap", "cube of ice"]);
    if (pick([0, 1])) {
      var k = ri(7, 26), a = Math.floor(k / 3), rem = k % 3, sp = [a + (rem > 0 ? 1 : 0), a + (rem > 1 ? 1 : 0), a], ans = (sp[0] + 1) * (sp[1] + 1) * (sp[2] + 1);
      return {
        q: "A " + thing + " is cut with " + k + " straight cuts, each parallel to one of its faces. The pieces are not moved between cuts. What is the largest number of pieces that can result?",
        ans: String(ans),
        wrong: pos([Math.pow(a + 1, 3), Math.pow(a + 2, 3), (sp[0] + 2) * (sp[1] + 1) * sp[2], (sp[0] + 2) * (sp[1] + 2) * (sp[2] - 1), sp[0] * sp[1] * sp[2], 3 * k + 1, ans + sp[0] + 1]),
        e: "Cuts in the three directions multiply: x, y and z cuts give (x + 1)(y + 1)(z + 1) pieces. For a fixed total the product is largest when the three numbers are as equal as possible: " + k + " = " + sp.join(" + ") + ", giving " + (sp[0] + 1) + " × " + (sp[1] + 1) + " × " + (sp[2] + 1) + " = " + ans + "."
      };
    }
    var N = pick([12, 18, 20, 24, 30, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 70, 72, 75, 80, 84, 90, 96, 100, 105, 108, 120, 126, 140, 144, 150, 160, 168, 180, 200, 210, 240]);
    var sums = [], best = null, i, j;
    for (i = 1; i <= N; i++) if (N % i === 0) for (j = i; j <= N / i; j++) if ((N / i) % j === 0 && N / i / j >= j) { var t = [i, j, N / i / j]; sums.push(i + j + t[2] - 3); if (!best || i + j + t[2] < sum(best)) best = t; }
    var mn = sum(best) - 3, srt = asc(sums).filter(function (v, q, arr) { return q === 0 || v !== arr[q - 1]; });
    return {
      q: "A " + thing + " is to be cut into " + N + " identical pieces using straight cuts parallel to its faces, without moving the pieces between cuts. What is the smallest number of cuts needed?",
      ans: String(mn),
      wrong: pos([srt[1], srt[2], sum(best), mn - 1, N - 1, mn + 1, mn + 2].filter(function (v) { return v > 0; })),
      e: "x, y and z cuts in the three directions give (x + 1)(y + 1)(z + 1) pieces. Write " + N + " as a product of three factors that are as close together as possible: " + best.join(" × ") + ". Cuts = " + best.map(function (v) { return "(" + v + " − 1)"; }).join(" + ") + " = " + mn + ". Any other split of " + N + " into three factors has a larger sum."
    };
  });

  gen("cb.partial", CB, "C", 3, function () {
    var nn = ri(4, 8), cf = pick([
      { p: [2, 2, 1], s: "all its faces except the bottom" },
      { p: [2, 2, 0], s: "its four side faces only (the top and the bottom are left bare)" },
      { p: [2, 1, 1], s: "four faces, leaving bare the bottom and one side face" },
      { p: [1, 1, 1], s: "three faces that meet at one corner" },
      { p: [2, 1, 0], s: "its top, its bottom and one side face only" },
      { p: [1, 1, 0], s: "two faces that share an edge" }
    ]), p = cf.p, ask = ri(0, 2), cnt = paintCount([nn, nn, nn], p), u = p.map(function (v) { return nn - v; });
    var none = u[0] * u[1] * u[2], one = p[0] * u[1] * u[2] + u[0] * p[1] * u[2] + u[0] * u[1] * p[2], two = p[0] * p[1] * u[2] + p[0] * u[1] * p[2] + u[0] * p[1] * p[2];
    if (none !== cnt[0] || one !== cnt[1] || two !== cnt[2]) return null;
    var ans = [none, one, two][ask];
    if (ans === 0) return null;
    var full = [Math.pow(nn - 2, 3), 6 * (nn - 2) * (nn - 2), 12 * (nn - 2)], faces = sum(p);
    var wrong = [
      [full[0], Math.pow(nn - 1, 3), nn * nn * nn - faces * nn * nn, none + (nn - 2) * (nn - 2), none - (nn - 1)],
      [full[1], faces * (nn - 2) * (nn - 2), faces * nn * nn, faces * (nn - 1) * (nn - 1), one + two],
      [full[2], two + cnt[3], (faces + 2) * (nn - 2), two - (nn - 2), two + nn]
    ][ask];
    var how = [
      "No paint: the cube must be in an unpainted layer in all three directions: " + u.join(" × ") + " = " + none + ".",
      "Exactly one painted face: a painted layer in one direction and unpainted layers in the other two: " + p[0] + " × " + u[1] + " × " + u[2] + " + " + u[0] + " × " + p[1] + " × " + u[2] + " + " + u[0] + " × " + u[1] + " × " + p[2] + " = " + one + ".",
      "Exactly two painted faces: painted layers in two directions and an unpainted layer in the third: " + p[0] + " × " + p[1] + " × " + u[2] + " + " + p[0] + " × " + u[1] + " × " + p[2] + " + " + u[0] + " × " + p[1] + " × " + p[2] + " = " + two + "."
    ][ask];
    return {
      q: "A cube of side " + nn + " cm is painted on " + cf.s + ". It is then cut into 1 cm cubes. How many of the small cubes have " + ["no paint at all", "paint on exactly one face", "paint on exactly two faces"][ask] + "?",
      ans: String(ans), wrong: pos(wrong.concat([ans + nn, ans - nn, ans + 2 * (nn - 2)]).filter(function (v) { return v > 0; })),
      e: "In each of the three directions the cube has " + nn + " layers, and an outer layer is painted only if its face was painted. Painted outer layers: " + p.join(", ") + ". Unpainted layers: " + u.join(", ") + ". " + how + " The standard formulas assume all six faces are painted, so they do not apply."
    };
  });

  /* ================= Clocks ================= */
  var CK = "Clocks";
  function mixed11(num) { var w = Math.floor(num / 11), r = num % 11; return (r ? (w ? w + " " : "") + r + "/11" : String(w)); }

  gen("clk.when", CK, "C", 2, function () {
    var h = ri(1, 10), th = pick([0, 180, 90, 90, 60, 120, 30, 150]), sols = [], k;
    [-1, 1].forEach(function (sg) { for (k = -1; k <= 1; k++) { var v = 60 * h + sg * 2 * th + 720 * k; if (v > 0 && v < 660 && sols.indexOf(v) < 0) sols.push(v); } });
    sols = asc(sols);
    if (!sols.length) return null;
    var w = ri(0, sols.length - 1), num = sols[w], gain = num / 2;
    var what = th === 0 ? "exactly overlap" : th === 180 ? "point in exactly opposite directions" : th === 90 ? "stand at right angles" : "make an angle of " + th + "°";
    var fm = function (v) { return mixed11(v) + " minutes past " + h; };
    var why = gain === 30 * h - th ? (th === 0 ? "To catch up it must gain " + gain + "°" : "To be " + th + "° behind it must gain " + (30 * h) + " − " + th + " = " + gain + "°")
      : gain === 30 * h + th ? "To get " + th + "° ahead it must gain " + (30 * h) + " + " + th + " = " + gain + "°"
        : "To be " + th + "° apart at this point it must gain " + gain + "° (" + th + "° apart is the same as " + (360 - th) + "° measured the other way)";
    var naive = [5 * h - th / 6, 5 * h + th / 6, 5 * h + th / 6 - 60, 5 * h - th / 6 + 60].filter(function (v) { return v > 0 && v < 60; }).map(function (v) { return v * 11; });
    return {
      q: "At what time between " + h + " o'clock and " + (h + 1) + " o'clock do the two hands of a clock " + what + (sols.length > 1 ? " for the " + (w === 0 ? "first" : "second") + " time" : "") + "?",
      ans: fm(num),
      wrong: sols.filter(function (v) { return v !== num; }).concat(naive, [num + 60, num - 60, num + 30, num - 30, num + 120]).filter(function (v) { return v > 0 && v < 660 && v !== num; }).map(fm),
      e: "At " + h + " o'clock the minute hand is " + (30 * h) + "° behind the hour hand, and it gains 5.5° a minute. " + why + ", which takes " + gain + " × 2/11 = " + mixed11(num) + " minutes. Setting the minute hand against the hour mark without allowing for the hour hand's own movement gives a whole number of minutes, which is wrong."
    };
  });

  var DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  function clockTime(m) {
    m = Math.round(m);
    var d = DAYS[Math.floor(m / 1440) % 7], hm = m % 1440, h = Math.floor(hm / 60), mi = hm % 60;
    if (mi === 0 && h === 12) return "12 noon on " + d;
    if (mi === 0 && h === 0) return "12 midnight at the start of " + d;
    return (h % 12 === 0 ? 12 : h % 12) + (mi ? ":" + (mi < 10 ? "0" : "") + mi : "") + (h < 12 ? " a.m." : " p.m.") + " on " + d;
  }
  function dur(m) { var h = Math.floor(m / 60), r = m % 60; return (h ? h + " hour" + (h > 1 ? "s" : "") : "") + (h && r ? " " : "") + (r ? r + " minutes" : ""); }

  gen("clk.gain", CK, "C", 3, function () {
    var g = pick([2, 3, 4, 5, 6, 10, 12, 15]), gains = pick([true, false]), f = gains ? 60 + g : 60 - g, k = ri(5, 40), Te = 60 * k, Se = k * f;
    if (Se % 15 !== 0) return null;
    var start = ri(0, 3) * 1440 + ri(5, 20) * 60, shown = start + Se, truth = start + Te, sg = gains ? 1 : -1, corr = Se * g / 60;
    var thing = pick(["wall clock", "wristwatch", "table clock", "station clock"]);
    var naive = shown - sg * corr;
    if (Math.abs(naive - truth) < 3) return null;
    return {
      q: "A " + thing + " " + (gains ? "gains" : "loses") + " " + g + " minutes in every hour. It is set right at " + clockTime(start) + ". What is the correct time when it shows " + clockTime(shown) + "?",
      ans: cap1(clockTime(truth)),
      wrong: [naive, shown + sg * corr, shown, truth + sg * g, truth - sg * 2 * g, truth + 30, truth - 30].map(function (m) { return cap1(clockTime(m)); }),
      e: "In 60 minutes of real time this " + thing + " moves " + f + " minutes. Between the two readings it has moved " + dur(Se) + " = " + Se + " minutes, so the real time passed is " + Se + " × 60/" + f + " = " + Te + " minutes = " + k + " hours. Correct time: " + clockTime(truth) + ". Correcting by " + g + " minutes for each hour shown gives " + clockTime(naive) + ", which is wrong because the " + g + " minutes are " + (gains ? "gained" : "lost") + " per real hour, not per hour shown."
    };
  });

  function hourName(h) { return h === 12 ? "12 noon" : h === 0 || h === 24 ? "12 midnight" : (h % 12) + (h < 12 ? " a.m." : " p.m."); }
  function approxTime(v11) { // v11 = 11 × minutes after 12 midnight
    var m = Math.round(v11 / 11), h = Math.floor(m / 60) % 24, mi = m % 60;
    return (h % 12 === 0 ? 12 : h % 12) + ":" + (mi < 10 ? "0" : "") + mi + (h < 12 ? " a.m." : " p.m.");
  }

  gen("clk.count", CK, "C", 2, function () {
    var h1 = ri(1, 14), du = ri(4, 11), h2 = h1 + du, ty = ri(0, 3);
    if (h2 > 23) return null;
    var off = [180, 0, 360, 0][ty], step = [360, 720, 720, 360][ty], lo = 660 * h1, hi = 660 * h2, ev = [], v;
    for (v = off; v <= hi; v += step) { if (v === lo || v === hi) return null; if (v > lo && v < hi) ev.push(v); }
    var what = ["at right angles", "exactly one over the other", "pointing in exactly opposite directions", "in one straight line (either overlapping or pointing in opposite directions)"][ty];
    var per12 = [22, 11, 11, 22][ty], naive = [2 * du, du, du, 2 * du][ty], gap = ["32 8/11", "65 5/11", "65 5/11", "32 8/11"][ty], ans = ev.length;
    if (!ans || ans === naive && pick([0, 1, 1])) return null;
    return {
      q: "How many times between " + hourName(h1) + " and " + hourName(h2) + " on the same day are the two hands of a clock " + what + "?",
      ans: String(ans),
      wrong: pos([naive, naive - 1, naive + 1, ans + 1, ans - 1, naive - 2, ans + 2].filter(function (x) { return x > 0; })),
      e: "This happens " + per12 + " times in every 12 hours, once every " + gap + " minutes, not " + (per12 + (ty === 0 || ty === 3 ? 2 : 1)) + " times. In this window the first time is at about " + approxTime(ev[0]) + " and the last at about " + approxTime(ev[ev.length - 1]) + ", and stepping " + gap + " minutes at a time gives " + ans + " in all. Counting " + (naive / du) + " for each of the " + du + " hours gives " + naive + ", which " + (naive === ans ? "happens to match here, but check the hours around " : "is wrong because of the hours around ") + ["3 and 9 o'clock", "12 o'clock", "6 o'clock", "6 and 12 o'clock"][ty] + "."
    };
  });

  /* ================= Two-Part Analysis ================= */
  var TP = "Two-Part Analysis";

  gen("tpa.mix", TP, "G", 2, function () {
    var p = ri(2, 9) * 5, q = ri(4, 18) * 5, x = ri(4, 40), y = ri(4, 40), w = ri(2, 20), V = x + y + w, r = (p * x + q * y) / V;
    if (q - p < 15 || !G.isInt(r) || x === y) return null;
    r = Math.round(r);
    var c = pick([{ a: "acid", who: "A chemist" }, { a: "sugar", who: "A juice maker" }, { a: "alcohol", who: "A lab assistant" }, { a: "salt", who: "A food technologist" }]);
    var fm = function (u, v) { return u + " litres of P and " + v + " litres of Q"; }, wr = [fm(y, x)], s = x + y;
    var x1 = V * (q - r) / (q - p), x2 = s * (q - r) / (q - p);
    if (G.isInt(x1) && x1 > 0 && x1 < V) wr.push(fm(Math.round(x1), V - Math.round(x1)));
    if (G.isInt(x2) && x2 > 0 && x2 < s) wr.push(fm(Math.round(x2), s - Math.round(x2)));
    [2, -2, 4, -4, 1].forEach(function (d) { if (x + d > 0 && y - d > 0) wr.push(fm(x + d, y - d)); });
    return {
      q: c.who + " mixes some of solution P, which is " + p + "% " + c.a + ", with some of solution Q, which is " + q + "% " + c.a + ", and then adds " + w + " litres of water. The result is " + V + " litres of a solution that is " + r + "% " + c.a + ". How many litres of P and how many litres of Q were used?",
      ans: fm(x, y), wrong: wr,
      e: "P and Q together make " + V + " − " + w + " = " + s + " litres. The " + c.a + " is " + r + "% of " + V + " = " + n(r * V / 100) + " litres, all of it from P and Q. So " + (p / 100) + "x + " + (q / 100) + "y = " + n(r * V / 100) + " with x + y = " + s + ", giving x = " + x + " and y = " + y + ". Check: " + n(p * x / 100) + " + " + n(q * y / 100) + " = " + n(r * V / 100) + ". Applying " + r + "% to only the " + s + " litres of P and Q ignores the water."
    };
  });

  var WORKP = null;
  function workPairs() {
    if (WORKP) return WORKP;
    WORKP = {};
    for (var a = 4; a <= 60; a++) for (var b = a + 1; b <= 60; b++) if ((a * b) % (a + b) === 0) { var T = a * b / (a + b); (WORKP[T] = WORKP[T] || []).push([a, b]); }
    return WORKP;
  }

  gen("tpa.work", TP, "G", 3, function () {
    var W = workPairs(), Ts = Object.keys(W).filter(function (t) { return W[t].length >= 3; }), T = +pick(Ts), pr = pick(W[T]), nm = G.names(2);
    var a = pr[0], b = pr[1];
    if (pick([0, 1])) { a = pr[1]; b = pr[0]; }
    var x = ri(2, a - 1), y = b * (a - x) / a;
    if (!G.isInt(y) || y === x || y < 2) return null;
    y = Math.round(y);
    var job = pick(["paint a hall", "dig a trench", "type a manuscript", "tile a floor", "audit a set of accounts", "weed a field"]);
    var fm = function (u, v) { return nm[0] + " " + u + " days, " + nm[1] + " " + v + " days"; };
    var others = G.shuffle(W[T].filter(function (o) { return o !== pr; })).map(function (o) { return (a < b) === (o[0] < o[1]) ? fm(o[0], o[1]) : fm(o[1], o[0]); });
    var e;
    if (y > x) e = "See the second job as " + x + " days of both working together plus " + (y - x) + " more days of " + nm[1] + " alone. Together they do " + x + "/" + T + " of the job in " + x + " days, so " + nm[1] + " does the remaining " + G.frac(T - x, T) + " in " + (y - x) + " days and needs " + b + " days for the whole job. Then 1/" + T + " − 1/" + b + " = 1/" + a + ", so " + nm[0] + " needs " + a + " days.";
    else e = "See the second job as " + y + " days of both working together plus " + (x - y) + " more days of " + nm[0] + " alone. Together they do " + y + "/" + T + " of the job in " + y + " days, so " + nm[0] + " does the remaining " + G.frac(T - y, T) + " in " + (x - y) + " days and needs " + a + " days for the whole job. Then 1/" + T + " − 1/" + a + " = 1/" + b + ", so " + nm[1] + " needs " + b + " days.";
    return {
      q: nm[0] + " and " + nm[1] + ", working together, can " + job + " in " + T + " days. On a second, identical job, " + nm[0] + " works alone for " + x + " days and then leaves, and " + nm[1] + " finishes the rest alone in " + y + " more days. How many days would each of them take to do the job alone?",
      ans: fm(a, b),
      wrong: [others[0], fm(b, a), fm(2 * x, 2 * y), others[1], fm(x + y, T), fm(a + 2, b + 3)],
      e: e + " Several pairs give " + T + " days together, so the second job is what picks out the right one."
    };
  });

  gen("tpa.buy", TP, "G", 2, function () {
    var it = pick([["pens", "notebooks"], ["samosas", "kachoris"], ["saplings", "pots"], ["folders", "staplers"], ["candles", "lamps"], ["erasers", "sharpeners"]]);
    var p = ri(4, 24), q = ri(5, 30), S = ri(4 * p * q, 7 * p * q), who = pick(GIRLS.concat(BOYS)), sols = [], x, y;
    if (p === q || G.gcd(p, q) !== 1 || S > 2500) return null;
    for (x = 1; x * p < S; x++) { y = (S - x * p) / q; if (G.isInt(y) && y >= 1) sols.push([x, Math.round(y)]); }
    if (sols.length < 4) return null;
    var ty = ri(0, 2), key = [function (s) { return s[0] + s[1]; }, function (s) { return -(s[0] + s[1]); }, function (s) { return Math.abs(s[0] - s[1]); }][ty];
    var srt = sols.slice().sort(function (u, v) { return key(u) - key(v); });
    if (key(srt[0]) === key(srt[1])) return null;
    var cond = ["bought as few items as possible", "bought as many items as possible", "kept the two numbers as close to each other as possible"][ty];
    var fm = function (s) { return s[0] + " " + it[0] + " and " + s[1] + " " + it[1]; };
    return {
      q: who + " spent exactly " + G.rs(S) + " on " + it[0] + " at " + G.rs(p) + " each and " + it[1] + " at " + G.rs(q) + " each, buying at least one of each. Subject to that, " + who + " " + cond + ". How many of each were bought?",
      ans: fm(srt[0]),
      wrong: [srt[1], srt[srt.length - 1], srt[2], srt[3]].map(fm),
      e: "Solve " + p + "x + " + q + "y = " + n(S) + " in positive whole numbers. Since " + p + " and " + q + " share no factor, from one solution to the next x changes by " + q + " and y by " + p + ". All solutions (x, y): " + sols.map(function (s) { return "(" + s[0] + ", " + s[1] + ")"; }).join(", ") + ". " + ["The item count x + y is smallest", "The item count x + y is largest", "The gap between x and y is smallest"][ty] + " for (" + srt[0][0] + ", " + srt[0][1] + "). Every option fits the bill amount, so only the last condition separates them."
    };
  });

  gen("tpa.meet", TP, "G", 3, function () {
    var pr = pick([[1, 4], [4, 9], [2, 8], [9, 16], [3, 12], [4, 16], [8, 18], [5, 20], [4, 25], [9, 25], [4.5, 8], [2.5, 10], [1, 9], [2, 18]]);
    var a = pr[0], b = pr[1], t = Math.sqrt(a * b), Ds = [], D;
    for (D = 60; D <= 1500; D += 10) if (G.isInt(D / (t + a)) && G.isInt(D / (t + b))) Ds.push(D);
    if (!Ds.length) return null;
    D = pick(Ds);
    var s1 = Math.round(D / (t + a)), s2 = Math.round(D / (t + b)), nm = G.names(2), towns = G.sample(["Rampur", "Sonpur", "Devgarh", "Chandpur", "Madhopur", "Lakhanpur", "Shivpuri", "Ratangarh", "Kishanpur", "Belapur"], 2);
    if (s1 > 110 || s2 < 20) return null;
    var hrs = function (h) { return G.isInt(h) ? h + " hour" + (h === 1 ? "" : "s") : Math.floor(h) + " hours 30 minutes"; };
    var fm = function (u, v) { return nm[0] + " " + n(u) + " km/h, " + nm[1] + " " + n(v) + " km/h"; }, C = s1 + s2, wr = [fm(s2, s1)];
    var r1x = C * b / (a + b), h1 = D / (2 * a), h2 = D / (2 * b);
    if (G.isInt(r1x)) wr.push(fm(r1x, C - r1x));
    if (G.isInt(h1) && G.isInt(h2) && h1 <= 150) wr.push(fm(h1, h2));
    wr.push(fm(s1 + 5, s2 - 5), fm(s1 + 10, s2 + 10), fm(s1 - 5, s2 + 5));
    return {
      q: nm[0] + " drives from " + towns[0] + " to " + towns[1] + " and " + nm[1] + " drives from " + towns[1] + " to " + towns[0] + " along the same " + n(D) + " km road. Both start at the same moment and keep constant speeds. After they cross each other, " + nm[0] + " takes " + hrs(a) + " more to reach " + towns[1] + " and " + nm[1] + " takes " + hrs(b) + " more to reach " + towns[0] + ". What are their speeds?",
      ans: fm(s1, s2), wrong: wr,
      e: "Let them meet after t hours. The stretch " + nm[0] + " covers in " + n(a) + " hours after the meeting is the stretch " + nm[1] + " covered in t hours, and the stretch " + nm[1] + " covers in " + n(b) + " hours took " + nm[0] + " t hours. So the speed ratio is t/" + n(a) + " = " + n(b) + "/t, giving t² = " + n(a * b) + " and t = " + n(t) + ". " + nm[0] + "'s whole trip takes " + n(t + a) + " hours: " + n(D) + "/" + n(t + a) + " = " + s1 + " km/h. " + nm[1] + "'s takes " + n(t + b) + " hours: " + n(D) + "/" + n(t + b) + " = " + s2 + " km/h. The one who needs less time after the meeting is the faster one."
    };
  });

  /* ================= Extra tips ================= */
  G.tips(DI, [
    "For 'highest percentage growth', compare new/old ratios. The biggest absolute rise is usually a decoy sitting on a big base.",
    "A group's overall ratio or average comes from the two totals. Never average the row ratios unless the rows are the same size.",
    "A share can fall while the amount rises, if the total grows faster. Decide which of the two the question asks for.",
    "Three sets: (sum of the three counts) − (people in at least one) = exactly two + 2 × all three."
  ]);
  G.tips(GT, [
    "For 'wins needed to be sure', build the worst case: k + 1 teams beat everyone else and split their own matches evenly.",
    "With 3 for a win and 1 each for a draw, every draw removes one point from the total: draws = 3 × matches − total points.",
    "Seeded knockout with no upsets: the seeds in a match add up to (players left in that round) + 1. After an upset, the winner takes over the loser's slot."
  ]);
  G.tips(OR, [
    "Two people counted from opposite ends with m between them: total is a + b + m, or a + b − m − 2 if the counts overlap. Check that the overlap is possible.",
    "Overall rank − rank within your own group = number of the other group ranked above you."
  ]);
  G.tips(CB, [
    "a × b × c block: none (a − 2)(b − 2)(c − 2), two faces 4[(a − 2) + (b − 2) + (c − 2)], one face 2[(a − 2)(b − 2) + (b − 2)(c − 2) + (a − 2)(c − 2)].",
    "x, y, z cuts along the three directions give (x + 1)(y + 1)(z + 1) pieces. Most pieces: split the cuts evenly. Fewest cuts: pick three factors close together.",
    "Some faces unpainted: in each direction count painted outer layers (0, 1 or 2) and unpainted layers, then multiply across the three directions."
  ]);
  G.tips(CK, [
    "Hands overlap 11 times and are at right angles 22 times in 12 hours. Overlaps are 65 5/11 minutes apart.",
    "Time for the minute hand to gain x° on the hour hand = x × 2/11 minutes.",
    "A clock that loses g minutes an hour shows 60 − g minutes per real hour: real time = shown time × 60/(60 − g)."
  ]);
  G.tips(TP, [
    "Two travellers who cross and then take a and b hours more: they met after √(ab) hours, and speeds are in the ratio √b : √a.",
    "When every option satisfies the main equation, the extra condition decides. List all whole-number solutions before choosing."
  ]);
})();
