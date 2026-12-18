// Shared helpers for the question files. Load this before every bank-*.js and gen-*.js file.
//
// Written questions:   var f = G.add(section, topic, exam);  f(id, difficulty, question, options, answerIndex, explanation, extra)
// Generated questions: G.gen({ id, s, t, x, d, make: function () { return { q, e, ans, wrong: [...] }; } })
// Tricks per topic:    G.tips(topic, ["...", "..."])
(function () {
  "use strict";
  var W = window;
  W.QUESTIONS = W.QUESTIONS || [];
  W.GEN = W.GEN || [];
  W.TIPS = W.TIPS || {};
  var G = W.G = {};

  G.add = function (s, t, x) {
    return function (id, d, q, o, a, e, m) {
      W.QUESTIONS.push(Object.assign({ id: id, s: s, t: t, x: x, d: d, q: q, o: o, a: a, e: e }, m || {}));
    };
  };
  G.gen = function (def) { W.GEN.push(def); };
  G.tips = function (topic, list) { W.TIPS[topic] = (W.TIPS[topic] || []).concat(list); };

  /* ---- random ---- */
  G.ri = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  G.pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  G.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  G.sample = function (arr, k) { return G.shuffle(arr).slice(0, k); };
  var NAMES = ["Anu", "Bharat", "Charu", "Dev", "Esha", "Farid", "Gauri", "Hari", "Isha", "Jatin", "Kavya", "Lalit", "Meera", "Nikhil", "Ojas", "Priya", "Rohan", "Sana", "Tarun", "Uma", "Varun", "Zoya"];
  G.names = function (k) { return G.sample(NAMES, k); };

  /* ---- arithmetic ---- */
  G.gcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; };
  G.lcm = function (a, b) { return a / G.gcd(a, b) * b; };
  G.fact = function (n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; };
  G.C = function (n, r) { if (r < 0 || r > n) return 0; r = Math.min(r, n - r); var v = 1; for (var i = 1; i <= r; i++) v = v * (n - r + i) / i; return Math.round(v); };
  G.round = function (x, dp) { var m = Math.pow(10, dp == null ? 2 : dp); return Math.round((x + Number.EPSILON) * m) / m; };
  G.isInt = function (x) { return Math.abs(x - Math.round(x)) < 1e-9; };

  /* ---- formatting ---- */
  // 37500 -> "37,500"; 12.5 -> "12.5"; at most 2 decimals.
  G.n = function (x) { return G.round(x, 2).toLocaleString("en-IN", { maximumFractionDigits: 2 }); };
  G.rs = function (x) { return "₹" + G.n(x); };
  // Reduced fraction: frac(6, 8) -> "3/4"; frac(4, 2) -> "2".
  G.frac = function (p, q) {
    if (q < 0) { p = -p; q = -q; }
    var g = G.gcd(p, q) || 1; p /= g; q /= g;
    return q === 1 ? String(p) : p + "/" + q;
  };
  G.ratio = function (a, b) { var g = G.gcd(a, b) || 1; return a / g + " : " + b / g; };

  /* ---- turn a generator definition into one question ---- */
  G.build = function (def) {
    var r = def.make(G), o, a;
    if (r.o) { o = r.o; a = r.a; }
    else {
      var ans = String(r.ans), seen = {}, wrong = [];
      seen[ans] = 1;
      (r.wrong || []).forEach(function (w) { w = String(w); if (!seen[w]) { seen[w] = 1; wrong.push(w); } });
      if (wrong.length < 3) throw new Error(def.id + ": fewer than 3 distinct wrong options");
      o = G.shuffle([ans].concat(wrong.slice(0, 3)));
      a = o.indexOf(ans);
    }
    return { id: def.id, s: def.s, t: def.t, x: def.x, d: def.d, q: r.q, o: o, a: a, e: r.e, p: r.p, tbl: r.tbl, k: r.k || def.k, gen: 1, fix: 1 };
  };
})();
