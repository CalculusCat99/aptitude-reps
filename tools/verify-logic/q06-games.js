const L = require("./_lib");
module.exports = function (H) {
  const Q = {};
  const r = (s, a, b) => s.res[a + "-" + b];
  Q.s19 = [
    { d: 2, type: "val", q: "How many points did Blazers finish with?", o: ["3", "4", "5", "Cannot be determined"], val: s => s.pts.Blazers,
      e: "Dynamos scored one goal and won nothing, so they have at most one draw (1-1) and at least two defeats. Cobras scored only 2 goals and conceded 3. Checking how Arrows' 6-2, Blazers' 4-3 and Cobras' 2-3 can be split without a 0-0 leaves three sets of results, and in each of them Blazers and Cobras have one win, one draw and one defeat: 4 points each." },
    { d: 3, type: "must", q: "Which of the following must be true?",
      o: [["Cobras beat Dynamos.", s => r(s, "Cobras", "Dynamos")[0] > r(s, "Cobras", "Dynamos")[1]], ["Arrows beat Blazers.", s => r(s, "Arrows", "Blazers")[0] > r(s, "Arrows", "Blazers")[1]], ["Arrows beat Dynamos.", s => r(s, "Arrows", "Dynamos")[0] > r(s, "Arrows", "Dynamos")[1]], ["Dynamos scored against Blazers.", s => r(s, "Dynamos", "Blazers")[0] > 0]],
      e: "Three sets of results fit. (1) Arrows 2-1 Blazers, 1-1 Cobras, 3-0 Dynamos; Blazers 2-0 Cobras, 1-1 Dynamos; Cobras 1-0 Dynamos. (2) Arrows 2-1 Blazers, 2-0 Cobras, 2-1 Dynamos; Blazers 1-1 Cobras, 2-0 Dynamos; Cobras 1-0 Dynamos. (3) Arrows 2-2 Blazers, 2-0 Cobras, 2-0 Dynamos; Cobras 1-0 Blazers; Blazers 2-0 Dynamos; Cobras 1-1 Dynamos. Arrows beat Dynamos in all three; each other statement fails in at least one." },
    { d: 3, type: "val", q: "If Dynamos lost all three of their matches, what was the result of the match between Blazers and Cobras?", given: s => s.l.Dynamos === 3,
      o: ["Blazers won 2-0", "A 1-1 draw", "Cobras won 1-0", "Blazers won 2-1"], val: s => { const x = r(s, "Blazers", "Cobras"); return x[0] === x[1] ? "A " + x[0] + "-" + x[1] + " draw" : x[0] > x[1] ? "Blazers won " + x[0] + "-" + x[1] : "Cobras won " + x[1] + "-" + x[0]; },
      e: "Dynamos' only goal then came in a defeat, and they conceded 5 in all. Of the three possible sets of results only one has Dynamos losing all three: Arrows 2-1, Blazers 2-0 and Cobras 1-0 against Dynamos. Arrows then need 4-1 from Blazers and Cobras (2-1 and 2-0), which leaves Blazers 1-1 Cobras, giving both teams 4 points." },
    { d: 3, type: "val", q: "If Arrows finished with 7 points, how many of the six matches were drawn?", given: s => s.pts.Arrows === 7, o: ["1", "2", "3", "Cannot be determined"], val: s => L.sum(H.s19.T.map(t => s.d[t])) / 2,
      e: "Arrows did not lose, so 7 points means two wins and a draw. Two sets of results fit: Arrows drew 1-1 with Cobras (and Blazers drew 1-1 with Dynamos), or Arrows drew 2-2 with Blazers (and Cobras drew 1-1 with Dynamos). The results differ but each case has exactly 2 draws. Dynamos' single point comes from the second draw in both." }
  ];
  Q.s20 = [
    { d: 2, type: "val", q: "Who beat seed 1?", o: ["Seed 4", "Seed 5", "Seed 12", "Seed 13"], val: s => "Seed " + s.lostTo[1],
      e: "Seed 1 lost in the semi-finals, to the winner of the fourth quarter-final. That quarter-final is between the winners of matches 4 (seeds 4 and 13) and 5 (seeds 5 and 12). Seed 12 won exactly one match, so 12 beat 5 and then lost. A two-digit seed did not reach the semi-finals, so 12's conqueror was seed 4, who then beat seed 1 and reached the final." },
    { d: 3, type: "must", q: "Which of the following must be true?",
      o: [["Seed 3 lost in the quarter-finals.", s => s.lostIn[3] === 1], ["Seed 8 lost in round 1.", s => s.lostIn[8] === 0], ["Seed 6 won the tournament.", s => s.ch === 6], ["Seed 2 reached the semi-finals.", s => s.lostIn[2] >= 2]],
      e: "Seeds 1 and 4 won their quarter-finals without an upset, so the one quarter-final upset was 7 beating 2 or 6 beating 3, and the champion (an even seed who beat 4) is seed 2 or seed 6. Counting round 1: 12 beat 5 is one upset, and the cases show the other two always include 9 beating 8, with the third being 10 over 7, 14 over 3 or 15 over 2. So seed 8 always lost in round 1; the other statements hold only in some cases." },
    { d: 3, type: "val", q: "If seed 2 won the tournament, whom did seed 2 beat in the quarter-finals?", given: s => s.ch === 2, o: ["Seed 6", "Seed 7", "Seed 10", "Seed 15"], val: s => { const m = s.met.find(x => x[2] === 1 && (x[0] === 2 || x[1] === 2)); return "Seed " + (m[0] + m[1] - 2); },
      e: "Seed 2's quarter-final opponent is the winner of match 7, seed 7 or seed 10. If seed 2 won it, that quarter-final was not an upset, so the single quarter-final upset was seed 6 beating seed 3. Round 1 then had no upset in matches 2, 3 and 6, and matches 1 and 4 went to seeds 1 and 4, so the three upsets were 12 over 5, 9 over 8 and 10 over 7. Seed 2 beat seed 10." },
    { d: 3, type: "cannot", q: "Which of the following cannot be true?",
      o: [["Seed 7 reached the semi-finals.", s => s.qf.includes(7)], ["Seed 6 beat seed 2.", s => s.lostTo[2] === 6], ["Seed 3 lost in round 1.", s => s.lostIn[3] === 0], ["Seeds 2 and 7 both lost in round 1.", s => s.lostIn[2] === 0 && s.lostIn[7] === 0]],
      e: "Round 1 had exactly three upsets, and two of them are always 12 over 5 and 9 over 8, so matches 2 and 7 cannot both be upsets. (If both 15 and 10 had won, their quarter-final would also send a two-digit seed to the semi-finals.) The other three statements each occur in a valid draw: for example 14 beats 3, then 7 beats 2 and 6 beats 14, 6 beats 7 and 6 beats 4 in the final." }
  ];
  const T21 = H.s21.T;
  Q.s21 = [
    { d: 2, type: "val", q: "How many points did Kings finish with?", o: ["9", "10", "11", "Cannot be determined"], val: s => s.pts.Kings,
      e: "With 3 draws the ten matches gave 7 × 3 + 3 × 2 = 27 points. Kings, unbeaten with a win over Mavericks, have 6, 8, 10 or 12 points; 12 would mean no draw for the leader, and then the other totals cannot fit the remaining conditions. The only totals that work are 10, 7, 5 and then 4, 1 or 3, 2. Kings finished with 10 (three wins and a draw)." },
    { d: 3, type: "must", q: "Which of the following must be true?",
      o: [["Lions beat Mavericks.", s => s.res.LionsMavericks === "W"], ["Kings drew with Orcas.", s => s.res.KingsOrcas === "D"], ["Ninjas finished with 4 points.", s => s.pts.Ninjas === 4], ["Ninjas beat Orcas.", s => s.res.NinjasOrcas === "W"]],
      e: "The totals are Kings 10, Lions 7, Mavericks 5, and Ninjas and Orcas either 4 and 1 or 3 and 2. Ninjas have exactly one win in every case. Lions beat Ninjas in every case, Kings did not lose to them, and Mavericks either drew with or beat Ninjas, so Ninjas' win was over Orcas. Lions never beat Mavericks (a draw, or a Mavericks win), and the other two statements hold only in some cases." },
    { d: 3, type: "val", q: "If Orcas finished with 2 points, which two teams drew with Orcas?", given: s => s.pts.Orcas === 2, o: ["Kings and Mavericks", "Kings and Ninjas", "Lions and Mavericks", "Mavericks and Ninjas"], val: s => T21.filter(t => t !== "Orcas" && s.res["Orcas" + t] === "D").join(" and "),
      e: "Orcas then have two draws and two defeats, and Ninjas have 3 points: one win and no draw. So Ninjas beat Orcas. Lions (7 points: two wins, a draw, one defeat) lost only to Kings and drew with Mavericks, the third drawn match, so Lions beat Orcas. Orcas' two draws were therefore with Kings and Mavericks." },
    { d: 3, type: "must", q: "If Lions did not lose to Kings, which of the following must be true?", given: s => s.res.LionsKings !== "L",
      o: [["Kings drew with Ninjas.", s => s.res.KingsNinjas === "D"], ["Mavericks beat Ninjas.", s => s.res.MavericksNinjas === "W"], ["Mavericks beat Lions.", s => s.res.MavericksLions === "W"], ["Orcas drew with Kings.", s => s.res.OrcasKings === "D"]],
      e: "Kings are unbeaten, so Lions drew with them; that is Kings' only draw, and Kings beat the other three. Lions have 7 points with one draw, so two wins and one defeat, and the defeat is not to Orcas (winless). In the one case that fits, Lions lost to Mavericks. Mavericks' 5 points are that win plus draws with Ninjas and Orcas." }
  ];
  const b = H.s22.b;
  Q.s22 = [
    { d: 2, type: "val", q: "How many matches did Daksh win?", o: ["2", "3", "4", "Cannot be determined"], val: s => s.w.Daksh,
      e: "There are 15 matches. Arjun lost to Daksh, so he won at most 4, and being the clear leader he won exactly 4. Firoz won 1. The other four share 10 wins with nobody above 3, Bhuvan and Chetan equal and Eklavya below Daksh. If Bhuvan and Chetan won 2 each, Daksh and Eklavya would need 6 between them, which is impossible. So Bhuvan 3, Chetan 3, Daksh 3 and Eklavya 1." },
    { d: 3, type: "must", q: "Which of the following must be true?",
      o: [["Chetan beat Daksh.", s => b(s, "Chetan", "Daksh")], ["Eklavya beat Firoz.", s => b(s, "Eklavya", "Firoz")], ["Bhuvan beat Daksh.", s => b(s, "Bhuvan", "Daksh")], ["Daksh beat Firoz.", s => b(s, "Daksh", "Firoz")]],
      e: "Wins are Arjun 4, Bhuvan 3, Chetan 3, Daksh 3, Eklavya 1, Firoz 1. Arjun beat everyone except Daksh. Bhuvan lost to Arjun and to Chetan, so with 3 wins he beat Daksh, Eklavya and Firoz. Chetan and Daksh each have one more defeat that is not fixed, so the other three statements can fail." },
    { d: 2, type: "val", q: "If Firoz's only win was against Chetan, whom did Eklavya beat?", given: s => b(s, "Firoz", "Chetan"), o: ["Bhuvan", "Chetan", "Daksh", "Firoz"], val: s => s.beat.Eklavya[0],
      e: "Chetan (3 wins) lost to Arjun and Firoz, so he beat Bhuvan, Daksh and Eklavya. Daksh (3 wins) lost to Bhuvan and Chetan, so he beat Arjun, Eklavya and Firoz. Eklavya has lost to Arjun, Bhuvan, Chetan and Daksh, so his single win was against Firoz, which also gives Firoz exactly four defeats." },
    { d: 3, type: "cannot", q: "Which of the following cannot be true?",
      o: [["Eklavya beat Daksh.", s => b(s, "Eklavya", "Daksh")], ["Firoz beat Daksh.", s => b(s, "Firoz", "Daksh")], ["Chetan lost to both Eklavya and Firoz.", s => b(s, "Eklavya", "Chetan") && b(s, "Firoz", "Chetan")], ["Daksh beat both Chetan and Eklavya.", s => b(s, "Daksh", "Chetan") && b(s, "Daksh", "Eklavya")]],
      e: "Chetan won 3 of his 5 matches and lost to Arjun, so he has only one other defeat. He cannot have lost to both Eklavya and Firoz. The other statements each fit a full set of results: for example Daksh beating Arjun, Chetan and Eklavya, with Firoz beating Daksh and Eklavya beating Firoz." }
  ];
  return Q;
};
