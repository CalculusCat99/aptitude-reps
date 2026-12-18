# Writing questions for Aptitude reps

Aptitude reps is a phone web app for GMAT (Focus edition) and CAT practice. The user solves 3 to 5 multiple-choice problems at a time and wants, after 4 to 5 months, for these problems to feel natural. Every question must be at the level of the real exam, never easier.

## Files

- `lib.js`: helpers (`window.G`). Read it first. Do not edit it.
- `questions.js`: the first 172 written questions and the tips for each topic. Read a few topics to see the format and tone. Do not edit it.
- `bank-*.js`: written questions. `gen-*.js`: generators. You write exactly one file, named in your task. Do not touch any other file.
- `tools/check.js`: the checker. Run `node tools/check.js <your-file>.js` from the `aptitude-reps` folder and fix everything it reports. `node tools/check.js <your-file>.js --show <id-prefix>` prints three samples from each matching generator.

Wrap your whole file in `(function () { "use strict"; var G = window.G; ... })();`.

## Level

- `d: 2` is a typical real question: GMAT 600 to 700 level, or a CAT question most serious candidates attempt.
- `d: 3` is a hard real question: GMAT 700+, or a CAT question that separates the 95th percentile from the 99th. It needs two or three linked ideas, or a trap, or a choice of method.
- `d: 1` is a warm-up. Write very few (at most 10% of your items).
- Aim for about 50% `d: 2`, 40% `d: 3`.
- One-step formula questions are too easy. A real question hides the formula inside a situation, combines two topics, asks for a quantity one step removed from what the formula gives, or rewards a shortcut over brute force.
- Exam tag `x`: `"G"` GMAT only, `"C"` CAT only, `"GC"` both.

## Originality

Write every question yourself. Model the structure, reasoning and difficulty on the question types that recur in real GMAT and CAT papers, but never copy or closely paraphrase a question, passage or data set from a past paper, an official guide or a prep book. The repository is public.

## Text style

- Plain text only. No HTML, no Markdown. Use `\n` for line breaks.
- Use real symbols: × − ÷ √ ≤ ≥ ≠ π ° and superscripts ² ³ ⁴ (or `^` when the exponent is long, like `2^(x+1)`).
- Indian context: ₹, lakh, Indian names and cities, km, kg. Format money and large numbers with `G.rs()` and `G.n()` in generators.
- Short, direct sentences. No em-dash asides. Each question must stand alone and say exactly what is asked.
- Exactly 4 options (Data Sufficiency uses the 5 standard options in `window.DS_OPTIONS`). One option is unambiguously correct. Wrong options are what real mistakes produce: the wrong base for a percentage, a forgotten case, half the right answer, the answer to a different step.
- The app shuffles options on screen. Do not refer to options by letter or number in the explanation. If you must keep the order (for example options listed as "I only", "I and II"), pass `{ fix: 1 }` in the last argument. Options beginning "None of", "It cannot" or "It depends" always stay in their place.
- Explanation `e`: the worked solution in 2 to 6 sentences, using the fastest sound method and naming the shortcut or the trap. For verbal, say why the right option is right and why the most tempting wrong one is wrong.

## Written questions

```js
var f = G.add("Quant", "Percentages", "GC");
f("xx-pct-01", 2, "Question text", ["opt", "opt", "opt", "opt"], 2, "Explanation", { k: "Sub-type" });
```

Arguments: id, difficulty, question, options, index of the correct option, explanation, optional extras.
Extras: `p` (a passage or shared caselet shown above the question), `tbl` (`{ cap: "caption", h: [headers], r: [[row], ...] }`, every cell a string), `k` (sub-type label shown as a chip), `fix: 1`.
For a set of questions on one passage or caselet, store the text in a `var` and pass it as `p` to each question.
Ids must be unique across the whole app and must never change later, because saved progress is keyed on them. Use the id prefix given in your task.

## Generators

A generator is one question pattern that produces a fresh question with new numbers every time. The user will meet each pattern many times, so it must vary widely (the checker needs at least 15 different texts in 300 runs; aim for hundreds) and must always be correct, because the answer is computed.

```js
G.gen({
  id: "pct.votes", s: "Quant", t: "Percentages", x: "GC", d: 2,
  make: function () {
    var inv = G.pick([10, 20, 25]), win = G.ri(52, 68), valid = G.ri(20, 90) * 1000;
    var total = valid * 100 / (100 - inv);
    if (!G.isInt(total)) return this.make();           // retry until the numbers are clean
    var margin = valid * (2 * win - 100) / 100;
    return {
      q: "In an election between two candidates, " + inv + "% of the votes cast were invalid. The winner got " + win + "% of the valid votes and won by " + G.n(margin) + " votes. How many votes were cast?",
      ans: G.n(total),
      wrong: [G.n(valid), G.n(margin * 100 / win), G.n(total * 100 / (100 - inv)), G.n(valid + margin)],
      e: "The margin is " + (2 * win - 100) + "% of the valid votes, so valid votes = " + G.n(valid) + ". These are " + (100 - inv) + "% of all votes, so total = " + G.n(total) + "."
    };
  }
});
```

Rules for `make()`:
- Return `{ q, e, ans, wrong }`. `ans` and each `wrong` are display strings. Give 4 to 6 wrong values, most plausible first; `lib.js` drops duplicates and any that equal the answer, keeps three, and shuffles. If fewer than three distinct wrong values remain it throws, so add fallbacks (for example answer ± a sensible step).
- Or return `{ q, e, o, a }` with the four options and the answer index yourself.
- You may also return `p`, `tbl` and `k`.
- Choose numbers so answers are clean (integers, simple fractions, at most 2 decimals). Retry with `return this.make()` when they are not. Never show a long decimal.
- Vary more than the numbers where you can: the names, the object, which quantity is asked for, the direction of the change.
- The explanation must use the actual numbers of that question.
- Use only `Math`, plain JavaScript (ES2017 is fine) and `G` helpers. No DOM, no imports.

## Tips

`questions.js` already has tips for every existing topic. You may add up to three advanced tricks per topic you cover with `G.tips("Topic", ["..."])`, and you must add tips (3 to 5) for any new topic name you introduce. Use the existing topic names exactly when the topic exists.

Existing topics. Quant: Percentages, Profit & Loss, Simple & Compound Interest, Ratio & Proportion, Mixtures & Alligation, Averages, Time, Speed & Distance, Time & Work, Number System, Linear Equations, Quadratic Equations, Inequalities & Modulus, Functions, Logarithms, Exponents & Surds, Sequences & Series, Triangles, Circles, Mensuration, Coordinate Geometry, Permutations & Combinations, Probability, Set Theory, Statistics. Verbal: Critical Reasoning, Reading Comprehension, Para Jumbles, Odd Sentence Out, Para Summary. Data & Logic: Data Sufficiency, Data Interpretation, Two-Part Analysis, Multi-Source Reasoning, Linear Arrangement, Circular Arrangement, Ordering & Ranking, Blood Relations, Binary Logic, Games & Tournaments, Logical Deduction, Matching Puzzles, Cubes, Clocks.

## Before you finish

1. `node tools/check.js <your-file>.js` reports no problems.
2. For generators, read the `--show` samples of every generator and solve at least one sample of each by hand to confirm the answer and the explanation.
3. For written questions, re-solve each one from the question text alone, without looking at your answer, and fix any that are ambiguous or have two defensible options.
4. Report: how many items per topic, the difficulty split, and any item you are not fully sure of.
