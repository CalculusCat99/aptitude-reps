// GMAT Focus Data Insights bank: Data Sufficiency, Two-Part Analysis, Multi-Source Reasoning.
// All questions are original. Ids start with "gd-".
(function () {
  "use strict";
  var G = window.G;
  var DS = window.DS_OPTIONS;
  var f = G.add("Data & Logic", "Data Sufficiency", "G");

  /* ---------- number properties ---------- */
  f("gd-ds-001", 3, "Is the positive integer n divisible by 12?\n\n(1) n² is divisible by 72.\n(2) n is divisible by 8.",
    DS, 0,
    "(1) 72 = 2³ × 3². Prime powers in a square are even, so n² has at least 2⁴ and 3², which means n has at least 2² and 3. So n is a multiple of 12. (2) n = 8 says no and n = 24 says yes. The trap in (1) is to stop at '72 is not a multiple of 144'.", { k: "Number properties" });
  f("gd-ds-002", 2, "n is a positive integer. What is the remainder when n is divided by 6?\n\n(1) n leaves a remainder of 2 when divided by 3.\n(2) n² leaves a remainder of 1 when divided by 4.",
    DS, 2,
    "(1) n = 2 gives remainder 2 and n = 5 gives 5. (2) only says n is odd: 1, 3 and 5 all fit. Together n is odd and is 2 more than a multiple of 3, so n = 5, 11, 17, ... and the remainder is always 5.", { k: "Number properties" });
  f("gd-ds-003", 3, "How many positive divisors does the positive integer n have?\n\n(1) n = p²q, where p and q are prime numbers.\n(2) n has exactly two different prime factors.",
    DS, 2,
    "(1) does not say p and q are different. If p = q then n = p³ with 4 divisors; otherwise n has 3 × 2 = 6. (2) alone fits 6 (4 divisors) and 12 (6 divisors). Together p ≠ q, so n has exactly 6 divisors. The hidden case p = q is the trap.", { k: "Number properties" });
  f("gd-ds-004", 3, "x and y are integers. Is xy + x even?\n\n(1) x + y is even.\n(2) x is odd.",
    DS, 0,
    "xy + x = x(y + 1). (1) x and y have the same parity. If both are even, x is even. If both are odd, y + 1 is even. Either way the product is even. (2) With x odd the answer depends on y: y = 1 gives even, y = 2 gives odd. Statement (1) looks too weak but it settles the question.", { k: "Number properties" });
  f("gd-ds-005", 3, "n is a positive integer. What is the units digit of 7ⁿ?\n\n(1) n leaves a remainder of 2 when divided by 4.\n(2) n² leaves a remainder of 4 when divided by 16.",
    DS, 3,
    "The units digit of 7ⁿ cycles 7, 9, 3, 1 with period 4. (1) n = 4k + 2 gives units digit 9. (2) If n is odd, n² is odd. If n = 4k, n² is a multiple of 16. If n = 4k + 2, n² = 16k² + 16k + 4, remainder 4. So (2) also forces n = 4k + 2 and the digit is 9.", { k: "Number properties" });
  f("gd-ds-006", 3, "Is the positive integer n a perfect square?\n\n(1) n has an odd number of positive divisors.\n(2) √(4n) is an integer.",
    DS, 3,
    "(1) Divisors pair up as d and n/d, so the count is odd only when some d equals n/d, that is, when n is a perfect square. (2) 4n = m² makes m even, say m = 2k, so n = k². Each statement alone gives yes.", { k: "Number properties" });
  f("gd-ds-007", 3, "n is a positive integer. What is the remainder when n is divided by 24?\n\n(1) n leaves a remainder of 3 when divided by 4.\n(2) n leaves a remainder of 5 when divided by 6.",
    DS, 4,
    "Together the statements say n + 1 is a multiple of both 4 and 6, so of 12: n = 11, 23, 35, ... These leave 11 or 23 when divided by 24. The LCM of 4 and 6 is 12, not 24, so the remainder on division by 24 is not fixed.", { k: "Number properties" });
  f("gd-ds-008", 3, "x is an integer. Is x³ − x divisible by 24?\n\n(1) x is odd.\n(2) x is not divisible by 3.",
    DS, 0,
    "x³ − x = (x − 1)x(x + 1), three consecutive integers, so it is always divisible by 3. (1) If x is odd, x − 1 and x + 1 are consecutive even numbers, one of them a multiple of 4, so the product has a factor 8. With the factor 3 that gives 24. (2) x = 2 gives 6 (no) and x = 5 gives 120 (yes).", { k: "Number properties" });
  f("gd-ds-009", 3, "m and n are positive integers. Is m/n a terminating decimal?\n\n(1) n = 2^a × 5^b for some non-negative integers a and b.\n(2) n is a factor of 6,000 and m is a multiple of 3.",
    DS, 3,
    "A fraction terminates when its denominator, after cancelling, has no prime factor other than 2 and 5. (1) gives that directly. (2) 6,000 = 2⁴ × 3 × 5³, so n contains at most one factor 3, and the 3 in m cancels it. What is left has only 2s and 5s. Each alone is sufficient.", { k: "Number properties" });
  f("gd-ds-010", 2, "Is the integer n odd?\n\n(1) n(n + 3) is even.\n(2) 3n + 4 is odd.",
    DS, 1,
    "(1) n and n + 3 always have opposite parity, so n(n + 3) is even for every integer. It tells nothing. (2) 3n + 4 odd means 3n is odd, so n is odd.", { k: "Number properties" });
  f("gd-ds-011", 3, "p is a prime number. What is the value of p?\n\n(1) p² + 2 is a prime number.\n(2) p + 2 is a prime number.",
    DS, 0,
    "(1) Any prime other than 3 leaves remainder 1 or 2 on division by 3, so its square leaves 1 and p² + 2 is a multiple of 3 greater than 3. Only p = 3 works (3² + 2 = 11). (2) p = 3, 5, 11 and many more fit. Statement (1) looks open-ended but pins p down.", { k: "Number properties" });
  f("gd-ds-012", 3, "Is the positive integer n a multiple of 15?\n\n(1) 9n is a multiple of 45.\n(2) 4n is a multiple of 30.",
    DS, 1,
    "(1) 9n = 45k gives n = 5k: n = 5 says no, n = 15 says yes. (2) 4n = 30k gives 2n = 15k. Since 15 and 2 share no factor, 15 divides n. Cancel the common factor first, then see what is forced.", { k: "Number properties" });
  f("gd-ds-013", 2, "x and y are positive integers. What is the value of x?\n\n(1) x^y = 64\n(2) y is a prime number.",
    DS, 4,
    "(1) allows (x, y) = (64, 1), (8, 2), (4, 3) and (2, 6). (2) alone says nothing about x. Together y = 2 or y = 3 both survive, giving x = 8 or x = 4.", { k: "Number properties" });
  f("gd-ds-014", 2, "What is the two-digit positive integer n?\n\n(1) n is a multiple of 7 and its digits add up to 13.\n(2) Reversing the digits of n gives a number 45 greater than n.",
    DS, 0,
    "(1) Two-digit numbers with digit sum 13 are 49, 58, 67, 76, 85 and 94. Only 49 is a multiple of 7. (2) The units digit exceeds the tens digit by 5: 16, 27, 38 and 49 all fit. Listing the cases shows (1) is enough.", { k: "Number properties" });

  /* ---------- inequalities and absolute value ---------- */
  f("gd-ds-015", 2, "Is x > 0?\n\n(1) |x − 3| < 5\n(2) |x + 3| > 5",
    DS, 2,
    "(1) gives −2 < x < 8, which includes negative values. (2) gives x > 2 or x < −8. Together only 2 < x < 8 survives, so x is positive.", { k: "Inequalities" });
  f("gd-ds-016", 2, "Is a > b?\n\n(1) a² > b²\n(2) a³ > b³",
    DS, 1,
    "(1) a = −3, b = 1 fits with a < b, and a = 3, b = 1 fits with a > b. (2) Cubing keeps order for all real numbers, so a³ > b³ means a > b.", { k: "Inequalities" });
  f("gd-ds-017", 3, "Is x negative?\n\n(1) x³(1 − x²) < 0\n(2) x² < 1",
    DS, 2,
    "(1) x³ and 1 − x² have opposite signs: either x > 1, or −1 < x < 0. So x can be positive or negative. (2) −1 < x < 1, either sign. Together only −1 < x < 0 remains, so x is negative.", { k: "Inequalities" });
  f("gd-ds-018", 2, "x ≠ 0. Is 1/x > x?\n\n(1) x < 1\n(2) x < −1",
    DS, 1,
    "(1) x = 1/2 gives 2 > 1/2 (yes), but x = −1/2 gives −2 > −1/2 (no). (2) If x < −1 then 1/x lies between −1 and 0, which is greater than x. Always yes.", { k: "Inequalities" });
  f("gd-ds-019", 3, "a and b are non-zero numbers. Is ab < 0?\n\n(1) |a + b| < |a| + |b|\n(2) |a − b| = |a| + |b|",
    DS, 3,
    "|a + b| equals |a| + |b| exactly when a and b have the same sign, and is smaller when the signs differ. So (1) means opposite signs. |a − b| equals |a| + |b| exactly when a and b have opposite signs (they are non-zero), so (2) says the same. Each alone gives yes.", { k: "Absolute value" });
  f("gd-ds-020", 2, "x and y are positive. Is x/y > (x + 2)/(y + 2)?\n\n(1) x − y = 3\n(2) x/y > 1",
    DS, 3,
    "Cross-multiplying (all terms positive) gives xy + 2x > xy + 2y, that is, x > y. Adding the same positive number to both parts pulls a fraction towards 1. (1) and (2) each say x > y.", { k: "Inequalities" });
  f("gd-ds-021", 3, "m and n are integers. Is m < n?\n\n(1) m < n + 1\n(2) m² < n²",
    DS, 2,
    "(1) For integers, m < n + 1 means m ≤ n, so m = n is still possible. (2) m = 0, n = 1 says yes and m = 0, n = −1 says no. Together m ≤ n and |m| ≠ |n|, so m ≠ n and therefore m < n. The integer condition is what makes (1) useful.", { k: "Inequalities" });
  f("gd-ds-022", 2, "What is the value of |x|?\n\n(1) x² − 5|x| + 6 = 0\n(2) x² + |x| − 6 = 0",
    DS, 1,
    "Treat each as a quadratic in |x|. (1) (|x| − 2)(|x| − 3) = 0, so |x| is 2 or 3. (2) (|x| + 3)(|x| − 2) = 0, and |x| cannot be −3, so |x| = 2.", { k: "Absolute value" });
  f("gd-ds-023", 3, "Is |2x − 7| = 7 − 2x?\n\n(1) x is an integer less than 4.\n(2) x² < 12",
    DS, 3,
    "|2x − 7| = 7 − 2x exactly when 2x − 7 ≤ 0, that is, x ≤ 3.5. (1) An integer below 4 is at most 3. (2) x² < 12 gives x < √12 ≈ 3.46. Both keep x at or below 3.5, so each gives yes.", { k: "Absolute value" });
  f("gd-ds-024", 2, "Is x² > y²?\n\n(1) x > y\n(2) x > 0",
    DS, 4,
    "Take x = 2, y = 1: both statements hold and x² > y². Take x = 1, y = −3: both hold and x² < y². A large negative y defeats both statements together.", { k: "Inequalities" });
  f("gd-ds-025", 3, "b and d are non-zero. Is a/b < c/d?\n\n(1) ad < bc\n(2) b > 0",
    DS, 4,
    "Going from ad < bc to a/b < c/d means dividing by bd, which keeps the inequality only if bd > 0. (2) fixes the sign of b but not of d. With a = 1, b = 1, c = 2, d = 1 the answer is yes. With a = 1, b = 1, c = 1, d = −1 we have ad = −1 < 1 = bc, yet a/b = 1 is not less than c/d = −1.", { k: "Inequalities" });
  f("gd-ds-026", 3, "x is an integer. What is the value of x?\n\n(1) |2x − 5| < 2\n(2) |3x − 7| < 2",
    DS, 1,
    "(1) 1.5 < x < 3.5, so x is 2 or 3. (2) 5/3 < x < 3, and the only integer strictly inside is 2. A range can be sufficient when the unknown must be an integer, but count the integers before deciding.", { k: "Absolute value" });

  /* ---------- algebra ---------- */
  f("gd-ds-027", 3, "Ravi bought some pens at ₹12 each and some notebooks at ₹35 each, at least one of each. How many pens did he buy?\n\n(1) He spent exactly ₹201.\n(2) He bought more pens than notebooks.",
    DS, 0,
    "(1) 12p + 35b = 201 with positive integers. b can be 1 to 5, leaving 166, 131, 96, 61 or 26 for pens. Only 96 is a multiple of 12, so b = 3 and p = 8. (2) fits countless pairs. One equation in two unknowns can be sufficient when the unknowns are whole numbers.", { k: "Algebra" });
  f("gd-ds-028", 3, "xy ≠ 0. What is the value of x/y?\n\n(1) x² = 4y²\n(2) 2x² − 3xy − 2y² = 0",
    DS, 2,
    "(1) x/y = 2 or −2. (2) factors as (2x + y)(x − 2y) = 0, so x/y = −1/2 or 2. The only value common to both is 2.", { k: "Algebra" });
  f("gd-ds-029", 3, "b and c are constants. Does the equation x² + bx + c = 0 have two different real roots?\n\n(1) c < 0\n(2) b = c + 1",
    DS, 0,
    "The roots are real and different when b² − 4c > 0. (1) If c < 0 then −4c > 0 and b² ≥ 0, so the discriminant is positive. (2) b² − 4c = (c + 1)² − 4c = (c − 1)², which is positive unless c = 1, where the roots coincide. So (2) leaves both answers open.", { k: "Algebra" });
  f("gd-ds-030", 3, "What is the sum of the first 15 terms of an arithmetic sequence?\n\n(1) The 8th term is 12.\n(2) The sum of the 3rd and 13th terms is 24.",
    DS, 3,
    "The sum of 15 terms of an arithmetic sequence is 15 times the middle (8th) term. (1) gives 15 × 12 = 180. (2) The 3rd and 13th terms are equally far from the 8th, so their sum is twice the 8th term, which is again 12. Neither the first term nor the common difference is needed.", { k: "Sequences" });
  f("gd-ds-031", 3, "What is the value of |x − y|?\n\n(1) x² + y² = 25\n(2) xy = 12",
    DS, 2,
    "Neither alone fixes the difference. Together (x − y)² = x² + y² − 2xy = 25 − 24 = 1, so |x − y| = 1. The pair (x, y) itself is not unique (3 and 4 in either order, or both negative), but the question asks only for the size of the difference.", { k: "Algebra" });
  f("gd-ds-032", 3, "f(x) = ax + b for constants a and b. What is f(5)?\n\n(1) f(2) = 7\n(2) f(3) + f(7) = 30",
    DS, 1,
    "(1) 2a + b = 7 leaves a free. (2) (3a + b) + (7a + b) = 10a + 2b = 30, so 5a + b = 15, and that is exactly f(5). For a linear function the average of f(3) and f(7) is f at the midpoint.", { k: "Functions" });
  f("gd-ds-033", 2, "The equation x² − 8x + k = 0 has two real roots. What is the value of k?\n\n(1) One root is three times the other.\n(2) The roots differ by 4.",
    DS, 3,
    "The roots add up to 8. (1) r + 3r = 8 gives roots 2 and 6. (2) Sum 8 and difference 4 give roots 6 and 2. In both cases k is the product, 12.", { k: "Algebra" });
  f("gd-ds-034", 3, "x + y + z = 12. What is the value of z?\n\n(1) x + 2y + 3z = 30\n(2) 2x + 3y + 4z = 42",
    DS, 4,
    "Adding the given equation to (1) produces (2), so (2) carries no new information once (1) is known. Subtracting the given equation from (1) leaves y + 2z = 18, which many values satisfy (z = 6, y = 6, x = 0 or z = 7, y = 4, x = 1). Three equations fix three unknowns only when they are independent.", { k: "Algebra" });
  f("gd-ds-035", 3, "Some friends shared a restaurant bill of ₹3,600 equally. How many friends were there?\n\n(1) Had there been 3 more friends, each would have paid ₹100 less.\n(2) Each friend paid more than ₹350 but less than ₹450.",
    DS, 0,
    "(1) 3600/n − 3600/(n + 3) = 100 gives n(n + 3) = 108, so n = 9. (2) 3600/n lies between 350 and 450 for n = 9 (₹400) and for n = 10 (₹360), so it is not enough. The range in (2) looks tight but holds two values.", { k: "Algebra" });
  f("gd-ds-036", 2, "What is the value of x + y?\n\n(1) 3x + 2y = 21\n(2) y = 10.5 − 1.5x",
    DS, 4,
    "Multiply (2) by 2 and rearrange: 3x + 2y = 21. The two statements are the same equation. x = 7, y = 0 gives a sum of 7 and x = 5, y = 3 gives 8.", { k: "Algebra" });

  /* ---------- word problems ---------- */
  f("gd-ds-037", 2, "A vessel holds a mixture of milk and water. What percent of the mixture is milk?\n\n(1) If 10 litres of water were added, milk would be 40% of the mixture.\n(2) If 10 litres of milk were added instead, milk would be 60% of the mixture.",
    DS, 2,
    "Let the milk be m litres and the total T litres. (1) m = 0.4(T + 10) and (2) m + 10 = 0.6(T + 10) each leave T free. Subtracting, 10 = 0.2(T + 10), so T = 40 and m = 20. Milk is 50%.", { k: "Mixtures" });
  f("gd-ds-038", 3, "Two trains start at the same time from stations 300 km apart and run towards each other at constant speeds. How long after starting do they meet?\n\n(1) When they meet, the faster train has covered 60 km more than the slower one.\n(2) The faster train's speed is 20 km/h more than the slower train's.",
    DS, 2,
    "(1) fixes the distances (180 km and 120 km) but not the time. (2) gives a speed difference with no time. Together: in the time t before meeting, the gap in distance is (difference of speeds) × t, so 60 = 20t and t = 3 hours.", { k: "Rates" });
  f("gd-ds-039", 2, "Working together at constant rates, machines X and Y complete an order in 12 hours. How long would X take alone?\n\n(1) Y alone would take 30 hours.\n(2) X works 1.5 times as fast as Y.",
    DS, 3,
    "(1) X's rate = 1/12 − 1/30 = 1/20, so 20 hours. (2) If Y's rate is y then 2.5y = 1/12, y = 1/30 and X's rate is 1/20. Each alone gives 20 hours.", { k: "Work" });
  f("gd-ds-040", 3, "The ratio of boys to girls in a class is 3 : 5. How many girls are in the class?\n\n(1) If 4 more boys joined, the ratio of boys to girls would be 2 : 3.\n(2) The class has more than 90 and fewer than 100 students.",
    DS, 3,
    "Let the numbers be 3k and 5k. (1) (3k + 4)/5k = 2/3 gives k = 12, so 60 girls. (2) The total 8k is a multiple of 8, and the only one between 90 and 100 is 96, so k = 12 again. People come in whole numbers, which makes (2) sufficient.", { k: "Ratios" });
  f("gd-ds-041", 3, "The average weight of 5 parcels is 14 kg. Is the heaviest parcel heavier than 20 kg?\n\n(1) The lightest parcel weighs 9 kg.\n(2) The median weight is 16 kg.",
    DS, 2,
    "The total is 70 kg. (1) 9, 9, 9, 9, 34 says yes and 9, 15, 15, 15, 16 says no. (2) 1, 1, 16, 16, 36 says yes and 11, 11, 16, 16, 16 says no. Together the two lightest total at least 18 and the third and fourth at least 32, so the heaviest is at most 70 − 50 = 20. The answer is a definite no, which is sufficient.", { k: "Statistics" });
  f("gd-ds-042", 2, "A car goes from P to Q at 60 km/h and returns by the same road at a constant speed. What is its average speed for the round trip?\n\n(1) P and Q are 180 km apart.\n(2) The return trip took 50% longer than the trip from P to Q.",
    DS, 1,
    "(1) says nothing about the return speed. (2) Same distance in 1.5 times the time means the return speed is 60/1.5 = 40 km/h. Average speed = 2 × 60 × 40/(60 + 40) = 48 km/h. The distance is never needed.", { k: "Rates" });
  f("gd-ds-043", 2, "Did a company's profit (revenue minus cost) increase from 2023 to 2024?\n\n(1) Revenue was 10% higher in 2024 than in 2023.\n(2) Cost was 12% higher in 2024 than in 2023.",
    DS, 4,
    "Percent changes act on different bases. If revenue was 100 and cost 50, profit goes from 50 to 110 − 56 = 54, a rise. If revenue was 100 and cost 95, profit goes from 5 to 110 − 106.4 = 3.6, a fall.", { k: "Percent" });
  f("gd-ds-044", 2, "Leela bought a jacket at a discount on its list price. What was the list price?\n\n(1) After a 20% discount she paid ₹2,400.\n(2) Had the discount been 25% instead of 20%, she would have paid ₹150 less.",
    DS, 3,
    "(1) 0.8 × list = 2,400, so the list price is ₹3,000. (2) The extra 5% of the list price equals ₹150, so the list price is ₹3,000.", { k: "Percent" });
  f("gd-ds-045", 3, "A train moving at a constant speed passes a signal pole in 12 seconds. How long is the train?\n\n(1) It takes 20 seconds to pass completely over a bridge 200 m long.\n(2) Its speed is 90 km/h.",
    DS, 3,
    "(1) The train covers its own length L in 12 s and L + 200 in 20 s, so it covers 200 m in 8 s: speed 25 m/s and L = 300 m. (2) 90 km/h = 25 m/s, so L = 25 × 12 = 300 m. Statement (1) seems to lack the speed, but the stem supplies a second equation.", { k: "Rates" });
  f("gd-ds-046", 2, "A, B and C share a profit of ₹90,000 in the ratio of their investments. What is C's share?\n\n(1) A invested twice as much as B.\n(2) C invested ₹20,000 more than B.",
    DS, 4,
    "With B's investment b, the three amounts are 2b, b and b + 20,000. C's fraction, (b + 20,000)/(4b + 20,000), changes with b: b = 20,000 gives 2/5 and b = 60,000 gives 4/13. A ratio statement and a difference statement do not fix a share without one actual amount.", { k: "Ratios" });
  f("gd-ds-047", 2, "A salesperson earns a fixed monthly salary plus a commission of 4% on the part of her monthly sales above ₹5,00,000. What were her sales last month?\n\n(1) Her fixed salary is ₹30,000.\n(2) Her commission last month was ₹12,000.",
    DS, 1,
    "(1) says nothing about sales. (2) 4% of the excess is 12,000, so the excess is ₹3,00,000 and sales were ₹8,00,000. The fixed salary is irrelevant.", { k: "Percent" });
  f("gd-ds-048", 3, "A boat travels between two points on a river. Its speed in still water and the speed of the stream are constant. Is the boat's speed in still water more than 3 times the speed of the stream?\n\n(1) The boat's speed downstream is 12 km/h.\n(2) The trip upstream takes twice as long as the trip downstream.",
    DS, 1,
    "(1) b + s = 12 allows b = 10, s = 2 (yes) and b = 8, s = 4 (no). (2) Same distance, twice the time: b + s = 2(b − s), so b = 3s exactly. The speed is equal to, not more than, 3 times the stream, so the answer is a firm no. A definite no is sufficient.", { k: "Rates" });

  /* ---------- statistics ---------- */
  f("gd-ds-049", 2, "A and B are sets of numbers. Is the standard deviation of A greater than that of B?\n\n(1) A consists of 5 consecutive even integers and B consists of 5 consecutive odd integers.\n(2) The mean of A is greater than the mean of B.",
    DS, 0,
    "(1) Both sets are five numbers spaced 2 apart, so their spreads are identical and the standard deviations are equal. The answer is no. (2) The mean says nothing about spread.", { k: "Statistics" });
  f("gd-ds-050", 2, "The mean of n numbers is 30. When one more number is included, the mean becomes 32. What is the new number?\n\n(1) n = 9\n(2) Had the new number been 12 smaller, the new mean would have been 30.8.",
    DS, 3,
    "The new number is 32(n + 1) − 30n = 2n + 32, so n is all that is needed. (1) gives 50. (2) Lowering one number by 12 lowers the mean by 12/(n + 1) = 1.2, so n + 1 = 10, n = 9 and the number is 50.", { k: "Statistics" });
  f("gd-ds-051", 2, "A set has five different positive integers with a mean of 10. What is the median?\n\n(1) The largest number is 20.\n(2) The smallest number is 2.",
    DS, 4,
    "The total is 50. With 2 and 20 fixed, the middle three add up to 28 and lie between 3 and 19. They could be 3, 6, 19 (median 6) or 8, 9, 11 (median 9).", { k: "Statistics" });
  f("gd-ds-052", 3, "Section X of a course has a mean score of 70 and section Y has a mean score of 82. Is the mean score of the two sections combined above 75?\n\n(1) X has more students than Y.\n(2) X has more than 1.5 times as many students as Y.",
    DS, 1,
    "With X : Y = r : 1 the combined mean is (70r + 82)/(r + 1), which equals 75 at r = 1.4 and falls as r grows. (1) r = 1.1 gives about 75.7 (yes) and r = 3 gives 73 (no). (2) r > 1.5 puts the mean below 74.8, so the answer is always no.", { k: "Statistics" });
  f("gd-ds-053", 3, "T = {3, 8, 12, 17, x}. What is the value of x?\n\n(1) The mean of T equals the median of T.\n(2) 8 < x < 12",
    DS, 2,
    "The mean is (40 + x)/5. (1) If x ≤ 8 the median is 8 and x = 0. If 8 ≤ x ≤ 12 the median is x and x = 10. If x ≥ 12 the median is 12 and x = 20. Three values fit. (2) alone is a range. Together x = 10.", { k: "Statistics" });

  /* ---------- sets and probability ---------- */
  f("gd-ds-054", 2, "Each of the 120 students in a batch takes Mathematics, Physics or both. How many take Mathematics but not Physics?\n\n(1) 40 students take Physics.\n(2) 25 students take both subjects.",
    DS, 0,
    "Everyone takes at least one subject, so those who take only Mathematics are exactly those who do not take Physics. (1) 120 − 40 = 80. (2) Knowing the overlap alone does not split the remaining 95. The tempting answer is 'both needed'.", { k: "Sets" });
  f("gd-ds-055", 3, "In a survey, 200 people were asked which of three newspapers A, B and C they read. How many read exactly two of the three?\n\n(1) 90 read A, 80 read B and 70 read C.\n(2) 10 people read all three.",
    DS, 4,
    "The three counts add to 240 = (exactly one) + 2(exactly two) + 3(all three). With 10 reading all three, exactly two = 220 − (number reading at least one). Nothing says every person reads at least one paper. If all 200 do, the answer is 20. If 190 do, it is 30.", { k: "Sets" });
  f("gd-ds-056", 3, "A box holds 12 bulbs, some of them defective. Two bulbs are drawn at random without replacement. What is the probability that both are defective?\n\n(1) The probability that neither is defective is 14/33.\n(2) The probability that exactly one is defective is 16/33.",
    DS, 0,
    "There are 66 possible pairs. (1) Pairs of good bulbs = 28, so there are 8 good and 4 defective bulbs, and the probability is 6/66 = 1/11. (2) good × defective = 32 with a total of 12 gives 8 and 4 in either order, so there could be 4 defective (1/11) or 8 defective (14/33).", { k: "Probability" });
  f("gd-ds-057", 2, "Of 80 employees in an office, 50 speak Hindi and 45 speak English. How many speak neither language?\n\n(1) 55 employees speak exactly one of the two languages.\n(2) 20 employees speak both languages.",
    DS, 3,
    "(2) At least one language: 50 + 45 − 20 = 75, so 5 speak neither. (1) Exactly one = 50 + 45 − 2 × (both) = 55 gives both = 20, and again 5 speak neither.", { k: "Sets" });

  /* ---------- non-quantitative ---------- */
  f("gd-ds-058", 2, "Five runners P, Q, R, S and T finished a race with no ties. Who finished third?\n\n(1) S finished ahead of P, and P finished ahead of both Q and R.\n(2) T finished last.",
    DS, 4,
    "Together the order is S, P, then Q and R in some order, then T. Third place is Q or R, and nothing separates them. (1) alone is weaker still, since T could be anywhere.", { k: "Ranking" });
  f("gd-ds-059", 3, "A shop is open on exactly four of the six days from Monday to Saturday in a certain week, and is never open on three days in a row. Was it open on Wednesday?\n\n(1) It was open on Saturday.\n(2) It was closed on Monday.",
    DS, 1,
    "(2) If Monday is closed, exactly one of Tuesday to Saturday is closed, and it must break those five days so that no three open days run together. Only Thursday does that. So the shop was open on Wednesday. (1) The closed days could be Wednesday and Thursday, or Tuesday and Friday, so Wednesday is not settled.", { k: "Schedule" });
  f("gd-ds-060", 3, "A committee of three is chosen from six people F, G, H, J, K and L. If F is chosen, G is not. If H is chosen, J is also chosen. Is K on the committee?\n\n(1) F is on the committee.\n(2) J is not on the committee.",
    DS, 1,
    "(2) Without J there is no H. Three must come from F, G, K, L, and F and G cannot both serve, so the committee is F, K, L or G, K, L. K is in. (1) With F in and G out, the other two could be H and J (no K) or K and L (K in).", { k: "Conditions" });
  f("gd-ds-061", 2, "Four talks W, X, Y and Z fill slots 1 to 4, one talk per slot. W is in the slot immediately before X. Y is not in slot 1. Which talk is in slot 2?\n\n(1) Z is not in slot 4.\n(2) Y is in slot 4.",
    DS, 4,
    "With Y in slot 4, the orders W X Z Y and Z W X Y both meet every condition, and Z is not in slot 4 in either. Slot 2 holds X in one and W in the other, so even together the statements do not decide it.", { k: "Schedule" });
  f("gd-ds-062", 2, "A red box, a green box and a blue box each hold one of three objects: a coin, a key and a ring. Which box holds the ring?\n\n(1) Neither the red box nor the green box holds the coin.\n(2) The green box does not hold the key.",
    DS, 2,
    "(1) puts the coin in the blue box, leaving the ring in red or green. (2) alone leaves the green box with the coin or the ring. Together the green box has neither coin nor key, so it holds the ring.", { k: "Conditions" });
  f("gd-ds-063", 3, "In a league, a win earns 3 points, a draw 1 point and a loss 0. Teams A and B each played 10 matches. Did A earn more points than B?\n\n(1) A won 4 more matches than B.\n(2) B drew 5 more matches than A.",
    DS, 0,
    "(1) Let B win w matches. B can draw at most 10 − w, so B has at most 3w + (10 − w) = 2w + 10 points. A has at least 3(w + 4) = 3w + 12. So A is always ahead. (2) If A has 4 wins and no draws and B has 5 draws only, A leads 12 to 5. If A has no wins or draws and B has 5 draws, B leads. Test the extreme case before calling (1) insufficient.", { k: "Conditions" });
  f("gd-ds-064", 2, "On which day of the week did the first day of a certain month fall?\n\n(1) The month had five Fridays, five Saturdays and five Sundays.\n(2) The last day of the month was a Sunday.",
    DS, 0,
    "(1) Three weekdays occur five times only in a 31-day month, and they are the first three weekdays of that month. So the month began on a Friday. (2) The answer depends on the length of the month: Friday for 31 days, Saturday for 30, Monday for 28.", { k: "Calendar" });
  f("gd-ds-065", 2, "Asha, Biju and Chetan each own exactly one of a dog, a cat and a parrot, and live one each in Agra, Bhopal and Cuttack. Who owns the parrot?\n\n(1) The person in Agra owns the dog, and Asha lives in Bhopal.\n(2) Chetan does not live in Agra, and the cat's owner lives in Cuttack.",
    DS, 2,
    "(1) alone: Asha has the cat or the parrot. (2) alone leaves several layouts. Together: Asha is in Bhopal, so Chetan is in Cuttack and Biju in Agra with the dog. The cat is in Cuttack with Chetan, so Asha owns the parrot.", { k: "Conditions" });
  f("gd-ds-066", 3, "Five families G, H, I, J and K live one per floor on floors 1 to 5 of a building. H lives on the floor immediately above J, and G lives somewhere above H. Which family lives on floor 3?\n\n(1) K lives on floor 1.\n(2) I lives on floor 5.",
    DS, 2,
    "(1) With K on 1, floors 2 to 5 could be J H G I, J H I G or I J H G, so floor 3 is H or J. (2) With I on 5, floors 1 to 4 could be J H G K, J H K G or K J H G, so floor 3 is G, K or H. Together only K J H G I works, and H is on floor 3.", { k: "Arrangement" });
  f("gd-ds-067", 3, "Four teams P, Q, R and S played a tournament in which each team met every other team once, and no match was drawn. Did P win all its matches?\n\n(1) Q, R and S each won exactly one match.\n(2) P beat Q and R.",
    DS, 0,
    "There were 6 matches and so 6 wins in all. (1) Q, R and S account for 3 wins, leaving 3 for P, which is every match P played. (2) leaves P's match against S open. Counting total wins makes (1) sufficient.", { k: "Conditions" });
  f("gd-ds-068", 2, "A firm holds its daily meeting in Room A on odd dates. On even dates the meeting is in Room B, unless the director attends, in which case it is in Room A. Is today's meeting in Room A?\n\n(1) Today's date is an even number.\n(2) The director attends today's meeting.",
    DS, 1,
    "(2) If the date is odd the meeting is in Room A anyway, and if it is even the director's presence moves it to Room A. So the answer is yes without knowing the date. (1) An even date leaves the room depending on the director.", { k: "Conditions" });
  f("gd-ds-069", 2, "A nurse works on exactly two of the five days from Monday to Friday, never on two days in a row. Does she work on Friday?\n\n(1) She does not work on Monday.\n(2) She does not work on Wednesday.",
    DS, 4,
    "Together her days come from Tuesday, Thursday and Friday, with no two adjacent: Tuesday and Thursday, or Tuesday and Friday. Friday is possible but not certain.", { k: "Schedule" });
  f("gd-ds-070", 3, "A firm's rule states: a taxi fare is reimbursed only if the trip was client-related and was either longer than 15 km or began after 9 pm. Was Farah's taxi fare reimbursed?\n\n(1) The trip was client-related and began at 9:30 pm.\n(2) The trip was 12 km long.",
    DS, 4,
    "'Only if' states conditions that are necessary for reimbursement, not conditions that guarantee it. (2) alone leaves the purpose and the time open. (1) shows the conditions are met, and (2) does not undo that, but meeting necessary conditions does not prove the fare was paid. Only a statement showing a condition failed could have settled the question (with a no).", { k: "Conditions" });

  G.tips("Data Sufficiency", [
    "A definite 'no' is as sufficient as a definite 'yes'. Insufficient means the answer can change.",
    "Before choosing 'both together', ask whether hidden facts (integers only, everyone in at least one group, a total fixed by the stem) already make one statement enough.",
    "For yes/no questions, try to build one case each way: zero, negatives, fractions between 0 and 1, and equal values are the usual breakers."
  ]);

  /* ========================= TWO-PART ANALYSIS ========================= */
  f = G.add("Data & Logic", "Two-Part Analysis", "G");

  /* ---------- quantitative ---------- */
  f("gd-tpa-01", 2, "Asha and Bala start at the same time from opposite ends of a 90 km road and cycle towards each other at constant speeds of a km/h and b km/h. They meet after 3 hours. After the meeting, Asha needs exactly 2 more hours to reach Bala's starting point.\n\nWhich pair of values fits?",
    ["a = 18, b = 12", "a = 12, b = 18", "a = 20, b = 10", "a = 15, b = 15"], 0,
    "They close 90 km in 3 hours, so a + b = 30. After meeting, Asha covers what Bala rode in 3 hours: 3b = 2a. So a = 18 and b = 12. The reversed pair gives Asha 4.5 hours for the last stretch.", { k: "Quantitative" });
  f("gd-tpa-02", 3, "Working alone at constant rates, P finishes a job in p days and Q finishes it in q days. Together they finish the job in 12 days. On a second, identical job, P works alone for 5 days and then both work together for 10 more days to finish it.\n\nWhich pair of values fits?",
    ["p = 20, q = 30", "p = 30, q = 20", "p = 24, q = 24", "p = 36, q = 18"], 1,
    "First job: 12/p + 12/q = 1. Second job: P works 15 days and Q works 10, so 15/p + 10/q = 1. Subtract 10/12 of the first from the second: 5/p = 1/6, so p = 30 and then q = 20. The pairs 24, 24 and 36, 18 satisfy the first condition only.", { k: "Quantitative" });
  f("gd-tpa-03", 3, "A jeweller melts x grams of an alloy that is 60% gold with y grams of an alloy that is 90% gold. The result is 72% gold. He then adds 50 grams of pure gold, and the final alloy is 80% gold.\n\nWhich pair of values fits?",
    ["x = 50, y = 75", "x = 90, y = 60", "x = 100, y = 25", "x = 75, y = 50"], 3,
    "By alligation x : y = (90 − 72) : (72 − 60) = 3 : 2. If the first mix weighs T, then 0.72T + 50 = 0.80(T + 50), so T = 125. Hence x = 75 and y = 50. The pair 90, 60 has the right ratio but the wrong total.", { k: "Quantitative" });
  f("gd-tpa-04", 3, "Positive integers m and n, with m < n, have a highest common factor of 12 and a least common multiple of 360. Neither number is a multiple of the other, and m + n is a multiple of 13.\n\nWhich pair of values fits?",
    ["m = 24, n = 180", "m = 12, n = 360", "m = 36, n = 120", "m = 60, n = 72"], 2,
    "Write m = 12a and n = 12b with a, b coprime and ab = 30: (1, 30), (2, 15), (3, 10) or (5, 6). The first is ruled out because 12 divides 360. The sums of the others are 204, 156 and 132, and only 156 = 12 × 13 is a multiple of 13.", { k: "Quantitative" });
  f("gd-tpa-05", 2, "An arithmetic sequence has first term a and common difference d. Its 5th term is 23 and the sum of its first 10 terms is 265.\n\nWhich pair of values fits?",
    ["a = 3, d = 5", "a = −5, d = 7", "a = 7, d = 4", "a = −1, d = 6"], 1,
    "a + 4d = 23 and 10a + 45d = 265, that is, 2a + 9d = 53. Substituting a = 23 − 4d gives d = 7 and a = −5. Every option has a 5th term of 23, so the sum is the real test.", { k: "Quantitative" });
  f("gd-tpa-06", 3, "A shopkeeper marks an article x% above its cost and then gives a discount of y% on the marked price, making a profit of 8%. Had he given only half that discount percent, his profit would have been 26%.\n\nWhich pair of values fits?",
    ["x = 35, y = 20", "x = 50, y = 28", "x = 20, y = 10", "x = 44, y = 25"], 3,
    "Let M be the marked price as a multiple of cost. M(1 − y/100) = 1.08 and M(1 − y/200) = 1.26. Subtracting, M × y/200 = 0.18, so M × y/100 = 0.36 and M = 1.44. Then y = 25 and x = 44. All four options give 8% profit, so check the second condition.", { k: "Quantitative" });
  f("gd-tpa-07", 2, "A bag holds r red and b blue marbles and nothing else. The probability that a marble drawn at random is red is 3/8. If 4 more red marbles are added, that probability becomes 1/2.\n\nWhich pair of values fits?",
    ["r = 3, b = 5", "r = 6, b = 10", "r = 9, b = 15", "r = 12, b = 20"], 1,
    "r : b = 3 : 5, so r = 3k and b = 5k. After adding 4 red marbles the colours are equal in number: 3k + 4 = 5k, so k = 2. Every option has the ratio 3 : 5, so the second condition decides.", { k: "Quantitative" });
  f("gd-tpa-08", 2, "A press charges a fixed set-up fee of ₹F for a print job plus ₹c for each copy. For a job of 500 copies the average cost per copy works out to ₹19. For a job of 1,750 copies it works out to ₹14.\n\nWhich pair of values fits?",
    ["F = 2,500, c = 14", "F = 4,500, c = 10", "F = 3,500, c = 12", "F = 3,000, c = 13"], 2,
    "Totals: 500 × 19 = 9,500 and 1,750 × 14 = 24,500. The extra 1,250 copies cost 15,000, so c = 12 and F = 9,500 − 6,000 = 3,500. Turn averages into totals first.", { k: "Quantitative" });
  f("gd-tpa-09", 2, "In a group of 100 people, 70 drink tea, 55 drink coffee and 10 drink neither.\n\nWhich pair gives the number who drink exactly one of the two and the number who drink both?",
    ["Exactly one = 55, both = 35", "Exactly one = 35, both = 35", "Exactly one = 65, both = 25", "Exactly one = 90, both = 35"], 0,
    "90 people drink at least one. Both = 70 + 55 − 90 = 35. Exactly one = 90 − 35 = 55. Using 100 in place of 90 gives 25 and 65, the commonest slip.", { k: "Quantitative" });
  f("gd-tpa-10", 2, "Six years ago a father was 5 times as old as his son. Nine years from now the father's age will be 3 years more than twice his son's age.\n\nWhich pair of present ages fits?",
    ["Father 41, son 13", "Father 31, son 11", "Father 46, son 14", "Father 36, son 12"], 3,
    "F − 6 = 5(S − 6) gives F = 5S − 24. F + 9 = 2(S + 9) + 3 gives F = 2S + 12. So 3S = 36, S = 12 and F = 36. Every option satisfies the first condition.", { k: "Quantitative" });
  f("gd-tpa-11", 3, "The set {4, 9, 15, x, y} consists of positive integers with x < y. Its mean is 10, its median is 9 and its range is 12.\n\nWhich pair of values fits?",
    ["x = 7, y = 15", "x = 6, y = 16", "x = 9, y = 13", "x = 5, y = 17"], 1,
    "The sum is 50, so x + y = 22. For the median to be 9, x ≤ 9 and so y ≥ 13. If y were at most 15 the range would need a smallest value of 3, forcing y = 19, a contradiction. So y is the largest value, 4 is the smallest, y = 16 and x = 6. The other pairs give ranges of 11, 11 and 13.", { k: "Quantitative" });
  f("gd-tpa-12", 3, "A cyclist rides uphill at u km/h and downhill at d km/h. The road from A to B is 12 km uphill followed by 18 km downhill, and she takes 2 hours. The return ride from B to A takes 2 hours 10 minutes.\n\nWhich pair of values fits?",
    ["u = 9, d = 27", "u = 10, d = 22.5", "u = 18, d = 12", "u = 12, d = 18"], 3,
    "12/u + 18/d = 2 and, on the way back, 18/u + 12/d = 13/6. Adding: 30(1/u + 1/d) = 25/6. Subtracting: 6(1/u − 1/d) = 1/6. So 1/u = 1/12 and 1/d = 1/18. The first two wrong pairs satisfy the outward ride only.", { k: "Quantitative" });

  /* ---------- verbal and logical ---------- */
  f("gd-tpa-13", 2, "A clinic must name a morning doctor and an evening doctor for Sunday from Dr Rao, Dr Sen, Dr Khan, Dr Bose and Dr Jain. No one works both shifts.\n• Rao works only in the morning.\n• If Sen works on Sunday, Khan does not.\n• Bose works the evening only if Jain works the morning.\n• Khan cannot work the morning.\n\nWhich assignment is acceptable?",
    ["Morning Rao, evening Bose", "Morning Sen, evening Khan", "Morning Khan, evening Jain", "Morning Jain, evening Bose"], 3,
    "Rao with Bose fails because Bose in the evening needs Jain in the morning. Sen with Khan breaks the second rule. Khan cannot take the morning. Jain in the morning with Bose in the evening meets every rule.", { k: "Logical" });
  f("gd-tpa-14", 2, "Council member: 'Since downtown switched from fixed parking fees to demand-based fees last year, the time drivers spend hunting for a space has fallen by a third. Shop owners feared that higher fees would drive customers away, yet downtown retail sales rose 4% over the year. Demand-based fees should therefore be extended to every commercial district in the city.'\n\nI. The other commercial districts have parking conditions similar to those downtown had.\nII. In comparable cities that kept fixed fees, retail sales rose 9% over the same year.\nIII. Some drivers find demand-based fees confusing.\nIV. Downtown parking revenue rose last year.\n\nWhich pair names an assumption the argument depends on and a statement that most weakens it?",
    ["Assumes I, weakened by II", "Assumes IV, weakened by II", "Assumes I, weakened by III", "Assumes II, weakened by IV"], 0,
    "The proposal generalises from downtown to all districts, so it needs the districts to be alike (I). Statement II suggests that sales would have risen much more without the new fees, so the 4% rise no longer shows the fees were harmless. Confusion (III) and revenue (IV) do not touch the reasoning.", { k: "Argument" });
  f("gd-tpa-15", 3, "A company will launch four products, Alto, Brio, Cita and Dune, one in each quarter Q1 to Q4.\n• Brio launches before Cita.\n• Alto and Dune are not launched in consecutive quarters.\n• Cita is not launched in Q4.\n• Alto launches before Dune.\n\nWhich pair must be true?",
    ["Q3 Brio, Q4 Dune", "Q3 Cita, Q4 Alto", "Q3 Cita, Q4 Dune", "Q3 Dune, Q4 Cita"], 2,
    "Alto and Dune, in that order, can take quarters (1, 3), (1, 4) or (2, 4). With (1, 3), Brio and Cita get Q2 and Q4, putting Cita in Q4, which is barred. The other two cases give Alto, Brio, Cita, Dune and Brio, Alto, Cita, Dune. In both, Cita is in Q3 and Dune in Q4.", { k: "Logical" });
  f("gd-tpa-16", 2, "A survey of 2,000 office workers found that those who took a walk at lunch reported better concentration in the afternoon than those who ate at their desks. The firm's HR head plans to make a lunchtime walk compulsory, expecting the firm's output to rise.\n\nI. Workers who already concentrate well are no more likely than others to choose to walk at lunch.\nII. Lunchtime walkers reported better afternoon concentration.\nIII. A compulsory lunchtime walk will raise the firm's output.\nIV. Most workers dislike eating at their desks.\n\nWhich pair names the main conclusion behind the plan and an assumption it depends on?",
    ["Conclusion II, assumption I", "Conclusion III, assumption I", "Conclusion III, assumption IV", "Conclusion II, assumption III"], 1,
    "II is the survey finding, the evidence. The plan rests on the conclusion that compulsory walks will raise output (III). For the finding to support that, walking must be the cause of better concentration and not merely a habit of people who concentrate well anyway, which is what I rules out. IV is beside the point.", { k: "Argument" });
  f("gd-tpa-17", 2, "A regional airline cut fares by 15% on its Jaipur to Indore route. In the next quarter the number of passengers on the route rose by 30%. Management concluded that the fare cut caused the rise.\n\nI. A rival airline stopped flying the same route at the start of that quarter.\nII. On three other routes where the airline cut fares by a similar amount, passenger numbers rose similarly, while they stayed flat on routes with unchanged fares.\nIII. The airline's fuel costs fell during the quarter.\nIV. Most passengers on the route book their tickets online.\n\nWhich pair names the statement that most strengthens the conclusion and the one that most weakens it?",
    ["Strengthens I, weakens II", "Strengthens II, weakens III", "Strengthens IV, weakens I", "Strengthens II, weakens I"], 3,
    "II repeats the pattern elsewhere and adds a comparison group with no fare cut, which supports cause and effect. I offers another cause for the rise: the rival's passengers had nowhere else to go. Fuel costs and booking habits do not bear on why passenger numbers rose.", { k: "Argument" });
  f("gd-tpa-18", 3, "Exactly two of five interns, Ila, Jay, Kia, Leo and Mona, will be posted: one to Mumbai and one to Chennai.\n• The Chennai post needs a Tamil speaker, and only Ila and Jay speak Tamil.\n• Jay and Kia cannot both be posted.\n• Leo can be posted only to Mumbai, and only if Ila is posted to Chennai.\n• At least one of Kia and Leo must be posted.\n• Kia cannot be posted to Mumbai.\n\nWhich posting is acceptable?",
    ["Mumbai Kia, Chennai Ila", "Mumbai Leo, Chennai Jay", "Mumbai Leo, Chennai Ila", "Mumbai Mona, Chennai Jay"], 2,
    "Kia speaks no Tamil and cannot go to Mumbai, so Kia cannot be posted at all. Then Leo must be posted, which needs Leo in Mumbai and Ila in Chennai. Jay in Chennai fails because Leo's condition is then unmet.", { k: "Logical" });
  f("gd-tpa-19", 2, "At a bank, every analyst who has cleared Level 2 is eligible for the Singapore desk. No one who is eligible for the Singapore desk is on probation. Tara is an analyst on probation. Uday is an analyst who is eligible for the Singapore desk.\n\nI. Tara has not cleared Level 2.\nII. Uday has cleared Level 2.\nIII. Uday is on probation.\nIV. Every analyst who is not on probation is eligible for the Singapore desk.\n\nWhich pair names a statement that must be true and a statement that must be false?",
    ["Must be true I, must be false III", "Must be true II, must be false III", "Must be true I, must be false IV", "Must be true II, must be false IV"], 0,
    "Tara is on probation, so she is not eligible, so she cannot have cleared Level 2 (I is certain). Uday is eligible, so he is not on probation (III is false). II reverses the first rule: eligibility may come some other way. IV is neither proved nor disproved.", { k: "Logical" });
  f("gd-tpa-20", 2, "A town installed speed cameras on its main road. Over the following year average speeds on the road fell, yet the number of accidents recorded on it rose.\n\nI. From the month the cameras were installed, the police began recording minor collisions that had earlier gone unrecorded.\nII. The number of vehicles using the road fell after the cameras were installed.\nIII. The cameras cost less than the town had budgeted.\nIV. Two neighbouring towns installed cameras in the same year.\n\nWhich pair names the statement that best explains the surprising result and the one that makes it more surprising?",
    ["Explains II, more surprising I", "Explains I, more surprising IV", "Explains I, more surprising II", "Explains IV, more surprising II"], 2,
    "If more kinds of collision are now recorded (I), the recorded count can rise even when the road is safer. Fewer vehicles (II) should mean fewer accidents, so a rise becomes harder to explain. III and IV say nothing about accidents on this road.", { k: "Argument" });
  f("gd-tpa-21", 2, "A trainer must hold an Excel workshop and a Python workshop on two different days from Monday to Friday of one week.\n• Python must be held at least two days after Excel.\n• The hall is booked by another team on Wednesday.\n• The trainer is away on Thursday.\n• If Excel is on Monday, Python must be on Tuesday or Wednesday.\n\nWhich schedule is acceptable?",
    ["Excel Monday, Python Friday", "Excel Tuesday, Python Friday", "Excel Tuesday, Python Thursday", "Excel Monday, Python Wednesday"], 1,
    "Only Monday, Tuesday and Friday are usable. Excel on Monday would need Python on Tuesday (too soon) or Wednesday (hall booked), so Excel is not on Monday. Excel on Tuesday leaves Friday for Python, a gap of three days.", { k: "Logical" });
  f("gd-tpa-22", 2, "Anand: 'Remote work has hurt us. Since we went remote, junior staff have proposed far fewer product ideas, because ideas grow out of chance conversations in the office.'\nBhavna: 'Junior staff proposed fewer ideas because we stopped the monthly idea contest at the same time. In firms that went remote but kept such contests, junior staff propose as many ideas as before.'\n\nI. Junior staff have proposed fewer product ideas since the firm went remote.\nII. The move to remote work is the main reason for the fall in ideas.\nIII. Restarting the idea contest would bring back all the lost ideas.\nIV. Remote work has lowered the firm's costs.\n\nWhich pair names a statement both speakers accept and a statement on which they disagree?",
    ["Both accept II, disagree on III", "Both accept I, disagree on IV", "Both accept III, disagree on II", "Both accept I, disagree on II"], 3,
    "Both take the fall in ideas as a fact (I). Anand blames remote work and Bhavna blames the end of the contest, so they disagree on II. Anand gives no view on III, and neither mentions costs.", { k: "Argument" });
  f("gd-tpa-23", 3, "A panel needs a chair and a secretary, two different people, from Pallavi, Qasim, Ritu, Sahil and Tanvi. Pallavi, Qasim and Ritu are senior staff; Sahil and Tanvi are not.\n• The chair must be senior and the secretary must not be senior.\n• Qasim cannot be the chair.\n• If Pallavi is the chair, the secretary must be Tanvi.\n• Tanvi serves only if Qasim is also on the panel.\n\nWhich panel is acceptable?",
    ["Chair Pallavi, secretary Sahil", "Chair Ritu, secretary Sahil", "Chair Ritu, secretary Tanvi", "Chair Pallavi, secretary Tanvi"], 1,
    "Tanvi needs Qasim on the panel, but Qasim is senior, so he could only be the chair, which is barred. So Tanvi is out and the secretary is Sahil. Pallavi as chair would need Tanvi, so the chair is Ritu.", { k: "Logical" });
  f("gd-tpa-24", 2, "A warehouse alarm sounds whenever the door is opened without a badge swipe. It also sounds during the weekly test at noon every Friday. It sounds at no other time. Last Tuesday the alarm sounded.\n\nI. The door was opened without a badge swipe last Tuesday.\nII. Someone broke into the warehouse last Tuesday.\nIII. The door stayed closed throughout last Tuesday.\nIV. No one swiped a badge last Tuesday.\n\nWhich pair names a statement that must be true and a statement that cannot be true?",
    ["Must be true II, cannot be true III", "Must be true I, cannot be true IV", "Must be true IV, cannot be true II", "Must be true I, cannot be true III"], 3,
    "Tuesday is not a test day, so the only possible cause is the door being opened without a swipe (I). That makes III impossible. A break-in (II) is one way this could happen but so is a forgetful employee, and IV may or may not be true.", { k: "Logical" });

  /* ========================= MULTI-SOURCE REASONING ========================= */
  f = G.add("Data & Logic", "Multi-Source Reasoning", "G");

  var S1 = "Source 1, email from the operations head:\n'We have to send 480 cartons from Pune to Guwahati. Each carton weighs 15 kg. They must reach within 6 days of dispatch, and the total cost must not exceed ₹2,00,000.'\n\nSource 2, carrier rate card (rate per kg, transit time):\nRoadLink (road): ₹18, 7 days\nExpressRoad (road): ₹25, 4 days\nRailFast (rail): ₹22, 5 days\nAirCargo (air): ₹41, 2 days\n\nSource 3, logistics policy note:\nRoad carriers add a fuel surcharge of 10% to their freight. RailFast and AirCargo give 5% off the freight on any shipment heavier than 5,000 kg. Insurance of ₹20 per carton is compulsory with every carrier and is not discounted or surcharged.";
  f("gd-msr-1a", 2, "Which carrier meets both the deadline and the cost limit, and what is the total cost?",
    ["RailFast, ₹1,60,080", "RailFast, ₹1,68,000", "ExpressRoad, ₹1,89,600", "RoadLink, ₹1,52,160"], 0,
    "The load is 7,200 kg and insurance is ₹9,600. RoadLink takes 7 days. ExpressRoad: 1,80,000 plus 10% is 1,98,000, plus insurance 2,07,600, over the limit. AirCargo is far over. RailFast: 1,58,400 less 5% is 1,50,480, plus insurance 1,60,080.", { p: S1 });
  f("gd-msr-1b", 3, "Suppose the deadline is relaxed to 7 days. How much is saved by switching from RailFast to the cheapest carrier?",
    ["₹7,920", "₹15,840", "₹20,880", "₹28,800"], 0,
    "RoadLink now qualifies: 1,29,600 plus 10% surcharge is 1,42,560, plus insurance 1,52,160. RailFast costs 1,60,080. The saving is ₹7,920. Ignoring both the surcharge and the discount gives 28,800; ignoring one of them gives 15,840 or 20,880.", { p: S1 });
  f("gd-msr-1c", 3, "If the company insists on ExpressRoad and keeps the cost limit, what is the largest number of cartons it can send?",
    ["462", "484", "506", "533"], 0,
    "One carton costs 15 × 25 = 375 in freight, 412.50 with the surcharge, and 432.50 with insurance. 2,00,000 ÷ 432.50 is a little over 462, so 462 cartons. Leaving out insurance gives 484 and leaving out the surcharge gives 506.", { p: S1 });

  var S2 = "Source 1, scholarship policy:\nA merit scholarship goes to every student with an aggregate of at least 80%, attendance of at least 85% and no subject below 60 marks. It waives 50% of the tuition fee for an aggregate from 80% to below 90%, and 75% for an aggregate of 90% or more. A scholarship holder whose family income is below ₹4 lakh a year gets a further waiver of 20% of the tuition fee. The total waiver cannot exceed 90% of the tuition fee.\n\nSource 2, student records (aggregate %, lowest subject mark, attendance %, family income):\nAditi: 92, 71, 88, ₹3.5 lakh\nBhuvan: 85, 58, 95, ₹2.8 lakh\nChitra: 81, 66, 85, ₹6.0 lakh\nDhruv: 94, 80, 82, ₹3.0 lakh\nEshan: 88, 62, 91, ₹3.9 lakh\n\nSource 3, email from the bursar:\n'Tuition this year is ₹1,60,000 for science and ₹1,20,000 for commerce. Aditi, Bhuvan and Dhruv are in science. Chitra and Eshan are in commerce. Waivers apply to tuition only. Every student pays the hostel fee of ₹60,000 in full.'";
  f("gd-msr-2a", 2, "How many of the five students receive a merit scholarship?",
    ["2", "3", "4", "5"], 1,
    "Bhuvan has a subject below 60 and Dhruv's attendance is below 85%. Aditi, Chitra and Eshan qualify. Chitra's attendance of exactly 85% meets 'at least 85%'.", { p: S2, fix: 1 });
  f("gd-msr-2b", 2, "How much does Aditi pay in all for tuition and hostel this year?",
    ["₹16,000", "₹68,000", "₹76,000", "₹1,00,000"], 2,
    "Aditi earns 75% plus 20%, which is cut to the 90% ceiling. She pays 10% of 1,60,000 = 16,000 in tuition plus 60,000 for the hostel, ₹76,000. Forgetting the ceiling gives 68,000 and forgetting the income waiver gives 1,00,000.", { p: S2, fix: 1 });
  f("gd-msr-2c", 3, "What is the total amount of tuition waived for the five students together?",
    ["₹2,64,000", "₹2,88,000", "₹2,96,000", "₹4,32,000"], 1,
    "Aditi: 90% of 1,60,000 = 1,44,000. Chitra: 50% of 1,20,000 = 60,000 (income too high for the extra waiver). Eshan: 70% of 1,20,000 = 84,000. Total ₹2,88,000. Counting Dhruv, who fails on attendance, gives 4,32,000.", { p: S2, fix: 1 });

  var S3 = "Source 1, project brief:\nThe project has three phases done strictly one after another: Design (240 person-hours), Build (900 person-hours) and Testing (360 person-hours). Work starts at the beginning of week 1. The client's deadline is the end of week 10. A penalty of ₹40,000 is charged for each week of delay.\n\nSource 2, regular team (people, hours per person per week, cost per hour):\nDesigners: 2, 30 hours, ₹1,200\nDevelopers: 5, 36 hours, ₹1,500\nTesters: 3, 30 hours, ₹900\nEach group works only on its own phase and is paid only for hours worked.\n\nSource 3, note from HR:\nContract developers may be added during the Build phase only. Each works 40 hours a week at ₹2,000 an hour and is hired for whole weeks.";
  f("gd-msr-3a", 2, "With the regular team only, how long does the project take and what penalty is charged?",
    ["10 weeks, no penalty", "12 weeks, ₹80,000", "13 weeks, ₹1,20,000", "13 weeks, ₹1,60,000"], 2,
    "Design: 240 ÷ 60 = 4 weeks. Build: 900 ÷ 180 = 5 weeks. Testing: 360 ÷ 90 = 4 weeks. Total 13 weeks, 3 weeks late, so the penalty is ₹1,20,000.", { p: S3, fix: 1 });
  f("gd-msr-3b", 2, "What is the total labour cost of the project with the regular team only, excluding any penalty?",
    ["₹16,38,000", "₹19,62,000", "₹20,82,000", "₹21,60,000"], 1,
    "Design 240 × 1,200 = 2,88,000. Build 900 × 1,500 = 13,50,000. Testing 360 × 900 = 3,24,000. Total ₹19,62,000. Adding the penalty gives 20,82,000, which is not what is asked.", { p: S3, fix: 1 });
  f("gd-msr-3c", 3, "Suppose 3 contract developers are hired for the Build phase, so that Build takes 3 weeks. Compared with using the regular team only, how does the total of labour cost and penalty change?",
    ["It falls by ₹80,000", "It rises by ₹1,00,000", "It rises by ₹1,80,000", "It rises by ₹6,40,000"], 1,
    "In 3 weeks the regular developers supply 540 hours and the contractors 360. Contractors cost 360 × 2,000 = 7,20,000, while the regular developers bill 360 fewer hours, saving 5,40,000. Labour rises by 1,80,000. The project now takes 11 weeks, so the penalty drops from 1,20,000 to 40,000. Net rise: ₹1,00,000.", { p: S3, fix: 1 });

  var S4 = "Source 1, store notice:\nFestival offer: 20% off the list price of every item. Members get a further 10% off the discounted price. GST of 18% is charged on the price after all discounts.\n\nSource 2, list prices:\nHeadphones ₹2,500\nMixer ₹5,000\nSpeaker ₹8,000\nTablet ₹20,000\n\nSource 3, message from the bank:\n'Pay with our card and get 5% cashback on the bill amount including GST, up to ₹750 per bill. The offer applies to bills of ₹10,000 or more.'";
  f("gd-msr-4a", 2, "A member buys one tablet and pays with the bank's card. What is the net amount paid after cashback?",
    ["₹16,142.40", "₹16,242", "₹16,992", "₹18,130"], 1,
    "20,000 × 0.8 × 0.9 = 14,400. With GST the bill is 16,992. 5% of that is 849.60, but cashback is limited to 750. Net ₹16,242. The value 18,130 is what a non-member would pay.", { p: S4, fix: 1 });
  f("gd-msr-4b", 2, "A non-member buys a mixer and a speaker with the bank's card. How much less does she pay, net of cashback, if both are on one bill than if they are billed separately?",
    ["₹520", "₹613.60", "₹650", "₹750"], 1,
    "One bill: 13,000 × 0.8 = 10,400, and with GST 12,272, which crosses ₹10,000 and earns 5% = 613.60. Billed separately the amounts are 4,720 and 7,552, and neither qualifies. The saving is ₹613.60.", { p: S4, fix: 1 });
  f("gd-msr-4c", 3, "A member pays with the bank's card on a single bill. Which of these purchases is the cheapest one that earns cashback?",
    ["Speaker and headphones", "Mixer and speaker", "Tablet alone", "Mixer, speaker and headphones"], 1,
    "A member's bill is list price × 0.8 × 0.9 × 1.18, about 85% of the list price. Speaker and headphones: 10,500 gives 8,920.80, below the threshold although the list total is above 10,000. Mixer and speaker: 13,000 gives 11,044.80, which qualifies and is cheaper than the other two qualifying purchases.", { p: S4 });

  var S5 = "Source 1, travel policy:\nEmployees in Grades 1 to 3 fly economy. Employees in Grade 4 and above may fly business class on flights longer than 4 hours. The company pays for a hotel up to ₹6,000 a night in a metro city and ₹4,000 a night elsewhere; for Grade 4 and above these limits are 50% higher. Any amount above the limit is paid by the employee. A booking made less than 7 days before the day of departure needs the director's written approval. A daily allowance of ₹1,500 is paid for every day of the trip, counting the days of departure and return.\n\nSource 2, email from Nisha (Grade 3):\n'I am attending the Kochi summit. I fly out on the evening of 11 March and return on the morning of 15 March. The flight takes 2 hours. I made the bookings on 6 March. The hotel costs ₹4,600 a night and I need it for 4 nights.'\n\nSource 3, finance note:\nMetro cities for the travel policy are Mumbai, Delhi, Bengaluru, Chennai, Kolkata and Hyderabad. Every other city is non-metro.";
  f("gd-msr-5a", 2, "Does Nisha's booking need the director's approval, and how much of the hotel bill must she pay herself?",
    ["Approval needed; she pays ₹2,400", "Approval needed; she pays nothing", "No approval needed; she pays ₹2,400", "Approval needed; she pays ₹1,800"], 0,
    "She booked 5 days before departure, so approval is needed. Kochi is non-metro and she is Grade 3, so the limit is ₹4,000 a night. She pays 600 × 4 = ₹2,400.", { p: S5 });
  f("gd-msr-5b", 2, "How much does the company pay in all for Nisha's hotel and daily allowance?",
    ["₹20,500", "₹22,000", "₹23,500", "₹25,900"], 2,
    "Hotel: 4,000 × 4 = 16,000. The trip runs from 11 to 15 March, which is 5 days counting both ends, so the allowance is 7,500. Total ₹23,500. Counting 4 days gives 22,000 and paying the full hotel bill gives 25,900.", { p: S5, fix: 1 });
  f("gd-msr-5c", 2, "Nisha's manager Omar (Grade 5) joins the trip on the same dates and stays in the same hotel. His flight from Delhi takes 3.5 hours. Which statement is correct under the policy?",
    ["He must fly economy and his hotel is fully covered", "He may fly business class and his hotel is fully covered", "He must fly economy and he pays ₹600 a night for the hotel", "He may fly business class and he pays ₹600 a night for the hotel"], 0,
    "Business class needs a flight longer than 4 hours, so his grade does not help. His non-metro hotel limit is 4,000 × 1.5 = 6,000, which covers ₹4,600 in full.", { p: S5 });

  var S6 = "Source 1, email from the plant manager:\n'Next week we must make 1,200 units of Model K and 900 units of Model L. Both lines are scheduled to run 5 days, with two 8-hour shifts a day.'\n\nSource 2, line data (units per hour of Model K, units per hour of Model L, running cost per hour):\nLine 1: 20, 15, ₹3,000\nLine 2: 12, 15, ₹2,400\nA line costs money only for the hours it actually runs.\n\nSource 3, maintenance note:\nLine 1 will be shut for the whole of Wednesday next week for maintenance. No overtime is allowed on either line.";
  f("gd-msr-6a", 3, "If each line makes only one model during the week, what is the total running cost of filling the order?",
    ["₹3,24,000", "₹3,84,000", "₹4,20,000", "₹4,32,000"], 0,
    "Line 1 has 4 × 16 = 64 hours and Line 2 has 80. Model K on Line 2 would need 100 hours, which is not available, so Line 1 makes K (60 hours, 1,80,000) and Line 2 makes L (60 hours, 1,44,000). Total ₹3,24,000. The value 4,20,000 is the cost of the impossible opposite assignment.", { p: S6, fix: 1 });
  f("gd-msr-6b", 2, "Line 1 makes all the Model K and Line 2 makes all the Model L. How many unused hours do the two lines have between them next week?",
    ["4", "20", "24", "40"], 2,
    "Line 1: 64 available, 60 used, 4 spare. Line 2: 80 available, 60 used, 20 spare. Together 24. Forgetting the Wednesday shutdown gives 40.", { p: S6, fix: 1 });
  f("gd-msr-6c", 2, "Line 1 makes all the Model K and Line 2 makes all the Model L of the original order. The client then asks for 180 more units of Model L in the same week. What is the lowest extra running cost of making them?",
    ["₹28,800", "₹31,200", "₹36,000", "₹43,200"], 0,
    "Both lines make 15 units of L an hour, so 12 hours are needed. Line 2 is cheaper per hour and has 20 spare hours, so all 12 hours go there: 12 × 2,400 = ₹28,800. Line 1 has only 4 spare hours and costs more.", { p: S6, fix: 1 });

  var S7 = "Source 1, email from the research lead:\n'We surveyed commuters in two cities: 1,500 respondents in Aravali and 2,500 in Betwa. Each named one main mode of commuting and said whether they were satisfied with it.'\n\nSource 2, main mode of commuting (share of respondents in Aravali, in Betwa):\nMetro: 40%, 20%\nBus: 30%, 36%\nTwo-wheeler: 20%, 30%\nCar: 10%, 14%\n\nSource 3, analyst's note:\nThe share of users who are satisfied is the same in both cities for each mode: metro 70%, bus 40%, two-wheeler 50%, car 60%. The transport department will fund a metro extension in any city where fewer than 55% of all respondents are satisfied.";
  f("gd-msr-7a", 2, "Across the two cities, which mode has the most respondents, and how many?",
    ["Metro, 1,100", "Metro, 1,200", "Bus, 1,320", "Bus, 1,350"], 3,
    "Metro: 600 + 500 = 1,100. Bus: 450 + 900 = 1,350. Two-wheeler: 300 + 750 = 1,050. Car: 150 + 350 = 500. Averaging the two percentages (33% of 4,000 = 1,320) ignores the different sample sizes.", { p: S7 });
  f("gd-msr-7b", 3, "Which city or cities will get funding for a metro extension?",
    ["Aravali only", "Betwa only", "Both cities", "Neither city"], 1,
    "Aravali: 420 + 180 + 150 + 90 = 840 satisfied out of 1,500, which is 56%. Betwa: 350 + 360 + 375 + 210 = 1,295 out of 2,500, which is 51.8%. Only Betwa is below 55%. The satisfaction rates are the same in both cities; the mix of modes makes the difference.", { p: S7, fix: 1 });
  f("gd-msr-7c", 2, "About what percent of all respondents in the two cities taken together are satisfied?",
    ["51.8%", "53.4%", "53.9%", "55%"], 1,
    "Satisfied respondents: 840 + 1,295 = 2,135 out of 4,000, about 53.4%. The simple average of 56% and 51.8% is 53.9%, which is wrong because Betwa has more respondents.", { p: S7, fix: 1 });

  var S8 = "Source 1, email from the procurement head:\n'We need a caterer for the annual meet on 20 December, for 400 guests. The caterer must serve both vegetarian and non-vegetarian food, must hold a food licence valid on the day of the event, and the total bill must not exceed ₹5,00,000. Among those who qualify, pick the highest rated. If ratings tie, pick the cheaper.'\n\nSource 2, quotes (price per plate, service charge on the food bill, menu, rating out of 5):\nAnnapurna: ₹1,050, 10%, vegetarian and non-vegetarian, 4.5\nBawarchi: ₹1,150, none, vegetarian and non-vegetarian, 4.6\nChatkhara: ₹950, 12%, vegetarian only, 4.8\nDawat: ₹1,100, 8%, vegetarian and non-vegetarian, 4.6\n\nSource 3, compliance note (licence valid until):\nAnnapurna: 31 March next year\nBawarchi: 15 December this year (renewal applied for, not yet granted)\nChatkhara: 30 June next year\nDawat: 31 January next year\nA licence under renewal counts as valid only once the renewal is granted.";
  f("gd-msr-8a", 2, "On the facts given, which caterer is selected and what is the total bill?",
    ["Annapurna, ₹4,62,000", "Bawarchi, ₹4,60,000", "Chatkhara, ₹4,25,600", "Dawat, ₹4,75,200"], 3,
    "Chatkhara serves only vegetarian food and Bawarchi's licence lapses before the event. Annapurna costs 4,20,000 × 1.10 = 4,62,000 and Dawat 4,40,000 × 1.08 = 4,75,200, both within the limit. Dawat has the higher rating, 4.6 against 4.5. Cost matters only in a tie.", { p: S8 });
  f("gd-msr-8b", 3, "Suppose Bawarchi's renewal is granted before the event. Which caterer is now selected, and how does the bill compare with the bill under the original selection?",
    ["Bawarchi, ₹15,200 lower", "Bawarchi, ₹2,000 lower", "Annapurna, ₹13,200 lower", "Dawat, no change"], 0,
    "Bawarchi now qualifies at 400 × 1,150 = 4,60,000 with a rating of 4.6, the same as Dawat. The tie goes to the cheaper, Bawarchi. The original choice, Dawat, cost 4,75,200, so the bill is ₹15,200 lower. The figure 2,000 compares with Annapurna, which was never the selection.", { p: S8 });
  f("gd-msr-8c", 3, "Suppose the guest count rises to 430 and all other facts stay as given. Which caterer is selected and what is the total bill?",
    ["Annapurna, ₹4,96,650", "Bawarchi, ₹4,94,500", "Dawat, ₹5,10,840", "No caterer qualifies"], 0,
    "Dawat: 430 × 1,100 = 4,73,000, and with 8% it is 5,10,840, over the limit. Annapurna: 430 × 1,050 = 4,51,500, and with 10% it is 4,96,650, within the limit. Bawarchi would be cheapest but still has no valid licence, and Chatkhara's menu fails. Annapurna is the only one left.", { p: S8 });

  G.tips("Two-Part Analysis", [
    "When every option satisfies the first condition, go straight to the second: test it on the options before solving from scratch.",
    "For argument pairs, label each statement first (evidence, conclusion, assumption, irrelevant) and only then match the two roles."
  ]);
  G.tips("Multi-Source Reasoning", [
    "Apply the disqualifying rules (deadline, licence, eligibility) before doing any arithmetic.",
    "Check thresholds and ceilings last: 'at least', 'below', 'up to' and 'cannot exceed' decide many answers.",
    "Weight percentages by group size. Never average two percentages from groups of different sizes."
  ]);
})();
