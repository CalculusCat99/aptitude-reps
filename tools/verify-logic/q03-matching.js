const L = require("./_lib");
module.exports = function (H) {
  const Q = {};
  Q.s09 = [
    { d: 2, type: "val", q: "Who works in Marketing?", o: ["Chitra", "Dinesh", "Ela", "Cannot be determined"], val: s => s.byDep.Marketing,
      e: "Ela has twice the experience of the IT person, so Ela has 4 or 8 years. Asha is below Chitra and the Delhi person, and the 10-year person is not in Finance. Working through the cases with 'Sales below Finance' leaves three tables, and in all of them Chitra is in Marketing, from Kolkata, with 10 years, and Ela is in Finance, from Delhi, with 8 years. Bhanu, Asha and Dinesh share HR, IT and Sales." },
    { d: 2, type: "val", q: "How many years of experience does the person from Pune have?", o: ["4 years", "6 years", "8 years", "Cannot be determined"], val: s => s.yr[s.byCity.Pune] + " years",
      e: "Chitra (10 years) is from Kolkata, Ela (8 years) is from Delhi and Bhanu is from Mumbai. The Pune person has 4 years more than the HR person, so Pune is 6 with HR at 2 (Pune at 8 or 10 is taken by Ela and Chitra, who are not from Pune). The Pune person is Asha or Dinesh, but the experience is 6 years either way." },
    { d: 3, type: "must", q: "If Dinesh comes from Chennai, which of the following must be true?", given: s => s.city.Dinesh === "Chennai",
      o: [["Bhanu works in HR.", s => s.dep.Bhanu === "HR"], ["Dinesh has 4 years of experience.", s => s.yr.Dinesh === 4], ["Asha works in Sales.", s => s.dep.Asha === "Sales"], ["Bhanu has 2 years of experience.", s => s.yr.Bhanu === 2]],
      e: "Chitra is from Kolkata, Ela from Delhi and Bhanu from Mumbai, so if Dinesh is from Chennai, Asha is from Pune with 6 years. Ela is in Finance and Chitra in Marketing, and Asha is not in IT. The HR person has 2 years, so Asha (6 years) is not in HR either: she is in Sales. Bhanu and Dinesh can still take HR (2 years) and IT (4 years) either way round." },
    { d: 3, type: "val", q: "If Bhanu has more experience than Dinesh, in which department does Dinesh work?", given: s => s.yr.Bhanu > s.yr.Dinesh, o: ["Finance", "HR", "IT", "Sales"], val: s => s.dep.Dinesh,
      e: "Chitra has 10 years and Ela 8, so Asha, Bhanu and Dinesh have 2, 4 and 6. Ela (8) has twice the IT person's experience, so the IT person has 4; the HR person has 2 and the Pune person 6. Bhanu is from Mumbai, so he has 2 or 4; to beat Dinesh he must have 4 (IT) and Dinesh 2. The 2-year person is in HR, so Dinesh works in HR." }
  ];
  const T10 = H.s10, cap = x => x;
  Q.s10 = [
    { d: 2, type: "val", q: "Who speaks on Tuesday afternoon?", o: ["Farhan", "Hemant", "Kunal", "Cannot be determined"], val: s => s.at[3],
      e: "AI and Design share a day with Design in the afternoon, and Biotech is in another afternoon. Farhan speaks in a morning with Finance in the afternoon of the same day. Hemant's afternoon must come before Indu's day, and Jaya is on Monday. Fitting these leaves AI and Design on Wednesday (given by Gita and Indu in some order), Jaya on Monday afternoon and Hemant on Tuesday afternoon, with Farhan and Kunal taking the Monday and Tuesday mornings in some order." },
    { d: 2, type: "must", q: "Which of the following must be true?",
      o: [["Jaya speaks on Finance.", s => s.top.Jaya === "Finance"], ["Kunal speaks on Tuesday.", s => T10.day(s.sl.Kunal) === 1], ["Indu speaks on Design.", s => s.top.Indu === "Design"], ["The Energy talk is on Monday morning.", s => s.ts.Energy === 0]],
      e: "The three afternoons hold Finance (right after Farhan's morning talk), Biotech and Design, so AI is in the morning before Design, and that day turns out to be Wednesday, with Gita and Indu as its speakers. Gita speaks the day after Climate, so Climate is on Tuesday morning. Energy is the only topic left for Monday morning. Whether Farhan or Kunal gives it, and whether Jaya has Finance or Biotech, is not fixed." },
    { d: 2, type: "val", q: "If Farhan speaks on Climate, what is Hemant's topic?", given: s => s.top.Farhan === "Climate", o: ["Biotech", "Design", "Energy", "Finance"], val: s => s.top.Hemant,
      e: "Climate is on Tuesday morning, so Farhan speaks then. Finance is the very next talk after Farhan's, which is Tuesday afternoon. Hemant is the Tuesday afternoon speaker, so his topic is Finance. Kunal then has Energy on Monday morning and Jaya has Biotech on Monday afternoon." },
    { d: 3, type: "could", q: "If Jaya's topic is Finance, which of the following could be true?", given: s => s.top.Jaya === "Finance",
      o: [["Kunal speaks on Monday.", s => T10.day(s.sl.Kunal) === 0], ["Gita gives the very next talk after Hemant's.", s => s.sl.Gita === s.sl.Hemant + 1], ["Farhan speaks on Climate.", s => s.top.Farhan === "Climate"], ["Hemant speaks on Energy.", s => s.top.Hemant === "Energy"]],
      e: "Jaya speaks on Monday afternoon, so if her topic is Finance, Farhan gives the talk just before it, Energy on Monday morning. Kunal then has Climate on Tuesday morning and Hemant has Biotech on Tuesday afternoon. Gita and Indu share Wednesday in either order, so Gita can be the Wednesday morning speaker, right after Hemant." }
  ];
  Q.s11 = [
    { d: 2, type: "val", q: "Who is Sahil's teammate?", o: ["Qadir", "Tanvi", "Urvi", "Cannot be determined"], val: s => s.mate.Sahil,
      e: "Pranav and Qadir share a language, Rhea and Tanvi share one, and Sahil codes in R, so Urvi is the other R coder, Pranav and Qadir have Java (Rhea's teammate is a Java coder), and Rhea and Tanvi have Python. Rhea's teammate is Pranav or Qadir. Of the other four, Sahil cannot team up with Urvi (same language), and if he took the remaining Java coder, Urvi and Tanvi would be left as a team, which is not allowed. So Sahil is with Tanvi. They are in Gamma: in Beta their ranks would be consecutive, but the place just above Tanvi belongs to Urvi." },
    { d: 2, type: "val", q: "In which language does Urvi code?", o: ["Java", "Python", "R", "Cannot be determined"], val: s => s.lang.Urvi,
      e: "The six split into three same-language pairs: Pranav–Qadir, Rhea–Tanvi, and therefore Sahil–Urvi. Sahil codes in R, so Urvi does too. Rhea's teammate codes in Java and cannot be Tanvi (same language as Rhea), Sahil or Urvi (R), so it is Pranav or Qadir, which makes Java their language and Python that of Rhea and Tanvi." },
    { d: 3, type: "val", q: "If Qadir is ranked 3, who is ranked 2?", given: s => s.rank.Qadir === 3, o: ["Pranav", "Sahil", "Urvi", "Cannot be determined"], val: s => s.byRank[2],
      e: "Rank 1 is a Python coder outside Gamma. Tanvi is in Gamma with Sahil, so rank 1 is Rhea. Sahil ranks above Tanvi, Urvi is immediately above Tanvi, and Qadir is above Pranav. With Qadir 3rd, rank 2 is not Pranav (below Qadir) or Tanvi (below Urvi and Sahil). If Urvi were 2nd, Tanvi would be 3rd, which is taken. So Sahil is 2nd." },
    { d: 3, type: "could", q: "Which of the following could be true?",
      o: [["Pranav is ranked 5.", s => s.rank.Pranav === 5], ["Urvi is in Gamma.", s => s.team.Urvi === "Gamma"], ["Sahil is ranked 4.", s => s.rank.Sahil === 4], ["Qadir and Urvi are teammates.", s => s.mate.Qadir === "Urvi"]],
      e: "Three complete solutions exist. Alpha is Rhea (rank 1) with Pranav or Qadir, Beta is Urvi with the other Java coder, and Gamma is Sahil with Tanvi. The rank orders are Rhea, Sahil, Qadir, Urvi, Tanvi, Pranav (Qadir and Urvi in Beta); Rhea, Qadir, Sahil, Pranav, Urvi, Tanvi; and Rhea, Sahil, Qadir, Pranav, Urvi, Tanvi (Pranav and Urvi in Beta in these two). Pranav is 4th or 6th, Sahil 2nd or 3rd, and Urvi is always in Beta." }
  ];
  const T12 = H.s12, DN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  Q.s12 = [
    { d: 2, type: "val", q: "On which two evenings is Bose on duty?", o: ["Monday and Wednesday", "Monday and Thursday", "Tuesday and Thursday", "Cannot be determined"], val: s => s.days.Bose.map(d => DN[d]).join(" and "),
      e: "Desai's duties are Monday and Thursday or Tuesday and Friday. Elias starts after Bose, and nobody works consecutive evenings, so each doctor's pair of days is one of Mon–Wed, Mon–Thu, Mon–Fri, Tue–Thu, Tue–Fri, Wed–Fri. With two doctors every evening and Anand on Monday, the only patterns that fit give Bose Tuesday and Thursday and Elias Wednesday and Friday in all three valid rosters." },
    { d: 3, type: "must", q: "Which of the following must be true?",
      o: [["Anand is on duty on Wednesday.", s => s.days.Anand.includes(2)], ["Chopra and Elias are on duty together on one evening.", s => T12.tog(s, "Chopra", "Elias")], ["Elias is on duty on Wednesday.", s => s.days.Elias.includes(2)], ["Desai is on duty on Tuesday.", s => s.days.Desai.includes(1)]],
      e: "The three valid rosters (Monday to Friday) are: Anand+Chopra, Bose+Desai, Anand+Elias, Bose+Chopra, Desai+Elias; Anand+Chopra, Bose+Desai, Chopra+Elias, Anand+Bose, Desai+Elias; and Anand+Desai, Bose+Chopra, Anand+Elias, Bose+Desai, Chopra+Elias. Elias is on duty on Wednesday and Friday in each of them. Every other statement fails in at least one roster." },
    { d: 2, type: "val", q: "If Anand and Bose are on duty together on one evening, who is on duty with Elias on Wednesday?", given: s => T12.tog(s, "Anand", "Bose"), o: ["Anand", "Bose", "Chopra", "Desai"], val: s => s.on[2].find(n => n !== "Elias"),
      e: "Bose is on duty on Tuesday and Thursday, and Anand is on duty on Monday, so they can meet only on Thursday. Anand's days are then Monday and Thursday. Elias has Wednesday and Friday. Desai's duties are three days apart (Monday and Thursday, or Tuesday and Friday), so he is never on duty on Wednesday. Anand and Bose are not free on Wednesday either, so Elias's Wednesday partner is Chopra." },
    { d: 3, type: "val", q: "With how many different doctors does Bose share a duty during the week?", o: ["1", "2", "3", "Cannot be determined"], val: s => new Set(s.on.filter(p => p.includes("Bose")).map(p => p.find(n => n !== "Bose"))).size,
      e: "Bose works on Tuesday and Thursday. In the three valid rosters his partners are Desai and Chopra, Desai and Anand, or Chopra and Desai. They are two different doctors every time, so the number is 2 even though the roster itself is not fixed." }
  ];
  return Q;
};
