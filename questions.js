// Question bank for Aptitude reps.
// Each question: id, s (section), t (topic), x (exam: G = GMAT, C = CAT, GC = both),
// d (difficulty 1-3), q (question), o (options), a (index of the answer), e (explanation).
// Optional: p (passage), tbl ({h: headers, r: rows}), k (question sub-type),
// fix (1 = keep the options in this order, for explanations that refer to option numbers).
// To add questions, append more f(...) lines under the right topic. Never reuse or change an id:
// saved progress is stored against it.

window.QUESTIONS = window.QUESTIONS || [];
(function () {
  const add = (s, t, x) => (id, d, q, o, a, e, m) =>
    window.QUESTIONS.push(Object.assign({ id, s, t, x, d: d < 3 ? 1 : 2, q, o, a, e }, m || {}));   // this first set is warm-up level: 1-2 written here show as Warm-up, 3 as Exam level
  let f;

  /* ============================ QUANT ============================ */

  f = add("Quant", "Percentages", "GC");
  f("pct1", 1, "A price rises by 25% and then falls by 20%. What is the net change?",
    ["5% rise", "No change", "5% fall", "4% fall"], 1,
    "1.25 × 0.80 = 1.00, so the price is back where it started.");
  f("pct2", 2, "In an election between two candidates, 20% of the votes cast were invalid. The winner got 58% of the valid votes and won by 4,800 votes. How many votes were cast?",
    ["30,000", "36,000", "37,500", "40,000"], 2,
    "Winner 58%, loser 42% of valid votes, so the margin is 16% of valid = 4,800. Valid = 30,000. Valid votes are 80% of all votes, so total = 30,000 / 0.8 = 37,500.");
  f("pct3", 2, "A's salary is 20% less than B's. By what percent is B's salary more than A's?",
    ["20%", "22.5%", "25%", "30%"], 2,
    "Let B = 100, then A = 80. B is 20 more than A, and 20/80 = 25%.");
  f("pct4", 3, "Fresh grapes contain 90% water by weight. Dried grapes contain 20% water. How many kg of dried grapes come from 40 kg of fresh grapes?",
    ["4 kg", "5 kg", "8 kg", "10 kg"], 1,
    "The solid part never changes: 10% of 40 = 4 kg. In dried grapes solids are 80%, so the weight is 4 / 0.8 = 5 kg.");

  f = add("Quant", "Profit & Loss", "GC");
  f("pl1", 1, "An article is sold for ₹840 at a profit of 20%. What is its cost price?",
    ["₹672", "₹700", "₹720", "₹760"], 1,
    "CP × 1.2 = 840, so CP = 700.");
  f("pl2", 2, "A shopkeeper marks goods 40% above cost and then gives a 25% discount. What is the profit percent?",
    ["5%", "10%", "15%", "No profit"], 0,
    "1.40 × 0.75 = 1.05, a 5% profit.");
  f("pl3", 2, "Two articles are sold at ₹990 each, one at a 10% profit and the other at a 10% loss. What is the overall result?",
    ["No profit, no loss", "1% loss", "1% profit", "2% loss"], 1,
    "Cost prices are 990/1.1 = 900 and 990/0.9 = 1,100, total 2,000. Selling total is 1,980. Loss = 20 on 2,000 = 1%. Shortcut: same selling price with ±x% always gives a loss of x²/100 %.");
  f("pl4", 3, "A dishonest dealer claims to sell at cost price but uses a 900 g weight in place of 1 kg. What is the profit percent?",
    ["10%", "11.11%", "9.09%", "12.5%"], 1,
    "The dealer gives 900 g and charges for 1,000 g. Profit = 100 on a cost of 900 = 11.11%.");

  f = add("Quant", "Simple & Compound Interest", "GC");
  f("si1", 1, "What is the simple interest on ₹5,000 at 8% per year for 3 years?",
    ["₹1,000", "₹1,200", "₹1,260", "₹1,500"], 1,
    "5,000 × 8% × 3 = 1,200.");
  f("ci1", 2, "The difference between compound and simple interest on a sum for 2 years at 10% per year is ₹50. What is the sum?",
    ["₹2,500", "₹4,000", "₹5,000", "₹10,000"], 2,
    "For 2 years, CI − SI = P × (r/100)². So P × 0.01 = 50 and P = 5,000.");
  f("ci2", 2, "A sum doubles in 5 years at compound interest. In how many years does it become 8 times?",
    ["10", "15", "20", "40"], 1,
    "8 = 2³, so it needs three doublings: 3 × 5 = 15 years.");
  f("ci3", 3, "₹10,000 is invested at 20% per year, compounded half-yearly. What is the amount after 1 year?",
    ["₹12,000", "₹12,100", "₹12,200", "₹14,400"], 1,
    "Half-yearly means 10% per period for 2 periods: 10,000 × 1.1² = 12,100.");

  f = add("Quant", "Ratio & Proportion", "GC");
  f("rp1", 1, "If A : B = 2 : 3 and B : C = 4 : 5, what is A : C?",
    ["8 : 15", "2 : 5", "6 : 20", "8 : 12"], 0,
    "Make B the same: A : B = 8 : 12 and B : C = 12 : 15. So A : C = 8 : 15.");
  f("rp2", 2, "The incomes of A and B are in the ratio 5 : 4 and their expenses in the ratio 3 : 2. Each saves ₹2,000. What is A's income?",
    ["₹4,000", "₹5,000", "₹6,000", "₹7,500"], 1,
    "5x − 3y = 2,000 and 4x − 2y = 2,000. From the second, y = 2x − 1,000. Substituting: 5x − 6x + 3,000 = 2,000, so x = 1,000 and A's income is 5,000.");
  f("rp3", 2, "₹1,560 is divided among A, B and C in the ratio 1/2 : 1/3 : 1/4. What is B's share?",
    ["₹360", "₹480", "₹520", "₹720"], 1,
    "Multiply by 12: the ratio is 6 : 4 : 3, 13 parts. One part = 120, so B gets 4 × 120 = 480.");

  f = add("Quant", "Mixtures & Alligation", "GC");
  f("mx1", 2, "In what ratio should rice at ₹40/kg be mixed with rice at ₹55/kg to get a mixture worth ₹46/kg?",
    ["2 : 3", "3 : 2", "3 : 5", "5 : 3"], 1,
    "Alligation: (55 − 46) : (46 − 40) = 9 : 6 = 3 : 2 (cheaper : dearer).");
  f("mx2", 2, "A 60-litre mixture has milk and water in the ratio 2 : 1. How much water must be added to make the ratio 1 : 2?",
    ["20 L", "40 L", "60 L", "80 L"], 2,
    "Milk is 40 L, water 20 L. For 1 : 2 with 40 L milk, water must be 80 L. Add 60 L.");
  f("mx3", 3, "A vessel holds 40 L of milk. 4 L is removed and replaced with water. This is done three times in all. How much milk is left?",
    ["28 L", "29.16 L", "30 L", "32.4 L"], 1,
    "Each round keeps 36/40 = 0.9 of the milk. 40 × 0.9³ = 29.16 L.");

  f = add("Quant", "Averages", "GC");
  f("av1", 1, "The average of 5 numbers is 24. When one number is removed, the average of the rest is 22. Which number was removed?",
    ["26", "30", "32", "34"], 2,
    "Total was 120. The remaining four total 88. Removed = 32.");
  f("av2", 2, "The average age of 30 students is 14 years. When the teacher is included, the average becomes 15. How old is the teacher?",
    ["40", "44", "45", "46"], 2,
    "31 × 15 = 465 and 30 × 14 = 420. Teacher = 45. Shortcut: new average + (old count × rise) = 15 + 30 × 1.");
  f("av3", 2, "A batsman scores 85 in his 17th innings and his average rises by 3. What is his average after 17 innings?",
    ["34", "37", "40", "51"], 1,
    "16x + 85 = 17(x + 3) gives x = 34. New average = 37.");
  f("av4", 3, "The average weight of 8 people rises by 2.5 kg when a new person replaces one who weighs 65 kg. How much does the new person weigh?",
    ["67.5 kg", "75 kg", "85 kg", "90 kg"], 2,
    "The total rises by 8 × 2.5 = 20 kg, so the new person weighs 65 + 20 = 85 kg.");

  f = add("Quant", "Time, Speed & Distance", "GC");
  f("tsd1", 1, "A car covers half of a distance at 40 km/h and the other half at 60 km/h. What is its average speed?",
    ["48 km/h", "50 km/h", "52 km/h", "45 km/h"], 0,
    "For equal distances, average speed = 2ab/(a + b) = 2 × 40 × 60 / 100 = 48.");
  f("tsd2", 2, "A train 150 m long crosses a platform 250 m long in 20 seconds. What is its speed?",
    ["54 km/h", "60 km/h", "72 km/h", "90 km/h"], 2,
    "Distance = 150 + 250 = 400 m in 20 s = 20 m/s. Multiply by 18/5: 72 km/h.");
  f("tsd3", 2, "Two trains, 100 m and 120 m long, run in opposite directions at 54 km/h and 36 km/h. How long do they take to cross each other?",
    ["8 s", "8.8 s", "10 s", "44 s"], 1,
    "Relative speed = 90 km/h = 25 m/s. Distance = 220 m. Time = 8.8 s.");
  f("tsd4", 3, "A boat goes 30 km downstream in 2 hours and returns in 3 hours. What is the speed of the stream?",
    ["2 km/h", "2.5 km/h", "5 km/h", "12.5 km/h"], 1,
    "Downstream 15 km/h, upstream 10 km/h. Stream = (15 − 10)/2 = 2.5 km/h.");
  f("tsd5", 3, "Walking at 3/4 of his usual speed, a man reaches 20 minutes late. What is his usual time?",
    ["45 min", "60 min", "75 min", "80 min"], 1,
    "Speed × 3/4 means time × 4/3. The extra one-third of the usual time is 20 minutes, so the usual time is 60 minutes.");
  f("tsd6", 3, "A and B start together on a 600 m circular track, in the same direction, at 6 m/s and 4 m/s. After how long are they first together again at the starting point?",
    ["150 s", "300 s", "600 s", "1,200 s"], 1,
    "A's lap takes 100 s and B's 150 s. They are both at the start at LCM(100, 150) = 300 s.");

  f = add("Quant", "Time & Work", "GC");
  f("tw1", 1, "A can do a job in 12 days and B in 18 days. How long do they take together?",
    ["6 days", "7.2 days", "7.5 days", "15 days"], 1,
    "Take the work as 36 units. A does 3 a day, B does 2. Together 5 a day: 36/5 = 7.2 days.");
  f("tw2", 2, "A and B finish a job in 12 days, B and C in 15 days, C and A in 20 days. How long do all three take together?",
    ["8 days", "10 days", "12 days", "5 days"], 1,
    "Work = 60 units. A+B = 5, B+C = 4, C+A = 3. Adding: 2(A+B+C) = 12, so together 6 units a day: 10 days.");
  f("tw3", 2, "Pipes A and B fill a tank in 20 and 30 minutes. Pipe C empties it in 15 minutes. With all three open, how long does the empty tank take to fill?",
    ["30 min", "45 min", "60 min", "It never fills"], 2,
    "Tank = 60 units. A = +3, B = +2, C = −4 per minute. Net +1 per minute: 60 minutes.");
  f("tw4", 3, "12 men can finish a job in 15 days. After 5 days, 3 men leave. How many more days are needed?",
    ["10", "12", "13⅓", "15"], 2,
    "Total 180 man-days. Done: 12 × 5 = 60. Left: 120 man-days with 9 men = 13⅓ days.");
  f("tw5", 2, "A is twice as efficient as B. Together they finish a job in 14 days. How long would A take alone?",
    ["21 days", "28 days", "42 days", "18 days"], 0,
    "If B does 1 unit a day, A does 2, together 3. Work = 3 × 14 = 42 units. A alone: 42/2 = 21 days.");

  f = add("Quant", "Number System", "GC");
  f("ns1", 1, "What is the units digit of 7⁹⁵?",
    ["1", "3", "7", "9"], 1,
    "Units digits of powers of 7 cycle 7, 9, 3, 1. 95 leaves remainder 3 on division by 4, so the digit is the third in the cycle: 3.");
  f("ns2", 2, "What is the remainder when 2¹⁰⁰ is divided by 7?",
    ["1", "2", "4", "6"], 1,
    "2³ = 8 leaves remainder 1. 2¹⁰⁰ = (2³)³³ × 2, so the remainder is 1 × 2 = 2.");
  f("ns3", 2, "How many zeros are at the end of 100! ?",
    ["20", "22", "24", "25"], 2,
    "Count factors of 5: ⌊100/5⌋ + ⌊100/25⌋ = 20 + 4 = 24.");
  f("ns4", 2, "How many positive divisors does 360 have?",
    ["18", "20", "24", "36"], 2,
    "360 = 2³ × 3² × 5. Divisors = (3+1)(2+1)(1+1) = 24.");
  f("ns5", 3, "What is the largest number that divides 62, 132 and 237 leaving the same remainder each time?",
    ["5", "7", "35", "70"], 2,
    "It must divide the differences: 70, 105 and 175. Their HCF is 35.");
  f("ns6", 2, "The LCM of two numbers is 180 and their HCF is 6. One number is 30. What is the other?",
    ["24", "36", "42", "60"], 1,
    "Product of two numbers = LCM × HCF. Other = 180 × 6 / 30 = 36.");
  f("ns7", 3, "What is the smallest number that leaves remainder 3 when divided by 4, 5 or 6, and is divisible by 9?",
    ["63", "123", "183", "243"], 0,
    "Such numbers are 60k + 3: 63, 123, 183… The first one divisible by 9 is 63.");

  f = add("Quant", "Linear Equations", "GC");
  f("le1", 1, "3 pens and 2 pencils cost ₹41. 2 pens and 3 pencils cost ₹34. What does one pen cost?",
    ["₹9", "₹10", "₹11", "₹12"], 2,
    "Add: 5(p + c) = 75, so p + c = 15. Subtract: p − c = 7. So p = 11.");
  f("le2", 2, "A father is 4 times as old as his son. In 20 years he will be twice as old. How old is the father now?",
    ["32", "36", "40", "48"], 2,
    "4s + 20 = 2(s + 20) gives s = 10, so the father is 40.");
  f("le3", 2, "How many pairs of positive integers (x, y) satisfy 3x + 5y = 60?",
    ["2", "3", "4", "5"], 1,
    "5y and 60 are multiples of 5, so x must be too. x = 5, 10, 15 give y = 9, 6, 3. x = 20 gives y = 0, not positive. So 3 pairs.");

  f = add("Quant", "Quadratic Equations", "GC");
  f("qd1", 1, "The roots of x² − 7x + k = 0 differ by 1. What is k?",
    ["6", "10", "12", "14"], 2,
    "The roots add to 7 and differ by 1, so they are 3 and 4. k = product = 12.");
  f("qd2", 2, "If α and β are the roots of x² − 5x + 3 = 0, what is α² + β²?",
    ["19", "22", "25", "31"], 0,
    "α² + β² = (α + β)² − 2αβ = 25 − 6 = 19.");
  f("qd3", 2, "For which positive k does x² + kx + 16 = 0 have equal roots?",
    ["4", "8", "16", "32"], 1,
    "Equal roots need k² − 4 × 16 = 0, so k = 8.");
  f("qd4", 3, "What is the minimum value of x² − 6x + 13?",
    ["3", "4", "9", "13"], 1,
    "Complete the square: (x − 3)² + 4. The minimum is 4, at x = 3.");

  f = add("Quant", "Inequalities & Modulus", "GC");
  f("iq1", 1, "How many integers satisfy |x − 3| ≤ 4?",
    ["7", "8", "9", "10"], 2,
    "−4 ≤ x − 3 ≤ 4 gives −1 ≤ x ≤ 7, which is 9 integers.");
  f("iq2", 2, "Which values of x satisfy x² − 5x + 6 < 0?",
    ["x < 2", "2 < x < 3", "x > 3", "x < 2 or x > 3"], 1,
    "(x − 2)(x − 3) < 0 only between the roots: 2 < x < 3.");
  f("iq3", 3, "How many integers satisfy |x − 2| + |x + 3| = 5?",
    ["2", "5", "6", "Infinitely many"], 2,
    "The points 2 and −3 are 5 apart. The sum of distances to them equals 5 exactly when x lies between them: −3 ≤ x ≤ 2, which is 6 integers.");
  f("iq4", 2, "For x > 0, what is the minimum value of x + 9/x?",
    ["3", "6", "9", "10"], 1,
    "AM ≥ GM: x + 9/x ≥ 2√9 = 6, reached at x = 3.");

  f = add("Quant", "Functions", "GC");
  f("fn1", 1, "If f(x) = 2x + 3, what is f(f(2))?",
    ["11", "14", "17", "20"], 2,
    "f(2) = 7 and f(7) = 17.");
  f("fn2", 3, "If f(x) + 2f(1/x) = 3x for all x ≠ 0, what is f(2)?",
    ["−1", "1", "2", "3.5"], 0,
    "Put x = 2: f(2) + 2f(½) = 6. Put x = ½: f(½) + 2f(2) = 1.5. Solving the pair gives f(2) = −1.");
  f("fn3", 2, "If f(x) = x² − 4x + 3, for how many integers x is f(x) < 0?",
    ["0", "1", "2", "3"], 1,
    "(x − 1)(x − 3) < 0 means 1 < x < 3. Only x = 2 works.");

  f = add("Quant", "Logarithms", "C");
  f("lg1", 1, "What is log₂ 32 + log₃ 81?",
    ["7", "8", "9", "10"], 2,
    "32 = 2⁵ and 81 = 3⁴, so 5 + 4 = 9.");
  f("lg2", 2, "Given log₁₀ 2 = 0.301, how many digits does 2⁵⁰ have?",
    ["15", "16", "17", "50"], 1,
    "log₁₀ 2⁵⁰ = 50 × 0.301 = 15.05. Number of digits = integer part + 1 = 16.");
  f("lg3", 2, "If log₄ x = 3/2, what is x?",
    ["6", "8", "12", "16"], 1,
    "x = 4^(3/2) = (√4)³ = 8.");
  f("lg4", 3, "If log₂ x + log₂ (x − 2) = 3, what is x?",
    ["3", "4", "6", "8"], 1,
    "x(x − 2) = 2³ = 8, so x² − 2x − 8 = 0 and x = 4 (x = −2 is not allowed in a log).");

  f = add("Quant", "Exponents & Surds", "GC");
  f("ex1", 1, "If 2^(x+3) = 64, what is x?",
    ["2", "3", "4", "6"], 1,
    "64 = 2⁶, so x + 3 = 6 and x = 3.");
  f("ex2", 2, "Simplify (√5 + √3) / (√5 − √3).",
    ["4 + √15", "4 − √15", "8 + 2√15", "2 + √15"], 0,
    "Multiply top and bottom by (√5 + √3): (5 + 3 + 2√15) / (5 − 3) = 4 + √15.");
  f("ex3", 2, "Which is the largest: 2⁶⁰, 3⁴⁰, 5²⁴ or 6²⁰?",
    ["2⁶⁰", "3⁴⁰", "5²⁴", "6²⁰"], 1,
    "Take the 4th root of each: 2¹⁵ = 32,768; 3¹⁰ = 59,049; 5⁶ = 15,625; 6⁵ = 7,776. The largest is 3⁴⁰.");

  f = add("Quant", "Sequences & Series", "GC");
  f("sq1", 1, "What is the 10th term of the sequence 3, 7, 11, …?",
    ["36", "39", "40", "43"], 1,
    "a + 9d = 3 + 9 × 4 = 39.");
  f("sq2", 2, "What is the sum of the first 20 terms of 5, 8, 11, …?",
    ["610", "650", "670", "700"], 2,
    "20th term = 5 + 19 × 3 = 62. Sum = 20 × (5 + 62)/2 = 670.");
  f("sq3", 2, "What is the sum of the infinite series 8 + 4 + 2 + 1 + …?",
    ["15", "16", "18", "It has no finite sum"], 1,
    "Infinite GP with ratio ½: a/(1 − r) = 8/0.5 = 16.");
  f("sq4", 3, "In an arithmetic progression the 5th term is 17 and the 12th term is 45. What is the sum of the first 15 terms?",
    ["405", "420", "435", "450"], 2,
    "7d = 28, so d = 4 and a = 1. The 15th term is 57. Sum = 15 × (1 + 57)/2 = 435.");
  f("sq5", 2, "What is the sum of all two-digit numbers divisible by 7?",
    ["679", "707", "728", "735"], 2,
    "14, 21, …, 98 is 13 terms. Sum = 13 × (14 + 98)/2 = 728.");

  f = add("Quant", "Triangles", "C");
  f("tr1", 1, "A triangle has sides 9, 12 and 15. What is its area?",
    ["54", "60", "67.5", "90"], 0,
    "9-12-15 is a 3-4-5 triple, so it is right-angled. Area = ½ × 9 × 12 = 54.");
  f("tr2", 2, "What is the area of a triangle with sides 13, 14 and 15?",
    ["78", "84", "90", "91"], 1,
    "Heron: s = 21, area = √(21 × 8 × 7 × 6) = √7,056 = 84.");
  f("tr3", 2, "In triangle ABC, D is on AB and E is on AC with DE parallel to BC. If AD : DB = 2 : 3, what is the ratio of the area of triangle ADE to the area of trapezium DBCE?",
    ["2 : 3", "4 : 9", "4 : 21", "4 : 25"], 2,
    "AD : AB = 2 : 5, so the areas of ADE and ABC are in the ratio 4 : 25. The trapezium is the remaining 21 parts: 4 : 21.");
  f("tr4", 3, "What is the inradius of an equilateral triangle of side 6?",
    ["√3", "2", "2√3", "3"], 0,
    "Inradius = side / (2√3) = 6 / (2√3) = √3.");
  f("tr5", 2, "How many different triangles with integer sides have a perimeter of 12?",
    ["2", "3", "4", "5"], 1,
    "The longest side must be less than 6. The options are (2, 5, 5), (3, 4, 5) and (4, 4, 4): 3 triangles.");

  f = add("Quant", "Circles", "C");
  f("cr1", 1, "A chord of length 16 is drawn in a circle of radius 10. How far is it from the centre?",
    ["4", "6", "8", "√84"], 1,
    "The perpendicular from the centre bisects the chord: √(10² − 8²) = 6.");
  f("cr2", 2, "Two circles of radii 9 and 4 touch each other externally. What is the length of their direct common tangent?",
    ["10", "12", "13", "√97"], 1,
    "For circles touching externally the direct common tangent is 2√(r₁r₂) = 2√36 = 12.");
  f("cr3", 2, "An arc subtends an angle of 80° at the centre of a circle. What angle does it subtend at a point on the remaining part of the circle?",
    ["40°", "80°", "100°", "160°"], 0,
    "The angle at the circumference is half the angle at the centre: 40°.");
  f("cr4", 3, "A square is inscribed in a circle of radius 5√2. What is the area of the square?",
    ["50", "100", "100√2", "200"], 1,
    "The diagonal of the square is the diameter, 10√2. Side = 10, area = 100.");

  f = add("Quant", "Mensuration", "C");
  f("mn1", 1, "The surface area of a cube is 150 cm². What is its volume?",
    ["100 cm³", "125 cm³", "150 cm³", "216 cm³"], 1,
    "6a² = 150 gives a = 5. Volume = 125 cm³.");
  f("mn2", 2, "The radius of a cylinder is doubled and its height is halved. What happens to its volume?",
    ["It stays the same", "It doubles", "It becomes 4 times", "It halves"], 1,
    "Volume ∝ r²h. 2² × ½ = 2, so it doubles.");
  f("mn3", 2, "A metal sphere of radius 6 cm is melted and cast into cones of radius 3 cm and height 4 cm. How many cones are made?",
    ["12", "18", "24", "36"], 2,
    "Sphere = (4/3)π × 216 = 288π. Each cone = (1/3)π × 9 × 4 = 12π. 288/12 = 24.");
  f("mn4", 3, "A rectangular field 40 m by 30 m has a path 2 m wide running around it on the outside. What is the area of the path?",
    ["140 m²", "280 m²", "296 m²", "304 m²"], 2,
    "Outer rectangle is 44 × 34 = 1,496. Field is 1,200. Path = 296 m².");

  f = add("Quant", "Coordinate Geometry", "GC");
  f("cg1", 1, "What is the distance between the points (1, 2) and (4, 6)?",
    ["4", "5", "6", "7"], 1,
    "√(3² + 4²) = 5.");
  f("cg2", 2, "What is the area of the triangle formed by the line 3x + 4y = 24 and the two axes?",
    ["12", "24", "36", "48"], 1,
    "Intercepts are 8 and 6. Area = ½ × 8 × 6 = 24.");
  f("cg3", 2, "What is the slope of a line perpendicular to 2x − 3y + 5 = 0?",
    ["2/3", "−2/3", "3/2", "−3/2"], 3,
    "The given line has slope 2/3. A perpendicular line has slope −3/2.");
  f("cg4", 3, "How many points with integer coordinates lie strictly inside the triangle with vertices (0, 0), (6, 0) and (0, 6)?",
    ["6", "10", "15", "21"], 1,
    "Need x ≥ 1, y ≥ 1 and x + y ≤ 5. For x = 1, 2, 3, 4 there are 4, 3, 2, 1 values of y: 10 points.");

  f = add("Quant", "Permutations & Combinations", "GC");
  f("pc1", 1, "In how many ways can the letters of LEVEL be arranged?",
    ["30", "60", "120", "20"], 0,
    "5! / (2! × 2!) = 30, since L and E each repeat twice.");
  f("pc2", 2, "A committee of 3 men and 2 women is chosen from 6 men and 4 women. In how many ways?",
    ["60", "120", "240", "252"], 1,
    "C(6,3) × C(4,2) = 20 × 6 = 120.");
  f("pc3", 2, "In how many ways can 5 people sit around a circular table?",
    ["24", "60", "120", "12"], 0,
    "Circular arrangements of n people: (n − 1)! = 24.");
  f("pc4", 3, "In how many ways can 10 identical chocolates be shared among 3 children so that each gets at least one?",
    ["36", "45", "66", "120"], 0,
    "Place 2 dividers in the 9 gaps between chocolates: C(9, 2) = 36.");
  f("pc5", 3, "How many even 4-digit numbers with distinct digits can be formed from 0, 1, 2, 3, 4, 5?",
    ["120", "144", "156", "180"], 2,
    "Ending in 0: 5 × 4 × 3 = 60. Ending in 2 or 4: first digit has 4 choices (not 0, not the last digit), then 4 × 3 for the middle: 48 each, 96 in all. Total 156.");
  f("pc6", 2, "In how many ways can the letters of ORANGE be arranged so that the vowels are always together?",
    ["72", "144", "240", "720"], 1,
    "Treat O, A, E as one block: 4 units arrange in 4! = 24 ways, and the vowels inside in 3! = 6 ways. 24 × 6 = 144.");

  f = add("Quant", "Probability", "GC");
  f("pb1", 1, "Two dice are thrown. What is the probability that the sum is 8?",
    ["1/9", "5/36", "1/6", "7/36"], 1,
    "(2,6), (3,5), (4,4), (5,3), (6,2): 5 outcomes out of 36.");
  f("pb2", 2, "A bag has 4 red and 5 blue balls. Two are drawn without replacement. What is the probability that both are the same colour?",
    ["4/9", "5/9", "1/2", "16/81"], 0,
    "Same colour: C(4,2) + C(5,2) = 6 + 10 = 16 out of C(9,2) = 36. That is 4/9.");
  f("pb3", 2, "What is the probability that a leap year has 53 Sundays?",
    ["1/7", "2/7", "53/366", "3/7"], 1,
    "366 days = 52 weeks + 2 extra days. The 2 extra days can be 7 consecutive pairs, 2 of which include a Sunday: 2/7.");
  f("pb4", 3, "A and B take turns tossing a fair coin, A first. The first to get heads wins. What is the probability that A wins?",
    ["1/2", "3/5", "2/3", "3/4"], 2,
    "A wins on toss 1, 3, 5…: ½ + ⅛ + 1/32 + … = (½)/(1 − ¼) = 2/3.");
  f("pb5", 2, "Three fair coins are tossed. What is the probability of at least two heads?",
    ["3/8", "1/2", "5/8", "7/8"], 1,
    "Exactly two heads: 3 ways. Three heads: 1 way. 4 out of 8 = 1/2.");

  f = add("Quant", "Set Theory", "GC");
  f("st1", 1, "In a class of 50, 30 play cricket, 25 play football and 10 play both. How many play neither?",
    ["0", "5", "10", "15"], 1,
    "At least one: 30 + 25 − 10 = 45. Neither: 5.");
  f("st2", 3, "In a survey, 60 people like tea, 50 like coffee and 40 like juice. 25 like tea and coffee, 20 like coffee and juice, 15 like tea and juice, and 10 like all three. How many like exactly one of the three?",
    ["50", "60", "70", "90"], 1,
    "Total who like something: 150 − 60 + 10 = 100. Exactly two: (25 − 10) + (20 − 10) + (15 − 10) = 30. Exactly one: 100 − 30 − 10 = 60.");

  f = add("Quant", "Statistics", "GC");
  f("stt1", 1, "What is the median of 7, 3, 9, 5, 11, 4?",
    ["5", "6", "6.5", "7"], 1,
    "Sorted: 3, 4, 5, 7, 9, 11. The median is the mean of 5 and 7: 6.");
  f("stt2", 2, "Every value in a data set is increased by 5. What happens to the standard deviation?",
    ["It increases by 5", "It increases by √5", "It is unchanged", "It is multiplied by 5"], 2,
    "Adding a constant shifts every value and the mean equally, so the spread does not change.");
  f("stt3", 2, "What is the population standard deviation of 2, 4, 6, 8, 10?",
    ["2", "2√2", "√10", "4"], 1,
    "Mean = 6. Squared deviations: 16, 4, 0, 4, 16, mean 8. SD = √8 = 2√2.");
  f("stt4", 3, "Five distinct positive integers have a mean of 10 and a median of 12. What is the largest possible value of the biggest number?",
    ["20", "22", "24", "26"], 1,
    "Sum = 50. To make the biggest as large as possible, make the others as small as possible: 1, 2, 12, 13. The fifth is 50 − 28 = 22.");

  /* ============================ VERBAL ============================ */

  f = add("Verbal", "Critical Reasoning", "G");
  f("crw1", 2, "A city added bike lanes to its main roads last year. Since then, reported cycling accidents have risen by 30%. A councillor concludes that the lanes have made cycling more dangerous.\n\nWhich of the following most weakens the councillor's conclusion?",
    ["The lanes cost more to build than was budgeted.", "The number of people cycling on these roads has more than doubled since the lanes opened.", "Some drivers have complained that the lanes slow down traffic.", "Accidents involving pedestrians have stayed the same."], 1,
    "If cyclists more than doubled while accidents rose only 30%, the risk per cyclist fell. The conclusion confuses a total with a rate.", { k: "Weaken" });
  f("crw2", 2, "A study found that people who drink green tea every day have lower rates of heart disease than those who never drink it. The researchers conclude that green tea protects the heart.\n\nWhich of the following most weakens the conclusion?",
    ["Green tea contains less caffeine than coffee.", "Some participants drank more than three cups a day.", "Daily green tea drinkers are far more likely than others to exercise and to avoid smoking.", "Heart disease is a leading cause of death in many countries."], 2,
    "It offers another cause. Exercise and not smoking, and not the tea, could explain the lower rates.", { k: "Weaken" });
  f("crs1", 2, "At one company, employees who work from home two days a week report higher job satisfaction than those who come in every day. Management concludes that allowing remote work raises satisfaction.\n\nWhich of the following most strengthens the conclusion?",
    ["The company saves money on office space when people work remotely.", "The employees allowed to work remotely were those who already had the highest satisfaction scores.", "When a randomly chosen group of office-only employees was moved to the two-day remote schedule, their satisfaction scores rose.", "The satisfaction survey was filled in online."], 2,
    "Random selection rules out the possibility that happier people chose remote work. The rise after the switch supports cause and effect.", { k: "Strengthen" });
  f("cra1", 2, "Sales of a tea brand rose sharply in the month after its packaging was changed to green. The marketing head concludes that the new colour caused the rise.\n\nThe argument depends on which assumption?",
    ["Green is the most popular colour among tea buyers.", "No other change in that month, such as a price cut or an advertising campaign, accounts for the rise.", "Competing brands did not change their packaging.", "Sales will continue to rise next month."], 1,
    "A causal claim from timing alone assumes no other cause was at work. Negate it (there was a price cut that explains the rise) and the argument collapses.", { k: "Assumption" });
  f("cra2", 2, "Since the new highway opened, the drive between towns A and B takes an hour less. Therefore shops in B will soon see more customers from A.\n\nThe argument assumes that",
    ["shops in B are cheaper than shops in A.", "the length of the drive was one reason people from A did not shop in B.", "the highway was built mainly to help shops in B.", "people in B will not start shopping in A."], 1,
    "A shorter drive only brings more shoppers if drive time was holding them back. If it never mattered, the conclusion does not follow.", { k: "Assumption" });
  f("cri1", 3, "All managers at Zeta have completed leadership training. Some employees who completed leadership training have also completed the finance course. No one who has completed the finance course works in the Pune office.\n\nWhich of the following must be true?",
    ["Some managers have completed the finance course.", "No manager works in the Pune office.", "Some employees who completed leadership training do not work in the Pune office.", "Everyone who completed the finance course is a manager."], 2,
    "Some leadership-trained employees did the finance course, and nobody from the finance course is in Pune. So those employees are not in Pune. The other options go beyond what is stated.", { k: "Inference" });
  f("crp1", 2, "A town raised parking fees in its centre to cut car traffic. As expected, fewer cars parked there. Yet the number of cars driving through the centre did not fall.\n\nWhich of the following best explains this?",
    ["The fees were raised by a larger amount than first planned.", "Many people who used to park now come by taxi or are dropped off by cars that drive in and out without parking.", "The town used the fee income to repair roads.", "Parking fees in nearby towns stayed the same."], 1,
    "It shows how fewer parked cars and unchanged traffic can both be true: the trips still happen, in cars that do not park.", { k: "Resolve the paradox" });
  f("crf1", 1, "A fitness magazine surveyed its readers and found that 80% exercise at least three times a week. It concluded that most adults in the country exercise regularly.\n\nThe reasoning is flawed because it",
    ["relies on a group that is unlikely to represent adults in general.", "does not say what kind of exercise the readers do.", "assumes exercise is good for health.", "uses a percentage and not an actual number."], 0,
    "Readers of a fitness magazine are far more likely to exercise than the average adult. The sample is biased.", { k: "Flaw" });
  f("cre1", 2, "A school began serving free breakfast, and test scores rose the following term. The principal credits the breakfast programme.\n\nWhich of the following would be most useful to know in evaluating the principal's claim?",
    ["What the breakfast costs per student.", "Whether scores at similar schools without a breakfast programme also rose that term.", "Whether students like the food.", "How many teachers the school has."], 1,
    "If scores rose everywhere, something else (an easier test, for instance) explains it. If they rose only here, the claim is stronger.", { k: "Evaluate" });
  f("crs2", 2, "A factory switched to a new machine supplier, and the share of defective units fell. The manager concludes that the new machines are more precise.\n\nWhich of the following most strengthens the conclusion?",
    ["The new machines cost less to maintain.", "The workers, raw materials and inspection standards stayed the same after the switch.", "The factory also makes a second product on older machines.", "The supplier offers a longer warranty."], 1,
    "It removes other explanations for the drop in defects, leaving the machines as the likely cause.", { k: "Strengthen" });

  const P1 = "For decades, economists assumed that people offered a choice would weigh costs and benefits and pick whatever served them best. Research on default options has complicated that picture. When employees must actively sign up for a retirement plan, enrolment is often low; when they are enrolled automatically and must act to leave, most stay in. The plans are identical. What changes is only which outcome requires effort. Critics of using defaults in policy argue that this is manipulation, since it exploits inertia and persuades no one. Defenders reply that there is no neutral design: some option must be the default, so the real question is whether it is chosen carelessly or with people's likely interests in mind.";
  const P2 = "Coral reefs are built by tiny animals that host algae inside their tissues. The algae photosynthesise and pass sugars to the coral; the coral supplies shelter and nutrients. When water grows unusually warm, this partnership breaks down. The algae begin producing harmful compounds, and the coral expels them, turning white, a state known as bleaching. A bleached coral is not dead. If temperatures fall within a few weeks, algae can return and the coral recovers. But a coral without algae is starving, and prolonged heat kills it. Some researchers have found that corals in naturally variable waters, such as tidal pools that heat up daily, bleach less readily than those from stable environments, which suggests that past exposure to heat can build tolerance.";
  const P3 = "The historian who writes about a distant century faces a temptation that the chronicler of her own time does not: she knows how the story ends. Knowing that an empire fell, she is inclined to read every earlier quarrel as a crack in the foundation, every reform as a doomed attempt at repair. Yet the people who lived through those years did not experience them as a prelude. For them the future was open, and many outcomes that now seem inevitable were then merely possible, or even unlikely. Good history, on this view, requires a deliberate forgetting: the writer must recover the uncertainty in which decisions were actually made. This does not mean abandoning explanation. It means explaining why one possibility was realised without pretending the others never existed.";

  f = add("Verbal", "Reading Comprehension", "GC");
  f("rc1a", 2, "The passage is mainly concerned with",
    ["arguing that retirement plans should be compulsory.", "describing how default options shape choices and the debate over using them.", "showing that economists no longer study decision-making.", "explaining why employees distrust their employers."], 1,
    "The passage first describes the effect of defaults, then presents critics and defenders. It does not take the extreme positions in the other options.", { p: P1, k: "Main idea" });
  f("rc1b", 2, "The defenders' reply rests on the claim that",
    ["people always choose what is best for them.", "inertia can be removed with better information.", "a default of some kind cannot be avoided.", "critics misunderstand how retirement plans work."], 2,
    "'There is no neutral design: some option must be the default.' Their case starts from that.", { p: P1, k: "Detail" });
  f("rc1c", 3, "The enrolment example most strongly suggests that",
    ["automatic enrolment plans offer better returns.", "many decisions depend on how much effort a choice takes and not only on its merits.", "employees who opt out are making a mistake.", "most employees do not understand retirement plans."], 1,
    "The plans are identical and only the effort required differs, yet the outcomes differ sharply.", { p: P1, k: "Inference" });
  f("rc2a", 1, "According to the passage, bleaching happens when",
    ["algae consume the coral's tissue.", "the coral expels algae that have started producing harmful compounds.", "cold water kills the algae.", "the coral stops supplying shelter to the algae."], 1,
    "Stated directly: in warm water the algae produce harmful compounds and the coral expels them, turning white.", { p: P2, k: "Detail" });
  f("rc2b", 2, "The finding about tidal pools most supports which statement?",
    ["Corals in stable waters are healthier overall.", "Corals with a history of temperature swings may cope better with warming.", "Tidal pools contain more algae than open reefs.", "Bleaching is caused mainly by tides."], 1,
    "Corals from variable waters bleach less readily, which the passage reads as tolerance built by past exposure.", { p: P2, k: "Inference" });
  f("rc2c", 2, "With which statement would the author most likely disagree?",
    ["Coral and algae both gain from living together.", "Long periods of heat can kill coral.", "Bleaching cannot be reversed once it begins.", "A coral without algae lacks its main food source."], 2,
    "The passage says a bleached coral is not dead and can recover if temperatures fall within a few weeks.", { p: P2, k: "Author's view" });
  f("rc3a", 2, "In the passage, 'a deliberate forgetting' refers to",
    ["ignoring evidence that contradicts the historian's thesis.", "setting aside knowledge of the outcome to see events as people at the time saw them.", "leaving out minor events to keep the account short.", "refusing to explain why events happened."], 1,
    "The next clause defines it: recovering the uncertainty in which decisions were actually made.", { p: P3, k: "Meaning in context" });
  f("rc3b", 3, "The author would most likely agree that",
    ["historians should not try to explain why empires fall.", "the fact that something happened does not show it was bound to happen.", "writers of contemporary events produce better history.", "reforms in declining empires are always futile."], 1,
    "Outcomes that 'now seem inevitable were then merely possible, or even unlikely'. Explanation is kept, inevitability is rejected.", { p: P3, k: "Inference" });
  f("rc3c", 2, "The main purpose of the passage is to",
    ["warn against letting hindsight distort accounts of the past.", "show that distant history cannot be known.", "compare two empires that fell.", "criticise historians for writing about their own time."], 0,
    "The whole passage is about the pull of knowing the ending and how good history resists it.", { p: P3, k: "Purpose" });

  f = add("Verbal", "Para Jumbles", "C");
  f("pj1", 2, "Arrange the sentences into a coherent paragraph.\n\nA. But the first printed books looked almost exactly like manuscripts.\nB. The printing press is often described as a sudden break with the past.\nC. Only decades later did features such as title pages and page numbers become standard.\nD. Printers copied the scribes' lettering and left spaces for hand-painted initials.",
    ["BADC", "ABDC", "BDAC", "DBAC"], 0,
    "B states the common view. A contradicts it with 'But'. D gives the detail of how books copied manuscripts. C closes with what changed later.");
  f("pj2", 2, "Arrange the sentences into a coherent paragraph.\n\nA. As a result, the same river can be clean at its source and unsafe a hundred kilometres downstream.\nB. Rivers collect whatever the land around them sheds.\nC. Farms add fertiliser run-off, towns add sewage, and factories add chemical waste.\nD. Each of these enters at a different point along the river's course.",
    ["BCDA", "CBDA", "BDCA", "ABCD"], 0,
    "B is the general opener. C lists what is shed. 'Each of these' in D points back to C. 'As a result' in A concludes.");
  f("pj3", 3, "Arrange the sentences into a coherent paragraph.\n\nA. This is why a rumour repeated by several friends feels more believable than a report read once in a newspaper.\nB. People rarely check claims against evidence themselves.\nC. Instead, they rely on how often they have heard a claim and from whom.\nD. Familiarity, in other words, is mistaken for truth.",
    ["BCAD", "BACD", "CBDA", "ACBD"], 0,
    "B opens. 'Instead' in C needs B before it. 'This is why' in A draws on C. D sums up with 'in other words'.");
  f("pj4", 2, "Arrange the sentences into a coherent paragraph.\n\nA. The result was a calendar that drifted slowly against the seasons.\nB. Early Roman calendars counted months by the moon.\nC. Julius Caesar ended the confusion by fixing the year at 365 days with a leap day every fourth year.\nD. Twelve lunar months, however, fall about eleven days short of a solar year.",
    ["BADC", "BDAC", "DBAC", "BDCA"], 1,
    "B introduces lunar months. D gives the problem with them. A gives the result. C gives the fix.");

  f = add("Verbal", "Odd Sentence Out", "C");
  f("oo1", 1, "Four of these sentences form a paragraph. Which one does not belong?\n\n1. Honeybees tell each other where food is through a pattern of movement called the waggle dance.\n2. The angle of the dance shows the direction of the food relative to the sun.\n3. The length of the waggle signals how far away the food is.\n4. Honey has been found, still edible, in tombs thousands of years old.\n5. Other bees follow the dancer closely and then fly out to the spot.",
    ["Sentence 2", "Sentence 3", "Sentence 4", "Sentence 5"], 2,
    "Sentences 1, 2, 3 and 5 explain the waggle dance. Sentence 4 is about honey lasting, a different subject.");
  f("oo2", 2, "Four of these sentences form a paragraph. Which one does not belong?\n\n1. Urban trees lower summer temperatures by shading pavements and releasing water vapour.\n2. A single mature tree can cool the air around it as much as several air conditioners.\n3. Cities that have expanded their tree cover report fewer heat-related hospital visits.\n4. Tree roots frequently damage underground pipes and footpaths.\n5. The cooling effect is strongest in dense neighbourhoods with little open ground.",
    ["Sentence 1", "Sentence 3", "Sentence 4", "Sentence 5"], 2,
    "The paragraph is about trees cooling cities. Sentence 4 is about root damage and connects to nothing else.");
  f("oo3", 2, "Four of these sentences form a paragraph. Which one does not belong?\n\n1. A language dies when its last fluent speaker does.\n2. With it goes knowledge that was never written down, such as names for local plants and their uses.\n3. Linguists estimate that a language disappears roughly every two weeks.\n4. Recording elderly speakers is therefore a race against time.\n5. Many of the world's most widely spoken languages use the Latin alphabet.",
    ["Sentence 2", "Sentence 3", "Sentence 4", "Sentence 5"], 3,
    "The paragraph is about languages dying out. Sentence 5 is about writing systems of major languages.");

  f = add("Verbal", "Para Summary", "C");
  f("ps1", 2, "Open-plan offices were introduced with the promise that removing walls would make colleagues talk to one another more. Studies that tracked employees before and after such redesigns found the opposite: face-to-face conversation dropped sharply, while email and messaging rose. Exposed to constant observation, people appear to withdraw, using headphones and screens to create the privacy the architecture removed.\n\nWhich option best summarises the paragraph?",
    ["Open-plan offices reduce face-to-face talk because workers, feeling exposed, retreat into digital communication.", "Open-plan offices fail because employees dislike their colleagues.", "Email is more efficient than conversation, which is why open-plan workers prefer it.", "Companies should bring back walls to improve productivity."], 0,
    "It covers the finding and the reason given. The others add claims the paragraph never makes: dislike, efficiency, a recommendation.");
  f("ps2", 2, "It is tempting to judge a decision by its outcome. A gambler who stakes his savings on one spin and wins is called bold; had he lost, the same act would be called reckless. But the quality of a decision lies in the reasoning and information available when it was made. Good decisions sometimes turn out badly and bad ones sometimes well, because chance intervenes between choice and result.\n\nWhich option best summarises the paragraph?",
    ["Gamblers who win are bold and those who lose are reckless.", "Decisions should be judged by the reasoning behind them and not by results, since luck affects outcomes.", "Outcomes are the only reliable measure of a decision.", "Because chance governs results, careful reasoning is of little use."], 1,
    "The paragraph separates decision quality from outcome and gives chance as the reason. Option 4 twists this into reasoning being useless.", { fix: 1 });

  /* ========================= DATA & LOGIC ========================= */

  window.DS_OPTIONS = [
    "Statement (1) alone is sufficient, but (2) alone is not.",
    "Statement (2) alone is sufficient, but (1) alone is not.",
    "Both statements together are sufficient, but neither alone is.",
    "Each statement alone is sufficient.",
    "The statements together are not sufficient."
  ];
  const DS = window.DS_OPTIONS;

  f = add("Data & Logic", "Data Sufficiency", "G");
  f("ds1", 1, "Is the integer n even?\n\n(1) n² is even.\n(2) 3n is even.",
    DS, 3,
    "(1) An odd number squared is odd, so n is even. (2) 3 is odd, so n must supply the factor of 2. Each alone answers the question.");
  f("ds2", 2, "What is the value of x?\n\n(1) x² = 16\n(2) x < 0",
    DS, 2,
    "(1) gives x = 4 or −4. (2) alone gives no value. Together, x = −4.");
  f("ds3", 2, "Is x > y?\n\n(1) x² > y²\n(2) x + y > 0",
    DS, 2,
    "(1) alone fails: x = −3, y = 1 fits. (2) alone fails: x = 1, y = 2 fits. Together: (x − y)(x + y) > 0 and x + y > 0, so x − y > 0.");
  f("ds4", 3, "What is the average of a, b and c?\n\n(1) a + b = 10\n(2) b + c = 14",
    DS, 4,
    "Adding gives a + 2b + c = 24, which still depends on b. The sum a + b + c cannot be fixed.");
  f("ds5", 2, "A shop sold a shirt at a profit. What was the profit percent?\n\n(1) The selling price was ₹600.\n(2) The profit was ₹100.",
    DS, 2,
    "Profit percent needs both profit and cost. Together: cost = 500, profit = 100, so 20%.");
  f("ds6", 3, "x and y are positive integers. Is xy divisible by 6?\n\n(1) x is divisible by 3.\n(2) x + y is odd.",
    DS, 2,
    "(1) gives the factor 3 but not 2. (2) means one of x, y is even, giving the factor 2 but not 3. Together xy has both factors.");
  f("ds7", 3, "Is |x| < 1?\n\n(1) x² < x\n(2) x³ < x",
    DS, 0,
    "(1) holds only for 0 < x < 1, so the answer is yes. (2) holds for 0 < x < 1 and also for x < −1, so the answer can be yes or no.");

  const T1 = { h: ["Product", "2022", "2023", "2024"], r: [["A", "120", "150", "180"], ["B", "200", "180", "210"], ["C", "80", "100", "150"], ["D", "100", "120", "110"]], cap: "Sales in ₹ lakh" };
  const T2 = { h: ["Head", "Share"], r: [["Rent", "30%"], ["Food", "25%"], ["Education", "15%"], ["Savings", "12%"], ["Transport", "10%"], ["Others", "8%"]], cap: "Monthly budget of ₹60,000" };
  const T3 = { h: ["Store", "Revenue (₹ lakh)", "Employees", "Customers"], r: [["P", "240", "12", "30,000"], ["Q", "300", "20", "50,000"], ["R", "180", "8", "20,000"], ["S", "360", "24", "40,000"], ["T", "150", "10", "25,000"]], cap: "Five stores, last year" };

  f = add("Data & Logic", "Data Interpretation", "GC");
  f("di1a", 2, "Which product had the highest percentage growth in sales from 2022 to 2024?",
    ["A", "B", "C", "D"], 2,
    "A: 50%. B: 5%. C: 80 to 150 is 87.5%. D: 10%. C is highest.", { tbl: T1 });
  f("di1b", 2, "Roughly what share of total sales in 2023 came from product B?",
    ["27%", "30%", "33%", "36%"], 2,
    "Total for 2023 = 150 + 180 + 100 + 120 = 550. 180/550 ≈ 32.7%.", { tbl: T1 });
  f("di1c", 2, "By roughly what percent did total sales grow from 2023 to 2024?",
    ["10%", "15%", "18%", "30%"], 2,
    "2023 total = 550, 2024 total = 650. 100/550 ≈ 18.2%.", { tbl: T1 });
  f("di1d", 1, "For how many products did sales rise in both years?",
    ["1", "2", "3", "4"], 1,
    "A and C rose both times. B fell in 2023 and D fell in 2024.", { tbl: T1 });
  f("di2a", 1, "How much more is spent on Food than on Education each month?",
    ["₹3,000", "₹4,500", "₹6,000", "₹9,000"], 2,
    "The gap is 10% of 60,000 = 6,000.", { tbl: T2 });
  f("di2b", 2, "Rent rises by 10%. The total budget is unchanged and the extra rent is taken from Savings. What is the new monthly saving?",
    ["₹5,400", "₹6,000", "₹6,480", "₹7,020"], 0,
    "Rent is 18,000, so the rise is 1,800. Savings were 7,200 and become 5,400.", { tbl: T2 });
  f("di2c", 1, "If this budget is drawn as a pie chart, what is the angle of the Education slice?",
    ["15°", "45°", "54°", "60°"], 2,
    "15% of 360° = 54°. Each 1% is 3.6°.", { tbl: T2 });
  f("di3a", 2, "Which store has the highest revenue per employee?",
    ["P", "Q", "R", "S"], 2,
    "In ₹ lakh per employee: P 20, Q 15, R 22.5, S 15, T 15. R is highest.", { tbl: T3 });
  f("di3b", 3, "For how many stores is revenue per customer above ₹800?",
    ["1", "2", "3", "4"], 1,
    "Revenue per customer: P ₹800, Q ₹600, R ₹900, S ₹900, T ₹600. Only R and S are above 800 (P is exactly 800).", { tbl: T3 });
  f("di3c", 1, "What is the median revenue of the five stores?",
    ["₹180 lakh", "₹240 lakh", "₹246 lakh", "₹300 lakh"], 1,
    "Sorted: 150, 180, 240, 300, 360. The middle value is 240. (246 is the mean.)", { tbl: T3 });

  f = add("Data & Logic", "Two-Part Analysis", "G");
  f("tpa1", 2, "A 600-litre tank is filled by pipe X at x litres a minute and drained by pipe Y at y litres a minute. With only X open, the empty tank fills in 40 minutes. With both open, it fills in 60 minutes.\n\nWhich pair of values fits?",
    ["x = 15, y = 5", "x = 10, y = 5", "x = 15, y = 10", "x = 20, y = 10"], 0,
    "X alone: 600/40 = 15. Both: net 600/60 = 10, so y = 15 − 10 = 5.");
  f("tpa2", 3, "A project needs a lead and a reviewer, chosen from Asha, Bala, Chitra and Dev.\n• Asha cannot be the lead.\n• Bala will be the reviewer only if Chitra is the lead.\n• Dev refuses to work with Chitra.\n• Chitra cannot be the reviewer.\n\nWhich pairing is possible?",
    ["Lead Chitra, reviewer Dev", "Lead Dev, reviewer Bala", "Lead Bala, reviewer Dev", "Lead Asha, reviewer Bala"], 2,
    "Option 1 puts Dev with Chitra. Option 2 has Bala reviewing without Chitra leading. Option 4 has Asha leading. Bala leading with Dev reviewing breaks no rule.", { fix: 1 });

  const SRC = "Source 1, memo from the manager:\n'Our budget for the offsite is ₹50,000 in all. Pick the venue that lets us take the most people.'\n\nSource 2, venue rate card:\nVenue A: ₹20,000 flat fee plus ₹2,000 per person\nVenue B: no flat fee, ₹3,500 per person\nVenue C: ₹10,000 flat fee plus ₹3,000 per person";
  f = add("Data & Logic", "Multi-Source Reasoning", "G");
  f("msr1", 2, "Which venue should be picked, and how many people can go?",
    ["Venue A, 15 people", "Venue B, 14 people", "Venue C, 13 people", "Venue A, 14 people"], 0,
    "A: (50,000 − 20,000)/2,000 = 15. B: 50,000/3,500 gives 14. C: 40,000/3,000 gives 13. A allows the most.", { p: SRC });
  f("msr2", 2, "For how many people do Venue A and Venue C cost exactly the same?",
    ["5", "8", "10", "12"], 2,
    "20,000 + 2,000n = 10,000 + 3,000n gives n = 10 (₹40,000 each).", { p: SRC });

  f = add("Data & Logic", "Linear Arrangement", "C");
  f("la1", 2, "Five friends P, Q, R, S and T sit in a row facing north.\n• T sits exactly in the middle.\n• Q sits immediately to the right of P.\n• R sits at one of the ends.\n• P is not at an end.\n\nWho sits immediately to the left of T?",
    ["P", "Q", "R", "S"], 3,
    "T is 3rd. P and Q are together with P not at an end, so P is 4th and Q is 5th. R takes the other end, 1st. S is 2nd, just left of T. Order: R S T P Q.");
  f("la2", 3, "Six people A to F sit in a row, left to right.\n• A is third from the left.\n• D is immediately to the right of A.\n• B and C sit at the two ends.\n• E is not next to B.\n• F is somewhere to the left of D.\n\nWho sits between D and C?",
    ["B", "E", "F", "No one"], 1,
    "A is 3rd, D is 4th. E and F take seats 2 and 5. F is left of D, so F is 2nd and E is 5th. E is not next to B, so B is 1st and C is 6th. Order: B F A D E C.");

  f = add("Data & Logic", "Circular Arrangement", "C");
  f("ca1", 2, "Six friends A to F sit evenly around a round table.\n• A sits opposite D.\n• B sits next to A.\n• C sits opposite B.\n• E is not next to A.\n\nWho sits opposite E?",
    ["A", "B", "C", "F"], 3,
    "Fix A, with D opposite. B is beside A, C opposite B (so C is beside D). Two seats remain: one beside A and one beside D. E is not beside A, so F is. Those two seats face each other, so F is opposite E.");
  f("ca2", 3, "Six friends A to F sit evenly around a round table.\n• A sits opposite D.\n• B sits next to A.\n• C sits opposite B.\n• E is not next to A.\n\nWho are D's two neighbours?",
    ["B and F", "C and E", "C and F", "E and F"], 1,
    "A's neighbours are B and F. The seats beside D are the ones opposite them: C (opposite B) and E (opposite F).");

  f = add("Data & Logic", "Ordering & Ranking", "C");
  f("or1", 1, "In a class of 40, Riya ranks 12th from the top. What is her rank from the bottom?",
    ["27th", "28th", "29th", "30th"], 2,
    "Rank from bottom = total − rank from top + 1 = 40 − 12 + 1 = 29.");
  f("or2", 2, "Five people have different heights. A is taller than B but shorter than C. D is taller than C. E is shorter than B. Who is in the middle?",
    ["A", "B", "C", "D"], 0,
    "D > C > A > B > E. The middle one is A.");
  f("or3", 3, "In a row, A is 15th from the left and B is 12th from the right. They swap places, and A is now 22nd from the left. How many people are in the row?",
    ["31", "32", "33", "34"], 2,
    "After the swap A stands in B's old place, which is 22nd from the left and 12th from the right. Total = 22 + 12 − 1 = 33.");

  f = add("Data & Logic", "Blood Relations", "C");
  f("br1", 1, "Pointing to a boy, Neha says, 'He is the son of my father's father's only child.' How is the boy related to Neha?",
    ["Cousin", "Brother", "Uncle", "Nephew"], 1,
    "Her father's father's only child is her father. Her father's son is her brother.");
  f("br2", 2, "A is B's sister. C is B's mother. D is C's father. E is D's mother. How is A related to D?",
    ["Daughter", "Granddaughter", "Grandmother", "Niece"], 1,
    "A's mother is C, and C's father is D. So A is D's granddaughter.");

  f = add("Data & Logic", "Binary Logic", "C");
  f("bl1", 3, "Of three friends, exactly one always tells the truth and the other two always lie.\nA says: 'B is a liar.'\nB says: 'C is a liar.'\nC says: 'A and B are both liars.'\n\nWho tells the truth?",
    ["A", "B", "C", "It cannot be determined"], 1,
    "If A is truthful, B lies, so C is truthful too: two truth-tellers, impossible. If C is truthful, A is a liar, yet A's statement 'B is a liar' would be true: impossible. If B is truthful, C lies (correct, since B is no liar) and A lies (correct, since B is not a liar). So B.");
  f("bl2", 2, "Three boxes are labelled 'Apples', 'Oranges' and 'Mixed'. Every label is wrong. You may take out one fruit from one box. Which box should you pick from to work out all three?",
    ["The box labelled 'Apples'", "The box labelled 'Oranges'", "The box labelled 'Mixed'", "It cannot be done with one fruit"], 2,
    "The 'Mixed' box must hold only one kind. If you draw an apple, it is the apples box; then the box labelled 'Oranges' cannot be oranges or apples, so it is mixed, and the last one is oranges.");

  f = add("Data & Logic", "Games & Tournaments", "C");
  f("gt1", 1, "Eight players play a round-robin tournament, each playing every other player once. How many matches are played?",
    ["16", "28", "56", "64"], 1,
    "C(8, 2) = 8 × 7 / 2 = 28.");
  f("gt2", 1, "A knockout tournament starts with 64 players. How many matches are needed to find the winner?",
    ["32", "62", "63", "64"], 2,
    "Each match knocks out one player and 63 players must be knocked out.");
  f("gt3", 2, "Five teams play a round-robin. A win earns 2 points, a draw 1 point each and a loss 0. What is the total of all teams' points at the end?",
    ["10", "15", "20", "It depends on the results"], 2,
    "There are 10 matches and each hands out exactly 2 points, however it ends. Total = 20.");
  f("gt4", 3, "Six players play a round-robin with no draws. What is the largest number of players who could each win exactly 4 matches?",
    ["2", "3", "4", "5"], 1,
    "There are 15 matches, so 15 wins in all. Four players with 4 wins would need 16. Three is possible: A, B, C each beat the other three players and beat one another in a cycle.");

  f = add("Data & Logic", "Logical Deduction", "GC");
  f("sy1", 2, "All roses are flowers. Some flowers fade quickly.\n\nWhich of the following must be true?",
    ["Some roses fade quickly.", "No rose fades quickly.", "All flowers that fade quickly are roses.", "None of the above must be true."], 3,
    "The flowers that fade quickly may or may not include roses. Nothing in options 1 to 3 is forced.");
  f("sy2", 1, "If it rains, the match is cancelled. The match was not cancelled.\n\nWhat follows?",
    ["It rained.", "It did not rain.", "It may or may not have rained.", "The match was postponed."], 1,
    "If it had rained, the match would have been cancelled. It was not, so it did not rain (the contrapositive).");
  f("sy3", 2, "Entry to the hall is allowed only with a ticket.\n\nWhich of the following must be true?",
    ["Everyone with a ticket entered the hall.", "Anyone who entered the hall had a ticket.", "Anyone who did not enter had no ticket.", "Some people entered without a ticket."], 1,
    "'Only with a ticket' makes a ticket necessary, not sufficient. Entered → had a ticket. A ticket-holder may still have stayed outside.");

  f = add("Data & Logic", "Matching Puzzles", "C");
  f("mp1", 2, "Anu, Bharat and Charu each own a different pet (cat, dog, parrot) and live in different cities (Delhi, Pune, Kochi).\n• Anu does not live in Pune.\n• Bharat lives in Delhi.\n• The parrot's owner lives in Kochi.\n• Charu does not own the cat.\n\nWho owns the dog?",
    ["Anu", "Bharat", "Charu", "It cannot be determined"], 2,
    "Bharat is in Delhi, so Anu (not Pune) is in Kochi and Charu is in Pune. The Kochi resident, Anu, owns the parrot. Charu does not own the cat, so Charu has the dog and Bharat the cat.");
  f("mp2", 3, "Four talks W, X, Y and Z are scheduled one a day from Monday to Thursday.\n• W is before X.\n• Y is not on Monday or Thursday.\n• Z is the day after Y.\n• X is not on Tuesday.\n\nWhich talk is on Wednesday?",
    ["W", "X", "Y", "Z"], 3,
    "Y–Z is Tue–Wed or Wed–Thu. If Wed–Thu, W and X take Mon and Tue, putting X on Tuesday, which is not allowed. So Y is Tuesday, Z is Wednesday, W is Monday, X is Thursday.");

  f = add("Data & Logic", "Cubes", "C");
  f("cb1", 2, "A cube is painted on all faces and cut into 64 equal small cubes. How many small cubes have exactly two painted faces?",
    ["8", "12", "24", "36"], 2,
    "It is a 4 × 4 × 4 cube. Two-face cubes sit on the edges, not at corners: 12 edges × (4 − 2) = 24.");
  f("cb2", 2, "A cube is painted on all faces and cut into 125 equal small cubes. How many small cubes have no paint at all?",
    ["8", "27", "36", "64"], 1,
    "It is a 5 × 5 × 5 cube. The unpainted ones form the inner (5 − 2)³ = 27.");

  f = add("Data & Logic", "Clocks", "C");
  f("clk1", 2, "What is the angle between the hands of a clock at 3:40?",
    ["110°", "120°", "130°", "140°"], 2,
    "Angle = |30H − 5.5M| = |90 − 220| = 130°.");
})();

