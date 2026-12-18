const L = require("./_lib"), K = L.kin;
module.exports = function (H) {
  const Q = {};
  const cap = x => x[0].toUpperCase() + x.slice(1);
  Q.s23 = [
    { d: 2, type: "val", q: "Who is the chef?", o: ["B", "D", "E", "Cannot be determined"], val: s => s.is.chef,
      e: "E is married to a son of B, and D is that son's sister, so B has a husband and the two couples are B with her husband and E with B's son. G is B's grandchild and F is G's brother, so F and G are the children of E. That leaves A as B's husband and C as their son, the banker. The chef is a mother: B or E. B is the architect or the doctor (the architect and the doctor are a couple, and C is the banker), so the chef is E." },
    { d: 2, type: "val", q: "How is D related to F?", o: ["Aunt", "Grandmother", "Mother", "Sister"], val: s => K.pibs(s, "F").includes("D") && s.g.D === "F" ? "Aunt" : K.mother(s, "F") === "D" ? "Mother" : K.sibs(s, "F").includes("D") ? "Sister" : "Grandmother",
      e: "The family is A and B (grandparents), their children C and D, C's wife E, and C and E's children F and G. D is the sister of C, who is F's father. So D is F's aunt. This also fits the last condition: D is the teacher and F, her nephew, is the lawyer." },
    { d: 3, type: "could", q: "Which of the following could be true?",
      o: [["G is the lawyer.", s => s.prof.G === "lawyer"], ["D is the doctor.", s => s.prof.D === "doctor"], ["B is the architect.", s => s.prof.B === "architect"], ["C is the son-in-law of A.", s => K.inlawChildren(s, "A").includes("C") ]],
      e: "C is the banker and E the chef. The engineer is a child of the chef and is not F, so G is the engineer. The teacher is an aunt of the lawyer, and the only aunt is D, so D is the teacher and F the lawyer. A and B are the architect and the doctor, but nothing says which is which, so B can be the architect. C is A's son, not son-in-law." },
    { d: 3, type: "val", q: "How many women are there in the family?", o: ["3", "4", "5", "Cannot be determined"], val: s => L.count(H.s23.N, n => s.g[n] === "F"),
      e: "B (grandmother), D (sister) and E (daughter-in-law) are women; A, C and F (husband, son, brother) are men. G is called only a grandchild of B and a sibling of F, and G's profession says nothing about gender. So there are 3 or 4 women, and the number cannot be determined. The trap is to assume 'F is a brother of G' makes G a sister." }
  ];
  const N24 = H.s24.N;
  Q.s24 = [
    { d: 2, type: "val", q: "Who is the youngest member of the family?", o: ["S", "V", "W", "Cannot be determined"], val: s => s.order[7],
      e: "The couples are R–T, S–U and therefore P–Q, the grandparents. V and W are cousins, one the child of R and T and the other of S and U; V is U's niece and W is T's nephew, so V is the daughter of R and T and W the son of S and U. The youngest is someone with no child and no younger spouse: V or W. V is older than W, so W is the youngest." },
    { d: 3, type: "must", q: "Which of the following must be true?",
      o: [["S is P's daughter.", s => K.children(s, "P").includes("S")], ["V is older than S.", s => H.s24.older(s, "V", "S")], ["U is P's son-in-law.", s => K.inlawChildren(s, "P").includes("U")], ["U is the oldest of R, S, T and U.", s => ["R", "S", "T"].every(x => H.s24.older(s, "U", x))]],
      e: "Q is a grandmother of W, so one of S and U is a child of P and Q, but the conditions do not say which: U may be their son or their son-in-law. On ages, U is older than R, R is older than his wife T, and U is older than his wife S. So U is certainly the oldest of the four in the middle generation. S and V can come in either order." },
    { d: 2, type: "val", q: "If U is a brother of R, how is S related to Q?", given: s => K.sibs(s, "R").includes("U"), o: ["Daughter", "Daughter-in-law", "Niece", "Sister-in-law"], val: s => K.children(s, "Q").includes("S") ? "Daughter" : K.inlawChildren(s, "Q").includes("S") ? "Daughter-in-law" : "Other",
      e: "R is the son of P and Q. If U is R's brother, U is also their son, and S, U's wife, has married into the family. S is therefore Q's daughter-in-law. W is still Q's grandchild, through U instead of through S, so every condition is still met." },
    { d: 3, type: "agg", q: "How many members of the family are certain to be older than S?", o: ["3", "4", "5", "6"], agg: ss => N24.filter(n => ss.every(s => H.s24.older(s, n, "S"))).length,
      e: "P is the oldest and Q the second oldest. U is older than R and R is older than T, and T is older than exactly three members. Those three must be S, V and W, since P, Q, U and R are all older than T. So the order is P, Q, U, R, T, then S and V in either order, then W. P, Q, U, R and T, that is 5 members, are certainly older than S." }
  ];
  const N25 = H.s25.N;
  Q.s25 = [
    { d: 2, type: "val", q: "Which game does Naresh play?", o: ["Carrom", "Chess", "Tennis", "Cannot be determined"], val: s => cap(s.game.Naresh),
      e: "Tulsi's husband is a son of Rekha; Sudha, unmarried, is Pavan's aunt; Omkar is Mohan's grandson. So Mohan and Rekha are the grandparents, Naresh and Sudha their children, Tulsi is Naresh's wife and Omkar and Pavan are their sons. Mohan and Rekha play different games and each matches exactly one grandson, so the grandsons differ. Fitting two male chess players and one female, with Sudha unlike Naresh, forces Rekha and Naresh to play chess together with one grandson." },
    { d: 3, type: "must", q: "Which of the following must be true?",
      o: [["Mohan plays carrom.", s => s.game.Mohan === "carrom"], ["Omkar plays chess.", s => s.game.Omkar === "chess"], ["Sudha and Tulsi play the same game.", s => s.game.Sudha === s.game.Tulsi], ["Pavan plays the same game as his mother.", s => s.game.Pavan === s.game.Tulsi]],
      e: "Rekha, Naresh and one grandson play chess. Mohan plays carrom or tennis and the other grandson plays the same game as Mohan. That uses both places in Mohan's game, so Sudha and Tulsi must share the remaining game. Mohan's game and which grandson plays chess are not fixed, and neither grandson plays Tulsi's game." },
    { d: 2, type: "val", q: "If Pavan plays carrom, which game does Tulsi play?", given: s => s.game.Pavan === "carrom", o: ["Carrom", "Chess", "Tennis", "Cannot be determined"], val: s => cap(s.game.Tulsi),
      e: "One grandson plays chess (like Rekha) and the other plays Mohan's game. If Pavan plays carrom, then Omkar plays chess and Mohan plays carrom. Both carrom places are taken and the three chess players are Rekha, Naresh and Omkar, so Sudha and Tulsi play tennis." },
    { d: 3, type: "val", q: "How many members play the same game as at least one of their own parents?", o: ["1", "2", "3", "Cannot be determined"], val: s => L.count(N25, x => H.s25.sameAsParent(s, x)),
      e: "Naresh plays chess like his mother Rekha. One of Omkar and Pavan plays chess like his father Naresh. The other grandson plays Mohan's game, which is neither Naresh's (chess) nor Tulsi's. Sudha plays neither Mohan's game nor chess. So exactly 2 members match a parent in every case, although the cases differ in who the second one is." }
  ];
  return Q;
};
