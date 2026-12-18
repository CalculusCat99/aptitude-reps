const L = require("./_lib");
module.exports = function (H) {
  const Q = {};
  Q.s26 = [
    { d: 2, type: "must", q: "Which of the following people must be on the panel?", o: [["A", s => s.in.A], ["D", s => s.in.D], ["W", s => s.in.W], ["Y", s => s.in.Y]],
      e: "Exactly one of E and Z is in. If Y were out, X would be out too, so the managers would be W and Z, which cannot be chosen together, or the panel would have fewer than two managers. So Y is in every panel, which in turn needs A or B. The five possible panels are A C E W Y, B C E W Y, A D E W Y, A D E X Y and A D X Y Z, so A, D and W are each missing from at least one." },
    { d: 3, type: "must", q: "If C is chosen, which of the following must be true?", given: s => s.in.C,
      o: [["A is chosen.", s => s.in.A], ["E is chosen.", s => s.in.E], ["X is chosen.", s => s.in.X], ["Z is chosen.", s => s.in.Z]],
      e: "C needs W, and W excludes Z, so E is chosen (exactly one of E and Z). Y is always on the panel. That is C, W, E, Y plus one of A and B, which Y requires. X is out because the panel is already full without D. So E is certain, while A may be replaced by B." },
    { d: 3, type: "agg", q: "How many different panels can be formed?", o: ["4", "5", "6", "7"], agg: ss => ss.length,
      e: "Y is always in, with A or B. With B (so no A, D or X): if Z were in, W and therefore C would be out, leaving too few people, so E is in and the panel is B, E, Y plus W and C. With A: A C E W Y; and with D: A D E W Y, A D E X Y, A D X Y Z. That makes 5 panels." },
    { d: 3, type: "cannot", q: "Which of the following pairs cannot be on the panel together?",
      o: [["A and X", s => s.in.A && s.in.X], ["B and E", s => s.in.B && s.in.E], ["B and X", s => s.in.B && s.in.X], ["D and Z", s => s.in.D && s.in.Z]],
      e: "X requires D, D requires A, and A excludes B. So B and X can never be together. The other pairs all occur: A and X in A D E X Y, B and E in B C E W Y, and D and Z in A D X Y Z. Chaining the conditionals is faster than listing the panels." }
  ];
  const N27 = H.s27.N;
  Q.s27 = [
    { d: 2, type: "must", q: "Which of the following must be true?",
      o: [["M is on Gamma.", s => s.p.M === "C"], ["G is on Gamma.", s => s.p.G === "C"], ["J is on Alpha.", s => s.p.J === "A"], ["F is on Alpha.", s => s.p.F === "A"]],
      e: "F and L are together and I and K are together. Neither pair can fill Gamma: the other pair would then need M or H as its third member, and each choice ends with M on Beta while H is not on Gamma, or with H and M together. So the pairs sit on Alpha and Beta, G cannot join F and L, and if G joined I and K, Gamma would have to be H and M. Hence G is on Gamma. The five valid assignments (Alpha / Beta / Gamma) are FHL / IJK / GM, FJL / HIK / GM, FJL / IKM / GH, IJK / FHL / GM and IJK / FLM / GH." },
    { d: 2, type: "val", q: "If M is on Beta, who works on the same project as G?", given: s => s.p.M === "B", o: ["H", "J", "K", "M"], val: s => N27.find(n => n !== "G" && s.p[n] === s.p.G),
      e: "If M is on Beta, H must be on Gamma. G is always on Gamma, and Gamma takes only two people, so G's partner is H. The pairs F–L and I–K then take Alpha and Beta in some order with J and M filling the third places, M on Beta and J on Alpha." },
    { d: 3, type: "could", q: "If H is on Beta, which of the following could be true?", given: s => s.p.H === "B",
      o: [["J is on Beta.", s => s.p.J === "B"], ["M is on Beta.", s => s.p.M === "B"], ["F is on Beta.", s => s.p.F === "B"], ["K is on Gamma.", s => s.p.K === "C"]],
      e: "M on Beta would force H to Gamma, and M is never on Alpha, so M joins G on Gamma. Alpha and Beta then hold the pairs F–L and I–K plus H and J, one each. H is on Beta, so J is on Alpha. Either pair can be the one with H: H, I, K on Beta, or F, H, L on Beta. So F can be on Beta; K is never on Gamma." },
    { d: 3, type: "agg", q: "How many of the eight employees could be assigned to Alpha in at least one valid assignment?", o: ["4", "5", "6", "7"], agg: ss => N27.filter(n => ss.some(s => s.p[n] === "A")).length,
      e: "G is always on Gamma and M is never on Alpha. The five valid assignments (Alpha / Beta / Gamma) are FHL / IJK / GM, FJL / HIK / GM, FJL / IKM / GH, IJK / FHL / GM and IJK / FLM / GH. Alpha's members across these are F, H, I, J, K and L. So 6 employees can be on Alpha." }
  ];
  const C28 = H.s28.C;
  Q.s28 = [
    { d: 2, type: "must", q: "Which of the following must be true?",
      o: [["Erode is the first city.", s => s.pos.Erode === 1], ["Agra is the second city.", s => s.pos.Agra === 2], ["Faridabad is on the tour.", s => s.pos.Faridabad > 0], ["If Guwahati is on the tour, it is the last city.", s => !s.pos.Guwahati || s.pos.Guwahati === 4]],
      e: "If Faridabad is left out, Guwahati must be last. If both are on the tour with Agra, the fourth city is Erode (Dehradun would need Erode as well), and Erode is first because Agra and Faridabad cannot be and Guwahati follows Faridabad. Guwahati cannot then be third, since Agra would be last. So Guwahati is last whenever it is visited. The tour Bhopal, Cuttack, Agra, Guwahati shows the other three statements can fail." },
    { d: 3, type: "cannot", q: "Which of the following cannot be the third city of the tour?",
      o: [["Agra", s => s.tour[2] === "Agra"], ["Dehradun", s => s.tour[2] === "Dehradun"], ["Faridabad", s => s.tour[2] === "Faridabad"], ["Guwahati", s => s.tour[2] === "Guwahati"]],
      e: "Guwahati, whenever it is visited, is the last city, so it cannot be third. The others can: Erode, Dehradun, Agra, Faridabad has Agra third; Erode, Agra, Dehradun, Faridabad has Dehradun third; Erode, Agra, Faridabad, Guwahati has Faridabad third. Each of these tours satisfies every rule." },
    { d: 2, type: "must", q: "If Dehradun is on the tour, which of the following must be true?", given: s => s.pos.Dehradun > 0,
      o: [["Faridabad is on the tour.", s => s.pos.Faridabad > 0], ["Agra is the second city.", s => s.pos.Agra === 2], ["Erode is the first city.", s => s.pos.Erode === 1], ["Dehradun is visited before Agra.", s => s.pos.Dehradun < s.pos.Agra]],
      e: "Dehradun needs Erode before it, and Agra is also on the tour, so Bhopal and Cuttack (which come as a pair) do not fit. The fourth city is Faridabad or Guwahati. Neither can be first (Faridabad by rule; Guwahati would not be last), Agra is not first, and Dehradun follows Erode. So Erode is first. Erode, Agra, Dehradun, Guwahati shows the other statements can fail." },
    { d: 3, type: "agg", q: "How many different tours (choice of cities and order) satisfy all the rules?", o: ["8", "9", "10", "12"], agg: ss => ss.length,
      e: "With Bhopal and Cuttack: Bhopal, Cuttack, Agra, then Faridabad or Guwahati (2 tours; Agra cannot be last or first). Without them, the tour is Agra plus three of Dehradun, Erode, Faridabad, Guwahati, and Erode must be first. Erode, with Dehradun and Faridabad: Agra 2nd or 3rd and the other two in either order, 4 tours. With Dehradun and Guwahati (last): 2 tours. With Faridabad and Guwahati (last): 2 tours. Total 2 + 4 + 2 + 2 = 10." }
  ];
  const N29 = H.s29.N, same = H.s29.same;
  Q.s29 = [
    { d: 2, type: "must", q: "Which of the following must be true?",
      o: [["P takes sugar.", s => s.sug.P], ["S takes sugar.", s => s.sug.S], ["R orders tea.", s => s.tea.R], ["Q orders coffee.", s => !s.tea.Q]],
      e: "S and T order the same drink. If it were tea, they would be the two tea drinkers and P, Q and R would all have coffee; three different coffee orders are impossible, as there are only two. So S and T have coffee, one without sugar, and nobody else may order coffee without sugar. P and Q are not both tea, so R is one of the two tea drinkers. P, Q and S vary between the valid cases." },
    { d: 3, type: "val", q: "If R takes sugar, how many of the five order coffee with sugar?", given: s => s.sug.R, o: ["0", "1", "2", "3"], val: s => L.count(N29, n => !s.tea[n] && s.sug[n]),
      e: "If R takes sugar, P and S do not. S has coffee without sugar, so T has coffee with sugar, and P, who may not repeat S's order, has tea without sugar. Then Q has coffee (P has tea), and it must be with sugar. Sugar count: R, T and Q, which is three as required. Coffee with sugar: Q and T, so 2." },
    { d: 3, type: "cannot", q: "Which of the following cannot be true?",
      o: [["Q and S place exactly the same order.", s => same(s, "Q", "S")], ["P and T place exactly the same order.", s => same(s, "P", "T")], ["P orders tea without sugar and S takes sugar.", s => s.tea.P && !s.sug.P && s.sug.S], ["Q orders tea and T takes sugar.", s => s.tea.Q && s.sug.T]],
      e: "R has tea, and P's order differs from R's. If P has tea without sugar, R has tea with sugar, and then S may not take sugar. So that statement is impossible. The others occur: P tea with sugar, Q and S coffee with sugar, R tea and T coffee without sugar covers the first; P coffee with sugar, Q tea with sugar, R tea without, S coffee without, T coffee with sugar covers the other two." },
    { d: 3, type: "agg", q: "For how many of the five friends is the choice between tea and coffee the same in every case that satisfies the conditions?", o: ["2", "3", "4", "5"], agg: ss => N29.filter(n => new Set(ss.map(s => s.tea[n])).size === 1).length,
      e: "S and T always order coffee and R always orders tea. The second tea drinker is P or Q, and both are possible: for example P tea, Q coffee, or P coffee, Q tea, each with sugar, alongside R tea without sugar, S coffee with sugar and T coffee without. So the drink is fixed for exactly 3 friends." }
  ];
  return Q;
};