// Quick tricks per topic, shown on the home screen and after each answer.
Object.assign(window.TIPS = window.TIPS || {}, {
  "Percentages": ["Successive changes multiply: +25% then −20% is 1.25 × 0.80.", "If A is x% less than B, B is x/(100 − x) × 100 % more than A.", "When something dries or evaporates, track the part that does not change."],
  "Profit & Loss": ["Profit % is always on cost price unless told otherwise.", "Mark-up then discount: multiply the two factors.", "Same selling price, x% gain on one and x% loss on the other: overall loss of x²/100 %."],
  "Simple & Compound Interest": ["For 2 years, CI − SI = P(r/100)².", "If a sum becomes k times in n years at CI, it becomes kᵐ times in m × n years.", "Half-yearly compounding: halve the rate, double the periods."],
  "Ratio & Proportion": ["To chain A : B and B : C, make B equal in both.", "Fractional ratios: multiply through by the LCM of the denominators.", "Income/expense problems: write two equations in the two ratio units."],
  "Mixtures & Alligation": ["Alligation: cheaper : dearer = (dearer − mean) : (mean − cheaper).", "Replacement: fraction left = (1 − removed/total)ⁿ.", "When only water is added, the quantity of milk stays fixed."],
  "Averages": ["Work with totals: total = average × count.", "A new person changes the total by (change in average × count).", "Average speed over equal distances is 2ab/(a + b), not (a + b)/2."],
  "Time, Speed & Distance": ["km/h to m/s: multiply by 5/18. m/s to km/h: multiply by 18/5.", "Trains: add lengths; add speeds if opposite, subtract if same direction.", "Boats: stream speed = (downstream − upstream)/2.", "Speed becomes a/b of usual, time becomes b/a of usual."],
  "Time & Work": ["Take total work as the LCM of the given days and count units per day.", "Emptying pipes are negative work.", "Men × days is constant for the same job."],
  "Number System": ["Units digits repeat in cycles of 4 (or 1 or 2).", "Trailing zeros of n!: ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋…", "Number of divisors of pᵃqᵇrᶜ is (a+1)(b+1)(c+1).", "Product of two numbers = HCF × LCM.", "Same remainder for several numbers: take the HCF of their differences."],
  "Linear Equations": ["Add and subtract symmetric equations to get the sum and the difference.", "Integer solutions: use divisibility to limit one variable, then step through.", "Age problems: write everyone's age at one point in time."],
  "Quadratic Equations": ["Sum of roots = −b/a, product = c/a.", "α² + β² = (α + β)² − 2αβ.", "Equal roots when b² = 4ac.", "Minimum of ax² + bx + c (a > 0) is at x = −b/2a."],
  "Inequalities & Modulus": ["|x − a| is the distance of x from a on the number line.", "A quadratic with positive x² is negative only between its roots.", "For positives, x + k/x ≥ 2√k (AM ≥ GM).", "Multiplying by a negative flips the inequality."],
  "Functions": ["For f(x) and f(1/x) together, substitute x and 1/x and solve the pair.", "Work compositions from the inside out.", "f(x) < 0 questions are inequality questions in disguise."],
  "Logarithms": ["log a + log b = log ab; n log a = log aⁿ.", "Digits in N = integer part of log₁₀ N, plus 1.", "The quantity inside a log must be positive: reject roots that break this."],
  "Exponents & Surds": ["Write both sides with the same base.", "Rationalise with the conjugate: (√a − √b)(√a + √b) = a − b.", "To compare powers, take a common root so the exponents become small."],
  "Sequences & Series": ["AP: nth term = a + (n − 1)d; sum = n × (first + last)/2.", "Infinite GP with |r| < 1: sum = a/(1 − r).", "Count terms as (last − first)/d + 1."],
  "Triangles": ["Know the triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25.", "Similar triangles: areas go as the square of the side ratio.", "Equilateral: height = (√3/2)a, area = (√3/4)a², inradius = a/2√3.", "Any side is less than the sum of the other two."],
  "Circles": ["A perpendicular from the centre bisects a chord.", "Angle at the centre = 2 × angle at the circumference.", "Direct common tangent = √(d² − (r₁ − r₂)²).", "A square in a circle has the diameter as its diagonal."],
  "Mensuration": ["Cylinder πr²h, cone ⅓πr²h, sphere (4/3)πr³.", "Scaling: area goes as the square, volume as the cube.", "Melting and recasting keeps volume constant.", "Path around a field: outer area − inner area."],
  "Coordinate Geometry": ["Line x/a + y/b = 1 cuts the axes at a and b; triangle area ½|ab|.", "Perpendicular slopes multiply to −1.", "Distance = √((Δx)² + (Δy)²)."],
  "Permutations & Combinations": ["Repeated letters: divide by the factorial of each repeat.", "Circular arrangements: (n − 1)!.", "Things kept together: treat them as one block, then arrange inside the block.", "Identical items to r people, each at least one: C(n − 1, r − 1).", "Deal with the restricted position (like a last digit) first."],
  "Probability": ["P = favourable / total, with both counted the same way.", "'At least one' = 1 − P(none).", "Turn-based games are infinite GPs.", "Without replacement: use combinations."],
  "Set Theory": ["Two sets: A ∪ B = A + B − both.", "Three sets: union = sum of singles − sum of pairs + all three.", "Exactly two = sum of pairs − 3 × all three."],
  "Statistics": ["Adding a constant changes mean and median, not SD.", "Multiplying by k multiplies SD by |k|.", "To maximise one value, minimise all the others within the rules.", "Even count: median is the mean of the middle two."],
  "Critical Reasoning": ["Find the conclusion first, then the evidence, then the gap between them.", "Causal claims: look for another cause, reversed cause, or coincidence.", "Assumption test: negate the option; if the argument breaks, that is the assumption.", "Inference answers must be provable from the text, so prefer mild wording.", "Totals and rates are different things."],
  "Reading Comprehension": ["Note the point of each paragraph in three or four words as you read.", "Main-idea answers cover the whole passage, not one part.", "Extreme words (always, never, only) are usually wrong.", "For inference questions, stay one small step from the text."],
  "Para Jumbles": ["Find the opener: a general statement with no pronouns pointing backwards.", "Lock pairs using connectors (but, instead, as a result) and pronouns (this, these).", "Check the options for your locked pair before reading everything."],
  "Odd Sentence Out": ["Name the theme of the paragraph in five words.", "The odd one shares the topic word but talks about a different aspect.", "Four sentences should link in a chain; the odd one links to none."],
  "Para Summary": ["State the paragraph's claim and its reason in your own words first.", "Reject options that add opinions, advice or causes not in the text.", "Reject options that cover only one half of the paragraph."],
  "Data Sufficiency": ["You only need to know whether the answer can be found, not find it.", "Test each statement alone before combining.", "For yes/no questions, a definite 'no' is also sufficient.", "Try 0, negatives and fractions when testing."],
  "Data Interpretation": ["Read the units and the table caption first.", "Approximate: compare fractions, do not compute decimals.", "Percentage change = change / old value.", "In a pie chart, 1% = 3.6°."],
  "Two-Part Analysis": ["Find the relation linking the two unknowns, then test the options.", "For rule-based ones, eliminate options one rule at a time."],
  "Multi-Source Reasoning": ["Note what each source gives before reading the question.", "Most questions need one number from each source.", "Write each option's cost as flat fee + rate × count."],
  "Linear Arrangement": ["Place fixed positions first, then blocks of people who sit together.", "Draw the slots and try the few cases that remain.", "'Immediately right' is different from 'somewhere to the right'."],
  "Circular Arrangement": ["Fix one person to remove rotations.", "With an even number of seats, 'opposite' pairs are fixed.", "Neighbours of opposite people are themselves opposite."],
  "Ordering & Ranking": ["Rank from the other end = total − rank + 1.", "Total = rank from left + rank from right − 1.", "Chain the comparisons into a single line."],
  "Blood Relations": ["Resolve the phrase from the end backwards.", "Draw a small family tree with generations on levels.", "'Only child' and 'only son' are not the same."],
  "Binary Logic": ["Assume one person is the truth-teller and check for contradictions.", "A liar cannot make a true statement: use that to break cases.", "Start with the statement that constrains the most."],
  "Games & Tournaments": ["Round-robin of n: n(n − 1)/2 matches.", "Knockout of n: n − 1 matches.", "Total wins = total matches; use this to cap what is possible."],
  "Logical Deduction": ["If P then Q gives: not Q then not P. Nothing else.", "'Only if' marks a necessary condition.", "'Some' statements never force a conclusion about a subset."],
  "Matching Puzzles": ["Make a grid and fill in direct facts first.", "Use 'different' to eliminate: once placed, nobody else can have it.", "Test the two cases when a clue leaves two options."],
  "Cubes": ["n × n × n painted cube: 8 corners with 3 faces painted.", "Two faces: 12(n − 2). One face: 6(n − 2)². None: (n − 2)³."],
  "Clocks": ["Angle between hands = |30H − 5.5M|.", "Minute hand gains 5.5° a minute on the hour hand.", "If the result is over 180°, subtract from 360° for the smaller angle."]
});
