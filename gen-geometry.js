// Generators: Triangles, Circles, Mensuration, Coordinate Geometry, Permutations & Combinations,
// Probability, Set Theory, Statistics. Ids start with "gm.". Every answer is computed in code.
(function () {
  "use strict";
  var G = window.G;
  var ri = G.ri, pick = G.pick, N = G.n;

  /* ---------------- helpers ---------------- */
  function mn(x) { return x < 0 ? "−" + N(-x) : N(x); }
  function par(x) { return x < 0 ? "(" + mn(x) + ")" : mn(x); }
  function sub(v, x) { return x < 0 ? v + " + " + N(-x) : x === 0 ? v : v + " − " + N(x); }
  function dec(x) { return String(G.round(x, 6)); }
  function eqf(p, q) { var f = G.frac(p, q); return p + "/" + q + (f === p + "/" + q ? "" : " = " + f); }
  function sfrac(p, q) { if (q < 0) { p = -p; q = -q; } return p < 0 ? "−" + G.frac(-p, q) : G.frac(p, q); }
  function sqf(v) { var k = 1; for (var i = 2; i * i <= v; i++) while (v % (i * i) === 0) { v /= i * i; k *= i; } return [k, v]; }
  function isSq(v) { var r = Math.round(Math.sqrt(v)); return r * r === v; }
  // (p/q)√v in simplest form: surd(1, 1, 18) -> "3√2", surd(7, 3, 3) -> "7√3/3"
  function surd(p, q, v) {
    var s = sqf(v); p *= s[0]; v = s[1];
    var g = G.gcd(p, q) || 1; p /= g; q /= g;
    if (v === 1) return G.frac(p, q);
    return (p === 1 ? "" : p) + "√" + v + (q === 1 ? "" : "/" + q);
  }
  // wrong options near a surd answer; extra strings go first
  function sW(p, q, v, extra) {
    var s = sqf(v); p *= s[0]; v = s[1];
    var g = G.gcd(p, q) || 1; p /= g; q /= g;
    var out = (extra || []).slice();
    [[2 * p, q], [p, 2 * q], [p + q, q], [3 * p, q], [p + 2 * q, q], [3 * p, 2 * q]].forEach(function (c) { out.push(surd(c[0], c[1], v)); });
    if (v > 1) out.push(surd(p, q, 1));
    return out;
  }
  // (p/q)π
  function pif(p, q) { q = q || 1; var g = G.gcd(p, q) || 1; p /= g; q /= g; return (p === 1 ? "" : N(p)) + "π" + (q === 1 ? "" : "/" + q); }
  // p√v π
  function pisurd(p, v) { var s = sqf(v); p *= s[0]; v = s[1]; return v === 1 ? pif(p, 1) : (p === 1 ? "" : N(p)) + "√" + v + " π"; }
  // numeric wrong options with fallbacks
  function nw(ans, cands, fmt) {
    fmt = fmt || N; var out = [], int = G.isInt(ans);
    function push(v) { if (typeof v !== "number" || !isFinite(v)) return; if (int) v = Math.round(v); if (v <= 0) return; out.push(fmt(G.round(v, 2))); }
    cands.forEach(push);
    var st = Math.max(1, Math.round(Math.abs(ans) / 10));
    [ans + st, ans - st, ans + 2 * st, ans * 2, ans + 3 * st, ans + 4 * st].forEach(push);
    return out;
  }
  // integer wrong options that may be negative
  function iw(ans, cands) {
    var out = cands.map(function (v) { return mn(Math.round(v)); });
    [ans + 1, ans - 1, ans + 2, ans - 2, ans + 5].forEach(function (v) { out.push(mn(v)); });
    return out;
  }
  // fraction wrong options from [p, q] pairs, with fallbacks; prob = keep strictly between 0 and 1
  function fw(p, q, pairs, prob) {
    var out = [];
    function push(x) { var u = x[0], v = x[1]; if (!G.isInt(u) || !G.isInt(v) || v <= 0 || u <= 0) return; if (prob && u >= v) return; out.push(G.frac(Math.round(u), Math.round(v))); }
    pairs.forEach(push);
    var g = G.gcd(p, q) || 1; p /= g; q /= g;
    [[p + 1, q], [p - 1, q], [q - p, q], [p, q + 1], [p + 2, q], [2 * p, q], [p, 2 * q], [p, q + 2], [p + 1, q + 3]].forEach(push);
    return out;
  }
  // "6π − 9√3" from [[6, "π"], [-9, "√3"]]
  function ex(ts) {
    var s = "";
    ts.forEach(function (t) {
      var c = t[0], y = t[1]; if (!c) return;
      var a = Math.abs(c), body = (a === 1 && y ? "" : N(a)) + y;
      s += s ? (c < 0 ? " − " : " + ") + body : (c < 0 ? "−" : "") + body;
    });
    return s;
  }
  // line ax + by = c as text
  function lin(a, b, c, keep) {
    if (!keep) { var g = G.gcd(G.gcd(a, b), c) || 1; a /= g; b /= g; c /= g; }
    if (a < 0 || (a === 0 && b < 0)) { a = -a; b = -b; c = -c; }
    var s = "";
    if (a !== 0) s += (a === 1 ? "" : a) + "x";
    if (b !== 0) { var ab = Math.abs(b); s += (s ? (b < 0 ? " − " : " + ") : (b < 0 ? "−" : "")) + (ab === 1 ? "" : ab) + "y"; }
    return s + " = " + mn(c);
  }
  function pt(x, y) { return "(" + mn(x) + ", " + mn(y) + ")"; }
  function T(id, t, x, d, make) { G.gen({ id: "gm." + id, s: "Quant", t: t, x: x, d: d, make: make }); }
  function must(cond, id) { if (!cond) throw new Error("internal check failed in " + id); }

  /* ================= TRIANGLES ================= */
  var TRI = "Triangles";

  T("tri.similar", TRI, "C", 2, function () {
    var m = ri(1, 5), q = ri(1, 5); if (G.gcd(m, q) !== 1) return this.make();
    var k = ri(1, 6), t = m + q, small = k * m * m, big = k * t * t, trap = big - small;
    var rt = pick([0, 1]) ? "AD : DB = " + m + " : " + q : "AD : AB = " + m + " : " + t;
    var kind = ri(0, 2), giv, ask, ans, cands;
    if (kind === 0) { giv = "quadrilateral DBCE is " + N(trap); ask = "triangle ADE"; ans = small; cands = [trap * m / q, trap * m * m / (q * q), trap * m / t, big]; }
    else if (kind === 1) { giv = "triangle ADE is " + N(small); ask = "quadrilateral DBCE"; ans = trap; cands = [small * q / m, small * q * q / (m * m), big, small * t / m]; }
    else { giv = "triangle ABC is " + N(big); ask = "quadrilateral DBCE"; ans = trap; cands = [big * q / t, big * q * q / (t * t), small, big * m / t]; }
    return {
      q: "In triangle ABC, D lies on AB and E lies on AC so that DE is parallel to BC, and " + rt + ". The area of " + giv + " sq cm. What is the area of " + ask + " (in sq cm)?",
      ans: N(ans), wrong: nw(ans, cands),
      e: "Triangles ADE and ABC are similar with sides in the ratio AD : AB = " + m + " : " + t + ", so their areas are in the ratio " + m * m + " : " + t * t + ". Hence ADE : DBCE : ABC = " + m * m + " : " + (t * t - m * m) + " : " + t * t + ", and one part is " + k + " sq cm. The area of " + ask + " is " + N(ans) + " sq cm. The trap is to use the ratio of the sides instead of the ratio of their squares."
    };
  });

  var BIS = [];
  (function () {
    for (var a = 4; a <= 36; a++) for (var b = 3; b <= 36; b++) for (var c = 3; c < b; c++) {
      if (a >= b + c || b >= a + c) continue;
      if ((a * c) % (b + c)) continue;
      var bd = a * c / (b + c), dc = a - bd, ad2 = b * c - bd * dc;
      if (sqf(ad2)[1] > 15) continue;
      BIS.push([a, b, c, bd, dc, ad2]);
    }
  })();
  T("tri.bisector", TRI, "C", 3, function () {
    var z = pick(BIS), a = z[0], b = z[1], c = z[2], bd = z[3], dc = z[4], ad2 = z[5];
    return {
      q: "In triangle ABC, AB = " + c + " cm, AC = " + b + " cm and BC = " + a + " cm. The bisector of angle A meets BC at D. What is the length of AD (in cm)?",
      ans: surd(1, 1, ad2),
      wrong: sW(1, 1, ad2, [surd(1, 1, b * c), surd(1, 2, 2 * b * b + 2 * c * c - a * a), surd(1, 1, ad2 + bd * dc - bd)]),
      e: "The bisector divides BC in the ratio AB : AC = " + G.ratio(c, b) + ", so BD = " + bd + " and DC = " + dc + ". The bisector length satisfies AD² = AB × AC − BD × DC = " + b * c + " − " + bd * dc + " = " + ad2 + ", so AD = " + surd(1, 1, ad2) + " cm. Stopping at √(AB × AC) = " + surd(1, 1, b * c) + " is the common slip."
    };
  });

  var MED = [];
  (function () {
    for (var a = 4; a <= 40; a += 2) for (var b = 4; b <= 32; b++) for (var c = 3; c < b; c++) {
      if (a >= b + c || b >= a + c) continue;
      var m2 = (2 * b * b + 2 * c * c - a * a) / 4;
      if (G.isInt(m2) && isSq(m2) && b * b + c * c !== a * a) MED.push([a, b, c, Math.round(Math.sqrt(m2))]);
    }
  })();
  T("tri.median", TRI, "C", 2, function () {
    var z = pick(MED), a = z[0], b = z[1], c = z[2], m = z[3];
    var ap = "By Apollonius' theorem, AB² + AC² = 2(AD² + BD²), where BD is half of BC. ";
    if (pick([0, 1, 1])) return {
      q: "In triangle ABC, AB = " + c + " cm and AC = " + b + " cm. D is the midpoint of BC and AD = " + m + " cm. What is the length of BC (in cm)?",
      ans: N(a), wrong: nw(a, [a / 2, 2 * m, Math.sqrt(b * b + c * c), Math.sqrt(b * b + c * c - m * m), a + 2]),
      e: ap + "So " + c * c + " + " + b * b + " = 2(" + m * m + " + BD²), which gives BD² = " + a * a / 4 + " and BD = " + a / 2 + ". Hence BC = " + a + " cm. The trap is to stop at BD = " + a / 2 + "."
    };
    return {
      q: "The sides of triangle ABC are AB = " + c + " cm, AC = " + b + " cm and BC = " + a + " cm. What is the length (in cm) of the median from A to BC?",
      ans: N(m), wrong: nw(m, [2 * m, (b + c) / 2, a / 2, Math.sqrt((b * b + c * c) / 2), m + 2]),
      e: ap + "Here BD = " + a / 2 + ", so " + c * c + " + " + b * b + " = 2(AD² + " + a * a / 4 + "). This gives AD² = " + m * m + " and AD = " + m + " cm."
    };
  });

  var HER = [];
  (function () {
    for (var a = 4; a <= 30; a++) for (var b = a; b <= 36; b++) for (var c = b; c <= 40; c++) {
      if (a + b <= c || a * a + b * b === c * c || a === c) continue;
      var v = (a + b + c) * (-a + b + c) * (a - b + c) * (a + b - c);
      if (v % 16 || !isSq(v / 16)) continue;
      HER.push([a, b, c, Math.round(Math.sqrt(v / 16))]);
    }
  })();
  T("tri.inradius", TRI, "C", 2, function () {
    var z = pick(HER), a = z[0], b = z[1], c = z[2], A = z[3], P = a + b + c, kind = ri(0, 2);
    var base = "The sides of a triangle are " + a + " cm, " + b + " cm and " + c + " cm. ";
    var her = "The semi-perimeter is s = " + N(P / 2) + ". By Heron's formula the area is √(" + N(P / 2) + " × " + N(P / 2 - a) + " × " + N(P / 2 - b) + " × " + N(P / 2 - c) + ") = " + A + " sq cm. ";
    var p, q, qq, ee, wr;
    if (kind === 0) { p = 2 * A; q = P; qq = "What is the radius (in cm) of its inscribed circle?"; ee = "Inradius = area ÷ s = " + G.frac(p, q) + " cm. Dividing by the full perimeter instead of s is the usual slip."; wr = [[A, P], [a * b * c, 4 * A], [4 * A, P], [2 * A, c]]; }
    else if (kind === 1) { p = a * b * c; q = 4 * A; qq = "What is the radius (in cm) of its circumscribed circle?"; ee = "Circumradius = abc ÷ (4 × area) = " + a * b * c + " ÷ " + 4 * A + " = " + G.frac(p, q) + " cm."; wr = [[a * b * c, 2 * A], [c, 2], [a * b * c, 8 * A], [2 * A, P]]; }
    else { p = 2 * A; q = c; qq = "What is the length (in cm) of the altitude drawn to the longest side?"; ee = "Altitude to the side of " + c + " cm = 2 × area ÷ " + c + " = " + G.frac(p, q) + " cm."; wr = [[A, c], [2 * A, b], [2 * A, a], [2 * A, P]]; }
    var g = G.gcd(p, q); if (q / g > 8) return this.make();
    return { q: base + qq, ans: G.frac(p, q), wrong: fw(p, q, wr), e: her + ee };
  });

  T("tri.count", TRI, "C", 3, function () {
    var kind = ri(0, 3), a, b, c, cnt, parts, P, L;
    if (kind <= 1) {
      P = ri(13, 40); var scal = kind === 1, all = 0, sc = 0, deg = 0; parts = [];
      for (c = 1; c < P; c++) {
        var here = 0;
        for (a = 1; a <= c; a++) { b = P - c - a; if (b < a || b > c) continue; if (a + b >= c) deg++; if (a + b > c) { all++; if (a < b && b < c) { sc++; if (scal) here++; } if (!scal) here++; } }
        if (here) parts.push("longest side " + c + ": " + here);
      }
      cnt = scal ? sc : all; if (cnt < 3) return this.make();
      return {
        q: scal ? "How many different triangles have sides of integer lengths (in cm), all three sides of different lengths, and a perimeter of " + P + " cm?" : "How many different (non-congruent) triangles have sides of integer lengths (in cm) and a perimeter of " + P + " cm?",
        ans: N(cnt), wrong: nw(cnt, [scal ? all : sc, deg, cnt + 1, cnt - 1, cnt + 2]),
        e: "Let the sides be a ≤ b ≤ c. The longest side must be less than half the perimeter (c < " + N(P / 2) + ") and at least a third of it. Count the pairs (a, b) with a + b = " + P + " − c" + (scal ? " and a < b < c" : "") + " for each c: " + parts.join("; ") + ". Total = " + cnt + ". The trap is to count degenerate cases where a + b = c" + (scal ? " or triangles with two equal sides." : ".")
      };
    }
    if (kind === 2) {
      a = ri(4, 12); b = a + ri(1, 8); var ob = 0, lo = 0, hi = 0, tot = 0;
      for (c = b - a + 1; c <= a + b - 1; c++) { tot++; if (c > b && c * c > a * a + b * b) { ob++; hi++; } else if (c <= b && b * b > a * a + c * c) { ob++; lo++; } }
      if (ob === tot) return this.make();
      return {
        q: "Two sides of a triangle are " + a + " cm and " + b + " cm long. The length of the third side is a whole number of cm. For how many values of the third side is the triangle obtuse-angled?",
        ans: N(ob), wrong: nw(ob, [tot, tot - ob, hi, lo, ob + 1, ob - 1]),
        e: "The third side c runs from " + (b - a + 1) + " to " + (a + b - 1) + ", " + tot + " values. If c is the longest side the triangle is obtuse when c² > " + a + "² + " + b + "² = " + (a * a + b * b) + ": " + hi + " values. If " + b + " is the longest side it is obtuse when c² < " + b + "² − " + a + "² = " + (b * b - a * a) + ": " + lo + " values. Total = " + ob + ". Forgetting the second case is the usual error."
      };
    }
    L = ri(7, 24); cnt = 0; var incl = 0;
    for (a = 1; a <= L; a++) for (b = a; b <= L; b++) { if (a + b > L) cnt++; if (a + b >= L) incl++; }
    return {
      q: "How many different triangles with sides of integer lengths (in cm) have a longest side of exactly " + L + " cm?",
      ans: N(cnt), wrong: nw(cnt, [incl, L * (L + 1) / 2, cnt - Math.floor(L / 2), L * L / 4 + (L % 2 ? 0 : 1) * L, cnt + 1]),
      e: "Let the other sides be a ≤ b ≤ " + L + " with a + b > " + L + ". For b = " + L + " there are " + L + " values of a, for b = " + (L - 1) + " there are " + (L - 2) + ", and so on, dropping by 2 each time. The sum is " + cnt + (L % 2 ? " = ((" + L + " + 1)/2)²." : " = (" + L + "/2)(" + L + "/2 + 1).")
    };
  });

  T("tri.altitude", TRI, "C", 2, function () {
    var z = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = ri(1, 4), a = z[0], b = z[1], c = z[2];
    if (k * c * c > 700) return this.make();
    var p = k * a * a, q = k * b * b, h = k * a * b, l1 = k * a * c, l2 = k * b * c, hyp = k * c * c, kind = ri(0, 3);
    var sw = pick([0, 1]), ps = sw ? q : p, sr = sw ? p : q;
    var asks = ["the area of triangle PQR (in sq cm)", "the perimeter of triangle PQR (in cm)", "the length of the shorter of the sides PQ and QR (in cm)", "the length of QS (in cm)"];
    var ans = [hyp * h / 2, l1 + l2 + hyp, l1, h][kind];
    var cands = [[hyp * h, p * q / 2, l1 * l2, h * h / 2], [l1 + l2 + h, hyp + 2 * h, 2 * hyp, l1 + l2], [h, l2, p, Math.sqrt(p * q + q * q)], [(p + q) / 2, l1, p * q / (p + q), Math.abs(q - p)]][kind];
    return {
      q: "In triangle PQR, the angle at Q is 90°. The perpendicular from Q meets PR at S, with PS = " + ps + " cm and SR = " + sr + " cm. What is " + asks[kind] + "?",
      ans: N(ans), wrong: nw(ans, cands),
      e: "The altitude to the hypotenuse satisfies QS² = PS × SR = " + N(p * q) + ", so QS = " + h + ". Also PR = " + hyp + ", and each leg squared equals its adjacent segment times PR: the legs are √(" + p + " × " + hyp + ") = " + l1 + " and √(" + q + " × " + hyp + ") = " + l2 + ". So the answer is " + N(ans) + "."
    };
  });

  T("tri.cevian", TRI, "C", 3, function () {
    var m = ri(1, 4), n = ri(1, 4), p = ri(1, 4), q = ri(1, 4);
    if (G.gcd(m, n) !== 1 || G.gcd(p, q) !== 1) return this.make();
    var base = "In triangle ABC, D is a point on BC with BD : DC = " + m + " : " + n + ", and E is a point on AD with AE : ED = " + p + " : " + q + ". ";
    var kind = ri(0, 3);
    if (kind <= 1) {
      var u = m * p, v = (m + n) * q, ans = G.ratio(u, v);
      return {
        q: base + "BE is extended to meet AC at F. What is AF : FC?",
        ans: ans, wrong: [G.ratio(m * p, n * q), G.ratio(p * (m + n), q * m), G.ratio(p, q), G.ratio(m * p, (m + n) * (p + q)), G.ratio(n * p, (m + n) * q), G.ratio(v, u), G.ratio(u + 1, v), G.ratio(u, v + 1)],
        e: "Compare areas with the common base BE. AF : FC = area ABE : area CBE. Let area ABC = " + (m + n) * (p + q) + " units. Then ABD = " + m * (p + q) + ", so ABE = " + m * p + " (E divides AD as " + p + " : " + q + "). E is at " + q + "/" + (p + q) + " of A's height above BC, so CBE = " + (m + n) * q + ". Hence AF : FC = " + m * p + " : " + (m + n) * q + (G.gcd(u, v) > 1 ? " = " + ans : "") + ". Multiplying the two given ratios directly is the trap."
      };
    }
    var k = ri(1, 5), S = k * (m + n) * (p + q), abe = k * m * p, bec = k * (m + n) * q, a2 = kind === 2 ? abe : bec;
    return {
      q: base + "The area of triangle ABC is " + S + " sq cm. What is the area of triangle " + (kind === 2 ? "ABE" : "BEC") + " (in sq cm)?",
      ans: N(a2), wrong: nw(a2, kind === 2 ? [k * m * q, k * n * p, k * m * (p + q), S * p / (p + q)] : [k * (m + n) * p, k * m * q, k * n * q, S * n / (m + n)]),
      e: kind === 2 ? "Triangles ABD and ABC share the height from A, so ABD = " + m + "/" + (m + n) + " of " + S + " = " + k * m * (p + q) + ". Triangles ABE and ABD share the height from B, so ABE = " + p + "/" + (p + q) + " of " + k * m * (p + q) + " = " + abe + " sq cm."
        : "E lies on AD with ED = " + q + "/" + (p + q) + " of AD, so the height of E above BC is " + q + "/" + (p + q) + " of the height of A. Triangle BEC has the same base BC as ABC, so its area is " + q + "/" + (p + q) + " of " + S + " = " + bec + " sq cm. The position of D on BC does not matter."
    };
  });

  T("tri.viviani", TRI, "C", 2, function () {
    var d = [ri(1, 9), ri(1, 9), ri(1, 9)], h = d[0] + d[1] + d[2]; if (h % 3) return this.make();
    var kind = ri(0, 2);
    var q = "P is a point inside an equilateral triangle. The perpendicular distances from P to the three sides are " + d[0] + " cm, " + d[1] + " cm and " + d[2] + " cm. What is the ";
    var e = "Join P to the vertices: the three small triangles have the sides as bases and the given distances as heights, so (side/2) × (" + d.join(" + ") + ") = area = (side/2) × altitude. So the altitude is " + h + " cm. Side = altitude × 2/√3 = " + surd(2 * h, 3, 3) + " cm. ";
    if (kind === 0) return { q: q + "area of the triangle (in sq cm)?", ans: surd(h * h, 3, 3), wrong: sW(h * h, 3, 3, [surd(h * h, 4, 3), surd(h * h, 1, 3), surd(h * h, 2, 3)]), e: e + "Area = ½ × side × altitude = " + surd(h * h, 3, 3) + " sq cm. Treating " + h + " as the side gives " + surd(h * h, 4, 3) + ", which is wrong." };
    if (kind === 1) return { q: q + "perimeter of the triangle (in cm)?", ans: surd(2 * h, 1, 3), wrong: sW(2 * h, 1, 3, [N(3 * h), surd(h, 1, 3), surd(3 * h, 2, 3)]), e: e + "Perimeter = 3 × side = " + surd(2 * h, 1, 3) + " cm." };
    return { q: q + "radius of the circle inscribed in the triangle (in cm)?", ans: N(h / 3), wrong: nw(h / 3, [h / 2, 2 * h / 3, h, h / 6, h / 3 + 1]), e: e + "The inradius of an equilateral triangle is one third of its altitude: " + h / 3 + " cm." };
  });

  var SIN = [];
  (function () {
    for (var a = 2; a <= 30; a++) for (var b = a + 1; b <= 40; b++) {
      if (G.gcd(a, b) !== 1) continue;
      if (isSq(a * a + b * b + a * b)) SIN.push([120, a, b, Math.round(Math.sqrt(a * a + b * b + a * b))]);
      if (isSq(a * a + b * b - a * b)) SIN.push([60, a, b, Math.round(Math.sqrt(a * a + b * b - a * b))]);
    }
  })();
  T("tri.sine", TRI, "C", 3, function () {
    var z = pick(SIN), k = ri(1, 3), A = z[0], a = z[1] * k, b = z[2] * k, c = z[3] * k, kind = ri(0, 2);
    if (b > 60) return this.make();
    var base = "In triangle ABC, AB = " + a + " cm, AC = " + b + " cm and angle BAC = " + A + "°. ";
    var cs = "By the cosine rule BC² = " + a * a + " + " + b * b + (A === 120 ? " + " : " − ") + a * b + " = " + c * c + ", so BC = " + c + " cm. ";
    var r;
    if (kind === 0) r = { q: base + "What is the radius (in cm) of the circle passing through A, B and C?", P: [c, 3, 3], x: [G.frac(c, 2), surd(2 * c, 3, 3), surd(c, 2, 3)], e: cs + "Circumradius = BC ÷ (2 sin A) = " + c + " ÷ √3 = " + surd(c, 3, 3) + " cm." };
    else if (kind === 1) r = { q: base + "What is the length (in cm) of the perpendicular from A to BC?", P: [a * b, 2 * c, 3], x: [surd(a * b, c, 3), surd(a * b, 4 * c, 3), G.frac(a * b, c)], e: cs + "Area = ½ × AB × AC × sin A = " + surd(a * b, 4, 3) + " sq cm. The perpendicular from A = 2 × area ÷ BC = " + surd(a * b, 2 * c, 3) + " cm." };
    else if (A === 120) r = { q: base + "The bisector of angle BAC meets BC at D. What is the length of AD (in cm)?", P: [a * b, a + b, 1], x: [surd(a * b, a + b, 3), G.frac(2 * a * b, a + b), surd(a * b, 2 * (a + b), 3)], e: "Area ABC = area ABD + area ACD, each of the smaller triangles having a 60° angle at A. So ½ × " + a + " × " + b + " × sin 120° = ½ × AD × (" + a + " + " + b + ") × sin 60°. The sines are equal, so AD = " + a * b + "/" + (a + b) + " = " + G.frac(a * b, a + b) + " cm." };
    else r = { q: base + "The bisector of angle BAC meets BC at D. What is the length of AD (in cm)?", P: [a * b, a + b, 3], x: [G.frac(a * b, a + b), surd(a * b, 2 * (a + b), 3), G.frac(2 * a * b, a + b)], e: "Area ABC = area ABD + area ACD, each of the smaller triangles having a 30° angle at A. So ½ × " + a + " × " + b + " × sin 60° = ½ × AD × (" + a + " + " + b + ") × sin 30°. Hence AD = √3 × " + a * b + "/" + (a + b) + " = " + surd(a * b, a + b, 3) + " cm." };
    var P = r.P, g = G.gcd(P[0], P[1]); if (P[1] / g > 20) return this.make();
    return { q: r.q, ans: surd(P[0], P[1], P[2]), wrong: sW(P[0], P[1], P[2], r.x), e: r.e };
  });

  /* ================= CIRCLES ================= */
  var CIR = "Circles";

  var CH = [];
  (function () {
    for (var r = 5; r <= 65; r++) { var legs = []; for (var x = 1; x < r; x++) if (isSq(r * r - x * x)) legs.push(x); if (legs.length >= 2) CH.push([r, legs]); }
  })();
  T("cir.chords", CIR, "C", 3, function () {
    var z = pick(CH), r = z[0], hs = G.sample(z[1], 2).sort(function (a, b) { return a - b; }), h1 = hs[0], h2 = hs[1];
    var d1 = Math.round(Math.sqrt(r * r - h1 * h1)), d2 = Math.round(Math.sqrt(r * r - h2 * h2)), K = h2 * h2 - h1 * h1;
    var opp = pick([0, 1]), g = opp ? d1 + d2 : d1 - d2, other = opp ? d1 - d2 : d1 + d2;
    var base = "Two parallel chords of a circle are " + 2 * h1 + " cm and " + 2 * h2 + " cm long. ";
    var sol = "Let the distances of the chords from the centre be x (for the " + 2 * h2 + " cm chord) and y (for the " + 2 * h1 + " cm chord). Both give the same radius: x² + " + h2 * h2 + " = y² + " + h1 * h1 + ", so y² − x² = " + K + ". ";
    if (pick([0, 1])) return {
      q: base + "They lie on " + (opp ? "opposite sides" : "the same side") + " of the centre and are " + g + " cm apart. What is the radius of the circle (in cm)?",
      ans: N(r), wrong: nw(r, [h2, d1 + d2, Math.sqrt(h1 * h1 + g * g), Math.sqrt(h2 * h2 + g * g / 4), r + 1, r - 1]),
      e: sol + "Here y " + (opp ? "+" : "−") + " x = " + g + ", so y " + (opp ? "−" : "+") + " x = " + K + " ÷ " + g + " = " + other + ". Thus y = " + d1 + ", x = " + d2 + " and r² = " + d2 * d2 + " + " + h2 * h2 + " = " + r * r + ", so r = " + r + " cm."
    };
    return {
      q: base + "When they lie on " + (opp ? "opposite sides" : "the same side") + " of the centre, they are " + g + " cm apart. How far apart (in cm) are two parallel chords of these lengths in the same circle when they lie on " + (opp ? "the same side" : "opposite sides") + " of the centre?",
      ans: N(other), wrong: nw(other, [2 * d1, 2 * d2, g + h2 - h1, Math.abs(K / g - g), other + 2, other + 1]),
      e: sol + "The given gap is y " + (opp ? "+" : "−") + " x = " + g + ". The required gap is y " + (opp ? "−" : "+") + " x = (y² − x²) ÷ " + g + " = " + K + " ÷ " + g + " = " + other + " cm. The radius (" + r + " cm) is never needed."
    };
  });

  T("cir.secant", CIR, "C", 2, function () {
    var m = ri(1, 4), n = ri(m + 1, 6), k = ri(1, 4); if (G.gcd(m, n) !== 1) return this.make();
    var a = k * m * m, b = k * n * n, t = k * m * n, ab = b - a, kind = ri(0, 3);
    var base = "From a point P outside a circle, a tangent PT is drawn, touching the circle at T. ";
    if (kind === 0) return { q: base + "A line through P cuts the circle at A and B, with A nearer to P. If PT = " + t + " cm and PA = " + a + " cm, what is the length of the chord AB (in cm)?", ans: N(ab), wrong: nw(ab, [b, t - a, t * t / a + a, t]), e: "PT² = PA × PB, so " + t * t + " = " + a + " × PB and PB = " + b + ". Then AB = PB − PA = " + ab + " cm. Stopping at PB = " + b + " is the trap." };
    if (kind === 1) return { q: base + "A line through P cuts the circle at A and B, with A nearer to P. If PA = " + a + " cm and AB = " + ab + " cm, what is the length of PT (in cm)?", ans: N(t), wrong: nw(t, [Math.sqrt(a * ab), (a + b) / 2, b, a + ab / 2, t + 1]), e: "PB = PA + AB = " + b + ". PT² = PA × PB = " + a + " × " + b + " = " + t * t + ", so PT = " + t + " cm. Using PA × AB instead of PA × PB is the trap." };
    if (ab % 2) return this.make();
    if (kind === 2) return { q: base + "The line from P through the centre of the circle first meets the circle at A. If PT = " + t + " cm and PA = " + a + " cm, what is the radius of the circle (in cm)?", ans: N(ab / 2), wrong: nw(ab / 2, [ab, b / 2, (t - a) / 2, b, t / 2]), e: "Let the line meet the circle again at B, so AB is a diameter. PT² = PA × PB gives PB = " + t * t + " ÷ " + a + " = " + b + ". The diameter is " + b + " − " + a + " = " + ab + ", so the radius is " + ab / 2 + " cm. (Check: PO² = " + (a + ab / 2) + "² = " + t + "² + " + ab / 2 + "².)" };
    return { q: base + "PT = " + t + " cm and the radius of the circle is " + N(ab / 2) + " cm. What is the shortest distance (in cm) from P to a point on the circle?", ans: N(a), wrong: nw(a, [a + ab / 2, t - ab / 2, b, t, a + 1]), e: "The centre O satisfies PO² = PT² + r² = " + t * t + " + " + N(ab * ab / 4) + " = " + N((a + ab / 2) * (a + ab / 2)) + ", so PO = " + N(a + ab / 2) + ". The nearest point of the circle lies on PO, at distance PO − r = " + a + " cm." };
  });

  T("cir.tangent", CIR, "C", 3, function () {
    var R = ri(3, 12), r = ri(1, R - 1), L = ri(5, 36), dir = pick([0, 1]);
    var other2 = dir ? L * L - 4 * R * r : L * L + 4 * R * r;
    if (other2 <= 0 || sqf(other2)[1] > 15) return this.make();
    var base = "Two circles of radii " + R + " cm and " + r + " cm lie completely outside each other. A direct common tangent is a line touching both circles without crossing the segment that joins their centres. A transverse common tangent touches both and crosses that segment. ";
    var ans = surd(1, 1, other2), alt = dir ? L * L - (R + r) * (R + r) : L * L + (R + r) * (R + r), alt2 = dir ? L * L - 2 * R * r : L * L + 2 * R * r;
    return {
      q: base + "If the distance between the two points of contact of a " + (dir ? "direct" : "transverse") + " common tangent is " + L + " cm, what is the distance (in cm) between the two points of contact of a " + (dir ? "transverse" : "direct") + " common tangent?",
      ans: ans, wrong: sW(1, 1, other2, [alt > 0 ? surd(1, 1, alt) : N(L + R - r), alt2 > 0 ? surd(1, 1, alt2) : N(L + r), N(dir ? Math.abs(L - (R - r)) || L + 1 : L + (R - r))]),
      e: "If the centres are d apart, (direct)² = d² − (R − r)² and (transverse)² = d² − (R + r)². Subtracting, (direct)² − (transverse)² = 4Rr = " + 4 * R * r + ". So the required length is √(" + L * L + (dir ? " − " : " + ") + 4 * R * r + ") = " + ans + " cm. There is no need to find d."
    };
  });

  T("cir.angles", CIR, "C", 2, function () {
    var kind = ri(0, 3), x, y, ans, q, e, c;
    if (kind === 0) {
      x = 2 * ri(15, 55); var maj = pick([0, 1]); ans = maj ? 90 - x / 2 : 90 + x / 2;
      q = "PA and PB are tangents from P to a circle, touching it at A and B, and angle APB = " + x + "°. C is a point on the " + (maj ? "major" : "minor") + " arc AB, different from A and B. What is angle ACB?";
      c = [180 - x, x / 2, maj ? 90 + x / 2 : 90 - x / 2, x, 180 - x / 2];
      e = "With O the centre, angles OAP and OBP are 90°, so angle AOB = 180° − " + x + "° = " + (180 - x) + "°. An angle on the major arc is half of this, " + (90 - x / 2) + "°. " + (maj ? "" : "A point on the minor arc is on the other side of chord AB, so the angle there is 180° − " + (90 - x / 2) + "° = " + (90 + x / 2) + "°. ") + "Answering " + (180 - x) + "° (the angle at the centre) is the trap.";
    } else if (kind === 1) {
      x = ri(12, 40); y = ri(12, 40); if (x + y > 80 || x === y) return this.make();
      var w = pick([0, 1]); ans = w ? 2 * (x + y) : 90 - y;
      q = "O is the centre of the circle through A, B and C, and O lies inside triangle ABC. Angle OAB = " + x + "° and angle OCB = " + y + "°. What is angle " + (w ? "AOC" : "BAC") + "?";
      c = w ? [x + y, 180 - 2 * (x + y), 180 - (x + y), 2 * x + y] : [90 - x, x + y, 90 - x - y, 2 * y, 90 + y - x];
      e = "OA = OB = OC, so angle OBA = " + x + "° and angle OBC = " + y + "°, giving angle ABC = " + (x + y) + "°. The angle at the centre is twice this: angle AOC = " + 2 * (x + y) + "°. " + (w ? "" : "In isosceles triangle OAC, angle OAC = (180° − " + 2 * (x + y) + "°)/2 = " + (90 - x - y) + "°. So angle BAC = " + x + "° + " + (90 - x - y) + "° = " + (90 - y) + "°.");
    } else if (kind === 2) {
      x = ri(100, 165); var w2 = pick([0, 1]); ans = w2 ? x - 90 : 180 - x;
      q = "ABCD is a cyclic quadrilateral in which AB is a diameter of the circle, and angle ADC = " + x + "°. What is angle " + (w2 ? "BAC" : "ABC") + "?";
      c = w2 ? [180 - x, x / 2, 90 - (x - 90), 270 - x - 90 + 7] : [x - 90, x / 2, 90, 360 - 2 * x];
      e = "Opposite angles of a cyclic quadrilateral add to 180°, so angle ABC = " + (180 - x) + "°. " + (w2 ? "AB is a diameter, so angle ACB = 90°. In triangle ABC, angle BAC = 90° − " + (180 - x) + "° = " + (x - 90) + "°." : "The diameter is extra information here.");
    } else {
      x = 2 * ri(20, 42); ans = 90 - x / 2;
      q = "A line touches a circle at A. AB is a chord that makes an angle of " + x + "° with this line. C is a point on the major arc AB with CA = CB. What is angle CAB?";
      c = [x, 90 - x, 180 - 2 * x, x / 2, 180 - x];
      e = "By the alternate segment theorem, the angle between the tangent and chord AB equals the angle in the opposite segment, so angle ACB = " + x + "°. Triangle CAB is isosceles with CA = CB, so angle CAB = (180° − " + x + "°)/2 = " + (90 - x / 2) + "°.";
    }
    var f = function (v) { return N(v) + "°"; };
    return { q: q, ans: f(ans), wrong: nw(ans, c.filter(function (v) { return v > 0 && v < 180; }), f), e: e };
  });

  T("cir.segment", CIR, "C", 2, function () {
    var ang = pick([60, 90, 120]), k = ang === 90 ? ri(1, 9) : ri(1, 5), r = ang === 90 ? 2 * k : 6 * k, k2 = k * k, maj = pick([0, 1]);
    var S, Tt, sym, full, desc, why;
    if (ang === 60) { S = 6 * k2; Tt = 9 * k2; sym = "√3"; full = 36 * k2; desc = "A chord of a circle of radius " + r + " cm is equal in length to the radius."; why = "The chord and the two radii form an equilateral triangle, so the chord subtends 60° at the centre. Sector = 1/6 of the circle = " + S + "π. Triangle = (√3/4) × " + r + "² = " + Tt + "√3."; }
    else if (ang === 120) { S = 12 * k2; Tt = 9 * k2; sym = "√3"; full = 36 * k2; desc = "A chord of a circle of radius " + r + " cm is at a distance of " + r / 2 + " cm from the centre."; why = "The distance from the centre is half the radius, so each half of the chord subtends 60° and the chord subtends 120°. Sector = 1/3 of the circle = " + S + "π. Triangle = ½ × " + r + "² × sin 120° = " + Tt + "√3."; }
    else { S = k2; Tt = 2 * k2; sym = ""; full = 4 * k2; desc = "A chord of length " + surd(r, 1, 2) + " cm is drawn in a circle of radius " + r + " cm."; why = "Chord² = " + 2 * r * r + " = r² + r², so the chord subtends 90° at the centre. Sector = 1/4 of the circle = " + S + "π. Triangle = ½ × " + r + "² = " + Tt + "."; }
    var M = full - S, ans, wrong;
    if (!maj) { ans = ex([[S, "π"], [-Tt, sym]]); wrong = [ex([[S, "π"]]), ex([[2 * S, "π"], [-Tt, sym]]), ex([[S, "π"], [-Tt / 2, sym]]), ex([[S, "π"], [Tt, sym]])]; }
    else { ans = ex([[M, "π"], [Tt, sym]]); wrong = [ex([[M, "π"]]), ex([[M, "π"], [-Tt, sym]]), ex([[full, "π"], [-Tt, sym]]), ex([[M, "π"], [Tt / 2, sym]])]; }
    return {
      q: desc + " What is the area (in sq cm) of the " + (maj ? "larger" : "smaller") + " of the two parts into which the chord divides the circle?",
      ans: ans, wrong: wrong,
      e: why + " The smaller part = sector − triangle = " + ex([[S, "π"], [-Tt, sym]]) + "." + (maj ? " The larger part = " + full + "π − (" + ex([[S, "π"], [-Tt, sym]]) + ") = " + ans + "." : "")
    };
  });

  T("cir.regions", CIR, "C", 3, function () {
    var kind = ri(0, 4), k, k2;
    if (kind === 0) {
      k = ri(1, 5); k2 = k * k; var r = 6 * k;
      return { q: "Two circles, each of radius " + r + " cm, are drawn so that each passes through the centre of the other. What is the area (in sq cm) of the region common to both circles?", ans: ex([[24 * k2, "π"], [-18 * k2, "√3"]]), wrong: [ex([[12 * k2, "π"], [-9 * k2, "√3"]]), ex([[24 * k2, "π"], [-9 * k2, "√3"]]), ex([[12 * k2, "π"], [-18 * k2, "√3"]]), ex([[24 * k2, "π"], [-36 * k2, "√3"]])], e: "The two centres and either intersection point form an equilateral triangle of side " + r + ", so the common chord subtends 120° at each centre. The common region is two 120° segments. Each is " + 12 * k2 + "π − " + 9 * k2 + "√3 (sector minus triangle), so the total is " + 24 * k2 + "π − " + 18 * k2 + "√3." };
    }
    if (kind === 1) {
      k = ri(1, 8); k2 = k * k;
      return { q: "Three circles, each of radius " + 2 * k + " cm, are placed so that each touches the other two. What is the area (in sq cm) of the region enclosed between the three circles (outside all of them)?", ans: ex([[4 * k2, "√3"], [-2 * k2, "π"]]), wrong: [ex([[4 * k2, "√3"], [-k2, "π"]]), ex([[2 * k2, "π"], [-2 * k2, "√3"]]), ex([[8 * k2, "√3"], [-4 * k2, "π"]]), ex([[4 * k2, "√3"], [-4 * k2 / 3, "π"]])], e: "The centres form an equilateral triangle of side " + 4 * k + ", area (√3/4) × " + 16 * k2 + " = " + 4 * k2 + "√3. Inside it lie three 60° sectors of radius " + 2 * k + ", which together make half a circle: " + 2 * k2 + "π. The enclosed region is " + 4 * k2 + "√3 − " + 2 * k2 + "π." };
    }
    k = ri(1, 8); k2 = k * k; var a = 2 * k, lens = ex([[2 * k2, "π"], [-4 * k2, ""]]);
    if (kind === 2) return { q: "ABCD is a square of side " + a + " cm. An arc of radius " + a + " cm with centre A is drawn inside the square from B to D. Another arc of radius " + a + " cm with centre C is drawn inside the square from B to D. What is the area (in sq cm) of the region enclosed between the two arcs?", ans: lens, wrong: [ex([[k2, "π"], [-2 * k2, ""]]), ex([[4 * k2, ""], [-k2, "π"]]), ex([[2 * k2, "π"], [-2 * k2, ""]]), ex([[k2, "π"]])], e: "Each arc cuts off a quarter circle of area " + k2 + "π. The two quarter circles together cover the square (" + 4 * k2 + ") and overlap in the required region, so the region = 2 × " + k2 + "π − " + 4 * k2 + " = " + lens + "." };
    var one = kind === 4;
    return {
      q: "A square has side " + a + " cm. On each of its four sides a semicircle is drawn inside the square, with that side as diameter. What is the total area (in sq cm) of the part of the square that lies inside " + (one ? "exactly one semicircle" : "two of the semicircles at once") + "?",
      ans: one ? ex([[8 * k2, ""], [-2 * k2, "π"]]) : lens,
      wrong: one ? [lens, ex([[4 * k2, ""], [-k2, "π"]]), ex([[2 * k2, "π"]]), ex([[16 * k2, ""], [-4 * k2, "π"]])] : [ex([[8 * k2, ""], [-2 * k2, "π"]]), ex([[k2, "π"], [-2 * k2, ""]]), ex([[2 * k2, "π"], [-2 * k2, ""]]), ex([[4 * k2, "π"], [-8 * k2, ""]])],
      e: "Each semicircle has radius " + k + " and area " + N(k2 / 2) + "π, so the four total " + 2 * k2 + "π. Together they cover the whole square (area " + 4 * k2 + "), and overlaps occur only between adjacent semicircles. So the overlap (four petals) = " + 2 * k2 + "π − " + 4 * k2 + "." + (one ? " The rest of the square is covered exactly once: " + 4 * k2 + " − (" + lens + ") = " + ex([[8 * k2, ""], [-2 * k2, "π"]]) + "." : "")
    };
  });

  var TC = [];
  (function () { for (var p = 2; p <= 30; p++) for (var q = 2; q <= p; q++) if ((p * q) % (p + q) === 0) TC.push([p, q, p * q / (p + q)]); })();
  T("cir.three", CIR, "C", 3, function () {
    var z = pick(pick([0, 1, 1, 1]) ? TC.filter(function (t) { return t[0] !== t[1]; }) : TC), k = ri(1, 4), r1 = k * z[0] * z[0], r2 = k * z[1] * z[1], r3 = k * z[2] * z[2];
    if (r1 > 400) return this.make();
    var two = r1 === r2 ? "Two circles, each of radius " + r1 + " cm, touch each other externally" : "Two circles of radii " + r1 + " cm and " + r2 + " cm touch each other externally";
    return {
      q: two + ". A straight line touches both circles at different points. A third, smaller circle lies in the gap between the two circles and the line, and touches both circles and the line. What is the radius of the third circle (in cm)?",
      ans: N(r3), wrong: nw(r3, [r1 * r2 / (r1 + r2), Math.sqrt(r1 * r2) / 2, r2 / 2, Math.sqrt(r1 * r2) / 4 + 1, r3 + 1, r3 + 2]),
      e: "For two circles that touch externally, the common tangent between the points of contact has length 2√(product of radii). Along the line, the big gap equals the sum of the two small gaps: 2√(" + r1 + " × " + r2 + ") = 2√(" + r1 + "r) + 2√(" + r2 + "r). So √r = √(" + r1 * r2 + ") ÷ (√" + r1 + " + √" + r2 + "), which gives r = " + r3 + " cm. Equivalently 1/√r = 1/√" + r1 + " + 1/√" + r2 + "."
    };
  });

  var CC = [];
  (function () {
    for (var h = 6; h <= 30; h++) { var xs = []; for (var x = 3; x <= 60; x++) if (isSq(h * h + x * x)) xs.push(x); for (var i = 0; i < xs.length; i++) for (var j = i + 1; j < xs.length; j++) CC.push([h, xs[i], xs[j]]); }
  })();
  T("cir.commonchord", CIR, "C", 2, function () {
    var z = pick(CC), h = z[0], x1 = z[1], x2 = z[2], r1 = Math.round(Math.sqrt(h * h + x1 * x1)), r2 = Math.round(Math.sqrt(h * h + x2 * x2)), d = x1 + x2, w = pick([0, 0, 1]);
    var right = r1 * r1 + r2 * r2 === d * d;
    var ans = w ? x2 : 2 * h;
    return {
      q: "Two circles of radii " + r1 + " cm and " + r2 + " cm intersect at two points. Their centres are " + d + " cm apart. " + (w ? "How far (in cm) is their common chord from the centre of the larger circle?" : "What is the length of their common chord (in cm)?"),
      ans: N(ans), wrong: nw(ans, w ? [x1, h, d / 2, r2 - x1, x2 + 1] : [h, 2 * x1, r1, 2 * r1 * r2 / (r1 + r2), 2 * h + 2]),
      e: "The line of centres bisects the common chord at right angles. Let the chord be x from the centre of the larger circle and " + d + " − x from the other. Equal half-chords give " + r2 * r2 + " − x² = " + r1 * r1 + " − (" + d + " − x)², so x = " + x2 + ". Half-chord = √(" + r2 * r2 + " − " + x2 * x2 + ") = " + h + ", so the chord is " + 2 * h + " cm." + (right ? " Shortcut: " + r1 + "² + " + r2 + "² = " + d + "², so the radii meet at a right angle and the half-chord is " + r1 + " × " + r2 + " ÷ " + d + "." : "")
    };
  });

  /* ================= MENSURATION ================= */
  var MEN = "Mensuration";

  T("men.recast", MEN, "C", 2, function () {
    var kind = ri(0, 2), i, R, r, h, n;
    if (kind === 0) {
      for (i = 0; i < 400; i++) { R = pick([3, 6, 9, 12, 15]); r = ri(1, R); h = ri(2, 24); n = 4 * R * R * R / (r * r * h); if (G.isInt(n) && n >= 2 && n <= 600 && r !== h) break; }
      if (i === 400) return this.make();
      if (pick([0, 1])) return { q: "A solid metal sphere of diameter " + 2 * R + " cm is melted and recast, without loss, into identical solid cones, each of base radius " + r + " cm and height " + h + " cm. How many cones are made?", ans: N(n), wrong: nw(n, [8 * n, n / 4, n / 3, 3 * n / 4, 2 * n, n + 2]), e: "Sphere radius = " + R + " cm, so its volume is (4/3)π × " + R * R * R + ". Each cone is (1/3)π × " + r * r + " × " + h + ". Number = 4 × " + R * R * R + " ÷ " + r * r * h + " = " + n + ". Using the diameter " + 2 * R + " as the radius gives 8 times too many." };
      return { q: "A solid metal sphere of diameter " + 2 * R + " cm is melted and recast, without loss, into " + N(n) + " identical solid cones, each of base radius " + r + " cm. What is the height of each cone (in cm)?", ans: N(h), wrong: nw(h, [8 * h, h / 4, h / 3, 3 * h, 2 * h, h + 2]), e: "Sphere radius = " + R + " cm. Equating volumes: (4/3)π × " + R * R * R + " = " + n + " × (1/3)π × " + r * r + " × h, so h = 4 × " + R * R * R + " ÷ (" + n + " × " + r * r + ") = " + h + " cm." };
    }
    if (kind === 1) {
      var Ro, th, a, rin;
      for (i = 0; i < 400; i++) { Ro = ri(4, 12); th = ri(1, 3); rin = Ro - th; a = ri(2, 10); h = 4 * (Ro * Ro * Ro - rin * rin * rin) / (3 * a * a); if (G.isInt(h) && h >= 2 && h <= 200) break; }
      if (i === 400) return this.make();
      return { q: "A hollow metal sphere has an outer diameter of " + 2 * Ro + " cm and its wall is " + th + " cm thick. It is melted and recast into a solid cylinder of diameter " + 2 * a + " cm. What is the height of the cylinder (in cm)?", ans: N(h), wrong: nw(h, [4 * Ro * Ro * Ro / (3 * a * a), h / 4, 4 * th * th * th / (3 * a * a) + 1, 3 * h / 4, 4 * (Ro * Ro * Ro - rin * rin * rin) / (a * a), h + 2]), e: "Outer radius " + Ro + " cm, inner radius " + rin + " cm. Metal volume = (4/3)π(" + Ro * Ro * Ro + " − " + rin * rin * rin + ") = (4/3)π × " + (Ro * Ro * Ro - rin * rin * rin) + ". Cylinder: π × " + a * a + " × h. So h = 4 × " + (Ro * Ro * Ro - rin * rin * rin) + " ÷ (3 × " + a * a + ") = " + h + " cm. Cubing the thickness instead of subtracting the two cubes is the trap." };
    }
    var a2, H, p;
    for (i = 0; i < 600; i++) { a2 = ri(3, 12); H = ri(4, 40); r = ri(1, 4); p = pick([0, 10, 20, 25, 4]); n = 3 * a2 * a2 * H * (100 - p) / (400 * r * r * r); if (G.isInt(n) && n >= 4 && n <= 900) break; }
    if (i === 600) return this.make();
    var full = 3 * a2 * a2 * H / (4 * r * r * r);
    return { q: "A solid metal cylinder of radius " + a2 + " cm and height " + H + " cm is melted and cast into solid spheres, each of diameter " + 2 * r + " cm." + (p ? " In the process " + p + "% of the metal is lost." : "") + " How many spheres are made?", ans: N(n), wrong: nw(n, [p ? full : n * 4 / 3, n / 8, 3 * n / 4, n * 4 / 3, 2 * n, n + 3]), e: "Cylinder volume = π × " + a2 * a2 + " × " + H + " = " + a2 * a2 * H + "π." + (p ? " Usable metal = " + (100 - p) + "% of this = " + N(a2 * a2 * H * (100 - p) / 100) + "π." : "") + " Each sphere has radius " + r + " cm and volume (4/3)π × " + r * r * r + ". Number = " + N(a2 * a2 * H * (100 - p) / 100) + " × 3 ÷ (4 × " + r * r * r + ") = " + n + "." };
  });

  T("men.frustum", MEN, "C", 3, function () {
    var a = ri(1, 3), b = ri(1, 3), c = ri(1, 3), k = ri(1, 6), s2 = a + b, s3 = a + b + c;
    var vol = [k * a * a * a, k * (s2 * s2 * s2 - a * a * a), k * (s3 * s3 * s3 - s2 * s2 * s2), k * s3 * s3 * s3];
    var linr = [a, b, c, s3], sq = [a * a, s2 * s2 - a * a, s3 * s3 - s2 * s2, s3 * s3], nv = [a * a * a, b * b * b, c * c * c, s3 * s3 * s3];
    var nm = ["the top piece (the small cone)", "the middle piece", "the bottom piece", "the original cone"];
    var pr = pick([[1, 2], [0, 2], [2, 1], [1, 0], [2, 3], [1, 3], [3, 1]]), g = pr[0], w = pr[1];
    if (a === b && b === c && k > 3) return this.make();
    return {
      q: "A solid cone is cut by two planes parallel to its base. The planes divide the height of the cone into three parts in the ratio " + a + " : " + b + " : " + c + ", measured from the vertex. The volume of " + nm[g] + " is " + N(vol[g]) + " cu cm. What is the volume of " + nm[w] + " (in cu cm)?",
      ans: N(vol[w]), wrong: nw(vol[w], [vol[g] * linr[w] / linr[g], vol[g] * sq[w] / sq[g], vol[g] * nv[w] / nv[g], vol[w] + vol[g], vol[w] + 2 * k]),
      e: "The cones measured from the vertex have heights in the ratio " + a + " : " + s2 + " : " + s3 + " and are similar, so their volumes are in the ratio " + a * a * a + " : " + s2 * s2 * s2 + " : " + s3 * s3 * s3 + ". The three pieces are therefore in the ratio " + a * a * a + " : " + (s2 * s2 * s2 - a * a * a) + " : " + (s3 * s3 * s3 - s2 * s2 * s2) + ". One part is " + k + " cu cm, so the answer is " + N(vol[w]) + " cu cm. Cubing " + a + ", " + b + " and " + c + " separately is the trap."
    };
  });

  T("men.cubein", MEN, "C", 3, function () {
    var kind = ri(0, 2), k = ri(1, 6), vol = pick([0, 1]), q, P, tsa, e, x;
    if (kind === 0) { var D = 6 * k; q = "The largest possible cube is cut from a solid wooden sphere of diameter " + D + " cm."; P = [24 * k * k * k, 1, 3]; tsa = 2 * D * D; x = [surd(D * D * D, 4, 2), N(D * D * D / 8)]; e = "The body diagonal of the cube equals the diameter: side × √3 = " + D + ", so side = " + surd(D, 3, 3) + " cm and side² = " + D * D / 3 + "."; }
    else if (kind === 1) { var R = 3 * k; q = "The largest possible cube is cut from a solid hemisphere of radius " + R + " cm, with one face of the cube on the flat face of the hemisphere."; P = [6 * k * k * k, 1, 6]; tsa = 4 * R * R; x = [surd(R * R * R, 9, 3), surd(R * R * R, 4, 2)]; e = "Let the side be s. A top corner of the cube is at height s and at distance s/√2 from the axis, and it lies on the sphere: s² + s²/2 = " + R * R + ". So s² = " + 2 * R * R / 3 + " and s = " + surd(1, 1, 2 * R * R / 3) + " cm."; }
    else { var a = 3 * k; q = "The largest possible sphere is carved from a wooden cube of side " + a + " cm, and then the largest possible cube is cut from that sphere."; P = [3 * k * k * k, 1, 3]; tsa = 2 * a * a; x = [surd(a * a * a, 4, 2), N(a * a * a / 3)]; e = "The sphere has diameter " + a + " cm. The body diagonal of the final cube equals this diameter: side × √3 = " + a + ", so side = " + surd(a, 3, 3) + " cm and side² = " + a * a / 3 + "."; }
    if (vol) return { q: q + " What is the volume of the " + (kind === 2 ? "final " : "") + "cube (in cu cm)?", ans: surd(P[0], P[1], P[2]), wrong: sW(P[0], P[1], P[2], x), e: e + " Volume = side³ = " + surd(P[0], P[1], P[2]) + " cu cm." };
    return { q: q + " What is the total surface area of the " + (kind === 2 ? "final " : "") + "cube (in sq cm)?", ans: N(tsa), wrong: nw(tsa, [tsa * 3 / 2, tsa * 3, tsa / 2, tsa * 2, tsa * 3 / 4]), e: e + " Total surface area = 6 × side² = " + N(tsa) + " sq cm." };
  });

  T("men.path", MEN, "C", 2, function () {
    var kind = ri(0, 2), B = ri(12, 40), L = B + ri(4, 30), w = pick([1, 1.5, 2, 2.5, 3, 4, 5]), A, desc, eq;
    if (kind === 0) { if (2 * w >= B - 4) return this.make(); A = L * B - (L - 2 * w) * (B - 2 * w); desc = "A path of uniform width runs along the inside of its boundary, all the way round."; eq = "(" + L + " − 2w)(" + B + " − 2w) = " + L * B + " − " + N(A) + " = " + N(L * B - A) + ". The inner rectangle is " + N(L - 2 * w) + " by " + N(B - 2 * w) + ", so w = " + N(w) + " m. The other root of the quadratic is larger than half the breadth and is rejected."; }
    else if (kind === 1) { A = (L + 2 * w) * (B + 2 * w) - L * B; desc = "A path of uniform width runs around it on the outside, all the way round."; eq = "(" + L + " + 2w)(" + B + " + 2w) = " + L * B + " + " + N(A) + " = " + N(L * B + A) + ". The outer rectangle is " + N(L + 2 * w) + " by " + N(B + 2 * w) + ", so w = " + N(w) + " m. Forgetting the four corner squares gives a wrong width."; }
    else { A = w * (L + B - w); desc = "Two paths of the same uniform width run across it through the middle, one parallel to the length and one parallel to the breadth."; eq = "The two paths overlap in a square of side w, so their area is w(" + L + " + " + B + " − w) = " + N(A) + ". This gives w² − " + (L + B) + "w + " + N(A) + " = 0, so w = " + N(w) + " m (the other root, " + N(L + B - w) + ", is impossible). Counting the central square twice is the trap."; }
    if (!G.isInt(A)) return this.make();
    var cost = pick([0, 1]), rate = pick([40, 50, 60, 80, 120, 150]);
    var f = function (v) { return N(v) + " m"; };
    return {
      q: "A rectangular lawn is " + L + " m long and " + B + " m wide. " + desc + " " + (cost ? "Paving the path at " + G.rs(rate) + " per sq m costs " + G.rs(A * rate) + "." : "The area of the path is " + N(A) + " sq m.") + " What is the width of the path?",
      ans: f(w), wrong: nw(w, [2 * w, w / 2, w + 0.5, w + 1, w - 0.5, w + 1.5], f),
      e: (cost ? "Path area = " + N(A * rate) + " ÷ " + rate + " = " + N(A) + " sq m. " : "") + "Let the width be w. " + eq
    };
  });

  T("men.pct", MEN, "C", 2, function () {
    var kind = ri(0, 3), sh = pick(["right circular cylinder", "right circular cone"]);
    var N = dec; // small numbers only here; keep exact decimals such as 1.728
    var chg = function (f) { return (f > 0 ? "It increases by " : "It decreases by ") + N(Math.abs(f)) + "%"; };
    var dir = function (v) { return (v > 0 ? "increased by " : "decreased by ") + Math.abs(v) + "%"; };
    if (kind <= 1) {
      var a = pick([10, 20, 25, 50, -10, -20, -25, -50, 30, 40, -40]), b = pick([10, 20, 25, 40, 50, -10, -20, -25, -40, -50, 60, 100]);
      var f = ((1 + a / 100) * (1 + a / 100) * (1 + b / 100) - 1) * 100;
      if (!G.isInt(f * 100) || Math.abs(f) < 0.005) return this.make();
      f = G.round(f, 2);
      var c = [a + b, 2 * a + b, ((1 + a / 100) * (1 + b / 100) - 1) * 100, -f, ((1 + a / 100) * (1 + b / 100) * (1 + b / 100) - 1) * 100, f + 5, f - 5].filter(function (v) { return Math.abs(v) > 0.005 && v > -100; }).map(function (v) { return chg(G.round(v, 2)); });
      return { q: "The radius of a " + sh + " is " + dir(a) + " and its height is " + dir(b) + ". What happens to its volume?", ans: chg(f), wrong: c, e: "Volume is proportional to r²h. The new volume is " + N(1 + a / 100) + "² × " + N(1 + b / 100) + " = " + dec(100 * (1 + a / 100) * (1 + a / 100) * (1 + b / 100)) + "% of the old one, so the volume " + (f > 0 ? "increases" : "decreases") + " by " + N(Math.abs(f)) + "%. Adding the percentages, or counting the radius only once (which gives the change in curved surface area of a cylinder), is the trap." };
    }
    var pf = function (v) { return N(v) + "%"; };
    if (kind === 2) {
      var z = pick([[25, 36], [100, 75], [-20, 56.25], [-50, 300], [150, 84], [300, 93.75]]), rev = pick([0, 1]);
      if (!rev) return { q: "The radius of a " + sh + " is " + dir(z[0]) + ". By what percent must its height be " + (z[0] > 0 ? "reduced" : "increased") + " so that the volume stays the same?", ans: pf(z[1]), wrong: nw(z[1], [2 * Math.abs(z[0]), Math.abs(z[0]), Math.abs((Math.pow(1 + z[0] / 100, 2) - 1) * 100), Math.abs((1 / (1 + z[0] / 100) - 1) * 100), z[1] / 2], pf), e: "Volume ∝ r²h. r becomes " + G.frac(100 + z[0], 100) + " times, so r² becomes " + G.frac(Math.pow(100 + z[0], 2), 10000) + " times and h must become " + G.frac(10000, Math.pow(100 + z[0], 2)) + " times. That is a " + (z[0] > 0 ? "reduction" : "rise") + " of " + N(z[1]) + "%. Doubling " + Math.abs(z[0]) + "% is the trap." };
      var hc = z[0] > 0 ? -z[1] : z[1];
      return { q: "The height of a " + sh + " is " + dir(hc) + ". By what percent must its radius be " + (z[0] > 0 ? "increased" : "reduced") + " so that the volume stays the same?", ans: pf(Math.abs(z[0])), wrong: nw(Math.abs(z[0]), [z[1] / 2, z[1], Math.abs((1 / (1 + hc / 100) - 1) * 100), Math.abs(z[0]) * 2, Math.abs(z[0]) / 2], pf), e: "Volume ∝ r²h. h becomes " + G.frac(10000, Math.pow(100 + z[0], 2)) + " times, so r² must become " + G.frac(Math.pow(100 + z[0], 2), 10000) + " times and r must become " + G.frac(100 + z[0], 100) + " times. That is a change of " + Math.abs(z[0]) + "%. Halving " + N(z[1]) + "% is the trap." };
    }
    var y = pick([[44, 72.8], [21, 33.1], [69, 119.7], [96, 174.4], [-19, -27.1], [-36, -48.8], [-51, -65.7], [-64, -78.4], [125, 237.5], [300, 700], [-75, -87.5]]), rv = pick([0, 1]);
    var from = rv ? y[1] : y[0], to = rv ? y[0] : y[1], rr = Math.sqrt(1 + y[0] / 100);
    return {
      q: "The " + (rv ? "volume" : "surface area") + " of a sphere " + (from > 0 ? "increases" : "decreases") + " by " + N(Math.abs(from)) + "%. By what percent does its " + (rv ? "surface area" : "volume") + " " + (from > 0 ? "increase" : "decrease") + "?",
      ans: pf(Math.abs(to)), wrong: nw(Math.abs(to), [Math.abs(from) * (rv ? 2 / 3 : 3 / 2), Math.abs(from), Math.abs(rr - 1) * 100, Math.abs(from) * (rv ? 1 / 2 : 2), Math.abs(to) + 5], pf),
      e: "Surface area ∝ r² and volume ∝ r³. " + (rv ? "The volume becomes " + N(1 + y[1] / 100) + " times, which is " + N(G.round(rr, 2)) + "³, so r becomes " + N(G.round(rr, 2)) + " times and the area " + N(G.round(rr, 2)) + "² = " + N(1 + y[0] / 100) + " times." : "The area becomes " + N(1 + y[0] / 100) + " times, so r becomes √" + N(1 + y[0] / 100) + " = " + N(G.round(rr, 2)) + " times and the volume " + N(G.round(rr, 2)) + "³ = " + N(1 + y[1] / 100) + " times.") + " The change is " + N(Math.abs(to)) + "%. Scaling the percentage by 3/2 or 2/3 is the trap."
    };
  });

  T("men.flow", MEN, "C", 2, function () {
    var i, t;
    if (pick([0, 1])) {
      var dia, v, R, hcm;
      for (i = 0; i < 500; i++) { dia = pick([2, 4, 6, 8, 10, 14, 20]); v = pick([1, 1.5, 2, 2.5, 3, 4, 5]); R = pick([1, 1.5, 2, 2.5, 3, 4, 5]); t = 5 * ri(2, 48); hcm = Math.pow(dia / 200, 2) * v * 60 * t / (R * R) * 100; if (G.isInt(hcm) && hcm >= 20 && hcm <= 400) break; }
      if (i === 500) return this.make();
      hcm = Math.round(hcm);
      var kmh = pick([0, 1]), sp = kmh ? N(v * 3.6) + " km/h" : N(v) + " m/s", ht = hcm % 100 === 0 ? hcm / 100 + " m" : hcm + " cm";
      var sol = "Speed = " + N(v) + " m/s = " + N(v * 60) + " m per minute. The pipe's radius is " + dia / 2 + " cm = " + N(dia / 200) + " m. Volume per minute = π × " + N(dia / 200) + "² × " + N(v * 60) + " cu m. The tank needs π × " + N(R) + "² × " + N(hcm / 100) + " cu m. ";
      if (pick([0, 1])) return { q: "Water flows at " + sp + " through a pipe of internal diameter " + dia + " cm into a cylindrical tank whose base has a radius of " + N(R) + " m. In how many minutes does the water level in the tank rise by " + ht + "?", ans: N(t), wrong: nw(t, [t / 4, t * 4, t * 60 / 100, t / 2, t * 2, t + 5]), e: sol + "Time = (" + N(R) + "² × " + N(hcm / 100) + ") ÷ (" + N(dia / 200) + "² × " + N(v * 60) + ") = " + t + " minutes. Using the diameter as the radius makes the answer 4 times too small." };
      var f = function (x) { return N(x) + " cm"; };
      return { q: "Water flows at " + sp + " through a pipe of internal diameter " + dia + " cm into a cylindrical tank whose base has a radius of " + N(R) + " m. By how much does the water level in the tank rise in " + t + " minutes?", ans: f(hcm), wrong: nw(hcm, [hcm * 4, hcm / 4, hcm / 60 * 100, hcm / 10, hcm * 2, hcm + 10], f), e: sol.replace("The tank needs π × " + N(R) + "² × " + N(hcm / 100) + " cu m. ", "") + "In " + t + " minutes the volume is π × " + N(dia / 200) + "² × " + N(v * 60) + " × " + t + " cu m. Rise = this ÷ (π × " + N(R) + "²) = " + N(hcm / 100) + " m = " + hcm + " cm." };
    }
    var w, dp, s, h, area;
    for (i = 0; i < 500; i++) { w = pick([2, 2.5, 3, 4, 4.5, 5, 6]); dp = pick([1, 1.2, 1.5, 2, 2.5]); s = pick([2, 3, 4, 4.5, 5, 6]); t = pick([10, 15, 20, 30, 40, 45]); h = pick([5, 8, 10, 12, 15, 20]); area = w * dp * s * 1000 * t / 60 / (h / 100); if (G.isInt(area / 100) && area <= 900000 && G.isInt(s * 1000 * t / 60)) break; }
    if (i === 500) return this.make();
    var ha = area / 10000;
    var fh = function (x) { return N(x) + " hectares"; };
    return { q: "Water in a canal " + N(w) + " m wide and " + N(dp) + " m deep flows at " + N(s) + " km/h. How much land can it irrigate in " + t + " minutes if the land must be covered with " + h + " cm of standing water? (1 hectare = 10,000 sq m)", ans: fh(ha), wrong: nw(ha, [ha * 10, ha * 60 / t, ha * 100, ha * 2, ha * 6, ha + 1], fh), e: "In " + t + " minutes the water travels " + N(s) + " × " + t + "/60 km = " + N(s * 1000 * t / 60) + " m. Volume = " + N(w) + " × " + N(dp) + " × " + N(s * 1000 * t / 60) + " = " + N(w * dp * s * 1000 * t / 60) + " cu m. Area = volume ÷ " + N(h / 100) + " m = " + N(area) + " sq m = " + N(ha) + " hectares. The usual slips are leaving the depth as " + h + " (not " + N(h / 100) + " m) or using the hourly distance." };
  });

  T("men.sector", MEN, "C", 3, function () {
    var z = pick([[216, 3, 5], [288, 4, 5], [180, 1, 2], [120, 1, 3], [240, 2, 3], [90, 1, 4], [270, 3, 4]]), th = z[0], n = z[1], d = z[2], m = ri(1, 6), R = d * m, r = n * m, rad = d * d - n * n;
    var how = pick([0, 1]) ? "A sector with a central angle of " + th + "° is cut from a circular sheet of radius " + R + " cm" : "A sector with a central angle of " + (360 - th) + "° is cut out of a circular sheet of radius " + R + " cm and thrown away. The remaining piece is taken";
    var base = how + ", and its two straight edges are joined to form a cone. ";
    var sol = "The arc of the piece used, " + th + "/360 of 2π × " + R + ", becomes the base circumference, so the base radius is " + R + " × " + th + "/360 = " + r + " cm. The slant height is " + R + " cm, so the height is √(" + R * R + " − " + r * r + ") = " + surd(m, 1, rad) + " cm. ";
    if (pick([0, 1, 1])) {
      var P = m * m * m * n * n; if (P % 3) return this.make(); P /= 3;
      var s = sqf(rad), ans = pisurd(P, rad);
      return { q: base + "What is the volume of the cone (in cu cm)?", ans: ans, wrong: [pisurd(3 * P, rad), pif(P * d, 1), pisurd(2 * P, rad), pisurd(4 * P, rad), s[1] > 1 ? pif(P * s[0], 1) : pif(5 * P * s[0], 1), pisurd(P, rad + 1)], e: sol + "Volume = (1/3)π × " + r * r + " × " + surd(m, 1, rad) + " = " + ans + " cu cm. Using " + R + " cm as the base radius or as the height is the trap." };
    }
    return { q: base + "What is the height of the cone (in cm)?", ans: surd(m, 1, rad), wrong: sW(m, 1, rad, [N(R), N(r), N(R - r), surd(1, 1, R * R + r * r)]), e: sol + "The radius of the sheet becomes the slant height, not the height." };
  });

  T("men.cuboid", MEN, "C", 2, function () {
    var s = G.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 3).sort(function (x, y) { return x - y; }), a = s[0], b = s[1], c = s[2], S = a + b + c, D2 = a * a + b * b + c * c, tsa = 2 * (a * b + b * c + c * a), kind = ri(0, 3);
    if (kind === 0) return { q: "The length, breadth and height of a cuboid add up to " + S + " cm, and its body diagonal is " + surd(1, 1, D2) + " cm long. What is its total surface area (in sq cm)?", ans: N(tsa), wrong: nw(tsa, [tsa / 2, tsa * 2, S * S + D2, S * S, tsa + 2 * S]), e: "(l + b + h)² = l² + b² + h² + 2(lb + bh + hl). The diagonal squared is l² + b² + h² = " + D2 + ", so the surface area 2(lb + bh + hl) = " + S + "² − " + D2 + " = " + tsa + " sq cm. The individual dimensions are not needed." };
    if (kind === 1) return { q: "The sum of the lengths of all 12 edges of a cuboid is " + 4 * S + " cm and its total surface area is " + tsa + " sq cm. What is the length of its body diagonal (in cm)?", ans: surd(1, 1, D2), wrong: sW(1, 1, D2, [surd(1, 1, S * S + tsa), surd(1, 1, 16 * S * S - tsa), surd(1, 1, S * S - tsa / 2), N(S)]), e: "l + b + h = " + 4 * S + " ÷ 4 = " + S + ". Then l² + b² + h² = (l + b + h)² − 2(lb + bh + hl) = " + S * S + " − " + tsa + " = " + D2 + ", so the diagonal is " + surd(1, 1, D2) + " cm. Using " + 4 * S + " without dividing by 4 is the trap." };
    var fa = G.shuffle([a * b, b * c, c * a]);
    if (kind === 2) return { q: "Three faces of a cuboid that meet at one corner have areas " + fa[0] + " sq cm, " + fa[1] + " sq cm and " + fa[2] + " sq cm. What is the length of the longest edge of the cuboid (in cm)?", ans: N(c), wrong: nw(c, [b, a, a * b * c / (a * b) + 1, Math.sqrt(b * c), c + 2, c - 1]), e: "If the edges are l, b, h, the product of the three areas is (lbh)² = " + N(a * a * b * b * c * c) + ", so the volume is " + a * b * c + " cu cm. Dividing the volume by the smallest face area gives the longest edge: " + a * b * c + " ÷ " + a * b + " = " + c + " cm." };
    return { q: "Three faces of a cuboid that meet at one corner have areas " + fa[0] + " sq cm, " + fa[1] + " sq cm and " + fa[2] + " sq cm. What is the sum of the lengths of all 12 edges of the cuboid (in cm)?", ans: N(4 * S), wrong: nw(4 * S, [S, 2 * S, 12 * b, tsa / 2, 4 * S + 4, 3 * S]), e: "The product of the three areas is (lbh)² = " + N(a * a * b * b * c * c) + ", so lbh = " + a * b * c + ". Dividing by each face area in turn gives the edges " + c + ", " + a + " and " + b + " cm. Each occurs 4 times, so the total is 4 × " + S + " = " + 4 * S + " cm." };
  });

  /* ================= COORDINATE GEOMETRY ================= */
  var CG = "Coordinate Geometry";

  T("cg.tri", CG, "GC", 2, function () {
    var p = ri(-6, 8), q = ri(2, 9), x1 = ri(-9, 6), x2 = x1 + ri(2, 12);
    if (p === x1 || p === x2) return this.make();
    var sw = pick([0, 1]), ax = sw ? "y" : "x";
    var L1 = sw ? lin(-(p - x1), q, q * x1) : lin(q, -(p - x1), q * x1), L2 = sw ? lin(-(p - x2), q, q * x2) : lin(q, -(p - x2), q * x2);
    var area = (x2 - x1) * q / 2;
    return {
      q: "What is the area (in square units) of the triangle enclosed by the lines " + L1 + " and " + L2 + " and the " + ax + "-axis?",
      ans: N(area), wrong: nw(area, [(x2 - x1) * q, Math.abs(x1 * x2) / 2, (x2 - x1) * Math.abs(p) / 2, Math.abs(x1 + x2) * q / 2, area + q, area / 2]),
      e: "Put " + (sw ? "x" : "y") + " = 0: the lines meet the " + ax + "-axis at " + mn(x1) + " and " + mn(x2) + ", so the base is " + (x2 - x1) + ". Solving the two equations together gives the third vertex " + (sw ? pt(q, p) : pt(p, q)) + ", which is " + q + " from the " + ax + "-axis. Area = ½ × " + (x2 - x1) + " × " + q + " = " + N(area) + "."
    };
  });

  T("cg.parallel", CG, "GC", 2, function () {
    var z = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]), a = z[0], b = z[1] * pick([1, -1]), h = z[2], kind = ri(0, 2);
    if (kind === 2) {
      var x0 = ri(-5, 6), y0 = ri(-5, 6), t = ri(1, 6), c = a * x0 + b * y0 + pick([1, -1]) * h * t, circ = pick([0, 1]);
      if (c === 0) return this.make();
      return { q: "A circle with centre " + pt(x0, y0) + " touches the line " + lin(a, b, c) + ". What is the " + (circ ? "circumference" : "area") + " of the circle?", ans: circ ? pif(2 * t) : pif(t * t), wrong: circ ? [pif(t), pif(t * t), pif(2 * h * t), pif(4 * t), pif(2 * t + 2)] : [pif(2 * t), pif(h * h * t * t), pif(t * t, 4), pif(4 * t * t), pif(t * t + 1)], e: "The radius is the distance from the centre to the line: |" + a + "(" + mn(x0) + ") " + (b < 0 ? "− " : "+ ") + Math.abs(b) + "(" + mn(y0) + ") − " + par(c) + "| ÷ √(" + a + "² + " + Math.abs(b) + "²) = " + h * t + " ÷ " + h + " = " + t + ". So the " + (circ ? "circumference is 2π × " + t + " = " + pif(2 * t) : "area is π × " + t + "² = " + pif(t * t)) + ". Forgetting to divide by " + h + " is the usual slip." };
    }
    var m = pick([2, 3]), tn = m === 2 ? pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) : 2 * ri(1, 5), c1 = ri(-15, 15), mc2 = m * c1 + pick([1, -1]) * h * tn * m / 2;
    // second line: (ma)x + (mb)y = mc2, so c2 = mc2/m and the distance is |c1 − c2|/h = tn/2
    if (mc2 === 0 || c1 === 0) return this.make();
    var L1 = lin(a, b, c1), L2 = lin(m * a, m * b, mc2, 1), bad = Math.abs(c1 - mc2) / h;
    var sol = "Write the second line with the same coefficients as the first: " + lin(a, b, 1).replace(/ = .*/, "") + " = " + sfrac(mc2, m) + ". The distance between the lines is |" + mn(c1) + " − " + (mc2 < 0 ? "(" + sfrac(mc2, m) + ")" : sfrac(mc2, m)) + "| ÷ √(" + a + "² + " + Math.abs(b) + "²) = " + G.frac(tn, 2) + ". ";
    if (kind === 0) return { q: "Two opposite sides of a square lie along the lines " + L1 + " and " + L2 + ". What is the area of the square (in square units)?", ans: G.frac(tn * tn, 4), wrong: fw(tn * tn, 4, [[Math.round(bad * bad), 1], [tn, 2], [tn * tn, 2], [tn * tn, 1], [tn * tn * h * h, 4]]), e: sol + "This is the side of the square, so the area is " + G.frac(tn * tn, 4) + ". Subtracting the constants without first matching the coefficients is the trap." };
    return { q: "A circle touches both of the lines " + L1 + " and " + L2 + ". What is the area of the circle?", ans: pif(tn * tn, 16), wrong: [pif(tn * tn, 4), pif(tn * tn, 8), pif(tn, 4), pif(tn * tn * h * h, 16), pif(tn * tn, 2), pif(tn * tn + 1, 16)], e: sol + "This is the diameter of the circle, so the radius is " + G.frac(tn, 4) + " and the area is " + pif(tn * tn, 16) + ". Taking the distance as the radius is the trap." };
  });

  T("cg.reflect", CG, "GC", 3, function () {
    var kind = ri(0, 2);
    if (kind <= 1) {
      var z = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [6, 8, 10], [8, 6, 10], [9, 12, 15], [12, 9, 15], [7, 24, 25], [24, 7, 25], [12, 16, 20], [16, 12, 20]]);
      var dx = z[0], sy = z[1], hyp = z[2], y1 = ri(1, sy - 1), y2 = sy - y1, x1 = ri(-6, 4), x2 = x1 + dx;
      if (y1 === y2) return this.make();
      var sw = pick([0, 1]), A = sw ? pt(y1, x1) : pt(x1, y1), B = sw ? pt(y2, x2) : pt(x2, y2), ax = sw ? "y" : "x";
      var base = "A is the point " + A + " and B is the point " + B + ". P is a point on the " + ax + "-axis. ";
      var ref = "Reflect A in the " + ax + "-axis to A' = " + (sw ? pt(-y1, x1) : pt(x1, -y1)) + ". Then PA = PA', so PA + PB = PA' + PB, which is least when P lies on the straight line A'B. ";
      if (kind === 0) return { q: base + "What is the least possible value of PA + PB?", ans: N(hyp), wrong: [surd(1, 1, dx * dx + (y1 - y2) * (y1 - y2)), N(dx + sy), N(sy + Math.abs(y1 - y2)), N(hyp + 1), N(hyp - 1), N(hyp + 2)], e: ref + "The least value is A'B = √(" + dx + "² + " + sy + "²) = " + hyp + ". The direct distance AB is not the answer, because P must be on the axis." };
      var pn = x1 * sy + dx * y1;
      if (pn === 0) return this.make();
      return { q: base + "For what value of the " + ax + "-coordinate of P is PA + PB least?", ans: sfrac(pn, sy), wrong: [sfrac(x1 + x2, 2), sfrac(x1 * sy + dx * y2, sy), sfrac(-pn, sy), sfrac(pn + sy, sy), sfrac(pn - sy, sy), sfrac(2 * pn + sy, 2 * sy)], e: ref + "On A'B, P divides the " + ax + "-distance " + dx + " in the ratio of the distances of A and B from the axis, " + y1 + " : " + y2 + ". So the coordinate is " + mn(x1) + " + " + dx + " × " + y1 + "/" + sy + " = " + sfrac(pn, sy) + ". The midpoint is correct only when A and B are equally far from the axis." };
    }
    var p = ri(-6, 8), q = ri(-6, 8), c = ri(1, 7) * pick([1, -1]), t = pick([0, 1]), u = pick([0, 1]);
    // t = 0: mirror y = x + c, image (q − c, p + c); t = 1: mirror x + y = c, image (c − q, c − p)
    var ix = t ? c - q : q - c, iy = t ? c - p : p + c, fx = u ? -ix : ix, fy = u ? iy : -iy;
    if (p === q || ix === 0 || iy === 0 || Math.abs(ix) === Math.abs(iy)) return this.make();
    var mir = t ? "x + y = " + mn(c) : "y = x " + (c < 0 ? "− " : "+ ") + Math.abs(c);
    return {
      q: "The point " + pt(p, q) + " is reflected in the line " + mir + ". The image is then reflected in the " + (u ? "y" : "x") + "-axis. What are the coordinates of the final point?",
      ans: pt(fx, fy), wrong: [pt(ix, iy), pt(-fx, -fy), u ? pt(ix, -iy) : pt(-ix, iy), pt(fy, fx), t ? pt(u ? -(q - c) : q - c, u ? p + c : -(p + c)) : pt(u ? -(c - q) : c - q, u ? c - p : -(c - p)), pt(fx + 1, fy)],
      e: "Reflection in " + mir + " sends (x, y) to " + (t ? "(" + mn(c) + " − y, " + mn(c) + " − x)" : "(" + sub("y", c) + ", " + sub("x", -c) + ")") + ", because the midpoint must lie on the line and the join must be perpendicular to it. So " + pt(p, q) + " goes to " + pt(ix, iy) + ". Reflecting in the " + (u ? "y" : "x") + "-axis changes the sign of the " + (u ? "x" : "y") + "-coordinate, giving " + pt(fx, fy) + "."
    };
  });

  T("cg.lattice", CG, "GC", 3, function () {
    var kind = ri(0, 3), x, y, cnt = 0, a, b, c, alt = 0, alt2 = 0, parts = [];
    if (kind === 0) {
      a = ri(4, 14); b = ri(4, 14); if (a === b) return this.make();
      for (x = 1; x < a; x++) for (y = 1; y < b; y++) { if (b * x + a * y < a * b) cnt++; if (b * x + a * y <= a * b) alt++; }
      for (x = 0; x <= a; x++) for (y = 0; y <= b; y++) if (b * x + a * y <= a * b) alt2++;
      var g = G.gcd(a, b);
      return { q: "How many points with integer coordinates lie strictly inside the triangle with vertices (0, 0), (" + a + ", 0) and (0, " + b + ")?", ans: N(cnt), wrong: nw(cnt, [alt === cnt ? (a - 1) * (b - 1) : alt, alt2, (a - 1) * (b - 1) / 2 + (g > 1 ? 0 : 3), a * b / 2, cnt + 2]), e: "The open rectangle 0 < x < " + a + ", 0 < y < " + b + " has " + (a - 1) + " × " + (b - 1) + " = " + (a - 1) * (b - 1) + " integer points. The diagonal from (" + a + ", 0) to (0, " + b + ") passes through gcd(" + a + ", " + b + ") − 1 = " + (g - 1) + " of them. The rest are split equally by the diagonal, so the triangle contains (" + (a - 1) * (b - 1) + " − " + (g - 1) + ") ÷ 2 = " + cnt + "." };
    }
    if (kind === 1) {
      var n = ri(3, 14), strict = pick([0, 1]);
      for (x = -n; x <= n; x++) for (y = -n; y <= n; y++) { var v = Math.abs(x) + Math.abs(y); if (strict ? v < n : v <= n) cnt++; if (strict ? v <= n : v < n) alt++; }
      return { q: "How many points (x, y) with integer coordinates satisfy |x| + |y| " + (strict ? "<" : "≤") + " " + n + "?", ans: N(cnt), wrong: nw(cnt, [alt, 4 * n, 2 * n * n, (2 * n + 1) * (2 * n + 1), cnt - 1, cnt + 4]), e: "Count by rings. |x| + |y| = 0 gives 1 point, and |x| + |y| = k gives 4k points for each k ≥ 1. So the total is 1 + 4(1 + 2 + ... + " + (strict ? n - 1 : n) + ") = 1 + 4 × " + (strict ? n * (n - 1) / 2 : n * (n + 1) / 2) + " = " + cnt + ". Check whether the boundary |x| + |y| = " + n + " is included: here it is " + (strict ? "not." : "included.") };
    }
    if (kind === 2) {
      var m = ri(8, 40), s = Math.floor(Math.sqrt(m)), q1 = 0;
      for (x = -s; x <= s; x++) for (y = -s; y <= s; y++) { if (x * x + y * y <= m) { cnt++; if (x > 0 && y > 0) q1++; } if (x * x + y * y < m) alt++; }
      for (x = 0; x <= s; x++) { var ys = Math.floor(Math.sqrt(m - x * x)); parts.push((x ? "x = ±" + x : "x = 0") + ": " + (2 * ys + 1) + (x ? " each" : "")); }
      return { q: "How many points (x, y) with integer coordinates satisfy x² + y² ≤ " + m + "?", ans: N(cnt), wrong: nw(cnt, [4 * q1, alt === cnt ? cnt - 4 : alt, 4 * q1 + 1, cnt - 2 * s, cnt + 4, cnt - 8]), e: "Go through the values of x and count y with y² ≤ " + m + " − x². " + parts.join("; ") + ". Total = " + cnt + ". Counting one quadrant and multiplying by 4 misses the points on the axes." };
    }
    a = ri(2, 5); b = ri(2, 6); c = ri(18, 45); if (a === b) return this.make();
    for (x = 0; x <= c; x++) for (y = 0; y <= c; y++) { if (a * x + b * y <= c) { alt++; if (x >= 1 && y >= 1) cnt++; } if (x >= 1 && y >= 1 && a * x + b * y < c) alt2++; }
    for (y = 1; b * y + a <= c; y++) parts.push("y = " + y + ": " + Math.floor((c - b * y) / a));
    if (parts.length > 9 || cnt < 5) return this.make();
    return { q: "How many pairs of positive integers (x, y) satisfy " + a + "x + " + b + "y ≤ " + c + "?", ans: N(cnt), wrong: nw(cnt, [alt, alt2 === cnt ? cnt + 1 : alt2, Math.floor(c * c / (2 * a * b)), cnt + 2, cnt - 1, cnt + 3]), e: "For each y, x can be any positive integer up to (" + c + " − " + b + "y)/" + a + ", rounded down. " + parts.join("; ") + ". Total = " + cnt + ". Zero is not a positive integer, so x = 0 and y = 0 are not allowed." };
  });

  T("cg.quad", CG, "GC", 2, function () {
    var sx = ri(-3, 5), sy = ri(-3, 5), P = [[-ri(1, 6), -ri(1, 6)], [ri(1, 6), -ri(1, 6)], [ri(1, 6), ri(1, 6)], [-ri(1, 6), ri(1, 6)]].map(function (v) { return [v[0] + sx, v[1] + sy]; });
    var sum = 0, i, terms = [];
    for (i = 0; i < 4; i++) { var u = P[i], v = P[(i + 1) % 4], t = u[0] * v[1] - v[0] * u[1]; sum += t; terms.push(mn(t)); }
    var area = Math.abs(sum) / 2;
    var xs = P.map(function (v) { return v[0]; }), ys = P.map(function (v) { return v[1]; });
    var box = (Math.max.apply(null, xs) - Math.min.apply(null, xs)) * (Math.max.apply(null, ys) - Math.min.apply(null, ys));
    var tri = Math.abs(P[0][0] * (P[1][1] - P[2][1]) + P[1][0] * (P[2][1] - P[0][1]) + P[2][0] * (P[0][1] - P[1][1])) / 2;
    return {
      q: "The vertices of quadrilateral ABCD, taken in order, are A" + pt(P[0][0], P[0][1]) + ", B" + pt(P[1][0], P[1][1]) + ", C" + pt(P[2][0], P[2][1]) + " and D" + pt(P[3][0], P[3][1]) + ". What is its area (in square units)?",
      ans: N(area), wrong: nw(area, [2 * area, box, tri, box / 2, area + 2, area - 1.5]),
      e: "Use the shoelace rule: area = ½ |Σ (x₁y₂ − x₂y₁)| taken round the vertices in order. The four terms are " + terms.join(", ") + ", which add to " + mn(sum) + ". Area = " + N(area) + ". (Equivalently, split along AC into two triangles, or subtract the corner triangles from the bounding rectangle of area " + box + ".) Forgetting the factor ½ is the usual slip."
    };
  });

  function circEq(h, k, c) {
    var s = "x² + y²";
    if (h) s += (h > 0 ? " − " : " + ") + 2 * Math.abs(h) + "x";
    if (k) s += (k > 0 ? " − " : " + ") + 2 * Math.abs(k) + "y";
    if (c) s += (c < 0 ? " − " : " + ") + Math.abs(c);
    return s + " = 0";
  }
  T("cg.circle", CG, "GC", 3, function () {
    var h = ri(-6, 6), k = ri(-6, 6), z = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15]]), dd = z[0], half = z[1], r = z[2];
    if (!h || !k) return this.make();
    var cst = h * h + k * k - r * r, eq = circEq(h, k, cst), ctr = "Completing the squares, the centre is " + pt(h, k) + " and the radius is √(" + (h * h + k * k) + " − " + par(cst) + ") = " + r + ". ";
    if (pick([0, 0, 1])) {
      var onx = pick([0, 1]), dist = Math.abs(onx ? k : h); if (dist >= r) return this.make();
      var v = r * r - dist * dist;
      return { q: "What is the length of the chord that the circle " + eq + " cuts off on the " + (onx ? "x" : "y") + "-axis?", ans: surd(2, 1, v), wrong: sW(2, 1, v, [surd(1, 1, v), N(2 * r), surd(2, 1, r * r - (onx ? h * h : k * k) > 0 ? r * r - (onx ? h * h : k * k) : v + 3)]), e: ctr + "The centre is " + dist + " from the " + (onx ? "x" : "y") + "-axis, so the half-chord is √(" + r * r + " − " + dist * dist + ") and the chord is " + surd(2, 1, v) + ". (Or put " + (onx ? "y" : "x") + " = 0 and take the difference of the roots.)" };
    }
    var w = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13]]), a = w[0], b = w[1] * pick([1, -1]), c = a * h + b * k + pick([1, -1]) * w[2] * dd;
    return {
      q: "What is the length of the chord that the line " + lin(a, b, c) + " cuts off from the circle " + eq + "?",
      ans: N(2 * half), wrong: nw(2 * half, [half, 2 * r, 2 * dd, r + half, 2 * half + 2, dd + half]),
      e: ctr + "Distance from the centre to the line = |" + a + "(" + mn(h) + ") " + (b < 0 ? "− " : "+ ") + Math.abs(b) + "(" + mn(k) + ") − " + par(c) + "| ÷ " + w[2] + " = " + dd + ". Half-chord = √(" + r * r + " − " + dd * dd + ") = " + half + ", so the chord is " + 2 * half + ". Stopping at the half-chord is the trap."
    };
  });

  T("cg.equi", CG, "GC", 2, function () {
    var x1 = ri(-7, 7), y1 = ri(-7, 7), x2 = ri(-7, 7), y2 = ri(-7, 7), kind = ri(0, 2);
    var K = x2 * x2 + y2 * y2 - x1 * x1 - y1 * y1, dx = x2 - x1, dy = y2 - y1;
    if (!dx || !dy || !K || dx + dy === 0 || Math.abs(dx) === Math.abs(dy)) return this.make();
    var A = pt(x1, y1), B = pt(x2, y2), pb = "P lies on the perpendicular bisector of AB, so PA² = PB². ";
    if (kind === 0) return { q: "A is the point " + A + " and B is the point " + B + ". P is the point on the x-axis that is equidistant from A and B. What is the x-coordinate of P?", ans: sfrac(K, 2 * dx), wrong: [sfrac(x1 + x2, 2), sfrac(-K, 2 * dx), sfrac(K, dx), sfrac(K, 2 * dy), sfrac(K + 2 * dx, 2 * dx), sfrac(K - 2 * dx, 2 * dx), sfrac(K, 4 * dx)], e: pb + "With P = (x, 0): (" + sub("x", x1) + ")² + " + y1 * y1 + " = (" + sub("x", x2) + ")² + " + y2 * y2 + ". The x² terms cancel, leaving " + mn(2 * dx) + "x = " + mn(K) + ", so x = " + sfrac(K, 2 * dx) + ". The midpoint's x-coordinate is right only when AB is horizontal." };
    if (kind === 1) return { q: "A is the point " + A + " and B is the point " + B + ". P is the point on the y-axis that is equidistant from A and B. What is the y-coordinate of P?", ans: sfrac(K, 2 * dy), wrong: [sfrac(y1 + y2, 2), sfrac(-K, 2 * dy), sfrac(K, dy), sfrac(K, 2 * dx), sfrac(K + 2 * dy, 2 * dy), sfrac(K - 2 * dy, 2 * dy), sfrac(K, 4 * dy)], e: pb + "With P = (0, y): " + x1 * x1 + " + (" + sub("y", y1) + ")² = " + x2 * x2 + " + (" + sub("y", y2) + ")². The y² terms cancel, leaving " + mn(2 * dy) + "y = " + mn(K) + ", so y = " + sfrac(K, 2 * dy) + ". The midpoint's y-coordinate is right only when AB is vertical." };
    return { q: "A is the point " + A + " and B is the point " + B + ". P is the point on the line y = x that is equidistant from A and B. What is the sum of the coordinates of P?", ans: sfrac(K, dx + dy), wrong: [sfrac(K, 2 * (dx + dy)), sfrac(x1 + x2 + y1 + y2, 2), sfrac(-K, dx + dy), sfrac(K, dx - dy), sfrac(K + dx + dy, dx + dy), sfrac(2 * K, dx + dy), sfrac(K - dx - dy, dx + dy)], e: pb + "With P = (t, t): (" + sub("t", x1) + ")² + (" + sub("t", y1) + ")² = (" + sub("t", x2) + ")² + (" + sub("t", y2) + ")². The t² terms cancel, leaving " + mn(2 * (dx + dy)) + "t = " + mn(K) + ", so t = " + sfrac(K, 2 * (dx + dy)) + " and the sum of the coordinates is 2t = " + sfrac(K, dx + dy) + "." };
  });

  /* ================= PERMUTATIONS & COMBINATIONS ================= */
  var PC = "Permutations & Combinations";

  // count arrangements arr (arr[seat] = person) of n people that satisfy pred(arr, pos); fix = keep person 0 in seat 0
  function perms(n, pred, fix) {
    var arr = [], used = [], pos = [], cnt = 0;
    function rec(i) {
      if (i === n) { if (pred(arr, pos)) cnt++; return; }
      for (var p = 0; p < n; p++) if (!used[p]) { used[p] = 1; arr[i] = p; pos[p] = i; rec(i + 1); used[p] = 0; }
    }
    if (fix) { used[0] = 1; arr[0] = 0; pos[0] = 0; rec(1); } else rec(0);
    return cnt;
  }
  function mperm(letters) { var c = {}, v = G.fact(letters.length); letters.forEach(function (ch) { c[ch] = (c[ch] || 0) + 1; }); Object.keys(c).forEach(function (k) { v /= G.fact(c[k]); }); return Math.round(v); }
  function distinctPerms(word, pred) {
    var cnt = {}, L = word.length, cur = [], c = 0;
    word.split("").forEach(function (ch) { cnt[ch] = (cnt[ch] || 0) + 1; });
    var keys = Object.keys(cnt);
    (function rec(i) { if (i === L) { if (pred(cur)) c++; return; } keys.forEach(function (k) { if (cnt[k]) { cnt[k]--; cur[i] = k; rec(i + 1); cnt[k]++; } }); })(0);
    return c;
  }
  function isV(ch) { return "AEIOU".indexOf(ch) >= 0; }

  T("pc.row", PC, "GC", 2, function () {
    var kind = ri(0, 3), nm = G.names(3), n, cnt, f, q, e, c;
    if (kind === 0) {
      n = ri(5, 8); cnt = perms(n, function (a, p) { return Math.abs(p[0] - p[1]) !== 1; }); f = G.fact(n) - 2 * G.fact(n - 1);
      q = n + " friends, including " + nm[0] + " and " + nm[1] + ", stand in a row for a photograph. In how many ways can they stand if " + nm[0] + " and " + nm[1] + " are not next to each other?";
      e = "All arrangements: " + n + "! = " + N(G.fact(n)) + ". With the two together, treat them as one block: 2 × " + (n - 1) + "! = " + N(2 * G.fact(n - 1)) + ". Subtract: " + N(f) + ". Forgetting the 2 for the order inside the block is the usual slip.";
      c = [G.fact(n) - G.fact(n - 1), 2 * G.fact(n - 1), G.fact(n) / 2, G.fact(n - 1) * (n - 2) / 2, G.fact(n)];
    } else if (kind === 1) {
      var b = ri(3, 5), g = ri(2, Math.min(b + 1, 8 - b, 4)); n = b + g;
      cnt = perms(n, function (a) { for (var i = 0; i + 1 < n; i++) if (a[i] < g && a[i + 1] < g) return false; return true; }); f = G.fact(b) * G.C(b + 1, g) * G.fact(g);
      q = b + " boys and " + g + " girls are to be seated in a row of " + n + " chairs. In how many ways can they sit if no two girls are next to each other?";
      e = "Seat the boys first: " + b + "! = " + G.fact(b) + " ways. They create " + (b + 1) + " gaps (including the two ends). Choose " + g + " gaps for the girls and arrange them: C(" + (b + 1) + ", " + g + ") × " + g + "! = " + G.C(b + 1, g) * G.fact(g) + ". Total = " + N(f) + ". Subtracting 'all girls together' from the total is wrong, because that still allows two girls together.";
      c = [G.fact(n) - G.fact(b + 1) * G.fact(g), G.fact(b) * G.fact(g), G.fact(b) * G.C(b + 1, g), G.fact(b) * G.C(b - 1, g) * G.fact(g), G.fact(n) / 2];
    } else if (kind === 2) {
      n = ri(5, 8); cnt = perms(n, function (a, p) { return p[0] < p[1] && p[2] > 0 && p[2] < n - 1; }); f = (n - 2) * G.fact(n - 1) / 2;
      q = n + " students, including " + nm[0] + ", " + nm[1] + " and " + nm[2] + ", stand in a row. " + nm[0] + " must be somewhere to the left of " + nm[1] + " (not necessarily next to), and " + nm[2] + " must not be at either end. In how many ways can they stand?";
      e = "Place " + nm[2] + " in one of the " + (n - 2) + " inner places and arrange the others in " + (n - 1) + "! ways: " + N((n - 2) * G.fact(n - 1)) + ". By symmetry, " + nm[0] + " is to the left of " + nm[1] + " in exactly half of these: " + N(f) + ".";
      c = [(n - 2) * G.fact(n - 1), G.fact(n) / 2, G.fact(n - 1) / 2 * (n - 1), (n - 2) * G.fact(n - 2), G.fact(n) / 2 - G.fact(n - 1)];
    } else {
      n = ri(5, 8); cnt = perms(n, function (a, p) { return Math.abs(p[0] - p[1]) === 1 && p[2] > 0 && p[2] < n - 1; }); f = 2 * G.fact(n - 1) - 4 * G.fact(n - 2);
      q = n + " people, including " + nm[0] + ", " + nm[1] + " and " + nm[2] + ", sit in a row. " + nm[0] + " and " + nm[1] + " must sit next to each other, and " + nm[2] + " must not sit at either end. In how many ways can they sit?";
      e = "Treat " + nm[0] + " and " + nm[1] + " as a block: 2 × " + (n - 1) + "! = " + N(2 * G.fact(n - 1)) + " arrangements. Remove those with " + nm[2] + " at an end: 2 ends × 2 (inside the block) × " + (n - 2) + "! = " + N(4 * G.fact(n - 2)) + ". Answer: " + N(f) + ".";
      c = [2 * G.fact(n - 1), 2 * G.fact(n - 1) - 2 * G.fact(n - 2), G.fact(n - 1) - 2 * G.fact(n - 2), 4 * G.fact(n - 2), 2 * (n - 2) * G.fact(n - 2)];
    }
    must(cnt === f, "pc.row");
    return { q: q, ans: N(cnt), wrong: nw(cnt, c), e: e };
  });

  var WORDS = ["BANANA", "LETTER", "COFFEE", "PEPPER", "BALLOON", "SUCCESS", "ARRANGE", "COLLEGE", "ADDRESS", "PATTERN", "MINIMUM", "PARALLEL", "CALCUTTA", "ELEMENT", "KOLKATA", "VADODARA", "CHENNAI", "COCHIN", "MADURAI", "SILIGURI", "GUWAHATI", "VARANASI", "NAINITAL", "AGARTALA", "KOTTAYAM", "TIRUPATI", "DHANBAD", "SRINAGAR", "LUDHIANA", "AMRITSAR", "JABALPUR", "BHILAI", "MYSURU", "SHILLONG", "KOLHAPUR"];
  T("pc.letters", PC, "GC", 2, function () {
    var w = pick(WORDS), L = w.split(""), vs = L.filter(isV), cs = L.filter(function (c) { return !isV(c); }), nv = vs.length, nc = cs.length, kind = ri(0, 2);
    var vA = mperm(vs), cA = mperm(cs), total = mperm(L), cnt, f, cond, e;
    if (kind === 0) {
      cnt = distinctPerms(w, function (a) { var first = -1, last = -1; a.forEach(function (ch, i) { if (isV(ch)) { if (first < 0) first = i; last = i; } }); return last - first === nv - 1; });
      f = (nc + 1) * cA * vA; cond = "all the vowels come together";
      e = "Treat the " + nv + " vowels (" + vs.join(", ") + ") as one block. The block and the " + nc + " consonants (" + cs.join(", ") + ") can be arranged in " + N((nc + 1) * cA) + " ways, allowing for repeated letters. The vowels inside the block can be arranged in " + vA + " way" + (vA > 1 ? "s" : "") + ". Total = " + N(f) + ".";
    } else if (kind === 1) {
      cnt = distinctPerms(w, function (a) { for (var i = 0; i + 1 < a.length; i++) if (isV(a[i]) && isV(a[i + 1])) return false; return true; });
      f = cA * G.C(nc + 1, nv) * vA; cond = "no two vowels are next to each other";
      e = "Arrange the " + nc + " consonants (" + cs.join(", ") + ") first: " + N(cA) + " ways, allowing for repeats. They create " + (nc + 1) + " gaps. Choose " + nv + " of the gaps for the vowels: C(" + (nc + 1) + ", " + nv + ") = " + G.C(nc + 1, nv) + ". The vowels (" + vs.join(", ") + ") can be ordered in " + vA + " way" + (vA > 1 ? "s" : "") + ". Total = " + N(f) + ". Subtracting 'all vowels together' from the total answers a different question.";
    } else {
      cnt = distinctPerms(w, function (a) { for (var i = 0; i < a.length; i++) if (isV(a[i]) !== isV(L[i])) return false; return true; });
      f = cA * vA; cond = "the vowels occupy only the places that vowels occupy in the original word";
      e = "The " + nv + " vowel places are fixed, so vowels and consonants are arranged separately. Vowels (" + vs.join(", ") + "): " + vA + " way" + (vA > 1 ? "s" : "") + ". Consonants (" + cs.join(", ") + "): " + N(cA) + " way" + (cA > 1 ? "s" : "") + ". Total = " + N(f) + ". Remember to divide by the factorial of each repeated letter.";
    }
    must(cnt === f, "pc.letters");
    if (cnt < 6 || cnt === total) return this.make();
    return {
      q: "In how many different ways can the letters of the word " + w + " be arranged so that " + cond + "?",
      ans: N(cnt), wrong: nw(cnt, [total - cnt, kind === 0 ? G.fact(nc + 1) * G.fact(nv) : kind === 1 ? G.fact(nc) * G.C(nc + 1, nv) * G.fact(nv) : G.fact(nc) * G.fact(nv), kind === 0 ? cA * vA : (nc + 1) * cA * vA, total, cnt / 2, cnt * 2]),
      e: e
    };
  });

  var RW = ["MASTER", "GARDEN", "SILVER", "PLANET", "MOTHER", "ZENITH", "BRIDGE", "INDIA", "SURAT", "DELHI", "PATNA", "KOCHI", "MYSORE", "BHOPAL", "RANCHI", "JAIPUR", "NAGPUR", "MUMBAI", "KANPUR", "SALEM", "NASIK", "INDORE", "MADRAS", "KERALA", "MEERUT", "TIGER", "MANGO", "RIVER", "LOTUS", "MONSOON", "CRICKET", "SQUARE", "RANDOM", "GANGA", "KAVERI", "POINT", "TABLE", "CHAIR", "WATER", "SUGAR", "PAPER", "LEMON", "ZEBRA", "QUEST", "PRIME", "ANGLE", "RATIO", "GRAPH", "MEDIAN", "VECTOR", "NUMBER", "DIGIT", "POWER", "SERIES", "CIRCLE", "TANGENT", "SECTOR", "MATRIX", "FACTOR", "PUNJAB", "ASSAM", "SIKKIM", "ODISHA", "MADURAI", "SHIMLA", "UDAIPUR", "KOTA", "PUNE", "AGRA", "GOA", "LUCKNOW", "BARODA", "TEACHER", "STUDENT", "SCHOOL", "COLLEGE"];
  T("pc.rank", PC, "GC", 3, function () {
    var w = pick(RW), L = w.split(""), rank = 1, steps = [], total = mperm(L), i, distinctRank = 1;
    for (i = 0; i < L.length; i++) {
      var rest = L.slice(i), seen = {}, skip = 0, sm = 0;
      rest.forEach(function (ch) { if (ch < L[i]) { sm++; if (!seen[ch]) { seen[ch] = 1; var rem = rest.slice(); rem.splice(rem.indexOf(ch), 1); skip += mperm(rem); } } });
      distinctRank += sm * G.fact(rest.length - 1);
      if (skip) steps.push((i ? "words starting " + w.slice(0, i) + " with a smaller next letter" : "Words with a smaller first letter") + ": " + N(skip));
      rank += skip;
    }
    var rep = total !== G.fact(L.length);
    if (rank < 8) return this.make();
    return {
      q: "All the different arrangements of the letters of the word " + w + " are listed in dictionary (alphabetical) order. What is the position of the word " + w + " itself in this list?",
      ans: N(rank), wrong: nw(rank, [rank - 1, rep ? distinctRank : total - rank + 1, rank + 1, total - rank, rank + L.length, rank - 2]),
      e: "Count the arrangements that come before " + w + ", position by position" + (rep ? " (dividing by the factorial of any repeated letters among those still to be placed)" : "") + ". " + steps.join("; ") + ". That is " + N(rank - 1) + " words before it, so its position is " + N(rank) + ". Giving " + N(rank - 1) + " (the number of words before it) is the trap."
    };
  });

  T("pc.circular", PC, "GC", 2, function () {
    var kind = ri(0, 4), nm = G.names(3), n, cnt, f, q, e, c, tail = " Arrangements that differ only by a rotation of the table are counted as the same.";
    var adj = function (p, i, j) { var d = Math.abs(p[i] - p[j]); return d === 1 || d === n - 1; };
    if (kind === 0) {
      n = ri(5, 8); cnt = perms(n, function (a, p) { return !adj(p, 0, 1); }, 1); f = G.fact(n - 1) - 2 * G.fact(n - 2);
      q = n + " people, including " + nm[0] + " and " + nm[1] + ", are to sit around a circular table. In how many ways can they sit if " + nm[0] + " and " + nm[1] + " do not sit next to each other?";
      e = "All circular arrangements: " + (n - 1) + "! = " + N(G.fact(n - 1)) + ". With the two together as a block: " + (n - 2) + "! × 2 = " + N(2 * G.fact(n - 2)) + ". Subtract: " + N(f) + ". Quick check: seat " + nm[0] + ", then " + nm[1] + " has " + (n - 3) + " allowed seats, then " + (n - 2) + "! for the rest.";
      c = [G.fact(n) - 2 * G.fact(n - 1), G.fact(n - 1) - G.fact(n - 2), 2 * G.fact(n - 2), G.fact(n - 1), (n - 2) * G.fact(n - 2)];
    } else if (kind === 1) {
      var m = ri(3, 4), grp = pick([["men", "women"], ["boys", "girls"], ["Indian delegates", "foreign delegates"], ["teachers", "students"], ["doctors", "engineers"]]); n = 2 * m;
      cnt = perms(n, function (a) { for (var i = 0; i < n; i++) if ((a[i] < m) === (a[(i + 1) % n] < m)) return false; return true; }, 1); f = G.fact(m - 1) * G.fact(m);
      q = m + " " + grp[0] + " and " + m + " " + grp[1] + " are to sit around a circular table so that no two " + grp[0] + " and no two " + grp[1] + " sit next to each other. In how many ways can this be done?";
      e = "Seat the " + grp[0] + " first around the table: (" + m + " − 1)! = " + G.fact(m - 1) + " ways. The " + m + " gaps between them are now distinguishable, so the " + grp[1] + " can fill them in " + m + "! = " + G.fact(m) + " ways. Total = " + N(f) + ". Using (" + m + " − 1)! for both groups is the trap.";
      c = [G.fact(m - 1) * G.fact(m - 1), G.fact(m) * G.fact(m), 2 * G.fact(m - 1) * G.fact(m), G.fact(n - 1), 2 * G.fact(m) * G.fact(m)];
    } else if (kind === 2) {
      n = ri(6, 8); cnt = perms(n, function (a, p) { var s = [p[0], p[1], p[2]]; return s.some(function (x) { return s.indexOf((x + 1) % n) >= 0 && s.indexOf((x + 2) % n) >= 0; }); }, 1); f = G.fact(n - 3) * 6;
      q = n + " people, including " + nm[0] + ", " + nm[1] + " and " + nm[2] + ", are to sit around a circular table. In how many ways can they sit if these three sit in three consecutive seats (in any order)?";
      e = "Treat the three as one block. The block and the other " + (n - 3) + " people form " + (n - 2) + " units around the table: (" + (n - 2) + " − 1)! = " + N(G.fact(n - 3)) + " ways. The three can be ordered inside the block in 3! = 6 ways. Total = " + N(f) + ".";
      c = [G.fact(n - 2) * 6, G.fact(n - 3) * 3, G.fact(n - 3), G.fact(n - 3) * 2, G.fact(n - 2) * 3];
    } else if (kind === 3) {
      var mm = ri(4, 5), w = ri(2, 3); n = mm + w;
      cnt = perms(n, function (a) { for (var i = 0; i < n; i++) if (a[i] >= mm && a[(i + 1) % n] >= mm) return false; return true; }, 1); f = G.fact(mm - 1) * G.fact(mm) / G.fact(mm - w);
      q = mm + " men and " + w + " women are to sit around a circular table. In how many ways can they sit if no two women sit next to each other?";
      e = "Seat the men first: (" + mm + " − 1)! = " + G.fact(mm - 1) + " ways. This leaves " + mm + " gaps. The " + w + " women take different gaps, in order: " + mm + "P" + w + " = " + G.fact(mm) / G.fact(mm - w) + " ways. Total = " + N(f) + ".";
      c = [G.fact(mm - 1) * G.C(mm, w), G.fact(mm) * G.fact(mm) / G.fact(mm - w), G.fact(n - 1) - 2 * G.fact(n - 2), G.fact(mm - 1) * G.fact(w), G.fact(mm - 1) * G.fact(mm + 1) / G.fact(mm + 1 - w)];
    } else {
      var k = ri(3, 4); n = 2 * k;
      cnt = perms(n, function (a, p) { for (var i = 0; i < k; i++) if (!adj(p, 2 * i, 2 * i + 1)) return false; return true; }, 1); f = G.fact(k - 1) * Math.pow(2, k);
      q = k + " married couples are to sit around a circular table. In how many ways can they sit if every husband sits next to his wife?";
      e = "Treat each couple as a block: " + k + " blocks around a table give (" + k + " − 1)! = " + G.fact(k - 1) + " arrangements. Each couple can sit in 2 orders: 2^" + k + " = " + Math.pow(2, k) + ". Total = " + N(f) + ".";
      c = [G.fact(k) * Math.pow(2, k), G.fact(k - 1) * 2, G.fact(k - 1) * 2 * k, G.fact(k - 1), G.fact(k) * 2];
    }
    must(cnt === f, "pc.circular");
    return { q: q + tail, ans: N(cnt), wrong: nw(cnt, c), e: e };
  });

  T("pc.distribute", PC, "GC", 3, function () {
    var kind = ri(0, 2), n, k, cnt = 0, f, nm = G.names(4), item = pick(["identical chocolates", "identical pens", "identical laddoos", "one-rupee coins", "identical marbles"]);
    function sols(left, i, lo, hi) { if (i === k - 1) return left >= lo[i] && left <= hi[i] ? 1 : 0; var c = 0; for (var v = lo[i]; v <= Math.min(hi[i], left); v++) c += sols(left - v, i + 1, lo, hi); return c; }
    var people;
    if (kind === 0) {
      k = ri(3, 4); var m = ri(1, 2); n = ri(k * m + 5, k * m + 10); var np = n - k * m, u = ri(m + 1, m + np - 2);
      var lo = [], hi = []; for (var i = 0; i < k; i++) { lo.push(m); hi.push(n); } hi[0] = u;
      cnt = sols(n, 0, lo, hi); var Tt = G.C(np + k - 1, k - 1), n2 = n - (u + 1) - m * (k - 1), bad = G.C(n2 + k - 1, k - 1); f = Tt - bad;
      must(cnt === f, "pc.distribute"); people = nm.slice(0, k).join(", ");
      return {
        q: n + " " + item + " are to be shared among " + k + " children (" + people + ") so that each child gets at least " + m + " and " + nm[0] + " gets at most " + u + ". In how many ways can this be done?",
        ans: N(cnt), wrong: nw(cnt, [Tt, bad, G.C(n - 1, k - 1), G.C(n + k - 1, k - 1), Tt - G.C(n2 + k, k - 1), cnt + k]),
        e: "First give each child " + m + ". The remaining " + np + " can be shared freely in C(" + (np + k - 1) + ", " + (k - 1) + ") = " + N(Tt) + " ways. Now remove the cases where " + nm[0] + " gets " + (u + 1) + " or more: give " + nm[0] + " " + (u + 1) + " and the others " + m + " each, leaving " + n2 + " to share freely, C(" + (n2 + k - 1) + ", " + (k - 1) + ") = " + N(bad) + " ways. Answer: " + N(Tt) + " − " + N(bad) + " = " + N(f) + "."
      };
    }
    if (kind === 1) {
      k = ri(3, 4); var cap = ri(4, 9), t = ri(2, cap - 1); n = k * cap - t;
      var lo2 = [], hi2 = []; for (var j = 0; j < k; j++) { lo2.push(0); hi2.push(cap); }
      cnt = sols(n, 0, lo2, hi2); f = G.C(t + k - 1, k - 1); must(cnt === f, "pc.distribute");
      return {
        q: n + " " + item + " are to be shared among " + k + " children so that no child gets more than " + cap + ". In how many ways can this be done?",
        ans: N(cnt), wrong: nw(cnt, [G.C(n + k - 1, k - 1), G.C(n - 1, k - 1), G.C(t + k - 1, k), G.C(t - 1, k - 1) || t, G.C(t + k, k - 1), cnt + k]),
        e: "Count what each child falls short of the maximum. If a child gets x, let y = " + cap + " − x ≥ 0. The shortfalls add up to " + k + " × " + cap + " − " + n + " = " + t + ". Since " + t + " is less than " + (cap + 1) + ", no shortfall can exceed " + cap + ", so there is no further restriction. The number of ways to split " + t + " among " + k + " children is C(" + (t + k - 1) + ", " + (k - 1) + ") = " + N(f) + ". Working directly with the upper limits needs inclusion-exclusion and is much slower."
      };
    }
    n = ri(4, 7); k = ri(2, 4); if (k >= n || (k === 2 && n < 5)) return this.make();
    var tot = Math.pow(k, n);
    for (var a = 0; a < tot; a++) { var x = a, seen = 0; for (var d = 0; d < n; d++) { seen |= 1 << (x % k); x = Math.floor(x / k); } if (seen === (1 << k) - 1) cnt++; }
    var terms = [], s = 0; for (var r = 0; r < k; r++) { var term = G.C(k, r) * Math.pow(k - r, n); s += (r % 2 ? -1 : 1) * term; terms.push((r ? (r % 2 ? " − " : " + ") : "") + (r ? "C(" + k + ", " + r + ") × " : "") + (k - r) + "^" + n); }
    must(s === cnt, "pc.distribute");
    var thing = pick(["different books", "different gifts", "different toys", "different tasks"]), who = pick(["children", "students", "team members", "friends"]);
    return {
      q: "In how many ways can " + n + " " + thing + " be given to " + k + " " + who + " so that each of them gets at least one?",
      ans: N(cnt), wrong: nw(cnt, [tot, tot - k, G.C(n - 1, k - 1), cnt / G.fact(k), tot - k * Math.pow(k - 1, n) > 0 ? tot - k * Math.pow(k - 1, n) : tot / 2, G.fact(n) / G.fact(n - k), cnt + k]),
      e: "The " + thing.split(" ")[1] + " are different, so this is not a stars-and-bars count. Use inclusion-exclusion on the people who get nothing: " + terms.join("") + " = " + N(cnt) + ". The trap is " + k + "^" + n + " = " + N(tot) + ", which also counts cases where someone gets nothing."
    };
  });

  T("pc.committee", PC, "GC", 3, function () {
    var m = ri(5, 7), w = ri(4, 6), k = ri(4, 6), a = ri(1, 2), b = ri(1, 2), mixed = pick([0, 1]), n = m + w;
    if (a + b > k - 1) return this.make();
    // people 0..m-1 are men, m..n-1 are women; the pair that refuses is (0, m) if mixed, else (0, 1)
    var p1 = 0, p2 = mixed ? m : 1, T0 = 0, both = 0, mask, i;
    for (mask = 0; mask < (1 << n); mask++) {
      var size = 0, men = 0; for (i = 0; i < n; i++) if (mask >> i & 1) { size++; if (i < m) men++; }
      if (size !== k || men < b || k - men < a) continue;
      T0++; if ((mask >> p1 & 1) && (mask >> p2 & 1)) both++;
    }
    var cnt = T0 - both, parts = [], bp = [];
    for (i = b; i <= k - a; i++) if (i <= m && k - i <= w) parts.push("C(" + m + ", " + i + ") × C(" + w + ", " + (k - i) + ")");
    for (i = b; i <= k - a; i++) { var mi = mixed ? i - 1 : i - 2, wi = mixed ? k - i - 1 : k - i, mp = mixed ? m - 1 : m - 2, wp = mixed ? w - 1 : w; if (mi >= 0 && wi >= 0 && mi <= mp && wi <= wp) bp.push("C(" + mp + ", " + mi + ") × C(" + wp + ", " + wi + ")"); }
    if (both === 0 || cnt < 10) return this.make();
    var nm = mixed ? [pick(["Mr Rao", "Mr Khan", "Mr Bose", "Mr Nair"]), pick(["Ms Iyer", "Ms Gill", "Ms Das", "Ms Shah"])] : G.sample(["Mr Rao", "Mr Khan", "Mr Bose", "Mr Nair", "Mr Sethi"], 2), who = mixed ? "one of the men, " + nm[0] + ", and one of the women, " + nm[1] + "," : "two of the men, " + nm[0] + " and " + nm[1] + ",";
    return {
      q: "A committee of " + k + " is to be chosen from " + m + " men and " + w + " women. It must have at least " + b + " " + (b > 1 ? "men" : "man") + " and at least " + a + " " + (a > 1 ? "women" : "woman") + ". However, " + who + " refuse to serve together. How many different committees are possible?",
      ans: N(cnt), wrong: nw(cnt, [T0, T0 - G.C(n - 2, k - 2), G.C(n, k) - G.C(n - 2, k - 2), both, G.C(n, k) - both, T0 - 2 * both, cnt + 5]),
      e: "Ignoring the refusal, count by the number of men: " + parts.join(" + ") + " = " + N(T0) + ". Now count the committees that contain both " + nm[0] + " and " + nm[1] + ": fill the other " + (k - 2) + " places while still meeting the minimums, " + bp.join(" + ") + " = " + N(both) + ". Answer: " + N(T0) + " − " + N(both) + " = " + N(cnt) + ". " + (both === G.C(n - 2, k - 2) ? "Here the two of them already meet both minimums, so this is simply C(" + (n - 2) + ", " + (k - 2) + ")." : "Subtracting C(" + (n - 2) + ", " + (k - 2) + ") = " + N(G.C(n - 2, k - 2)) + " would ignore the minimums for the committees removed.")
    };
  });

  T("pc.digits", PC, "GC", 2, function () {
    var withZero = pick([0, 1, 1]), ds = G.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], withZero ? ri(4, 5) : ri(5, 6)); if (withZero) ds.push(0); ds.sort();
    var len = pick([3, 4, 4]), rep = pick([0, 0, 0, 1]), ck = ri(0, 4), useT = pick([0, 0, 1]), pw = Math.pow(10, len - 1);
    var cn = ["even", "odd", "divisible by 5", "divisible by 4", "divisible by 3"][ck];
    var cf = [function (v) { return v % 2 === 0; }, function (v) { return v % 2 === 1; }, function (v) { return v % 5 === 0; }, function (v) { return v % 4 === 0; }, function (v) { return v % 3 === 0; }][ck];
    if (ck === 4 && (rep || useT)) return this.make();
    var Tv = 0;
    if (useT) { var nz = ds.filter(function (d) { return d > 0; }); Tv = nz[ri(0, nz.length - 2)] * pw + pick([0, 5]) * pw / 10; }
    function ok(v, digs, r) { var s = String(v); while (s.length < len) s = "0" + s; var seen = {}; for (var i = 0; i < s.length; i++) { var d = +s[i]; if (digs.indexOf(d) < 0) return false; if (!r && seen[d]) return false; seen[d] = 1; } return true; }
    var cnt = 0, lead0 = 0, other = 0, nocond = 0, groups = {}, order = [], v;
    for (v = 0; v < pw * 10; v++) {
      if (!cf(v) || v <= Tv) { if (v >= pw && v > Tv && ok(v, ds, rep)) nocond++; continue; }
      if (ok(v, ds, rep)) { lead0++; if (v >= pw) { cnt++; nocond++; var s = String(v), key = useT ? "first digit " + s[0] : ck <= 2 ? "last digit " + s[len - 1] : ck === 3 ? "ending " + s.slice(len - 2) : "digits {" + s.split("").sort().join(", ") + "}"; if (!groups[key]) { groups[key] = 0; order.push(key); } groups[key]++; } }
      if (v >= pw && ok(v, ds, !rep)) other++;
    }
    order.sort();
    if (cnt < 6 || cnt === nocond || order.length > 8) return this.make();
    var intro = useT ? "Split by the first digit and count the numbers above " + N(Tv) + " that are " + cn + ". " : ck <= 2 ? "The last digit decides whether the number is " + cn + ", so fix it first, then the first digit, then the rest. " : ck === 3 ? "A number is divisible by 4 when its last two digits form a multiple of 4. Fix each possible ending and fill the remaining places. " : "A number is divisible by 3 when its digit sum is. Find the sets of " + len + " digits whose sum is a multiple of 3 and arrange each. ";
    return {
      q: "How many " + len + "-digit numbers " + (useT ? "greater than " + N(Tv) + " " : "") + "that are " + cn + " can be formed using the digits " + ds.join(", ") + (rep ? ", if a digit may be used more than once?" : ", if no digit is used more than once?"),
      ans: N(cnt), wrong: nw(cnt, [lead0 !== cnt ? lead0 : nocond - cnt, other, nocond, nocond / 2, cnt + 6, cnt - 4]),
      e: intro + order.map(function (k) { return k + ": " + groups[k]; }).join("; ") + ". Total = " + N(cnt) + "." + (withZero ? " Zero cannot be the first digit, which is why the cases have to be counted separately." : "")
    };
  });

  T("pc.grid", PC, "GC", 3, function () {
    var m = ri(3, 6), n = ri(3, 6), a = ri(1, m - 1), b = ri(1, n - 1), kind = ri(0, 2), x, y;
    // brute force by dynamic programming over junctions
    var ways = [];
    for (x = 0; x <= m; x++) { ways.push([]); for (y = 0; y <= n; y++) {
      var v;
      if (x === 0 && y === 0) v = 1;
      else { v = 0; if (x > 0 && !(kind === 2 && x - 1 === a && y === b)) v += ways[x - 1][y]; if (y > 0) v += ways[x][y - 1]; }
      if (kind === 1 && x === a && y === b) v = 0;
      ways[x].push(v);
    } }
    var total = G.C(m + n, m), thr = G.C(a + b, a) * G.C(m - a + n - b, m - a), seg = G.C(a + b, a) * G.C(m - a - 1 + n - b, n - b), cnt, cond, e;
    var nm = G.names(1)[0];
    if (kind === 0) { cnt = thr; cond = nm + " must stop at a shop at the junction " + a + " block" + (a > 1 ? "s" : "") + " east and " + b + " block" + (b > 1 ? "s" : "") + " north of home."; e = "Home to the shop: " + (a + b) + " blocks, " + a + " of them east, C(" + (a + b) + ", " + a + ") = " + G.C(a + b, a) + " routes. Shop to office: " + (m - a + n - b) + " blocks, " + (m - a) + " of them east, C(" + (m - a + n - b) + ", " + (m - a) + ") = " + G.C(m - a + n - b, m - a) + " routes. Multiply: " + N(thr) + ". Adding the two counts is the trap."; }
    else if (kind === 1) { cnt = total - thr; must(ways[m][n] === cnt, "pc.grid"); cond = "The junction " + a + " block" + (a > 1 ? "s" : "") + " east and " + b + " block" + (b > 1 ? "s" : "") + " north of home is closed and cannot be passed through."; e = "All shortest routes: C(" + (m + n) + ", " + m + ") = " + N(total) + ". Routes through the closed junction: C(" + (a + b) + ", " + a + ") × C(" + (m - a + n - b) + ", " + (m - a) + ") = " + G.C(a + b, a) + " × " + G.C(m - a + n - b, m - a) + " = " + N(thr) + ". Answer: " + N(total - thr) + "."; }
    else { cnt = total - seg; must(ways[m][n] === cnt, "pc.grid"); cond = "The one-block stretch of road running east from the junction " + a + " block" + (a > 1 ? "s" : "") + " east and " + b + " block" + (b > 1 ? "s" : "") + " north of home is closed."; e = "All shortest routes: C(" + (m + n) + ", " + m + ") = " + N(total) + ". A route uses the closed stretch if it reaches its western end, C(" + (a + b) + ", " + a + ") = " + G.C(a + b, a) + " ways, and then continues from its eastern end, C(" + (m - a - 1 + n - b) + ", " + (n - b) + ") = " + G.C(m - a - 1 + n - b, n - b) + " ways: " + N(seg) + " routes. Answer: " + N(total - seg) + ". Subtracting every route through the junction removes too many."; }
    if (cnt < 4) return this.make();
    return {
      q: "The roads of a town form a rectangular grid running east-west and north-south. " + nm + "'s office is " + m + " blocks east and " + n + " blocks north of home, and " + nm + " always travels along the roads by a shortest route. " + cond + " How many different routes from home to office are possible?",
      ans: N(cnt), wrong: nw(cnt, [kind === 0 ? G.C(a + b, a) + G.C(m - a + n - b, m - a) : thr, kind === 0 ? total - thr : total, kind === 2 ? total - thr : total - seg, total / 2, G.C(a + b, a) * G.C(m + n - a - b, n - b + 1), cnt + 5]),
      e: e
    };
  });

  /* ================= PROBABILITY ================= */
  var PR = "Probability";

  T("pr.bayes", PR, "GC", 3, function () {
    var kind = ri(0, 2), p, q, e, text, wr;
    if (kind === 0) {
      var r1 = ri(1, 6), b1 = ri(1, 6), r2 = ri(1, 6), b2 = ri(1, 6), n1 = r1 + b1, n2 = r2 + b2, how = pick([[1, 1, "A fair coin is tossed. If it shows heads, a ball is drawn at random from bag X; otherwise a ball is drawn from bag Y."], [1, 2, "A fair die is rolled. If it shows 1 or 2, a ball is drawn at random from bag X; otherwise a ball is drawn from bag Y."], [2, 1, "A fair die is rolled. If it shows 5 or 6, a ball is drawn at random from bag Y; otherwise a ball is drawn from bag X."], [1, 5, "A fair die is rolled. If it shows a six, a ball is drawn at random from bag X; otherwise a ball is drawn from bag Y."]]);
      if (r1 * n2 === r2 * n1) return this.make();
      var w1 = how[0], w2 = how[1], A = w1 * r1 * n2, B = w2 * r2 * n1, col = pick(["red", "blue"]);
      if (col === "blue") { A = w1 * b1 * n2; B = w2 * b2 * n1; }
      p = A; q = A + B; var c1 = col === "red" ? r1 : b1, c2 = col === "red" ? r2 : b2;
      text = "Bag X contains " + r1 + " red and " + b1 + " blue balls. Bag Y contains " + r2 + " red and " + b2 + " blue balls. " + how[2] + " The ball drawn is " + col + ". What is the probability that it came from bag X?";
      e = "P(X and " + col + ") = " + G.frac(w1, w1 + w2) + " × " + G.frac(c1, n1) + " = " + G.frac(w1 * c1, (w1 + w2) * n1) + ". P(Y and " + col + ") = " + G.frac(w2, w1 + w2) + " × " + G.frac(c2, n2) + " = " + G.frac(w2 * c2, (w1 + w2) * n2) + ". The required probability is the first divided by the sum of the two: " + G.frac(p, q) + ". Giving P(X and " + col + ") without dividing by P(" + col + ") is the trap.";
      wr = [[w1 * c1, (w1 + w2) * n1], [c1, n1], [c1, c1 + c2], [w1, w1 + w2], [B, A + B]];
    } else if (kind === 1) {
      var sh = pick([[50, 30, 20], [40, 35, 25], [60, 25, 15], [45, 30, 25], [50, 25, 25], [40, 40, 20], [30, 30, 40], [20, 30, 50], [25, 35, 40]]), d = [ri(1, 8), ri(1, 8), ri(1, 8)];
      if (d[0] === d[1] && d[1] === d[2]) return this.make();
      var wch = ri(0, 2), L = ["A", "B", "C"]; p = sh[wch] * d[wch]; q = sh[0] * d[0] + sh[1] * d[1] + sh[2] * d[2];
      text = "Machines A, B and C make " + sh[0] + "%, " + sh[1] + "% and " + sh[2] + "% of a factory's output. Of their outputs, " + d[0] + "%, " + d[1] + "% and " + d[2] + "% respectively are defective. An item picked at random from the total output is found to be defective. What is the probability that it was made by machine " + L[wch] + "?";
      e = "Out of 10,000 items, the defectives are A: " + sh[0] * d[0] + ", B: " + sh[1] * d[1] + ", C: " + sh[2] * d[2] + ", a total of " + q + ". The share from machine " + L[wch] + " is " + eqf(p, q) + ". The machine's share of output (" + sh[wch] + "%) is not the answer, because the defect rates differ.";
      wr = [[sh[wch], 100], [d[wch], d[0] + d[1] + d[2]], [p, 10000], [sh[(wch + 1) % 3] * d[(wch + 1) % 3], q], [q - p, q]];
    } else {
      var pv = pick([1, 2, 4, 5, 10, 20]), s = pick([80, 90, 95, 98, 99]), fp = pick([1, 2, 5, 10, 20]);
      p = pv * s; q = pv * s + (100 - pv) * fp;
      var ctx = pick([["a certain disease", "people in a town have", "A person chosen at random tests positive", "the person actually has the disease", "people who have it", "people who do not have it"], ["a manufacturing fault", "phones from a factory have", "A phone chosen at random is flagged by the test", "the phone actually has the fault", "phones that have it", "phones that do not have it"]]);
      text = pv + "% of the " + ctx[1] + " " + ctx[0] + ". A test gives a positive result for " + s + "% of the " + ctx[4] + " and also for " + fp + "% of the " + ctx[5] + ". " + ctx[2] + ". What is the probability that " + ctx[3] + "?";
      e = "Take 10,000 cases. " + pv * 100 + " have it, of which " + s + "% = " + pv * s + " test positive. " + (100 - pv) * 100 + " do not, of which " + fp + "% = " + (100 - pv) * fp + " test positive. Of the " + q + " positives, " + pv * s + " are genuine: " + G.frac(p, q) + ". Answering " + s + "% ignores how rare the condition is.";
      wr = [[s, 100], [pv * s, 10000], [100 - fp, 100], [s, s + fp], [q - p, q]];
    }
    return { q: text, ans: G.frac(p, q), wrong: fw(p, q, wr, 1), e: e };
  });

  T("pr.indep", PR, "GC", 2, function () {
    var F = G.sample([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4], [2, 5], [3, 5], [1, 6], [4, 5]], 3), nm = G.names(3), D = F[0][1] * F[1][1] * F[2][1];
    var s = F.map(function (f) { return f[0]; }), fl = F.map(function (f) { return f[1] - f[0]; });
    var none = fl[0] * fl[1] * fl[2], all = s[0] * s[1] * s[2];
    var one = s[0] * fl[1] * fl[2] + fl[0] * s[1] * fl[2] + fl[0] * fl[1] * s[2], two = s[0] * s[1] * fl[2] + s[0] * fl[1] * s[2] + fl[0] * s[1] * s[2];
    must(none + one + two + all === D, "pr.indep");
    var ctx = pick([["solve a certain problem", "solves it", "solve it"], ["hit a target with one shot", "hits it", "hit it"], ["clear an interview", "clears it", "clear it"]]);
    var kind = ri(0, 2), p = [one, two, two + all][kind], ask = ["exactly one of them", "exactly two of them", "at least two of them"][kind];
    return {
      q: nm[0] + ", " + nm[1] + " and " + nm[2] + " try, independently, to " + ctx[0] + ". Their probabilities of success are " + G.frac(F[0][0], F[0][1]) + ", " + G.frac(F[1][0], F[1][1]) + " and " + G.frac(F[2][0], F[2][1]) + " respectively. What is the probability that " + ask + " " + (kind === 0 ? ctx[1] : ctx[2]) + "?",
      ans: G.frac(p, D), wrong: fw(p, D, [[D - none, D], [[two, one, two][kind], D], [all, D], [[one + two, two + all, one + two][kind], D], [none, D], [D - p, D]], 1),
      e: "The failure probabilities are " + G.frac(fl[0], F[0][1]) + ", " + G.frac(fl[1], F[1][1]) + " and " + G.frac(fl[2], F[2][1]) + ". Over the common denominator " + D + ": none succeed " + none + ", exactly one " + one + ", exactly two " + two + ", all three " + all + " (these add to " + D + "). The required probability is " + eqf(p, D) + ". Each case needs every person's result, success or failure, multiplied in."
    };
  });

  T("pr.balls", PR, "GC", 2, function () {
    var r = ri(2, 6), b = ri(2, 6), g = ri(2, 5), n = r + b + g, tot = G.C(n, 3), kind = ri(0, 4), p, ask, e;
    var same = G.C(r, 3) + G.C(b, 3) + G.C(g, 3), diff = r * b * g;
    if (kind === 0) { p = diff; ask = "all three are of different colours"; e = "One ball of each colour: " + r + " × " + b + " × " + g + " = " + diff + " selections."; }
    else if (kind === 1) { p = G.C(r, 2) * (b + g); ask = "exactly two of them are red"; e = "Two reds and one non-red: C(" + r + ", 2) × " + (b + g) + " = " + p + " selections."; }
    else if (kind === 2) { p = same; ask = "all three are of the same colour"; e = "All red, all blue or all green: " + G.C(r, 3) + " + " + G.C(b, 3) + " + " + G.C(g, 3) + " = " + same + " selections."; }
    else if (kind === 3) { p = tot - G.C(b + g, 3); ask = "at least one of them is red"; e = "Use the complement. No red: C(" + (b + g) + ", 3) = " + G.C(b + g, 3) + " selections, so at least one red: " + tot + " − " + G.C(b + g, 3) + " = " + p + "."; }
    else { p = tot - same - diff; ask = "exactly two of them are of the same colour"; e = "Remove 'all the same' (" + same + ") and 'all different' (" + diff + ") from the total: " + tot + " − " + same + " − " + diff + " = " + p + " selections."; }
    if (p === 0 || p === tot) return this.make();
    return {
      q: "A bag contains " + r + " red, " + b + " blue and " + g + " green balls. Three balls are drawn at random together. What is the probability that " + ask + "?",
      ans: G.frac(p, tot), wrong: fw(p, tot, [[kind === 0 ? diff : kind === 1 ? r * r * (b + g) * 3 : kind === 2 ? r * r * r + b * b * b + g * g * g : kind === 3 ? n * n * n - (b + g) * (b + g) * (b + g) : p, kind === 4 ? tot * 2 : n * n * n], [tot - p, tot], [kind === 0 ? same : diff, tot], [kind === 1 ? G.C(r, 2) : kind === 3 ? r : p + same, kind === 3 ? n : tot], [p, tot + n]], 1),
      e: "Total selections: C(" + n + ", 3) = " + tot + ". " + e + " Probability = " + eqf(p, tot) + ". The balls are drawn together, so do not use the with-replacement total " + n + "³."
    };
  });

  var D2E = [
    ["the sum of the two numbers is a prime number", function (a, b) { return [2, 3, 5, 7, 11].indexOf(a + b) >= 0; }],
    ["the product of the two numbers is a perfect square", function (a, b) { return isSq(a * b); }],
    ["one of the two numbers is a multiple of the other", function (a, b) { return a % b === 0 || b % a === 0; }],
    ["the two numbers have no common factor greater than 1", function (a, b) { return G.gcd(a, b) === 1; }]
  ];
  [4, 6, 8, 9, 10, 12].forEach(function (k) { D2E.push(["the product of the two numbers is a multiple of " + k, function (a, b) { return a * b % k === 0; }]); });
  [3, 4, 5, 6].forEach(function (k) { D2E.push(["the larger of the two numbers (or their common value, if they are equal) is " + k, function (a, b) { return Math.max(a, b) === k; }]); });
  [2, 3, 4].forEach(function (k) { D2E.push(["the two numbers differ by at least " + k, function (a, b) { return Math.abs(a - b) >= k; }]); });
  [3, 4, 5].forEach(function (k) { D2E.push(["the sum of the two numbers is a multiple of " + k, function (a, b) { return (a + b) % k === 0; }]); });
  [8, 10, 12, 15].forEach(function (k) { D2E.push(["the product of the two numbers is less than " + k, function (a, b) { return a * b < k; }]); });
  T("pr.dice2", PR, "GC", 2, function () {
    var ev = pick(D2E), a, b, cnt = 0, un = 0, list = [], per = [];
    for (a = 1; a <= 6; a++) { var c = 0; for (b = 1; b <= 6; b++) if (ev[1](a, b)) { cnt++; c++; if (a <= b) un++; list.push("(" + a + ", " + b + ")"); } per.push("first number " + a + ": " + c); }
    var how = pick(["Two fair dice are rolled.", "A fair die is rolled twice.", "A red die and a blue die, both fair, are rolled together."]);
    return {
      q: how + " What is the probability that " + ev[0] + "?",
      ans: G.frac(cnt, 36), wrong: fw(cnt, 36, [[un, 21], [un, 36], [36 - cnt, 36], [cnt + 1, 36], [cnt - 1, 36], [cnt + 2, 36]], 1),
      e: "There are 36 equally likely ordered outcomes. Favourable: " + (cnt <= 12 ? list.join(", ") : per.join("; ")) + ". That is " + cnt + " outcomes, so the probability is " + eqf(cnt, 36) + ". Count (a, b) and (b, a) separately; treating them as one outcome is the usual error."
    };
  });

  T("pr.dice3", PR, "GC", 3, function () {
    var kind = ri(0, 8), k, name, f, note = "";
    if (kind <= 1) { k = ri(6, 15); name = "the sum of the three numbers is " + k; f = function (a, b, c) { return a + b + c === k; }; }
    else if (kind === 2) { k = ri(2, 6); name = "the largest of the three numbers is exactly " + k; f = function (a, b, c) { return Math.max(a, b, c) === k; }; note = "All three are at most " + k + " in " + k + "³ = " + k * k * k + " ways, and all are at most " + (k - 1) + " in " + (k - 1) + "³ = " + Math.pow(k - 1, 3) + " ways. The difference, " + (k * k * k - Math.pow(k - 1, 3)) + ", is the number of outcomes with largest value exactly " + k + ". "; }
    else if (kind === 3) { k = pick([0, 1, 2]); name = ["exactly two of the three numbers are equal", "the three numbers, in some order, form an arithmetic progression with a non-zero common difference", "each roll shows a larger number than the roll before it"][k]; f = [function (a, b, c) { return (a === b) + (b === c) + (a === c) === 1; }, function (a, b, c) { var s = [a, b, c].sort(); return s[1] - s[0] === s[2] - s[1] && s[0] !== s[1]; }, function (a, b, c) { return a < b && b < c; }][k]; note = ["Choose the repeated value (6), the other value (5) and the position of the odd one out (3): 6 × 5 × 3 = 90. ", "The possible sets are {1,2,3}, {2,3,4}, {3,4,5}, {4,5,6}, {1,3,5} and {2,4,6}, each in 3! = 6 orders: 36. ", "Any 3 different values can be chosen in C(6, 3) = 20 ways, and exactly one of their 6 orders is increasing: 20. "][k]; }
    else if (kind === 4) { k = ri(14, 16); name = "the sum of the three numbers is at least " + k; f = function (a, b, c) { return a + b + c >= k; }; }
    else if (kind === 5) { k = ri(1, 5); name = "the smallest of the three numbers is exactly " + k; f = function (a, b, c) { return Math.min(a, b, c) === k; }; note = "All three are at least " + k + " in " + (7 - k) + "³ = " + Math.pow(7 - k, 3) + " ways, and all are at least " + (k + 1) + " in " + (6 - k) + "³ = " + Math.pow(6 - k, 3) + " ways. The difference, " + (Math.pow(7 - k, 3) - Math.pow(6 - k, 3)) + ", is the number of outcomes with smallest value exactly " + k + ". "; }
    else if (kind === 6) { k = ri(5, 7); name = "the sum of the three numbers is at most " + k; f = function (a, b, c) { return a + b + c <= k; }; }
    else { k = ri(1, 4); name = "the largest number exceeds the smallest number by exactly " + k; f = function (a, b, c) { return Math.max(a, b, c) - Math.min(a, b, c) === k; }; }
    var a, b, c, cnt = 0, grp = {}, order = [];
    for (a = 1; a <= 6; a++) for (b = 1; b <= 6; b++) for (c = 1; c <= 6; c++) if (f(a, b, c)) { cnt++; var key = [a, b, c].sort().join(", "); if (!grp[key]) { grp[key] = 0; order.push(key); } grp[key]++; }
    if (cnt < 3) return this.make();
    if (!note) {
      if (order.length <= 12) note = "List the unordered triples with the number of orders of each: " + order.map(function (x) { return "{" + x + "} × " + grp[x]; }).join(", ") + ". ";
      else note = "For each smallest value m from 1 to " + (6 - k) + ", the numbers lie between m and m + " + k + " and both ends must appear: (" + (k + 1) + "³ − 2 × " + k + "³ + " + (k - 1) + "³) = " + (Math.pow(k + 1, 3) - 2 * Math.pow(k, 3) + Math.pow(k - 1, 3)) + " outcomes each. ";
    }
    return {
      q: "A fair die is rolled three times. What is the probability that " + name + "?",
      ans: G.frac(cnt, 216), wrong: fw(cnt, 216, [[order.length, 56], [order.length, 216], [cnt, 36], [cnt + 3, 216], [cnt - 3, 216], [cnt + 6, 216], [216 - cnt, 216]], 1),
      e: "There are 6³ = 216 equally likely ordered outcomes. " + note + "Favourable outcomes: " + cnt + ". Probability = " + eqf(cnt, 216) + "."
    };
  });

  var GEV = [[1, 6, "rolls a fair die", "a six"], [1, 3, "rolls a fair die", "a number greater than 4"], [1, 2, "tosses a fair coin", "a head"], [1, 6, "rolls two fair dice", "a total of 7"], [1, 4, "tosses two fair coins", "two heads"], [1, 9, "rolls two fair dice", "a total of 5"], [5, 36, "rolls two fair dice", "a total of 8"], [1, 12, "rolls two fair dice", "a total of 4"], [1, 4, "draws a card from a well-shuffled pack of 52 cards and then puts it back", "a spade"], [1, 13, "draws a card from a well-shuffled pack of 52 cards and then puts it back", "an ace"], [2, 5, "draws a ball from a bag of 2 red and 3 blue balls and then puts it back", "a red ball"], [3, 10, "draws a ball from a bag of 3 red and 7 blue balls and then puts it back", "a red ball"], [1, 8, "tosses three fair coins", "three heads"]];
  T("pr.game", PR, "GC", 3, function () {
    var kind = ri(0, 2), nm = G.names(3), p, q, text, e, wr;
    if (kind === 0) {
      var z = pick(GEV), u = z[0], v = z[1], w = v - u, who = pick([0, 1]);
      p = who ? w : v; q = 2 * v - u;
      text = nm[0] + " and " + nm[1] + " play a game in which they take turns, with " + nm[0] + " going first. On each turn the player " + z[2] + ". The first player to get " + z[3] + " wins. What is the probability that " + nm[who] + " wins?";
      e = "Let p = " + G.frac(u, v) + " be the chance of success on a turn and q = " + G.frac(w, v) + " the chance of failure. " + nm[0] + " wins on turn 1, 3, 5, ...: p + q²p + q⁴p + ... = p/(1 − q²) = " + G.frac(v, 2 * v - u) + ". " + (who ? nm[1] + " wins with the remaining probability, " + G.frac(w, 2 * v - u) + " (which is q times " + nm[0] + "'s chance)." : "The first player always has the edge; answering 1/2 or p is the trap.");
      wr = [[u, v], [1, 2], [who ? v : w, q], [u * w, v * v], [w, v]];
    } else if (kind === 1) {
      var F = G.sample([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [1, 5], [2, 5], [3, 5]], 2), u1 = F[0][0], v1 = F[0][1], u2 = F[1][0], v2 = F[1][1], den = v1 * v2 - (v1 - u1) * (v2 - u2), wh = pick([0, 1]);
      p = wh ? den - u1 * v2 : u1 * v2; q = den;
      text = nm[0] + " and " + nm[1] + " shoot at a target alternately, with " + nm[0] + " shooting first. " + nm[0] + " hits the target with probability " + G.frac(u1, v1) + " on each shot and " + nm[1] + " with probability " + G.frac(u2, v2) + ". The first to hit the target wins. What is the probability that " + nm[wh] + " wins?";
      e = "A full round in which both miss has probability " + G.frac(v1 - u1, v1) + " × " + G.frac(v2 - u2, v2) + " = " + G.frac((v1 - u1) * (v2 - u2), v1 * v2) + ". " + nm[0] + " wins with probability a + ra + r²a + ... = a/(1 − r), where a = " + G.frac(u1, v1) + " and r is that product: " + G.frac(u1 * v2, den) + ". " + (wh ? nm[1] + " wins with the rest: " + G.frac(den - u1 * v2, den) + "." : "") + " Comparing only the two hit probabilities ignores the advantage of shooting first.";
      wr = [[wh ? u1 * v2 : den - u1 * v2, den], [wh ? u2 : u1, wh ? v2 : v1], [wh ? (v1 - u1) * u2 : u1 * (v2 - u2), v1 * v2], [wh ? u2 * v1 : u1 * v2, u1 * v2 + u2 * v1], [1, 2]];
    } else {
      var y = pick(GEV), uu = y[0], vv = y[1], ww = vv - uu, d3 = vv * vv * vv - ww * ww * ww, t = ri(0, 2);
      p = [uu * vv * vv, uu * vv * ww, uu * ww * ww][t]; q = d3;
      text = nm[0] + ", " + nm[1] + " and " + nm[2] + " play a game in which they take turns in that order, again and again. On each turn the player " + y[2] + ". The first player to get " + y[3] + " wins. What is the probability that " + nm[t] + " wins?";
      e = "Let p = " + G.frac(uu, vv) + " and q = " + G.frac(ww, vv) + ". " + nm[0] + " wins with probability p + q³p + q⁶p + ... = p/(1 − q³) = " + G.frac(uu * vv * vv, d3) + ". Each later player needs one more failure first, so the three chances are in the ratio 1 : q : q², that is " + G.frac(uu * vv * vv, d3) + ", " + G.frac(uu * vv * ww, d3) + " and " + G.frac(uu * ww * ww, d3) + ". " + nm[t] + "'s chance is " + G.frac(p, q) + ".";
      wr = [[[uu * vv * ww, uu * vv * vv, uu * vv * ww][t], d3], [1, 3], [[uu, uu * ww, uu * ww * ww][t], [vv, vv * vv, vv * vv * vv][t]], [[uu * ww * ww, uu * ww * ww, uu * vv * vv][t], d3], [uu, vv]];
    }
    return { q: text, ans: G.frac(p, q), wrong: fw(p, q, wr, 1), e: e };
  });

  var EVE = [["the total is 7", function (a, b) { return a + b === 7; }], ["both dice show the same number", function (a, b) { return a === b; }], ["the total is 11", function (a, b) { return a + b === 11; }], ["the total is 5", function (a, b) { return a + b === 5; }], ["the total is 9", function (a, b) { return a + b === 9; }], ["the two numbers differ by exactly 1", function (a, b) { return Math.abs(a - b) === 1; }], ["the total is 3", function (a, b) { return a + b === 3; }], ["the total is 10 or more", function (a, b) { return a + b >= 10; }], ["the two numbers differ by exactly 3", function (a, b) { return Math.abs(a - b) === 3; }]];
  T("pr.ev", PR, "GC", 2, function () {
    var E = G.sample(EVE, 2), n1 = 0, n2 = 0, ov = 0, a, b;
    for (a = 1; a <= 6; a++) for (b = 1; b <= 6; b++) { var x = E[0][1](a, b), y = E[1][1](a, b); if (x) n1++; if (y) n2++; if (x && y) ov++; }
    if (ov || n1 === n2) return this.make();
    var X = 6 * ri(2, 20), Y = 6 * ri(2, 20), n3 = 36 - n1 - n2, nm = G.names(1)[0];
    if (X === Y) return this.make();
    var gl = function (v) { return (v > 0 ? "A gain of " : "A loss of ") + G.rs(Math.abs(v)); };
    var base = "In a game, " + nm + " rolls two fair dice. If " + E[0][0] + ", " + nm + " wins " + G.rs(X) + ". If " + E[1][0] + ", " + nm + " wins " + G.rs(Y) + ". ";
    var pr = "P(" + E[0][0] + ") = " + n1 + "/36 and P(" + E[1][0] + ") = " + n2 + "/36, and the two cannot happen together. ";
    if (pick([0, 1])) {
      var Z = ri(1, 15), Ev = (n1 * X + n2 * Y - n3 * Z) / 36;
      if (!G.isInt(Ev * 4) || Ev === 0) return this.make();
      var w = [-Ev, (n1 * X + n2 * Y) / 36, (X + Y - Z) / 3, (n1 * X + n2 * Y) / 36 - Z, Ev + 1, Ev - 1, 2 * Ev].filter(function (v) { return Math.abs(v) > 0.001; }).map(function (v) { return gl(G.round(v, 2)); });
      return { q: base + "In every other case " + nm + " loses " + G.rs(Z) + ". What is " + nm + "'s expected result per game?", ans: gl(Ev), wrong: w, e: pr + "Every other case has probability " + n3 + "/36. Expected value = (" + n1 + " × " + X + " + " + n2 + " × " + Y + " − " + n3 + " × " + Z + ")/36 = " + mn(n1 * X + n2 * Y - n3 * Z) + "/36 = " + mn(Ev) + ". So on average it is " + gl(Ev).toLowerCase() + " per game. Leaving out the " + n3 + " losing outcomes is the trap." };
    }
    var fee = (n1 * X + n2 * Y) / 36;
    if (!G.isInt(fee * 4)) return this.make();
    return { q: base + "Otherwise " + nm + " wins nothing. " + nm + " pays a fixed fee to play each game. What fee makes the game fair, so that the expected gain is zero?", ans: G.rs(fee), wrong: nw(fee, [(X + Y) / 2, (X + Y) / 36, (X + Y) / 3, fee * 36 / (n1 + n2), fee + 1, fee * 2], G.rs), e: pr + "Expected winnings = (" + n1 + " × " + X + " + " + n2 + " × " + Y + ")/36 = " + N(n1 * X + n2 * Y) + "/36 = " + N(fee) + ". A fair fee equals the expected winnings: " + G.rs(fee) + "." };
  });

  T("pr.pick3", PR, "GC", 3, function () {
    var n = ri(7, 21), kind = ri(0, 3), a, b, c, cnt = 0, tot = G.C(n, 3), od = Math.ceil(n / 2), ev = Math.floor(n / 2), f, name, e, wr;
    var r = [Math.floor(n / 3), Math.floor((n + 2) / 3), Math.floor((n + 1) / 3)];
    var test = [function (a, b, c) { return b - a === c - b; }, function (a, b, c) { return (a + b + c) % 2 === 0; }, function (a, b, c) { return (a + b + c) % 3 === 0; }, function (a, b, c) { return b - a > 1 && c - b > 1; }][kind];
    for (a = 1; a <= n; a++) for (b = a + 1; b <= n; b++) for (c = b + 1; c <= n; c++) if (test(a, b, c)) cnt++;
    if (kind === 0) { f = G.C(od, 2) + G.C(ev, 2); name = "the three numbers, written in increasing order, form an arithmetic progression"; e = "The smallest and largest numbers fix the middle one, which is their average, so they must be both odd or both even. There are " + od + " odd and " + ev + " even numbers: C(" + od + ", 2) + C(" + ev + ", 2) = " + f + " progressions."; wr = [[n - 2, tot], [f * 2, tot], [G.C(od, 2), tot], [f, G.C(n, 2)]]; }
    else if (kind === 1) { f = G.C(ev, 3) + ev * G.C(od, 2); name = "the sum of the three numbers is even"; e = "The sum is even when all three are even or exactly two are odd. There are " + od + " odd and " + ev + " even numbers: C(" + ev + ", 3) + " + ev + " × C(" + od + ", 2) = " + G.C(ev, 3) + " + " + ev * G.C(od, 2) + " = " + f + "."; wr = [[1, 2], [G.C(ev, 3), tot], [ev * G.C(od, 2), tot], [tot - f, tot]]; }
    else if (kind === 2) { f = G.C(r[0], 3) + G.C(r[1], 3) + G.C(r[2], 3) + r[0] * r[1] * r[2]; name = "the sum of the three numbers is divisible by 3"; e = "Sort the numbers by remainder on division by 3: remainder 0: " + r[0] + ", remainder 1: " + r[1] + ", remainder 2: " + r[2] + ". The sum is a multiple of 3 if all three have the same remainder or all three have different remainders: C(" + r[0] + ", 3) + C(" + r[1] + ", 3) + C(" + r[2] + ", 3) + " + r[0] + " × " + r[1] + " × " + r[2] + " = " + f + "."; wr = [[1, 3], [r[0] * r[1] * r[2], tot], [f - r[0] * r[1] * r[2], tot], [tot - f, tot]]; }
    else { f = G.C(n - 2, 3); name = "no two of the three numbers are consecutive"; e = "Picking 3 numbers with no two consecutive from " + n + " is the same as placing 3 chosen items in the gaps around " + (n - 3) + " unchosen ones: C(" + (n - 2) + ", 3) = " + f + "."; wr = [[G.C(n - 3, 3), tot], [tot - f, tot], [tot - (n - 2), tot], [tot - (n - 1) * (n - 2), tot]]; }
    must(f === cnt, "pr.pick3");
    if (cnt === 0 || cnt === tot) return this.make();
    return {
      q: "Three different numbers are chosen at random from the integers 1 to " + n + ". What is the probability that " + name + "?",
      ans: G.frac(cnt, tot), wrong: fw(cnt, tot, wr, 1),
      e: "There are C(" + n + ", 3) = " + tot + " equally likely selections. " + e + " Probability = " + eqf(cnt, tot) + "."
    };
  });

  /* ================= SET THEORY ================= */
  var SET = "Set Theory";
  var TWO = [["like tea", "like coffee", "people", "In a group of"], ["play cricket", "play football", "students", "In a class of"], ["read the Hindi newspaper", "read the English newspaper", "families", "In a colony of"], ["own a laptop", "own a tablet", "employees", "In an office of"], ["passed Physics", "passed Chemistry", "candidates", "Among"]];
  var THREE = [["cricket", "football", "hockey", "play", "students", "In a school of"], ["tea", "coffee", "milk", "drink", "people", "In a survey of"], ["Hindi", "English", "Marathi", "speak", "residents", "In a housing society of"], ["Physics", "Chemistry", "Biology", "have opted for", "students", "In a college batch of"], ["the Times", "the Hindu", "the Mint", "read", "households", "In a locality of"]];

  T("set.two.range", SET, "GC", 2, function () {
    var z = pick(TWO), Nn = 5 * ri(8, 40), a = ri(Math.ceil(0.35 * Nn), Math.floor(0.9 * Nn)), b = ri(Math.ceil(0.35 * Nn), Math.floor(0.9 * Nn)), kind = ri(0, 4);
    if (a === b || a + b <= Nn + 2) return this.make();
    var lo = a + b - Nn, hi = Math.min(a, b), base = z[3] + " " + Nn + " " + z[2] + ", " + a + " " + z[0] + " and " + b + " " + z[1] + ". ";
    var both = "The number in both groups is at least " + a + " + " + b + " − " + Nn + " = " + lo + " (when everyone is in at least one group) and at most " + hi + " (when the smaller group lies inside the larger). ";
    var q, ans, c, e;
    if (kind === 0) { q = "What is the difference between the largest and the smallest possible number of " + z[2] + " who are in both groups?"; ans = hi - lo; c = [hi, lo, Math.abs(a - b), Nn - hi]; e = both + "The difference is " + hi + " − " + lo + " = " + ans + "."; }
    else if (kind === 1) { q = "What is the largest possible number of " + z[2] + " who are in neither group?"; ans = Nn - Math.max(a, b); c = [Nn - hi, lo, Math.abs(a - b), Nn - Math.max(a, b) - lo > 0 ? Nn - Math.max(a, b) - lo : hi - lo + 1]; e = "Those in neither group are " + Nn + " − (those in at least one). The number in at least one group is smallest when the smaller group lies wholly inside the larger: " + Math.max(a, b) + ". So at most " + Nn + " − " + Math.max(a, b) + " = " + ans + " are in neither. The sum " + (a + b) + " exceeding " + Nn + " does not force 'neither' to be zero."; }
    else if (kind === 2) { var k = ri(2, Nn - Math.max(a, b) - 1); if (!(k >= 2)) return this.make(); q = "If at least " + k + " of the " + z[2] + " are in neither group, what is the smallest possible number who are in both groups?"; ans = lo + k; c = [lo, lo - k, hi - k, k, hi]; e = "At most " + Nn + " − " + k + " = " + (Nn - k) + " are in at least one group. Both = " + a + " + " + b + " − (at least one) ≥ " + (a + b) + " − " + (Nn - k) + " = " + ans + ". Using " + Nn + " instead of " + (Nn - k) + " gives " + lo + ", which is too small."; }
    else if (kind === 3) { q = "What is the largest possible number of " + z[2] + " who are in exactly one of the two groups?"; ans = 2 * Nn - a - b; c = [Nn, a + b - 2 * lo + lo, Math.abs(a - b), Nn - lo + 1, lo]; e = both + "Exactly one = " + a + " + " + b + " − 2 × both, which is largest when 'both' is smallest: " + (a + b) + " − 2 × " + lo + " = " + ans + "."; }
    else { q = "What is the smallest possible number of " + z[2] + " who are in exactly one of the two groups?"; ans = Math.abs(a - b); c = [2 * Nn - a - b, lo, Nn - hi, hi - lo, Nn - Math.max(a, b)]; e = both + "Exactly one = " + a + " + " + b + " − 2 × both, which is smallest when 'both' is largest: " + (a + b) + " − 2 × " + hi + " = " + ans + "."; }
    return { q: base + q, ans: N(ans), wrong: nw(ans, c), e: e };
  });

  T("set.two.cond", SET, "GC", 2, function () {
    var p = pick([20, 25, 40, 50, 60, 75, 80]), q = pick([20, 25, 40, 50, 60, 75, 80]), B = 12 * ri(1, 6), x = ri(4, 60);
    if (p === q) return this.make();
    var H = 100 * B / p, E = 100 * B / q, Nn = H + E - B + x, kind = ri(0, 2);
    var z = pick([["own a car", "own a scooter", "families", "In a housing society of"], ["speak Tamil", "speak Kannada", "employees", "In a company of"], ["play chess", "play carrom", "members", "In a club of"], ["study French", "study German", "students", "In an institute of"]]);
    var ans = [B, H - B, H + E - 2 * B][kind], ask = ["both " + z[0] + " and " + z[1], z[0] + " but do not " + z[1], "do exactly one of the two"][kind];
    var co = function (u, v) { var f = G.frac(u, v); return f === "1" ? "b" : f.indexOf("/") >= 0 ? "(" + f + ")b" : f + "b"; };
    var cf = co(100 * q + 100 * p - p * q, p * q);
    return {
      q: z[3] + " " + Nn + " " + z[2] + ", " + p + "% of those who " + z[0] + " also " + z[1] + ", and " + q + "% of those who " + z[1] + " also " + z[0] + ". " + x + " " + z[2] + " do neither. How many " + z[2] + " " + ask + "?",
      ans: N(ans), wrong: nw(ans, [[H, E, H + E - B][kind], [H - B, B, H + E][kind], [E - B, E - B, Nn - x - B][kind], Nn - x, ans + 6, ans - 4]),
      e: "Let b do both. Then those who " + z[0] + " number b ÷ " + p + "% = " + co(100, p) + ", and those who " + z[1] + " number b ÷ " + q + "% = " + co(100, q) + ". At least one: " + co(100, p) + " + " + co(100, q) + " − b = " + cf + " = " + Nn + " − " + x + " = " + (Nn - x) + ", so b = " + B + ". The two groups are " + H + " and " + E + ", so the answer is " + ans + ". The percentages are of each group, not of the " + Nn + "."
    };
  });

  function regions3() {
    var r = { a: ri(5, 30), b: ri(5, 30), c: ri(5, 30), ab: ri(2, 12), bc: ri(2, 12), ca: ri(2, 12), abc: ri(2, 8) };
    r.A = r.a + r.ab + r.ca + r.abc; r.B = r.b + r.ab + r.bc + r.abc; r.C = r.c + r.bc + r.ca + r.abc;
    r.I = r.a + r.b + r.c; r.II = r.ab + r.bc + r.ca; r.III = r.abc; r.S = r.A + r.B + r.C;
    return r;
  }
  T("set.three.regions", SET, "GC", 2, function () {
    var r = regions3(), z = pick(THREE), none = ri(0, 15), Nn = r.I + r.II + r.III + none, kind = ri(0, 4);
    var AB = r.ab + r.abc, BC = r.bc + r.abc, CA = r.ca + r.abc, S2 = AB + BC + CA, t = r.abc, un = r.S - S2 + t;
    var ans = [r.I, r.II, none, r.a, r.II + r.III][kind];
    if (kind === 2 && none === 0) return this.make();
    must(r.S - 2 * S2 + 3 * t === r.I && S2 - 3 * t === r.II && un === Nn - none && r.A - AB - CA + t === r.a, "set.three.regions");
    var ask = [z[3] + " exactly one of the three", z[3] + " exactly two of the three", z[3] + " none of the three", z[3] + " only " + z[0], z[3] + " at least two of the three"][kind];
    var c = [[r.S - S2, r.S - 2 * S2, un, r.S - 2 * S2 + t], [S2, S2 - t, S2 - 2 * t, S2 - 3 * t + 3], [Nn - (r.S - S2), Nn - r.S + S2 + 2 * t, Nn - un + t, none + t], [r.A - AB - CA, r.A - AB - CA - t, r.A - t, r.A - AB], [S2, S2 - 3 * t, S2 - t, S2 + t]][kind];
    var e = ["Exactly one = (sum of the three) − 2 × (sum of the pairs) + 3 × (all three) = " + r.S + " − 2 × " + S2 + " + 3 × " + t + " = " + r.I + ". Each pair figure already includes the " + t + " who are in all three, which is why the correction is needed.", "The three pair figures total " + S2 + ", and each includes the " + t + " who are in all three. Exactly two = " + S2 + " − 3 × " + t + " = " + r.II + ".", "At least one = " + r.S + " − " + S2 + " + " + t + " = " + un + ". None = " + Nn + " − " + un + " = " + none + ". Forgetting to add back the " + t + " is the usual slip.", "Only " + z[0] + " = " + r.A + " − " + AB + " − " + CA + " + " + t + " = " + r.a + ". The " + t + " in all three were subtracted twice, so they are added back once.", "The three pair figures total " + S2 + ", which counts the " + t + " in all three 3 times. At least two = " + S2 + " − 2 × " + t + " = " + (r.II + r.III) + "."][kind];
    return {
      q: z[5] + " " + Nn + " " + z[4] + ", " + r.A + " " + z[3] + " " + z[0] + ", " + r.B + " " + z[3] + " " + z[1] + " and " + r.C + " " + z[3] + " " + z[2] + ". Of these, " + AB + " " + z[3] + " both " + z[0] + " and " + z[1] + ", " + BC + " " + z[3] + " both " + z[1] + " and " + z[2] + ", " + CA + " " + z[3] + " both " + z[0] + " and " + z[2] + ", and " + t + " " + z[3] + " all three. How many " + z[4] + " " + ask + "?",
      ans: N(ans), wrong: nw(ans, c), e: e
    };
  });

  T("set.three.sum", SET, "GC", 2, function () {
    var r = regions3(), z = pick(THREE), Nn = r.I + r.II + r.III, kind = ri(0, 2);
    var base = z[5] + " " + Nn + " " + z[4] + ", everyone " + (z[3] === "have opted for" ? "has opted for" : z[3] + "s") + " at least one of " + z[0] + ", " + z[1] + " and " + z[2] + ". " + r.A + " " + z[3] + " " + z[0] + ", " + r.B + " " + z[3] + " " + z[1] + " and " + r.C + " " + z[3] + " " + z[2] + ". ";
    var idea = "Let x, y and z be the numbers in exactly one, exactly two and all three groups. Then x + y + z = " + Nn + " and x + 2y + 3z = " + r.A + " + " + r.B + " + " + r.C + " = " + r.S + ". Subtracting, y + 2z = " + (r.S - Nn) + ". ";
    if (kind === 0) return { q: base + "If " + r.II + " " + z[4] + " " + z[3] + " exactly two of the three, how many " + z[3] + " all three?", ans: N(r.III), wrong: nw(r.III, [r.S - Nn - r.II, r.S - Nn, (r.S - Nn) / 2, r.II / 2, r.III + 2]), e: idea + "With y = " + r.II + ", 2z = " + (r.S - Nn - r.II) + " and z = " + r.III + ". Forgetting to halve is the usual slip." };
    if (kind === 1) return { q: base + "If " + r.III + " " + z[4] + " " + z[3] + " all three, how many " + z[3] + " exactly one of the three?", ans: N(r.I), wrong: nw(r.I, [r.II, Nn - r.III, Nn - (r.S - Nn), r.I + r.III, r.I - r.III]), e: idea + "With z = " + r.III + ", y = " + (r.S - Nn) + " − " + 2 * r.III + " = " + r.II + ". So x = " + Nn + " − " + r.II + " − " + r.III + " = " + r.I + "." };
    return { q: base + "If " + r.I + " " + z[4] + " " + z[3] + " exactly one of the three, how many " + z[3] + " all three?", ans: N(r.III), wrong: nw(r.III, [r.II, r.S - Nn, Nn - r.I, (r.S - Nn) / 2, r.III + 3]), e: idea + "Also y + z = " + Nn + " − " + r.I + " = " + (Nn - r.I) + ". Subtracting this from y + 2z = " + (r.S - Nn) + " gives z = " + r.III + "." };
  });

  T("set.three.ratio", SET, "GC", 3, function () {
    var z = pick(THREE), k = ri(2, 5), t = ri(2, 9);
    // build regions directly so that exactly two = k × all three
    var II = k * t, ab = ri(1, II - 2), bc = ri(1, II - ab - 1), ca = II - ab - bc, a = ri(5, 30), b = ri(5, 30), c = ri(5, 30), none = ri(3, 20);
    var A = a + ab + ca + t, B = b + ab + bc + t, C = c + bc + ca + t, S = A + B + C, I = a + b + c, Nn = I + II + t + none, kind = ri(0, 2);
    var ans = [I, t, II][kind], ask = ["exactly one of the three", "all three", "exactly two of the three"][kind];
    return {
      q: z[5] + " " + Nn + " " + z[4] + ", " + A + " " + z[3] + " " + z[0] + ", " + B + " " + z[3] + " " + z[1] + " and " + C + " " + z[3] + " " + z[2] + ", while " + none + " " + z[3] + " none of the three. The number who " + z[3] + " exactly two of the three is " + k + " times the number who " + z[3] + " all three. How many " + z[4] + " " + z[3] + " " + ask + "?",
      ans: N(ans), wrong: nw(ans, [[Nn - (k + 1) * t, t, II, I + none, I - t], [(S - Nn) / (k + 2), (S - Nn + none) / (k + 1), II, t + 2, (S - Nn + none) / 2], [t, (k + 1) * t, k * (S - Nn) / (k + 2), II + k, I]][kind]),
      e: "Let x, y and z be the numbers in exactly one, exactly two and all three. Those in at least one: x + y + z = " + Nn + " − " + none + " = " + (Nn - none) + ". Counting memberships: x + 2y + 3z = " + S + ". Subtracting, y + 2z = " + (S - Nn + none) + ". With y = " + k + "z this gives " + (k + 2) + "z = " + (S - Nn + none) + ", so z = " + t + ", y = " + II + " and x = " + I + ". Forgetting to remove the " + none + " who are in none is the trap."
    };
  });

  T("set.three.minmax", SET, "GC", 3, function () {
    var z = pick(THREE), Nn = 10 * ri(5, 12), wantMin = pick([0, 1]), lo = wantMin ? 0.6 : 0.35, hiF = wantMin ? 0.95 : 0.85;
    var g = function () { return 5 * ri(Math.ceil(lo * Nn / 5), Math.floor(hiF * Nn / 5)); }, a = g(), b = g(), c = g(), S = a + b + c, X = S - Nn, ms = Math.min(a, b, c);
    if (X <= 2 || a === b || b === c || a === c) return this.make();
    var mnv = -1, mxv = -1, t, x, y;
    for (t = 0; t <= ms; t++) {
      var rem = X - 2 * t, ok = false; if (rem < 0) break;
      for (x = 0; x <= rem && !ok; x++) for (y = 0; y <= rem - x; y++) { var w = rem - x - y; if (a - t - x - w >= 0 && b - t - x - y >= 0 && c - t - y - w >= 0) { ok = true; break; } }
      if (ok) { if (mnv < 0) mnv = t; mxv = t; }
    }
    var expMax = Math.min(Math.floor(X / 2), ms), expMin = Math.max(0, X - Nn);
    if (mnv !== expMin || mxv !== expMax) return this.make();
    if (wantMin && mnv === 0) return this.make();
    var base = z[5] + " " + Nn + " " + z[4] + ", everyone " + (z[3] === "have opted for" ? "has opted for" : z[3] + "s") + " at least one of " + z[0] + ", " + z[1] + " and " + z[2] + ". " + a + " " + z[3] + " " + z[0] + ", " + b + " " + z[3] + " " + z[1] + " and " + c + " " + z[3] + " " + z[2] + ". ";
    var idea = "Let x, y and z be the numbers in exactly one, exactly two and all three. Then x + y + z = " + Nn + " and x + 2y + 3z = " + S + ", so y + 2z = " + X + ". ";
    if (wantMin) return { q: base + "What is the smallest possible number of " + z[4] + " who " + z[3] + " all three?", ans: N(mnv), wrong: nw(mnv, [Math.floor(X / 2), a + b - Nn, ms, X - Nn + 5, mnv + 10, mnv / 2]), e: idea + "To make z small, make y large, but x = " + Nn + " − y − z cannot be negative. With y = " + X + " − 2z, x = z − " + (X - Nn) + " ≥ 0, so z ≥ " + mnv + ". Quick form: sum − 2 × total = " + S + " − " + 2 * Nn + " = " + mnv + "." };
    return { q: base + "What is the largest possible number of " + z[4] + " who " + z[3] + " all three?", ans: N(mxv), wrong: nw(mxv, [ms === mxv ? Math.floor(X / 2) : ms, X, X - Nn > 0 ? X - Nn : mxv + 5, mxv - 5, mxv + 10, Math.floor(X / 3)]), e: idea + "To make z large, make y as small as possible: z ≤ " + X + "/2, so z ≤ " + Math.floor(X / 2) + ". Also z cannot exceed the smallest group, " + ms + ". So the largest possible value is " + mxv + "." + (ms > mxv ? " Answering " + ms + " (the smallest group) ignores the fact that everyone is in at least one group and the total is fixed." : "") };
  });

  T("set.four", SET, "GC", 3, function () {
    var Nn = pick([60, 80, 100, 120, 140, 160, 200]), subj = G.sample(["Maths", "Physics", "Chemistry", "Biology", "English", "Economics", "History"], 4);
    var v = [0, 0, 0, 0].map(function () { return Nn * pick([55, 60, 65, 70, 75, 80, 85, 90, 95]) / 100; }), S = v[0] + v[1] + v[2] + v[3];
    var srt = v.slice().sort(function (x, y) { return y - x; }), top3 = srt[0] + srt[1] + srt[2], kind = pick([0, 1, 1]);
    var all4 = S - 3 * Nn, b1 = top3 - 2 * Nn, b2 = Math.ceil((S - 2 * Nn) / 2), at3 = Math.max(0, b1, b2);
    var base = "In an examination taken by " + Nn + " students, " + v[0] + " passed " + subj[0] + ", " + v[1] + " passed " + subj[1] + ", " + v[2] + " passed " + subj[2] + " and " + v[3] + " passed " + subj[3] + ". ";
    if (kind === 0) {
      if (all4 <= 0) return this.make();
      return { q: base + "What is the smallest possible number of students who passed all four subjects?", ans: N(all4), wrong: nw(all4, [srt[3], S - 2 * Nn, at3 === all4 ? all4 + 5 : at3, Nn - srt[3], all4 + 10, all4 / 2]), e: "Count failures. The numbers failing each subject are " + v.map(function (x) { return Nn - x; }).join(", ") + ", a total of " + (4 * Nn - S) + ". At most " + (4 * Nn - S) + " students fail something (if no one fails twice), so at least " + Nn + " − " + (4 * Nn - S) + " = " + all4 + " pass everything. Quick form: sum − 3 × total = " + S + " − " + 3 * Nn + "." };
    }
    if (at3 <= 0 || at3 === all4) return this.make();
    return {
      q: base + "What is the smallest possible number of students who passed at least three of the four subjects?", ans: N(at3), wrong: nw(at3, [all4 > 0 ? all4 : S - 2 * Nn, S - 2 * Nn, b1 === at3 ? b2 : (b1 > 0 ? b1 : srt[3]), srt[3], at3 + 10, at3 - 5]),
      e: "There are " + S + " passes in all. Let m students pass 3 or more (at most 4 passes each) and the rest pass at most 2 each. Then " + S + " ≤ 4m + 2(" + Nn + " − m), so m ≥ " + N((S - 2 * Nn) / 2) + (b2 !== (S - 2 * Nn) / 2 ? ", that is m ≥ " + b2 : "") + ". " + (b1 > 0 ? "Now look only at the three subjects with the most passes (" + top3 + " passes): a student with at most 2 passes in all supplies at most 2 of these and anyone else at most 3, so " + top3 + " ≤ 3m + 2(" + Nn + " − m) and m ≥ " + b1 + ". " : "") + (b1 > b2 ? "The second bound is the larger one, and it can be reached, so the answer is " : "This bound can be reached, so the answer is ") + at3 + ". The minimum for all four subjects (sum − 3 × total) answers a different question."
    };
  });

  /* ================= STATISTICS ================= */
  var ST = "Statistics";

  T("st.remove", ST, "GC", 2, function () {
    var kind = ri(0, 2), n, m, i;
    if (kind === 0) {
      var m2, x, y, d;
      for (i = 0; i < 500; i++) { n = ri(8, 25); m2 = ri(20, 60); y = ri(10, 80); d = ri(2, 24); x = y + d; m = ((n - 2) * m2 + x + y) / n; if (G.isInt(m) && m !== m2) break; }
      if (i === 500) return this.make();
      return { q: "The mean of " + n + " numbers is " + m + ". When two of the numbers are removed, the mean of the remaining numbers is " + m2 + ". If one of the removed numbers is " + d + " more than the other, what is the larger of the two removed numbers?", ans: N(x), wrong: nw(x, [y, (x + y) / 2, x + y, x + d, (x + y + d), x - 2]), e: "Original total = " + n + " × " + m + " = " + n * m + ". Remaining total = " + (n - 2) + " × " + m2 + " = " + (n - 2) * m2 + ". The two removed numbers add to " + (x + y) + " and differ by " + d + ", so they are " + y + " and " + x + ". The larger is " + x + "." };
    }
    if (kind === 1) {
      n = pick([10, 20, 25, 40, 50]); m = ri(30, 80); var a = ri(20, 95), a1 = ri(20, 95), b = ri(20, 95), b1 = ri(20, 95), delta = a - a1 + b - b1;
      if (a === a1 || b === b1 || delta === 0 || Math.abs(a - a1) === Math.abs(b - b1)) return this.make();
      var corr = m + delta / n;
      return { q: "The mean of " + n + " observations was calculated as " + m + ". It was later found that two observations had been copied wrongly: " + a + " was written as " + a1 + ", and " + b + " was written as " + b1 + ". What is the correct mean?", ans: N(corr), wrong: nw(corr, [m - delta / n, m + delta, m + (a - a1) / n, m + (Math.abs(a - a1) + Math.abs(b - b1)) / n, m + delta / (n - 2), corr + 0.5]), e: "The wrong total is " + n + " × " + m + " = " + n * m + ". Correct it by removing the wrong entries and adding the right ones: " + n * m + " − " + a1 + " − " + b1 + " + " + a + " + " + b + " = " + (n * m + delta) + ". Correct mean = " + (n * m + delta) + " ÷ " + n + " = " + N(corr) + ". Applying the correction in the wrong direction is the usual slip." };
    }
    var k, p, q, xm;
    for (i = 0; i < 500; i++) { k = ri(4, 9); n = 2 * k - 1; p = ri(20, 70); q = ri(20, 70); m = ri(20, 70); xm = k * p + k * q - n * m; if (xm >= 5 && xm <= 150 && p !== q && xm !== m) break; }
    if (i === 500) return this.make();
    var ord = ["", "", "", "", "4th", "5th", "6th", "7th", "8th", "9th"][k];
    return { q: n + " numbers are written in a row and their mean is " + m + ". The mean of the first " + k + " numbers is " + p + " and the mean of the last " + k + " numbers is " + q + ". What is the " + ord + " number?", ans: N(xm), wrong: nw(xm, [(p + q) / 2, m, k * p + k * q - (n + 1) * m, Math.abs(n * m - (k - 1) * (p + q)), xm + k, xm - k]), e: "The first " + k + " and the last " + k + " numbers overlap in exactly one number, the " + ord + ". Sum of first " + k + " = " + k * p + ", sum of last " + k + " = " + k * q + ", and the sum of all " + n + " is " + n * m + ". So the " + ord + " number = " + k * p + " + " + k * q + " − " + n * m + " = " + xm + "." };
  });

  T("st.max", ST, "GC", 3, function () {
    var n = pick([5, 7, 9]), k = (n - 1) / 2, M = ri(k + 3, 40), m = ri(M + 1, M + 12), distinct = pick([0, 1, 1]);
    var Ld = n * m - k * k - k * M, Ln = n * m - k - k * M, ans = distinct ? Ld : Ln;
    if (Ld <= M + k) return this.make();
    var low = [], mid = [], i;
    for (i = 1; i <= k; i++) low.push(distinct ? i : 1);
    for (i = 1; i < k; i++) mid.push(distinct ? M + i : M);
    var others = low.concat([M], mid), sum = others.reduce(function (s, v) { return s + v; }, 0);
    must(n * m - sum === ans, "st.max");
    return {
      q: "The mean of " + n + (distinct ? " different positive integers" : " positive integers, not necessarily different,") + " is " + m + " and their median is " + M + ". What is the greatest possible value of the largest of these integers?",
      ans: N(ans), wrong: nw(ans, [distinct ? Ln : Ld, n * m - k * (k + 1) / 2 - k * M, n * m - (n - 1) * M, n * m - k - M, n * m - k * M, ans - k]),
      e: "The total is " + n + " × " + m + " = " + n * m + ". To make the largest as big as possible, make the other " + (n - 1) + " as small as possible while keeping the median " + M + ": " + others.join(", ") + ". These add up to " + sum + ", so the largest is " + n * m + " − " + sum + " = " + ans + ". The numbers above the median cannot be smaller than " + (distinct ? "the median plus 1, 2, ..." : "the median itself") + ", which is the step most often missed."
    };
  });

  T("st.sdtrans", ST, "GC", 2, function () {
    var kind = ri(0, 2), m = ri(10, 60), s = ri(2, 12), a = pick([-5, -4, -3, -2, 2, 3, 4, 5]), b = ri(1, 20), sub = pick([0, 1]), bb = sub ? -b : b;
    var op = "multiplied by " + mn(a) + " and then " + (sub ? "reduced by " : "increased by ") + b;
    var ms = function (x, y) { return "Mean " + mn(x) + ", SD " + N(y); };
    if (kind === 0) return {
      q: "A data set has mean " + m + " and standard deviation " + s + ". Each value in the set is " + op + ". What are the mean and standard deviation of the new set?",
      ans: ms(a * m + bb, Math.abs(a) * s), wrong: [ms(a * m + bb, Math.abs(Math.abs(a) * s + bb) || s), ms(a * m + bb, s), ms(a * m + bb, a * a * s), ms(a * m, Math.abs(a) * s), ms(a * m + bb, Math.abs(a) * s + 1), ms(m + bb, Math.abs(a) * s)],
      e: "The mean follows the same rule as the values: " + mn(a) + " × " + m + " " + (sub ? "− " : "+ ") + b + " = " + mn(a * m + bb) + ". Adding or subtracting a constant shifts every value equally and leaves the spread unchanged. Multiplying by " + mn(a) + " multiplies the spread by |" + mn(a) + "| = " + Math.abs(a) + ", so the SD is " + Math.abs(a) * s + "." + (a < 0 ? " An SD is never negative." : "")
    };
    if (kind === 1) return {
      q: "The standard deviation of a data set is " + s + ". Each value in the set is " + op + ". What is the variance of the new set?",
      ans: N(a * a * s * s), wrong: nw(a * a * s * s, [Math.abs(a) * s * s, Math.abs(a) * s, a * a * s * s + bb, a * a * s, Math.pow(Math.abs(a) * s + bb, 2), s * s]),
      e: "The constant " + b + " does not affect spread. Multiplying by " + mn(a) + " multiplies the SD by " + Math.abs(a) + ", giving " + Math.abs(a) * s + ". Variance = SD² = " + a * a * s * s + ". Equivalently the variance is multiplied by (" + mn(a) + ")² = " + a * a + "."
    };
    var k = pick([5, 10, 15, 20, 25]), c = pick([50, 60, 100, 200, 500]);
    return {
      q: "The marks in a test have mean " + m + " and standard deviation " + s + ". Each mark x is converted to a scaled score " + k + "(x − " + m + ")/" + s + " + " + c + ". What are the mean and standard deviation of the scaled scores?",
      ans: ms(c, k), wrong: [ms(c, k * s), ms(c + k, k), ms(c, s), ms(0, 1), ms(c + m, k), ms(c, k + s)],
      e: "(x − " + m + ")/" + s + " has mean 0 and SD 1, because subtracting the mean centres the data and dividing by the SD scales the spread to 1. Multiplying by " + k + " makes the SD " + k + ", and adding " + c + " makes the mean " + c + " without changing the SD."
    };
  });

  T("st.sdap", ST, "GC", 2, function () {
    var n = ri(3, 12), d = ri(1, 7), a0 = ri(1, 30), ph = ri(0, 2), desc;
    if (ph === 0) { if (d < 2) return this.make(); desc = n + " consecutive multiples of " + d; }
    else if (ph === 1) desc = "the " + n + " numbers " + a0 + ", " + (a0 + d) + ", " + (a0 + 2 * d) + ", ..., " + (a0 + (n - 1) * d) + ", which increase in equal steps";
    else { d = 2; desc = n + " consecutive " + pick(["odd", "even"]) + " integers"; }
    var vn = d * d * (n * n - 1), rad = 3 * (n * n - 1), dev = [], i, ss = 0;
    for (i = 0; i < n; i++) { var x = (i - (n - 1) / 2) * d; ss += x * x; }
    must(Math.abs(ss / n - vn / 12) < 1e-9, "st.sdap");
    var why = "Only the gaps matter, not where the numbers start. For " + n + " equally spaced numbers with gap " + d + ", the deviations from the mean are symmetric and their squares add up to " + N(ss) + ", so the variance is " + N(ss) + " ÷ " + n + " = " + G.frac(vn, 12) + " (in general d²(n² − 1)/12). ";
    if (pick([0, 1, 1])) return { q: "What is the standard deviation of " + desc + "?", ans: surd(d, 6, rad), wrong: sW(d, 6, rad, [G.frac(vn, 12), G.frac(d * (n - 1), 2), n % 2 ? G.frac(d * (n * n - 1), 4 * n) : G.frac(d * n, 4), surd(d, 6, 3 * n * n)]), e: why + "The standard deviation is its square root, " + surd(d, 6, rad) + "." };
    return { q: "What is the variance of " + desc + "?", ans: G.frac(vn, 12), wrong: fw(vn, 12, [[vn, 6], [d * d * n * n, 12], [d * (n * n - 1), 12], [d * d * (n - 1) * (n - 1), 4], [d * d * (n * n - 1), 12 * (n - 1) / n === Math.round(12 * (n - 1) / n) ? 12 * (n - 1) / n : 11]]), e: why + "Dividing by n − 1 instead of n, or using the range, gives a different number." };
  });

  T("st.groups", ST, "GC", 2, function () {
    var i, sz, mm, p, q, r, all, tot;
    for (i = 0; i < 4000; i++) {
      sz = G.sample([10, 12, 15, 18, 20, 24, 25, 30, 36, 40], 3); mm = [ri(40, 90), ri(40, 90), ri(40, 90)];
      p = (sz[0] * mm[0] + sz[1] * mm[1]) / (sz[0] + sz[1]); q = (sz[1] * mm[1] + sz[2] * mm[2]) / (sz[1] + sz[2]); r = (sz[0] * mm[0] + sz[2] * mm[2]) / (sz[0] + sz[2]);
      tot = sz[0] * mm[0] + sz[1] * mm[1] + sz[2] * mm[2]; all = tot / (sz[0] + sz[1] + sz[2]);
      if (G.isInt(p) && G.isInt(q) && G.isInt(r) && G.isInt(all * 4) && mm[0] !== mm[1] && mm[1] !== mm[2] && mm[0] !== mm[2] && Math.abs(all - (p + q + r) / 3) > 0.01) break;
    }
    if (i === 4000) return this.make();
    var nAll = sz[0] + sz[1] + sz[2], base = "Sections A, B and C of a class have " + sz[0] + ", " + sz[1] + " and " + sz[2] + " students. In a test, the mean score of A and B together is " + p + ", of B and C together is " + q + ", and of A and C together is " + r + ". ";
    var sums = "Totals: A + B = " + (sz[0] + sz[1]) + " × " + p + " = " + N(p * (sz[0] + sz[1])) + ", B + C = " + (sz[1] + sz[2]) + " × " + q + " = " + N(q * (sz[1] + sz[2])) + ", A + C = " + (sz[0] + sz[2]) + " × " + r + " = " + N(r * (sz[0] + sz[2])) + ". Adding these counts every section twice, so the grand total is " + N(2 * tot) + " ÷ 2 = " + N(tot) + ". ";
    if (pick([0, 1])) return { q: base + "What is the mean score of the whole class?", ans: N(all), wrong: nw(all, [(p + q + r) / 3, (p + q + r) / 2 - all, (sz[0] * p + sz[1] * q + sz[2] * r) / nAll, all + 1, all - 1, all + 2]), e: sums + "Mean = " + N(tot) + " ÷ " + nAll + " = " + N(all) + ". Averaging the three given means (" + N(G.round((p + q + r) / 3, 2)) + ") ignores the different group sizes." };
    return { q: base + "What is the mean score of section A alone?", ans: N(mm[0]), wrong: nw(mm[0], [p + r - q, mm[1], mm[2], (p + r) / 2, mm[0] + 2, mm[0] - 3]), e: sums + "Section A's total = " + N(tot) + " − (B + C) = " + N(tot) + " − " + N(q * (sz[1] + sz[2])) + " = " + N(sz[0] * mm[0]) + ", so its mean is " + N(sz[0] * mm[0]) + " ÷ " + sz[0] + " = " + mm[0] + ". The shortcut p + r − q works only when the sections are the same size." };
  });

  T("st.mode", ST, "GC", 3, function () {
    var k = ri(2, 15), M = k + ri(1, 10), R = ri(M - k + 3, M - k + 20), e5 = k + R, d = ri(M + 1, e5 - 1), sum = 2 * k + M + d + e5;
    if (sum % 5) return this.make();
    var m = sum / 5, sols = 0, a, b;
    for (a = 1; a <= M; a++) for (b = a; b <= M; b++) {
      var e = a + R, dd = sum - a - b - M - e; if (dd < M || dd > e) continue;
      var arr = [a, b, M, dd, e], cnt = {}, best = 0, modes = [];
      arr.forEach(function (v) { cnt[v] = (cnt[v] || 0) + 1; if (cnt[v] > best) best = cnt[v]; });
      Object.keys(cnt).forEach(function (v) { if (cnt[v] === best) modes.push(+v); });
      if (best >= 2 && modes.length === 1 && modes[0] === k) sols++;
    }
    if (sols !== 1) return this.make();
    var w = pick([0, 0, 1]), ans = w ? e5 - d : d;
    return {
      q: "Five positive integers have a mean of " + m + ", a median of " + M + " and a range of " + R + ". Exactly one value occurs more than once, and that value is " + k + ". " + (w ? "By how much does the largest of the five integers exceed the second largest?" : "What is the second largest of the five integers?"),
      ans: N(ans), wrong: nw(ans, w ? [e5 - M, d - M, R - (M - k), e5 - d + 1, e5 - d + 2, e5 - d - 1] : [e5, d + 1, d - 1, sum - 2 * k - M, M + 1, d + 2]),
      e: "In order, the middle number is " + M + ". The repeated value " + k + " is below the median, so it must fill the two smallest places: " + k + ", " + k + ", " + M + ". The range gives the largest: " + k + " + " + R + " = " + e5 + ". The total is 5 × " + m + " = " + sum + ", so the fourth number is " + sum + " − " + k + " − " + k + " − " + M + " − " + e5 + " = " + d + ". The set is " + [k, k, M, d, e5].join(", ") + (w ? ", and the difference is " + (e5 - d) + "." : ".")
    };
  });

  T("st.medmean", ST, "GC", 3, function () {
    var s = G.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 21, 22, 24, 25, 27, 30, 32, 35, 40], 4).sort(function (x, y) { return x - y; }), S = s[0] + s[1] + s[2] + s[3];
    if (S % 4) return this.make();
    var b = s[1], c = s[2], cand = [5 * b - S, S / 4, 5 * c - S], valid = [], notes = [];
    var okx = function (x) { var arr = s.concat([x]).sort(function (u, v) { return u - v; }); return arr[2] * 5 === S + x; };
    cand.forEach(function (x, i) {
      var good = okx(x) && valid.indexOf(x) < 0; if (good) valid.push(x);
      notes.push(["If x ≤ " + b + ", the median is " + b + ", so " + S + " + x = " + 5 * b + " and x = " + mn(x), "If x lies between " + b + " and " + c + ", the median is x, so " + S + " + x = 5x and x = " + mn(x), "If x ≥ " + c + ", the median is " + c + ", so " + S + " + x = " + 5 * c + " and x = " + mn(x)][i] + (okx(x) ? " (valid)" : " (not in the required range, so rejected)"));
    });
    if (valid.length < 2) return this.make();
    var sum = valid.reduce(function (u, v) { return u + v; }, 0), kind = ri(0, 2), list = G.shuffle(s).join(", ");
    var base = "The mean of the five numbers " + list + " and x is equal to their median. ";
    var e = "The four known numbers in order are " + s.join(", ") + ", with sum " + S + ". " + notes.join(". ") + ". ";
    if (kind === 0) return { q: base + "What is the sum of all possible values of x?", ans: mn(sum), wrong: iw(sum, [cand[0] + cand[1] + cand[2] === sum ? sum - valid[0] : cand[0] + cand[1] + cand[2], S / 4, sum - valid[valid.length - 1], valid[valid.length - 1], S]), e: e + "The possible values are " + valid.map(mn).join(", ") + ", and their sum is " + mn(sum) + ". Most people find only x = " + S / 4 + "." };
    if (kind === 1) return { q: base + "How many different values of x are possible?", o: ["1", "2", "3", "4"], a: valid.length - 1, e: e + "So there are " + valid.length + " possible values: " + valid.map(mn).join(", ") + "." };
    var big = Math.max.apply(null, valid), small = Math.min.apply(null, valid), wl = pick([0, 1]);
    return { q: base + "What is the " + (wl ? "largest" : "smallest") + " possible value of x?", ans: mn(wl ? big : small), wrong: iw(wl ? big : small, [S / 4, wl ? small : big, wl ? s[3] : s[0], wl ? 5 * s[3] - S : 5 * s[0] - S, wl ? c : b]), e: e + "The possible values are " + valid.map(mn).join(", ") + ", so the " + (wl ? "largest is " + mn(big) : "smallest is " + mn(small)) + "." };
  });

  /* ================= TIPS ================= */
  G.tips("Triangles", ["Angle bisector AD: BD : DC = AB : AC, and AD² = AB × AC − BD × DC.", "Median AD (Apollonius): AB² + AC² = 2(AD² + BD²).", "Inradius = area ÷ semi-perimeter; circumradius = abc ÷ (4 × area) = side ÷ (2 × sine of the opposite angle)."]);
  G.tips("Circles", ["From an outside point P: tangent² = PA × PB for any secant PAB.", "(Direct common tangent)² − (transverse common tangent)² = 4Rr.", "Two circles touching externally: the common tangent between the points of contact is 2√(Rr)."]);
  G.tips("Mensuration", ["Cone cut parallel to the base: volumes from the vertex go as the cubes of the heights, so subtract to get each slice.", "Cube inside a sphere: side × √3 = diameter.", "Sector rolled into a cone: sheet radius = slant height, arc length = base circumference."]);
  G.tips("Coordinate Geometry", ["Distance from (p, q) to ax + by = c is |ap + bq − c| ÷ √(a² + b²). Match the coefficients before comparing two parallel lines.", "Shortest path that touches a line: reflect one end point in the line and join straight.", "Integer points strictly inside the triangle (0,0), (a,0), (0,b): [(a − 1)(b − 1) − gcd(a, b) + 1] ÷ 2."]);
  G.tips("Permutations & Combinations", ["'No two together': arrange the others first, then choose gaps.", "Rank of a word: at each position count the words that start with a smaller unused letter.", "Shortest grid routes: C(m + n, m). Routes through a point = product of the two parts."]);
  G.tips("Probability", ["Bayes questions: work with counts out of 10,000 and divide the favourable count by all the cases that match the evidence.", "Players taking turns with success p and failure q: the first player wins with probability p ÷ (1 − q²).", "A fair entry fee equals the expected winnings."]);
  G.tips("Set Theory", ["Let x, y, z be in exactly one, two, three sets: x + y + z = number in at least one, and x + 2y + 3z = sum of the set sizes.", "Least number in all k sets = (sum of the sets) − (k − 1) × total.", "Two sets: 'both' lies between A + B − N (or 0) and the smaller set."]);
  G.tips("Statistics", ["n equally spaced numbers with gap d: variance = d²(n² − 1) ÷ 12.", "If y = ax + b, the mean becomes a × mean + b and the SD becomes |a| × SD.", "Mean = median with one unknown x: test x below, between and above the two middle known values."]);
})();
