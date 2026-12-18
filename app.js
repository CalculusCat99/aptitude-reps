// Aptitude reps: screens, question selection and spaced repetition.
// Items come from two places: written questions (window.QUESTIONS) and generators (window.GEN),
// which produce a fresh question with new numbers every time. Progress is kept per item id.
(function () {
  "use strict";
  var G = window.G;
  var QS = window.QUESTIONS || [];
  var GEN = window.GEN || [];
  var TIPS = window.TIPS || {};
  var ITEMS = QS.concat(GEN);            // everything that can be scheduled
  var BY_ID = {};
  ITEMS.forEach(function (x) { BY_ID[x.id] = x; });
  // Questions that share a passage or caselet are served together.
  var GROUPS = {};
  QS.forEach(function (q) { if (q.p) (GROUPS[q.p] = GROUPS[q.p] || []).push(q); });

  var SECTIONS = ["Quant", "Verbal", "Data & Logic"];
  var EXAM = { G: "GMAT", C: "CAT", GC: "GMAT · CAT" };
  var LEVEL = ["", "Warm-up", "Exam level", "Hard"];
  var LETTERS = "ABCDE";
  var KEY = "aptitude-reps-v1";
  var DAY = 86400000;
  // Days until an item returns, by how many times in a row it was answered correctly within the target time.
  var GAPS = [0, 1, 3, 7, 16, 35, 75];
  var MASTERED = 3;
  var app = document.getElementById("app");

  /* ---------- saved progress (this browser only) ---------- */
  var store = loadStore();
  function loadStore() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.q && s.days) return s;
    } catch (e) {}
    return { v: 1, q: {}, days: {} };
  }
  function saveStore() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function rec(id) {
    var r = store.q[id];
    if (!r) return null;
    if (r.st == null) r.st = r.c ? 1 : 0;                       // records saved by the first version
    if (r.due == null) r.due = (r.t || 0) + (r.c ? DAY : 0);
    return r;
  }
  function dayKey(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function streak() {
    var d = new Date(), n = 0;
    if (!store.days[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (store.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  // Seconds a well-prepared candidate should need.
  function target(q) {
    var t = [0, 60, 120, 180][q.d] || 120;
    if (q.p && q.p.length > 500) t += 60;
    if (q.tbl) t += 30;
    return t * 1000;
  }

  /* ---------- state of the current screen ---------- */
  var state = { view: "home", sec: "All", exam: "Both", level: "Exam level", size: 5, topic: null, items: [], perm: [], i: 0, ans: [], picked: null };
  var qStart = Date.now(), tick = null, resetArmed = false;

  function h(tag, props) {
    var e = document.createElement(tag), k, v;
    for (k in props || {}) {
      v = props[k];
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (var i = 2; i < arguments.length; i++) append(e, arguments[i]);
    return e;
  }
  function append(e, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { append(e, x); });
    else e.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function fmt(ms) { var s = Math.round(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }

  /* ---------- choosing questions ---------- */
  function pool(topic) {
    return ITEMS.filter(function (q) {
      if (state.level === "Exam level" && q.d < 2) return false;
      if (topic) return q.t === topic;
      if (state.sec !== "All" && q.s !== state.sec) return false;
      if (state.exam === "GMAT" && q.x.indexOf("G") < 0) return false;
      if (state.exam === "CAT" && q.x.indexOf("C") < 0) return false;
      return true;
    });
  }
  // Order of preference: items due for review (most overdue first) and new items, interleaved about 3 to 2;
  // then anything not yet due, weakest first.
  function buildSet(topic) {
    var now = Date.now(), due = [], fresh = [], later = [];
    pool(topic).forEach(function (q) {
      var r = rec(q.id);
      if (!r) fresh.push(q); else if (r.due <= now) due.push(q); else later.push(q);
    });
    due.sort(function (a, b) { return rec(a.id).due - rec(b.id).due; });
    shuffle(fresh);
    later.sort(function (a, b) { return rec(a.id).st - rec(b.id).st || rec(a.id).due - rec(b.id).due; });
    var order = [], d = 0, f = 0;
    while (d < due.length || f < fresh.length) {
      for (var k = 0; k < 3 && d < due.length; k++) order.push(due[d++]);
      for (k = 0; k < 2 && f < fresh.length; k++) order.push(fresh[f++]);
    }
    order = order.concat(later);

    var out = [], used = {}, topics = {};
    function take(q) {
      if (out.length >= state.size || used[q.id]) return;
      used[q.id] = 1; topics[q.t] = 1; out.push(q);
    }
    function takeWithGroup(q) {
      if (used[q.id]) return;
      var g = q.p && GROUPS[q.p];
      if (!g) return take(q);
      // Bring the rest of the passage along, unanswered and due ones first.
      g.filter(function (x) { var r = rec(x.id); return !r || r.due <= now; }).concat(g).forEach(take);
    }
    order.forEach(function (q) { if (topic || !topics[q.t]) takeWithGroup(q); });
    order.forEach(takeWithGroup);
    // Keep passage questions next to each other and in their written order.
    var groups = [], seen = {};
    out.forEach(function (q) {
      var key = q.p || q.id;
      if (!seen[key]) { seen[key] = []; groups.push(seen[key]); }
      seen[key].push(q);
    });
    groups.forEach(function (g) { g.sort(function (a, b) { return QS.indexOf(a) - QS.indexOf(b); }); });
    if (!topic) shuffle(groups);
    return [].concat.apply([], groups);
  }
  function instance(item) {
    if (typeof item.make !== "function") return item;
    for (var tries = 0; tries < 5; tries++) {
      try { return G.build(item); } catch (e) {}
    }
    return null;
  }
  // Options are shown in a fresh order each time, so the position of the answer cannot be memorised.
  // Fixed-order questions (Data Sufficiency, numbered sentences) and closing options such as "None of the above" stay put.
  var STAYS = /^(None of|It cannot|It depends|It never|It has no)/;
  function optionOrder(q) {
    var order = q.o.map(function (_, k) { return k; });
    if (q.fix || q.o === window.DS_OPTIONS || q.t === "Odd Sentence Out") return order;
    var free = order.filter(function (k) { return !STAYS.test(q.o[k]); });
    var mixed = shuffle(free.slice());
    free.forEach(function (k, n) { order[k] = mixed[n]; });
    return order;
  }
  function startSet(topic) {
    var items = buildSet(topic).map(instance).filter(Boolean);
    if (!items.length) return;
    state.items = items;
    state.perm = items.map(optionOrder);
    state.topic = topic || null; state.i = 0; state.ans = []; state.picked = null; state.view = "quiz";
    qStart = Date.now();
    render();
  }

  /* ---------- per-topic numbers ---------- */
  function topicStats() {
    var m = {}, now = Date.now();
    ITEMS.forEach(function (q) {
      var t = m[q.t] || (m[q.t] = { name: q.t, s: q.s, x: {}, total: 0, seen: 0, mastered: 0, due: 0, n: 0, ok: 0, gen: 0 });
      t.total++; t.x[q.x] = 1;
      if (q.make) t.gen++;
      var r = rec(q.id);
      if (r) { t.seen++; t.n += r.n; t.ok += r.ok; if (r.st >= MASTERED) t.mastered++; if (r.due <= now) t.due++; }
    });
    return m;
  }
  function examOf(x) { return x.GC || (x.G && x.C) ? "GMAT · CAT" : x.G ? "GMAT" : "CAT"; }

  /* ---------- screens ---------- */
  function render() {
    clearInterval(tick);
    app.textContent = "";
    if (state.view === "quiz") renderQuiz();
    else if (state.view === "done") renderDone();
    else renderHome();
    window.scrollTo(0, 0);
  }

  function seg(label, values, current, set) {
    return h("div", { class: "field" }, h("span", { text: label }),
      h("div", { class: "seg", role: "group", "aria-label": label }, values.map(function (v) {
        return h("button", { type: "button", "aria-pressed": String(v === current), text: String(v), onclick: function () { set(v); render(); } });
      })));
  }

  function renderHome() {
    var stats = topicStats(), n = 0, ok = 0, mastered = 0, due = 0;
    Object.keys(stats).forEach(function (k) { n += stats[k].n; ok += stats[k].ok; mastered += stats[k].mastered; due += stats[k].due; });
    var today = store.days[dayKey(new Date())] || 0;
    var count = pool().length;

    app.append(
      h("div", { class: "top" }, h("h1", { text: "Aptitude reps" }), h("small", { text: QS.length + " written · " + GEN.length + " endless" })),
      h("div", { class: "stats" },
        h("div", { class: "stat" }, h("b", { text: String(today) }), h("span", { text: "solved today" })),
        h("div", { class: "stat" }, h("b", { text: String(streak()) }), h("span", { text: "day streak" })),
        h("div", { class: "stat" }, h("b", { text: n ? Math.round(100 * ok / n) + "%" : "–" }), h("span", { text: "accuracy" }))),
      h("div", { class: "card" },
        seg("Section", ["All"].concat(SECTIONS), state.sec, function (v) { state.sec = v; }),
        seg("Exam", ["Both", "GMAT", "CAT"], state.exam, function (v) { state.exam = v; }),
        seg("Level", ["Exam level", "With warm-ups"], state.level, function (v) { state.level = v; }),
        seg("Problems in a set", [3, 4, 5], state.size, function (v) { state.size = v; }),
        h("button", { class: "go", type: "button", disabled: !count, text: "Start " + Math.min(state.size, count) + " problems", onclick: function () { startSet(null); } }),
        h("p", { class: "hint", text: count ? due + " due for review. Sets mix reviews with new problems; anything you miss or solve slowly comes back sooner." : "No problems match these filters." })),
      h("div", { class: "card" },
        h("div", { class: "meter" }, h("b", { text: mastered + " of " + ITEMS.length }), h("span", { text: " patterns mastered" })),
        h("span", { class: "bar big" }, h("i", { style: "width:" + (ITEMS.length ? 100 * mastered / ITEMS.length : 0) + "%" })),
        h("p", { class: "hint", text: "A pattern is mastered after " + MASTERED + " correct answers in a row, each within its target time, on different days." }))
    );

    SECTIONS.forEach(function (sec) {
      var rows = Object.keys(stats).map(function (k) { return stats[k]; }).filter(function (t) { return t.s === sec; });
      if (!rows.length) return;
      app.append(h("div", { class: "group" }, h("h2", { text: sec }), rows.map(topicRow)));
    });

    app.append(h("div", { class: "card" },
      h("p", { class: "hint", text: "Progress is saved in this browser on this device only." }),
      h("button", { class: "ghost", type: "button", text: resetArmed ? "Tap again to erase all progress" : "Reset progress", onclick: function () {
        if (!resetArmed) { resetArmed = true; render(); return; }
        resetArmed = false; store = { v: 1, q: {}, days: {} }; saveStore(); render();
      } })));
  }

  function topicRow(t) {
    var acc = t.n ? Math.round(100 * t.ok / t.n) : null;
    var weak = t.n >= 3 && acc < 60;
    var strong = t.mastered === t.total;
    return h("details", { class: "topic" },
      h("summary", null,
        h("span", { class: "tname" }, t.name, " ", weak ? h("span", { class: "pill warn", text: "Revise" }) : strong ? h("span", { class: "pill good", text: "Mastered" }) : null),
        h("span", { class: "tmeta", text: t.mastered + "/" + t.total + (acc == null ? "" : " · " + acc + "%") }),
        h("span", { class: "bar" }, h("i", { style: "width:" + Math.round(100 * t.mastered / t.total) + "%" }))),
      h("div", { class: "tbody" },
        h("div", { class: "tags" },
          h("span", { class: "pill plain", text: examOf(t.x) }),
          t.gen ? h("span", { class: "pill plain", text: t.gen + " endless patterns" }) : null,
          t.due ? h("span", { class: "pill", text: t.due + " due" }) : null),
        tipsList(t.name),
        h("button", { class: "ghost", type: "button", text: "Practise " + t.name, onclick: function () { startSet(t.name); } })));
  }
  function tipsList(topic) {
    return h("ul", { class: "tips" }, (TIPS[topic] || []).map(function (s) { return h("li", { text: s }); }));
  }

  function renderQuiz() {
    var q = state.items[state.i];
    if (!q) { state.view = "home"; return renderHome(); }
    var answered = state.picked != null;
    var order = state.perm[state.i] || q.o.map(function (_, k) { return k; });
    var rightAt = order.indexOf(q.a);
    var goal = target(q), last = state.ans[state.ans.length - 1];
    var timer = h("span", { text: (answered ? fmt(last.ms) : "0:00") + " / " + fmt(goal) });
    if (!answered) {
      tick = setInterval(function () {
        var ms = Date.now() - qStart;
        timer.textContent = fmt(ms) + " / " + fmt(goal);
        timer.className = ms > goal ? "over" : "";
      }, 1000);
    } else if (last.ms > goal) timer.className = "over";

    app.append(
      h("div", { class: "qbar" },
        h("div", { class: "dots", "aria-label": "Problem " + (state.i + 1) + " of " + state.items.length }, state.items.map(function (_, k) {
          var a = state.ans[k];
          return h("i", { class: a ? (a.ok ? "ok" : "no") : k === state.i ? "now" : "" });
        })),
        timer,
        h("button", { class: "link", type: "button", text: "Quit", onclick: function () { state.view = state.ans.length ? "done" : "home"; render(); } })),
      h("div", { class: "card" },
        h("div", { class: "tags" },
          h("span", { class: "pill plain", text: q.s }),
          q.k ? h("span", { class: "pill", text: q.k }) : null,
          h("span", { class: "pill plain", text: EXAM[q.x] }),
          h("span", { class: "pill plain", text: LEVEL[q.d] })),
        h("p", { class: "topicline", text: q.t }),
        q.p ? h("div", { class: "passage", tabindex: "0", text: q.p }) : null,
        q.tbl ? table(q.tbl) : null,
        h("p", { class: "qtext", text: q.q })),
      h("div", { class: "opts" }, order.map(function (orig, k) {
        var cls = "opt";
        if (answered) cls += k === rightAt ? " right" : k === state.picked ? " wrong" : " dim";
        return h("button", { class: cls, type: "button", disabled: answered, onclick: function () { choose(k); } },
          h("span", { class: "bub", text: LETTERS[k] }), h("span", { text: q.o[orig] }));
      }))
    );

    if (answered) {
      var ok = state.picked === rightAt, slow = last.ms > goal * 1.5;
      var end = state.i === state.items.length - 1;
      app.append(
        h("div", { class: "card" },
          h("p", { class: "verdict " + (ok ? "ok" : "no"), text: ok ? (slow ? "Correct, but slow" : "Correct") : "Not quite. The answer is " + LETTERS[rightAt] + "." }),
          ok && slow ? h("p", { class: "hint", text: "Target was " + fmt(goal) + ". This pattern will come back tomorrow." }) : null,
          h("p", { class: "explain", text: q.e }),
          h("details", { class: "tricks" }, h("summary", { text: "Quick tricks: " + q.t }), tipsList(q.t))),
        h("button", { class: "go sticky", type: "button", text: end ? "See results" : "Next problem", onclick: next }));
    }
  }

  function table(t) {
    return h("div", { class: "tblwrap" }, h("table", null,
      t.cap ? h("caption", { text: t.cap }) : null,
      h("thead", null, h("tr", null, t.h.map(function (c) { return h("th", { scope: "col", text: c }); }))),
      h("tbody", null, t.r.map(function (r) { return h("tr", null, r.map(function (c) { return h("td", { text: c }); })); }))));
  }

  function choose(k) {
    if (state.picked != null) return;
    var q = state.items[state.i], ok = (state.perm[state.i] || [])[k] === q.a, ms = Date.now() - qStart, now = Date.now();
    state.picked = k;
    state.ans.push({ id: q.id, t: q.t, ok: ok, ms: ms });
    var r = rec(q.id) || { n: 0, ok: 0, st: 0 };
    var early = r.due != null && now < r.due;                                  // practised again before it was due
    r.n++; if (ok) r.ok++; r.c = ok ? 1 : 0; r.t = now;
    if (!ok) { r.st = 0; r.due = now + 10 * 60000; }                          // back in the next set
    else if (ms > target(q) * 1.5) { r.st = Math.min(r.st, 1); r.due = now + DAY; }   // right but slow: no credit
    else if (!early) { r.st = Math.min(r.st + 1, GAPS.length - 1); r.due = now + GAPS[r.st] * DAY; }   // early repeats earn no credit
    store.q[q.id] = r;
    var d = dayKey(new Date());
    store.days[d] = (store.days[d] || 0) + 1;
    saveStore();
    render();
    var v = app.querySelector(".verdict");
    if (v) v.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function next() {
    state.picked = null;
    if (state.i >= state.items.length - 1) { state.view = "done"; }
    else { state.i++; qStart = Date.now(); }
    render();
  }

  function renderDone() {
    var ok = state.ans.filter(function (a) { return a.ok; }).length;
    var total = state.ans.reduce(function (s, a) { return s + a.ms; }, 0);
    var missed = [];
    state.ans.forEach(function (a) { if (!a.ok && missed.indexOf(a.t) < 0) missed.push(a.t); });
    app.append(
      h("div", { class: "top" }, h("h1", { text: "Set done" }), h("small", { text: fmt(total) + " total" })),
      h("div", { class: "card" },
        h("p", { class: "score", text: ok + " / " + state.ans.length }),
        h("p", { class: "hint", text: missed.length ? "Worth a look: " + missed.join(", ") + "." : "All correct." }),
        h("div", { class: "rows" }, state.ans.map(function (a) {
          return h("div", { class: "row" },
            h("span", { class: "mk " + (a.ok ? "ok" : "no"), text: a.ok ? "✓" : "✗" }),
            h("span", { text: a.t }),
            h("time", { text: fmt(a.ms) }));
        }))),
      h("div", { class: "two" },
        h("button", { class: "ghost", type: "button", text: "Home", onclick: function () { state.view = "home"; render(); } }),
        h("button", { class: "go", type: "button", text: "Another set", onclick: function () { startSet(state.topic); } }))
    );
  }

  /* ---------- start, keeping the open set across page updates ---------- */
  function snapshot() {
    var s = Object.assign({}, state);
    s.items = state.items.map(function (q) { return q.gen ? q : { id: q.id }; });   // written questions are restored by id
    return s;
  }
  function start(saved) {
    if (saved && saved.view && Array.isArray(saved.items)) {
      var items = saved.items.map(function (q) { return q && q.gen ? q : q && BY_ID[q.id]; });
      var whole = items.every(Boolean) && Array.isArray(saved.perm) && saved.perm.length === items.length;
      Object.assign(state, saved);
      state.items = whole ? items : [];
      if (!whole) { state.perm = []; state.ans = []; state.picked = null; }
      if (state.view !== "home" && !state.items.length) state.view = "home";
      if (state.i >= state.items.length) state.i = Math.max(0, state.items.length - 1);
    }
    var hot = window.claude && window.claude.hot;
    if (hot && hot.snapshot) hot.snapshot(snapshot);
    render();
  }
  window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
})();
