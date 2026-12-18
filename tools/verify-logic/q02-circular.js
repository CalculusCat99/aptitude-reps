const L = require("./_lib");
module.exports = function (H) {
  const Q = {};
  const l5 = H.s05.left, nb5 = H.s05.nb, N5 = ["A", "B", "C", "D", "E", "F", "G", "H"];
  Q.s05 = [
    { d: 2, type: "must", q: "Which of the following must be true?",
      o: [["A faces away from the centre.", s => s.face.A === "out"], ["H faces away from the centre.", s => s.face.H === "out"], ["G faces the centre.", s => s.face.G === "in"], ["E faces the centre.", s => s.face.E === "in"]],
      e: "Four arrangements satisfy the conditions. Clockwise from A, with a minus sign for those facing away: A C− B− G H− E D F; A− C− D F H E B− G; A− E− H D F C B− G; A− G H− E D F B C−. Exactly one of C and E faces away and G's two neighbours take the other outward places or share one with them, so G never faces away. A, H and E each face the centre in some arrangements and away in others." },
    { d: 3, type: "val", q: "If A faces the centre, who sits to the immediate left of H?", given: s => s.face.A === "in", o: ["B", "C", "E", "G"], val: s => s.at[l5(s, "H", 1)],
      e: "If A faces the centre, the three outward-facers are G's two neighbours and one of C and E, so D, F, G face in too. Going clockwise from A the only fit is A, C, B, G, H, E, D, F, with C, B and H facing away: B is two seats clockwise from A, H is three seats to the right of the outward-facing C, and G sits between B and H. H faces away, so H's left is the anticlockwise side, where G sits." },
    { d: 3, type: "could", q: "Which of the following could be true?",
      o: [["D faces away from the centre.", s => s.face.D === "out"], ["G sits next to F.", s => nb5(s, "G").includes("F")], ["B and C both face the centre.", s => s.face.B === "in" && s.face.C === "in"], ["G sits next to A.", s => nb5(s, "G").includes("A")]],
      e: "G's neighbours both face away, and D and F (who face the same way, and always the centre) are never among them, so G is never next to F and D never faces away. In every arrangement at least one of B and C faces away. G can sit next to A when A faces away: for example, clockwise, A, C, D, F, H, E, B, G with A, C and B facing away satisfies every condition." },
    { d: 3, type: "agg", q: "For how many of the eight friends is the direction of facing the same in every arrangement that satisfies the conditions?", o: ["2", "3", "4", "5"],
      agg: ss => N5.filter(n => new Set(ss.map(s => s.face[n])).size === 1).length,
      e: "Four arrangements satisfy the conditions. Clockwise from A, with a minus sign for those facing away: A C− B− G H− E D F; A− C− D F H E B− G; A− E− H D F C B− G; A− G H− E D F B C−. D, F and G face the centre in all four. Each of A, B, C, E and H faces the centre in at least one arrangement and away in another. So the direction is fixed for exactly 3 people." }
  ];
  const adj6 = H.s06.adj;
  Q.s06 = [
    { d: 2, type: "val", q: "What does Lata order?", o: ["Coffee", "Juice", "Tea", "Cannot be determined"], val: s => s.dr.Lata[0].toUpperCase() + s.dr.Lata.slice(1),
      e: "Tea is opposite Kiran. Trying each possible tea drinker and placing coffee just to the left (clockwise) of Lata, Manoj two seats to the right of juice, milk beside Nisha and lassi beside soda leaves four arrangements. Clockwise from Kiran they are Kiran, Pooja, Manoj, Nisha or Omar (tea), Lata, Omar or Nisha (coffee). In all of them Lata orders juice, with Manoj two seats to her right." },
    { d: 2, type: "val", q: "Who sits opposite Pooja?", o: ["Lata", "Nisha", "Omar", "Cannot be determined"], val: s => s.at[(s.pos.Pooja + 3) % 6],
      e: "In every valid arrangement the clockwise order is Kiran, Pooja, Manoj, X, Lata, Y, where X (tea) and Y (coffee) are Nisha and Omar in either order. Pooja is in the seat just clockwise of Kiran and Lata is three seats from her. So Lata sits opposite Pooja." },
    { d: 2, type: "val", q: "If Nisha orders coffee, who orders milk?", given: s => s.dr.Nisha === "coffee", o: ["Kiran", "Manoj", "Omar", "Pooja"], val: s => Object.keys(s.dr).find(n => s.dr[n] === "milk"),
      e: "The clockwise order is Kiran, Pooja, Manoj, tea drinker, Lata (juice), coffee drinker. If Nisha orders coffee, she sits between Lata and Kiran, and Omar has tea. Milk must be next to Nisha, and Lata has juice, so Kiran orders milk. Pooja and Manoj then share lassi and soda." },
    { d: 3, type: "must", q: "If Kiran orders soda, which of the following must be true?", given: s => s.dr.Kiran === "soda",
      o: [["Omar orders tea.", s => s.dr.Omar === "tea"], ["Pooja orders milk.", s => s.dr.Pooja === "milk"], ["Nisha sits opposite Kiran.", s => s.pos.Nisha === 3], ["Manoj sits next to the person who orders coffee.", s => adj6(s.pos.Manoj, s.dp.coffee)]],
      e: "The clockwise order is Kiran, Pooja, Manoj, tea drinker, Lata (juice), coffee drinker. If Kiran has soda, lassi must be next to him, and the coffee drinker on his other side is not it, so Pooja has lassi and Manoj has milk. Milk must be beside Nisha, so Nisha is the tea drinker next to Manoj, opposite Kiran, and Omar has coffee." }
  ];
  const S7 = H.s07;
  Q.s07 = [
    { d: 2, type: "must", q: "Which of the following must be true?",
      o: [["S sits at a corner.", s => S7.corner(s, "S")], ["Z sits at the middle of a side.", s => !S7.corner(s, "Z")], ["U is a neighbour of S.", s => S7.adj(s, "U", "S")], ["T faces the centre.", s => S7.corner(s, "T")]],
      e: "V is two seats from W and Y is four seats from W, so V, W and Y sit at the same kind of seat. If that were the mid-sides, X would be the fourth person there and S and T would both be at corners; but T is three seats from S, so S and T sit at different kinds of seat. Hence V, W and Y are at corners. Z is next to Y, so Z is at the middle of a side. S is at a corner in one arrangement and at a mid-side in the other two, and T and U vary likewise." },
    { d: 3, type: "val", q: "If S sits at a corner, who sits opposite X?", given: s => S7.corner(s, "S"), o: ["T", "U", "V", "Z"], val: s => s.at[(s.pos.X + 4) % 8],
      e: "With S at a corner, T is three seats anticlockwise from S, at a mid-side. W, V and Y take the other three corners with W opposite Y, so V is opposite S and W, Y are the other two corners. Clockwise the table reads S, U, W, X, V, T, Y, Z: X is a mid-side away from S, and Z is beside Y. X and Z are four seats apart, so Z is opposite X." },
    { d: 3, type: "could", q: "If S sits at the middle of a side, which of the following could be true?", given: s => !S7.corner(s, "S"),
      o: [["T sits at the middle of a side.", s => !S7.corner(s, "T")], ["X sits next to Y.", s => S7.adj(s, "X", "Y")], ["U sits opposite S.", s => S7.opp(s, "U", "S")], ["Z is a neighbour of S.", s => S7.adj(s, "Z", "S")]],
      e: "A person at a mid-side faces out, so 'third to the right' is three seats clockwise, which puts T at a corner. Clockwise the table reads V, S, Y, Z, T, then U and X on either side of W: V, S, Y, Z, T, U, W, X or V, S, Y, Z, T, X, W, U. In the first of these U is opposite S. X is never beside Y, and Z is two seats from S." },
    { d: 3, type: "cannot", q: "Which of the following cannot be true?",
      o: [["T sits next to Z.", s => S7.adj(s, "T", "Z")], ["S sits opposite U.", s => S7.opp(s, "S", "U")], ["V sits next to Y.", s => S7.adj(s, "V", "Y")], ["X sits opposite Z.", s => S7.opp(s, "X", "Z")]],
      e: "V, W and Y all sit at corners in every valid arrangement (V is two seats from W, and Y is opposite W). Two corner seats are never next to each other, so V cannot sit next to Y. The other three statements each hold in one of the three valid arrangements, for example S, U, W, X, V, T, Y, Z (clockwise, S at a corner) has X opposite Z." }
  ];
  const S8 = H.s08, isM = n => S8.M.includes(n);
  Q.s08 = [
    { d: 2, type: "val", q: "Who is Bala's wife?", o: ["Rita", "Sima", "Uma", "Cannot be determined"], val: s => s.sp.Bala,
      e: "Tara is opposite Arun. Deep and his wife are opposite each other, so they are not the Arun–Tara pair of seats. Rita is just to the right of Chirag's wife. Testing who Chirag's wife can be, with only one couple adjacent and no three men in a row, leaves Chirag married to Tara, Rita beside Tara, and Bala two seats to the left of Rita. So Bala's wife is Rita, and Arun and Deep are married to Sima and Uma in some order." },
    { d: 3, type: "must", q: "Which of the following must be true?",
      o: [["Uma sits next to Deep.", s => S8.adj(s, "Uma", "Deep")], ["Arun sits next to his wife.", s => S8.adj(s, "Arun", s.sp.Arun)], ["Sima is Deep's wife.", s => s.sp.Deep === "Sima"], ["Bala sits opposite Chirag.", s => S8.opp(s, "Bala", "Chirag")]],
      e: "Chirag's wife is Tara and Bala's wife is Rita. Deep sits opposite his wife, Bala is two seats from Rita, and in all four valid arrangements Chirag is not beside Tara. Exactly one couple sit together, so it must be Arun and his wife. The other statements are true in some arrangements only: for example Sima can be the wife of either Arun or Deep." },
    { d: 3, type: "val", q: "If Sima sits to the immediate left of Arun, how many of the four women have a man on both sides?", given: s => s.pos.Sima === 1, o: ["0", "1", "2", "3"], val: s => L.count(S8.W, w => isM(s.at[(s.pos[w] + 1) % 8]) && isM(s.at[(s.pos[w] + 7) % 8])),
      e: "Clockwise from Arun the table then reads Arun, Sima, Deep, Rita, Tara, Bala, Uma, Chirag. Sima is Arun's wife (the one adjacent couple), Deep sits opposite his wife Uma, Rita is on Tara's right and Bala is two seats to Rita's left. Sima sits between Arun and Deep and Uma between Bala and Chirag; Rita and Tara sit beside each other. So 2 women have men on both sides." },
    { d: 3, type: "cannot", q: "Which of the following cannot be true?",
      o: [["Deep sits opposite Sima.", s => S8.opp(s, "Deep", "Sima")], ["Chirag sits to the immediate left of Arun.", s => s.pos.Chirag === 1], ["Uma sits opposite Chirag.", s => S8.opp(s, "Uma", "Chirag")], ["Uma sits between Bala and Chirag.", s => [s.at[(s.pos.Uma + 1) % 8], s.at[(s.pos.Uma + 7) % 8]].sort().join() === "Bala,Chirag"]],
      e: "In every valid arrangement Rita, Tara and Bala occupy the 3rd, 4th and 5th seats clockwise from Arun, and Chirag sits next to Arun on one side or the other. The seat opposite Chirag is then either Rita's or Bala's, never Uma's. The other three statements hold in the arrangements Arun, Chirag, Uma/Sima, Rita, Tara, Bala, Deep, Sima/Uma or Arun, Sima, Deep, Rita, Tara, Bala, Uma, Chirag." }
  ];
  return Q;
};
