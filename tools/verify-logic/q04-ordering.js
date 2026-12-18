const L = require("./_lib");
module.exports = function (H) {
  const Q = {};
  const N13 = H.s13.N;
  Q.s13 = [
    { d: 2, type: "val", q: "Who is the heaviest of the six?", o: ["Hina", "Irfan", "Kamal", "Cannot be determined"], val: s => s.wb[1],
      e: "Leela is taller than Gopal, who is taller than Hina, and Kamal is taller than Jyoti. The heaviest is 3rd by height and Irfan's weight rank is two better than his height rank, so Irfan is (3rd, 1st), (4th, 2nd), (5th, 3rd) or (6th, 4th). Jyoti's ranks add to 7 and the shortest is 2nd heaviest. The only fit is heights Kamal/Leela, Leela/Kamal, Irfan, Jyoti, Gopal, Hina with Irfan heaviest, Hina 2nd and Jyoti 3rd by weight." },
    { d: 2, type: "val", q: "How many of the friends are taller than Jyoti but lighter than her?", o: ["1", "2", "3", "Cannot be determined"], val: s => L.count(N13, n => s.h[n] < s.h.Jyoti && s.w[n] > s.w.Jyoti),
      e: "Jyoti is 4th by height and 3rd by weight. Those taller than her are Kamal, Leela and Irfan. Irfan is the heaviest, while Kamal, Leela and Gopal fill weight ranks 4 to 6 in some order. So exactly two people, Kamal and Leela, are taller but lighter than Jyoti, whichever of the four possible cases holds." },
    { d: 3, type: "val", q: "If Leela is fourth by weight, who is the tallest?", given: s => s.w.Leela === 4, o: ["Irfan", "Kamal", "Leela", "Cannot be determined"], val: s => s.hb[1],
      e: "Kamal and Leela are the two tallest in some order, and the tallest is 5th by weight. If Leela is 4th by weight she is not the tallest, so Kamal is, with weight rank 5. Gopal is then the lightest. The trap is to stop at 'Kamal or Leela' without using the link between the tallest and the second lightest." },
    { d: 3, type: "must", q: "Which of the following must be true?",
      o: [["Gopal is the lightest.", s => s.w.Gopal === 6], ["Kamal is heavier than Leela.", s => s.w.Kamal < s.w.Leela], ["The second tallest is lighter than Gopal.", s => s.w[s.hb[2]] > s.w.Gopal], ["Jyoti is heavier than both Kamal and Leela.", s => s.w.Jyoti < s.w.Kamal && s.w.Jyoti < s.w.Leela]],
      e: "Heights are fixed except for the top two: Kamal and Leela (either order), then Irfan, Jyoti, Gopal, Hina. Weights start Irfan, Hina, Jyoti, and the last three places go to Gopal, Kamal and Leela with the tallest in 5th place. That allows four cases, in which Gopal is 4th or 6th by weight and Kamal and Leela can be either way round. In all of them Jyoti (3rd) is heavier than both Kamal and Leela." }
  ];
  Q.s14 = [
    { d: 3, type: "must", q: "Which of the following must be true?",
      o: [["Ojas scored 16.", s => s.sc.Ojas === 16], ["Mira got the highest score.", s => s.order[0] === "Mira"], ["One of the five scored exactly 15.", s => Object.values(s.sc).includes(15)], ["Nakul got the lowest score.", s => s.order[4] === "Nakul"]],
      e: "Parul + Rishi = 2 × Ojas and Mira = Nakul + 3, so the total is 2 × Nakul + 3 + 3 × Ojas = 75, giving 2 × Nakul + 3 × Ojas = 72. Within 10 to 20 this allows (Nakul, Mira, Ojas) = (12, 15, 16) or (15, 18, 14). Either Mira or Nakul has 15, so a score of 15 is certain. Ojas is 16 or 14, and the top and bottom places change between the cases." },
    { d: 2, type: "val", q: "If Rishi scored more than Mira, what did Parul score?", given: s => s.sc.Rishi > s.sc.Mira, o: ["11", "13", "17", "19"], val: s => s.sc.Parul,
      e: "The cases are (Nakul, Mira, Ojas) = (12, 15, 16) with Parul + Rishi = 32, or (15, 18, 14) with Parul + Rishi = 28. Exactly two scores are prime, so the pairs are 13 and 19, or 11 and 17. In the second case Parul cannot have 11 (the lowest), so Rishi has 11, below Mira. Rishi beats Mira only in the first case with Rishi 19, so Parul scored 13." },
    { d: 3, type: "agg", q: "How many different complete lists of the five scores are consistent with all the conditions?", o: ["2", "3", "4", "5"], agg: ss => ss.length,
      e: "2 × Nakul + 3 × Ojas = 72 gives (Nakul, Mira, Ojas) = (12, 15, 16) or (15, 18, 14). None of these six numbers is prime, so Parul and Rishi must both be prime: 13 and 19 (sum 32) in the first case, 11 and 17 (sum 28) in the second. The first case allows both orders. In the second, Parul cannot be the lowest, so Parul is 17 and Rishi 11. Total: 3 lists." },
    { d: 2, type: "val", q: "If Nakul did not get the lowest score, what is the gap between the highest and the lowest score?", given: s => s.order[4] !== "Nakul", o: ["5", "6", "7", "8"], val: s => s.sc[s.order[0]] - s.sc[s.order[4]],
      e: "With (Nakul, Mira, Ojas) = (12, 15, 16), Parul and Rishi have 13 and 19 and Nakul is the lowest. So the other case holds: Nakul 15, Mira 18, Ojas 14, Parul 17 and Rishi 11. The highest is Mira's 18 and the lowest Rishi's 11, a gap of 7." }
  ];
  const N15 = H.s15.N;
  Q.s15 = [
    { d: 2, type: "val", q: "Who won the final?", o: ["Chetna", "Deepa", "Farida", "Cannot be determined"], val: s => s.fb[1],
      e: "The winner of the final was 4th in the heat. It is not Aditi (given), not Deepa (4 + 1 is not 7), not Bhavna (she finished behind Chetna) and not Geeta (Farida finished just ahead of her). If it were Farida, then Geeta and Aditi would be the other two who improved, and the three who did not improve cannot be fitted into places 4 to 6. So Chetna won, and the cases then give Deepa 2nd and Aditi 3rd." },
    { d: 3, type: "agg", q: "For how many of the six swimmers is the rank in the final the same in every case that satisfies the conditions?", o: ["2", "3", "4", "6"], agg: ss => N15.filter(n => new Set(ss.map(s => s.f[n])).size === 1).length,
      e: "The final always starts Chetna, Deepa, Aditi (they were 4th, 5th and 6th in the heat and are the three who improved). Bhavna, Farida and Geeta fill places 4 to 6: either Bhavna, Farida, Geeta or Farida, Geeta, Bhavna, and both are possible. So the rank in the final is fixed for exactly 3 swimmers." },
    { d: 3, type: "must", q: "If Farida finished fourth in the final, which of the following must be true?", given: s => s.f.Farida === 4,
      o: [["Geeta won the heat.", s => s.h.Geeta === 1], ["Bhavna finished last in the final.", s => s.f.Bhavna === 6], ["Bhavna won the heat.", s => s.h.Bhavna === 1], ["Farida was third in the heat.", s => s.h.Farida === 3]],
      e: "Places 4 to 6 of the final go to Bhavna, Farida and Geeta, with Farida immediately ahead of Geeta. If Farida is 4th, Geeta is 5th and Bhavna is last. In the heat these three took the top three places as Bhavna, Geeta, Farida or Geeta, Farida, Bhavna, and both orders remain possible (nobody keeps her rank in either), so nothing about the heat is forced." },
    { d: 3, type: "could", q: "Which of the following could be true?",
      o: [["Geeta improved.", s => s.f.Geeta < s.h.Geeta], ["Deepa finished ahead of Chetna in the final.", s => s.f.Deepa < s.f.Chetna], ["Bhavna was second in the heat.", s => s.h.Bhavna === 2], ["Geeta and Farida were both in the top three of the heat.", s => s.h.Geeta <= 3 && s.h.Farida <= 3]],
      e: "The heat was Bhavna, Geeta, Farida or Geeta, Farida, Bhavna in the top three, then Chetna, Deepa, Aditi. So Geeta and Farida were always in the top three of the heat, and that statement can be (indeed is) true. Bhavna was 1st or 3rd, never 2nd. Geeta dropped to 5th or 6th, and Chetna beat Deepa in the final." }
  ];
  return Q;
};
