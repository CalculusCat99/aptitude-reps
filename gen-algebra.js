// Generators for the algebra block of Quant: Number System, Linear Equations, Quadratic Equations,
// Inequalities & Modulus, Functions, Logarithms, Exponents & Surds, Sequences & Series.
// Every answer is computed in make(); where a closed form is risky the answer is found by brute force.
(function () {
  "use strict";
  var G = window.G;

  /* ---------------- helpers ---------------- */
  var SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUBS = "₀₁₂₃₄₅₆₇₈₉";
  function sup(n) { return String(n).replace(/-/g, "⁻").replace(/\d/g, function (c) { return SUPS[+c]; }); }
  function sub(n) { return String(n).replace(/\d/g, function (c) { return SUBS[+c]; }); }
  function pw(b, e) { return e === 1 ? String(b) : b + sup(e); }
  function mn(x) { return x < 0 ? "−" + G.n(-x) : G.n(x); }
  function fr(p, q) { return G.frac(p, q).replace("-", "−"); }
  function modpow(a, e, m) { var r = 1; a %= m; while (e > 0) { if (e % 2) r = r * a % m; a = a * a % m; e = Math.floor(e / 2); } return r; }
  function nd(n) { var c = 0; for (var i = 1; i * i <= n; i++) if (n % i === 0) c += (i * i === n ? 1 : 2); return c; }
  function isSq(n) { if (n < 0) return false; var r = Math.round(Math.sqrt(n)); return r * r === n; }
  function factorize(k) { var f = []; for (var p = 2; k > 1; p++) { var e = 0; while (k % p === 0) { k /= p; e++; } if (e) f.push([p, e]); } return f; }
  function fs(k) { return factorize(k).map(function (t) { return pw(t[0], t[1]); }).join(" × "); }
  // expr([[3,"x²"],[-5,"x"],[6,""]]) -> "3x² − 5x + 6"
  function expr(terms) {
    var s = "";
    terms.forEach(function (t) {
      var c = t[0], v = t[1]; if (!c) return;
      var a = Math.abs(c), body = (a === 1 && v ? "" : G.n(a)) + v;
      s += s ? (c < 0 ? " − " : " + ") + body : (c < 0 ? "−" : "") + body;
    });
    return s || "0";
  }
  function quad(a, b, c) { return expr([[a, "x²"], [b, "x"], [c, ""]]); }
  function xm(p, v) { return expr([[1, v || "x"], [-p, ""]]); }           // x − p
  // numeric wrong options: the given ones first, then near misses
  function W(ans, list, min) {
    var out = list.slice();
    [1, -1, 2, -2, 3, 4, 5, 6].forEach(function (k) { out.push(ans + k); });
    return out.filter(function (v) { return G.isInt(v) && v !== ans && (min == null || v >= min); }).map(mn);
  }
  function ch(n) { return n + (n === 1 ? " choice" : " choices"); }
  function plural(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  var TIMES = { 2: "twice", 3: "three times", 4: "four times", 5: "five times" };

  /* ======================= NUMBER SYSTEM ======================= */

  G.gen({
    id: "al.ns.rempow", s: "Quant", t: "Number System", x: "GC", d: 2, k: "Remainders",
    make: function () {
      var m = G.pick([7, 11, 13, 17, 19]), a = G.ri(2, 40), b = G.ri(2, 40);
      if (a % m < 2 || b % m < 2 || a === b) return this.make();
      var p = G.ri(101, 999), q = G.ri(101, 999), minus = G.ri(0, 1);
      var ra = modpow(a, p, m), rb = modpow(b, q, m);
      var raw = minus ? ra - rb : ra + rb, ans = (raw % m + m) % m;
      var other = ((minus ? ra + rb : ra - rb) % m + m) % m;
      var part = function (x, n, r) {
        var k = n % (m - 1);
        return k === 0 ? n + " is a multiple of " + (m - 1) + ", so " + pw(x, n) + " leaves remainder 1"
          : n + " = " + (m - 1) + " × " + Math.floor(n / (m - 1)) + " + " + k + ", so " + pw(x, n) + " leaves the same remainder as " + pw(x, k) + ", which is " + r;
      };
      var naive = ((modpow(a, p % m, m) + (minus ? -1 : 1) * modpow(b, q % m, m)) % m + m) % m;
      var wr = [other, ra, rb, (m - ans) % m, naive, Math.abs(ra - rb)].concat([1, 2, 3, 4, 5, 6].map(function (k) { return (ans + k) % m; }));
      return {
        q: "What is the remainder when " + pw(a, p) + (minus ? " − " : " + ") + pw(b, q) + " is divided by " + m + "?",
        ans: String(ans), wrong: wr.map(String),
        e: m + " is prime, so k" + sup(m - 1) + " leaves remainder 1 on division by " + m + " for any k that is not a multiple of " + m + " (Fermat). " + part(a, p, ra) + ". Also " + part(b, q, rb) + ". " + ra + (minus ? " − " : " + ") + rb + " = " + mn(raw) + (raw < 0 ? ", and a negative remainder is fixed by adding " + m + ": " + ans + "." : raw >= m ? ", which leaves " + ans + "." : ".")
      };
    }
  });

  G.gen({
    id: "al.ns.lasttwo", s: "Quant", t: "Number System", x: "GC", d: 3, k: "Last two digits",
    make: function () {
      var a = G.ri(11, 99), u = a % 10;
      if ([1, 3, 7, 9].indexOf(u) < 0 || (u === 1 && G.ri(0, 2))) return this.make();
      var c = u === 1 ? 1 : u === 9 ? 2 : 4, n = G.ri(41, 399), q = Math.floor(n / c), r = n % c;
      var b1 = modpow(a, c, 100), t = (b1 - 1) / 10, v1 = modpow(b1, q, 100), ar = modpow(a, r, 100), ans = modpow(a, n, 100);
      var pad = function (x) { return (x < 10 ? "0" : "") + x; };
      var e;
      if (c === 1) e = "For a number ending in 1, the last two digits of its nth power are: units digit 1, tens digit = units digit of (tens digit × n). Here " + t + " × " + n + " = " + G.n(t * n) + ", so the tens digit is " + (t * n % 10) + " and the last two digits are " + pad(ans) + ".";
      else {
        e = "Turn the base into a number ending in 1. " + pw(a, 2) + " ends in " + pad(a * a % 100) + (c === 4 ? ", and squaring again, " + pw(a, 4) + " ends in " + pad(b1) : "") + ". ";
        e += n + " = " + c + " × " + q + (r ? " + " + r : "") + ". A number ending in " + pad(b1) + " raised to the power " + q + " ends in units digit 1 and tens digit = units digit of " + t + " × " + q + " = " + (t * q) + ", that is, in " + pad(v1) + ". ";
        e += r ? "Multiply by " + pw(a, r) + ", which ends in " + pad(ar) + ": " + pad(v1) + " × " + pad(ar) + " ends in " + pad(ans) + "." : "So the last two digits are " + pad(ans) + ".";
      }
      var slip = ((t * n % 10) * 10 + 1) * ar % 100;
      return {
        q: "What are the last two digits of " + pw(a, n) + "?",
        ans: pad(ans), wrong: [slip, v1, (ans + 20) % 100, ar, (ans + 40) % 100, (ans + 60) % 100, (ans + 80) % 100].map(pad), e: e
      };
    }
  });

  function legendre(n, p) { var s = 0; while (n) { n = Math.floor(n / p); s += n; } return s; }
  function legStr(n, p) { var a = []; while (n >= p) { n = Math.floor(n / p); a.push(n); } return a.length > 1 ? a.join(" + ") + " = " + a.reduce(function (x, y) { return x + y; }, 0) : String(a[0] || 0); }

  G.gen({
    id: "al.ns.factpow", s: "Quant", t: "Number System", x: "GC", d: 2, k: "Factorials",
    make: function () {
      var K = G.pick([12, 18, 20, 24, 28, 36, 40, 45, 48, 50, 54, 56, 63, 72, 75, 80, 98]), n = G.ri(40, 220);
      var f = factorize(K);
      var parts = f.map(function (t) { var E = legendre(n, t[0]); return { p: t[0], e: t[1], E: E, lim: Math.floor(E / t[1]) }; });
      var ans = Math.min.apply(null, parts.map(function (x) { return x.lim; }));
      var big = parts[parts.length - 1];
      var q = G.pick([
        "What is the largest integer k for which " + K + "ᵏ divides " + n + "! exactly?",
        "When " + n + "! is written in base " + K + ", how many zeros does it end with?",
        "N = " + n + "!. What is the highest power of " + K + " that divides N?"
      ]);
      return {
        q: q, ans: String(ans),
        wrong: W(ans, parts.map(function (x) { return x.lim; }).concat([big.E, parts[0].E, Math.floor(n / K), legendre(n, K)]), 0),
        e: K + " = " + fs(K) + ". In " + n + "!, " + parts.map(function (x) { return "the power of " + x.p + " is " + legStr(n, x.p); }).join(" and ") + ". " +
          parts.map(function (x) { return pw(x.p, x.e) + " can be formed " + x.lim + " times"; }).join(" and ") + ". The scarcer factor decides, so the answer is " + ans + ". Do not assume the largest prime is always the limit: its power in " + K + " matters too."
      };
    }
  });

  G.gen({
    id: "al.ns.divisors", s: "Quant", t: "Number System", x: "GC", d: 2, k: "Number of divisors",
    make: function () {
      var fac = G.sample([6, 10, 12, 15, 18, 20, 24, 30, 36, 45, 50, 75], 3), ex = [G.ri(1, 4), G.ri(1, 3), G.ri(1, 3)];
      var E = { 2: 0, 3: 0, 5: 0 };
      fac.forEach(function (v, i) { factorize(v).forEach(function (t) { E[t[0]] += t[1] * ex[i]; }); });
      var a = E[2], b = E[3], c = E[5];
      if (a < 2 || b < 1 || c < 1 || a + b + c > 22) return this.make();
      var h = function (x) { return Math.floor(x / 2); };
      var kinds = [
        { t: "are even", v: a * (b + 1) * (c + 1), w: "An even divisor needs at least one 2, so the power of 2 has " + a + " choices (1 to " + a + "), the power of 3 has " + (b + 1) + " and the power of 5 has " + (c + 1) + ": " + a + " × " + (b + 1) + " × " + (c + 1) },
        { t: "are perfect squares", v: (h(a) + 1) * (h(b) + 1) * (h(c) + 1), w: "A perfect-square divisor uses only even powers: " + ch(h(a) + 1) + " for 2, " + (h(b) + 1) + " for 3 and " + (h(c) + 1) + " for 5: " + (h(a) + 1) + " × " + (h(b) + 1) + " × " + (h(c) + 1) },
        { t: "are multiples of 15", v: (a + 1) * b * c, w: "A multiple of 15 needs at least one 3 and one 5: " + ch(a + 1) + " for the power of 2, " + b + " for 3 and " + c + " for 5: " + (a + 1) + " × " + b + " × " + c },
        { t: "are even perfect squares", v: h(a) * (h(b) + 1) * (h(c) + 1), w: "The powers must all be even and the power of 2 must be at least 2: " + ch(h(a)) + " for 2, " + (h(b) + 1) + " for 3 and " + (h(c) + 1) + " for 5: " + h(a) + " × " + (h(b) + 1) + " × " + (h(c) + 1) },
        { t: "are not multiples of 6", v: (a + 1) * (b + 1) * (c + 1) - a * b * (c + 1), w: "There are " + (a + 1) + " × " + (b + 1) + " × " + (c + 1) + " = " + ((a + 1) * (b + 1) * (c + 1)) + " divisors in all. Multiples of 6 need at least one 2 and one 3: " + a + " × " + b + " × " + (c + 1) + " = " + (a * b * (c + 1)) + ". Subtracting" }
      ];
      var pred = [
        function (i) { return i >= 1; },
        function (i, j, k) { return i % 2 === 0 && j % 2 === 0 && k % 2 === 0; },
        function (i, j, k) { return j >= 1 && k >= 1; },
        function (i, j, k) { return i >= 2 && i % 2 === 0 && j % 2 === 0 && k % 2 === 0; },
        function (i, j) { return !(i >= 1 && j >= 1); }
      ];
      var ki = G.ri(0, 4), kd = kinds[ki], cnt = 0;
      for (var i = 0; i <= a; i++) for (var j = 0; j <= b; j++) for (var k = 0; k <= c; k++) if (pred[ki](i, j, k)) cnt++;
      if (cnt !== kd.v) throw new Error("al.ns.divisors mismatch");
      var total = (a + 1) * (b + 1) * (c + 1);
      return {
        q: "N = " + fac.map(function (v, i2) { return pw(v, ex[i2]); }).join(" × ") + ". How many positive divisors of N " + kd.t + "?",
        ans: G.n(cnt),
        wrong: W(cnt, kinds.map(function (x) { return x.v; }).concat([a * b * c, h(a) * h(b) * h(c), (h(a) + 1) * (h(b) + 1) * h(c), total, total - cnt, total / 2]).sort(function (p, q) { return Math.abs(p - cnt) - Math.abs(q - cnt); }), 1),
        e: "First break N into primes: N = " + pw(2, a) + " × " + pw(3, b) + " × " + pw(5, c) + ". " + kd.w + " = " + G.n(cnt) + "."
      };
    }
  });

  G.gen({
    id: "al.ns.hcfpairs", s: "Quant", t: "Number System", x: "GC", d: 3, k: "HCF and LCM",
    make: function () {
      var h = G.ri(4, 36), x, cnt = 0;
      if (G.ri(0, 1)) {
        var M = G.pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 60, 66, 70, 72, 84, 90, 105, 120, 126, 210]);
        for (x = 1; x * x < M; x++) if (M % x === 0 && G.gcd(x, M / x) === 1) cnt++;
        var kp = factorize(M).length;
        return {
          q: "The HCF of two positive integers is " + h + " and their LCM is " + G.n(h * M) + ". How many different pairs of integers satisfy this? (The order of the two numbers does not matter.)",
          ans: String(cnt), wrong: W(cnt, [2 * cnt, nd(M) / 2, nd(M), kp, 1], 1),
          e: "Write the numbers as " + h + "x and " + h + "y with x and y coprime. Then xy = LCM ÷ HCF = " + M + " = " + fs(M) + ". Each prime power must go entirely to x or entirely to y, or x and y would share a factor: " + pw(2, kp) + " = " + (2 * cnt) + " ordered splits, so " + cnt + " pairs. Counting every factor pair of " + M + " is the trap: most of them are not coprime."
        };
      }
      var T = G.ri(10, 60), phi = 0;
      for (x = 1; x < T; x++) if (G.gcd(x, T) === 1) phi++;
      for (x = 1; 2 * x < T; x++) if (G.gcd(x, T - x) === 1) cnt++;
      if (cnt < 2) return this.make();
      return {
        q: "Two positive integers have a sum of " + G.n(h * T) + " and an HCF of " + h + ". How many different pairs of integers satisfy this? (The order of the two numbers does not matter.)",
        ans: String(cnt), wrong: W(cnt, [Math.floor((T - 1) / 2), phi, Math.floor(T / 2), nd(T)], 1),
        e: "Write the numbers as " + h + "x and " + h + "y with x and y coprime and x + y = " + T + ". Since HCF(x, " + T + " − x) = HCF(x, " + T + "), x must be coprime to " + T + (factorize(T).length === 1 && factorize(T)[0][1] === 1 ? " (a prime)" : " = " + fs(T)) + ". There are " + phi + " such values below " + T + ", and they pair up as (x, " + T + " − x), giving " + cnt + " pairs. Counting all splits of " + T + " ignores the coprime condition."
      };
    }
  });

  G.gen({
    id: "al.ns.crt", s: "Quant", t: "Number System", x: "GC", d: 2, k: "Remainders",
    make: function () {
      var pr = G.sample([5, 7, 8, 9, 11, 12, 13], 2), a = pr[0], b = pr[1];
      if (G.gcd(a, b) !== 1) return this.make();
      var r1 = G.ri(1, a - 1), r2 = G.ri(1, b - 1), L = a * b, s0 = -1, first = 0, last = 0, cnt = 0;
      for (var N = 0; N <= 999; N++) if (N % a === r1 && N % b === r2) { if (s0 < 0) s0 = N; if (N >= 100) { if (!first) first = N; last = N; cnt++; } }
      var askCnt = G.ri(0, 2) > 0;
      var base = "The numbers that leave " + r1 + " on division by " + a + " are " + r1 + ", " + (r1 + a) + ", " + (r1 + 2 * a) + ", … The first of these that leaves " + r2 + " on division by " + b + " is " + s0 + ". After that the pattern repeats every LCM(" + a + ", " + b + ") = " + L + ", so the numbers are " + s0 + " + " + L + "k. ";
      if (askCnt) return {
        q: "How many three-digit numbers leave a remainder of " + r1 + " when divided by " + a + " and a remainder of " + r2 + " when divided by " + b + "?",
        ans: String(cnt), wrong: W(cnt, [Math.floor(900 / L) === cnt ? Math.ceil(900 / L) : Math.floor(900 / L), Math.floor(999 / L), cnt + 1, cnt - 1], 1),
        e: base + "The three-digit ones run from " + first + " to " + last + ": (" + last + " − " + first + ") ÷ " + L + " + 1 = " + cnt + ". Dividing 900 by " + L + " only gives an estimate, so find the first and last terms."
      };
      return {
        q: "What is the largest three-digit number that leaves a remainder of " + r1 + " when divided by " + a + " and a remainder of " + r2 + " when divided by " + b + "?",
        ans: String(last), wrong: W(last, [last - L, last + L, 999 - (999 % L) + r1, 999 - (999 % a) + r1 - (999 % a < r1 ? a : 0), first], 100),
        e: base + "The largest value of this form below 1,000 is " + s0 + " + " + L + " × " + ((last - s0) / L) + " = " + last + "."
      };
    }
  });

  G.gen({
    id: "al.ns.base", s: "Quant", t: "Number System", x: "GC", d: 2, k: "Bases",
    make: function () {
      var b = G.ri(5, 9), m = G.ri(b + 1, b * b - 1), k = G.ri(2, b - 1), P = m * k;
      if (P < b * b || m % b === 0) return this.make();
      var rep = function (n, B) { var s = ""; while (n) { s = (n % B) + s; n = Math.floor(n / B); } return s; };
      var val = function (s, B) { var v = 0; for (var i = 0; i < s.length; i++) v = v * B + (+s[i]); return v; };
      var mr = rep(m, b), prr = rep(P, b), t = G.ri(b * b, b * b * b - 1), tr = rep(t, b);
      var maxd = Math.max.apply(null, (mr + prr + tr + k).split("").map(Number));
      for (var B = maxd + 1; B <= 30; B++) if (B !== b && val(mr, B) * k === val(prr, B)) return this.make();
      return {
        q: "In a certain number system, " + mr + " × " + k + " = " + prr + ", where all three numerals are written in that system. What is the decimal (base 10) value of the numeral " + tr + " of that system?",
        ans: G.n(t), wrong: W(t, [val(tr, b + 1), val(tr, b - 1), val(tr, 10), val(tr, b + 2), val(tr, b - 2)], 1),
        e: "Let the base be b. Then (" + mr[0] + "b + " + mr[1] + ") × " + k + " = " + expr([[+prr[0], "b²"], [+prr[1], "b"], [+prr[2], ""]]) + ". The only root that works as a base (an integer larger than every digit used, so at least " + (maxd + 1) + ") is b = " + b + ". Quick check with the units digits: " + mr[1] + " × " + k + " = " + (mr[1] * k) + " = " + Math.floor(mr[1] * k / b) + " × " + b + " + " + (mr[1] * k % b) + ". So " + tr + " = " + tr[0] + " × " + (b * b) + " + " + tr[1] + " × " + b + " + " + tr[2] + " = " + G.n(t) + "."
      };
    }
  });

  G.gen({
    id: "al.ns.recip", s: "Quant", t: "Number System", x: "GC", d: 3, k: "Integer solutions",
    make: function () {
      var n = G.pick([4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 33, 35, 36, 40, 42, 45, 48, 50]);
      var c1 = 0;
      for (var x = n + 1; x <= 2 * n; x++) if ((n * x) % (x - n) === 0) c1++;
      var D = nd(n * n);
      if (D !== 2 * c1 - 1) throw new Error("al.ns.recip mismatch");
      var v = G.ri(0, 2);
      var ask = ["How many ordered pairs of positive integers (x, y) satisfy 1/x + 1/y = 1/" + n + "?",
        "How many pairs of positive integers (x, y) with x < y satisfy 1/x + 1/y = 1/" + n + "?",
        "How many pairs of positive integers (x, y) with x ≤ y satisfy 1/x + 1/y = 1/" + n + "?"][v];
      var ans = [D, c1 - 1, c1][v];
      var tail = ["Each divisor d of " + pw(n, 2) + " gives one ordered pair (x − " + n + " = d), so there are " + D + " pairs.",
        "That gives " + D + " ordered pairs. One of them has x = y = " + (2 * n) + "; the other " + (D - 1) + " split equally into x < y and x > y, so the answer is " + (c1 - 1) + ".",
        "That gives " + D + " ordered pairs. One has x = y = " + (2 * n) + "; half of the other " + (D - 1) + " have x < y. So " + (c1 - 1) + " + 1 = " + c1 + "."][v];
      return {
        q: ask, ans: String(ans), wrong: W(ans, [D, c1, c1 - 1, nd(n), 2 * D, 2 * nd(n) - 1], 1),
        e: "Clear the fractions: " + n + "(x + y) = xy, which rearranges to (x − " + n + ")(y − " + n + ") = " + pw(n, 2) + ". Both brackets must be positive (if both were negative, their product would be less than " + pw(n, 2) + "). " + pw(n, 2) + " = " + fs(n * n) + " has " + D + " divisors. " + tail
      };
    }
  });

  /* ======================= LINEAR EQUATIONS ======================= */

  G.gen({
    id: "al.le.intsol", s: "Quant", t: "Linear Equations", x: "GC", d: 2, k: "Integer solutions",
    make: function () {
      var a = G.ri(5, 24), b = G.ri(5, 24), c = G.ri(20, 70) * 10 + G.pick([0, 0, 5, 3, 7]);
      if (a === b || G.gcd(a, b) !== 1) return this.make();
      var sols = [];
      for (var x = 1; a * x < c; x++) { var y = (c - a * x) / b; if (y >= 1 && G.isInt(y)) sols.push([x, y]); }
      if (sols.length < 3 || sols.length > 9) return this.make();
      var it = G.pick([["pen", "notebook"], ["samosa", "kachori"], ["rose", "lily"], ["marker", "folder"], ["cup", "plate"], ["sapling", "pot"]]);
      var nm = G.names(1)[0], n = sols.length, x0 = sols[0][0], xl = sols[n - 1][0];
      var stem = nm + " spends exactly " + G.rs(c) + " on " + it[0] + "s costing " + G.rs(a) + " each and " + it[1] + "s costing " + G.rs(b) + " each, buying at least one of each. ";
      var base = "We need positive integers with " + a + "x + " + b + "y = " + c + ". The smallest x that works is " + x0 + " (then y = " + sols[0][1] + "). Since " + a + " and " + b + " are coprime, x can only change in steps of " + b + " while y changes by " + a + ": x = " + sols.map(function (s) { return s[0]; }).join(", ") + ". ";
      if (G.ri(0, 2)) return {
        q: stem + "In how many different ways can the purchase be made?",
        ans: String(n), wrong: W(n, [n + 1, n - 1, Math.floor(c / (a * b)) + 2, Math.floor(c / (a + b))], 1),
        e: base + "That is " + n + " ways. Find one solution, then step; do not test every value."
      };
      return {
        q: stem + "What is the largest number of " + it[0] + "s that could have been bought?",
        ans: String(xl), wrong: W(xl, [Math.floor((c - b) / a), xl - b, Math.floor(c / a), sols[n - 1][1], xl + b], 1),
        e: base + "The largest is " + xl + " (with " + plural(sols[n - 1][1], it[1]) + "). Simply dividing " + G.rs(c - b) + " by " + a + " ignores that the rest must be a multiple of " + b + "."
      };
    }
  });

  G.gen({
    id: "al.le.three", s: "Quant", t: "Linear Equations", x: "GC", d: 3, k: "Three unknowns",
    make: function () {
      var e1, e2, al, be, t, ok = false;
      for (var tries = 0; tries < 400 && !ok; tries++) {
        e1 = [G.ri(1, 7), G.ri(1, 7), G.ri(1, 7)]; e2 = [G.ri(1, 7), G.ri(1, 7), G.ri(1, 7)];
        var ab = G.pick([[2, -1], [3, -2], [3, -1], [-1, 2], [-2, 3], [-1, 3], [2, -3], [-3, 2]]); al = ab[0]; be = ab[1];
        t = [0, 1, 2].map(function (i) { return al * e1[i] + be * e2[i]; });
        var prop = e1[0] * e2[1] === e1[1] * e2[0] && e1[0] * e2[2] === e1[2] * e2[0];
        ok = !prop && t.every(function (v) { return v >= 1 && v <= 5; });
      }
      if (!ok) return this.make();
      var it = G.pick([["samosa", "kachori", "jalebi"], ["pen", "pencil", "eraser"], ["apple", "orange", "guava"], ["notebook", "marker", "folder"], ["idli", "vada", "dosa"]]);
      var pr = [G.ri(4, 30), G.ri(4, 30), G.ri(4, 30)];
      var dot = function (v) { return v[0] * pr[0] + v[1] * pr[1] + v[2] * pr[2]; };
      var P = dot(e1), Q = dot(e2), ans = dot(t);
      var lst = function (v) { return plural(v[0], it[0]) + ", " + plural(v[1], it[1]) + " and " + plural(v[2], it[2]); };
      var comb = (al > 0 ? (al === 1 ? "" : al + " × ") + "(first order) − " + (be === -1 ? "" : -be + " × ") + "(second order)" : (be === 1 ? "" : be + " × ") + "(second order) − " + (al === -1 ? "" : -al + " × ") + "(first order)");
      var calc = al > 0 ? al + " × " + G.n(P) + " − " + (-be) + " × " + G.n(Q) : be + " × " + G.n(Q) + " − " + (-al) + " × " + G.n(P);
      return {
        q: "At a shop, " + lst(e1) + " cost " + G.rs(P) + " in all, and " + lst(e2) + " cost " + G.rs(Q) + " in all. What is the total cost of " + lst(t) + "?",
        ans: G.rs(ans),
        wrong: ["It cannot be determined from the given information", G.rs(Math.abs(Q - P) === ans ? ans + 10 : Math.abs(Q - P)), G.rs(ans + pr[0]), G.rs(Math.abs(ans - pr[1])), G.rs(ans + 12), G.rs(ans + 20)],
        e: "Two equations cannot give the three prices, but they can give this combination. Look for multiples of the two orders that produce the required basket: " + comb + " gives exactly " + lst(t) + ". So the cost is " + calc + " = " + G.rs(ans) + ". The trap is to stop at 'three unknowns, two equations'."
      };
    }
  });

  G.gen({
    id: "al.le.marks", s: "Quant", t: "Linear Equations", x: "GC", d: 2, k: "Word problem",
    make: function () {
      var c = G.pick([3, 4, 5]), w = G.pick([1, 2]), C = G.ri(18, 55), Wn = G.ri(4, 16), m = G.ri(0, 7), N = C + 2 * Wn + m, S = c * C - w * Wn;
      var nm = G.names(1)[0], askC = G.ri(0, 1);
      var ans = askC ? C : C + Wn;
      return {
        q: "A test has " + N + " questions. Each correct answer earns " + c + " marks, each wrong answer loses " + w + (w === 1 ? " mark" : " marks") + ", and an unattempted question earns nothing. " + nm + " scored " + S + " marks. The number of questions " + nm + " left unattempted was " + (m ? m + " more than" : "equal to") + " the number answered wrongly. How many questions did " + nm + (askC ? " answer correctly?" : " attempt?"),
        ans: String(ans), wrong: W(ans, [askC ? C + Wn : C, N - Wn, N - Wn - m, Math.round(S / c), C - Wn], 1),
        e: "Let the correct and wrong counts be c and w. Unattempted = w" + (m ? " + " + m : "") + ", so c + 2w" + (m ? " + " + m : "") + " = " + N + ", that is c + 2w = " + (N - m) + ". Marks: " + c + "c − " + (w === 1 ? "" : w) + "w = " + S + ". Solving the pair gives w = " + Wn + " and c = " + C + (askC ? "." : ", so " + nm + " attempted " + (C + Wn) + ".")
      };
    }
  });

  G.gen({
    id: "al.le.bench", s: "Quant", t: "Linear Equations", x: "GC", d: 2, k: "Word problem",
    make: function () {
      var B = G.ri(10, 45), x = G.ri(3, 7), y = x + G.ri(1, 3), b = G.ri(1, 4), z = G.ri(1, y - 1);
      var st = y * (B - b - 1) + z, a = st - x * B;
      if (a < 1 || a > 40) return this.make();
      var ctx = G.pick([["students", "bench", "benches", "classroom", "are left standing", "seated"], ["guests", "table", "tables", "banquet hall", "are left without a seat", "seated"], ["trekkers", "tent", "tents", "camp", "are left without a tent", "placed"], ["delegates", "room", "rooms", "guest house", "are left without a room", "placed"]]);
      return {
        q: "In a " + ctx[3] + ", if " + x + " " + ctx[0] + " are " + ctx[5] + " per " + ctx[1] + ", " + a + " " + ctx[0] + " " + ctx[4] + ". If " + y + " are " + ctx[5] + " per " + ctx[1] + ", then " + (b === 1 ? "1 " + ctx[1] + " stays" : b + " " + ctx[2] + " stay") + " empty and one more " + ctx[1] + " has only " + z + ". How many " + ctx[0] + " are there?",
        ans: G.n(st), wrong: W(st, [y * (B - b), x * B, st - z + y, y * (B - b - 1), B, st + a], 1),
        e: "Let there be n " + ctx[2] + ". First plan: " + x + "n + " + a + " " + ctx[0] + ". Second plan: n − " + (b + 1) + " full " + ctx[2] + " plus " + z + ", so " + y + "(n − " + (b + 1) + ") + " + z + ". Equating, " + (y - x === 1 ? "" : (y - x) + "n = " + ((y - x) * B) + " and ") + "n = " + B + ". So there are " + x + " × " + B + " + " + a + " = " + G.n(st) + " " + ctx[0] + ". The partly filled " + ctx[1] + " is the step most often missed."
      };
    }
  });

  G.gen({
    id: "al.le.nosol", s: "Quant", t: "Linear Equations", x: "GC", d: 3, k: "Consistency",
    make: function () {
      var k1 = G.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), k2 = G.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
      if (k1 === k2 || k1 + k2 === 0) return this.make();
      var prod = -k1 * k2, divs = [];
      for (var i = 1; i <= Math.abs(prod); i++) if (prod % i === 0) { divs.push(i); divs.push(-i); }
      var a = G.pick(divs), b = prod / a, m = -(k1 + k2), t = G.pick([-3, -2, -1, 1, 2, 3]), c = k1 * t, d = b * t;
      var eq1 = expr([[1, "kx"], [a, "y"]]) + " = " + mn(c);
      var eq2 = expr([[b, "x"], [1, "(" + expr([[1, "k"], [m, ""]]) + ")y"]]) + " = " + mn(d);
      var lo = Math.min(k1, k2), hi = Math.max(k1, k2);
      return {
        q: "For which value of k does the following system of equations have no solution?\n" + eq1 + "\n" + eq2,
        ans: "k = " + mn(k2),
        wrong: ["k = " + mn(k1), "Both k = " + mn(lo) + " and k = " + mn(hi), "No value of k", "k = " + mn(-k2), "k = " + mn(m)],
        e: "The lines fail to meet in exactly one point when the coefficients are proportional: k(" + expr([[1, "k"], [m, ""]]) + ") = " + mn(a * b) + ", so k = " + mn(lo) + " or k = " + mn(hi) + ". Now test each. For k = " + mn(k1) + " the constants are in the same proportion too, so the two equations are the same line and there are infinitely many solutions. For k = " + mn(k2) + " the lines are parallel and distinct, so there is no solution. Stopping at the quadratic gives the trap answer."
      };
    }
  });

  G.gen({
    id: "al.le.notes", s: "Quant", t: "Linear Equations", x: "GC", d: 3, k: "Integer solutions",
    make: function () {
      var set = G.pick([[10, 20, 50, "₹", "notes"], [5, 10, 20, "₹", "coins"], [1, 2, 5, "₹", "coins"], [2, 5, 10, "₹", "coins"], [20, 50, 100, "₹", "notes"], [10, 50, 100, "₹", "notes"], [50, 100, 500, "₹", "notes"]]);
      var d1 = set[0], d2 = set[1], d3 = set[2];
      var N = G.ri(12, 40), x0 = G.ri(1, N - 2), y0 = G.ri(1, N - x0 - 1), z0 = N - x0 - y0, T = d1 * x0 + d2 * y0 + d3 * z0, sols = [];
      for (var z = 1; z < N; z++) for (var y = 1; y + z < N; y++) { var x = N - y - z; if (d1 * x + d2 * y + d3 * z === T) sols.push([x, y, z]); }
      if (sols.length < 2 || sols.length > 7) return this.make();
      var nm = G.names(1)[0], n = sols.length, A = (d2 - d1), Bc = (d3 - d1), R = T - d1 * N, g = G.gcd(G.gcd(A, Bc), R);
      return {
        q: nm + " has exactly " + N + " " + set[4] + " of denominations ₹" + d1 + ", ₹" + d2 + " and ₹" + d3 + ", with at least one of each, worth " + G.rs(T) + " in total. How many different combinations of " + set[4] + " are possible?",
        ans: String(n), wrong: W(n, [n + 1, n - 1, n + 2, sols[0][2]], 1),
        e: "Let the counts be x, y, z. x + y + z = " + N + " and " + d1 + "x + " + d2 + "y + " + d3 + "z = " + G.n(T) + ". Subtract " + d1 + " times the first: " + A + "y + " + Bc + "z = " + G.n(R) + (g > 1 ? ", or " + expr([[A / g, "y"], [Bc / g, "z"]]) + " = " + G.n(R / g) : "") + ". Step through z and keep the cases where x, y, z are all at least 1: (x, y, z) = " + sols.map(function (s) { return "(" + s.join(", ") + ")"; }).join(", ") + ". That is " + n + " combinations."
      };
    }
  });

  G.gen({
    id: "al.le.exchange", s: "Quant", t: "Linear Equations", x: "GC", d: 2, k: "Word problem",
    make: function () {
      var A, B, a, b, m, n, ok = false;
      for (var i = 0; i < 3000 && !ok; i++) {
        A = G.ri(8, 90) * 5; B = G.ri(8, 90) * 5; m = G.ri(2, 5); n = G.ri(2, 5);
        a = (m * A - B) / (m + 1); b = (n * B - A) / (n + 1);
        ok = A !== B && a >= 5 && b >= 5 && a % 5 === 0 && b % 5 === 0 && a < A && b < B && a !== b;
      }
      if (!ok) return this.make();
      var nm = G.names(2), v = G.ri(0, 2);
      var ask = ["How much money does " + nm[0] + " have?", "How much money do the two have together?", "How much money does " + nm[1] + " have?"][v];
      var ans = [A, A + B, B][v];
      return {
        q: "If " + nm[0] + " gives " + G.rs(a) + " to " + nm[1] + ", then " + nm[1] + " will have " + TIMES[m] + " as much money as " + nm[0] + ". If instead " + nm[1] + " gives " + G.rs(b) + " to " + nm[0] + ", then " + nm[0] + " will have " + TIMES[n] + " as much as " + nm[1] + ". " + ask,
        ans: G.rs(ans),
        wrong: [A, B, A + B, A - a, B + a, A + b, Math.abs(A - B), ans + 10, ans + 25].filter(function (x) { return x !== ans && x > 0; }).map(G.rs),
        e: "Let the amounts be A and B. First case: B + " + a + " = " + m + "(A − " + a + "), so B = " + m + "A − " + G.n((m + 1) * a) + ". Second case: A + " + b + " = " + n + "(B − " + b + "), so A = " + n + "B − " + G.n((n + 1) * b) + ". Substituting, A = " + G.n(A) + " and B = " + G.n(B) + ". Remember the giver loses what the receiver gains, so both sides of each equation change."
      };
    }
  });

    /* ======================= QUADRATIC EQUATIONS ======================= */

  G.gen({
    id: "al.qe.symmetric", s: "Quant", t: "Quadratic Equations", x: "GC", d: 2, k: "Roots and coefficients",
    make: function () {
      var a = G.pick([1, 1, 2, 3]), b = G.ri(-9, 9), c = G.ri(-9, 9);
      if (!b || !c || b * b - 4 * a * c <= 0) return this.make();
      var N = b * b - 2 * a * c, kind = G.ri(0, 4), txt, num, den, how, wr;
      if (kind === 0) { txt = "α³ + β³"; num = -b * b * b + 3 * a * b * c; den = a * a * a; how = "(α + β)³ − 3αβ(α + β)"; wr = [[-b * b * b - 3 * a * b * c, den], [-b * b * b, den], [b * b * b - 3 * a * b * c, den], [-b * b * b + a * b * c, den]]; }
      else if (kind === 1) { txt = "α/β + β/α"; num = N; den = a * c; how = "(α² + β²)/αβ = ((α + β)² − 2αβ)/αβ"; wr = [[b * b, a * c], [b * b + 2 * a * c, a * c], [N, a * a], [N, c * c], [-N, a * c]]; }
      else if (kind === 2) { txt = "1/α² + 1/β²"; num = N; den = c * c; how = "(α² + β²)/(αβ)² = ((α + β)² − 2αβ)/(αβ)²"; wr = [[N, a * a], [b * b + 2 * a * c, c * c], [b * b, c * c], [N, a * c], [-b, c]]; }
      else if (kind === 3) { txt = "(α − β)²"; num = b * b - 4 * a * c; den = a * a; how = "(α + β)² − 4αβ"; wr = [[N, a * a], [b * b + 4 * a * c, a * a], [b * b, a * a], [b * b - 4 * a * c, a * a * 2], [b * b - 4 * c, a * a]]; }
      else { txt = "α²β + αβ² + α + β"; num = -b * (c + a); den = a * a; how = "(α + β)(αβ + 1)"; wr = [[b * (c + a), den], [-b * (c - a), den], [-b * c, den], [-b * c - b, a], [c * (a - b), den]]; }
      var ans = fr(num, den);
      var wrong = wr.map(function (w) { return fr(w[0], w[1]); }).concat([fr(num + den, den), fr(num - den, den), fr(num + 2 * den, den)]);
      return {
        q: "If α and β are the roots of " + quad(a, b, c) + " = 0, what is the value of " + txt + "?",
        ans: ans, wrong: wrong,
        e: "α + β = " + fr(-b, a) + " and αβ = " + fr(c, a) + ". Rewrite the expression in terms of these: " + txt + " = " + how + " = " + ans + ". There is no need to find the roots."
      };
    }
  });

  G.gen({
    id: "al.qe.miscopy", s: "Quant", t: "Quadratic Equations", x: "GC", d: 2, k: "Roots and coefficients",
    make: function () {
      var r1 = G.ri(-9, 12), r2 = G.ri(-9, 12);
      if (!r1 || !r2 || r1 === r2 || r1 + r2 === 0) return this.make();
      var S = r1 + r2, P = r1 * r2, u1 = G.ri(-12, 15), u2 = S - u1, divs = [];
      for (var i = 1; i <= Math.abs(P); i++) if (P % i === 0) { divs.push(i); divs.push(-i); }
      var v1 = G.pick(divs), v2 = P / v1;
      if (!u1 || !u2 || u1 * u2 === P || u1 === u2 || v1 + v2 === S || v1 === v2) return this.make();
      var pair = function (x, y) { return mn(Math.min(x, y)) + " and " + mn(Math.max(x, y)); };
      var nm = G.names(2);
      return {
        q: nm[0] + " and " + nm[1] + " solve the same quadratic equation x² + bx + c = 0. " + nm[0] + " copies the constant term wrongly and gets the roots " + pair(u1, u2) + ". " + nm[1] + " copies the coefficient of x wrongly and gets the roots " + pair(v1, v2) + ". What are the roots of the correct equation?",
        ans: pair(r1, r2),
        wrong: [pair(-r1, -r2), pair(r1, -r2), pair(-r1, r2), pair(u1, v1), pair(u2, v2), pair(r1 + 1, r2 - 1)],
        e: nm[0] + "'s coefficient of x is right, so the true sum of roots is " + mn(u1) + " + " + (u2 < 0 ? "(" + mn(u2) + ")" : u2) + " = " + mn(S) + ". " + nm[1] + "'s constant is right, so the true product is " + mn(P) + ". The equation is " + quad(1, -S, P) + " = 0, with roots " + pair(r1, r2) + ". Watch the signs: sum = −b, so the roots with the opposite signs are the trap."
      };
    }
  });

  G.gen({
    id: "al.qe.common", s: "Quant", t: "Quadratic Equations", x: "GC", d: 3, k: "Common root",
    make: function () {
      var r = G.ri(-8, 9), s = G.ri(2, 7), m = G.ri(2, 4), p = r + s, q = r + m * s, k = r * s;
      if (!r || r === s || r === m * s || !p || !q) return this.make();
      var askK = G.ri(0, 2) > 0, ans = askK ? k : r;
      return {
        q: "The equations " + expr([[1, "x²"], [-p, "x"], [1, "k"]]) + " = 0 and " + expr([[1, "x²"], [-q, "x"], [m, "k"]]) + " = 0 have a common root, and k ≠ 0. What is " + (askK ? "the value of k?" : "the common root?"),
        ans: mn(ans),
        wrong: W(ans, askK ? [m * k, -k, s * p, m * s * r + s, s * s, r] : [s, m * s, -r, k, p]),
        e: "Let the common root be α. Subtract one equation from the other: " + mn(q - p) + "α = " + (m - 1 === 1 ? "" : (m - 1)) + "k, so α = k/" + s + ". Put this into the first equation: k²/" + (s * s) + " " + (p < 0 ? "+ " : "− ") + (Math.abs(p) === 1 ? "" : Math.abs(p)) + "k/" + s + " + k = 0. Dividing by k (allowed since k ≠ 0) gives k = " + s + " × (" + mn(p) + " − " + s + ") = " + mn(k) + ", and the common root is " + mn(r) + "."
      };
    }
  });

  G.gen({
    id: "al.qe.posall", s: "Quant", t: "Quadratic Equations", x: "GC", d: 2, k: "Discriminant",
    make: function () {
      var two = G.ri(0, 1), b = G.pick([-7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]), c = G.ri(1, 30);
      // discriminant condition: k² − Bk − C < 0
      var B = two ? b : 4 * b, C = two ? c : 4 * c, D = B * B + 4 * C, list = [];
      for (var k = -400; k <= 400; k++) if (k * k - B * k - C < 0) list.push(k);
      var cnt = list.length;
      if (cnt < 3 || cnt > 24) return this.make();
      var lo = list[0], hi = list[cnt - 1], sq = isSq(D), r1 = (B - Math.sqrt(D)) / 2, r2 = (B + Math.sqrt(D)) / 2;
      var bkc = b < 0 ? c + " − " + (b === -1 ? "" : -b) + "k" : expr([[b, "k"], [c, ""]]);
      var ex = "x² + " + (two ? "2kx" : "kx") + " + (" + bkc + ")";
      var q = G.pick(["For how many integer values of k is " + ex + " positive for every real x?", "For how many integer values of k does the equation " + ex + " = 0 have no real roots?"]);
      return {
        q: q, ans: String(cnt), wrong: W(cnt, [cnt + 1, cnt - 1, cnt + 2, hi - lo, Math.abs(B) + 1], 1),
        e: "This needs a negative discriminant: " + (two ? "4k² − 4(" + bkc + ") < 0" : "k² − 4(" + bkc + ") < 0") + ", that is " + expr([[1, "k²"], [-B, "k"], [-C, ""]]) + " < 0. The roots of " + expr([[1, "k²"], [-B, "k"], [-C, ""]]) + " = 0 are " + (sq ? mn(Math.round(r1)) + " and " + mn(Math.round(r2)) + ", and k must lie strictly between them" : "about " + mn(G.round(r1, 2)) + " and " + mn(G.round(r2, 2)) + ", and k must lie between them") + ". So k runs from " + mn(lo) + " to " + mn(hi) + ": " + cnt + " integers." + (sq ? " The end values give a zero discriminant, so they are left out." : "")
      };
    }
  });

  G.gen({
    id: "al.qe.introots", s: "Quant", t: "Quadratic Equations", x: "GC", d: 3, k: "Integer roots",
    make: function () {
      var b = G.pick([1, 1, 2, 3]), c = G.ri(-b * b + 1, 40);
      if (!c) return this.make();
      var M = b * b + c, cnt = 0, lim = 2 * M + 2 * b + 10;
      for (var k = -lim; k <= lim; k++) { var D = k * k - 4 * (b * k + c); if (D >= 0 && isSq(D) && (k + Math.round(Math.sqrt(D))) % 2 === 0) cnt++; }
      var d = nd(M), expect = isSq(M) ? d + 1 : d;
      if (cnt !== expect) throw new Error("al.qe.introots mismatch");
      return {
        q: "For how many integer values of k does the equation x² − kx + (" + expr([[b, "k"], [c, ""]]) + ") = 0 have both of its roots as integers?",
        ans: String(cnt), wrong: W(cnt, [isSq(M) ? d : d / 2, (isSq(M) ? d + 1 : d) / 2, 2 * d, d + 2, nd(Math.abs(c)), d - 1], 1),
        e: "Let the roots be r and s. Then r + s = k and rs = " + expr([[b, "k"], [c, ""]]) + ". Eliminate k: rs − " + (b === 1 ? "" : b) + "(r + s) = " + mn(c) + ", so (r − " + b + ")(s − " + b + ") = " + M + ". " + M + " has " + d + " positive divisors, giving " + (isSq(M) ? (d + 1) / 2 : d / 2) + " unordered factor pair" + (d > 2 ? "s" : "") + ", and the same number again with both factors negative. Each pair gives a different k = r + s, so there are " + cnt + " values. Forgetting the negative factor pairs halves the answer."
      };
    }
  });

  G.gen({
    id: "al.qe.revenue", s: "Quant", t: "Quadratic Equations", x: "GC", d: 2, k: "Maximum and minimum",
    make: function () {
      var s = G.pick([1, 2, 5, 10]), cost = G.ri(4, 40) * 5, marg = s * G.ri(2, 10), p = cost + marg, m = G.ri(2, 10), ts = G.ri(2, 12), n = m * (2 * ts + marg / s);
      var it = G.pick([["T-shirts", "week"], ["lunch boxes", "day"], ["phone covers", "week"], ["umbrellas", "month"], ["notebooks", "day"], ["cricket bats", "month"]]);
      var price = p + s * ts, profit = (marg + s * ts) * (n - m * ts), askP = G.ri(0, 1);
      var revPrice = Math.round((p + s * n / m) / 2);
      var stem = "A shop sells " + G.n(n) + " " + it[0] + " a " + it[1] + " at " + G.rs(p) + " each. Each one costs the shop " + G.rs(cost) + ". For every " + G.rs(s) + " increase in the price, the shop sells " + m + " fewer " + it[0] + " a " + it[1] + ". ";
      var e = "After t price increases the profit is (" + marg + " + " + (s === 1 ? "" : s) + "t)(" + G.n(n) + " − " + m + "t). This quadratic is zero at t = −" + (marg / s) + " and t = " + (n / m) + ", and its maximum is midway between them, at t = " + ts + ". ";
      if (askP) return {
        q: stem + "What price gives the greatest profit per " + it[1] + "?",
        ans: G.rs(price), wrong: [revPrice, p + 2 * s * ts, price + s, price - s, p + s * (n / m) / 2, price + 2 * s].filter(function (v) { return v !== price && v > 0 && G.isInt(v); }).map(G.rs),
        e: e + "The price is then " + p + " + " + s + " × " + ts + " = " + G.rs(price) + ". Maximising revenue instead of profit (ignoring the cost) is the trap."
      };
      return {
        q: stem + "What is the greatest possible profit per " + it[1] + "?",
        ans: G.rs(profit), wrong: [marg * n, price * (n - m * ts), (marg + s * (ts + 1)) * (n - m * (ts + 1)), (marg + s * ts) * n, (marg + 2 * s * ts) * (n - 2 * m * ts), profit + s * m * 4].filter(function (v) { return v !== profit && v > 0; }).map(G.rs),
        e: e + "The margin is then " + G.rs(marg + s * ts) + " on " + G.n(n - m * ts) + " units: " + G.rs(profit) + "."
      };
    }
  });

  G.gen({
    id: "al.qe.reduce", s: "Quant", t: "Quadratic Equations", x: "GC", d: 3, k: "Roots and coefficients",
    make: function () {
      var p = G.ri(-9, 9), q = G.ri(-12, 12), D = p * p - 4 * q, K = p * p - q;
      if (!p || !q || D <= 0 || isSq(D) || !K) return this.make();
      var eq = quad(1, -p, q) + " = 0", red = "α² = " + expr([[p, "α"], [-q, ""]]);
      if (G.ri(0, 1)) {
        var ans = K;
        return {
          q: "If α and β are the roots of " + eq + ", what is the value of " + expr([[1, "α²"], [p, "β"]]) + "?",
          ans: mn(ans), wrong: W(ans, [p * p - 2 * q, p * p + q, -q, p * p, -K, p * p - 4 * q]),
          e: "The roots are irrational, so do not compute them. α satisfies the equation, so " + red + ". Then " + expr([[1, "α²"], [p, "β"]]) + " = " + expr([[p, "(α + β)"], [-q, ""]]) + " = " + (p < 0 ? "(" + mn(p) + ")" : p) + " × " + (p < 0 ? "(" + mn(p) + ")" : p) + " " + (q < 0 ? "+ " : "− ") + Math.abs(q) + " = " + mn(ans) + "."
        };
      }
      var a2 = p * K - p * q;
      return {
        q: "If α and β are the roots of " + eq + ", what is the value of " + expr([[1, "α³"], [K, "β"]]) + "?",
        ans: mn(a2), wrong: W(a2, [p * p * p - 3 * p * q, p * K, p * p * p, -a2, p * p * p - p * q + q, K - p * q]),
        e: "The roots are irrational, so reduce powers instead. " + red + ", so α³ = " + expr([[p, "α²"], [-q, "α"]]) + " = " + expr([[K, "α"], [-p * q, ""]]) + ". Then " + expr([[1, "α³"], [K, "β"]]) + " = " + expr([[K, "(α + β)"], [-p * q, ""]]) + " = " + (K < 0 ? "(" + mn(K) + ")" : K) + " × " + (p < 0 ? "(" + mn(p) + ")" : p) + " " + (p * q < 0 ? "+ " : "− ") + Math.abs(p * q) + " = " + mn(a2) + "."
      };
    }
  });

  G.gen({
    id: "al.qe.linrel", s: "Quant", t: "Quadratic Equations", x: "GC", d: 2, k: "Roots and coefficients",
    make: function () {
      var al = G.ri(-9, 12), be = G.ri(-9, 12), mm = G.sample([1, 2, 3, 4, 5], 2), m = mm[0], n = mm[1];
      if (!al || !be || al === be) return this.make();
      var S = al + be, T = m * al + n * be, ans = al * be;
      if (!S) return this.make();
      var a2 = (T - m * S) / (n - m), swapped = a2 * (S - a2);
      return {
        q: "The roots α and β of the equation " + expr([[1, "x²"], [-S, "x"], [1, "k"]]) + " = 0 satisfy " + expr([[m, "α"], [n, "β"]]) + " = " + mn(T) + ". What is the value of k?",
        ans: mn(ans), wrong: W(ans, [G.isInt(swapped) ? swapped : -ans, -ans, al * al, be * be, S * al, T - S]),
        e: "α + β = " + mn(S) + ". Subtract " + n + " times this from " + expr([[m, "α"], [n, "β"]]) + " = " + mn(T) + ": " + expr([[m - n, "α"]]) + " = " + mn(T - n * S) + ", so α = " + mn(al) + " and β = " + mn(be) + ". Then k = αβ = " + mn(ans) + "."
      };
    }
  });

  /* ======================= INEQUALITIES & MODULUS ======================= */

  function ab(p) { return "|" + xm(p) + "|"; }
  function runs(list) {
    var out = [], st = list[0], pv = list[0];
    for (var i = 1; i <= list.length; i++) {
      if (i < list.length && list[i] === pv + 1) { pv = list[i]; continue; }
      out.push(st === pv ? mn(st) : mn(st) + " to " + mn(pv));
      st = pv = list[i];
    }
    return out.join(", ");
  }

  G.gen({
    id: "al.iq.modcount", s: "Quant", t: "Inequalities & Modulus", x: "GC", d: 2, k: "Modulus",
    make: function () {
      var a = G.ri(-12, 10), gap = G.ri(2, 12), b = a + gap, v = G.ri(0, 3), c = gap + G.ri(1, 9), cnt = 0;
      if (!a || !b) return this.make();
      var test = function (x) { var sm = Math.abs(x - a) + Math.abs(x - b); return v === 3 ? sm === gap : v === 1 ? sm < c : sm <= c; };
      for (var x = -400; x <= 400; x++) if (test(x)) cnt++;
      var lhs = ab(a) + " + " + ab(b);
      if (v === 3) return {
        q: "How many integers x satisfy " + lhs + " = " + gap + "?",
        ans: String(cnt), wrong: W(cnt, [2, gap, gap - 1, 1, 0], 0),
        e: lhs + " is the distance from x to " + mn(a) + " plus the distance from x to " + mn(b) + ". These two points are " + gap + " apart, so the sum equals " + gap + " exactly when x lies between them, ends included: " + mn(a) + " to " + mn(b) + ", which is " + cnt + " integers. Solving case by case and expecting two answers is the trap."
      };
      var extra = (cnt - gap - 1) / 2;
      return {
        q: "How many integers x satisfy " + lhs + (v === 1 ? " < " : " ≤ ") + c + "?",
        ans: String(cnt), wrong: W(cnt, [c, c + 1, c - 1, gap + 1, cnt + 2, cnt - 2], 1),
        e: "Read the left side as the sum of the distances from x to " + mn(a) + " and to " + mn(b) + ". Between those points the sum is " + gap + ". Each step outside adds 2, so x may go e steps beyond either end where " + gap + " + 2e " + (v === 1 ? "<" : "≤") + " " + c + ", giving e up to " + extra + ". So x runs from " + mn(a - extra) + " to " + mn(b + extra) + ": " + cnt + " integers."
      };
    }
  });

  G.gen({
    id: "al.iq.modmin3", s: "Quant", t: "Inequalities & Modulus", x: "GC", d: 3, k: "Modulus",
    make: function () {
      var cs = G.shuffle(G.pick([[1, 2, 3], [1, 1, 2], [1, 2, 2], [1, 1, 3], [2, 3, 3], [1, 3, 3], [1, 1, 1]])), ks = [G.ri(-12, 20), G.ri(-12, 20), G.ri(-12, 20)];
      var bp = [0, 1, 2].map(function (i) { return 6 * ks[i] / cs[i]; });           // 6x at each corner
      if (bp[0] === bp[1] || bp[1] === bp[2] || bp[0] === bp[2] || ks.indexOf(0) >= 0) return this.make();
      var f6 = function (X) { return Math.abs(cs[0] * X - 6 * ks[0]) + Math.abs(cs[1] * X - 6 * ks[1]) + Math.abs(cs[2] * X - 6 * ks[2]); };
      var vals = bp.map(f6), mnv = Math.min.apply(null, vals);
      if (6 / G.gcd(mnv, 6) > 2) return this.make();
      var term = function (i) { return "|" + expr([[cs[i], "x"], [-ks[i], ""]]) + "|"; };
      var order = [0, 1, 2].sort(function (i, j) { return bp[i] - bp[j]; });
      return {
        q: "What is the minimum value of f(x) = " + term(0) + " + " + term(1) + " + " + term(2) + " over all real x?",
        ans: fr(mnv, 6),
        wrong: vals.map(function (v) { return fr(v, 6); }).concat([fr(f6(0), 6), fr(mnv + 6, 6), fr(mnv + 12, 6), fr(mnv + 3, 6), fr(mnv + 18, 6)]),
        e: "A sum of modulus terms has a graph made of straight pieces, so its minimum is at a corner, where one of the terms is zero. The corners are x = " + order.map(function (i) { return fr(ks[i], cs[i]); }).join(", ") + ", and f there is " + order.map(function (i) { return fr(vals[i], 6); }).join(", ") + ". The least is " + fr(mnv, 6) + ". Shortcut: the slope rises by twice the coefficient of x at each corner, and the minimum is where it changes from negative to non-negative."
      };
    }
  });

  G.gen({
    id: "al.iq.rational", s: "Quant", t: "Inequalities & Modulus", x: "GC", d: 2, k: "Rational inequality",
    make: function () {
      var t = G.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], 3), a = t[0], b = t[1], c = t[2], sq = G.ri(0, 1), list = [];
      for (var x = 1; x <= 300; x++) {
        if (x === c) continue;
        var num = (sq ? (x - a) * (x - a) : (x - a)) * (x - b), den = x - c;
        if (num * den <= 0) list.push(x);
      }
      var cnt = list.length;
      if (cnt < 3 || cnt > 22) return this.make();
      var ex = "(" + xm(a) + ")" + (sq ? "²" : "") + "(" + xm(b) + ")/(" + xm(c) + ") ≤ 0";
      var why = sq
        ? "(" + xm(a) + ")² is never negative, so it matters only where it is zero: x = " + a + " is a solution. Otherwise we need (" + xm(b) + ")/(" + xm(c) + ") ≤ 0, which holds between " + Math.min(b, c) + " and " + Math.max(b, c) + ", with x = " + b + " included and x = " + c + " excluded."
        : "The sign can change only at x = " + [a, b, c].sort(function (p, q) { return p - q; }).join(", ") + ". For large x the expression is positive, and the sign flips at each of these points as x decreases. The zeros of the numerator (" + Math.min(a, b) + " and " + Math.max(a, b) + ") are allowed; x = " + c + " makes the denominator zero and is not.";
      return {
        q: "How many positive integers x satisfy " + ex + "?",
        ans: String(cnt), wrong: W(cnt, [cnt + 1, cnt - 1, cnt + 2, cnt - 2], 1),
        e: why + " The positive integers that work are x = " + runs(list) + ": " + cnt + " in all."
      };
    }
  });

  var SQPAIRS = [];
  (function () { for (var a = 1; a <= 36; a++) for (var b = a + 1; b <= 50; b++) if (isSq(a * b)) SQPAIRS.push([a, b]); })();

  G.gen({
    id: "al.iq.amgm", s: "Quant", t: "Inequalities & Modulus", x: "GC", d: 3, k: "AM-GM",
    make: function () {
      var pr = G.pick(SQPAIRS), a = pr[0], b = pr[1], r = Math.round(Math.sqrt(a * b)), free = a + b + 2 * r;
      if (G.ri(0, 1)) { var t = a; a = b; b = t; }
      var v = G.ri(0, 3);
      if (v === 3) {
        var B = G.pick([2, 3, 5]);
        return {
          q: "For real x, what is the minimum value of " + a + " × " + B + "^x + " + b + " × " + B + "^(−x)?",
          ans: String(2 * r), wrong: W(2 * r, [a + b, r, 2 * (a + b), a * b, r * r], 1),
          e: "Both terms are positive and their product is " + a + " × " + b + " = " + (a * b) + ", a constant. By AM-GM their sum is at least 2√" + (a * b) + " = " + (2 * r) + ", with equality when the two terms are equal (" + B + "^x = " + fr(r, a) + "). Putting x = 0 gives " + (a + b) + ", which is not the minimum."
        };
      }
      var ex = "(x + " + a + ")(x + " + b + ")/x", open = ex + " = x + " + G.n(a * b) + "/x + " + (a + b) + ". By AM-GM, x + " + G.n(a * b) + "/x ≥ 2√" + G.n(a * b) + " = " + (2 * r) + ", with equality at x = " + r + ". ";
      if (v === 0) return {
        q: "For x > 0, what is the minimum value of " + ex + "?",
        ans: String(free), wrong: W(free, [a + b, (1 + a) * (1 + b), a + b + r, 2 * r, a * b], 1),
        e: open + "So the minimum is " + (a + b) + " + " + (2 * r) + " = " + free + "."
      };
      var m = v === 1 ? r + G.ri(1, 6) : r - G.ri(1, Math.min(6, r - 1)), val = fr((m + a) * (m + b), m);
      if (m < 1 || m === r) return this.make();
      return {
        q: "For " + (v === 1 ? "x ≥ " + m : "0 < x ≤ " + m) + ", what is the minimum value of " + ex + "?",
        ans: val,
        wrong: [String(free), fr((m + 1 + a) * (m + 1 + b), m + 1), String(a + b), fr((m + a) * (m + b), m + 1), String(free + 1), String((1 + a) * (1 + b)), fr((m + a) * (m + b) + m, m), fr((m + a) * (m + b) + 2 * m, m), fr((m + a) * (m + b) + 3 * m, m)],
        e: open + "But x = " + r + " is outside the allowed range. The expression " + (v === 1 ? "rises as x moves above " + r : "falls as x rises towards " + r) + ", so on this range the least value is at x = " + m + ": (" + (m + a) + " × " + (m + b) + ")/" + m + " = " + val + ". Quoting the unrestricted minimum " + free + " is the trap."
      };
    }
  });

  G.gen({
    id: "al.iq.nested", s: "Quant", t: "Inequalities & Modulus", x: "GC", d: 2, k: "Modulus",
    make: function () {
      var a = G.ri(-9, 9), b = G.ri(1, 9), c = G.ri(1, 9);
      if (!a) return this.make();
      var sols = [a + b + c, a - b - c];
      if (b > c) sols.push(a + b - c, a - b + c); else if (b === c) sols.push(a);
      sols.sort(function (p, q) { return p - q; });
      var n = sols.length, eq = "| |" + xm(a) + "| − " + b + " | = " + c, v = G.ri(0, 2);
      var why = "The outer modulus gives |" + xm(a) + "| − " + b + " = " + c + " or −" + c + ", so |" + xm(a) + "| = " + (b + c) + " or " + mn(b - c) + ". " +
        (b < c ? "A modulus cannot equal a negative number, so only the first case survives" : b === c ? "The second case gives the single value x = " + mn(a) : "Both cases give two values each") + ": x = " + sols.map(mn).join(", ") + ". ";
      if (v === 0) return {
        q: "How many real values of x satisfy " + eq + "?",
        o: ["1", "2", "3", "4"], a: n - 1,
        e: why + "That is " + n + " solutions."
      };
      if (v === 1) return {
        q: "What is the sum of all real values of x that satisfy " + eq + "?",
        ans: mn(a * n), wrong: W(a * n, [2 * a, 3 * a, 4 * a, 0, a, 2 * (b + c)].filter(function (z) { return z !== a * n; })),
        e: why + "The solutions are symmetric about " + mn(a) + ", so their sum is " + n + " × " + (a < 0 ? "(" + mn(a) + ")" : a) + " = " + mn(a * n) + ". Assuming there are always four solutions is the trap."
      };
      var pd = sols[0] * sols[n - 1];
      return {
        q: "What is the product of the smallest and the largest real values of x that satisfy " + eq + "?",
        ans: mn(pd), wrong: W(pd, [-pd, (a + b - c) * (a - b + c), a * a - b * b - c * c, a * a - (b - c) * (b - c), a * a].filter(function (z) { return z !== pd; })),
        e: why + "The smallest is " + mn(sols[0]) + " and the largest is " + mn(sols[n - 1]) + ", and their product is " + mn(pd) + "."
      };
    }
  });

  G.gen({
    id: "al.iq.lattice", s: "Quant", t: "Inequalities & Modulus", x: "GC", d: 3, k: "Counting solutions",
    make: function () {
      var v = G.ri(0, 3), n = G.ri(3, 14), a = G.ri(-9, 9), b = G.ri(-9, 9);
      if (v === 3 && (!a || !b)) return this.make();
      var cy = v === 2 ? 2 : 1, strict = v === 1;
      var rows = [], total = 0;
      for (var j = 0; j <= 40; j++) {
        var c = 0;
        for (var x = -40; x <= 40; x++) { var s = Math.abs(x) + cy * j; if (strict ? s < n : s <= n) c++; }
        if (!c) break;
        rows.push(c); total += j ? 2 * c : c;
      }
      var lhs = v === 3 ? ab(a) + " + |" + xm(b, "y") + "|" : "|x| + " + (cy === 2 ? "2" : "") + "|y|";
      var yy = v === 3 ? "y − " + (b < 0 ? "(" + mn(b) + ")" : b) : "y";
      return {
        q: "How many pairs of integers (x, y) satisfy " + lhs + (strict ? " < " : " ≤ ") + n + "?",
        ans: G.n(total), wrong: W(total, [2 * n * n, (2 * n + 1) * (2 * n + 1), 2 * n * n + 2 * n, 2 * n * n + 2 * n + 1, 2 * n * n - 2 * n + 1, n * n, 4 * n, total - rows[0] + 1], 1),
        e: (v === 3 ? "Shifting the centre to (" + mn(a) + ", " + mn(b) + ") does not change the count, so count around the centre. " : "") + "Fix " + yy + " and count the values of x. For " + yy + " = 0 there are " + rows[0] + "; for " + yy + " = ±1, ±2, … there are " + rows.slice(1).join(", ") + " each. Total = " + rows[0] + " + 2 × (" + rows.slice(1).join(" + ") + ") = " + G.n(total) + "."
      };
    }
  });

  G.gen({
    id: "al.iq.range", s: "Quant", t: "Inequalities & Modulus", x: "GC", d: 2, k: "Range of an expression",
    make: function () {
      var x1 = -G.ri(1, 9), x2 = G.ri(1, 9), y1 = -G.ri(1, 9), y2 = G.ri(1, 9), mx = G.ri(0, 1);
      var E = G.pick([
        { t: "xy", f: function (x, y) { return x * y; } },
        { t: "x² − y", f: function (x, y) { return x * x - y; } },
        { t: "x²y", f: function (x, y) { return x * x * y; } },
        { t: "x − y²", f: function (x, y) { return x - y * y; } },
        { t: "xy²", f: function (x, y) { return x * y * y; } },
        { t: "y − x²", f: function (x, y) { return y - x * x; } }
      ]);
      var xs = [x1, x2, 0], ys = [y1, y2];
      if (y1 < 0 && y2 > 0) ys.push(0);
      var best = null, bx, by, all = [];
      xs.forEach(function (x) { ys.forEach(function (y) { var v = E.f(x, y); all.push(v); if (best === null || (mx ? v > best : v < best)) { best = v; bx = x; by = y; } }); });
      var naive = mx ? E.f(x2, y2) : E.f(x1, y1);
      if (naive === best || !best) return this.make();
      all.sort(function (p, q) { return Math.abs(p - best) - Math.abs(q - best); });
      return {
        q: "If " + mn(x1) + " ≤ x ≤ " + x2 + " and " + mn(y1) + " ≤ y ≤ " + mn(y2) + ", what is the " + (mx ? "greatest" : "least") + " possible value of " + E.t + "?",
        ans: mn(best), wrong: W(best, [naive].concat(all).concat([-best])),
        e: "An extreme value of an expression like this comes at the ends of the ranges, or at 0 for a squared variable whose range contains 0. So test those few points, watching the signs. The " + (mx ? "greatest" : "least") + " value is at x = " + mn(bx) + ", y = " + mn(by) + ": " + mn(best) + ". Pairing the " + (mx ? "largest x with the largest y" : "smallest x with the smallest y") + " gives " + mn(naive) + ", which is the trap."
      };
    }
  });

  /* ======================= FUNCTIONS ======================= */

  G.gen({
    id: "al.fn.feq", s: "Quant", t: "Functions", x: "GC", d: 3, k: "Functional equation",
    make: function () {
      var a = G.ri(1, 7), b = G.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]), c = G.ri(1, 9), dd = a * a - b * b;
      if (!dd) return this.make();
      var num, den, wr, q, e;
      if (G.ri(0, 1)) {
        var k = G.ri(2, 6);
        num = c * (a * k * k - b); den = k * dd;
        wr = [[c * k, a + b], [c * (a - b * k * k), k * dd], [c * (a * k * k + b), k * dd], [c * k, a], [c * (a * k * k - b), dd]];
        q = "A function f satisfies " + expr([[a, "f(x)"], [b, "f(1/x)"]]) + " = " + (c === 1 ? "" : c) + "x for every non-zero real x. What is f(" + k + ")?";
        e = "Put x = " + k + ": " + expr([[a, "f(" + k + ")"], [b, "f(1/" + k + ")"]]) + " = " + (c * k) + ". Put x = 1/" + k + ": " + expr([[a, "f(1/" + k + ")"], [b, "f(" + k + ")"]]) + " = " + fr(c, k) + ". Multiply the first by " + a + " and the second by " + mn(b) + ", then subtract to remove f(1/" + k + "): " + mn(dd) + " × f(" + k + ") = " + fr(c * (a * k * k - b), k) + ". So f(" + k + ") = " + fr(num, den) + ".";
      } else {
        var s = G.pick([1, 2, 3, 4, 5]), d = G.ri(-6, 9), k2 = G.ri(-3, 7);
        if (2 * k2 === s || k2 === 0) return this.make();
        var A = c * k2 + d, Bv = c * (s - k2) + d;
        num = a * A - b * Bv; den = dd;
        wr = [[A, a + b], [a * Bv - b * A, dd], [a * A + b * Bv, dd], [A, a], [A - Bv, a - b]];
        q = "A function f satisfies " + expr([[a, "f(x)"], [b, "f(" + s + " − x)"]]) + " = " + expr([[c, "x"], [d, ""]]) + " for every real x. What is f(" + mn(k2) + ")?";
        e = "Put x = " + mn(k2) + ": " + expr([[a, "f(" + mn(k2) + ")"], [b, "f(" + mn(s - k2) + ")"]]) + " = " + mn(A) + ". Put x = " + mn(s - k2) + ": " + expr([[a, "f(" + mn(s - k2) + ")"], [b, "f(" + mn(k2) + ")"]]) + " = " + mn(Bv) + ". Multiply the first by " + a + " and the second by " + mn(b) + ", then subtract to remove f(" + mn(s - k2) + "): " + mn(dd) + " × f(" + mn(k2) + ") = " + mn(num) + ". So f(" + mn(k2) + ") = " + fr(num, den) + ".";
      }
      var g = G.gcd(num, den) || 1;
      if (Math.abs(den / g) > 12) return this.make();
      return {
        q: q, ans: fr(num, den), e: e,
        wrong: wr.map(function (w) { return w[1] ? fr(w[0], w[1]) : "0"; }).concat([fr(-num, den), fr(num + den, den), fr(num - den, den), fr(2 * num, den)])
      };
    }
  });

  G.gen({
    id: "al.fn.iterate", s: "Quant", t: "Functions", x: "GC", d: 2, k: "Iteration",
    make: function () {
      var F = G.pick([
        { t: "1/(1 − x)", m: [0, 1, -1, 1] }, { t: "1 − 1/x", m: [1, -1, 1, 0] }, { t: "(x − 1)/(x + 1)", m: [1, -1, 1, 1] },
        { t: "(1 + x)/(1 − x)", m: [1, 1, -1, 1] }, { t: "(x − 3)/(x + 1)", m: [1, -3, 1, 1] }, { t: "(2x − 1)/(x + 1)", m: [2, -1, 1, 1] },
        { t: "−1/(x + 1)", m: [0, -1, 1, 1] }, { t: "(x + 1)/(2 − x)", m: [1, 1, -1, 2] }
      ]);
      var k = G.pick([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), n = G.ri(40, 999), cyc = [[k, 1]], cur = [k, 1], per = 0;
      for (var i = 0; i < 12; i++) {
        cur = [F.m[0] * cur[0] + F.m[1] * cur[1], F.m[2] * cur[0] + F.m[3] * cur[1]];
        if (!cur[1]) return this.make();
        var g = G.gcd(cur[0], cur[1]) || 1; cur = [cur[0] / g, cur[1] / g];
        if (cur[0] === k * cur[1]) { per = i + 1; break; }
        cyc.push(cur);
      }
      if (!per) throw new Error("al.fn.iterate no period");
      var r = n % per;
      if (!r) return this.make();
      var val = function (c) { return fr(c[0], c[1]); }, ans = val(cyc[r]);
      var steps = [];
      for (i = 1; i < per; i++) steps.push("f" + (i > 1 ? sup(i) : "") + "(" + mn(k) + ") = " + val(cyc[i]));
      return {
        q: "Let f(x) = " + F.t + ". Define f¹(x) = f(x) and fⁿ(x) = f(fⁿ⁻¹(x)) for n ≥ 2. What is the value of f" + sup(n) + "(" + mn(k) + ")?",
        ans: ans,
        wrong: cyc.map(val).concat([fr(-cyc[r][0], cyc[r][1]), fr(cyc[r][1], cyc[r][0] || 1), fr(cyc[r][0] + cyc[r][1], cyc[r][1]), String(n % 10 + 1)]),
        e: "Apply f a few times: " + steps.join(", ") + ", and f" + sup(per) + "(" + mn(k) + ") = " + mn(k) + ", back at the start. So the values repeat every " + per + " steps. " + n + " = " + per + " × " + Math.floor(n / per) + " + " + r + ", so f" + sup(n) + "(" + mn(k) + ") = f" + (r > 1 ? sup(r) : "") + "(" + mn(k) + ") = " + ans + "."
      };
    }
  });

  G.gen({
    id: "al.fn.recur", s: "Quant", t: "Functions", x: "GC", d: 2, k: "Functional equation",
    make: function () {
      if (G.ri(0, 9) < 7) {
        var c = G.pick([-3, -2, -1, 1, 2, 3, 4, 5]), a = G.ri(1, 12), n = G.ri(8, 30), f = a;
        for (var i = 1; i < n; i++) f = f + a + c * i;                    // f(i + 1) = f(i) + f(1) + c·i
        var tri = n * (n - 1) / 2;
        return {
          q: "A function f on the positive integers satisfies f(x + y) = f(x) + f(y) " + (c < 0 ? "− " : "+ ") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + "xy for all positive integers x and y, and f(1) = " + a + ". What is f(" + n + ")?",
          ans: mn(f), wrong: W(f, [a * n, a * n + c * n * n, a * n + c * n * (n + 1) / 2, a * n + c * (n - 1), a + c * tri, a * n - c * tri]),
          e: "Put y = 1: f(x + 1) = f(x) + " + a + " " + (c < 0 ? "− " : "+ ") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + "x. Adding this up from x = 1 to " + (n - 1) + ": f(" + n + ") = " + n + " × " + a + " " + (c < 0 ? "− " : "+ ") + (Math.abs(c) === 1 ? "" : Math.abs(c) + " × ") + "(1 + 2 + … + " + (n - 1) + ") = " + (a * n) + " " + (c < 0 ? "− " : "+ ") + G.n(Math.abs(c) * tri) + " = " + mn(f) + "."
        };
      }
      var b = G.pick([2, 3, 4, 5]), m = G.ri(4, b > 3 ? 7 : 10), T = 0;
      for (var j = 1; j <= m; j++) T += Math.pow(b, j);
      return {
        q: "A function f on the positive integers satisfies f(x + y) = f(x) × f(y) for all positive integers x and y, and f(1) = " + b + ". If f(1) + f(2) + … + f(n) = " + G.n(T) + ", what is n?",
        ans: String(m), wrong: W(m, [m + 1, m - 1, m + 2, m - 2], 2),
        e: "f(2) = f(1) × f(1) = " + (b * b) + ", f(3) = " + (b * b * b) + ", and in general f(n) = " + b + "ⁿ. The sum is a GP: " + b + "(" + b + "ⁿ − 1)/" + (b - 1) + " = " + G.n(T) + ", so " + b + "ⁿ = " + G.n(T * (b - 1) / b + 1) + " = " + pw(b, m) + " and n = " + m + "."
      };
    }
  });

  function ln(m, c) {
    if (m < 0 && c > 0) return c + " − " + (m === -1 ? "" : -m) + "x";
    return expr([[m, "x"], [c, ""]]);
  }

  G.gen({
    id: "al.fn.maxmin", s: "Quant", t: "Functions", x: "GC", d: 3, k: "Max and min of functions",
    make: function () {
      var m1 = G.ri(1, 4), m2 = -G.ri(1, 3), m3 = G.pick([-3, -2, -1, 1, 2, 3, 4]);
      if (m3 === m1 || m3 === m2) return this.make();
      var L = [[m1, G.ri(-6, 10)], [m2, G.ri(10, 40)], [m3, G.ri(0, 25)]], isMin = G.ri(0, 1) === 0;   // isMin: f = min(...), ask its maximum
      var pts = [], best = null;
      [[0, 1, 2], [0, 2, 1], [1, 2, 0]].forEach(function (t) {
        var A = L[t[0]], B = L[t[1]], C = L[t[2]], Q = A[0] - B[0], P = B[1] - A[1];
        if (Q < 0) { Q = -Q; P = -P; }
        var common = A[0] * P + A[1] * Q, third = C[0] * P + C[1] * Q;        // numerators over Q
        var fn = isMin ? Math.min(common, third) : Math.max(common, third);
        var o = { i: t[0], j: t[1], P: P, Q: Q, common: common, third: third, fn: fn, v: fn / Q };
        pts.push(o);
        if (best === null || (isMin ? o.v > best.v + 1e-9 : o.v < best.v - 1e-9)) best = o;
      });
      if (best.Q / G.gcd(best.fn, best.Q) > 3) return this.make();
      var ans = fr(best.fn, best.Q), name = isMin ? "min" : "max";
      var wrong = pts.map(function (o) { return fr(o.common, o.Q); }).concat(pts.map(function (o) { return fr(o.fn, o.Q); })).concat([fr(best.fn + best.Q, best.Q), fr(best.fn - best.Q, best.Q), fr(best.fn + 2 * best.Q, best.Q)]);
      return {
        q: "For real x, let f(x) = " + name + "(" + L.map(function (l) { return ln(l[0], l[1]); }).join(", ") + "). What is the " + (isMin ? "maximum" : "minimum") + " value of f(x)?",
        ans: ans, wrong: wrong,
        e: "f is the " + (isMin ? "lowest" : "highest") + " of three lines, so its " + (isMin ? "peak" : "lowest point") + " is where two of the lines cross. Check each crossing. " +
          pts.map(function (o) { return "At x = " + fr(o.P, o.Q) + ", " + ln(L[o.i][0], L[o.i][1]) + " and " + ln(L[o.j][0], L[o.j][1]) + " both equal " + fr(o.common, o.Q) + " and the third line gives " + fr(o.third, o.Q) + ", so f = " + fr(o.fn, o.Q) + "."; }).join(" ") +
          " The " + (isMin ? "largest" : "smallest") + " of these values of f is " + ans + ". Taking a crossing without checking the third line is the trap."
      };
    }
  });

  G.gen({
    id: "al.fn.domain", s: "Quant", t: "Functions", x: "GC", d: 2, k: "Domain",
    make: function () {
      var v = G.ri(0, 2), list = [], x, q, e, full;
      if (v === 0) {
        var a = G.ri(3, 10), b = G.ri(-6, 8), c = G.ri(b - a + 1, b + a - 2);
        if (!b || !c) return this.make();
        for (x = -80; x <= 80; x++) if (a - Math.abs(x - b) >= 0 && x - c > 0) list.push(x);
        full = 2 * a + 1;
        q = "f(x) = √(" + a + " − " + ab(b) + ") + 1/√(" + xm(c) + ")";
        e = "The first root needs " + ab(b) + " ≤ " + a + ", so " + mn(b - a) + " ≤ x ≤ " + mn(b + a) + ". The second root is in a denominator, so it needs x > " + mn(c) + " strictly. Together: x from " + mn(list[0]) + " to " + mn(list[list.length - 1]) + ".";
      } else {
        var p = G.ri(-7, 5), qq = p + G.ri(4, 12), S = p + qq, P = p * qq, inside = "√(" + expr([[S, "x"], [-1, "x²"], [-P, ""]]) + ")";
        full = qq - p + 1;
        var fact = expr([[S, "x"], [-1, "x²"], [-P, ""]]) + " = (" + xm(p) + ")(" + expr([[-1, "x"], [qq, ""]]).replace(/^−x \+ (\d+)$/, "$1 − x") + ") must be at least 0, so " + mn(p) + " ≤ x ≤ " + mn(qq) + " (" + full + " integers). ";
        if (v === 1) {
          var r = G.ri(p + 1, qq - 1);
          if (!r) return this.make();
          for (x = -80; x <= 80; x++) if ((x - p) * (qq - x) >= 0 && x !== r) list.push(x);
          q = "f(x) = " + inside + "/(" + xm(r) + ")";
          e = fact + "The denominator rules out x = " + mn(r) + ", which lies in this range.";
        } else {
          var c2 = G.ri(p, qq - 3);
          if (!c2) return this.make();
          for (x = -80; x <= 80; x++) if ((x - p) * (qq - x) >= 0 && x > c2 && x !== c2 + 1) list.push(x);
          q = "f(x) = " + inside + " + 1/log₁₀(" + xm(c2) + ")";
          e = fact + "The log needs x > " + mn(c2) + ", and it must not be zero, so x ≠ " + mn(c2 + 1) + " (log 1 = 0). That leaves x from " + mn(c2 + 2) + " to " + mn(qq) + ".";
        }
      }
      var cnt = list.length;
      if (cnt < 2) return this.make();
      return {
        q: "How many integers lie in the domain of the real-valued function " + q + "?",
        ans: String(cnt), wrong: W(cnt, [cnt + 1, full, cnt - 1, cnt + 2, full - 1], 1),
        e: e + " So the domain contains " + cnt + " integers."
      };
    }
  });

  G.gen({
    id: "al.fn.floor", s: "Quant", t: "Functions", x: "GC", d: 3, k: "Greatest integer function",
    make: function () {
      var v = G.ri(0, 2), N, kk = G.pick([3, 4, 5, 6, 7]), fl, q, rule;
      if (v === 0) { N = G.ri(20, 160); fl = function (n) { return Math.floor(Math.sqrt(n) + 1e-9); }; q = "[√1] + [√2] + [√3] + … + [√" + N + "]"; rule = "[√n] = v for n from v² to (v + 1)² − 1, which is 2v + 1 numbers"; }
      else if (v === 1) { N = G.ri(20, 250); fl = function (n) { var e = 0; while (Math.pow(2, e + 1) <= n) e++; return e; }; q = "[log₂ 1] + [log₂ 2] + [log₂ 3] + … + [log₂ " + N + "]"; rule = "[log₂ n] = v for n from 2ᵛ to 2ᵛ⁺¹ − 1, which is 2ᵛ numbers"; }
      else { N = G.ri(4 * kk + 1, 12 * kk + kk - 1); fl = function (n) { return Math.floor(n / kk); }; q = "[1/" + kk + "] + [2/" + kk + "] + [3/" + kk + "] + … + [" + N + "/" + kk + "]"; rule = "[n/" + kk + "] = v for the " + kk + " numbers from " + kk + "v to " + kk + "v + " + (kk - 1); }
      var cnt = {}, total = 0, top = 0;
      for (var n = 1; n <= N; n++) { var f = fl(n); cnt[f] = (cnt[f] || 0) + 1; total += f; top = f; }
      var fullTop = v === 0 ? 2 * top + 1 : v === 1 ? Math.pow(2, top) : kk;
      if (cnt[top] === fullTop) return this.make();                       // keep the cut-off last block (the trap)
      var parts = [];
      for (var t = 1; t <= top; t++) parts.push(t + " × " + cnt[t]);
      return {
        q: "Let [x] denote the greatest integer not exceeding x. What is the value of " + q + "?",
        ans: G.n(total),
        wrong: W(total, [total + top * (fullTop - cnt[top]), total - top * cnt[top], total + top, total - top, total + cnt[top], total + N - top], 1),
        e: rule + ". The last block is cut short at " + N + ": the value " + top + " occurs only " + cnt[top] + " times, not " + fullTop + ". Sum = " + parts.join(" + ") + " = " + G.n(total) + "."
      };
    }
  });

  G.gen({
    id: "al.fn.compose", s: "Quant", t: "Functions", x: "GC", d: 2, k: "Composition",
    make: function () {
      var a = G.pick([-5, -4, -3, -2, 2, 3, 4, 5]), b = G.pick([-8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8]), k = G.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
      var p = a * a, q = b * (a + 1), ans = a * k + b;
      var other = fr(-a * k * (1 - a) + q, 1 - a);
      return {
        q: "f is " + (a < 0 ? "a decreasing" : "an increasing") + " linear function such that f(f(x)) = " + expr([[p, "x"], [q, ""]]) + " for every real x. What is f(" + mn(k) + ")?",
        ans: mn(ans),
        wrong: [other, mn(p * k + q), mn(a * k - b), mn(-ans), mn(a * k), mn(ans + 1), mn(ans - 1), mn(ans + 2)],
        e: "Let f(x) = ax + b. Then f(f(x)) = a²x + b(a + 1), so a² = " + p + " and b(a + 1) = " + mn(q) + ". f is " + (a < 0 ? "decreasing" : "increasing") + ", so a = " + mn(a) + ", not " + mn(-a) + ". Then b = " + mn(q) + " ÷ " + (a + 1 < 0 ? "(" + mn(a + 1) + ")" : a + 1) + " = " + mn(b) + ", and f(" + mn(k) + ") = " + mn(ans) + ". Picking the other sign of a gives " + other + "."
      };
    }
  });

    /* ======================= LOGARITHMS ======================= */

  function lg(b, arg) { return "log" + sub(b) + " " + arg; }
  function powS(a, t) { return t >= 0 ? G.n(Math.pow(a, t)) : "1/" + G.n(Math.pow(a, -t)); }

  G.gen({
    id: "al.lg.digits", s: "Quant", t: "Logarithms", x: "C", d: 2, k: "Number of digits",
    make: function () {
      var P = G.pick([[2, [1, 0, 0]], [3, [0, 1, 0]], [5, [0, 0, 1]], [6, [1, 1, 0]], [12, [2, 1, 0]], [15, [0, 1, 1]], [18, [1, 2, 0]], [24, [3, 1, 0]], [36, [2, 2, 0]], [45, [0, 2, 1]], [48, [4, 1, 0]], [54, [1, 3, 0]], [72, [3, 2, 0]], [75, [0, 1, 2]], [96, [5, 1, 0]], [108, [2, 3, 0]], [162, [1, 4, 0]]]);
      var a = P[0], v = P[1], n = G.ri(12, 60), unit = 301 * v[0] + 477 * v[1] + 699 * v[2], L = n * unit, fl = Math.floor(L / 1000), frac = L % 1000;
      var exact = n * Math.log(a) / Math.LN10;
      if (frac < 80 || frac > 920 || Math.floor(exact) !== fl || a <= 5 && n < 25) return this.make();
      var parts = [];
      if (v[0]) parts.push((v[0] > 1 ? v[0] + " × " : "") + "0.301");
      if (v[1]) parts.push((v[1] > 1 ? v[1] + " × " : "") + "0.477");
      if (v[2]) parts.push((v[2] > 1 ? v[2] + " × " : "") + "0.699");
      var how = (factorize(a).length > 1 || factorize(a)[0][1] > 1 ? a + " = " + fs(a) + ", so " : "") + "log " + a + " = " + parts.join(" + ") + (parts.length > 1 || v[0] > 1 || v[1] > 1 || v[2] > 1 ? " = " + G.round(unit / 1000, 3) : "") + (v[2] ? " (using log 5 = 1 − log 2 = 0.699)" : "") + ". ";
      var given = "Given log₁₀ 2 = 0.301 and log₁₀ 3 = 0.477, ";
      if (G.ri(0, 2)) return {
        q: given + "how many digits does " + pw(a, n) + " have?",
        ans: String(fl + 1), wrong: W(fl + 1, [fl, fl + 2, n * String(a).length, fl - 1], 1),
        e: how + "So log(" + pw(a, n) + ") = " + n + " × " + G.round(unit / 1000, 3) + " = " + G.round(L / 1000, 3) + ". The integer part is " + fl + ", so the number has " + fl + " + 1 = " + (fl + 1) + " digits."
      };
      return {
        q: given + "how many zeros are there between the decimal point and the first non-zero digit of (1/" + a + ")" + sup(n) + "?",
        ans: String(fl), wrong: W(fl, [fl + 1, fl - 1, fl + 2, n], 1),
        e: how + "So log of the number is −" + n + " × " + G.round(unit / 1000, 3) + " = −" + G.round(L / 1000, 3) + " = −" + (fl + 1) + " + " + G.round((1000 - frac) / 1000, 3) + ". The number is therefore between 10" + sup(-(fl + 1)) + " and 10" + sup(-fl) + ", which means " + fl + " zeros after the decimal point. Answering " + (fl + 1) + " confuses this with the digit count of " + pw(a, n) + "."
      };
    }
  });

  G.gen({
    id: "al.lg.express", s: "Quant", t: "Logarithms", x: "C", d: 2, k: "Change of base",
    make: function () {
      var P = [[5, [0, 0, 1]], [6, [1, 1, 0]], [12, [2, 1, 0]], [15, [0, 1, 1]], [18, [1, 2, 0]], [20, [2, 0, 1]], [24, [3, 1, 0]], [30, [1, 1, 1]], [45, [0, 2, 1]], [50, [1, 0, 2]], [60, [2, 1, 1]], [72, [3, 2, 0]], [75, [0, 1, 2]], [40, [3, 0, 1]], [54, [1, 3, 0]], [25, [0, 0, 2]], [8, [3, 0, 0]], [9, [0, 2, 0]], [150, [1, 1, 2]], [36, [2, 2, 0]]];
      var pr = G.sample(P, 2), M = pr[0], N = pr[1], m = M[1], n = N[1];
      var prop = m[0] * n[1] === m[1] * n[0] && m[0] * n[2] === m[2] * n[0] && m[1] * n[2] === m[2] * n[1];
      if (prop || (!m[2] && !n[2])) return this.make();
      var lin = function (v, mode) {
        var A = mode === 1 ? v[0] + v[2] : v[0] - v[2], C = mode === 2 ? 0 : v[2];
        var t = [[A, "a"], [v[1], "b"], [C, ""]].filter(function (x) { return x[0]; });
        t.sort(function (x, y) { return (x[0] < 0) - (y[0] < 0); });
        return expr(t);
      };
      var fracS = function (x, y) { var px = x.indexOf(" ") >= 0 ? "(" + x + ")" : x, py = y.indexOf(" ") >= 0 ? "(" + y + ")" : y; return px + "/" + py; };
      var n0 = lin(n, 0), d0 = lin(m, 0), n1 = lin(n, 1), d1 = lin(m, 1), n2 = lin(n, 2), d2 = lin(m, 2);
      return {
        q: "If log₁₀ 2 = a and log₁₀ 3 = b, what is " + lg(M[0], N[0]) + " in terms of a and b?",
        ans: fracS(n0, d0),
        wrong: [fracS(n0, d1), fracS(n1, d0), fracS(d0, n0), fracS(n1, d1), fracS(n2, d2), fracS(n2, d0), fracS(n0, d2), fracS(d1, n1)],
        e: "Change to base 10: " + lg(M[0], N[0]) + " = log " + N[0] + " ÷ log " + M[0] + ". The key step is log 5 = log(10 ÷ 2) = 1 − a. " + N[0] + " = " + fs(N[0]) + ", so log " + N[0] + " = " + n0 + ". " + M[0] + " = " + fs(M[0]) + ", so log " + M[0] + " = " + d0 + ". The ratio is " + fracS(n0, d0) + "."
      };
    }
  });

  G.gen({
    id: "al.lg.eqext", s: "Quant", t: "Logarithms", x: "C", d: 2, k: "Log equation",
    make: function () {
      var S = G.pick([[2, 3], [2, 4], [2, 5], [2, 6], [2, 7], [3, 2], [3, 3], [3, 4], [10, 1], [10, 2], [6, 2], [5, 2]]), B = S[0], c = S[1], V = Math.pow(B, c), prs = [];
      for (var u = 1; u * u < V; u++) if (V % u === 0) prs.push([u, V / u]);
      var pq = G.pick(prs), p = G.ri(-9, 12), q = p + pq[0] - pq[1], x = p + pq[0], other = p - pq[1];
      if (!p || !q) return this.make();
      var eq = "log" + sub(B) + "(" + xm(p) + ") + log" + sub(B) + "(" + xm(q) + ") = " + c;
      return {
        q: "What is the sum of all real values of x that satisfy " + eq + "?",
        ans: mn(x), wrong: W(x, [p + q, other, x - other, V + p + q, -x]),
        e: "Combine the logs: (" + xm(p) + ")(" + xm(q) + ") = " + pw(B, c) + " = " + V + ", so " + quad(1, -(p + q), p * q - V) + " = 0 and x = " + mn(x) + " or x = " + mn(other) + ". Each log needs a positive argument, so x > " + mn(p) + ". That rejects x = " + mn(other) + ", leaving only x = " + mn(x) + ". Adding both roots of the quadratic (" + mn(p + q) + ") is the trap."
      };
    }
  });

  G.gen({
    id: "al.lg.chain", s: "Quant", t: "Logarithms", x: "C", d: 2, k: "Change of base",
    make: function () {
      var S = G.pick([
        { bs: [2, 3, 6], root: 6, e: 2 }, { bs: [2, 5, 10], root: 10, e: 2 }, { bs: [3, 4, 12], root: 12, e: 2 }, { bs: [2, 8], root: 2, e: 4 },
        { bs: [4, 9], root: 6, e: 2 }, { bs: [2, 18], root: 6, e: 2 }, { bs: [3, 12], root: 6, e: 2 }, { bs: [4, 25], root: 10, e: 2 },
        { bs: [5, 20], root: 10, e: 2 }, { bs: [2, 50], root: 10, e: 2 }, { bs: [3, 27], root: 3, e: 4 }, { bs: [2, 4, 8], root: 2, e: 6 },
        { bs: [3, 9, 27], root: 3, e: 6 }, { bs: [2, 3, 4, 6], root: 12, e: 2 }, { bs: [2, 3, 5, 30], root: 30, e: 2 }, { bs: [5, 8, 25], root: 10, e: 3 },
        { bs: [4, 5, 50], root: 10, e: 3 }, { bs: [2, 3, 36], root: 6, e: 3 }, { bs: [2, 4, 125], root: 10, e: 3 }, { bs: [3, 8, 9], root: 6, e: 3 }
      ]);
      var prod = S.bs.reduce(function (x, y) { return x * y; }, 1);
      if (prod !== Math.pow(S.root, S.e)) throw new Error("al.lg.chain bad set");
      var f = G.ri(1, 6), n = Math.pow(S.root, f);
      if (n > 100000 || n === prod && G.ri(0, 2)) return this.make();
      var bs = G.shuffle(S.bs), ans = fr(S.e, f);
      return {
        q: "If n = " + G.n(n) + ", what is the value of " + bs.map(function (b) { return "1/(" + lg(b, "n") + ")"; }).join(" + ") + "?",
        ans: ans,
        wrong: [fr(f, S.e), String(bs.length), fr(S.e * f, 1), fr(S.e, f + 1), fr(S.e + 1, f), "1", fr(2 * S.e, f), fr(1, f)],
        e: "Flip each term: 1/(log_b n) = log_n b. The sum is log_n(" + bs.join(" × ") + ") = log_n " + G.n(prod) + ". Now " + G.n(prod) + " = " + pw(S.root, S.e) + " and n = " + pw(S.root, f) + ", so the value is " + S.e + "/" + f + (S.e % f === 0 || G.gcd(S.e, f) > 1 ? " = " + ans : "") + "."
      };
    }
  });

  G.gen({
    id: "al.lg.pairs", s: "Quant", t: "Logarithms", x: "C", d: 3, k: "Integer solutions",
    make: function () {
      var a = G.ri(1, 3), b = G.ri(1, 3), c = G.ri(1, 70), M = c + a * b, cnt = 0, D = nd(M);
      if (D < 4) return this.make();
      for (var x = 1; x <= M + b + 2; x++) for (var y = 1; y <= M + a + 2; y++) if (x * y === a * x + b * y + c) cnt++;
      if (cnt !== D) throw new Error("al.lg.pairs mismatch");
      var rhs = expr([[a, "x"], [b, "y"], [c, ""]]);
      return {
        q: "How many ordered pairs of positive integers (x, y) satisfy log₁₀ x + log₁₀ y = log₁₀(" + rhs + ")?",
        ans: String(cnt), wrong: W(cnt, [D / 2, 2 * D, nd(c), Math.ceil(D / 2) + 1, D - 1, D + 1].filter(G.isInt), 1),
        e: "Remove the logs: xy = " + rhs + ". Move terms and factorise: (x − " + b + ")(y − " + a + ") = " + c + " + " + (a * b) + " = " + M + ". Two negative brackets cannot work for positive x and y, since their product would be at most " + ((a - 1) * (b - 1)) + ". So each positive divisor of " + M + " = " + fs(M) + " gives one pair: " + D + " pairs. Halving for 'unordered' pairs is wrong here because (x, y) is ordered."
      };
    }
  });

  G.gen({
    id: "al.lg.tk", s: "Quant", t: "Logarithms", x: "C", d: 3, k: "Log equation",
    make: function () {
      var a = G.pick([2, 3, 5]), askSum = G.ri(0, 1), ts = G.sample(askSum ? [1, 2, 3, 4] : [-2, -1, 1, 2, 3, 4], 2), t1 = Math.min(ts[0], ts[1]), t2 = Math.max(ts[0], ts[1]);
      if (a === 5 && t2 > 3) return this.make();
      var s = t1 + t2, k = t1 * t2;
      var eq = lg(a, "x") + (k < 0 ? " − " : " + ") + (Math.abs(k) === 1 ? "" : Math.abs(k) + " ") + "logₓ " + a + " = " + mn(s);
      var base = "Let t = " + lg(a, "x") + ". Then logₓ " + a + " = 1/t, and the equation becomes t " + (k < 0 ? "− " : "+ ") + Math.abs(k) + "/t = " + mn(s) + ", that is " + expr([[1, "t²"], [-s, "t"], [k, ""]]) + " = 0. So t = " + mn(t1) + " or t = " + mn(t2) + ", giving x = " + powS(a, t1) + " or x = " + powS(a, t2) + ". ";
      if (askSum) {
        var sm = Math.pow(a, t1) + Math.pow(a, t2);
        return {
          q: "What is the sum of all real values of x that satisfy " + eq + "?",
          ans: G.n(sm), wrong: W(sm, [Math.pow(a, s), Math.pow(a, t2), Math.pow(a, k), s, a * s, Math.pow(a, t1)].filter(function (z) { return z <= 12 * sm; }), 1),
          e: base + "Their sum is " + G.n(sm) + ". (Both values are valid: each is positive and not equal to 1.)"
        };
      }
      return {
        q: "What is the product of all real values of x that satisfy " + eq + "?",
        ans: powS(a, s), wrong: [powS(a, k), powS(a, t2), powS(a, t1), powS(a, s + 1), powS(a, s - 1), mn(k), powS(a, -s), powS(a, s + 2)],
        e: base + "The product is " + a + " raised to the sum of the two values of t: " + a + sup(s) + " = " + powS(a, s) + ". Reading the constant " + mn(k) + " as the product of the x values is the trap."
      };
    }
  });

  /* ======================= EXPONENTS & SURDS ======================= */

  G.gen({
    id: "al.ex.compare", s: "Quant", t: "Exponents & Surds", x: "GC", d: 2, k: "Comparing powers",
    make: function () {
      var pool = { 2: [5, 6, 7], 3: [3, 4, 5], 5: [2, 3], 6: [2, 3], 7: [2, 3], 10: [2], 11: [2], 13: [2], 15: [2] };
      var bases = G.sample([2, 3, 5, 6, 7, 10, 11, 13, 15], 4), g = G.ri(6, 30);
      var it = bases.map(function (b) { var k = G.pick(pool[b]); return { b: b, k: k, v: Math.pow(b, k) }; });
      var vs = it.map(function (x) { return x.v; }), hi = Math.max.apply(null, vs), lo = Math.min.apply(null, vs);
      if (hi / lo > 6) return this.make();
      var big = G.ri(0, 1), target = big ? hi : lo;
      return {
        q: "Which is the " + (big ? "greatest" : "smallest") + " of the four numbers " + it.slice(0, 3).map(function (x) { return pw(x.b, x.k * g); }).join(", ") + " and " + pw(it[3].b, it[3].k * g) + "?",
        o: it.map(function (x) { return pw(x.b, x.k * g); }), a: vs.indexOf(target),
        e: "Every exponent is a multiple of " + g + ", so take the " + ord(g) + " root of each number; the order does not change. That leaves " + it.map(function (x) { return pw(x.b, x.k) + " = " + x.v; }).join(", ") + ". The " + (big ? "greatest" : "smallest") + " is " + target + ", so the answer is " + pw(it[vs.indexOf(target)].b, it[vs.indexOf(target)].k * g) + "."
      };
    }
  });

  var SFREE = [1, 2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19];
  function sr(k) { return k === 1 ? "1" : "√" + k; }
  function two(k) { return k === 1 ? "2" : "2√" + k; }

  G.gen({
    id: "al.ex.nested", s: "Quant", t: "Exponents & Surds", x: "GC", d: 2, k: "Surds",
    make: function () {
      var pr = G.sample(SFREE, 2), m = Math.max(pr[0], pr[1]), n = Math.min(pr[0], pr[1]);
      if (G.gcd(m, n) !== 1) return this.make();
      var S = m + n, P = m * n, A = "√(" + S + " + 2√" + P + ")", Bm = "√(" + S + " − 2√" + P + ")", v = G.ri(0, 2);
      var why = S + " + 2√" + P + " = (" + sr(m) + " + " + sr(n) + ")², because " + m + " + " + n + " = " + S + " and " + m + " × " + n + " = " + P + ". In the same way " + S + " − 2√" + P + " = (" + sr(m) + " − " + sr(n) + ")². ";
      if (v === 0) return {
        q: "What is the value of " + A + " + " + Bm + "?",
        ans: two(m), wrong: [two(n), "2√" + S, "√" + (2 * S), sr(m) + " + " + sr(n), two(P), String(2 * S)],
        e: why + "The two roots are " + sr(m) + " + " + sr(n) + " and " + sr(m) + " − " + sr(n) + ", and their sum is " + two(m) + "."
      };
      if (v === 1) return {
        q: "What is the value of " + A + " − " + Bm + "?",
        ans: two(n), wrong: [two(m), "2√" + S, "√" + (2 * S), sr(m) + " − " + sr(n), two(P), "4√" + P, "0"],
        e: why + "The two roots are " + sr(m) + " + " + sr(n) + " and " + sr(m) + " − " + sr(n) + " (positive, since " + m + " > " + n + "), and their difference is " + two(n) + "."
      };
      var den = m - n, wrap = function (s) { return den === 1 ? s : "(" + s + ")/" + den; };
      return {
        q: "What is the value of 1/" + Bm + "?",
        ans: wrap(sr(m) + " + " + sr(n)),
        wrong: [wrap(sr(m) + " − " + sr(n)), den === 1 ? "(" + sr(m) + " + " + sr(n) + ")/2" : sr(m) + " + " + sr(n), "(" + sr(m) + " + " + sr(n) + ")/" + S, sr(m) + " − " + sr(n), "(" + sr(m) + " + " + sr(n) + ")/" + (m + n + 1)],
        e: why + "So the expression is 1/(" + sr(m) + " − " + sr(n) + "). Multiply top and bottom by " + sr(m) + " + " + sr(n) + ": the denominator becomes " + m + " − " + n + " = " + den + ", giving " + wrap(sr(m) + " + " + sr(n)) + "."
      };
    }
  });

  G.gen({
    id: "al.ex.expeq", s: "Quant", t: "Exponents & Surds", x: "GC", d: 2, k: "Exponential equation",
    make: function () {
      var B = G.pick([2, 2, 3, 3, 5]), top = B === 2 ? 5 : B === 3 ? 4 : 3, ms = G.sample([0, 1, 2, 3, 4, 5].slice(0, top + 1), 2), m = Math.min(ms[0], ms[1]), n = Math.max(ms[0], ms[1]), j = G.ri(0, 1);
      var C = Math.pow(B, j) * (Math.pow(B, m) + Math.pow(B, n)), D = Math.pow(B, m + n + j);
      var lead = j ? B + "^(2x+1)" : G.pick([B * B + "^x", B + "^(2x)"]);
      var eq = lead + " − " + G.n(C) + " × " + B + "^x + " + G.n(D) + " = 0";
      var base = "Let y = " + B + "^x. The equation becomes " + (j ? B : "") + "y² − " + G.n(C) + "y + " + G.n(D) + " = 0" + (j ? ", or y² − " + (C / B) + "y + " + G.n(D / B) + " = 0" : "") + ", so y = " + Math.pow(B, m) + " or y = " + Math.pow(B, n) + ". These are " + pw(B, m === 1 ? 1 : m).replace(/^(\d+)$/, m === 1 ? "$1¹" : "$1") + " and " + pw(B, n).replace(/^(\d+)$/, n === 1 ? "$1¹" : "$1") + ", so x = " + m + " or x = " + n + ". ";
      if (G.ri(0, 1)) return {
        q: "What is the sum of all real values of x that satisfy " + eq + "?",
        ans: String(m + n), wrong: W(m + n, [Math.pow(B, m) + Math.pow(B, n), m * n, m + n + j, n, C / Math.pow(B, j) - 1], 0),
        e: base + "Their sum is " + (m + n) + ". Shortcut: the product of the two values of y is " + pw(B, m + n) + ", and the exponents add."
      };
      return {
        q: "What is the difference between the two real values of x that satisfy " + eq + "?",
        ans: String(n - m), wrong: W(n - m, [Math.pow(B, n) - Math.pow(B, m), m + n, n, n - m + j], 0),
        e: base + "They differ by " + (n - m) + ". The difference of the y values, " + (Math.pow(B, n) - Math.pow(B, m)) + ", is not what is asked."
      };
    }
  });

  G.gen({
    id: "al.ex.poly", s: "Quant", t: "Exponents & Surds", x: "GC", d: 3, k: "Surds",
    make: function () {
      var p = G.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]), q = G.pick([2, 3, 5, 6, 7, 8, 10, 11, 12, 13]), sg = G.pick([1, -1]), r = p * p - q;
      var u = G.ri(-4, 4), v = G.ri(-4, 4), s = G.ri(-9, 15), quartic = G.ri(0, 1), poly, quot, cons;
      if (!s) return this.make();
      if (quartic) { cons = r * v + s; poly = expr([[1, "x⁴"], [u - 2 * p, "x³"], [v - 2 * p * u + r, "x²"], [r * u - 2 * p * v, "x"], [cons, ""]]); quot = "(" + expr([[1, "x²"], [u, "x"], [v, ""]]) + ")"; }
      else { if (!u) return this.make(); cons = r * u + s; poly = expr([[1, "x³"], [u - 2 * p, "x²"], [r - 2 * p * u, "x"], [cons, ""]]); quot = "(" + expr([[1, "x"], [u, ""]]) + ")"; }
      var xs = mn(p) + (sg > 0 ? " + √" : " − √") + q, qd = expr([[1, "x²"], [-2 * p, "x"], [r, ""]]);
      return {
        q: "If x = " + xs + ", what is the value of " + poly + "?",
        ans: mn(s),
        wrong: [mn(cons), mn(-s), mn(s) + " + " + (2 * Math.abs(p)) + "√" + q, mn(s + r), mn(s) + " − √" + q, mn(s + 1), mn(s - 1), mn(s + 2)],
        e: "Do not substitute the surd. From x " + (p < 0 ? "+ " : "− ") + Math.abs(p) + " = " + (sg > 0 ? "" : "−") + "√" + q + ", squaring gives " + qd + " = 0. Divide the given polynomial by this quadratic: " + poly + " = (" + qd + ")" + quot + " " + (s < 0 ? "− " : "+ ") + Math.abs(s) + ". The first bracket is 0, so the value is " + mn(s) + "."
      };
    }
  });

  G.gen({
    id: "al.ex.telescope", s: "Quant", t: "Exponents & Surds", x: "GC", d: 2, k: "Rationalising",
    make: function () {
      var f = G.ri(1, 6), l = G.ri(f + 2, 16), d = G.ri(1, 5), a = f * f, L = l * l, T = (L - a) / d;
      if (!G.isInt(T) || T < 5 || T > 70) return this.make();
      var term = function (x) { return "1/(√" + x + " + √" + (x + d) + ")"; };
      return {
        q: "What is the value of " + term(a) + " + " + term(a + d) + " + " + term(a + 2 * d) + " + … + " + term(L - d) + "?",
        ans: fr(l - f, d),
        wrong: [d > 1 ? String(l - f) : fr(l - f, 2), fr(l + f, d), String(T), fr(l - f, 2 * d), fr(l - f - 1, d), fr(l - f + 1, d), fr(l, d)],
        e: "Rationalise each term: 1/(√p + √q) = (√q − √p)/(q − p), and here q − p = " + d + " every time. The sum becomes " + (d > 1 ? "(1/" + d + ") × " : "") + "[(√" + (a + d) + " − √" + a + ") + (√" + (a + 2 * d) + " − √" + (a + d) + ") + … + (√" + L + " − √" + (L - d) + ")]. Everything cancels except √" + L + " − √" + a + " = " + l + " − " + f + " = " + (l - f) + (d > 1 ? ", so the value is " + fr(l - f, d) + ". Forgetting the division by " + d + " is the usual slip." : ".")
      };
    }
  });

  G.gen({
    id: "al.ex.abc", s: "Quant", t: "Exponents & Surds", x: "GC", d: 3, k: "Equal powers",
    make: function () {
      var pq = G.sample([2, 3, 5, 7], 2), p = pq[0], q = pq[1], i = G.ri(1, 3), j = G.ri(1, 3), N = Math.pow(p, i) * Math.pow(q, j);
      if (N > 6000) return this.make();
      var good = expr([[j, "x"], [i, "y"]]), bad = expr([[i, "x"], [j, "y"]]);
      return {
        q: "If " + p + "^x = " + q + "^y = " + G.n(N) + "^z, where x, y and z are non-zero real numbers, then z equals",
        ans: "xy/(" + good + ")",
        wrong: ["xy/(" + bad + ")", "(" + good + ")/xy", "(" + bad + ")/xy", "xy/(x + y)", "(x + y)/xy", "(x + y)/" + (i + j), bad, "xy/" + (i + j)],
        e: "Let each power equal k. Then " + p + " = k^(1/x), " + q + " = k^(1/y) and " + G.n(N) + " = k^(1/z). Since " + G.n(N) + " = " + pw(p, i) + " × " + pw(q, j) + ", comparing exponents of k gives 1/z = " + i + "/x + " + j + "/y = (" + expr([[i, "y"], [j, "x"]]) + ")/xy. So z = xy/(" + good + "). Note which coefficient goes with which letter: the " + i + " from " + pw(p, i) + " ends up multiplying y."
      };
    }
  });

  G.gen({
    id: "al.ex.power1", s: "Quant", t: "Exponents & Surds", x: "GC", d: 3, k: "Power equal to 1",
    make: function () {
      var type = G.ri(0, 2), m = G.ri(-5, 6), n2 = type === 0 ? m + 3 : type === 1 ? m + 1 : m + G.pick([2, 4, 5]), add = type === 1 ? -1 : 1;
      var bS = m + n2, bP = m * n2 + add, es = G.sample([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8], 2), eS = es[0] + es[1], eP = es[0] * es[1];
      var A = [], Bq = [], Cq = [], rej = [], all = [];
      for (var x = -60; x <= 60; x++) {
        var bs = x * x - bS * x + bP, ex = x * x - eS * x + eP;
        if (bs === 0 && ex <= 0) { if (ex === 0) return this.make(); continue; }
        if (ex === 0) A.push(x);
        if (bs === 1) Bq.push(x);
        if (bs === -1) { if (ex % 2 === 0) Cq.push(x); else rej.push(x); }
        if (ex === 0 || bs === 1 || (bs === -1 && ex % 2 === 0)) all.push(x);
      }
      if (all.length < 3 || (!Cq.length && !rej.length && G.ri(0, 2))) return this.make();
      var ls = function (a) { return a.length ? "x = " + a.map(mn).join(", ") : "no integer x"; };
      var eq = "(" + quad(1, -bS, bP) + ")^(" + quad(1, -eS, eP) + ") = 1";
      var why = "A power equals 1 in three ways. Exponent 0 with a non-zero base: " + ls(A) + ". Base 1: " + ls(Bq) + ". Base −1 with an even exponent: " + ls(Cq) + (rej.length ? " (" + ls(rej) + " also gives base −1, but the exponent is odd there, so the power is −1)" : "") + ". The distinct values are " + all.map(mn).join(", ") + ". ";
      var sum = all.reduce(function (p, q) { return p + q; }, 0);
      if (G.ri(0, 1)) return {
        q: "How many integers x satisfy " + eq + "?",
        ans: String(all.length), wrong: W(all.length, [A.length, A.length + Bq.length, all.length + rej.length, A.length + Bq.length + Cq.length, 2], 1),
        e: why + "That is " + all.length + " integers. Stopping at 'exponent = 0' misses the other cases."
      };
      return {
        q: "What is the sum of all integers x that satisfy " + eq + "?",
        ans: mn(sum), wrong: W(sum, [eS, eS + bS, sum + rej.reduce(function (p, q) { return p + q; }, 0), bS, sum - (Cq[0] || 1), 2 * sum].filter(function (z) { return z !== sum; })),
        e: why + "Their sum is " + mn(sum) + "."
      };
    }
  });

  /* ======================= SEQUENCES & SERIES ======================= */

  function ord(n) { var t = n % 100, u = n % 10; return n + (t >= 11 && t <= 13 ? "th" : u === 1 ? "st" : u === 2 ? "nd" : u === 3 ? "rd" : "th"); }

  G.gen({
    id: "al.ss.common", s: "Quant", t: "Sequences & Series", x: "GC", d: 2, k: "Arithmetic progression",
    make: function () {
      var a1 = G.ri(1, 9), d1 = G.ri(3, 9), a2 = G.ri(1, 12), d2 = G.ri(3, 11), n1 = G.ri(40, 130), n2 = G.ri(40, 130);
      if (d1 === d2 || a1 === a2) return this.make();
      var L1 = a1 + (n1 - 1) * d1, L2 = a2 + (n2 - 1) * d2, com = [], lim = Math.min(L1, L2), L = G.lcm(d1, d2);
      for (var v = a1; v <= lim; v += d1) if (v >= a2 && (v - a2) % d2 === 0) com.push(v);
      var cnt = com.length;
      if (cnt < 3) return this.make();
      var show = function (a, d, l) { return a + ", " + (a + d) + ", " + (a + 2 * d) + ", …, " + G.n(l); };
      var stem = "the two arithmetic progressions " + show(a1, d1, L1) + " and " + show(a2, d2, L2);
      var base = "The first number in both lists is " + com[0] + ". Common terms then recur every LCM(" + d1 + ", " + d2 + ") = " + L + ". They must not exceed the smaller last term, " + G.n(lim) + ", so the last common term is " + G.n(com[cnt - 1]) + ". Count = (" + G.n(com[cnt - 1]) + " − " + com[0] + ") ÷ " + L + " + 1 = " + cnt + ". ";
      if (G.ri(0, 2)) return {
        q: "How many numbers are common to " + stem + "?",
        ans: String(cnt), wrong: W(cnt, [cnt + 1, cnt - 1, Math.floor(lim / L), Math.floor(Math.max(L1, L2) / L), cnt + 2], 1),
        e: base + "Using the larger last term, or dividing without locating the first common term, gives a wrong count."
      };
      var sum = cnt * (com[0] + com[cnt - 1]) / 2;
      return {
        q: "What is the sum of all the numbers that are common to " + stem + "?",
        ans: G.n(sum), wrong: [(cnt + 1) * (com[0] + com[cnt - 1]) / 2, sum + com[cnt - 1] + L, sum - com[0], cnt * com[cnt - 1], sum + L, sum - L].filter(function (z) { return G.isInt(z) && z !== sum; }).map(G.n),
        e: base + "Sum = " + cnt + " × (" + com[0] + " + " + G.n(com[cnt - 1]) + ") ÷ 2 = " + G.n(sum) + "."
      };
    }
  });

  G.gen({
    id: "al.ss.snform", s: "Quant", t: "Sequences & Series", x: "GC", d: 2, k: "Sum of n terms",
    make: function () {
      var A = G.ri(1, 6), B = G.pick([-9, -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
      var S = function (n) { return A * n * n + B * n; }, form = expr([[A, "n²"], [B, "n"]]);
      if (G.ri(0, 1)) {
        var k = G.ri(8, 45), T = S(k) - S(k - 1);
        return {
          q: "The sum of the first n terms of a sequence is " + form + " for every positive integer n. For which value of k is the kth term equal to " + T + "?",
          ans: String(k), wrong: W(k, [k + 1, k - 1, Math.round(T / (2 * A)), Math.round(Math.sqrt(T / A)), Math.round((T - B) / A)], 2),
          e: "The kth term is S(k) − S(k − 1) = " + expr([[2 * A, "k"], [B - A, ""]]) + ". Setting this equal to " + T + " gives k = " + k + ". Solving " + form + " = " + T + " instead treats the sum as the term."
        };
      }
      var m = G.ri(5, 20), n = m + G.ri(4, 15), ans = S(n) - S(m - 1);
      return {
        q: "The sum of the first n terms of a sequence is " + form + " for every positive integer n. What is the sum of the terms from the " + ord(m) + " to the " + ord(n) + ", both included?",
        ans: G.n(ans), wrong: [S(n) - S(m), S(n), S(n - 1) - S(m - 1), S(n - m + 1), S(n - m), ans + 2 * A].filter(function (z) { return z !== ans; }).map(mn),
        e: "The required sum is S(" + n + ") − S(" + (m - 1) + "), because the first " + (m - 1) + " terms are the ones left out. S(" + n + ") = " + G.n(S(n)) + " and S(" + (m - 1) + ") = " + mn(S(m - 1)) + ", so the answer is " + G.n(ans) + ". Subtracting S(" + m + ") drops the " + ord(m) + " term by mistake."
      };
    }
  });

  G.gen({
    id: "al.ss.maxsum", s: "Quant", t: "Sequences & Series", x: "GC", d: 3, k: "Arithmetic progression",
    make: function () {
      var a = G.ri(30, 150), d = -G.ri(2, 9), p = G.ri(2, 8), q = p + G.ri(2, 8);
      var t = function (n) { return a + (n - 1) * d; }, S = function (n) { return n * (2 * a + (n - 1) * d) / 2; };
      if (t(q) <= 0) return this.make();
      var n0 = 1, n1 = 0;
      for (var n = 1; n <= 400; n++) { if (S(n) > S(n0)) n0 = n; if (!n1 && S(n) < 0) n1 = n; }
      var stem = "In an arithmetic progression, the " + ord(p) + " term is " + t(p) + " and the " + ord(q) + " term is " + t(q) + ". ";
      var base = "The common difference is (" + t(q) + " − " + t(p) + ") ÷ " + (q - p) + " = " + mn(d) + ", so the first term is " + a + ". ";
      if (G.ri(0, 1)) return {
        q: stem + "What is the greatest possible value of the sum of the first n terms?",
        ans: G.n(S(n0)), wrong: [S(n0 - 1), S(n0 + 1), S(n0 + 2), S(n0 - 2), a * n0, S(n0) + a, S(n0) - d].filter(function (z) { return z !== S(n0) && z > 0; }).map(G.n),
        e: base + "The sum grows only while the terms are positive. The " + ord(n0) + " term is " + t(n0) + " and the " + ord(n0 + 1) + " is " + mn(t(n0 + 1)) + ", so stop at n = " + n0 + ". The sum is " + n0 + " × (" + a + " + " + t(n0) + ") ÷ 2 = " + G.n(S(n0)) + "."
      };
      return {
        q: stem + "What is the smallest n for which the sum of the first n terms is negative?",
        ans: String(n1), wrong: W(n1, [n1 - 1, n1 + 1, n0 + 1, n0 + 2, 2 * n0, n1 - 2], 2),
        e: base + "The sum of n terms is (n/2)(" + (2 * a) + " − " + (-d) + "(n − 1)), which is negative when " + (-d) + "(n − 1) > " + (2 * a) + ", that is n − 1 > " + G.round(2 * a / -d, 2) + ". The smallest such n is " + n1 + ". The first negative term comes much earlier (the " + ord(n0 + 1) + (t(n0 + 1) === 0 ? " term is 0" : " term") + "), but the sum stays positive long after that."
      };
    }
  });

  G.gen({
    id: "al.ss.infgp", s: "Quant", t: "Sequences & Series", x: "GC", d: 2, k: "Geometric progression",
    make: function () {
      var rr = G.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [-1, 2], [-1, 3], [-2, 3], [1, 5], [2, 5], [3, 5], [-1, 4], [-3, 4]]), p = rr[0], q = rr[1], a = G.ri(1, 80);
      var S = a * q / (q - p), T = a * a * q * q / (q * q - p * p);
      if (!G.isInt(S) || !G.isInt(T)) return this.make();
      var v = G.ri(0, 2), stem = "The sum of an infinite geometric progression is " + G.n(S) + ", and the sum of the squares of its terms is " + G.n(T) + ". ";
      var base = "With first term a and ratio r: a/(1 − r) = " + G.n(S) + " and a²/(1 − r²) = " + G.n(T) + " (the squares form a GP with ratio r²). Dividing, a/(1 + r) = " + fr(T, S) + ". Dividing again, (1 − r)/(1 + r) = " + fr(T, S * S) + ", so r = " + fr(p, q) + " and a = " + a + ". ";
      if (v === 0) return { q: stem + "What is the common ratio?", ans: fr(p, q), wrong: [fr(T, S * S), fr(-p, q), fr(q - p, q), fr(p, q + p), fr(q, q + Math.abs(p)), fr(1, q + 1), fr(p, 2 * q)], e: base.trim() };
      if (v === 1) return { q: stem + "What is the first term?", ans: String(a), wrong: [fr(T, S), fr(S, 2), fr(a * (q - p), q), String(a * 2), fr(a * p, q), String(a + 1), String(a + 2)], e: base.trim() };
      return { q: stem + "What is the second term?", ans: fr(a * p, q), wrong: [String(a), fr(-a * p, q), fr(a * p * p, q * q), fr(T, S), fr(a * (q - p), q), fr(a * p + q, q), fr(a * p - q, q)], e: base + "The second term is ar = " + fr(a * p, q) + "." };
    }
  });

  G.gen({
    id: "al.ss.agp", s: "Quant", t: "Sequences & Series", x: "GC", d: 3, k: "Arithmetico-geometric series",
    make: function () {
      var k = G.pick([2, 3, 4, 5, 6]), a = G.ri(1, 7), d = G.ri(1, 7), num = a * k * (k - 1) + d * k, den = (k - 1) * (k - 1);
      return {
        q: "What is the sum to infinity of the series " + a + " + " + (a + d) + "/" + k + " + " + (a + 2 * d) + "/" + (k * k) + " + " + (a + 3 * d) + "/" + (k * k * k) + " + …, in which the numerators are in arithmetic progression and the denominators in geometric progression?",
        ans: fr(num, den),
        wrong: [fr(a * k * (k - 1) + d, den), fr(a * k, k - 1), fr(a * k + d * k, k - 1), fr(a * k * (k - 1) + d * k * k, den), fr(a * k + d, k - 1), fr(num + den, den), fr(num - den, den)],
        e: "Call the sum S. Then S/" + k + " = " + a + "/" + k + " + " + (a + d) + "/" + (k * k) + " + … Subtract: S − S/" + k + " = " + a + " + " + d + "/" + k + " + " + d + "/" + (k * k) + " + … = " + a + " + " + fr(d, k - 1) + " = " + fr(a * (k - 1) + d, k - 1) + ". So S = " + fr(k, k - 1) + " × " + fr(a * (k - 1) + d, k - 1) + " = " + fr(num, den) + "."
      };
    }
  });

  G.gen({
    id: "al.ss.telescope", s: "Quant", t: "Sequences & Series", x: "GC", d: 2, k: "Special series",
    make: function () {
      var a = G.ri(1, 9), d = G.ri(2, 6), n = G.ri(6, 30), L = a + n * d;
      var term = function (x) { return "1/(" + x + " × " + (x + d) + ")"; };
      return {
        q: "What is the value of " + term(a) + " + " + term(a + d) + " + " + term(a + 2 * d) + " + … + " + term(L - d) + "?",
        ans: fr(n, a * L),
        wrong: [fr(n * d, a * L), fr(n - 1, a * L), fr(n, a * (L - d)), fr(n + 1, a * L), fr(1, a * d), fr(n, a * L * d), fr(n, L)],
        e: "Each term splits as 1/(p(p + " + d + ")) = (1/" + d + ")(1/p − 1/(p + " + d + ")). Adding, everything in between cancels: (1/" + d + ")(1/" + a + " − 1/" + L + ") = (1/" + d + ") × " + fr(L - a, a * L) + " = " + fr(n, a * L) + ". Forgetting the factor 1/" + d + " gives " + fr(n * d, a * L) + "."
      };
    }
  });

  G.gen({
    id: "al.ss.groups", s: "Quant", t: "Sequences & Series", x: "GC", d: 3, k: "Grouped sequences",
    make: function () {
      var kind = G.ri(0, 2), oddSize = G.ri(0, 1), n = oddSize ? G.ri(6, 16) : G.ri(8, 26);
      var val = function (i) { return kind === 0 ? i : kind === 1 ? 2 * i - 1 : 2 * i; };
      var size = function (g) { return oddSize ? 2 * g - 1 : g; }, before = function (g) { return oddSize ? (g - 1) * (g - 1) : g * (g - 1) / 2; };
      var grp = function (g) { var a = []; for (var i = before(g) + 1; i <= before(g) + size(g); i++) a.push(val(i)); return a; };
      var sumG = function (g) { return grp(g).reduce(function (p, q) { return p + q; }, 0); };
      var show = [1, 2, 3].map(function (g) { return "(" + grp(g).join(", ") + ")"; }).join(", ") + (oddSize ? "" : ", (" + grp(4).join(", ") + ")") + ", …";
      var name = ["natural numbers", "odd natural numbers", "even natural numbers"][kind], G0 = grp(n), F = G0[0], Lst = G0[G0.length - 1], ans = sumG(n);
      return {
        q: "The " + name + " are written in groups as " + show + ", where the " + (oddSize ? "kth group has 2k − 1 numbers" : "kth group has k numbers") + ". What is the sum of the numbers in the " + ord(n) + " group?",
        ans: G.n(ans),
        wrong: [sumG(n - 1), sumG(n + 1), size(n) * F, size(n) * Lst, n * n * n, n * (F + Lst), ans + size(n), ans - size(n)].filter(function (z) { return z !== ans; }).map(G.n),
        e: "The groups before it hold " + (oddSize ? "1 + 3 + … + " + size(n - 1) + " = " + pw(n - 1, 2) : "1 + 2 + … + " + (n - 1)) + " = " + G.n(before(n)) + " numbers. So the " + ord(n) + " group starts with the " + ord(before(n) + 1) + " of the " + name + ", which is " + G.n(F) + ", and has " + size(n) + " numbers, ending at " + G.n(Lst) + ". Sum = " + size(n) + " × (" + G.n(F) + " + " + G.n(Lst) + ") ÷ 2 = " + G.n(ans) + "."
      };
    }
  });

  G.gen({
    id: "al.ss.apgp", s: "Quant", t: "Sequences & Series", x: "GC", d: 3, k: "AP and GP together",
    make: function () {
      var m, d, r, g, i1, i2, i3, d2, ok = false;
      for (var tries = 0; tries < 2000 && !ok; tries++) {
        m = G.ri(4, 24); d = G.ri(1, m - 1); r = G.pick([2, 3, 1.5, 2.5, 4]); g = G.ri(Math.max(1, m - d), m - d + 14);
        i1 = g - (m - d); i2 = g * r - m; i3 = g * r * r - (m + d); d2 = i1 - i3 - d;
        ok = G.isInt(i2) && G.isInt(i3) && i1 >= 1 && i2 >= 1 && i3 >= 1 && i3 <= 60 && !(i1 === i2 && i2 === i3) && (d2 <= 0 || d2 >= m);
      }
      if (!ok) return this.make();
      var A = m + i1, B = m + i3, C = m + i2, big = G.ri(0, 1), ans = big ? m + d : m - d;
      return {
        q: "Three positive numbers form an increasing arithmetic progression and their sum is " + (3 * m) + ". When " + i1 + ", " + i2 + " and " + i3 + " are added to the first, second and third numbers respectively, the results form a geometric progression. What is the " + (big ? "largest" : "smallest") + " of the three original numbers?",
        ans: String(ans), wrong: W(ans, [big ? m - d : m + d, m, big ? m + Math.abs(d2) : Math.abs(m - d2), g, big ? ans + 1 : ans - 1], 1),
        e: "The middle number is " + (3 * m) + " ÷ 3 = " + m + ", so the numbers are " + m + " − d, " + m + ", " + m + " + d. After the additions they are " + A + " − d, " + C + ", " + B + " + d, and a GP needs (" + A + " − d)(" + B + " + d) = " + pw(C, 2) + " = " + G.n(C * C) + ". This gives d = " + d + " or d = " + mn(d2) + ". The progression is increasing with positive terms, so 0 < d < " + m + " and d = " + d + ". The numbers are " + (m - d) + ", " + m + ", " + (m + d) + " (the GP is " + g + ", " + (g * r) + ", " + (g * r * r) + ")."
      };
    }
  });

  /* ======================= TIPS ======================= */

  G.tips("Number System", [
    "Remainder of aⁿ by a prime p: aᵖ⁻¹ leaves 1 (Fermat), so reduce n modulo p − 1 first.",
    "Highest power of a composite in n!: find the power of each prime, divide by its exponent in the composite, take the smallest.",
    "1/x + 1/y = 1/n becomes (x − n)(y − n) = n², so the count of positive solutions is the number of divisors of n²."
  ]);
  G.tips("Linear Equations", [
    "Three unknowns, two equations: the single prices are not fixed, but a combination of the two equations may give exactly what is asked.",
    "For ax + by = c with a, b coprime, find one solution, then x moves in steps of b and y in steps of a.",
    "Proportional coefficients mean no unique solution: check the constants to tell 'none' from 'infinitely many'."
  ]);
  G.tips("Quadratic Equations", [
    "If α is a root, use the equation itself to replace α² (and higher powers) by lower ones before simplifying.",
    "Integer roots with a parameter: write sum and product, eliminate the parameter, and factorise into (r − a)(s − b) = constant.",
    "Common root: subtract the two equations to get the root in terms of the unknown, then substitute back."
  ]);
  G.tips("Inequalities & Modulus", [
    "|x − a| + |x − b| is at least |a − b|, with equality everywhere between a and b; each step outside adds 2.",
    "A sum of modulus terms is smallest at one of its corner points: test only those.",
    "AM-GM gives the minimum only if the equality point lies in the allowed range; otherwise the minimum is at the end of the range."
  ]);
  G.tips("Functions", [
    "For a rule linking f(x) with f(1/x) or f(k − x), substitute the partner value to get a second equation and solve the pair.",
    "Iterated functions usually cycle: compute f, f², f³ until the start returns, then use the remainder of n.",
    "Max of min(lines) or min of max(lines) sits at a crossing of two lines, but always check the third line there."
  ]);
  G.tips("Logarithms", [
    "log₁₀ 5 = 1 − log₁₀ 2: use it whenever 5 appears and only log 2 and log 3 are given.",
    "1/log_b n = log_n b, so a sum of such reciprocals is one log of a product.",
    "For log_a x + k·logₓ a = s, put t = log_a x and solve a quadratic in t; the product of the solutions is a^s."
  ]);
  G.tips("Exponents & Surds", [
    "√(S ± 2√P) = √m ± √n where m + n = S and mn = P.",
    "If x = p ± √q, then x² − 2px + (p² − q) = 0: divide any polynomial in x by this instead of substituting.",
    "aᵇ = 1 has three cases: b = 0 (a ≠ 0), a = 1, and a = −1 with b even."
  ]);
  G.tips("Sequences & Series", [
    "nth term = S(n) − S(n − 1); the sum from the mth to the nth term is S(n) − S(m − 1).",
    "Terms common to two APs form an AP whose difference is the LCM of the two differences.",
    "For a + (a + d)r + (a + 2d)r² + …, subtract r times the series from itself to leave a plain GP."
  ]);
})();
