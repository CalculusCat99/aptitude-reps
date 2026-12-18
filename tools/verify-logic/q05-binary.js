const L = require("./_lib");
module.exports = function (H) {
  const Q = {};
  Q.s16 = [
    { d: 2, type: "val", q: "Who always tells the truth?", o: ["Ravi", "Sunil", "Tejas", "Cannot be determined"], val: s => Object.keys(s.type).find(n => s.type[n] === "truth-teller"),
      e: "If Ravi were truthful, Sunil's first and third statements would be false, and then neither choice for Sunil leaves Tejas a consistent pattern. If Sunil were truthful, Sunil is the engineer (Ravi lawyer, Tejas doctor), so Tejas's first statement is true and Tejas cannot be the liar, while Ravi (false, true, false) is the alternator: no liar. So Tejas is truthful: Sunil is the engineer, Ravi the youngest, and Tejas the doctor." },
    { d: 3, type: "val", q: "What is the profession of the person who alternates between true and false statements?", o: ["Doctor", "Engineer", "Lawyer", "Cannot be determined"], val: s => { const n = Object.keys(s.type).find(n => s.type[n] === "alternator"); return s.prof[n][0].toUpperCase() + s.prof[n].slice(1); },
      e: "Tejas is the truth-teller, so Sunil is the engineer, Ravi is the youngest and Tejas is not the lawyer: Tejas is the doctor and Ravi the lawyer. Sunil's first and third statements (Ravi is the lawyer, Tejas is the doctor) are true, so Sunil is the alternator with a false middle statement, and Ravi is the liar. The alternator is the engineer." },
    { d: 3, type: "val", q: "How many of the nine statements are true?", o: ["3", "4", "5", "6"], val: s => L.sum(Object.values(H.s16.ST).map(fs => L.count(fs, f => f(s)))),
      e: "Tejas is truthful (3 true statements). Sunil, the engineer, alternates true, false, true (2 true statements): he is not the oldest. Ravi, the lawyer, is the liar (0 true): in particular Sunil is not older than Tejas, so Tejas is the oldest. Total 3 + 2 + 0 = 5." },
    { d: 3, type: "must", q: "Which of the following must be true?",
      o: [["The doctor is younger than the engineer.", s => s.age[s.is.doctor] > s.age[s.is.engineer]], ["The lawyer always tells the truth.", s => s.type[s.is.lawyer] === "truth-teller"], ["The liar is the youngest of the three.", s => s.age[Object.keys(s.type).find(n => s.type[n] === "liar")] === 3], ["Sunil is the oldest of the three.", s => s.age.Sunil === 1]],
      e: "The only consistent case is: Tejas, doctor, truth-teller, oldest; Sunil, engineer, alternator, second; Ravi, lawyer, liar, youngest. Ravi's false second statement makes Tejas older than Sunil, and Tejas's true second statement makes Ravi the youngest. So the liar is the youngest. The doctor is the oldest, and the lawyer is the liar." }
  ];
  Q.s17 = [
    { d: 2, type: "val", q: "Who won the race?", o: ["Bimal", "Charu", "Deepak", "Cannot be determined"], val: s => s.by[1],
      e: "Suppose Charu was first. Then Anil was not third, Deepak's first statement is false so Esha was second, Esha's second statement is false so Anil was fourth, and Charu's first is false so Bimal was third. But then both of Bimal's statements are false. So Charu was not first and Anil was third. Esha's first statement is then false, so Deepak was first." },
    { d: 3, type: "val", q: "How many of the five made a true first statement?", o: ["1", "2", "3", "4"], val: s => L.count(H.s17.ST, fs => fs[0](s)),
      e: "The order is Deepak, Charu, Anil, Bimal, Esha. First statements: Anil's (Charu first) is false, Bimal's (Deepak second) is false, Charu's (Esha last) is true, Deepak's (ahead of Charu) is true, Esha's (Anil fourth) is false. So 2 people, Charu and Deepak, made a true first statement." },
    { d: 2, type: "val", q: "Who finished immediately ahead of Bimal?", o: ["Anil", "Charu", "Deepak", "Esha"], val: s => s.by[s.r.Bimal - 1],
      e: "Anil was third and Deepak first. Deepak's first statement is true, so his second is false: Esha was not second. Charu's 'Bimal was third' is false, so Esha was last. That leaves Charu and Bimal for 2nd and 4th. Bimal's 'Deepak was second' is false, so Anil finished ahead of Bimal: Bimal was 4th, right behind Anil." },
    { d: 3, type: "must", drop: [5], q: "Suppose Esha's two statements are struck off the record, so that nothing is known about them. Which of the following can still be concluded with certainty?",
      o: [["Deepak won the race.", s => s.r.Deepak === 1], ["Charu finished second.", s => s.r.Charu === 2], ["Anil finished third.", s => s.r.Anil === 3], ["Bimal finished fourth.", s => s.r.Bimal === 4]],
      e: "The argument that Charu was not first used Esha's statements, so redo it. If Charu was first, Esha was second (Deepak) and Bimal third (Charu), and Bimal needs Deepak second or Anil ahead of him: both fail. So Anil was third in any case, and Esha was last. Without Esha's statements two orders fit: Deepak, Charu, Anil, Bimal, Esha and Bimal, Deepak, Anil, Charu, Esha. Only Anil's third place is common to both among the options." }
  ];
  const lies = (s, n) => s.liars.includes(n);
  Q.s18 = [
    { d: 2, type: "val", q: "Who broke the printer, and on which day?", o: ["Harsh, on Tuesday", "Imran, on Wednesday", "Jai, on Wednesday", "Gaurav, on Monday"], val: s => s.who + ", on " + s.day,
      e: "If Gaurav is truthful, Harsh broke it on Tuesday, so Harsh's first statement is false but his second (not Monday) is true: impossible. So Gaurav lies and Harsh did not break it. If Harsh lied too, he would have broken it. So Harsh is truthful: not Monday, and not Tuesday (Gaurav's second statement is false), so Wednesday. Imran's second statement is true, so he is truthful and the culprit is neither Gaurav nor Imran: it is Jai." },
    { d: 2, type: "val", q: "Who are the two liars?", o: ["Gaurav and Imran", "Gaurav and Jai", "Harsh and Jai", "Imran and Jai"], val: s => s.liars.join(" and "),
      e: "Gaurav cannot be truthful (Harsh would then have one true and one false statement), and if both Gaurav and Harsh lied, Harsh would be the culprit, making Gaurav's first statement true. So Harsh is truthful and the day is Wednesday. That makes Imran's second statement true, so Imran is truthful. The second liar is Jai, who indeed broke the printer and falsely calls Imran a liar." },
    { d: 3, type: "must", drop: [3], q: "Suppose Imran's two statements are struck off the record, so that nothing is known about what he said. Which of the following can still be concluded with certainty?",
      o: [["Jai broke the printer.", s => s.who === "Jai"], ["Imran always tells the truth.", s => !lies(s, "Imran")], ["Jai is one of the two liars.", s => lies(s, "Jai")], ["The printer was broken on Wednesday.", s => s.day === "Wednesday"]],
      e: "Gaurav's and Harsh's statements alone show that Gaurav lies, Harsh is truthful and the day is Wednesday. The second liar is Imran or Jai. If it is Jai, Jai broke it. If it is Imran, Jai is truthful, so Jai did not break it and neither did Harsh: the culprit is Gaurav or Imran. So only the day is certain." },
    { d: 3, type: "must", q: "Which of the following statements could Jai also have made, in keeping with his nature?",
      o: [["'Gaurav always lies.'", s => lies(s, "Jai") !== lies(s, "Gaurav")], ["'Harsh is one of the two liars.'", s => lies(s, "Jai") !== lies(s, "Harsh")], ["'The printer was not broken on Tuesday.'", s => lies(s, "Jai") !== (s.day !== "Tuesday")], ["'Imran did not break the printer.'", s => lies(s, "Jai") !== (s.who !== "Imran")]],
      e: "Jai is a liar: he broke the printer on Wednesday, and the other liar is Gaurav. A liar can make only false statements. 'Gaurav always lies', 'not on Tuesday' and 'Imran did not break it' are all true, so Jai could not say them. 'Harsh is one of the two liars' is false, so Jai could have said it." }
  ];
  return Q;
};
