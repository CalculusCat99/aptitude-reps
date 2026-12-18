const L = require("./_lib");
module.exports = function (H) {
  const Q = {}, cols = H.s30.cols, n = (cs, f) => L.count(cs, f);
  Q.s30 = [
    { d: 2, type: "val", q: "How many of the small cubes have paint of exactly two of the colours red, blue and green?", o: ["24", "48", "56", "72"], val: s => n(s.cubes, c => cols(c) === 2),
      e: "Two faces of the big cube that meet along an edge always have different colours, because each colour is on a pair of opposite faces. So every small cube on an edge, other than a corner, has exactly two colours: 12 edges × (6 − 2) = 48. Corner cubes have three colours, and the yellow cubes have only yellow." },
    { d: 2, type: "val", q: "How many of the small cubes have red paint but no green paint?", o: ["32", "48", "64", "72"], val: s => n(s.cubes, c => c.f.includes("red") && !c.f.includes("green")),
      e: "The two red faces hold 2 × 36 = 72 small cubes. Those that also have green lie along the four edges where a red face meets a green face: 4 × 6 = 24 (this count includes the corners). So 72 − 24 = 48 have red but no green. Many of these also have blue, which the question allows." },
    { d: 3, type: "val", q: "How many of the small cubes have exactly one painted face?", o: ["96", "104", "120", "152"], val: s => n(s.cubes, c => c.f.length === 1),
      e: "From the first painting: the inner 4 × 4 of each face, 6 × 16 = 96 cubes. The unpainted core is (6 − 2)³ = 64 cubes, rebuilt as a 4 × 4 × 4 cube and painted yellow: its one-face cubes are the inner 2 × 2 of each face, 6 × 4 = 24. Total 96 + 24 = 120. The trap is to stop at 96." },
    { d: 3, type: "must", q: "Which of the following is true of the 216 small cubes at the end?",
      o: [["Exactly 16 small cubes have no paint at all.", s => n(s.cubes, c => !c.f.length) === 16], ["More small cubes have yellow paint than have red paint.", s => n(s.cubes, c => c.f.includes("yellow")) > n(s.cubes, c => c.f.includes("red"))], ["Every small cube with blue paint also has paint of another colour.", s => s.cubes.every(c => !c.f.includes("blue") || cols(c) > 1)], ["Exactly 152 small cubes have paint of exactly one colour.", s => n(s.cubes, c => cols(c) === 1) === 152]],
      e: "One colour only: the 96 one-face cubes of the first painting plus every painted cube of the yellow cube, 64 − 8 = 56, giving 152. Only the inner 2 × 2 × 2 = 8 cubes of the yellow cube end with no paint. Yellow is on 56 cubes, red on 72. The 16 cubes in the middle of each blue face have blue alone." }
  ];
  Q.s31 = [
    { d: 2, type: "val", q: "How many of the small cubes have no paint at all?", o: ["24", "36", "48", "60"], val: s => n(s.cubes, c => !c.f.length),
      e: "Black is on the top and bottom layers (the 4 cm direction) and white on the front and back layers (the 5 cm direction). A cube is unpainted if it avoids both: (4 − 2) × (5 − 2) = 6 positions in cross-section, and all 6 positions along the 6 cm length count because the end faces are unpainted. 6 × 6 = 36." },
    { d: 2, type: "val", q: "How many of the small cubes have both black and white paint?", o: ["12", "20", "24", "48"], val: s => n(s.cubes, c => cols(c) === 2),
      e: "A black face meets a white face along the four edges of length 6 cm. Each such edge has 6 small cubes, and none of them is lost at the ends because the end faces are unpainted. 4 × 6 = 24." },
    { d: 3, type: "val", q: "How many of the small cubes have exactly one painted face?", o: ["36", "48", "60", "84"], val: s => n(s.cubes, c => c.f.length === 1),
      e: "In the 5 × 4 cross-section there are 20 positions: 6 unpainted in the middle, 4 at the corners (two colours), and so 10 with exactly one painted face (6 black-only, 4 white-only). Each position runs the full 6 cm length. 10 × 6 = 60. Check: 36 + 24 + 60 = 120." },
    { d: 3, type: "val", q: "Suppose the two smallest faces had also been painted (grey) before cutting. How many of the small cubes would then have exactly two painted faces?", o: ["28", "36", "44", "48"], val: s => n(s.full, c => c.f.length === 2),
      e: "With all six faces painted, the cubes with exactly two painted faces are the edge cubes other than corners. The block has 4 edges each of length 6, 5 and 4, giving 4 × (6 − 2) + 4 × (5 − 2) + 4 × (4 − 2) = 16 + 12 + 8 = 36. Compare with 24 before: the end cubes of the four long edges become corners with three faces, and 20 new two-face cubes appear around the grey faces." }
  ];
  Q.s32 = [
    { d: 2, type: "val", q: "How many small cubes does the block contain after the tunnels are drilled?", o: ["110", "112", "113", "116"], val: s => s.cubes.length,
      e: "Each tunnel is a line of 5 small cubes, but the three lines share the central cube. Cubes removed = 5 + 5 + 5 − 2 = 13, so 125 − 13 = 112 remain. Subtracting 15 counts the centre three times." },
    { d: 3, type: "val", q: "How many of the small cubes have exactly two painted faces?", o: ["36", "48", "60", "72"], val: s => n(s.cubes, c => c.f.length === 2),
      e: "Edge cubes other than corners: 12 × 3 = 36, two outer faces each. On each face, the 4 cubes beside the tunnel mouth have one outer face and one tunnel wall: 6 × 4 = 24. Inside, each of the 6 tunnel arms has one hidden layer next to the centre with 4 cubes around the tunnel; each of those also borders a second tunnel, but the 12 such cubes are shared between two arms, so 12 cubes with two tunnel walls. Total 36 + 24 + 12 = 72." },
    { d: 3, type: "val", q: "How many of the small cubes have no paint at all?", o: ["0", "8", "12", "20"], val: s => n(s.cubes, c => !c.f.length),
      e: "Unpainted cubes lie in the inner 3 × 3 × 3 and touch no tunnel. Of those 27 cubes, 7 were drilled out (the centre and the six next to it), the 12 in the middle of the inner edges each touch two tunnels, and only the 8 inner corners touch none. So 8 cubes are unpainted. Check: 8 corners with three faces, 72 with two, 24 with one and 8 with none make 112." },
    { d: 3, type: "must", q: "Which of the following is true of the small cubes?",
      o: [["Exactly 12 of them have three painted faces.", s => n(s.cubes, c => c.f.length === 3) === 12], ["Exactly 30 of them have one painted face.", s => n(s.cubes, c => c.f.length === 1) === 30], ["Every small cube that had a face on a tunnel wall has exactly two painted faces.", s => s.cubes.filter(c => c.touchesHole).every(c => c.f.length === 2)], ["Every unpainted small cube had a face on a tunnel wall.", s => s.cubes.filter(c => !c.f.length).every(c => c.touchesHole)]],
      e: "Cubes beside a tunnel are of two kinds: the 24 around the tunnel mouths (one outer face and one tunnel wall) and the 12 hidden ones that sit where two tunnels pass (two tunnel walls). All have exactly two painted faces. Three painted faces occur only at the 8 corners, one painted face on 6 × 4 = 24 cubes, and an unpainted cube by definition touches no tunnel wall." }
  ];
  return Q;
};
