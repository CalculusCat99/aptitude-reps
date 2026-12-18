// Small helpers for the brute-force solvers in this folder.
const L = module.exports = {};
L.range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
L.perms = function (arr) {
  const out = [], a = arr.slice(), n = a.length, used = new Array(n).fill(false), cur = [];
  (function rec() {
    if (cur.length === n) { out.push(cur.slice()); return; }
    for (let i = 0; i < n; i++) if (!used[i]) { used[i] = true; cur.push(a[i]); rec(); cur.pop(); used[i] = false; }
  })();
  return out;
};
L.combos = function (arr, k) {
  const out = [], cur = [];
  (function rec(i) {
    if (cur.length === k) { out.push(cur.slice()); return; }
    for (let j = i; j < arr.length; j++) { cur.push(arr[j]); rec(j + 1); cur.pop(); }
  })(0);
  return out;
};
L.subsets = function (arr) { const out = []; for (let m = 0; m < (1 << arr.length); m++) out.push(arr.filter((x, i) => m >> i & 1)); return out; };
// product([a,b],[c,d]) -> [[a,c],[a,d],[b,c],[b,d]]
L.product = function () {
  let out = [[]];
  for (const list of arguments) { const nx = []; for (const p of out) for (const x of list) nx.push(p.concat([x])); out = nx; }
  return out;
};
L.zip = (keys, vals) => { const o = {}; keys.forEach((k, i) => o[k] = vals[i]); return o; };
L.inv = o => { const r = {}; for (const k in o) r[o[k]] = k; return r; };
L.count = (arr, f) => arr.reduce((n, x) => n + (f(x) ? 1 : 0), 0);
L.sum = arr => arr.reduce((a, b) => a + b, 0);

/* ---- families ----
 * L.families(N, k, G, early, fixedG) yields every family on the people N with exactly k married couples and exactly G generations.
 * Rules built in (and stated in each caselet): a couple is one man and one woman; a member's parents, if they are in the family,
 * are one of its married couples; spouses belong to the same generation and are not siblings.
 * State: g[n] = "M"/"F", sp[n] = spouse or null, par[n] = [father, mother] or null, gen[n] = 1..G.
 * early: predicates that use only g and sp (applied before parents are tried). fixedG: genders that are given.
 */
L.families = function* (N, k, G, early, fixedG) {
  early = early || []; fixedG = fixedG || {};
  const n = N.length;
  const pairings = [];
  (function rec(start, used, cur) {
    if (cur.length === k) { pairings.push(cur.slice()); return; }
    for (let i = start; i < n; i++) if (!used[i]) for (let j = i + 1; j < n; j++) if (!used[j]) { used[i] = used[j] = true; cur.push([N[i], N[j]]); rec(i + 1, used, cur); cur.pop(); used[i] = used[j] = false; }
  })(0, {}, []);
  for (const pr of pairings) {
    const single = N.filter(x => !pr.some(p => p.includes(x)));
    for (let hm = 0; hm < 1 << k; hm++) for (let sm = 0; sm < 1 << single.length; sm++) {
      const g = {}, sp = {}; N.forEach(x => sp[x] = null);
      const couples = pr.map((p, i) => hm >> i & 1 ? [p[1], p[0]] : [p[0], p[1]]);   // [husband, wife]
      couples.forEach(c => { g[c[0]] = "M"; g[c[1]] = "F"; sp[c[0]] = c[1]; sp[c[1]] = c[0]; });
      single.forEach((x, i) => g[x] = sm >> i & 1 ? "F" : "M");
      if (N.some(x => fixedG[x] && fixedG[x] !== g[x])) continue;
      if (!early.every(f => f({ g, sp }))) continue;
      const choice = new Array(n).fill(0);
      const total = Math.pow(k + 1, n);
      for (let m = 0; m < total; m++) {
        let x = m, bad = false; const par = {};
        for (let i = 0; i < n; i++) { const c = x % (k + 1); x = (x - c) / (k + 1); if (c === 0) par[N[i]] = null; else { const cp = couples[c - 1]; if (cp.includes(N[i])) { bad = true; break; } par[N[i]] = cp; } }
        if (bad) continue;
        // generations
        const gen = {}; let ch = true, ok = true;
        N.forEach(p => { if (!par[p] && (!sp[p] || !par[sp[p]])) gen[p] = 1; });
        while (ch && ok) { ch = false; for (const p of N) { let v = gen[p]; if (par[p] && gen[par[p][0]]) v = gen[par[p][0]] + 1; else if (!par[p] && sp[p] && gen[sp[p]]) v = gen[sp[p]]; if (v && gen[p] && v !== gen[p]) { ok = false; break; } if (v && !gen[p]) { gen[p] = v; ch = true; } } }
        if (!ok || N.some(p => !gen[p])) continue;
        if (N.some(p => sp[p] && gen[sp[p]] !== gen[p])) continue;
        if (N.some(p => sp[p] && par[p] && par[sp[p]] && par[p] === par[sp[p]])) continue;
        if (Math.max.apply(null, N.map(p => gen[p])) !== G) continue;
        yield { g, sp, par, gen, N };
      }
    }
  }
};
// relation helpers on a family state
L.kin = {
  father: (s, x) => s.par[x] ? s.par[x][0] : null,
  mother: (s, x) => s.par[x] ? s.par[x][1] : null,
  parents: (s, x) => s.par[x] || [],
  children: (s, x) => s.N.filter(c => s.par[c] && s.par[c].includes(x)),
  sibs: (s, x) => s.par[x] ? s.N.filter(y => y !== x && s.par[y] === s.par[x]) : [],
  grandparents: (s, x) => [].concat.apply([], L.kin.parents(s, x).map(p => L.kin.parents(s, p))),
  grandchildren: (s, x) => [].concat.apply([], L.kin.children(s, x).map(c => L.kin.children(s, c))),
  // uncles and aunts: siblings of a parent, and their spouses
  pibs: (s, x) => { const out = []; L.kin.parents(s, x).forEach(p => L.kin.sibs(s, p).forEach(u => { out.push(u); if (s.sp[u]) out.push(s.sp[u]); })); return out; },
  niblings: (s, x) => s.N.filter(y => L.kin.pibs(s, y).includes(x)),
  cousins: (s, x) => [].concat.apply([], L.kin.parents(s, x).map(p => [].concat.apply([], L.kin.sibs(s, p).map(u => L.kin.children(s, u))))),
  inlawParents: (s, x) => s.sp[x] ? L.kin.parents(s, s.sp[x]) : [],
  inlawChildren: (s, x) => L.kin.children(s, x).map(c => s.sp[c]).filter(Boolean)
};
