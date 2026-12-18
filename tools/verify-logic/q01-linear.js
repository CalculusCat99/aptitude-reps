const L = require("./_lib");
module.exports = function (H) {
  const Q = {};
  Q.s01 = [
    { d: 2, type: "val", q: "Who sits facing S?", o: ["A", "B", "C", "E"], val: s => s.r1[s.x.S],
      e: "Row 1 faces south, so its right is the west. D is three seats west of B, so D is in the 1st or 2nd seat from the west. S sits one seat east of the seat opposite D. P must face E, and Q and T are three seats apart, which leaves only two full arrangements (west to east): C D A E B over R Q S P T, and D A E B C over Q S P T R. In both, A faces S." },
    { d: 3, type: "must", q: "Which of the following must be true?",
      o: [["Q sits at an end of Row 2.", s => s.x.Q % 4 === 0], ["E sits in the middle of Row 1.", s => s.x.E === 2], ["R faces C.", s => s.x.R === s.x.C], ["B sits at an end of Row 1.", s => s.x.B % 4 === 0]],
      e: "Two arrangements fit (west to east): C D A E B facing R Q S P T, and D A E B C facing Q S P T R. C is at an end of Row 1 in both, and R is at the same end of Row 2, so R always faces C. Each of the other statements holds in only one of the two arrangements." },
    { d: 3, type: "val", q: "If B sits at an end of Row 1, who sits at the left end of Row 2?", given: s => s.x.B % 4 === 0, o: ["Q", "R", "S", "T"], val: s => s.r2[0],
      e: "With B at an end, D is in the 2nd seat from the west, S is opposite the 3rd seat and P is opposite the 4th, facing E. Q and T, three seats apart, take the 2nd and 5th seats, so R takes the 1st. Row 2 faces north, so its left end is the west end, where R sits. (C cannot be next to E, so C faces R and A faces S; A must face a neighbour of Q, so Q is 2nd.)" },
    { d: 3, type: "cannot", q: "Which of the following cannot be true?",
      o: [["A sits in the middle of Row 1.", s => s.x.A === 2], ["C and D are neighbours.", s => Math.abs(s.x.C - s.x.D) === 1], ["S sits in the middle of Row 2.", s => s.x.S === 2], ["E sits at an end of Row 1.", s => s.x.E % 4 === 0]],
      e: "E faces P, and P never sits at an end, so E cannot sit at an end either. The other three statements are all true in the arrangement C D A E B facing R Q S P T (west to east), which satisfies every condition." }
  ];
  const who = (s, k) => Object.keys(s.fl).find(n => s.fl[n] === k);
  Q.s02 = [
    { d: 2, type: "val", q: "Who is the lawyer?", o: ["Divya", "Eshan", "Farah", "Cannot be determined"], val: s => Object.keys(s.job).find(n => s.job[n] === "lawyer"),
      e: "Bina is above Chetan, who is directly above the lawyer, and Eshan is next to Bina. Divya is on floor 3 or 5 with Farah below her. Testing the doctor on floor 2 or 4 (pilot on 4 or 6) against these leaves only arrangements with Farah on floor 1, Chetan on 2, Bina on 4 and Amit on 6, with Divya and Eshan on floors 3 and 5 in either order. The lawyer is directly below Chetan, so it is Farah." },
    { d: 2, type: "val", q: "On which floor does the chef live?", o: ["Floor 1", "Floor 3", "Floor 5", "Cannot be determined"], val: s => "Floor " + s.jf.chef,
      e: "Every valid arrangement has Farah (lawyer) on 1, Chetan on 2, Bina on 4 and Amit on 6. The chef is three floors from Amit, so the chef is on floor 3. Who it is (Divya or Eshan) is not fixed, but the floor is." },
    { d: 3, type: "val", q: "If Bina is the pilot, who lives on the floor immediately below the teacher?", given: s => s.job.Bina === "pilot", o: ["Bina", "Chetan", "Divya", "Eshan"], val: s => who(s, s.jf.teacher - 1),
      e: "Bina is on floor 4. If she is the pilot, the doctor is two floors below, on floor 2 (Chetan). Farah on 1 is the lawyer and the chef is on 3, so the teacher and the banker take floors 5 and 6, with the teacher lower, on floor 5. The person just below floor 5 is Bina." },
    { d: 3, type: "could", q: "Which of the following could be true?",
      o: [["Divya is the doctor.", s => s.job.Divya === "doctor"], ["Eshan lives immediately above the pilot.", s => s.fl.Eshan === s.jf.pilot + 1], ["The banker lives on floor 4.", s => s.jf.banker === 4], ["Chetan is the chef.", s => s.job.Chetan === "chef"]],
      e: "The doctor is on an even floor, 2 or 4, so the doctor is Chetan or Bina, never Divya. The chef is on floor 3 and Chetan is on 2. Floor 4 (Bina) holds the doctor or the pilot, never the banker. If Bina on floor 4 is the pilot and Eshan is on floor 5 (as the teacher), Eshan lives immediately above the pilot, so that statement can be true." }
  ];
  const left = H.s03.left;
  Q.s03 = [
    { d: 2, type: "val", q: "Who sits in the middle seat of the row?", o: ["A", "D", "G", "Cannot be determined"], val: s => s.at[4],
      e: "G is three seats from B, and A needs a neighbour on each side facing the same way, opposite to A. Fitting the F–D pair (two apart, opposite directions) and the adjacent E–C pair around them, with G away from the ends and exactly three south-facers, forces G in seat 3, A in seat 4 and B in seat 6. C and E share seats 1 and 2, and D and F share seats 5 and 7. So A is in the middle." },
    { d: 2, type: "must", q: "Which of the following must be true?",
      o: [["C faces north.", s => s.face.C === "N"], ["A faces south.", s => s.face.A === "S"], ["D faces north.", s => s.face.D === "N"], ["E sits at the west end.", s => s.pos.E === 1]],
      e: "In every valid arrangement the seats from west to east are: C/E, E/C, G, A, D/F, B, F/D. G and B face north and A, between G and the person in seat 5, faces south. The person in seat 1 faces north and the one in seat 2 faces south, whoever they are, and the same goes for seats 5 (north) and 7 (south). So only 'A faces south' is certain." },
    { d: 3, type: "val", q: "If D faces south, who sits third to the right of D?", given: s => s.face.D === "S", o: ["A", "B", "F", "G"], val: s => s.at[left(s, "D", -3)],
      e: "Seats 5 and 7 hold D and F; the one in seat 5 faces north and the one in seat 7 faces south. If D faces south, D is in seat 7 at the east end. A south-facer's right is the west, so the third person to D's right is in seat 4, which is A." },
    { d: 3, type: "must", q: "Which of the following pairs must face the same direction?",
      o: [["A and C", s => s.face.A === s.face.C], ["C and D", s => s.face.C === s.face.D], ["E and F", s => s.face.E === s.face.F], ["B and G", s => s.face.B === s.face.G]],
      e: "B faces north in every arrangement: G is third to B's left, in seat 3, with B in seat 6. G, A's neighbour in seat 3, also faces north, while A faces south. C, D, E and F each face north in some arrangements and south in others, depending on which seat of their pair they take. Only B and G are certain to match." }
  ];
  Q.s04 = [
    { d: 2, type: "must", q: "Which of the following must be true?",
      o: [["L sits at an end of the row.", s => s.pos.L % 7 === 1], ["Chair 4 is vacant.", s => !s.at[4]], ["K sits to the immediate right of a vacant chair.", s => !s.at[s.pos.K - 1]], ["M sits at an end of the row.", s => s.pos.M % 7 === 1]],
      e: "The four valid rows are N M J _ K P _ L, N M P _ K J _ L, M J _ K P _ L N and M P _ K J _ L N. M's neighbours are occupied, so the vacant chair that must lie between J and P falls two places right of M, and K, three places right of M, sits just after it. The other statements each fail in at least one row." },
    { d: 3, type: "val", q: "If chair 3 is vacant and J sits somewhere to the left of P, how many people sit to the right of P?", given: s => !s.at[3] && s.pos.J < s.pos.P, o: ["1", "2", "3", "4"], val: s => Object.keys(s.pos).filter(n => s.pos[n] > s.pos.P).length,
      e: "Chair 3 vacant means M is in chair 1 (M's neighbours are occupied and K is three chairs to M's right, in chair 4). J and P are three chairs apart with one vacant chair between, so they take chairs 2 and 5; J is on the left, so P is in chair 5. The second vacant chair is 6, and L and N take 7 and 8. Two people sit to the right of P." },
    { d: 3, type: "cannot", q: "Which of the following cannot be true?",
      o: [["L sits in chair 8.", s => s.pos.L === 8], ["J sits in chair 2.", s => s.pos.J === 2], ["Both chairs next to P are occupied.", s => s.at[s.pos.P - 1] && s.at[s.pos.P + 1]], ["M and N are neighbours.", s => Math.abs(s.pos.M - s.pos.N) === 1]],
      e: "The valid rows are N M J _ K P _ L, N M P _ K J _ L, M J _ K P _ L N and M P _ K J _ L N. In each, J and P sit on either side of the block 'vacant chair, K', and each of them is next to a vacant chair. So P always has a vacant chair beside it. The other three statements each hold in one of these rows." },
    { d: 2, type: "val", q: "How many chairs lie between the two vacant chairs?", o: ["1", "2", "3", "Cannot be determined"], val: s => s.vac[1] - s.vac[0] - 1,
      e: "The vacant chairs are 4 and 7 (when N is in chair 1) or 3 and 6 (when N is in chair 8). Either way exactly two chairs, holding K and one of J and P, lie between them. The positions of the vacant chairs are not fixed, but the gap is." }
  ];
  return Q;
};
