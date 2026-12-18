// Generators for the eight arithmetic topics (ids start with "ar.").
// Percentages, Profit & Loss, Simple & Compound Interest, Ratio & Proportion,
// Mixtures & Alligation, Averages, Time, Speed & Distance, Time & Work.
(function () {
  "use strict";
  var G = window.G;
  var ri = G.ri, pick = G.pick, n = G.n, rs = G.rs, isInt = G.isInt, gcd = G.gcd, lcm = G.lcm;
  var QS = "Quant";

  function pc(x) { return n(x) + "%"; }
  function clean(x, dp) { return isInt(x * Math.pow(10, dp == null ? 2 : dp)); }
  function U(unit) { return function (v) { return n(v) + " " + unit; }; }
  // Wrong options: the plausible values first, then fallbacks around the answer.
  function wr(a, cands, fmt, step, dp) {
    fmt = fmt || n; dp = dp == null ? 2 : dp;
    if (!step) step = isInt(a) ? Math.max(1, Math.round(Math.abs(a) / 10)) : 0.5;
    var out = [];
    cands.concat([a + step, a - step, a + 2 * step, a - 2 * step, a + 3 * step]).forEach(function (v) {
      if (typeof v === "number" && isFinite(v)) { v = G.round(v, dp); if (v > 0) out.push(fmt(v)); }
    });
    return out;
  }
  // p/q as a mixed number: mixed(31, 3) -> "10 1/3".
  function mixed(p, q) {
    var g = gcd(p, q) || 1; p /= g; q /= g;
    if (q === 1) return String(p);
    var w = Math.floor(p / q), r = p - w * q;
    return w ? w + " " + r + "/" + q : r + "/" + q;
  }
  function hm(mins) {
    mins = Math.round(mins);
    var h = Math.floor(mins / 60), m = mins % 60;
    if (!h) return m + " min";
    return h + " h" + (m ? " " + m + " min" : "");
  }
  function sg(v) { return (v < 0 ? "−" : "") + n(Math.abs(v)); }
  function one() { return G.names(1)[0]; }
  function plf(v) { v = G.round(v, 2); return Math.abs(v) < 0.005 ? "No profit, no loss" : n(Math.abs(v)) + "% " + (v > 0 ? "profit" : "loss"); }

  /* ============================ PERCENTAGES ============================ */

  G.gen({
    id: "ar.pct.succ", s: QS, t: "Percentages", x: "GC", d: 2, k: "Successive changes",
    make: function () {
      var a = pick([10, 20, 25, 30, 40, 50, 60]), b = pick([10, 15, 20, 25, 30, 40]), c = pick([5, 10, 20, 25]);
      var f = (100 + a) * (100 - b) * (100 - c) / 1e6;
      if (!isInt(f * 1000) || Math.abs(f - 1) < 0.005) return this.make();
      var P = ri(4, 80) * 500, fin = P * f;
      if (!isInt(fin)) return this.make();
      fin = Math.round(fin);
      var diff = Math.abs(fin - P), up = fin > P, net = G.round(Math.abs(f - 1) * 100, 1);
      var it = pick(["washing machine", "bicycle", "microwave oven", "sofa", "mobile phone", "refrigerator", "study table", "ceiling fan"]);
      var add = Math.abs(a - b - c), addP = add ? Math.round(diff * 100 / add / 50) * 50 : P * 2;
      return {
        q: "A shop raised the price of a " + it + " by " + a + "%. When sales slowed, it cut the new price by " + b + "%, and during a festival it took a further " + c + "% off. The final price is " + rs(diff) + (up ? " more" : " less") + " than the original price. What was the original price?",
        ans: rs(P),
        wrong: wr(P, [addP, fin, P * (100 + a) / 100, Math.round(diff * 100 / (net + 5) / 50) * 50], rs, 500, 0),
        e: "The changes multiply: " + (100 + a) + "% × " + (100 - b) + "% × " + (100 - c) + "% = " + n(f * 100) + "% of the original, a net " + (up ? "rise" : "fall") + " of " + n(net) + "%. So " + n(net) + "% of the original price is " + rs(diff) + ", and the original price is " + rs(P) + ". Adding the percentages (" + a + " − " + b + " − " + c + ") is the trap, because each change acts on a new base."
      };
    }
  });

  G.gen({
    id: "ar.pct.consume", s: QS, t: "Percentages", x: "GC", d: 2, k: "Price and quantity",
    make: function () {
      var up = pick([true, false]), p = pick([10, 20, 25, 12.5, 40, 30, 37.5, 15, 4]);
      var O = pick([20, 24, 30, 32, 36, 40, 45, 48, 50, 60, 64, 72, 80, 90, 96, 100, 120, 150, 160, 200]);
      var sg = up ? 1 : -1, base = 100 + sg * p, R = O * base / 100;
      if (!isInt(R * 2)) return this.make();
      var q0 = ri(4, 60), X = O * q0, q1 = X / R;
      if (!isInt(q1)) return this.make();
      q1 = Math.round(q1);
      var k = Math.abs(q1 - q0);
      if (k < 1) return this.make();
      var it = pick(["sugar", "rice", "wheat flour", "tur dal", "tea", "jaggery", "coffee powder"]);
      var askOld = pick([true, false]), ans = askOld ? O : R;
      return {
        q: "The price of " + it + " " + (up ? "rises" : "falls") + " by " + p + "%. As a result, a household can buy " + k + " kg " + (up ? "less" : "more") + " of it for " + rs(X) + " than it could before. What " + (askOld ? "was the price per kg before the change" : "is the price per kg after the change") + "?",
        ans: rs(ans),
        wrong: wr(ans, askOld ? [R, O * (100 - sg * p) / 100, O * 100 / base] : [O, R * base / 100, R * 100 / base], rs, 5),
        e: "The money spent is fixed at " + rs(X) + ", so quantity moves inversely to price. The price becomes " + n(base) + "/100 of the old price, so the quantity becomes 100/" + n(base) + " of the old quantity: a " + (up ? "fall" : "rise") + " of " + p + "/" + n(base) + " of the old quantity. That change is " + k + " kg, so the old quantity was " + k + " × " + n(base) + "/" + p + " = " + q0 + " kg. Old price = " + rs(X) + " ÷ " + q0 + " = " + rs(O) + " per kg, and the new price is " + rs(R) + " per kg."
      };
    }
  });

  G.gen({
    id: "ar.pct.exam", s: QS, t: "Percentages", x: "GC", d: 2, k: "Pass marks",
    make: function () {
      var M = pick([200, 250, 300, 400, 500, 600, 700, 750, 800, 900, 1000, 1200]);
      var a = ri(22, 38), b = a + ri(6, 24);
      var lo = M * a / 100, hi = M * b / 100;
      if (!isInt(lo) || !isInt(hi) || hi - lo < 14) return this.make();
      lo = Math.round(lo); hi = Math.round(hi);
      var Pm = ri(lo + 5, hi - 5), m = Pm - lo, nn = hi - Pm, pp = Pm / M * 100;
      if (!clean(pp, 1) || m === nn) return this.make();
      var nm = G.names(2), ask = pick(["max", "pass", "pct"]);
      var q = "In an examination, " + nm[0] + " scores " + a + "% of the maximum marks and fails by " + m + " marks. " + nm[1] + " scores " + b + "% of the maximum marks and gets " + nn + " marks more than the pass mark. ";
      var e = "The gap between the two scores is " + (b - a) + "% of the maximum, and it equals " + m + " + " + nn + " = " + (m + nn) + " marks. So the maximum is " + n(M) + ". Pass mark = " + a + "% of " + n(M) + " + " + m + " = " + lo + " + " + m + " = " + Pm + ", which is " + pc(pp) + " of the maximum.";
      if (ask === "max") return { q: q + "What is the maximum mark?", ans: n(M), wrong: wr(M, [M + 100, M - 100, M + 50, M - 50], n, 50, 0), e: e };
      if (ask === "pass") return { q: q + "What is the pass mark?", ans: n(Pm), wrong: wr(Pm, [lo, hi, Math.round(M * (a + b) / 200), hi + nn], n, 10, 0), e: e };
      return { q: q + "What percent of the maximum marks is needed to pass?", ans: pc(pp), wrong: wr(pp, [(a + b) / 2, G.round(a + (b - a) * nn / (m + nn), 1), G.round(Pm / hi * 100, 1), G.round(lo / Pm * 100, 1)], pc, 1.5), e: e };
    }
  });

  G.gen({
    id: "ar.pct.save", s: QS, t: "Percentages", x: "GC", d: 2, k: "Income, spending, savings",
    make: function () {
      var w = pick([10, 15, 20, 25, 30, 40]), j = pick([5, 10, 15, 20, 25]), s = pick([-20, -10, 30, 35, 40, 45, 50, 60, 70, 80]);
      var i = j + w * (s - j) / 100;
      if (!clean(i, 1) || Math.abs(i) < 0.05) return this.make();
      i = G.round(i, 1);
      var nm = one(), askSave = pick([true, false]), ans = askSave ? w : 100 - w;
      var ch = function (v) { return (v > 0 ? "rose by " : "fell by ") + n(Math.abs(v)) + "%"; };
      return {
        q: "Last year " + nm + " spent part of the year's income and saved the rest. This year " + nm + "'s income " + ch(i) + ", spending " + ch(j) + " and savings " + ch(s) + ". What percent of last year's income did " + nm + " " + (askSave ? "save" : "spend") + "?",
        ans: pc(ans),
        wrong: wr(ans, [100 - ans, Math.abs(s - j) < 100 && Math.abs(s - j) !== ans ? Math.abs(s - j) : ans + 10, askSave ? w / 2 : 100 - w / 2, askSave ? w + 5 : 95 - w], pc, 5),
        e: "Income = spending + savings, so the change in income (" + sg(i) + "%) is the weighted average of the change in spending (" + j + "%) and the change in savings (" + sg(s) + "%), weighted by last year's amounts. By alligation, spending : savings = " + n(Math.abs(s - i)) + " : " + n(Math.abs(i - j)) + " = " + (100 - w) + " : " + w + ". So " + nm + " saved " + w + "% and spent " + (100 - w) + "% of last year's income."
      };
    }
  });

  G.gen({
    id: "ar.pct.groups", s: QS, t: "Percentages", x: "GC", d: 3, k: "Percent of a subgroup",
    make: function () {
      var m = pick([40, 45, 48, 50, 52, 55, 60, 64]), a = ri(10, 18) * 5, b = ri(6, 17) * 5;
      if (a === b) return this.make();
      var L = (m * a + (100 - m) * b) / 100;
      if (!clean(L, 1)) return this.make();
      L = G.round(L, 1);
      var yesM = G.round(m * a / 100, 2), yesW = G.round(L - yesM, 2), noW = G.round(100 - m - yesW, 2), noM = G.round(m - yesM, 2), no = G.round(100 - L, 1);
      var askW = pick([true, false]), ans = (askW ? noW : noM) / no * 100;
      if (!clean(ans, 1)) return this.make();
      ans = G.round(ans, 1);
      var c = pick([["are literate", "illiterate adults", "are literate", "are not"], ["own a smartphone", "adults without a smartphone", "own one", "do not"], ["have a bank account", "adults without a bank account", "have one", "do not"], ["hold a driving licence", "adults without a driving licence", "hold one", "do not"], ["are graduates", "non-graduate adults", "are graduates", "are not"]]);
      var place = pick(["a town", "a village", "a housing colony", "a district"]);
      return {
        q: "In " + place + ", " + m + "% of the adults are men and the rest are women. " + a + "% of the men " + c[0] + ", and " + n(L) + "% of all the adults " + c[0] + ". What percent of the " + c[1] + " are " + (askW ? "women" : "men") + "?",
        ans: pc(ans),
        wrong: wr(ans, [100 - ans, askW ? 100 - b : 100 - a, askW ? noW : noM, askW ? 100 - m : m], pc, 5),
        e: "Take 100 adults: " + m + " men and " + (100 - m) + " women. Men who " + c[2] + ": " + a + "% of " + m + " = " + n(yesM) + ", so men who " + c[3] + ": " + n(noM) + ". Women who " + c[2] + ": " + n(L) + " − " + n(yesM) + " = " + n(yesW) + ", so women who " + c[3] + ": " + (100 - m) + " − " + n(yesW) + " = " + n(noW) + ". In all " + n(no) + " adults " + c[3] + ", and " + (askW ? "women" : "men") + " are " + n(askW ? noW : noM) + "/" + n(no) + " = " + pc(ans) + " of them. The base is the " + c[1] + ", not all adults and not all " + (askW ? "women" : "men") + "."
      };
    }
  });

  G.gen({
    id: "ar.pct.elect", s: QS, t: "Percentages", x: "GC", d: 3, k: "Election, shifting base",
    make: function () {
      var x = pick([10, 20, 25, 30, 40, 36, 28, 15]), y = pick([5, 10, 20, 4, 2, 12.5, 8]);
      var v = (100 - x) * (100 - y) / 100;
      if (!clean(v, 1)) return this.make();
      v = G.round(v, 1);
      var w = Math.ceil(v / 2) + ri(1, 9);
      if (w >= v - 5) return this.make();
      var mg = G.round(2 * w - v, 1), N = ri(10, 240) * 1000, M = N * mg / 100, los = N * (v - w) / 100;
      if (!isInt(M) || !isInt(los) || !isInt(N * v / 100)) return this.make();
      M = Math.round(M); los = Math.round(los);
      var askN = pick([true, false]);
      var q = "A constituency chooses between two candidates. " + x + "% of the voters on the roll did not vote, and " + y + "% of the votes cast were declared invalid. The winner's votes equalled " + w + "% of the voters on the roll, and the winner won by " + n(M) + " votes. ";
      var e = "Let the roll be 100. Votes cast = " + (100 - x) + ", of which " + (100 - y) + "% are valid: " + n(v) + ". The winner has " + w + " (a percent of the roll, not of the valid votes), so the loser has " + n(v) + " − " + w + " = " + n(v - w) + " and the margin is " + n(mg) + ". So " + n(mg) + "% of the roll = " + n(M) + ", the roll has " + n(N) + " voters and the loser got " + n(los) + " votes.";
      if (askN) return { q: q + "How many voters are on the roll?", ans: n(N), wrong: wr(N, [Math.round(N * v / 100), Math.round(M * 100 / (2 * w - (100 - x))), Math.round(N * (100 - x) / 100), Math.round(M * 100 / (2 * w - (100 - y)))], n, 5000, 0), e: e };
      return { q: q + "How many valid votes did the loser get?", ans: n(los), wrong: wr(los, [Math.round(N * w / 100), Math.round(N * (100 - w) / 100), Math.round(N * (100 - x - w) / 100), Math.round(N * v / 100 * (100 - w) / 100)], n, 1000, 0), e: e };
    }
  });

  G.gen({
    id: "ar.pct.dry", s: QS, t: "Percentages", x: "GC", d: 3, k: "Moisture loss and pricing",
    make: function () {
      var m1 = ri(15, 65), m2 = pick([4, 5, 8, 10, 12, 15, 20]);
      if (m1 < m2 + 8) return this.make();
      var r = (100 - m1) / (100 - m2);
      if (!isInt(r * 20)) return this.make();
      var a = ri(8, 60), g = pick([5, 8, 10, 12, 15, 20, 25, 26, 30, 35, 40, 44, 50, 60, 68, 80]);
      var price = a * (100 + g) / (100 * r);
      if (!isInt(price * 2)) return this.make();
      var Wt = ri(4, 40) * 50, dw = Wt * r;
      if (!isInt(dw)) return this.make();
      dw = Math.round(dw);
      var it = pick(["paddy", "turmeric", "groundnut", "red chillies", "ginger", "maize", "copra"]);
      return {
        q: "A trader buys " + n(Wt) + " kg of freshly harvested " + it + " at " + rs(a) + " per kg. By weight, " + m1 + "% of it is moisture. He dries it until moisture is " + m2 + "% of the weight and then sells the whole dried stock. At what price per kg must he sell it to gain " + g + "% on his outlay?",
        ans: rs(price),
        wrong: wr(price, [a * (100 + g) / 100, a * (100 + g) / (100 - (m1 - m2)), a / r, a * (100 + g) / 100 * r], rs, 2),
        e: "The dry matter does not change: " + (100 - m1) + "% of " + n(Wt) + " = " + n(Wt * (100 - m1) / 100) + " kg. After drying this is " + (100 - m2) + "% of the weight, so the dried stock weighs " + n(dw) + " kg. Outlay = " + rs(Wt * a) + ", so he needs " + rs(Wt * a * (100 + g) / 100) + ", which is " + rs(price) + " per kg. Adding " + g + "% to the buying price ignores the weight lost, and subtracting " + m1 + " − " + m2 + " percentage points uses the wrong base."
      };
    }
  });

  /* ============================ PROFIT & LOSS ============================ */

  G.gen({
    id: "ar.pl.mark", s: QS, t: "Profit & Loss", x: "GC", d: 2, k: "Mark-up and successive discounts",
    make: function () {
      var m = pick([20, 25, 30, 40, 50, 60, 75, 80]), d1 = pick([10, 15, 20, 25, 30]), d2 = pick([4, 5, 8, 10, 12.5]);
      var f = (100 + m) * (100 - d1) * (100 - d2) / 1e6, pp = (f - 1) * 100;
      if (!clean(pp, 1) || Math.abs(pp) < 1) return this.make();
      pp = G.round(pp, 1);
      var CP = ri(4, 90) * 100, X = CP * pp / 100;
      if (!isInt(X)) return this.make();
      X = Math.abs(Math.round(X));
      var MP = CP * (100 + m) / 100, gain = pp > 0, askMP = pick([true, false]), ans = askMP ? MP : CP;
      var it = pick(["ceiling fan", "pressure cooker", "wrist watch", "school bag", "pair of shoes", "table lamp", "mixer grinder"]);
      var add = Math.abs(m - d1 - d2), addCP = add ? Math.round(X * 100 / add / 50) * 50 : CP * 2;
      return {
        q: "A dealer marks a " + it + " " + m + "% above its cost price. He allows a discount of " + d1 + "% and, for payment in cash, a further " + d2 + "% off the reduced price. On a cash sale he makes a " + (gain ? "profit" : "loss") + " of " + rs(X) + ". What is the " + (askMP ? "marked price" : "cost price") + "?",
        ans: rs(ans),
        wrong: wr(ans, askMP ? [CP, addCP * (100 + m) / 100, Math.round(CP * f), addCP] : [MP, addCP, Math.round(CP * f), Math.round(X * 100 / (Math.abs(pp) + 5) / 50) * 50], rs, 100, 0),
        e: "Selling price = cost × " + (100 + m) + "% × " + (100 - d1) + "% × " + (100 - d2) + "% = " + n(100 + pp) + "% of cost, a " + (gain ? "profit" : "loss") + " of " + n(Math.abs(pp)) + "%. So " + n(Math.abs(pp)) + "% of cost = " + rs(X) + ", cost = " + rs(CP) + " and marked price = " + rs(MP) + ". The mark-up and the discounts cannot simply be added and subtracted."
      };
    }
  });

  G.gen({
    id: "ar.pl.pair", s: QS, t: "Profit & Loss", x: "GC", d: 2, k: "Two articles, equal selling price",
    make: function () {
      var p = pick([5, 10, 15, 20, 25, 30, 40, 50]), l = pick([5, 10, 15, 20, 25, 30, 40]);
      var k = ri(2, 40) * 10, C1 = k * (100 - l), C2 = k * (100 + p), T = C1 + C2, S = k * (100 + p) * (100 - l) / 100;
      var it = pick(["second-hand scooters", "used laptops", "cows", "antique clocks", "refurbished phones", "bicycles", "sewing machines"]);
      var ask = pick(["loss", "profit", "sp", "net"]);
      var q = "A dealer bought two " + it + " for " + rs(T) + " in all. He sold one at a profit of " + p + "% and the other at a loss of " + l + "%, and found that both had fetched the same price. ";
      var net = 2 * S - T;
      var e = "Let the costs be x (sold at a profit) and y (sold at a loss). " + (100 + p) + "% of x = " + (100 - l) + "% of y, so x : y = " + G.ratio(100 - l, 100 + p) + ". Splitting " + rs(T) + " in this ratio gives x = " + rs(C1) + " and y = " + rs(C2) + ". Each was sold for " + rs(S) + ", so overall he " + (net === 0 ? "broke even" : (net > 0 ? "gained " : "lost ") + rs(Math.abs(net))) + ".";
      if (ask === "net" && net === 0) ask = "loss";
      if (ask === "loss") return { q: q + "What did he pay for the one sold at a loss?", ans: rs(C2), wrong: wr(C2, [C1, T / 2, Math.round(T * (100 + l) / (200 + l - p)), S], rs, 100, 0), e: e };
      if (ask === "profit") return { q: q + "What did he pay for the one sold at a profit?", ans: rs(C1), wrong: wr(C1, [C2, T / 2, Math.round(T * (100 - p) / (200 + l - p)), S], rs, 100, 0), e: e };
      if (ask === "sp") return { q: q + "At what price did he sell each?", ans: rs(S), wrong: wr(S, [T / 2, C1, C2, Math.round(T / 2 * (100 + p - l) / 100)], rs, 100, 0), e: e };
      var f2 = function (v) { return (v > 0 ? "Profit of " : "Loss of ") + rs(Math.abs(v)); };
      var naive = Math.round(T / 2 * (p - l) / 100);
      var o = [f2(net)], seen = {}; seen[o[0]] = 1;
      [f2(-net), naive ? f2(naive) : f2(net * 2), f2(Math.round(T * (p - l) / 100) || net * 3), f2(net * 2), f2(-net * 2), f2(net + 100)].forEach(function (z) { if (!seen[z] && o.length < 4) { seen[z] = 1; o.push(z); } });
      o = G.shuffle(o);
      return { q: q + "What was his overall profit or loss?", o: o, a: o.indexOf(f2(net)), e: e + " Assuming the two cost the same is the trap." };
    }
  });

  G.gen({
    id: "ar.pl.part", s: QS, t: "Profit & Loss", x: "GC", d: 2, k: "Stock sold in parts",
    make: function () {
      var s1 = pick([20, 25, 30, 40, 50]), s2 = pick([10, 20, 25, 30]), rest = 100 - s1 - s2;
      if (rest < 20) return this.make();
      var p = pick([10, 15, 20, 25, 30]), q = pick([5, 10, 15, 20, 25]), g = pick([10, 12, 15, 18, 20, 25]);
      var x = (100 * g - s1 * p + s2 * q) / rest;
      if (!clean(x, 1) || x <= 0 || x > 90 || x === g) return this.make();
      x = G.round(x, 1);
      var it = pick(["onions", "apples", "tomatoes", "mangoes", "potatoes", "oranges", "bananas"]);
      return {
        q: "A wholesaler buys a consignment of " + it + ". He sells " + s1 + "% of it at a profit of " + p + "% and another " + s2 + "% of it, which is damaged, at a loss of " + q + "%. At what profit percent must he sell the remaining stock to earn " + g + "% on the whole consignment?",
        ans: pc(x),
        wrong: wr(x, [(100 * g - s1 * p - s2 * q) / rest, (100 * g - s1 * p + s2 * q) / 100, g + q - p, 100 * g / rest], pc, 2.5),
        e: "Take the total cost as 100, so the target profit is " + g + ". The first lot earns " + p + "% of " + s1 + " = " + n(s1 * p / 100) + ". The damaged lot loses " + q + "% of " + s2 + " = " + n(s2 * q / 100) + ". The remaining stock, which cost " + rest + ", must earn " + g + " − " + n(s1 * p / 100) + " + " + n(s2 * q / 100) + " = " + n(g - s1 * p / 100 + s2 * q / 100) + ", which is " + pc(x) + " of " + rest + "."
      };
    }
  });

  G.gen({
    id: "ar.pl.disc", s: QS, t: "Profit & Loss", x: "GC", d: 2, k: "Discount and profit linked",
    make: function () {
      var d1 = pick([10, 12.5, 15, 20, 25]), p = pick([8, 10, 12, 15, 20, 25, 26, 30, 35, 40, 44, 50]), d2 = d1 + pick([2.5, 5, 7.5, 10, 15]);
      var MP = ri(5, 80) * 100, CP = MP * (100 - d1) / (100 + p), X = MP * (d2 - d1) / 100;
      if (!isInt(CP) || !isInt(X)) return this.make();
      CP = Math.round(CP); X = Math.round(X);
      var SP = MP * (100 - d1) / 100;
      var it = pick(["mixer", "suitcase", "steel almirah", "study chair", "water purifier", "gas stove", "wall clock"]);
      return {
        q: "A shopkeeper allows a discount of " + d1 + "% on the marked price of a " + it + " and still makes a profit of " + p + "%. Had he allowed a discount of " + d2 + "%, his profit would have been " + rs(X) + " less. What is the cost price of the " + it + "?",
        ans: rs(CP),
        wrong: wr(CP, [MP, Math.round(MP * (100 - d2) / (100 + p)), Math.round(MP * 100 / (100 + p)), SP, Math.round(MP * (100 - p) / 100)], rs, 100, 0),
        e: "The extra discount is " + n(d2 - d1) + "% of the marked price, and it equals the lost profit of " + rs(X) + ". So the marked price is " + rs(MP) + ". The selling price at " + d1 + "% discount is " + rs(SP) + ", which is " + (100 + p) + "% of the cost. Cost = " + rs(CP) + ". Note that the discount is a percent of the marked price while the profit is a percent of the cost."
      };
    }
  });

  G.gen({
    id: "ar.pl.weight", s: QS, t: "Profit & Loss", x: "GC", d: 3, k: "False weights at both ends",
    make: function () {
      var x = ri(2, 36), y = pick([5, 10, 12, 15, 20, 25, 30]), t = pick([0, 0, 0, -5, -10, -4, -20, 10, 20, 25, 5]);
      var prof = (100 + x) * (100 + t) / (100 - y) - 100;
      if (!clean(prof, 2) || prof <= 0) return this.make();
      prof = G.round(prof, 2);
      var g1 = 1000 + 10 * x, g2 = 1000 - 10 * y;
      var bill = t === 0 ? "He bills customers at exactly the rate per kg that he pays the farmers." : (t > 0 ? "He bills customers at a rate per kg that is " + t + "% above what he pays the farmers." : "He bills customers at a rate per kg that is " + (-t) + "% below what he pays the farmers, and advertises that he sells at a loss.");
      var it = pick(["grain", "pulses", "spice", "dry fruit", "groundnut"]);
      return {
        q: "A " + it + " trader cheats at both ends. For every 1,000 g he pays a farmer for, he actually takes " + n(g1) + " g. For every 1,000 g he bills a customer for, he actually hands over " + n(g2) + " g. " + bill + " What is his real profit percent?",
        ans: pc(prof),
        wrong: wr(prof, [x + y + t, (100 + x) * (100 + y) * (100 + t) / 1e4 - 100, t ? (100 + x) * 100 / (100 - y) - 100 : y * 100 / (100 - y), x + y, (100 + x) * (100 + t) / 100 - 100 + y], pc, 2.5),
        e: "Let the farmers' rate be ₹100 per 1,000 g. He pays ₹100 and holds " + n(g1) + " g. He collects ₹" + (100 + t) + " for every " + n(g2) + " g he hands over, so the " + n(g1) + " g bring in " + (100 + t) + " × " + n(g1) + "/" + n(g2) + " = ₹" + n(100 + prof) + ". Profit = " + pc(prof) + ". The two weight tricks and the price change multiply. The selling cheat is divided, not added, because he gains on the smaller quantity he gives."
      };
    }
  });

  G.gen({
    id: "ar.pl.free", s: QS, t: "Profit & Loss", x: "GC", d: 3, k: "Free items plus discount",
    make: function () {
      var ab = pick([[2, 1], [3, 1], [4, 1], [5, 1], [5, 2], [7, 1], [3, 2], [9, 1], [7, 3], [6, 1]]), a = ab[0], b = ab[1];
      var m = pick([20, 25, 30, 40, 50, 60, 75, 80, 100, 120]), d = pick([0, 0, 5, 10, 20, 4, 12.5, 25]);
      var val = (100 + m) * (100 - d) * a / ((a + b) * 100) - 100;
      if (!clean(val, 1) || Math.abs(val) < 0.5 || val < -25) return this.make();
      val = G.round(val, 1);
      var it = pick(["shirt", "T-shirt", "towel", "notebook", "pair of socks", "coffee mug", "bedsheet"]);
      var pl2 = it.indexOf("pair") === 0 ? it.replace("pair", "pairs") : it + "s";
      var paid = a * (100 + m), paid2 = paid * (100 - d) / 100;
      var cands = [m - d - 100 * b / (a + b), (100 + m) * (100 - d) * (a - b) / (a * 100) - 100, (100 + m) * a / (a + b) - 100 - d, -val, m - d - 100 * b / a, val + 5, val - 5, val + 10];
      return {
        q: "A store marks every " + it + " " + m + "% above its cost price. During a sale it gives " + b + " free with every " + a + " bought" + (d ? ", and members get a further " + d + "% off the bill" : "") + ". What is the store's profit or loss percent when a " + (d ? "member" : "customer") + " takes home " + (a + b) + " " + pl2 + " under the offer?",
        ans: plf(val),
        wrong: cands.map(function (v) { return plf(G.round(v, 2)); }),
        e: "Take the cost as 100 each, so the " + (a + b) + " " + pl2 + " cost the store " + (100 * (a + b)) + ". The customer pays the marked price of " + (100 + m) + " for only " + a + " of them: " + n(paid) + (d ? ", less " + d + "% = " + n(paid2) : "") + ". Result = " + n(paid2) + " − " + (100 * (a + b)) + " = " + sg(paid2 - 100 * (a + b)) + " on " + (100 * (a + b)) + ", a " + plf(val) + ". The free offer is a discount of " + b + "/" + (a + b) + ", not " + b + "/" + a + "."
      };
    }
  });

  G.gen({
    id: "ar.pl.fixed", s: QS, t: "Profit & Loss", x: "GC", d: 3, k: "Fixed cost, price cut and volume",
    make: function () {
      var s, v, d, r, N, c, F, P, s2, N2, P2, ch, ok = false;
      for (var tries = 0; tries < 600 && !ok; tries++) {
        s = ri(5, 25) * 20; v = Math.round(s * pick([0.4, 0.5, 0.6, 0.7]));
        d = pick([5, 10, 15, 20]); r = pick([10, 20, 25, 30, 40, 50, 60]);
        N = ri(5, 40) * 100; c = N * (s - v);
        F = Math.round(c * pick([0.2, 0.3, 0.4, 0.5, 0.6]) / 1000) * 1000;
        P = c - F; s2 = s * (100 - d) / 100; N2 = N * (100 + r) / 100;
        if (P <= 0 || !isInt(s2) || !isInt(N2)) continue;
        P2 = N2 * (s2 - v) - F; ch = (P2 - P) / P * 100;
        if (!clean(ch, 1) || Math.abs(ch) < 2 || ch < -90 || ch > 150) continue;
        ok = true;
      }
      if (!ok) return this.make();
      ch = G.round(ch, 1);
      var chf = function (z) { z = G.round(z, 2); return (z > 0 ? "It rises by " : "It falls by ") + n(Math.abs(z)) + "%"; };
      var it = pick(["steel bottles", "LED lamps", "school bags", "cricket bats", "wall clocks", "umbrellas", "lunch boxes"]);
      var rev = (100 + r) * (100 - d) / 100 - 100, contr = (P2 - P) / c * 100;
      var cands = [rev || ch / 2, contr, r - d === rev ? ch * 2 : r - d, -ch, ch + 10, ch - 10, ch + 20].filter(function (z) { return Math.abs(z) > 0.004; });
      return {
        q: "A workshop makes " + it + ". Each one costs " + rs(v) + " to make, and the workshop also has fixed costs of " + rs(F) + " a month. It sells " + n(N) + " a month at " + rs(s) + " each. A trial shows that a " + d + "% price cut would raise monthly sales by " + r + "%. If it makes the cut, how will its monthly profit change?",
        ans: chf(ch),
        wrong: cands.map(chf),
        e: "Now: margin " + rs(s - v) + " a unit, profit = " + n(N) + " × " + n(s - v) + " − " + n(F) + " = " + rs(P) + ". After the cut: price " + rs(s2) + ", margin " + rs(s2 - v) + ", sales " + n(N2) + ", profit = " + n(N2) + " × " + n(s2 - v) + " − " + n(F) + " = " + rs(P2) + ". Change = " + rs(Math.abs(P2 - P)) + " on " + rs(P) + ": " + chf(ch).toLowerCase() + ". The change in revenue (" + sg(rev) + "%) is not the change in profit, because the whole price cut comes out of the unit margin and the fixed costs do not move."
      };
    }
  });

  /* ==================== SIMPLE & COMPOUND INTEREST ==================== */
  var TI = "Simple & Compound Interest";
  // rate, and (100 + rate)/100 as a fraction a/b
  var RATES = [[5, 21, 20], [10, 11, 10], [20, 6, 5], [25, 5, 4], [4, 26, 25], [12.5, 9, 8]];
  var SUP = { 2: "²", 3: "³" };

  G.gen({
    id: "ar.int.equal", s: QS, t: TI, x: "GC", d: 2, k: "Two parts, equal interest",
    make: function () {
      var rl = [4, 5, 6, 8, 10, 12, 15], r1 = pick(rl), r2 = pick(rl), t1 = ri(2, 6), t2 = ri(2, 6);
      if (r1 === r2 || r1 * t1 === r2 * t2) return this.make();
      var g = gcd(r1 * t1, r2 * t2), A = r2 * t2 / g, B = r1 * t1 / g;
      if (A + B > 40) return this.make();
      var u = ri(2, 40) * 100, P1 = A * u, P2 = B * u, T = P1 + P2, I = P1 * r1 * t1 / 100;
      var nm = one(), ask = pick(["first", "first", "interest"]);
      var q = nm + " lends " + rs(T) + " in two parts, both at simple interest: one part at " + r1 + "% per year for " + t1 + " years and the other at " + r2 + "% per year for " + t2 + " years. The two parts earn equal amounts of interest. ";
      var e = "Interest is proportional to principal × rate × time. For equal interest, P1 × " + r1 + " × " + t1 + " = P2 × " + r2 + " × " + t2 + ", so P1 : P2 = " + (r2 * t2) + " : " + (r1 * t1) + " = " + A + " : " + B + ", the inverse of rate × time. So " + rs(P1) + " is lent at " + r1 + "% and " + rs(P2) + " at " + r2 + "%, and each part earns " + rs(I) + ".";
      if (ask === "first") return { q: q + "How much is lent at " + r1 + "%?", ans: rs(P1), wrong: wr(P1, [P2, Math.round(T * r2 / (r1 + r2)), Math.round(T * t2 / (t1 + t2)), T / 2], rs, 500, 0), e: e };
      return { q: q + "How much interest does each part earn?", ans: rs(I), wrong: wr(I, [P2 * r1 * t1 / 100, T / 2 * r1 * t1 / 100, T / 2 * r2 * t2 / 100, I * 2], rs, 100, 0), e: e };
    }
  });

  G.gen({
    id: "ar.int.yearly", s: QS, t: TI, x: "GC", d: 2, k: "Interest of successive years",
    make: function () {
      var r = pick([4, 5, 8, 10, 12.5, 15, 20, 25]), P = ri(4, 100) * 500;
      var I1 = P * r / 100, A = I1 * (100 + r) / 100, B = A * (100 + r) / 100;
      if (!isInt(A) || !isInt(B)) return this.make();
      A = Math.round(A); B = Math.round(B);
      var askP = pick([true, true, false]);
      var q = "A sum is invested at compound interest, compounded annually. It earns " + rs(A) + " as interest in the second year and " + rs(B) + " in the third year. ";
      var e = "Each year's interest is the previous year's interest plus interest on it. So " + rs(B) + " − " + rs(A) + " = " + rs(B - A) + " is one year's interest on " + rs(A) + ", and the rate is " + r + "%. The first year's interest is " + n(A) + " × 100/" + n(100 + r) + " = " + rs(I1) + ", and this is " + r + "% of the sum. Sum = " + rs(P) + ".";
      if (askP) return { q: q + "What is the sum?", ans: rs(P), wrong: wr(P, [A * 100 / r, B * 100 / r, A * 100 / (2 * r), P * 100 / (100 + r)], rs, 500, 0), e: e + " Dividing " + rs(A) + " by the rate directly gives the amount at the start of the second year, not the sum." };
      return { q: q + "How much interest did it earn in the first year?", ans: rs(I1), wrong: wr(I1, [A - (B - A), A * (100 - r) / 100, A / 2, A * 100 / (100 + 2 * r)], rs, 50, 2), e: e };
    }
  });

  G.gen({
    id: "ar.int.cidiff3", s: QS, t: TI, x: "GC", d: 2, k: "CI minus SI over 3 years",
    make: function () {
      var r = pick([4, 5, 8, 10, 20, 25]), P = ri(2, 64) * 1000;
      var diff = P * r * r * (300 + r) / 1e6;
      if (!clean(diff, 2)) return this.make();
      diff = G.round(diff, 2);
      var i1 = P * r / 100, ii = i1 * r / 100, iii = ii * r / 100;
      return {
        q: "On a certain sum at " + r + "% per year, the compound interest for 3 years (compounded annually) is " + rs(diff) + " more than the simple interest for 3 years. What is the sum?",
        ans: rs(P),
        wrong: wr(P, [Math.round(diff * 1e4 / (r * r) / 100) * 100, Math.round(diff * 1e4 / (3 * r * r) / 100) * 100, Math.round(diff * 1e6 / (r * r * (100 + r)) / 100) * 100, P * 3], rs, 1000, 0),
        e: "Let one year's interest on the sum be I. Over 3 years, compound interest adds interest on interest: 3 lots of " + r + "% of I, plus one lot of " + r + "% of " + r + "% of I. So CI − SI = P × " + r + "² × (300 + " + r + ")/100³ = P × " + n(r * r * (300 + r)) + "/10,00,000. Setting this equal to " + rs(diff) + " gives P = " + rs(P) + ". Check: I = " + rs(i1) + ", and 3 × " + n(ii) + " + " + n(iii) + " = " + n(diff) + ". The 2-year shortcut P(r/100)² does not work for 3 years."
      };
    }
  });

  G.gen({
    id: "ar.int.instal", s: QS, t: TI, x: "GC", d: 3, k: "Equal annual instalments",
    make: function () {
      var R = pick(RATES), r = R[0], a = R[1], b = R[2], nI = pick([2, 3]);
      var ux = Math.pow(a, nI), uP = 0, pv = [], i;
      for (i = 1; i <= nI; i++) uP += Math.pow(a, nI - i) * Math.pow(b, i);
      var k = ri(1, 15) * (ux < 500 ? 10 : 1), x = ux * k, P = uP * k;
      for (i = 1; i <= nI; i++) pv.push(rs(k * Math.pow(a, nI - i) * Math.pow(b, i)));
      var nm = one(), ask = pick(["x", "P", "int"]), Rn = Math.pow(a / b, nI);
      var e = "Value every payment today. A payment of " + rs(x) + " due after 1 year is worth " + n(x) + " × " + b + "/" + a + " now, the one after 2 years is worth " + n(x) + " × (" + b + "/" + a + ")²" + (nI === 3 ? ", and so on" : "") + ". Present values: " + pv.join(" + ") + " = " + rs(P) + ". So a loan of " + rs(P) + " is cleared by " + nI + " instalments of " + rs(x) + ", and the interest paid is " + nI + " × " + n(x) + " − " + n(P) + " = " + rs(nI * x - P) + ".";
      if (ask === "x") return {
        q: nm + " borrows " + rs(P) + " at " + r + "% per year, compounded annually, and agrees to clear the loan in " + nI + " equal annual instalments, the first one due a year from now. How much is each instalment?",
        ans: rs(x), wrong: wr(x, [Math.round(P * Rn / nI), Math.round(P * (100 + nI * r) / 100 / nI), Math.round(P / nI * a / b), Math.round(P / nI)], rs, 100, 0),
        e: e + " Compounding the whole loan for " + nI + " years and dividing by " + nI + " overstates the instalment, because each payment stops interest on that part."
      };
      if (ask === "P") return {
        q: nm + " clears a loan by paying " + rs(x) + " at the end of each year for " + nI + " years. The lender charges " + r + "% per year, compounded annually. How much did " + nm + " borrow?",
        ans: rs(P), wrong: wr(P, [nI * x, Math.round(nI * x / Rn), Math.round(nI * x * 100 / (100 + nI * r)), Math.round(nI * x * b / a)], rs, 100, 0), e: e
      };
      return {
        q: nm + " borrows " + rs(P) + " at " + r + "% per year, compounded annually, and repays it in " + nI + " equal annual instalments, the first one due a year from now. How much interest does " + nm + " pay in all?",
        ans: rs(nI * x - P), wrong: wr(nI * x - P, [Math.round(P * Rn - P), Math.round(P * r * nI / 100), Math.round(P * r / 100), Math.round((P * Rn - P) / 2)], rs, 100, 0), e: e
      };
    }
  });

  G.gen({
    id: "ar.int.sici", s: QS, t: TI, x: "GC", d: 3, k: "SI and CI on the same sum",
    make: function () {
      var r = pick([4, 5, 8, 10, 12, 15, 20, 25]), P = ri(2, 80) * 500;
      var S = P * r * 3 / 100, C = P * (2 * r / 100 + r * r / 1e4);
      if (!isInt(S) || !isInt(C)) return this.make();
      S = Math.round(S); C = G.round(C, 2);
      var I = S / 3, ex = G.round(C - 2 * I, 2), askP = pick([true, false]);
      var q = "On a certain sum, the simple interest for 3 years is " + rs(S) + ". At the same rate, the compound interest for 2 years (compounded annually) is " + rs(C) + ". ";
      var e = "One year's simple interest is " + n(S) + "/3 = " + rs(I) + ". Two years of compound interest = 2 × " + n(I) + " + one year's interest on " + rs(I) + ". So the interest on " + rs(I) + " for a year is " + n(C) + " − " + n(2 * I) + " = " + rs(ex) + ", and the rate is " + n(ex) + "/" + n(I) + " = " + r + "%. Sum = " + n(I) + " × 100/" + r + " = " + rs(P) + ".";
      if (askP) return { q: q + "What is the sum?", ans: rs(P), wrong: wr(P, [P * 3 / 2, Math.round(P * 2 / 3 / 100) * 100, Math.round(C * 100 / (2 * r) / 100) * 100, P * 2], rs, 500, 0), e: e };
      return { q: q + "What is the rate of interest per year?", ans: pc(r), wrong: wr(r, [2 * r, r / 2, G.round((C / S) * 100 / 5, 1), r + 2.5], pc, 1), e: e };
    }
  });

  G.gen({
    id: "ar.int.split", s: QS, t: TI, x: "GC", d: 3, k: "Dividing a sum for equal maturity",
    make: function () {
      var R = pick(RATES), r = R[0], a = R[1], b = R[2], dg = pick([1, 2, 2, 3]);
      var ya = Math.pow(b, dg), oa = Math.pow(a, dg), sum = ya + oa;
      var k = sum > 5000 ? ri(1, 12) : sum > 300 ? ri(1, 20) * 5 : ri(1, 30) * 50;
      var T = k * sum, yg = k * ya, ol = k * oa, g1 = ri(5, 13), g2 = g1 + dg, age = pick([18, 21]);
      var kids = pick(["daughters", "sons", "children", "grandchildren"]), askY = pick([true, false]), ans = askY ? yg : ol;
      var siY = Math.round(T * (100 + r * (age - g2)) / (200 + r * (2 * age - g1 - g2)));
      return {
        q: "A man divides " + rs(T) + " between his two " + kids + ", aged " + g1 + " and " + g2 + " years, and invests each share at " + r + "% per year, compounded annually. Each will receive the same amount on turning " + age + ". How much does he invest today for the " + (askY ? "younger" : "older") + " one?",
        ans: rs(ans),
        wrong: wr(ans, askY ? [ol, T / 2, siY, Math.round(T * b / (a + b))] : [yg, T / 2, T - siY, Math.round(T * a / (a + b))], rs, Math.max(50, Math.round(T / 2000) * 100), 0),
        e: "The younger one's share stays invested " + dg + " year" + (dg > 1 ? "s" : "") + " longer, and each year multiplies money by " + a + "/" + b + ". For equal final amounts, younger share × (" + a + "/" + b + ")" + (dg > 1 ? SUP[dg] : "") + " = older share, so younger : older = " + ya + " : " + oa + ". The younger one gets " + n(T) + " × " + ya + "/" + sum + " = " + rs(yg) + " and the older one " + rs(ol) + ". The actual ages do not matter, only the gap."
      };
    }
  });

  /* ========================= RATIO & PROPORTION ========================= */
  var TR = "Ratio & Proportion";

  G.gen({
    id: "ar.rat.change", s: QS, t: TR, x: "GC", d: 2, k: "Ratio before and after",
    make: function () {
      var a = ri(2, 9), b = ri(2, 9);
      if (a === b || gcd(a, b) !== 1) return this.make();
      var u = ri(5, 40), x = ri(1, 12) * 5, y = ri(1, 10) * 5, sx = pick([1, 1, -1]), sy = pick([1, -1, -1]);
      var B = a * u, Gn = b * u, B2 = B + sx * x, G2 = Gn + sy * y;
      if (B2 < 5 || G2 < 5) return this.make();
      var g = gcd(B2, G2), c = B2 / g, d = G2 / g;
      if (c > 15 || d > 15 || a * d === b * c) return this.make();
      var cx = pick([["boys", "girls", "a school"], ["men", "women", "an office"], ["seniors", "juniors", "a sports club"], ["permanent workers", "contract workers", "a factory"]]);
      var mv = function (sg, v, who) { return sg > 0 ? v + " more " + who + " join" : v + " " + who + " leave"; };
      var ask = pick(["total", "second", "firstNow"]);
      var q = "The ratio of " + cx[0] + " to " + cx[1] + " in " + cx[2] + " is " + a + " : " + b + ". After " + mv(sx, x, cx[0]) + " and " + mv(sy, y, cx[1]) + ", the ratio becomes " + c + " : " + d + ". ";
      var e = "Let the numbers be " + a + "k and " + b + "k. Then (" + a + "k " + (sx > 0 ? "+" : "−") + " " + x + ") : (" + b + "k " + (sy > 0 ? "+" : "−") + " " + y + ") = " + c + " : " + d + ". Cross-multiplying, " + d + "(" + a + "k " + (sx > 0 ? "+" : "−") + " " + x + ") = " + c + "(" + b + "k " + (sy > 0 ? "+" : "−") + " " + y + "), which gives k = " + u + ". At first there were " + B + " " + cx[0] + " and " + Gn + " " + cx[1] + " (" + (B + Gn) + " in all); now there are " + B2 + " and " + G2 + ".";
      if (ask === "total") return { q: q + "How many " + cx[0] + " and " + cx[1] + " were there in all at first?", ans: n(B + Gn), wrong: wr(B + Gn, [B2 + G2 === B + Gn ? B : B2 + G2, B, Gn, (a + b) * (u + 1)], n, a + b, 0), e: e };
      if (ask === "second") return { q: q + "How many " + cx[1] + " were there at first?", ans: n(Gn), wrong: wr(Gn, [G2, B, B2, b * (u + 1)], n, b, 0), e: e };
      return { q: q + "How many " + cx[0] + " are there now?", ans: n(B2), wrong: wr(B2, [B, G2, Gn, B2 + c], n, c, 0), e: e };
    }
  });

  G.gen({
    id: "ar.rat.remain", s: QS, t: TR, x: "GC", d: 2, k: "Shares after adjustment",
    make: function () {
      var p = ri(1, 9), q = ri(1, 9), r = ri(1, 9);
      if (gcd(gcd(p, q), r) !== 1 || (p === q && q === r)) return this.make();
      var k = ri(4, 60) * 10, x = ri(1, 20) * 10, y = ri(1, 20) * 10, z = ri(1, 20) * 10, dir = pick([1, 1, -1]);
      if (x === y && y === z) return this.make();
      var sh = [p * k + dir * x, q * k + dir * y, r * k + dir * z];
      if (Math.min(sh[0], sh[1], sh[2]) < 50) return this.make();
      var T = sh[0] + sh[1] + sh[2], nm = G.names(3), w = ri(0, 2), rat = [p, q, r], adj = [x, y, z];
      var pool = T - dir * (x + y + z);
      return {
        q: rs(T) + " is divided among " + nm[0] + ", " + nm[1] + " and " + nm[2] + ". If their shares were " + (dir > 0 ? "reduced" : "increased") + " by " + rs(x) + ", " + rs(y) + " and " + rs(z) + " respectively, the resulting amounts would be in the ratio " + p + " : " + q + " : " + r + ". What is " + nm[w] + "'s share?",
        ans: rs(sh[w]),
        wrong: wr(sh[w], [Math.round(T * rat[w] / (p + q + r)), rat[w] * k, rat[w] * k - dir * adj[w], sh[(w + 1) % 3], sh[(w + 2) % 3]], rs, 10, 0),
        e: "Apply the changes to the total first: " + n(T) + (dir > 0 ? " − " : " + ") + "(" + x + " + " + y + " + " + z + ") = " + rs(pool) + ". This is split " + p + " : " + q + " : " + r + ", so one part is " + n(pool) + "/" + (p + q + r) + " = " + rs(k) + ". " + nm[w] + "'s adjusted amount is " + rat[w] + " × " + k + " = " + rs(rat[w] * k) + ", so the actual share is " + n(rat[w] * k) + (dir > 0 ? " + " : " − ") + adj[w] + " = " + rs(sh[w]) + ". Splitting " + rs(T) + " itself in the given ratio is the trap."
      };
    }
  });

  G.gen({
    id: "ar.rat.perhead", s: QS, t: TR, x: "GC", d: 2, k: "Partly fixed, partly variable",
    make: function () {
      var ns = G.sample([20, 24, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150], 3);
      var Lc = lcm(lcm(ns[0], ns[1]), ns[2]), F = Lc * ri(2, 30);
      if (F > 90000) return this.make();
      var v = ri(4, 40) * 5, c = ns.map(function (z) { return F / z + v; });
      var cx = pick([["The monthly cost of running a hostel mess", "boarders", "boarder"], ["The cost of a school excursion", "students", "student"], ["The cost of printing a souvenir", "copies", "copy"], ["The cost of a wedding lunch", "guests", "guest"], ["The cost of a coaching batch", "students", "student"]]);
      var interp = c[0] + (c[1] - c[0]) * (ns[2] - ns[0]) / (ns[1] - ns[0]);
      return {
        q: cx[0] + " is partly fixed and partly proportional to the number of " + cx[1] + ". The cost per " + cx[2] + " works out to " + rs(c[0]) + " for " + ns[0] + " " + cx[1] + " and to " + rs(c[1]) + " for " + ns[1] + " " + cx[1] + ". What will the cost per " + cx[2] + " be for " + ns[2] + " " + cx[1] + "?",
        ans: rs(c[2]),
        wrong: wr(c[2], [interp, c[0] * ns[0] / ns[2], F / ns[2], v, (c[0] + c[1]) / 2], rs, 5),
        e: "Work with total cost, which is what is linear. Totals: " + ns[0] + " × " + n(c[0]) + " = " + rs(ns[0] * c[0]) + " and " + ns[1] + " × " + n(c[1]) + " = " + rs(ns[1] * c[1]) + ". The difference of " + rs(Math.abs(ns[1] * c[1] - ns[0] * c[0])) + " comes from " + Math.abs(ns[1] - ns[0]) + " " + cx[1] + ", so the variable part is " + rs(v) + " each and the fixed part is " + rs(F) + ". For " + ns[2] + ": (" + n(F) + " + " + ns[2] + " × " + v + ")/" + ns[2] + " = " + rs(c[2]) + ". The per-head cost itself is not linear in the number, so interpolating it is wrong."
      };
    }
  });

  G.gen({
    id: "ar.rat.gem", s: QS, t: TR, x: "GC", d: 3, k: "Value varies as square of weight",
    make: function () {
      var three = pick([true, true, false]), parts = G.sample([1, 2, 3, 4, 5, 6, 7], three ? 3 : 2).sort(function (u, v) { return u - v; });
      var g0 = parts.reduce(function (u, v) { return gcd(u, v); });
      if (g0 !== 1) return this.make();
      var S = parts.reduce(function (u, v) { return u + v; }, 0), sq = parts.reduce(function (u, v) { return u + v * v; }, 0);
      var m = ri(1, 40) * pick([50, 100, 500]), V = m * S * S, L = m * (S * S - sq), mx = parts[parts.length - 1], big = m * mx * mx;
      if (V > 5000000) return this.make();
      var stone = pick(["diamond", "ruby", "topaz", "sapphire"]), askV = pick([true, true, false]);
      var q = "The price of a " + stone + " varies as the square of its weight. A " + stone + " breaks into " + (three ? "three" : "two") + " pieces whose weights are in the ratio " + parts.join(" : ") + ". Together the pieces are worth " + rs(L) + " less than the unbroken stone. ";
      var e = "Let the weights be " + parts.join(", ") + " units and the price be k × weight². The whole stone weighs " + S + " units and is worth " + (S * S) + "k. The pieces are worth (" + parts.map(function (z) { return z + "²"; }).join(" + ") + ")k = " + sq + "k. Loss = " + (S * S - sq) + "k = " + rs(L) + ", so k = " + n(m) + ". The stone was worth " + rs(V) + " and the largest piece is worth " + (mx * mx) + "k = " + rs(big) + ".";
      if (askV) return { q: q + "What was the unbroken stone worth?", ans: rs(V), wrong: wr(V, [m * sq, Math.round(L * S * S / sq / 100) * 100, V + L, 2 * L], rs, Math.max(100, Math.round(V / 1000) * 100), 0), e: e };
      return { q: q + "What is the largest piece worth?", ans: rs(big), wrong: wr(big, [Math.round(V * mx / S), Math.round(L * mx * mx / sq / 100) * 100, m * sq, Math.round(L * mx / S / 100) * 100], rs, Math.max(100, Math.round(big / 1000) * 100), 0), e: e };
    }
  });

  G.gen({
    id: "ar.rat.partner", s: QS, t: TR, x: "GC", d: 3, k: "Partnership with time, change and salary",
    make: function () {
      var X = ri(4, 20) * 10, Y = ri(4, 24) * 10, m = ri(2, 7), nn = ri(2, 10), Z = ri(1, Math.floor(X / 10) - 1) * 10, add = pick([false, false, true]);
      var X2 = add ? X + Z : X - Z, ca = X * nn + X2 * (12 - nn), cb = Y * (12 - m), g = gcd(ca, cb), ra = ca / g, rb = cb / g, S = ra + rb;
      if (S > 60 || ra === rb) return this.make();
      var s = pick([10, 20, 25]), P = S * ri(1, 8) * 1000, sal = P * s / 100, rem = P - sal, shA = rem * ra / S, shB = rem * rb / S;
      var nm = G.names(2), askA = pick([true, false]), K = function (z) { return rs(z * 1000); };
      var q = nm[0] + " starts a business with " + K(X) + ". " + nm[1] + " joins after " + m + " months with " + K(Y) + ". " + nn + " months after the start, " + nm[0] + " " + (add ? "puts in " + K(Z) + " more" : "withdraws " + K(Z)) + ". For managing the business " + nm[0] + " is paid " + s + "% of the profit, and the rest is shared in proportion to capital and the time it was invested. The profit for the first year is " + rs(P) + ". ";
      var e = "Capital × months, in ₹ thousand: " + nm[0] + " " + X + " × " + nn + " + " + X2 + " × " + (12 - nn) + " = " + n(ca) + "; " + nm[1] + " " + Y + " × " + (12 - m) + " = " + n(cb) + ". Ratio " + ra + " : " + rb + ". The manager's pay is " + s + "% of " + n(P) + " = " + rs(sal) + ", leaving " + rs(rem) + ", which splits into " + rs(shA) + " and " + rs(shB) + ". So " + nm[0] + " receives " + n(sal) + " + " + n(shA) + " = " + rs(sal + shA) + " and " + nm[1] + " receives " + rs(shB) + ".";
      if (askA) return { q: q + "How much does " + nm[0] + " receive in all?", ans: rs(sal + shA), wrong: wr(sal + shA, [shA, Math.round(P * ra / S), Math.round(sal + rem * X / (X + Y)), Math.round(P * ra / S + sal)], rs, 1000, 0), e: e };
      return { q: q + "How much does " + nm[1] + " receive?", ans: rs(shB), wrong: wr(shB, [Math.round(P * rb / S), Math.round(rem * Y / (X + Y)), shA, Math.round(rem * Y * (12 - m) / (X * 12 + Y * (12 - m)))], rs, 1000, 0), e: e };
    }
  });

  G.gen({
    id: "ar.rat.candle", s: QS, t: TR, x: "GC", d: 3, k: "Two rates, ratio of remainders",
    make: function () {
      var a = ri(2, 9), b = ri(a + 1, 12), pq = pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 2], [5, 3], [5, 1]]), p = pq[0], q = pq[1];
      var num = (p - q) * a * b, den = p * b - q * a, mins = num * 60 / den;
      if (!isInt(mins)) return this.make();
      mins = Math.round(mins);
      var cx = pick([
        ["Two candles of the same length are lit at the same moment. One burns out completely in " + a + " hours and the other in " + b + " hours, each at a steady rate.", "the remaining length of the slower-burning candle", "that of the other", "stubs"],
        ["Two identical tanks are full of water. Their outlets are opened at the same moment. One tank empties completely in " + a + " hours and the other in " + b + " hours, each at a steady rate.", "the water left in the slower tank", "the water left in the other", "tanks"]
      ]);
      var inv = p * a - q * b > 0 ? num * 60 / (p * a - q * b) : a * 60 * q / p;
      return {
        q: cx[0] + " After how long will " + cx[1] + " be " + (q === 1 ? p + " times" : p + "/" + q + " of") + " " + cx[2] + "?",
        ans: hm(mins),
        wrong: wr(mins, [a * 60 * (p - q) / p, inv, a * b * 60 / (a + b), b * 60 * (p - q) / p, mins / 2].filter(function (z) { return z < a * 60 && z >= 10; }).concat(mins + 15 < a * 60 ? [] : [mins - 15, mins - 30, mins - 45]), hm, 15, 0),
        e: "After t hours the fractions left are 1 − t/" + b + " (slower) and 1 − t/" + a + " (faster). The condition is " + (q === 1 ? "" : q) + "(1 − t/" + b + ") = " + p + "(1 − t/" + a + "), so t(" + p + "/" + a + " − " + q + "/" + b + ") = " + (p - q) + " and t = " + G.frac(num, den) + " hours" + (num % den ? " = " + hm(mins) : "") + ". Check: slower " + G.frac(b * den - num, b * den) + " left, faster " + G.frac(a * den - num, a * den) + " left. Comparing what has burnt or drained instead of what is left is the usual mistake."
      };
    }
  });

  /* ======================== MIXTURES & ALLIGATION ======================== */
  var TM = "Mixtures & Alligation";

  G.gen({
    id: "ar.mix.cask", s: QS, t: TM, x: "GC", d: 3, k: "Repeated replacement, find capacity",
    make: function () {
      var q = ri(3, 8), p = ri(Math.max(1, q - 3), q - 1);
      if (gcd(p, q) !== 1) return this.make();
      var nI = pick([2, 2, 3]), u = ri(1, 12), V = q * u, x = (q - p) * u;
      if (V < 8) return this.make();
      var A = Math.pow(p, nI), B = Math.pow(q, nI) - A, left = V * A / (A + B);
      var liq = pick(["milk", "wine", "spirit", "fruit juice", "acid", "syrup"]);
      var askV = pick([true, true, false]) || !clean(left, 2);
      var qq = "A cask is full of pure " + liq + ". " + x + " litres are drawn out and replaced with water, and this operation is carried out " + (nI === 2 ? "twice" : "three times") + " in all. The cask then holds " + liq + " and water in the ratio " + A + " : " + B + ". ";
      var e = "The " + liq + " is now " + A + "/" + (A + B) + " = (" + p + "/" + q + ")" + SUP[nI] + " of the cask. Each operation leaves the same fraction of the " + liq + ", so each one keeps " + p + "/" + q + " and removes " + (q - p) + "/" + q + " of the cask. That is " + x + " litres, so the cask holds " + x + " × " + q + "/" + (q - p) + " = " + V + " litres" + (clean(left, 2) ? ", and " + n(left) + " litres of " + liq + " remain" : "") + ". The amount removed is not the same each time, so the " + liq + " lost is not " + nI + " × " + x + " litres.";
      if (askV) return { q: qq + "What is the capacity of the cask?", ans: V + " litres", wrong: wr(V, [nI * x * (A + B) / B, x * (A + B) / B, x * q / p, V + x, V * 2], U("litres"), Math.max(2, u)), e: e };
      return { q: qq + "How many litres of " + liq + " are left in the cask?", ans: n(left) + " litres", wrong: wr(left, [V - nI * x, V * p / q, V - left, V * A / B], U("litres"), 2), e: e };
    }
  });

  G.gen({
    id: "ar.mix.stage", s: QS, t: TM, x: "GC", d: 3, k: "Three solutions, two stages",
    make: function () {
      var c1, c2, a, b, cx, c3, cf, u, v, g, ok = false;
      for (var tries = 0; tries < 800 && !ok; tries++) {
        c1 = ri(2, 18) * 5; c2 = ri(2, 18) * 5; a = ri(1, 5); b = ri(1, 5);
        if (c1 === c2 || gcd(a, b) !== 1) continue;
        cx = (a * c1 + b * c2) / (a + b);
        if (!isInt(cx)) continue;
        cx = Math.round(cx);
        c3 = pick([0, 0, ri(1, 18) * 5]);
        if (Math.abs(cx - c3) < 3 || c3 === c1 || c3 === c2) continue;
        cf = ri(Math.min(cx, c3) + 1, Math.max(cx, c3) - 1);
        u = Math.abs(cf - c3); v = Math.abs(cx - cf); g = gcd(u, v); u /= g; v /= g;
        if (u + v > 12) continue;
        ok = true;
      }
      if (!ok) return this.make();
      var k = ri(1, 6), N = (u + v) * (a + b) * k, qA = u * a * k, qB = u * b * k, qC = v * (a + b) * k, qX = qA + qB;
      var sub = pick(["acid", "alcohol", "sugar", "salt", "glycerine"]), askA = pick([true, false]);
      var third = c3 === 0 ? "X is then diluted with pure water" : "X is then mixed with solution C, which is " + c3 + "% " + sub + ",";
      var q = "Solution A is " + c1 + "% " + sub + " and solution B is " + c2 + "% " + sub + ", by volume. A and B are mixed in the ratio " + a + " : " + b + " to make solution X. " + third + " to give " + N + " litres of a solution that is " + cf + "% " + sub + ". How many litres of " + (askA ? "solution A" : (c3 === 0 ? "water" : "solution C")) + " went into it?";
      var e = "X is (" + a + " × " + c1 + " + " + b + " × " + c2 + ")/" + (a + b) + " = " + cx + "% " + sub + ". Alligation between X (" + cx + "%) and the " + (c3 === 0 ? "water (0%)" : "third solution (" + c3 + "%)") + " for " + cf + "%: X : other = " + Math.abs(cf - c3) + " : " + Math.abs(cx - cf) + (g > 1 ? " = " + u + " : " + v : "") + ". So X is " + N + " × " + u + "/" + (u + v) + " = " + qX + " litres and the other is " + qC + " litres. A is " + a + "/" + (a + b) + " of X = " + qA + " litres.";
      if (askA) return { q: q, ans: qA + " litres", wrong: wr(qA, [qB === qA ? qX : qB, v * a * k, N * a / (a + b), qX, qC], U("litres"), Math.max(1, Math.round(qA / 5))), e: e + " Alligation gives the ratio in the order opposite to the differences: the solution farther from the target gets the smaller share." };
      return { q: q, ans: qC + " litres", wrong: wr(qC, [qX, u * (a + b) * k === qC ? qA : u * (a + b) * k, qA, qB, N * c3 / 100 || qC + k], U("litres"), Math.max(1, Math.round(qC / 5))), e: e };
    }
  });

  G.gen({
    id: "ar.mix.blend", s: QS, t: TM, x: "GC", d: 2, k: "Blend priced for a profit",
    make: function () {
      var p1, p2, u, v, m, g, s, ok = false;
      for (var tries = 0; tries < 800 && !ok; tries++) {
        p1 = ri(8, 40) * 10; p2 = p1 + ri(2, 20) * 10; u = ri(1, 7); v = ri(1, 7);
        if (u === v || gcd(u, v) !== 1) continue;
        m = (u * p1 + v * p2) / (u + v);
        g = pick([10, 12.5, 15, 20, 25, 30, 40, 50]); s = m * (100 + g) / 100;
        if (!isInt(m) || !isInt(s)) continue;
        ok = true;
      }
      if (!ok) return this.make();
      m = Math.round(m); s = Math.round(s);
      var k = ri(2, 12), Nd = v * k, ans = u * k;
      var it = pick(["tea", "coffee", "rice", "dal", "pepper", "cashew"]);
      var naive = s > p1 && s < p2 ? Nd * (p2 - s) / (s - p1) : Nd * (p2 - p1) / m;
      return {
        q: "A grocer has " + it + " costing " + rs(p1) + " per kg and " + it + " costing " + rs(p2) + " per kg. He wants a blend that he can sell at " + rs(s) + " per kg for a profit of " + g + "%. How many kg of the cheaper " + it + " must he mix with " + Nd + " kg of the dearer one?",
        ans: ans + " kg",
        wrong: wr(ans, [Nd * v / u, naive, Nd, Nd * (m - p1) / (p2 - p1)], U("kg"), Math.max(1, k)),
        e: "The blend must cost " + n(s) + " × 100/" + n(100 + g) + " = " + rs(m) + " per kg. Alligation on cost: cheaper : dearer = (" + p2 + " − " + m + ") : (" + m + " − " + p1 + ") = " + u + " : " + v + ". With " + Nd + " kg of the dearer " + it + ", he needs " + ans + " kg of the cheaper. Alligate on the cost of the blend, not on its selling price."
      };
    }
  });

  G.gen({
    id: "ar.mix.swap", s: QS, t: TM, x: "GC", d: 2, k: "Draw off and replace once",
    make: function () {
      var a, b, V, M, x, M2, g, c, d, ok = false;
      for (var tries = 0; tries < 800 && !ok; tries++) {
        a = ri(2, 9); b = ri(1, 9);
        if (a === b || gcd(a, b) !== 1) continue;
        V = (a + b) * ri(3, 20); M = a * V / (a + b); x = ri(2, Math.floor(V / 2));
        M2 = M * (V - x) / V;
        if (!isInt(M2)) continue;
        M2 = Math.round(M2); g = gcd(M2, V - M2); c = M2 / g; d = (V - M2) / g;
        if (c > 15 || d > 15) continue;
        ok = true;
      }
      if (!ok) return this.make();
      var liq = pick(["milk", "fruit juice", "acid", "spirit", "syrup"]);
      return {
        q: "A vessel holds " + V + " litres of a mixture of " + liq + " and water in the ratio " + a + " : " + b + ". Some of the mixture is drawn off and replaced with the same volume of water, after which the ratio of " + liq + " to water is " + c + " : " + d + ". How many litres of the mixture were drawn off?",
        ans: x + " litres",
        wrong: wr(x, [M - M2, M * d / c - (V - M), V - M2 - (V - M), x * M / V, x / 2], U("litres"), 2),
        e: "The volume stays " + V + " litres. The " + liq + " falls from " + a + "/" + (a + b) + " × " + V + " = " + M + " litres to " + c + "/" + (c + d) + " × " + V + " = " + M2 + " litres. " + liq.charAt(0).toUpperCase() + liq.slice(1) + " leaves only with the mixture drawn off, so the fraction drawn off is " + (M - M2) + "/" + M + " = " + G.frac(M - M2, M) + " of the vessel, which is " + x + " litres. The " + (M - M2) + " litres is only the " + liq + " removed, not the mixture removed."
      };
    }
  });

  G.gen({
    id: "ar.mix.alloy", s: QS, t: TM, x: "GC", d: 2, k: "Mixing two ratios to get a third",
    make: function () {
      var a = ri(1, 7), b = ri(1, 7), c = ri(1, 7), d = ri(1, 7), m = ri(1, 5), nn = ri(1, 5);
      if (gcd(a, b) !== 1 || gcd(c, d) !== 1 || gcd(m, nn) !== 1 || m === nn || a * d === b * c || a === b || c === d) return this.make();
      var e1 = m * a * (c + d) + nn * c * (a + b), f1 = m * b * (c + d) + nn * d * (a + b), g = gcd(e1, f1), e = e1 / g, f = f1 / g;
      if (e > 40 || f > 40) return this.make();
      var cx = pick([["Alloy P", "alloy Q", "copper and zinc", "melted together", "alloy", "copper"], ["Alloy P", "alloy Q", "gold and silver", "melted together", "alloy", "gold"], ["Vessel P", "vessel Q", "milk and water", "mixed", "mixture", "milk"], ["Drum P", "drum Q", "petrol and ethanol", "mixed", "blend", "petrol"]]);
      var w1 = Math.abs(c * f - e * d), w2 = Math.abs(e * b - a * f);
      var cands = [G.ratio(nn, m), (c !== e && e !== a) ? G.ratio(Math.abs(c - e), Math.abs(e - a)) : G.ratio(m + nn, nn), G.ratio(w1, w2), G.ratio(w2, w1), G.ratio(a + b, c + d), G.ratio(m + nn, m), G.ratio(m, m + nn), G.ratio(m + 1, nn)];
      return {
        q: cx[0] + " contains " + cx[2] + " in the ratio " + a + " : " + b + ", and " + cx[1] + " contains them in the ratio " + c + " : " + d + ". In what ratio should P and Q be " + cx[3] + " so that the new " + cx[4] + " has " + cx[2] + " in the ratio " + e + " : " + f + "?",
        ans: G.ratio(m, nn),
        wrong: cands,
        e: "Compare the fraction of " + cx[5] + ": P has " + G.frac(a, a + b) + ", Q has " + G.frac(c, c + d) + ", and the target is " + G.frac(e, e + f) + ". By alligation, P : Q = (difference between Q and the target) : (difference between the target and P) = " + G.frac(Math.abs(c * (e + f) - e * (c + d)), (c + d) * (e + f)) + " : " + G.frac(Math.abs(e * (a + b) - a * (e + f)), (a + b) * (e + f)) + " = " + G.ratio(m, nn) + ". Use fractions of the whole, not the ratio terms themselves, because the two ratios have different totals."
      };
    }
  });

  G.gen({
    id: "ar.mix.back", s: QS, t: TM, x: "GC", d: 3, k: "Pour across and pour back",
    make: function () {
      var Y, y, X, w, ok = false;
      for (var tries = 0; tries < 2000 && !ok; tries++) {
        Y = ri(10, 90); y = ri(2, Y - 1);
        if ((Y * y) % (Y + y)) continue;
        X = pick([Y, Y, ri(2, 12) * 10]);
        if (X <= y + 4) continue;
        ok = true;
      }
      if (!ok) return this.make();
      w = Y * y / (Y + y);
      var liq = pick(["milk", "wine", "fruit juice", "acid"]), back = y - w, pct = (X - w) / X * 100;
      var ask = pick(["wA", "mB", "pct"]);
      if (ask === "pct" && !clean(pct, 1)) ask = "wA";
      var q = "Vessel A holds " + X + " litres of " + liq + " and vessel B holds " + Y + " litres of water. " + y + " litres are poured from A into B and stirred well. Then " + y + " litres of the mixture are poured back from B into A. ";
      var e = "After the first transfer B holds " + y + " litres of " + liq + " in " + (Y + y) + " litres, so " + G.frac(Y, Y + y) + " of it is water. The " + y + " litres poured back carry " + y + " × " + G.frac(Y, Y + y) + " = " + w + " litres of water and " + n(back) + " litres of " + liq + ". So A ends with " + w + " litres of water in " + X + " litres. Both vessels are back at their starting volumes, so the " + liq + " left in B must equal the water that entered A: " + w + " litres.";
      if (ask === "wA") return { q: q + "How many litres of water does A now contain?", ans: n(w) + " litres", wrong: wr(w, [back, y * Y / (X + Y), y / 2, y, y * X / (X + y)], U("litres"), 1), e: e };
      if (ask === "mB") return { q: q + "How many litres of " + liq + " does B now contain?", ans: n(w) + " litres", wrong: wr(w, [back, y, y / 2, y * Y / (X + Y), y * X / (X + y)], U("litres"), 1), e: e };
      return { q: q + "What percent of the liquid in A is now " + liq + "?", ans: pc(pct), wrong: wr(pct, [100 - pct, (X - y) / X * 100, 100 * X / (X + y), (X - back) / X * 100, 100 - 100 * y / (Y + y)], pc, 2.5), e: e + " So " + liq + " is " + n(X - w) + "/" + X + " = " + pc(pct) + " of A." };
    }
  });

  /* ============================== AVERAGES ============================== */
  var TA = "Averages";

  G.gen({
    id: "ar.avg.misread", s: QS, t: TA, x: "GC", d: 2, k: "Duplicate and misread entries",
    make: function () {
      var n0, A, s, x, x2, tot, sum, ans, ok = false;
      for (var tries = 0; tries < 2000 && !ok; tries++) {
        n0 = ri(21, 51); A = ri(40, 75) + pick([0, 0, 0.5, 0.2, 0.4, 0.6, 0.8]);
        s = ri(35, 95); x = ri(30, 95); x2 = ri(10, 99);
        if (Math.abs(x - x2) < 9) continue;
        tot = Math.round(n0 * A * 10) / 10;
        if (!isInt(tot)) continue;
        sum = tot - s - x2 + x; ans = sum / (n0 - 1);
        if (!clean(ans, 1) || Math.abs(ans - A) < 0.05) continue;
        ok = true;
      }
      if (!ok) return this.make();
      ans = G.round(ans, 1);
      return {
        q: "A teacher worked out the average mark of a class as " + n(A) + ", using " + n0 + " entries in her register. She then noticed that one student's mark of " + s + " had been entered twice, and that another student's mark of " + x + " had been entered as " + x2 + ". What is the correct average mark of the class?",
        ans: n(ans),
        wrong: wr(ans, [sum / n0, (tot - x2 + x) / (n0 - 1), (tot - s + x2 - x) / (n0 - 1), (tot - x2 + x) / n0, A], n, 0.5),
        e: "Recorded total = " + n0 + " × " + n(A) + " = " + n(tot) + ". Remove the duplicate " + s + " and replace " + x2 + " by " + x + ": " + n(tot) + " − " + s + " − " + x2 + " + " + x + " = " + n(sum) + ". The class has only " + (n0 - 1) + " students, so the average is " + n(sum) + "/" + (n0 - 1) + " = " + n(ans) + ". Still dividing by " + n0 + " is the trap."
      };
    }
  });

  G.gen({
    id: "ar.avg.bowler", s: QS, t: TA, x: "GC", d: 2, k: "Bowling average",
    make: function () {
      var W, r100, x100, w, q100, ok = false;
      for (var tries = 0; tries < 4000 && !ok; tries++) {
        W = ri(20, 160); r100 = ri(100, 280) * 10; x100 = pick([10, 20, 25, 40, 50]); w = ri(4, 8);
        q100 = w * (r100 - x100) - x100 * W;
        if (q100 % 100 || (r100 * W) % 100 || q100 < 800 || q100 > 9000) continue;
        ok = true;
      }
      if (!ok) return this.make();
      var r = r100 / 100, x = x100 / 100, q = q100 / 100, nr = G.round(r - x, 2), E = G.round(w * nr - q, 2);
      var askBefore = pick([true, false]), ans = askBefore ? W : W + w;
      return {
        q: "Before a match, a bowler's career average was " + n(r) + " runs per wicket. In the match he took " + w + " wickets for " + q + " runs, and his average came down to " + n(nr) + ". How many wickets " + (askBefore ? "had he taken before this match" : "has he taken in all, including this match") + "?",
        ans: n(ans),
        wrong: wr(ans, [askBefore ? W + w : W, Math.round((w * r - q) / x), Math.round(q / x), Math.round(w * nr / x)], n, 5, 0),
        e: "At the new average of " + n(nr) + ", the " + w + " new wickets would have cost " + n(G.round(w * nr, 2)) + " runs. They cost only " + q + ", which is " + n(E) + " runs fewer. That saving is what pulls each earlier wicket down by " + n(x) + " runs, so the earlier wickets number " + n(E) + "/" + n(x) + " = " + W + ", and the career total is " + (W + w) + ". Compare the new wickets with the new average, not the old one."
      };
    }
  });

  G.gen({
    id: "ar.avg.hilo", s: QS, t: TA, x: "GC", d: 2, k: "Leaving out highest and lowest",
    make: function () {
      var n0, B, H, L, A, ok = false;
      for (var tries = 0; tries < 4000 && !ok; tries++) {
        n0 = ri(20, 50); B = ri(28, 56); H = ri(95, 220); L = ri(0, 24);
        A = ((n0 - 2) * B + H + L) / n0;
        if (!isInt(A * 2) || Math.abs(A - B) < 0.4) continue;
        ok = true;
      }
      if (!ok) return this.make();
      var D = H - L, sHL = H + L, askH = pick([true, true, false]), ans = askH ? H : L;
      return {
        q: "A batter averages " + n(A) + " runs over " + n0 + " innings, in each of which she was out. Her highest score exceeds her lowest by " + D + " runs. If these two innings are left out, her average over the remaining " + (n0 - 2) + " innings is " + B + ". What is her " + (askH ? "highest" : "lowest") + " score?",
        ans: n(ans),
        wrong: wr(ans, askH ? [Math.round(sHL / 2), sHL, D, H - L / 2 === H ? H + 10 : Math.round(n0 * A - (n0 - 1) * B)] : [Math.round(sHL / 2), Math.abs(Math.round(n0 * (A - B))), L + 10, Math.round(sHL / 4)], n, 5, 0),
        e: "Total runs = " + n0 + " × " + n(A) + " = " + n(n0 * A) + ". The other " + (n0 - 2) + " innings total " + (n0 - 2) + " × " + B + " = " + n((n0 - 2) * B) + ". So highest + lowest = " + sHL + ", and highest − lowest = " + D + ". Highest = (" + sHL + " + " + D + ")/2 = " + H + " and lowest = " + L + "."
      };
    }
  });

  G.gen({
    id: "ar.avg.erase", s: QS, t: TA, x: "GC", d: 3, k: "One number erased from 1 to n",
    make: function () {
      var n0 = ri(12, 80), e0 = ri(1, n0), full = n0 * (n0 + 1) / 2, S = full - e0, den = n0 - 1;
      var g = gcd(S, den), P = S / g, Qd = den / g;
      if (Qd < 4) return this.make();
      var count = 0;
      for (var k = 2; k <= 300; k++) {
        if ((k - 1) % Qd) continue;
        var ee = k * (k + 1) / 2 - P * (k - 1) / Qd;
        if (ee >= 1 && ee <= k) count++;
      }
      if (count !== 1) return this.make();
      var approx = G.round(2 * P / Qd, 1);
      return {
        q: "The whole numbers 1, 2, 3, ..., n are written on a board, where n is not told to you. One of the numbers is erased. The average of the numbers that remain is " + mixed(P, Qd) + ". Which number was erased?",
        ans: String(e0),
        wrong: wr(e0, [n0 + 1 - e0, Qd, e0 + 1, n0, e0 - 1], n, 2, 0),
        e: "Erasing the largest number leaves an average of n/2, and erasing the smallest leaves n/2 + 1. So the given average lies between n/2 and n/2 + 1, which puts n between " + n(G.round(approx - 2, 1)) + " and " + n(approx) + ". The remaining n − 1 numbers have a whole-number sum, so n − 1 must be a multiple of " + Qd + ". That fixes n − 1 = " + den + " and n = " + n0 + ". Sum of 1 to " + n0 + " = " + n(full) + ". Remaining sum = " + mixed(P, Qd) + " × " + den + " = " + n(S) + ". Erased number = " + n(full) + " − " + n(S) + " = " + e0 + "."
      };
    }
  });

  G.gen({
    id: "ar.avg.median", s: QS, t: TA, x: "GC", d: 3, k: "Greatest possible value",
    make: function () {
      var k = pick([5, 7, 9]), h = (k - 1) / 2, m = ri(h + 2, 40), A = ri(m, m + 25);
      var tot = k * A, Max = tot - h * m - h * h;
      if (Max < m + h + 3) return this.make();
      var low = [], mid = [], i;
      for (i = 1; i <= h; i++) low.push(i);
      for (i = 1; i <= h - 1; i++) mid.push(m + i);
      var lowS = h * (h + 1) / 2, midS = (h - 1) * m + h * (h - 1) / 2;
      var cx = pick([["The average of " + k + " different positive integers is " + A + " and their median is " + m + ".", "the largest of them"], ["The weights of " + k + " parcels are different whole numbers of kilograms. Their average weight is " + A + " kg and their median weight is " + m + " kg.", "the weight of the heaviest parcel, in kg"], ["In a quiz, " + k + " teams got different positive whole-number scores. The average score was " + A + " and the median score was " + m + ".", "the top score"]]);
      return {
        q: cx[0] + " What is the greatest possible value of " + cx[1] + "?",
        ans: n(Max),
        wrong: wr(Max, [tot - lowS - h * m, tot - lowS - m - (h - 1) * (h + 2) / 2 - (h - 1) * h, tot - (k - 1) * m, tot - lowS - m, Max + h], n, 3, 0),
        e: "Total = " + k + " × " + A + " = " + tot + ". To make the largest as big as possible, make the other " + (k - 1) + " as small as possible. The " + h + " below the median can be " + low.join(", ") + " (sum " + lowS + "). The median is " + m + ". " + (h === 2 ? "The one number between the median and the largest must be above " + m + ", so at least " + (m + 1) : "The " + (h - 1) + " between the median and the largest must be different and above " + m + ": " + mid.join(", ") + " (sum " + midS + ")") + ". Largest = " + tot + " − " + lowS + " − " + m + " − " + midS + " = " + Max + ". The trap is to make the numbers above the median small as well, which the median does not allow."
      };
    }
  });

  G.gen({
    id: "ar.avg.group", s: QS, t: TA, x: "GC", d: 3, k: "Weighted average with a count constraint",
    make: function () {
      var u = ri(1, 14), v = ri(1, 14), s = u + v;
      if (u === v || gcd(u, v) !== 1 || s < 7 || s > 23) return this.make();
      var t = pick([0.1, 0.2, 0.25, 0.5]), lowAvg = ri(22, 38), gap = G.round(s * t, 2), hiAvg = G.round(lowAvg + gap, 2), A = G.round(lowAvg + u * t, 2);
      var kk = ri(2, 7), N = kk * s, lo = N - ri(1, s - 1), hi = N + ri(1, s - 1);
      var cx = pick([["The average age of the members of a club is " + n(A) + " years.", "men", "women", " years", "The club has", "members"], ["The average score of a class in a test is " + n(A) + ".", "boys", "girls", "", "The class has", "students"], ["The average weight of the players at a camp is " + n(A) + " kg.", "seniors", "juniors", " kg", "The camp has", "players"]]);
      var flip = pick([true, false]), gH = flip ? cx[2] : cx[1], gL = flip ? cx[1] : cx[2];
      var ask = pick(["H", "L", "N"]), ans = ask === "H" ? u * kk : ask === "L" ? v * kk : N;
      var e = "By alligation, " + gH + " : " + gL + " = (" + n(A) + " − " + n(lowAvg) + ") : (" + n(hiAvg) + " − " + n(A) + ") = " + n(G.round(A - lowAvg, 2)) + " : " + n(G.round(hiAvg - A, 2)) + " = " + u + " : " + v + ". So the total is a multiple of " + s + ", and the only multiple of " + s + " between " + lo + " and " + hi + " is " + N + ". There are " + (u * kk) + " " + gH + " and " + (v * kk) + " " + gL + ".";
      return {
        q: cx[0] + " The " + gH + " average " + n(hiAvg) + cx[3] + " and the " + gL + " average " + n(lowAvg) + cx[3] + ". " + cx[4] + " more than " + lo + " but fewer than " + hi + " " + cx[5] + ". How many " + (ask === "H" ? gH + " are there" : ask === "L" ? gL + " are there" : cx[5] + " are there in all") + "?",
        ans: n(ans),
        wrong: wr(ans, ask === "N" ? [N + s <= hi + s ? N + 1 : N + 2, lo + 1 === N ? N - 2 : lo + 1, hi - 1 === N ? N + 2 : hi - 1, u * kk] : [ask === "H" ? v * kk : u * kk, (ask === "H" ? u : v) * (kk + 1), (ask === "H" ? u : v) * (kk - 1), Math.round(N / 2)], n, 1, 0),
        e: e
      };
    }
  });

  /* ======================= TIME, SPEED & DISTANCE ======================= */
  var TS = "Time, Speed & Distance";
  var KMH = U("km/h"), KM = U("km"), MT = U("m");

  G.gen({
    id: "ar.tsd.late", s: QS, t: TS, x: "GC", d: 2, k: "Late and early",
    make: function () {
      var s1, s2, D, T1, T2, t1, t2, T, ok = false;
      for (var tries = 0; tries < 2000 && !ok; tries++) {
        var sp = G.sample([10, 12, 15, 16, 18, 20, 24, 25, 30, 32, 36, 40, 45, 48, 50, 54, 60, 72], 3).sort(function (u, v) { return u - v; });
        s1 = sp[0]; s2 = sp[2]; D = ri(2, 90) * 2;
        T1 = D / s1 * 60; T2 = D / s2 * 60; T = D / sp[1] * 60;
        if (!isInt(T1) || !isInt(T2) || !isInt(T)) continue;
        T1 = Math.round(T1); T2 = Math.round(T2); T = Math.round(T);
        t1 = T1 - T; t2 = T - T2;
        if (t1 < 2 || t2 < 2 || t1 > 45 || t2 > 45 || t1 === t2) continue;
        ok = true;
      }
      if (!ok) return this.make();
      var onT = G.round(D / T * 60, 1), nm = one(), askS = pick([true, true, false]);
      var place = pick(["the office", "the railway station", "college", "the airport", "the exam centre"]);
      var q = nm + " has to reach " + place + " at a fixed time. Travelling at " + s1 + " km/h, " + nm + " would be " + t1 + " minutes late. Travelling at " + s2 + " km/h, " + nm + " would be " + t2 + " minutes early. ";
      var e = "The two journeys differ by " + t1 + " + " + t2 + " = " + (t1 + t2) + " minutes. So D/" + s1 + " − D/" + s2 + " = " + (t1 + t2) + "/60, which gives D = " + n(D) + " km. At " + s1 + " km/h the trip takes " + T1 + " minutes, so the time available is " + T1 + " − " + t1 + " = " + T + " minutes, and the speed needed is " + n(D) + " km in " + T + " minutes = " + n(onT) + " km/h.";
      if (askS) return { q: q + "At what speed should " + nm + " travel to arrive exactly on time?", ans: KMH(onT), wrong: wr(onT, [(s1 + s2) / 2, 2 * s1 * s2 / (s1 + s2), (s1 * t2 + s2 * t1) / (t1 + t2), s1 + (s2 - s1) * t2 / (t1 + t2)], KMH, 2.5), e: e + " It is not the average of the two speeds." };
      return { q: q + "How far away is " + place + "?", ans: KM(D), wrong: wr(D, [t1 !== t2 ? Math.abs(t1 - t2) / 60 * s1 * s2 / (s2 - s1) : D / 2, (t1 + t2) / 60 * (s1 + s2) / 2, D * 2, D / 2], KM, 5), e: e };
    }
  });

  G.gen({
    id: "ar.tsd.trains", s: QS, t: TS, x: "GC", d: 2, k: "Two trains, both directions",
    make: function () {
      var u = pick([15, 20, 25, 30, 35]), v = pick([5, 10, 15, 20, 25]);
      if (v >= u) return this.make();
      var Lt = lcm(u + v, u - v) * ri(1, 6);
      if (Lt < 200 || Lt > 1200 || Lt % 10) return this.make();
      var t1 = Lt / (u + v), t2 = Lt / (u - v);
      if (t2 > 180) return this.make();
      var L1 = ri(8, Lt / 10 - 8) * 10, L2 = Lt - L1, askF = pick([true, false]), ans = (askF ? u : v) * 3.6;
      return {
        q: "Two trains, " + L1 + " m and " + L2 + " m long, run at constant speeds on parallel tracks. Running in opposite directions, they cross each other completely in " + t1 + " seconds. Running in the same direction, the faster train takes " + t2 + " seconds to pass the slower one completely. What is the speed of the " + (askF ? "faster" : "slower") + " train?",
        ans: KMH(ans),
        wrong: wr(ans, [(askF ? v : u) * 3.6, askF ? u : v, (u + v) * 3.6, (u + v) * 1.8, (u - v) * 3.6], KMH, 9),
        e: "To cross completely, the trains cover " + L1 + " + " + L2 + " = " + Lt + " m at their relative speed. Opposite directions: sum of speeds = " + Lt + "/" + t1 + " = " + (u + v) + " m/s. Same direction: difference = " + Lt + "/" + t2 + " = " + (u - v) + " m/s. So the speeds are " + u + " m/s and " + v + " m/s, that is " + n(u * 3.6) + " km/h and " + n(v * 3.6) + " km/h (multiply by 18/5)."
      };
    }
  });

  G.gen({
    id: "ar.tsd.raft", s: QS, t: TS, x: "GC", d: 2, k: "Boats without the distance",
    make: function () {
      var b0, s, x, y, D, a, b, raft, still, ok = false;
      for (var tries = 0; tries < 3000 && !ok; tries++) {
        b0 = ri(4, 30); s = ri(1, b0 - 2); x = b0 + s; y = b0 - s;
        D = lcm(x, y) * pick([1, 1, 2, 3]); a = D / x; b = D / y;
        if (b > 40 || a < 2) continue;
        raft = D / s; still = D / b0;
        if (raft > 300) continue;
        ok = true;
      }
      if (!ok) return this.make();
      var ask = pick(["raft", "still"]);
      if (ask === "raft" && !isInt(raft * 2)) ask = "still";
      if (ask === "still" && !isInt(still * 2)) { if (isInt(raft * 2)) ask = "raft"; else return this.make(); }
      var HR = U("hours"), twn = pick([["P", "Q"], ["A", "B"], ["Rampur", "Sitapur"], ["X", "Y"]]);
      var q = "A motorboat takes " + a + " hours to go downstream from " + twn[0] + " to " + twn[1] + " and " + b + " hours to come back, with its engine at the same setting both ways. ";
      var e = "Let the distance be d. Downstream speed = d/" + a + " and upstream speed = d/" + b + ". The current is half their difference, d(" + b + " − " + a + ")/(2 × " + a + " × " + b + "), so a raft needs 2 × " + a + " × " + b + "/(" + b + " − " + a + ") = " + n(raft) + " hours. The still-water speed is half their sum, so in still water the boat needs 2 × " + a + " × " + b + "/(" + a + " + " + b + ") = " + n(still) + " hours.";
      if (ask === "raft") return { q: q + "How long would a raft, drifting with the current, take to float from " + twn[0] + " to " + twn[1] + "?", ans: HR(raft), wrong: wr(raft, [a * b / (b - a), b - a, still, a + b, (a + b) / 2], HR, 2), e: e };
      return { q: q + "How long would the boat take to cover the distance from " + twn[0] + " to " + twn[1] + " in still water?", ans: HR(still), wrong: wr(still, [(a + b) / 2, a * b / (a + b), raft, Math.sqrt(a * b)], HR, 1), e: e + " The simple average of " + a + " and " + b + " hours is the trap: speeds average, not times." };
    }
  });

  G.gen({
    id: "ar.tsd.race", s: QS, t: TS, x: "GC", d: 2, k: "Races and head starts",
    make: function () {
      var L, x, y, st, ok = false;
      for (var tries = 0; tries < 3000 && !ok; tries++) {
        L = pick([400, 800, 1000, 1200, 1500, 1600, 2000]); x = ri(2, 25) * 10; y = x + ri(2, 25) * 10;
        if (y > L / 2) continue;
        st = L * (y - x) / (L - x);
        if (!isInt(st)) continue;
        ok = true;
      }
      if (!ok) return this.make();
      st = Math.round(st);
      var nm = G.names(3), cRuns = L - st, head = pick([true, false]);
      var q = head
        ? "In a " + n(L) + " m race, " + nm[0] + " can give " + nm[1] + " a start of " + x + " m and " + nm[2] + " a start of " + y + " m, and each race then ends in a dead heat. Running at the same speeds, how many metres' start can " + nm[1] + " give " + nm[2] + " in a " + n(L) + " m race so that they finish together?"
        : "In a " + n(L) + " m race, " + nm[0] + " beats " + nm[1] + " by " + x + " m and beats " + nm[2] + " by " + y + " m. All three run at constant speeds. By how many metres does " + nm[1] + " beat " + nm[2] + " in a " + n(L) + " m race?";
      return {
        q: q,
        ans: MT(st),
        wrong: wr(st, [y - x, L * (y - x) / (L - y), (y - x) * (L - x) / L, st / 2], MT, 10, 1),
        e: "While " + nm[0] + " runs " + n(L) + " m, " + nm[1] + " runs " + n(L - x) + " m and " + nm[2] + " runs " + n(L - y) + " m. So when " + nm[1] + " runs " + n(L) + " m, " + nm[2] + " runs " + n(L) + " × " + n(L - y) + "/" + n(L - x) + " = " + n(cRuns) + " m. The gap is " + n(L) + " − " + n(cRuns) + " = " + st + " m. The answer is not " + y + " − " + x + " = " + (y - x) + " m: that is the gap when " + nm[1] + " has run only " + n(L - x) + " m."
      };
    }
  });

  G.gen({
    id: "ar.tsd.two", s: QS, t: TS, x: "GC", d: 3, k: "Train passing two people",
    make: function () {
      var V, v1, v2, opp, t1, t2, L, ok = false;
      for (var tries = 0; tries < 6000 && !ok; tries++) {
        V = ri(36, 108); v1 = pick([3, 4, 4.5, 5, 6]); v2 = pick([9, 10, 12, 15, 18, 20]); opp = pick([true, false]);
        t1 = ri(5, 40); L = (V - v1) * 5 / 18 * t1;
        if (!isInt(L) || Math.round(L) % 5 || L < 80 || L > 700) continue;
        L = Math.round(L); t2 = L / ((opp ? V + v2 : V - v2) * 5 / 18);
        if (!isInt(t2 * 2) || t2 < 3) continue;
        t2 = G.round(t2, 1);
        ok = true;
      }
      if (!ok) return this.make();
      var askL = pick([true, false]);
      var q = "A train overtakes a man walking along the track at " + v1 + " km/h and passes him completely in " + t1 + " seconds. It then " + (opp ? "meets a cyclist riding towards it at " : "overtakes a cyclist riding in its own direction at ") + v2 + " km/h and passes the cyclist completely in " + n(t2) + " seconds. ";
      var e = "Passing a person means covering the train's own length at the relative speed. With the train at V km/h: (V − " + v1 + ") × " + t1 + " = (V " + (opp ? "+" : "−") + " " + v2 + ") × " + n(t2) + ", which gives V = " + V + " km/h. Relative to the walker the train moves at " + n(V - v1) + " km/h, so its length is " + n(V - v1) + " × 5/18 × " + t1 + " = " + L + " m.";
      if (askL) return { q: q + "How long is the train?", ans: MT(L), wrong: wr(L, [Math.round(V * 5 / 18 * t1), Math.round((V - v1) * 5 / 18 * t2), Math.round((V + v1) * 5 / 18 * t1), Math.round(V * 5 / 18 * t2)], MT, 20, 0), e: e + " Using the train's own speed instead of the relative speed overstates the length." };
      return { q: q + "What is the speed of the train?", ans: KMH(V), wrong: wr(V, [V - v1, opp ? V + v2 : V - v2, V + v1, L / t1], KMH, 6, 1), e: e };
    }
  });

  G.gen({
    id: "ar.tsd.circ", s: QS, t: TS, x: "GC", d: 3, k: "Circular track",
    make: function () {
      var a = ri(2, 12), b = ri(2, 12);
      if (a === b) return this.make();
      var opp = pick([true, false]), C = pick([200, 240, 300, 360, 400, 480, 600, 720, 800, 1200]);
      var g = gcd(a, b), a1 = a / g, b1 = b / g, nm = G.names(2), ask = pick(["points", "start", "first"]);
      var rel = opp ? a + b : Math.abs(a - b), pts = opp ? a1 + b1 : Math.abs(a1 - b1);
      if (ask === "points" && pts < 2) return this.make();
      var q = nm[0] + " and " + nm[1] + " start together from the same point on a circular track " + n(C) + " m long and keep running at " + a + " m/s and " + b + " m/s, " + (opp ? "in opposite directions" : "in the same direction") + ". ";
      if (ask === "points") return {
        q: q + "At how many different points on the track do they meet?",
        ans: String(pts),
        wrong: wr(pts, [opp ? Math.abs(a1 - b1) : a1 + b1, rel === pts ? pts + 1 : rel, Math.max(a1, b1), Math.min(a1, b1), pts + 1], n, 1, 0),
        e: (g > 1 ? "Reduce the speed ratio: " + a + " : " + b + " = " + a1 + " : " + b1 + "." : "The speed ratio " + a + " : " + b + " is already in lowest terms.") + " Runners in the same direction meet at (difference of the reduced terms) distinct points, and runners in opposite directions at (sum of the reduced terms) points. Here that is " + pts + ". Reason: by the time both are back at the start together, " + nm[0] + " has run " + a1 + " laps and " + nm[1] + " " + b1 + " laps, so they have met " + pts + " time" + (pts > 1 ? "s" : "") + ", at equally spaced points, and the pattern then repeats. The track length does not matter."
      };
      if (ask === "start") {
        if (C % g) return this.make();
        var tS = C / g, tF = C / rel;
        return {
          q: q + "After how many seconds are they first together again at the starting point?",
          ans: n(tS) + " s",
          wrong: wr(tS, [Math.round(tF) === tS ? tS * 2 : Math.round(tF), Math.round(C / Math.min(a, b)) === tS ? tS / 2 : Math.round(C / Math.min(a, b)), Math.round(C / (opp ? Math.abs(a - b) : a + b)), tS * 2, tS / 2], U("s"), 10, 0),
          e: "After t seconds they have run " + a + "t/" + n(C) + " and " + b + "t/" + n(C) + " laps. Both are whole numbers for the first time when t = " + n(C) + "/HCF(" + a + ", " + b + ") = " + n(C) + "/" + g + " = " + n(tS) + " s (" + nm[0] + " has then run " + a1 + " laps and " + nm[1] + " " + b1 + ")." + (pts > 1 ? " Dividing the track by the relative speed, " + n(C) + "/" + rel + ", gives only their first meeting anywhere on the track." : "")
        };
      }
      var posNum = (a * C) % (C * rel), pos = posNum / rel;
      if (!isInt(pos) || pos < 1) return this.make();
      pos = Math.round(pos);
      return {
        q: q + "How far from the starting point, measured along the track in " + nm[0] + "'s running direction, do they meet for the first time?",
        ans: MT(pos),
        wrong: wr(pos, [C - pos === pos ? C / 4 : C - pos, Math.round(C * a / (a + b)) === pos ? Math.round(C * b / (a + b) / 2) : Math.round(C * a / (a + b)), C / 2, Math.round(C * Math.min(a, b) / Math.max(a, b))], MT, 20, 0),
        e: "They first meet when the " + (opp ? "distances they run add up to one lap" : "faster one gains a full lap") + ": after " + n(C) + "/" + rel + " = " + G.frac(C, rel) + " s. In that time " + nm[0] + " runs " + a + " × " + G.frac(C, rel) + " = " + n(a * C / rel) + " m" + (a * C / rel >= C ? ", which is " + Math.floor(a * C / rel / C) + " full lap" + (Math.floor(a * C / rel / C) > 1 ? "s" : "") + " plus " + pos + " m" : "") + ". So they meet " + pos + " m from the start in " + nm[0] + "'s direction."
      };
    }
  });

  G.gen({
    id: "ar.tsd.meet", s: QS, t: TS, x: "GC", d: 3, k: "Times after meeting",
    make: function () {
      var p = ri(1, 5), q = ri(1, 5);
      if (p === q || gcd(p, q) !== 1) return this.make();
      var kk = pick([1, 2, 3, 4, 0.5, 0.25, 1.5]), t1 = kk * q * q, t2 = kk * p * p;
      if (t1 > 9 || t2 > 9) return this.make();
      var u = ri(4, 30), va = p * u, vb = q * u;
      if (va < 10 || vb < 10 || va > 120 || vb > 120) return this.make();
      var tm = kk * p * q, D = (va + vb) * tm;
      if (!isInt(D) || D > 900) return this.make();
      var nm = G.names(2), twn = pick([["P", "Q"], ["A", "B"], ["X", "Y"], ["town M", "town N"], ["Rampur", "Sitapur"]]), ask = pick(["speed", "dist"]);
      var qq = nm[0] + " leaves " + twn[0] + " for " + twn[1] + " at the same moment that " + nm[1] + " leaves " + twn[1] + " for " + twn[0] + " along the same road, each at a constant speed. After they pass each other, " + nm[0] + " takes " + hm(t1 * 60) + " to reach " + twn[1] + " and " + nm[1] + " takes " + hm(t2 * 60) + " to reach " + twn[0] + ". " + nm[0] + "'s speed is " + va + " km/h. ";
      var e = "Let them meet after t hours. What " + nm[0] + " still has to cover is what " + nm[1] + " covered in t hours, and the other way round. So (speed of " + nm[0] + ")/(speed of " + nm[1] + ") = t/" + n(t1) + " = " + n(t2) + "/t, which gives t² = " + n(t1) + " × " + n(t2) + ", t = " + n(tm) + " hours, and a speed ratio of " + p + " : " + q + ". " + nm[1] + "'s speed is " + vb + " km/h and the distance is (" + va + " + " + vb + ") × " + n(tm) + " = " + n(D) + " km. The speeds are in the inverse ratio of the square roots of the times after meeting, not of the times themselves.";
      if (ask === "speed") return { q: qq + "What is " + nm[1] + "'s speed?", ans: KMH(vb), wrong: wr(vb, [va * q * q / (p * p), va * p / q, va * p * p / (q * q), (va + vb) / 2].filter(function (z) { return z >= 8 && z <= 160; }), KMH, 5), e: e };
      return { q: qq + "How far is " + twn[0] + " from " + twn[1] + "?", ans: KM(D), wrong: wr(D, [va * (t1 + t2), va * t1 + vb * t2, (va + vb) * (t1 + t2) / 2, va * t1 * 2], KM, 10), e: e };
    }
  });

  G.gen({
    id: "ar.tsd.esc", s: QS, t: TS, x: "GC", d: 3, k: "Escalator steps",
    make: function () {
      var v = ri(2, 7), e0 = ri(1, v - 1);
      if (gcd(v, e0) !== 1 || e0 * 3 > v * 2) return this.make();
      var N = lcm(v + e0, v - e0) * ri(1, 12);
      if (N < 20 || N > 240 || N * v / (v - e0) > 300) return this.make();
      var n1 = N * v / (v + e0), n2 = N * v / (v - e0), nm = one();
      return {
        q: nm + " walks up an escalator that is moving up and counts " + n1 + " steps before reaching the top. Walking at the same pace, " + nm + " then walks down the same up-moving escalator and counts " + n2 + " steps before reaching the bottom. How many steps of the escalator are visible when it is switched off?",
        ans: String(N),
        wrong: wr(N, [Math.ceil((n1 + n2) / 2), Math.round(Math.sqrt(n1 * n2)), n2 - n1 >= 12 ? n2 - n1 : N + 6, n1 + n2], n, 4, 0),
        e: "Let the escalator move x steps in the time " + nm + " takes one step. Going up, the escalator helps: N = " + n1 + " + " + n1 + "x. Going down against it: N = " + n2 + " − " + n2 + "x. Equating, x = (" + n2 + " − " + n1 + ")/(" + n2 + " + " + n1 + ") = " + G.frac(e0, v) + ", so N = " + n1 + " × (1 + " + G.frac(e0, v) + ") = " + N + ". Shortcut: N = 2 × " + n1 + " × " + n2 + "/(" + n1 + " + " + n2 + "), the harmonic mean, not the simple average " + n((n1 + n2) / 2) + "."
      };
    }
  });

  /* ============================= TIME & WORK ============================= */
  var TW = "Time & Work";

  G.gen({
    id: "ar.tw.leave", s: QS, t: TW, x: "GC", d: 2, k: "One leaves before the end",
    make: function () {
      var a, b, x, T, ok = false;
      for (var tries = 0; tries < 3000 && !ok; tries++) {
        a = ri(8, 40); b = ri(8, 40); x = ri(2, 10);
        if (a === b) continue;
        T = b * (a + x) / (a + b);
        if (!isInt(T) || T < x + 2) continue;
        ok = true;
      }
      if (!ok) return this.make();
      T = Math.round(T);
      var nm = G.names(2), askT = pick([true, true, false]), ans = askT ? T : T - x, DY = U("days");
      return {
        q: nm[0] + " can do a job alone in " + a + " days and " + nm[1] + " can do it alone in " + b + " days. They start together, but " + nm[0] + " leaves " + x + " days before the job is finished and " + nm[1] + " completes it alone. " + (askT ? "How many days does the whole job take?" : "For how many days does " + nm[0] + " work?"),
        ans: DY(ans),
        wrong: wr(ans, askT ? [a * b / (a + b) + x, T - x, b * (a - x) / (a + b), a * b / (a + b)] : [T, a * b / (a + b), a * (b - x) / (a + b), a * b / (a + b) - x], DY, 2),
        e: "Let the job take T days. " + nm[1] + " works all T days and " + nm[0] + " works T − " + x + " days: (T − " + x + ")/" + a + " + T/" + b + " = 1. Multiplying by " + (a * b) + ": " + b + "(T − " + x + ") + " + a + "T = " + (a * b) + ", so T = " + b + " × " + (a + x) + "/" + (a + b) + " = " + T + " days, and " + nm[0] + " works " + (T - x) + " days. Adding " + x + " days to the time they would take together is wrong, because " + nm[1] + " alone is slower than the pair."
      };
    }
  });

  G.gen({
    id: "ar.tw.eff", s: QS, t: TW, x: "GC", d: 2, k: "Efficiency ratio",
    make: function () {
      var p = pick([20, 25, 40, 50, 60, 75, 80, 100, 125, 150, 200, 300]), g = gcd(100 + p, 100), m = (100 + p) / g, nn = 100 / g;
      var kk = ri(1, 8), D = (m - nn) * kk, ta = nn * kk, tb = m * kk;
      if (ta < 4 || tb > 90) return this.make();
      var nm = G.names(2), ans = mixed(ta * tb, ta + tb);
      var cands = [String(ta), mixed(ta + tb, 2), mixed(D * 100, p), String(tb), mixed(ta * tb, tb - ta), mixed(ta * tb * 2, ta + tb)];
      return {
        q: nm[0] + " is " + p + "% more efficient than " + nm[1] + ". Working alone, " + nm[0] + " finishes a certain job " + D + " days sooner than " + nm[1] + " would. How many days do the two take working together?",
        ans: ans,
        wrong: cands,
        e: "Efficiencies are " + (100 + p) + " : 100 = " + m + " : " + nn + ", so the times taken are in the inverse ratio " + nn + " : " + m + ". The difference of " + (m - nn) + " part" + (m - nn > 1 ? "s" : "") + " is " + D + " days, so " + nm[0] + " takes " + ta + " days and " + nm[1] + " " + tb + " days. Together: " + ta + " × " + tb + "/(" + ta + " + " + tb + ") = " + ans + " days. Note that " + p + "% more efficient does not mean " + p + "% less time."
      };
    }
  });

  G.gen({
    id: "ar.tw.wages", s: QS, t: TW, x: "GC", d: 2, k: "Wages by work done",
    make: function () {
      var a, b, t, X, shA, shB, shC, ok = false;
      for (var tries = 0; tries < 3000 && !ok; tries++) {
        a = ri(8, 40); b = ri(8, 40); t = ri(3, 12);
        if (a === b || t * (a + b) >= a * b * 0.92) continue;
        X = ri(6, 90) * 100; shA = X * t / a; shB = X * t / b;
        if (!isInt(shA) || !isInt(shB)) continue;
        shA = Math.round(shA); shB = Math.round(shB); shC = X - shA - shB;
        if (shC < 100) continue;
        ok = true;
      }
      if (!ok) return this.make();
      var nm = G.names(3), cNum = a * b - t * (a + b), cDays = t * a * b / cNum;
      var ask = pick(["C", "C", "days"]);
      if (ask === "days" && !isInt(cDays)) ask = "C";
      var q = nm[0] + " alone can do a piece of work in " + a + " days and " + nm[1] + " alone in " + b + " days. With " + nm[2] + "'s help they finish it in " + t + " days and are paid " + rs(X) + " in all, shared in proportion to the work each did. ";
      var e = "In " + t + " days " + nm[0] + " does " + G.frac(t, a) + " of the work and " + nm[1] + " does " + G.frac(t, b) + ". " + nm[2] + " does the rest: 1 − " + G.frac(t, a) + " − " + G.frac(t, b) + " = " + G.frac(cNum, a * b) + ". Shares: " + nm[0] + " " + rs(shA) + ", " + nm[1] + " " + rs(shB) + ", " + nm[2] + " " + rs(shC) + ".";
      if (ask === "C") return { q: q + "What is " + nm[2] + "'s share?", ans: rs(shC), wrong: wr(shC, [Math.round(X / 3), shA, shB, Math.round(X * t / (a + b))], rs, 100, 0), e: e + " The money follows the work done, not an equal split." };
      return { q: q + "In how many days could " + nm[2] + " alone do the whole work?", ans: U("days")(cDays), wrong: wr(cDays, [a * b / (a + b), a + b - t, cDays / 2, a * b / t], U("days"), 3), e: e + " " + nm[2] + " does " + G.frac(cNum, a * b) + " of the work in " + t + " days, so the whole work would take " + t + " × " + G.frac(a * b, cNum) + " = " + n(cDays) + " days." };
    }
  });

  G.gen({
    id: "ar.tw.pairs", s: QS, t: TW, x: "GC", d: 2, k: "Working in pairs",
    make: function () {
      var x, y, z, Lc, s, half, r, who, ok = false;
      for (var tries = 0; tries < 8000 && !ok; tries++) {
        x = ri(6, 40); y = ri(6, 40); z = ri(6, 40);
        if (x === y || y === z || x === z) continue;
        Lc = lcm(lcm(x, y), z); s = Lc / x + Lc / y + Lc / z;
        if (s % 2) continue;
        half = s / 2; r = [half - Lc / y, half - Lc / z, half - Lc / x];
        if (r[0] <= 0 || r[1] <= 0 || r[2] <= 0) continue;
        var can = [0, 1, 2].filter(function (i) { return Lc % r[i] === 0 && Lc / r[i] <= 240; });
        if (!can.length) continue;
        who = pick(can); ok = true;
      }
      if (!ok) return this.make();
      var nm = G.names(3), ans = Lc / r[who], pairRate = [Lc / y, Lc / z, Lc / x], pairName = [nm[1] + " and " + nm[2], nm[2] + " and " + nm[0], nm[0] + " and " + nm[1]], DY = U("days");
      var o1 = (who + 1) % 3, o2 = (who + 2) % 3;
      return {
        q: nm[0] + " and " + nm[1] + " together can finish a job in " + x + " days, " + nm[1] + " and " + nm[2] + " in " + y + " days, and " + nm[2] + " and " + nm[0] + " in " + z + " days. How long would " + nm[who] + " alone take to do the job?",
        ans: DY(ans),
        wrong: wr(ans, [2 * Lc / s, Lc % r[o1] === 0 ? Lc / r[o1] : ans * 2, Lc % r[o2] === 0 ? Lc / r[o2] : ans / 2, Lc / half * 3, ans * 2], DY, 4),
        e: "Take the job as " + Lc + " units. Per day, " + nm[0] + " and " + nm[1] + " do " + (Lc / x) + ", " + nm[1] + " and " + nm[2] + " do " + (Lc / y) + ", and " + nm[2] + " and " + nm[0] + " do " + (Lc / z) + ". Adding counts everyone twice: 2 × (all three) = " + s + ", so all three do " + half + " units a day. " + nm[who] + " = " + half + " − (" + pairName[who] + ") = " + half + " − " + pairRate[who] + " = " + r[who] + " unit" + (r[who] > 1 ? "s" : "") + " a day, so " + nm[who] + " alone needs " + Lc + "/" + r[who] + " = " + ans + " days."
      };
    }
  });

  G.gen({
    id: "ar.tw.alt", s: QS, t: TW, x: "GC", d: 3, k: "Alternate days",
    make: function () {
      var a = ri(6, 30), b = ri(6, 30);
      if (a === b) return this.make();
      var W = lcm(a, b), ra = W / a, rb = W / b, nm = G.names(2);
      // returns [numerator, denominator, k, R] for "first" then "second" on alternate days
      var run = function (f, s2) {
        var k = Math.floor(W / (f + s2)), R = W - k * (f + s2);
        if (R === 0) return [2 * k, 1, k, R];
        if (R <= f) return [2 * k * f + R, f, k, R];
        return [(2 * k + 1) * s2 + (R - f), s2, k, R];
      };
      var A = run(ra, rb), B = run(rb, ra), ans = mixed(A[0], A[1]), oth = mixed(B[0], B[1]);
      if (ans === oth) return this.make();
      var k = A[2], R = A[3], tail;
      if (R === 0) tail = "That finishes the job exactly, in " + (2 * k) + " days.";
      else if (R <= ra) tail = "The remaining " + R + " unit" + (R > 1 ? "s" : "") + " fall to " + nm[0] + ", who needs " + G.frac(R, ra) + " of a day. Total = " + ans + " days.";
      else tail = "Of the remaining " + R + " units, " + nm[0] + " does " + ra + " on the next day, and " + nm[1] + " needs " + G.frac(R - ra, rb) + " of a day for the last " + (R - ra) + ". Total = " + ans + " days.";
      var val = A[0] / A[1];
      var cands = [oth, mixed(2 * a * b, a + b), String(Math.ceil(val) === val ? val + 1 : Math.ceil(val)), mixed(a * b, a + b), String(Math.floor(val) === val ? val - 1 : Math.floor(val)), String(Math.ceil(val) + 1)];
      return {
        q: nm[0] + " can finish a job alone in " + a + " days and " + nm[1] + " can finish it alone in " + b + " days. They work on alternate days, one person a day, starting with " + nm[0] + ". In how many days is the job finished?",
        ans: ans,
        wrong: cands,
        e: "Take the job as " + W + " units: " + nm[0] + " does " + ra + " a day and " + nm[1] + " " + rb + ". Each pair of days adds " + (ra + rb) + " units, so after " + k + " pairs (" + (2 * k) + " days) " + (k * (ra + rb)) + " units are done. " + tail + " Starting with " + nm[1] + " instead would give " + oth + " days, so the order matters and doubling the together-time is not safe."
      };
    }
  });

  G.gen({
    id: "ar.tw.crack", s: QS, t: TW, x: "GC", d: 3, k: "Leak part of the way up",
    make: function () {
      var H = { "1/2": "half", "1/3": "one-third", "2/3": "two-thirds", "1/4": "one-quarter", "3/4": "three-quarters", "2/5": "two-fifths", "3/5": "three-fifths" };
      var hk = pick(Object.keys(H)), num = +hk.split("/")[0], den = +hk.split("/")[1];
      var f = ri(4, 30) * 5, l = ri(1, f / 5 - 1) * 5, V = ri(4, 60) * 100;
      if (l > f * 0.7) return this.make();
      var lower = V * num / den, t1 = lower / f, t2 = (V - lower) / (f - l);
      if (!isInt(lower) || !isInt(t1) || !isInt(t2)) return this.make();
      lower = Math.round(lower); t1 = Math.round(t1); t2 = Math.round(t2);
      var ans = t1 + t2, plain = V / f, askExtra = pick([false, false, true]) && isInt(plain);
      var q = "An upright cylindrical tank of capacity " + n(V) + " litres is empty. A pipe pours water into it at " + f + " litres a minute. The tank has a crack at " + H[hk] + " of its height from the bottom, and whenever the water stands above the crack, " + l + " litres a minute leak out through it. ";
      var e = "Below the crack nothing leaks: the first " + n(lower) + " litres take " + n(lower) + "/" + f + " = " + t1 + " minutes. Above it the net inflow is " + f + " − " + l + " = " + (f - l) + " litres a minute, so the remaining " + n(V - lower) + " litres take " + t2 + " minutes. Total = " + ans + " minutes = " + hm(ans) + ". Applying the leak to the whole tank, " + n(V) + "/" + (f - l) + ", is the trap: the leak acts only on the part above the crack.";
      if (askExtra) return { q: q + "How much longer does the tank take to fill than it would without the crack?", ans: hm(ans - plain), wrong: wr(ans - plain, [V / (f - l) - plain, t2, lower / (f - l) - t1, (ans - plain) * 2], hm, 5, 0), e: e + " Without the crack it would take " + n(plain) + " minutes, so the crack costs " + hm(ans - plain) + "." };
      return { q: q + "How long does the tank take to fill?", ans: hm(ans), wrong: wr(ans, [V / (f - l), V / f, lower / (f - l) + (V - lower) / f, ans + t1], hm, 10, 0), e: e };
    }
  });

  G.gen({
    id: "ar.tw.gang", s: QS, t: TW, x: "GC", d: 3, k: "Workforce changing at intervals",
    make: function () {
      var N, m, k, join, j, r, W, D, T, i, ok = false;
      var rate = function (i2) { return N + (join ? i2 * m : -i2 * m); };
      for (var tries = 0; tries < 6000 && !ok; tries++) {
        N = ri(10, 60); m = ri(1, 6); k = ri(2, 6); join = pick([false, false, true]); j = ri(1, 4); r = ri(1, k);
        if (rate(j) < 2) continue;
        W = 0;
        for (i = 0; i < j; i++) W += k * rate(i);
        W += r * rate(j);
        if (W % N) continue;
        D = W / N; T = j * k + r; ok = true;
      }
      if (!ok) return this.make();
      var steps = [], cum = 0;
      for (i = 0; i < j; i++) { cum += k * rate(i); steps.push("days " + (i * k + 1) + " to " + ((i + 1) * k) + ": " + rate(i) + " × " + k + " = " + (k * rate(i))); }
      var avgT = W / ((N + rate(j)) / 2);
      return {
        q: "A job is planned as " + N + " workers for " + D + " days. " + N + " workers start it, but after every " + k + " days " + (join ? m + " more worker" + (m > 1 ? "s" : "") + " of the same ability join" : m + " of the workers " + (m > 1 ? "are" : "is") + " moved to another site") + ". In how many days is the job finished?",
        ans: U("days")(T),
        wrong: wr(T, [D, Math.round(avgT) === T ? T + 2 : Math.round(avgT), T + (join ? -1 : 1), T + k, T + (join ? 1 : -1)], U("days"), 2, 0),
        e: "The job is " + N + " × " + D + " = " + W + " worker-days. Count in blocks of " + k + " days: " + steps.join("; ") + ". That makes " + cum + " worker-days in " + (j * k) + " days. The remaining " + (W - cum) + " worker-days are done by " + rate(j) + " workers in " + r + " day" + (r > 1 ? "s" : "") + ". Total = " + T + " days. Working with a single average workforce does not give this, because the blocks are not equally weighted."
      };
    }
  });

  /* ================================ TIPS ================================ */
  G.tips("Percentages", [
    "Successive changes multiply: +a% then −b% is ×(1 + a/100)(1 − b/100). To undo a change of x%, you need 100x/(100 + x)% the other way, not x%.",
    "When a question quotes several percentages, name the base of each one before computing: of the roll, of votes cast, of valid votes, of the men, of the illiterate.",
    "If a total changes by i% while its two parts change by j% and s%, then i is the weighted average of j and s, so the parts are in the ratio (s − i) : (i − j)."
  ]);
  G.tips("Profit & Loss", [
    "False weights: real profit factor = (what he charges for) ÷ (what he actually gives). Cheating while buying and while selling multiply together with any mark-up or discount.",
    "'Buy a, get b free' is a discount of b/(a + b), not b/a.",
    "A price cut comes straight out of the unit margin. Compare margin × volume before and after, and keep fixed costs separate."
  ]);
  G.tips("Simple & Compound Interest", [
    "Under compound interest each year's interest is (1 + r) times the previous year's, so two successive yearly interests give the rate at once.",
    "Equal instalments: add the present values. x/(1 + r) + x/(1 + r)² + ... = loan.",
    "For 3 years, CI − SI = P(r/100)²(3 + r/100)."
  ]);
  G.tips("Ratio & Proportion", [
    "Partnership: profit splits in the ratio of capital × time. Take out any salary or commission first.",
    "If value varies as weight², breaking a piece in the ratio a : b : c keeps only (a² + b² + c²)/(a + b + c)² of the value.",
    "When shares are compared after adding or removing fixed amounts, adjust the total first and then split it in the ratio."
  ]);
  G.tips("Mixtures & Alligation", [
    "Repeated replacement: the fraction of the original liquid left after n rounds is (1 − x/V)ⁿ. Take the nth root of the final fraction to find x/V.",
    "Alligate on the fraction of one ingredient in the whole (a/(a + b)), never on ratio terms with different totals, and on cost price, never on selling price.",
    "When equal volumes are poured across and back, what A has gained of B's liquid equals what B has kept of A's liquid."
  ]);
  G.tips("Averages", [
    "Think in deviations: a new value changes the average by (its distance from the average) ÷ (the new count).",
    "For the greatest possible value of one item, make every other item as small as the conditions (distinct, median, minimum) allow.",
    "A weighted average fixes only the ratio of the group sizes. A range for the total then picks out the actual numbers."
  ]);
  G.tips("Time, Speed & Distance", [
    "If two people start towards each other at the same time and take a and b hours after meeting, their speeds are in the ratio √b : √a and they meet after √(ab) hours.",
    "Circular track, speeds in lowest terms a : b: they meet at a − b distinct points in the same direction and a + b in opposite directions. They are first together at the start after (track length) ÷ HCF of the speeds.",
    "Same distance at two speeds or two step counts: the answer is usually the harmonic mean 2ab/(a + b), not the simple average."
  ]);
  G.tips("Time & Work", [
    "Alternate-day work: count units done per two-day cycle, take as many full cycles as fit, then finish the remainder day by day. The starting person matters.",
    "Efficiency ratio m : n means time ratio n : m. A difference in days then gives the value of one part.",
    "When the workforce changes, count worker-days block by block against the total worker-days."
  ]);
})();
