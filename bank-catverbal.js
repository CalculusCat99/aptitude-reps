// CAT verbal ability: Para Jumbles, Odd Sentence Out, Para Summary, Para Completion.
// All paragraphs are original. Ids start with "cv-" and must never change.
(function () {
  "use strict";
  var G = window.G;
  var L = "ABCDE";

  // Fills {1}..{5} (and {X}) in an explanation with the labels the sentences got on screen.
  function fill(e, map) {
    return e.replace(/\{(\w)\}/g, function (m, k) {
      if (map[k] == null) throw new Error("bad placeholder " + m);
      return map[k];
    });
  }

  /* ---------- Para Jumbles ----------
     sents: the sentences in their CORRECT order.
     key:   the label each of them gets on screen, so the key is also the answer ("CADB").
     swaps: three wrong options, each made by swapping two positions of the right order ("23" swaps the 2nd and 3rd).
     e:     explanation; {1} is the label of the first sentence of the right order, and so on. */
  var fj = G.add("Verbal", "Para Jumbles", "C"), nj = 0;
  function pj(id, d, key, sents, swaps, e) {
    var n = sents.length, shown = [], map = {}, i;
    if (key.length !== n || key.split("").sort().join("") !== L.slice(0, n)) throw new Error("bad key " + id);
    for (i = 0; i < n; i++) { shown[L.indexOf(key[i])] = sents[i]; map[i + 1] = key[i]; }
    var wrong = swaps.map(function (s) {
      var a = +s[0] - 1, b = +s[1] - 1, k = key.split(""), t = k[a]; k[a] = k[b]; k[b] = t;
      return k.join("");
    });
    var o = wrong.slice(), pos = nj++ % 4;
    o.splice(pos, 0, key);
    if (new Set(o).size !== 4) throw new Error("bad swaps " + id);
    var q = "The " + (n === 4 ? "four" : "five") + " sentences below, when properly sequenced, form a coherent paragraph. Choose the correct sequence.\n\n" +
      shown.map(function (s, j) { return L[j] + ". " + s; }).join("\n");
    fj(id, d, q, o, pos, fill(e, map));
  }

  pj("cv-pj-01", 2, "CADB", [
    "Maps are commonly treated as neutral records of territory, mirrors that simply reflect what lies on the ground without adding anything of their own.",
    "Yet every map is the outcome of decisions about what to include, what to omit and where to place the centre of the sheet.",
    "Such decisions are rarely innocent, since the surveyors who made them were usually employed by states with borders to claim and taxes to collect.",
    "To read an old map carefully, therefore, is to read less a description of a landscape than an argument about who was entitled to it."
  ], ["23", "12", "34"],
    "{1} states the common view and has no backward link. 'Yet' in {2} contradicts it and introduces 'decisions'. 'Such decisions' in {3} can only follow {2}. 'Therefore' in {4} draws the conclusion from the surveyors' interests in {3}. Putting {3} before {2} leaves 'such decisions' with nothing to refer to.");

  pj("cv-pj-02", 3, "BDAC", [
    "The popular picture of memory is of a storehouse in which experiences are deposited intact and from which they can later be withdrawn unchanged.",
    "Experimental work over the past century has steadily undermined this picture, showing that recollection is an act of construction performed afresh on each occasion.",
    "What is rebuilt each time draws not only on traces of the original event but also on everything the person has learned, heard or imagined since.",
    "It is this later material that explains why witnesses who are entirely sincere can describe, with great confidence, details that were suggested to them long after the event."
  ], ["34", "12", "23"],
    "{1} sets out the storehouse picture. 'This picture' in {2} points to it and introduces 'construction'. 'What is rebuilt each time' in {3} picks up 'construction performed afresh on each occasion'. 'This later material' in {4} needs 'everything learned, heard or imagined since' in {3} immediately before it, so {4} cannot come ahead of {3}.");

  pj("cv-pj-03", 2, "DBCA", [
    "A banknote has almost no value as an object, for the paper and ink that compose it cost a small fraction of the sum printed on its face.",
    "Its worth rests instead on a shared expectation that others will accept it tomorrow in exchange for goods that are real today.",
    "That expectation is sustained, in turn, by the belief that the issuing authority will not print notes faster than the economy produces things to buy.",
    "When this belief collapses, as it does in a hyperinflation, the expectation collapses with it and people rush to convert their notes into anything durable."
  ], ["23", "34", "13"],
    "{1} names the banknote. 'Its worth rests instead' in {2} answers 'almost no value as an object'. 'That expectation' in {3} needs the 'shared expectation' of {2}, and 'this belief' in {4} needs the 'belief' of {3}. Each sentence hands one noun to the next: value, expectation, belief, collapse.");

  pj("cv-pj-04", 3, "ECADB", [
    "Working scientists seldom abandon a well-established theory merely because a single observation refuses to agree with what the theory predicts.",
    "The stubborn result is far more likely to be blamed on a faulty instrument, a contaminated sample or an error in calculation, and then quietly set aside.",
    "Only when such results accumulate, and resist every attempt to explain them away, do a few researchers begin to suspect the theory itself.",
    "Even then the old framework is rarely given up until a rival is available that accounts both for its successes and for the anomalies that embarrassed it.",
    "Such transfers of allegiance from one framework to its rival, slow and reluctant as they are, make the history of science look very unlike a series of clean refutations."
  ], ["23", "34", "45"],
    "{1} opens with 'a single observation'. 'The stubborn result' in {2} is that observation. 'Such results accumulate' in {3} moves from one result to many and 'explain them away' echoes the excuses of {2}. 'Even then' in {4} needs the suspicion of {3}. 'Such transfers of allegiance from one framework to its rival' in {5} can only follow the 'rival' of {4}.");

  pj("cv-pj-05", 2, "BDCA", [
    "It is often said that a translator's first duty is fidelity, as though the meaning of a text were a cargo to be carried unharmed across a border.",
    "The metaphor breaks down as soon as one notices that languages do not divide up experience in the same way.",
    "A word that is neutral in one tongue may carry an insult, a memory or a joke in another, and no dictionary equivalent will carry all three.",
    "Faced with such words, the translator cannot simply transport a meaning but must decide which of its several lives is to survive the crossing."
  ], ["23", "34", "12"],
    "{1} introduces the cargo metaphor. 'The metaphor' in {2} refers to it and gives the general objection. {3} illustrates that objection with a single word. 'Such words' in {4} must come straight after {3}, and 'transport' and 'crossing' close the cargo image. {3} cannot precede {2}, because the example would then come before the claim it illustrates and 'such words' would be cut off from its antecedent.");

  pj("cv-pj-06", 2, "ADBC", [
    "Before the railways, every town kept its own time, setting its clocks by the moment at which the sun stood highest over the local church tower.",
    "The differences of a few minutes between neighbouring towns troubled nobody so long as the fastest traveller moved at the pace of a horse.",
    "They became intolerable once trains ran to published timetables, since a passenger could miss a connection that, by his own watch, had not yet departed.",
    "It was thus commercial convenience rather than astronomical principle that persuaded governments to impose a single standard hour over entire countries."
  ], ["23", "34", "12"],
    "{1} describes local time. 'The differences' in {2} are the differences between town clocks. 'They became intolerable' in {3} refers to those differences and contrasts with 'troubled nobody'. 'Thus' in {4} concludes from the timetable problem. If {3} came before {2}, 'They' would point to clocks or towns and the contrast would be lost.");

  pj("cv-pj-07", 3, "DAECB", [
    "Natural selection, as Darwin described it, favours whatever traits help an individual organism to leave more descendants than its rivals do.",
    "On this account, an animal that risks its own life to warn others of a predator ought to be eliminated quickly, taking its self-sacrificing tendency with it.",
    "Yet alarm calls, shared food and sterile worker castes are common in nature, and for a century their persistence remained an embarrassment to the theory.",
    "The embarrassment was removed only when biologists began to count success not by surviving bodies but by surviving copies of genes.",
    "A warning that costs the caller its life may still spread, on this reckoning, provided that it saves enough relatives who carry the same inherited tendency."
  ], ["23", "45", "34"],
    "{1} states the theory. 'On this account' in {2} draws a prediction from it. 'Yet' in {3} sets the facts against that prediction and ends on 'embarrassment'. 'The embarrassment' in {4} follows, introducing the gene count. 'On this reckoning' in {5} applies that count to the alarm call. {3} cannot precede {2}: there is nothing for 'Yet' to oppose until the prediction has been made.");

  pj("cv-pj-08", 2, "CBDA", [
    "The public museum is a surprisingly recent institution, for until the late eighteenth century collections of art and curiosities were the private property of princes and scholars.",
    "Visitors were admitted to these collections, if at all, as a personal favour, and what they saw was arranged to display the taste of the owner.",
    "When revolutionary governments opened such collections to all citizens, they also rearranged them, replacing the owner's taste with sequences of schools and periods.",
    "The new arrangement taught a lesson the old one never attempted, namely that art has a history and that the nation is its rightful heir."
  ], ["23", "34", "24"],
    "{1} introduces private collections. 'These collections' in {2} follows and describes the old arrangement by the owner's taste. {3} tells how that arrangement was replaced. 'The new arrangement' and 'the old one' in {4} need both {2} and {3} before them.");

  pj("cv-pj-09", 3, "BADC", [
    "An organisation that wishes to improve some activity usually begins by finding a number that rises when the activity is done well.",
    "So long as nobody is rewarded for it, such a number is an honest witness, because no one has any reason to influence it directly.",
    "Once pay or promotion is attached to it, however, people discover that raising the number is often easier than improving the activity it was meant to reflect.",
    "The indicator then continues to climb while the underlying performance stagnates, and managers find they have been steering by an instrument that no longer measures anything."
  ], ["23", "34", "12"],
    "{1} introduces 'a number'. 'Such a number' in {2} describes it before rewards are attached. 'However' in {3} needs that earlier state to contrast with. 'The indicator then continues to climb' in {4} is the result of the gaming described in {3}. With {3} before {2}, 'however' has no contrast and the paragraph would move from corruption back to honesty.");

  pj("cv-pj-10", 3, "CEBAD", [
    "Famines are commonly imagined as the simple consequence of there being too little food in a region to feed the people who live there.",
    "Records of several of the worst famines of the last two centuries show, however, that total food supplies were no lower than in ordinary years.",
    "What had fallen was the ability of particular groups, such as landless labourers or fishermen, to obtain food through wages or trade.",
    "Such groups starved beside full granaries because their earnings had collapsed or prices had soared beyond them, not because the grain did not exist.",
    "Relief that merely ships food into a stricken region can therefore fail, unless it also restores the purchasing power of those who have lost it."
  ], ["34", "23", "12"],
    "{1} gives the usual belief. 'However' in {2} denies it: supplies were 'no lower'. 'What had fallen' in {3} answers that phrase and names 'particular groups'. 'Such groups' in {4} follows {3}. 'Therefore' in {5} draws the policy conclusion from the collapse of earnings in {4}.");

  pj("cv-pj-11", 2, "DACB", [
    "The word nostalgia was coined in the seventeenth century by a physician, who used it to name a wasting illness observed among soldiers serving far from home.",
    "For nearly two hundred years it remained a medical diagnosis, treated with leeches, purges and, in the more humane cases, a discharge and a journey back.",
    "Only in the twentieth century did the term lose its clinical sense and come to mean a wistful longing for a time, not a place.",
    "The change matters, because a homesick soldier can be sent home, whereas no one can be returned to the years of his childhood."
  ], ["23", "34", "12"],
    "Chronology fixes the order: seventeenth century in {1}, 'for nearly two hundred years it remained' in {2}, 'only in the twentieth century' in {3}. 'The change' in {4} is the shift from place to time described in {3}, and its two halves (sent home, returned to childhood) match the two meanings.");

  pj("cv-pj-12", 3, "ACDB", [
    "Rules in a large organisation are written to secure some purpose, such as fairness between applicants or the careful use of public money.",
    "Officials, however, are judged not by whether that purpose is achieved, which is hard to observe, but by whether the rules were followed, which is easy to check.",
    "Over time this asymmetry teaches them to treat compliance as the goal itself, so that the procedure is defended even where it plainly defeats its own object.",
    "The citizen who is refused a pension because a form was signed in the wrong ink meets exactly this inversion of means and ends."
  ], ["34", "23", "12"],
    "{1} links rules to a purpose. 'That purpose' in {2} refers back, and the sentence sets up an asymmetry between what is hard and what is easy to check. 'This asymmetry' in {3} follows and 'them' means the officials. 'This inversion of means and ends' in {4} names what {3} has just described, so the example closes the paragraph.");

  pj("cv-pj-13", 3, "BEADC", [
    "When photography was invented, it was welcomed as a means of recording the world without the intervention of a human hand or a human opinion.",
    "This faith in the camera's impartiality overlooked the fact that someone must still choose where to stand, when to release the shutter and what to leave outside the frame.",
    "It overlooked, further, that the meaning of the resulting image depends heavily on the caption printed beneath it and the page on which it appears.",
    "The same picture of a crowd can thus serve as evidence of popular enthusiasm in one newspaper and of public disorder in another.",
    "None of this makes photographs worthless as evidence, but it does mean that they must be questioned like any other testimony."
  ], ["23", "45", "12"],
    "{1} gives the early welcome. 'This faith' in {2} refers to it and names the first thing overlooked. 'It overlooked, further' in {3} must come after the first 'overlooked'. 'Thus' in {4} illustrates the point about captions and pages in {3}. 'None of this' in {5} sums up all the objections and so comes last.");

  pj("cv-pj-14", 2, "CABD", [
    "Studies that tracked the forecasts of political commentators over many years found that their predictions were, on average, barely better than chance.",
    "More surprising was the finding that the commentators best known to the public, and most often invited to speak, performed worse than their obscure colleagues.",
    "The explanation appears to be that fame rewards confident, sweeping claims built on one big idea, which are precisely the claims most likely to fail.",
    "Forecasters who escape such rewards remain free to hedge their judgements and revise them as events unfold, which makes for duller television but better predictions."
  ], ["34", "12", "23"],
    "{1} reports the first finding. 'More surprising was the finding' in {2} needs an earlier finding. 'The explanation' in {3} explains {2} and speaks of what 'fame rewards'. 'Such rewards' in {4} refers to that phrase, so {4} cannot stand before {3}.");

  pj("cv-pj-15", 3, "DBAC", [
    "Economists once assumed that when two technologies compete, the market will eventually settle on whichever of them is intrinsically superior.",
    "This assumption ignores the advantage enjoyed by a technology that happens, perhaps by accident, to gain a small early lead.",
    "Each additional user makes it more attractive to the next, because suppliers, repairers and trained operators gather around the more common standard.",
    "With so much gathered around it, a design can remain entrenched long after better alternatives exist, simply because abandoning it would mean abandoning all of that as well."
  ], ["23", "34", "12"],
    "{1} states the assumption. 'This assumption' in {2} follows and introduces the technology with an early lead. 'It' in {3} is that technology; placed after {1}, 'it' would have no single technology to refer to. 'With so much gathered around it' in {4} points to the suppliers, repairers and operators who 'gather' in {3}, so {4} must follow {3}.");

  pj("cv-pj-16", 2, "EBDAC", [
    "For most of antiquity, reading meant reading aloud, even when the reader was alone, and a text was something heard as much as seen.",
    "The habit was reinforced by the manuscripts themselves, which ran words together without spaces or punctuation and so had to be sounded out to be understood.",
    "Monks copying texts in the early Middle Ages began to separate words and mark pauses, at first merely to help those whose Latin was weak.",
    "These modest aids had an unforeseen effect: they allowed the eye to grasp a sentence faster than the tongue could pronounce it.",
    "As a result, silent reading, and with it the private, unsupervised relationship between a reader and a book, became possible on a scale never known before."
  ], ["23", "12", "34"],
    "{1} describes reading aloud. 'The habit' in {2} refers to it and mentions the unspaced manuscripts. {3} tells how spaces and pauses were added. 'These modest aids' in {4} are those spaces and pauses. 'As a result' in {5} needs the eye outrunning the tongue in {4}.");

  pj("cv-pj-17", 2, "BDAC", [
    "A pasture open to all herders will, according to a famous argument, inevitably be ruined, since each gains fully from an extra animal while the damage is shared by everyone.",
    "The argument was long taken to prove that shared resources must either be divided into private plots or placed under the control of the state.",
    "Field studies of irrigation systems, forests and fisheries have since shown that neither remedy is necessary, for many communities have managed common property successfully for centuries.",
    "They have done so by devising their own rules of access, watching one another closely and punishing those who take more than their share."
  ], ["34", "23", "12"],
    "{1} presents the argument. 'The argument was long taken to prove' in {2} follows and names two remedies. 'Neither remedy' in {3} needs those two remedies. 'They have done so' in {4} refers to the communities that 'have managed common property' in {3}.");

  pj("cv-pj-18", 3, "CADB", [
    "People do not fear hazards in proportion to the number of deaths those hazards cause, as any comparison of public anxiety with mortality tables will show.",
    "Dangers that are unfamiliar, invisible and imposed by others, such as radiation from a distant plant, arouse far more dread than their statistical toll would justify.",
    "Those that are familiar and voluntarily accepted, like driving or smoking, are tolerated with a calm that the same statistics make hard to defend.",
    "Regulators who allocate safety budgets according to public alarm consequently spend large sums averting rare harms while common ones go comparatively unattended."
  ], ["23", "34", "13"],
    "{1} makes the general claim. {2} gives the first half of the evidence, 'Dangers that are unfamiliar'. 'Those that are familiar' in {3} stands for 'dangers' and 'the same statistics' echoes 'their statistical toll', so {3} must follow {2}. 'Consequently' in {4} needs both halves: rare harms from {2}, common ones from {3}.");

  pj("cv-pj-19", 2, "ADCB", [
    "The great botanical gardens of the eighteenth and nineteenth centuries are remembered today as places of quiet scholarship and public recreation.",
    "In their own time, however, they functioned as laboratories of empire, receiving seeds and cuttings from every newly reached coast.",
    "Plants that showed commercial promise, among them rubber, tea and cinchona, were acclimatised there and then dispatched to colonies where labour was cheap.",
    "Whole economies were reshaped by these onward transfers, which moved a crop from the continent where it was native to another where it could be grown for profit."
  ], ["23", "12", "34"],
    "{1} gives the present-day image. 'In their own time, however' in {2} contrasts with 'remembered today'. 'There' in {3} means the gardens that received seeds in {2}, and the sentence describes dispatching plants. 'These onward transfers' in {4} refers to that dispatch to the colonies.");

  pj("cv-pj-20", 3, "DACEB", [
    "We like to think of our preferences in music, food and furniture as the most personal things about us, expressions of an inner sensibility.",
    "Sociologists who have surveyed such preferences find, on the contrary, that they can be predicted with remarkable accuracy from a person's education and parents' occupation.",
    "The pattern is not explained by income alone, since people of equal wealth but different schooling fill their homes and their evenings quite differently.",
    "What that difference in schooling supplies is an ease with certain forms of culture, an ease that looks like natural refinement because the long training behind it is invisible.",
    "Taste thus becomes a means by which social advantage is passed on while appearing to be nothing more than individual discernment."
  ], ["34", "23", "12"],
    "{1} states the flattering belief. 'Such preferences' and 'on the contrary' in {2} answer it. 'The pattern' in {3} is the predictability found in {2}. 'That difference in schooling' in {4} points to 'equal wealth but different schooling' in {3}, so {4} cannot come before {3}. 'Thus' in {5} concludes from the invisible training of {4}.");

  pj("cv-pj-21", 2, "CBAD", [
    "The first person to own a telephone possessed an expensive ornament, since there was no one at the other end of the line to call.",
    "Each new subscriber, by contrast, added value not only for himself but for everyone already connected, who now had one more person within reach.",
    "Goods of this kind therefore tend to spread slowly at first and then very rapidly, once enough users exist to make joining worthwhile.",
    "The rapid phase leaves late entrants little chance, because by then customers will not abandon a large network for a small one, however well designed."
  ], ["34", "23", "12"],
    "{1} is the concrete opener. 'By contrast' in {2} sets later subscribers against the first owner. 'Goods of this kind therefore' in {3} generalises from the telephone. 'The rapid phase' in {4} refers to the slow-then-rapid spread described in {3} and adds a further consequence, so {4} cannot come before {3}.");

  pj("cv-pj-22", 3, "BCAD", [
    "Until the late eighteenth century, educated Europeans generally believed that the earth was a few thousand years old and had been shaped by sudden catastrophes.",
    "A handful of naturalists, studying how slowly rivers cut valleys and seas lay down sediment, concluded that such a span was absurdly short.",
    "If the processes visible today had worked at their present rates, they reasoned, the thick sequences of rock exposed in cliffs demanded millions of years.",
    "This enlargement of the past, as much as any later theory of evolution, altered humanity's sense of its own place by reducing recorded history to a moment."
  ], ["23", "34", "12"],
    "{1} gives the old belief in 'a few thousand years'. 'Such a span' in {2} refers to that figure and introduces the naturalists. 'They reasoned' in {3} gives the naturalists' argument and reaches 'millions of years'. 'This enlargement of the past' in {4} needs that figure before it.");

  pj("cv-pj-23", 2, "DAEBC", [
    "A mathematical proof has traditionally been a chain of reasoning short enough for a trained reader to follow from beginning to end and so to be personally convinced.",
    "That ideal was shaken when certain long-standing conjectures were settled by programs that checked thousands of separate cases no human could examine in a lifetime.",
    "Critics objected that a result accepted on the word of a machine is known in a different and weaker way from one whose every step has been understood.",
    "Defenders replied that human referees also make mistakes, and that a long proof checked by a few tired specialists is no more certain than one checked by tested software.",
    "The dispute has not been resolved, but it has made mathematicians unusually explicit about whether a proof exists to establish truth or to provide insight."
  ], ["34", "23", "45"],
    "{1} states the traditional ideal. 'That ideal was shaken' in {2} follows. The objection in {3} must come before the reply in {4} ('Defenders replied', 'also'). 'The dispute' in {5} needs both sides to have spoken.");

  pj("cv-pj-24", 3, "CADB", [
    "Automatic systems are introduced into cockpits and control rooms on the reasonable ground that machines perform routine operations more reliably than people.",
    "The human operator is retained nonetheless, in order to take over on the rare occasions when the system meets a situation its designers did not foresee.",
    "But an operator who has spent months merely watching dials has had no chance to practise the skills that such occasions demand.",
    "The more dependable the automation, in other words, the less prepared is the person who must rescue it when it finally fails."
  ], ["23", "34", "12"],
    "{1} gives the reason for automating. 'Nonetheless' in {2} explains why a human is still kept and mentions 'rare occasions'. 'Such occasions' in {3} refers to them. 'In other words' in {4} restates the problem of {3} as a paradox and so closes the paragraph.");

  pj("cv-pj-25", 2, "ACBD", [
    "Travellers often say that they want to see a place as it really is, untouched by the industry that has grown up to serve people like themselves.",
    "The wish is self-defeating, for the arrival of visitors seeking an unspoilt village is exactly what turns it into a destination.",
    "Once it has become one, residents soon learn which of their customs the newcomers admire and begin to perform those customs on schedule and for a fee.",
    "What the tourist finally photographs is therefore not the life he came to find but a careful imitation staged for his benefit."
  ], ["23", "34", "12"],
    "{1} states the travellers' wish. 'The wish' in {2} refers to it and ends on 'destination'. 'Once it has become one' in {3} means once the village has become a destination, so {3} needs {2} just before it. 'Therefore' in {4} follows from the staged customs in {3}.");

  pj("cv-pj-26", 3, "BDEAC", [
    "Ecologists once supposed that the importance of a species to its community could be judged roughly by how abundant it was.",
    "Experiments on rocky shores overturned this assumption by removing a single, relatively scarce predator, a starfish, from fenced patches of rock.",
    "Within a few seasons the mussels on which it had fed spread unchecked across the cleared patches and crowded out nearly every other organism.",
    "Where the predator was left undisturbed on neighbouring rocks, by contrast, more than a dozen species continued to share the same surface.",
    "A creature that made up a tiny fraction of the living matter was evidently holding the whole assemblage in place."
  ], ["23", "34", "12"],
    "{1} states the old assumption. 'This assumption' in {2} follows and introduces the starfish. 'It' in {3} is the starfish and 'the cleared patches' are the fenced patches of {2}. 'By contrast' in {4} needs the cleared patches described first. {5} draws the conclusion from the comparison of {3} and {4}.");

  pj("cv-pj-27", 2, "DBAC", [
    "A written constitution is drafted at a particular moment by people who cannot foresee the disputes that later generations will bring before the courts.",
    "Judges confronted with such disputes must therefore decide whether the words bind them to what the drafters intended or to what the words can now reasonably mean.",
    "The first course promises stability and restraint, but it risks chaining a living society to the moral and social assumptions of people long dead.",
    "The second keeps the document useful, yet it hands unelected judges a power to remake the law that the text itself nowhere grants them."
  ], ["34", "12", "23"],
    "{1} introduces unforeseen disputes. 'Such disputes' in {2} follows and offers two courses: the drafters' intention, then present meaning. 'The first course' in {3} takes up the intention (the 'people long dead'). 'The second' in {4} takes up present meaning. The order of {3} and {4} is fixed by the order of the alternatives in {2}.");

  pj("cv-pj-28", 2, "CEADB", [
    "Historians depend on archives, and it is natural to suppose that an archive preserves an impartial sample of what a past society wrote down.",
    "In fact, what survives is what some institution, usually a government, a church or a business, thought worth the cost of keeping.",
    "Such institutions kept tax rolls, court verdicts and title deeds, because these documents protected their own claims to revenue and property.",
    "The letters of labourers and the accounts of small traders, which protected no such claims, were seldom judged to deserve the same care.",
    "The historian who forgets this imbalance will too easily mistake the narrow concerns of the record-keepers for the concerns of the age itself."
  ], ["34", "23", "45"],
    "{1} gives the natural supposition. 'In fact' in {2} corrects it and names institutions. 'Such institutions' in {3} says what they kept. 'No such claims' in {4} refers to the 'claims to revenue and property' in {3}, so {4} must follow {3}. 'This imbalance' in {5} needs both what was kept and what was not.");

  pj("cv-pj-29", 3, "ADBC", [
    "National income statistics were devised in the 1930s for a narrow purpose, that of telling governments how much the economy was producing for sale.",
    "Their architects warned explicitly that a figure built for this purpose could not be read as a measure of a nation's welfare.",
    "The warning was soon forgotten, and growth in the figure came to be treated by politicians and voters alike as the very definition of progress.",
    "Yet it rises when a forest is felled or a commuter sits longer in traffic, and it ignores entirely the unpaid work on which every household depends."
  ], ["34", "23", "12"],
    "{1} introduces the statistics and their purpose. 'Their architects' and 'this purpose' in {2} follow. 'The warning was soon forgotten' in {3} needs the warning of {2}. 'Yet' in {4} opposes the belief that the figure defines progress, which appears only in {3}; after {2} it would oppose a warning that it actually supports.");

  pj("cv-pj-30", 3, "EBDCA", [
    "The claim that the language we speak determines what we are able to think has had a long and uneven career.",
    "In its strongest form, which held that speakers of different languages inhabit different mental worlds, it was abandoned after experiments failed to support it.",
    "Speakers whose language has no separate word for blue, for instance, proved perfectly able to distinguish blue from green when asked to sort coloured chips.",
    "More delicate measurements later showed, however, that they made such distinctions a fraction of a second more slowly than speakers whose vocabulary marked the boundary.",
    "Language, it now appears, does not imprison thought but nudges it, making some discriminations slightly easier and others slightly harder."
  ], ["34", "23", "45"],
    "{1} introduces the claim. 'Its strongest form' in {2} refers to it. 'For instance' in {3} gives one of the experiments mentioned in {2}. 'Later', 'however', 'they' and 'such distinctions' in {4} all depend on {3}. {5} states the balanced conclusion that needs both results.");

  pj("cv-pj-31", 2, "BCDA", [
    "Histories of technology tend to celebrate the moment of invention, the day on which a device first worked in its maker's workshop.",
    "For the economy as a whole, however, that moment usually matters far less than the decades of gradual adoption that follow it.",
    "During those decades the device is cheapened, adapted to uses its inventor never imagined and fitted into factories that must themselves be rebuilt around it.",
    "It was the need for such rebuilding that kept the electric motor, though available from the 1880s, from noticeably raising industrial productivity until some forty years later."
  ], ["23", "34", "12"],
    "{1} introduces the moment of invention. 'That moment' in {2} refers to it and introduces 'decades of gradual adoption'. 'Those decades' in {3} follows. 'Such rebuilding' in {4} refers to the factories that 'must be rebuilt' in {3} and uses them to explain the forty-year delay.");

  pj("cv-pj-32", 3, "CADB", [
    "Two drivers leave a party equally drunk, and one arrives home without incident while the other strikes a pedestrian who happened to step into the road.",
    "Nothing within their control distinguishes them, since both made the same decision with the same knowledge of the same risk.",
    "We nevertheless blame the second far more severely than the first, and the law punishes him with a sentence many times heavier.",
    "If that difference in judgement is justified, then how good or bad a person is must depend partly on chance, a conclusion most moral theories are reluctant to accept."
  ], ["23", "34", "12"],
    "{1} sets up the case. 'Their' and 'them' in {2} refer to the two drivers. 'Nevertheless' in {3} needs the claim in {2} that nothing in their control differs; straight after {1} it has nothing to oppose. 'That difference in judgement' in {4} is the unequal blame of {3}.");

  pj("cv-pj-33", 2, "DBEAC", [
    "When a large number of people independently guess the weight of an ox or the number of beans in a jar, the average of their guesses is often remarkably accurate.",
    "The accuracy arises because individual errors point in different directions and so tend to cancel one another when the guesses are combined.",
    "This cancellation depends, however, on each person forming his or her judgement without knowing what the others have already said.",
    "Once guessers can see earlier estimates, they drift towards them, and their errors, instead of cancelling, begin to lean the same way.",
    "A crowd that talks to itself may therefore be more confident, and more mistaken, than any of its members would have been alone."
  ], ["34", "23", "12"],
    "{1} reports the phenomenon. 'The accuracy' in {2} explains it by errors that cancel. 'This cancellation depends, however' in {3} adds the condition of independence. {4} shows what happens when the condition fails. 'Therefore' in {5} concludes from {4}.");

  pj("cv-pj-34", 3, "BDCA", [
    "An antibiotic does not create resistant bacteria; it merely kills the susceptible majority and leaves the field to the few that happen to survive it.",
    "Those survivors multiply into the space vacated by their competitors and pass their protective genes both to their descendants and to unrelated neighbouring microbes.",
    "Because the genes can travel in this second way, resistance that arises in a harmless species may soon appear in a dangerous one.",
    "The usefulness of these drugs is consequently a finite stock, drawn down even by prescriptions written against microbes that posed no danger themselves."
  ], ["34", "23", "12"],
    "{1} opens and ends on 'the few that survive'. 'Those survivors' in {2} follows and lists two routes for the genes. 'This second way' in {3} refers to the second route, transfer to unrelated microbes. 'Even by prescriptions written against microbes that posed no danger themselves' in {4} makes sense only after the harmless species of {3}.");

  pj("cv-pj-35", 3, "CEADB", [
    "Economics is the study of how scarce resources are allocated, and for most of history information was among the scarcest of them.",
    "Now that it is abundant beyond any possibility of consumption, the scarcity has shifted to the thing that information itself uses up, namely human attention.",
    "Businesses that give their content away have understood this shift and compete not for the reader's money but for his minutes.",
    "Since minutes are captured most reliably by whatever provokes alarm or indignation, such businesses have a standing incentive to supply both.",
    "The reader who is kept alarmed and indignant in this way pays nothing, yet his limited attention is being steadily converted into someone else's revenue."
  ], ["45", "23", "34"],
    "{1} introduces information as scarce. 'It' in {2} is information, and the sentence describes a shift to attention. 'This shift' in {3} follows and introduces 'minutes'. {4} picks up 'minutes' and 'such businesses'. 'Kept alarmed and indignant in this way' in {5} needs the alarm and indignation of {4}.");

  pj("cv-pj-36", 2, "ACBD", [
    "Rivers have always appealed to those who draw frontiers, because a river is visible, continuous and already marked on every map.",
    "This convenience conceals a difficulty, which is that rivers move, eating into one bank and depositing soil on the other with every flood.",
    "A boundary defined by the channel therefore wanders with it, transferring fields and sometimes whole villages from one jurisdiction to another.",
    "Treaties have tried to settle the resulting quarrels by distinguishing slow shifts, which carry the border along, from sudden ones, which leave it where it was."
  ], ["23", "34", "12"],
    "{1} gives the appeal of rivers. 'This convenience' in {2} refers to it and adds that rivers move. 'Therefore' in {3} follows from that movement. 'The resulting quarrels' in {4} result from fields and villages changing jurisdiction in {3}.");

  pj("cv-pj-37", 2, "BDAC", [
    "An animal that is asleep cannot feed, mate or watch for predators, so sleep ought, on the face of it, to have been eliminated long ago.",
    "That it persists in every species studied, including those that must keep swimming or flying to stay alive, suggests it performs a service that cannot be done awake.",
    "One candidate for that service is the clearing of metabolic waste from the brain, which proceeds far faster when nerve cells are quiet.",
    "Another is the reorganisation of memory, since what is learned during the day is retained much better after a night's rest than after equal hours of wakefulness."
  ], ["34", "12", "23"],
    "{1} poses the puzzle. 'That it persists' in {2} answers 'ought to have been eliminated' and introduces 'a service'. 'One candidate for that service' in {3} must precede 'Another' in {4}.");

  pj("cv-pj-38", 3, "EADBC", [
    "Every national language began as one regional dialect among many, no more logical or expressive than the dialects spoken in neighbouring valleys.",
    "It was raised above them not by any inner merit but by the accident of being spoken where the court, the printers and the universities happened to settle.",
    "Once dictionaries and grammars had fixed its forms, the other dialects began to be described as corruptions of it, although several were in fact older.",
    "Schooling completed the process by teaching children that the speech of their own homes was a mistake to be corrected.",
    "A hierarchy that had originated in political geography thereby came to be experienced as a difference between correct speech and error."
  ], ["34", "23", "12"],
    "{1} opens with one dialect among many. 'It was raised above them' in {2} follows. {3} is the next stage, when the other dialects were called corruptions. 'Completed the process' in {4} needs the earlier stages. 'Thereby' in {5} sums up, with 'political geography' recalling {2} and 'error' recalling {4}.");

  pj("cv-pj-39", 3, "DCAB", [
    "Insurance works by pooling a risk, so that the losses of an unlucky few are paid from the premiums of the fortunate many.",
    "The arrangement rests on the assumption that being insured does not itself alter how likely the insured loss is to occur.",
    "In practice it frequently does, for a person who will be compensated has less reason to lock the door, drive cautiously or decline an unnecessary treatment.",
    "Deductibles and co-payments exist to counter this tendency by leaving the policyholder with enough of the loss to keep him careful."
  ], ["23", "34", "12"],
    "{1} explains pooling. 'The arrangement' in {2} refers to it and states an assumption. 'In practice it frequently does' in {3} completes the verb of {2} ('does alter') and cannot stand anywhere else. 'This tendency' in {4} is the carelessness described in {3}.");

  pj("cv-pj-40", 2, "BEADC", [
    "The rectangular street grid is among the oldest devices of town planning, and it has been reinvented by rulers and surveyors on every inhabited continent.",
    "Its appeal to authorities is easy to state: plots of equal shape can be measured, taxed, sold and policed with very little local knowledge.",
    "Its critics reply that this very uniformity produces streets without character, laid across hills and streams as if the ground were blank paper.",
    "Both judgements treat the grid as an instrument of control from above, differing only on whether such control is to be welcomed.",
    "What they miss is how freely residents have filled identical blocks with markets, courtyards and lanes that no surveyor ever drew."
  ], ["23", "12", "34"],
    "{1} introduces the grid. {2} gives its appeal, equal plots. 'Reply' and 'this very uniformity' in {3} need {2}. 'Both judgements' in {4} needs the two views. 'What they miss' in {5} refers to those judgements and to the 'control from above' that residents escape. {2} cannot open, since 'Its appeal' needs the grid to have been named.");

  pj("cv-pj-41", 3, "CABD", [
    "Patients given a pill containing no active ingredient often report real relief, provided they believe that the pill is a medicine.",
    "The effect is strongest for complaints such as pain, nausea and fatigue, in which the patient's own perception is a large part of the illness.",
    "It is correspondingly weak or absent where the outcome can be measured without asking the patient, as with the size of a tumour or the level of sugar in the blood.",
    "This contrast suggests that expectation changes how symptoms are experienced and reported far more than it changes the underlying course of disease."
  ], ["23", "34", "12"],
    "{1} describes the phenomenon. 'The effect' in {2} names it and says where it is strongest. 'It is correspondingly weak' in {3} needs the strong case stated first, and 'It' refers to 'the effect'. 'This contrast' in {4} needs both the strong case and the weak case.");

  pj("cv-pj-42", 3, "DBEAC", [
    "In agricultural societies, work was measured by the task: one ploughed until the field was done and rested when weather or season allowed.",
    "The factory replaced this rhythm with the hour, since machines that ran continuously were profitable only if hands attended them for fixed, predictable periods.",
    "Employers accordingly fined lateness, locked gates at the bell and, in some early mills, forbade workers to carry watches of their own.",
    "Within two generations the workers had absorbed the new measure so thoroughly that their own demands were framed in its terms.",
    "They no longer asked to work as their grandparents had, but fought instead for a shorter day and for payment at higher rates when it was exceeded."
  ], ["34", "23", "45"],
    "{1} describes work by the task. 'This rhythm' in {2} refers to it and introduces the hour. 'Accordingly' in {3} gives the employers' measures. 'The new measure' in {4} is the hour, now absorbed by the workers. 'They' in {5} are the workers, and the shorter day and overtime are the 'demands framed in its terms'.");

  pj("cv-pj-43", 2, "ADCB", [
    "Medieval paintings commonly show children as small adults, endowed with the bodily proportions, the clothing and even the grave expressions of grown men and women.",
    "Some historians have taken this convention as evidence that the period had no notion of childhood as a separate stage of life.",
    "Others object that the inference confuses a style of painting with a state of mind, and point to letters in which parents grieve bitterly for infants.",
    "The disagreement is instructive, because it shows how hazardous it is to read the feelings of a society directly from its art."
  ], ["23", "34", "12"],
    "{1} describes the paintings. 'This convention' in {2} refers to them, and 'Some historians' draw an inference. 'Others object that the inference' in {3} needs {2}. 'The disagreement' in {4} needs both groups.");

  pj("cv-pj-44", 3, "BDAC", [
    "An average is a convenient fiction, a single number that stands in for a whole population without describing any one member of it.",
    "The fiction does little harm when the members cluster closely around it, as the heights of adult men cluster around a typical height.",
    "It becomes seriously misleading when the population is lopsided, as incomes are, with a great many small values and a few enormous ones.",
    "In such a case most people fall below the average, and a rise in it may record nothing more than further gains by those already at the top."
  ], ["23", "34", "12"],
    "{1} calls the average a fiction. 'The fiction' in {2} follows and gives the harmless case. 'It becomes seriously misleading' in {3} gives the harmful case. 'In such a case' in {4} must follow the lopsided case directly; after {2} it would say that most men are below average height.");

  pj("cv-pj-45", 3, "CAEBD", [
    "No central office could ever collect the knowledge needed to run an economy, because that knowledge is scattered among millions of people and changes daily.",
    "Much of it, moreover, is of a kind that cannot be written down at all, such as a trader's sense of which customers will pay on time.",
    "Prices offer a way around the difficulty, for they condense what all these people know into a signal that anyone can read.",
    "A weaver who sees the price of cotton rise need not learn whether a harvest has failed or a new demand has appeared; she simply economises on cotton.",
    "The signal works, however, only where prices are free to move, which is why controls that freeze them tend to produce shortages and queues."
  ], ["23", "12", "34"],
    "{1} states the difficulty. 'Much of it, moreover' in {2} adds to it. 'The difficulty' in {3} needs both and introduces prices as a 'signal'. {4} illustrates the signal at work. 'The signal works, however, only where' in {5} qualifies what the example has shown.");

  /* ---------- Odd Sentence Out ----------
     sents: the four sentences of the paragraph in their logical order, then the odd one.
     key:   the number each of the five gets on screen ("24153": the odd one is shown as sentence 3).
     e:     explanation; {1}..{4} are the on-screen numbers of the four linked sentences, {X} of the odd one. */
  var fo = G.add("Verbal", "Odd Sentence Out", "C"), no = 0;
  function oso(id, d, key, sents, e) {
    if (sents.length !== 5 || key.split("").sort().join("") !== "12345") throw new Error("bad key " + id);
    var shown = [], map = {}, i;
    for (i = 0; i < 5; i++) { shown[+key[i] - 1] = sents[i]; map[i < 4 ? i + 1 : "X"] = key[i]; }
    var odd = +key[4], others = [1, 2, 3, 4, 5].filter(function (x) { return x !== odd; });
    var drop = others[no++ % 4];
    var nums = [1, 2, 3, 4, 5].filter(function (x) { return x !== drop; });
    var q = "Five sentences are given below. Four of them, when arranged properly, form a coherent paragraph. Which sentence does not belong?\n\n" +
      shown.map(function (s, j) { return (j + 1) + ". " + s; }).join("\n");
    fo(id, d, q, nums.map(function (x) { return "Sentence " + x; }), nums.indexOf(odd), fill(e, map));
  }

  oso("cv-oo-01", 2, "23451", [
    "For the price of a single cup, a seventeenth-century Londoner gained entry to a room stocked with newspapers and with men willing to discuss them.",
    "Particular houses came to be associated with particular trades, so that shipowners gathered in one and dealers in company shares in another.",
    "Out of these specialised gatherings grew institutions that still exist, including a famous insurance market that keeps the name of its original proprietor.",
    "The coffee house thus served less as a place of refreshment than as an exchange where commercial intelligence circulated before any formal market existed.",
    "The beans themselves were imported at great expense from Arabian ports, until European powers established plantations in their own tropical colonies."
  ], "Sentences {1}, {2}, {3} and {4} describe the coffee house as a place where commercial news was exchanged: access for the price of a cup, houses specialising by trade, institutions growing from them, and the summary with 'thus'. Sentence {X} is about where the beans came from, the supply of the commodity and not the role of the coffee house.");

  oso("cv-oo-02", 3, "12354", [
    "Before a scientific paper is published, it is normally sent to two or three specialists who assess whether its methods support its conclusions.",
    "These referees work from the manuscript alone and almost never see the raw data or repeat the experiments it describes.",
    "In trials where papers seeded with deliberate errors were submitted, most referees consequently failed to notice the majority of the planted mistakes.",
    "Publication after review should therefore be read as a sign that a claim is plausible to experts, not as a certificate that it is true.",
    "The number of journals has grown so quickly that editors now struggle to find specialists willing to referee without payment."
  ], "The paragraph is about how much assurance review can give: what referees do ({1}), what they cannot see ({2}), the errors they 'consequently' miss ({3}) and what publication 'therefore' means ({4}). Sentence {X} also concerns referees, which makes it tempting, but its subject is the shortage of willing referees. It says nothing about the reliability of their verdicts, and the 'therefore' of {4} does not rest on it.");

  oso("cv-oo-03", 2, "31524", [
    "Students who take lecture notes by hand tend to do better on questions of understanding than those who type, although the typists record far more words.",
    "The slowness of the pen appears to be the advantage, since a writer who cannot keep up must decide what matters and rephrase it.",
    "A typist, able to capture nearly every sentence, is tempted to transcribe the lecture without having to think about it.",
    "What is gained in completeness is thus lost in processing, and it is the processing that makes material stick.",
    "A screen open in a lecture hall has also been found to lower the test scores of students seated behind it, who are distracted by its display."
  ], "In the order {1}, {2}, {3}, {4} the sentences give a finding and its explanation: handwriting forces selection, typing permits mindless transcription, so completeness costs processing. Sentence {X} is about laptops too, but its mechanism is the distraction of other students, which has nothing to do with how the note-taker processes the lecture.");

  oso("cv-oo-04", 3, "13452", [
    "Central banks watch not only how fast prices are rising but also how fast households and firms expect them to rise.",
    "Workers who anticipate higher prices bargain for higher wages, and firms that anticipate higher costs raise their prices in advance, so the expectation helps to fulfil itself.",
    "A bank that is trusted to keep inflation low therefore has an easier task, because the belief that prices will be stable restrains the behaviour that would unsettle them.",
    "This is why the public statements of central bankers are drafted so carefully: what they say about the future is itself an instrument of policy.",
    "Unanticipated inflation reduces the real burden of existing debts and so transfers wealth from those who lent money to those who borrowed it."
  ], "Sentences {1}, {2}, {3} and {4} are about expectations of inflation: why they matter, how they fulfil themselves, why credibility helps and why words are a tool. Sentence {X} is about an effect of inflation itself, the transfer from lenders to borrowers, and concerns inflation that was not expected at all.");

  oso("cv-oo-05", 2, "12345", [
    "Animals that colonise islands often change size over the generations, and they do so in a strikingly regular way.",
    "Small ones such as rodents tend to become larger, since the predators that made it useful to be small and hidden are usually absent.",
    "Large mammals such as elephants and deer tend to become smaller, because a restricted territory cannot feed many big bodies.",
    "Fossils of elephants no taller than a pony and of rats the size of cats, found on islands in several oceans, record both tendencies.",
    "Island species are also unusually prone to extinction once people arrive, having evolved little fear of hunters."
  ], "Sentence {1} announces a regular change in size, sentences {2} and {3} give the two directions with their causes, and {4} gives fossil evidence for 'both tendencies'. Sentence {X} is about island species as well, but it concerns their extinction, not their size.");

  oso("cv-oo-06", 3, "12453", [
    "The law treats a company as a person distinct from the people who own it, able to hold property, sign contracts and be sued in its own name.",
    "Because the debts are the company's and not theirs, the owners stand to lose only what they paid for their shares.",
    "That limit on their losses made it safe for strangers to invest in ventures they could not supervise.",
    "Railways, canals and steelworks, which needed more capital than any family possessed, were financed in exactly this way.",
    "Some courts have extended to companies protections, such as freedom of expression, that were originally framed with human beings in mind."
  ], "The chain {1}, {2}, {3}, {4} runs from legal personality to limited loss ('the debts are the company's'), to safe investment ('that limit on their losses') and to the financing of large works ('in exactly this way'). Sentence {X} starts from the same idea of the company as a person but turns to its constitutional rights, which play no part in the argument about raising capital.");

  oso("cv-oo-07", 2, "15342", [
    "Birds that migrate across continents do not rely on a single means of finding their way.",
    "When cloud hides both sun and stars, they fall back on the earth's magnetic field, which they appear able to sense directly.",
    "On clear nights they orient by the stars, learning as fledglings which part of the sky stays fixed while the rest rotates.",
    "By day they steer by the sun, correcting for its movement across the sky with an internal sense of time.",
    "Many of these travellers break their journey at wetlands, and the draining of such sites has reduced their numbers sharply."
  ], "Sentence {1} says the birds have several means of navigation; {4}, {3} and {2} give them in turn: sun, stars, and the magnetic field when both are hidden. Sentence {X} is about stopover sites and falling numbers, a matter of conservation and not of navigation.");

  oso("cv-oo-08", 3, "41352", [
    "Money already spent on a project cannot be recovered whatever is decided next, and so it ought to have no bearing on whether the project continues.",
    "People nonetheless persist with failing ventures precisely because of what they have already put in, as though further spending could redeem the earlier outlay.",
    "Part of the reason is that stopping converts a possible loss into a certain one and exposes the original decision as an error.",
    "The pull is strongest in organisations, where the manager who approved a venture is usually the one asked to judge whether it should be abandoned.",
    "The cost of the best alternative forgone is similarly overlooked in many decisions, because it never appears as an entry in any account."
  ], "In the order {1}, {2}, {3}, {4} the sentences state that past spending should be ignored, that people cling to it anyway, why, and where the pull is strongest. Sentence {X} is about a different cost, the alternative forgone. Its 'similarly overlooked' does not fit either: the paragraph's complaint is that spent money is given too much weight, not that it is overlooked.");

  oso("cv-oo-09", 2, "31425", [
    "Before printing, a scribe might spell the same word in three ways on one page without anyone thinking him careless.",
    "Printers, who had to set type quickly and wished their books to sell in every county, settled on fixed spellings, generally those of the capital.",
    "As printed books multiplied, those spellings hardened into rules that schoolmasters could enforce.",
    "Speech went on changing all the same, which is why English is written today roughly as it was pronounced five centuries ago.",
    "The press also brought the price of a book within the reach of households that had never owned one."
  ], "Sentences {1}, {2}, {3} and {4} trace how printing fixed spelling: free variation, printers' conventions, rules, and the gap that opened as speech moved on. Sentence {X} is about another effect of the press, cheaper books, and has no bearing on spelling.");

  oso("cv-oo-10", 2, "23451", [
    "Many historians dismiss questions about what might have happened as idle speculation, unworthy of a discipline founded on evidence.",
    "Yet to claim that an assassination caused a war is to claim that, had the shot missed, the war would not have come when it did.",
    "Every statement of cause thus carries an unspoken alternative past inside it, whether or not the historian acknowledges it.",
    "The honest course is to state that alternative openly and to test it against what people at the time regarded as possible.",
    "Novelists have found a large readership for stories set in worlds where a famous battle went the other way."
  ], "Sentences {1}, {2}, {3} and {4} argue that historians who scorn 'what if' questions rely on them whenever they name a cause, and should make them explicit. Sentence {X} is about alternative pasts in fiction and their popularity. It adds nothing to the argument about causal claims in history.");

  oso("cv-oo-11", 3, "13452", [
    "A vaccine protects more people than those who receive it.",
    "Once a large enough share of a population is immune, an infected person is unlikely to meet anyone to whom the disease can be passed, and outbreaks die out.",
    "The share required rises with the contagiousness of the disease, and for measles it is about nineteen people in twenty.",
    "Infants too young to be immunised therefore depend for their safety on the decisions of the adults around them.",
    "Each dose trains the body's defences by exposing them to a harmless fragment or a weakened form of the microbe."
  ], "The paragraph is about protection at the level of the population: the claim in {1}, the mechanism in {2}, the threshold in {3} ('the share required') and the consequence for infants in {4}. Sentence {X} explains how a vaccine works inside one body, which is exactly the individual protection the paragraph is looking beyond.");

  oso("cv-oo-12", 3, "12453", [
    "Figures of speech are usually regarded as decoration, but the comparisons a society uses habitually also guide what its members think and do.",
    "Serious illness, for example, is routinely described as a war in which the patient fights, wins ground or finally loses the battle.",
    "The description implies that recovery is a matter of courage and effort, and therefore that those who die did not struggle hard enough.",
    "Physicians report that patients whose treatment fails often feel a guilt that the military vocabulary has taught them.",
    "Poets, by contrast, value a comparison for its freshness, and one that has passed into everyday use is said to be dead."
  ], "Sentences {1}, {2}, {3} and {4} show a habitual metaphor shaping thought: the claim, the war metaphor for illness, what it implies and the guilt it produces. Sentence {X} begins with 'by contrast' and looks like a continuation, but it is about what poets value in a metaphor. It breaks the link between 'described as a war' and 'the description implies'.");

  oso("cv-oo-13", 2, "23415", [
    "Landscape architects lay out footpaths in tidy geometrical patterns, and pedestrians promptly ignore them, wearing bare tracks across the grass wherever the shorter route lies.",
    "Such tracks are usually treated as damage, to be discouraged with fences and notices.",
    "A few campuses have taken the opposite course, leaving new lawns unpaved for a year and then laying stone along the lines that walkers had traced.",
    "The practice treats the behaviour of users as information for the designer and not as disobedience to be corrected.",
    "Lawns themselves are increasingly questioned, since they consume water and fertiliser on a scale few cities can justify."
  ], "Sentences {1}, {2}, {3} and {4} are about paths worn by walkers: how they arise, the usual response, the opposite response and what it implies about design. Sentence {X} shares the word 'lawns' but is about the environmental cost of grass.");

  oso("cv-oo-14", 3, "13452", [
    "An estimate is pulled towards whatever number a person happened to have in mind just before making it.",
    "In laboratory studies, even a figure produced in plain view by a spun wheel shifted subjects' guesses about quite unrelated quantities.",
    "Negotiators exploit the tendency by opening with an extreme demand, knowing that every counter-offer will be measured against it.",
    "Nor does expertise give protection: property valuers shown different listing prices for the same house produced different valuations, while insisting the listing had not influenced them.",
    "People also feel a loss more keenly than a gain of equal size, which makes sellers reluctant to accept less than they originally paid."
  ], "The paragraph is about one bias, the pull of an initial number: the claim ({1}), the laboratory evidence ({2}), its use in bargaining ({3}) and its hold on experts ({4}). Sentence {X} describes a different bias, the extra weight given to losses. Prices and sellers appear in it, but no initial number is doing the work.");

  oso("cv-oo-15", 2, "41235", [
    "A centimetre of fertile topsoil takes several centuries to form from weathered rock and decayed vegetation.",
    "Ploughing leaves that soil bare to wind and rain, which can carry off in a decade what took a thousand years to accumulate.",
    "More than one ancient society that farmed its hillsides intensively is thought to have declined as its fields thinned.",
    "Methods that leave crop residues on the surface and disturb the ground as little as possible slow the loss considerably.",
    "Soils also hold more carbon than the atmosphere and all living plants together, a fact of growing interest to climate scientists."
  ], "Sentences {1}, {2}, {3} and {4} are about the loss of topsoil: slow formation, rapid erosion under the plough, the historical cost and the remedy. Sentence {X} is about soil as a store of carbon, a different property altogether.");

  oso("cv-oo-16", 3, "14352", [
    "A finding is conventionally called significant if a result at least as striking would arise by chance less than once in twenty times.",
    "Since journals prefer to print positive results, it is the lucky one in twenty that is published, while the nineteen failures stay in a drawer.",
    "A researcher who tests twenty unrelated hypotheses can therefore expect one of them to pass the test even if all are false.",
    "This selective record goes far towards explaining why so many celebrated findings disappear when other laboratories try to repeat them.",
    "An effect can also pass the test comfortably and still be far too small to be of any practical importance."
  ], "Read as {1}, {3}, {2}, {4}, the sentences form one argument: the one-in-twenty convention, the false result expected from twenty tests, the publication of that lucky one, and the failure of such findings to repeat. Sentence {X} raises a separate weakness of the test, that a significant effect may be trivially small. That has nothing to do with chance results or failed repetitions.");

  oso("cv-oo-17", 2, "13452", [
    "Tea is so bound up with daily life in India that it is hard to believe the habit is barely a century old.",
    "Until the early 1900s nearly the whole crop was shipped abroad, and few Indians outside the estates had tasted it.",
    "When export prices collapsed, growers turned to the home market, setting up stalls at railway stations and sending demonstrators from town to town.",
    "Customers took to the drink but not to the recommended recipe, boiling the leaves with milk, sugar and spices instead.",
    "The estates had been staffed by labourers recruited from distant provinces under contracts that left them little freedom to leave."
  ], "Sentences {1}, {2}, {3} and {4} tell how Indians came to drink tea: a recent habit, an export crop, a campaign for the home market, and the local recipe. Sentence {X} is about the labour system on the estates. It follows on the word 'estates' but leaves the subject of tea drinking.");

  oso("cv-oo-18", 3, "12453", [
    "A scientific model is built by leaving things out, and its usefulness depends on the omissions as much as on what is kept.",
    "The frictionless surface of elementary mechanics exists nowhere, yet by ignoring friction it lets the student see the law that friction obscures.",
    "To complain that such a model is unrealistic is therefore to mistake its purpose, much as one might complain that a map is smaller than the country.",
    "The proper question is whether what has been omitted makes a difference to the particular conclusion being drawn.",
    "Faster computers now allow researchers to simulate systems with millions of interacting parts."
  ], "Sentences {1}, {2}, {3} and {4} defend simplification: models omit on purpose, the frictionless surface shows why, the charge of unrealism misses the point, and the right test is whether the omission matters. Sentence {X} is about models that include more and more detail, which is a development in computing and not part of this defence. It also separates 'such a model' from the frictionless surface it refers to.");

  oso("cv-oo-19", 3, "12453", [
    "Talk of the will of the majority assumes that, on any question, there is one outcome that most voters prefer to every other.",
    "With three or more options this need not be so: a majority may prefer the first to the second, the second to the third and yet the third to the first.",
    "Where preferences circle in this manner, the winner is settled by the order in which the options are put to the vote.",
    "Whoever controls the agenda can then obtain the result he wants while every ballot is honestly cast and counted.",
    "A low turnout raises a doubt of another kind, for a result decided by a third of the electorate can hardly speak for the whole."
  ], "The chain {1}, {2}, {3}, {4} is about cyclical preferences: the assumption, the cycle, the role of voting order ('in this manner') and the power of the agenda-setter. Sentence {X} is also a doubt about majority rule, but it is about how many people vote, not about how their preferences combine, and 'in this manner' cannot follow it.");

  oso("cv-oo-20", 2, "23451", [
    "For most of history the difficulty with food was not growing it but keeping it edible until the next harvest.",
    "One widespread answer was to let harmless microbes work on it first, since the acid or alcohol they produce keeps more dangerous organisms out.",
    "Cabbage, milk, soya beans and fish were all preserved in this manner by peoples who had no contact with one another.",
    "The sour and pungent flavours that resulted were at first merely tolerated, and are now sought out long after the need for them has passed.",
    "Mechanical refrigeration, which cools by forcing a compressed gas to expand, reached ordinary kitchens only in the twentieth century."
  ], "Sentences {1}, {2}, {3} and {4} are about fermentation: the problem of keeping food, the microbial answer, its spread and the taste it left behind. Sentence {X} is about how and when refrigeration arrived. It may explain why 'the need has passed', but it describes a different technology and nothing in the other four depends on it.");

  oso("cv-oo-21", 3, "13452", [
    "Dividing a trade into many small operations multiplies output, because each worker grows quick at his one task and wastes no time passing between tasks.",
    "The economist who first analysed this gain was equally clear about its price, which was paid by the worker.",
    "A man who spends his life repeating one or two motions, he wrote, has no occasion to exercise his understanding and gradually loses the habit of doing so.",
    "It was to offset this damage that he urged governments to provide schooling for the children of the labouring poor.",
    "How far the division can go depends on the size of the market, since a village offers too few customers to occupy a specialist."
  ], "The chain {1}, {2}, {3}, {4} moves from the gain of dividing labour to its human price ('this gain', 'its price'), to the damage ('he wrote') and to the remedy ('this damage'). Sentence {X} is about what limits the division of labour, the size of the market. Placed after {1} it also cuts 'this gain' off from the gain it refers to.");

  oso("cv-oo-22", 2, "34521", [
    "Artificial light has altered the night for many species that depend on darkness.",
    "Newly hatched sea turtles, which find the water by its faint glow, crawl inland towards street lamps and die there.",
    "Migrating birds are drawn off course by illuminated towers and circle them until they are exhausted.",
    "Moths that should be pollinating night-flowering plants spend the hours of darkness around lamps instead.",
    "Astronomers, for their part, have had to move their largest telescopes to deserts and mountain tops far from any city."
  ], "Sentence {1} makes a claim about species that depend on darkness, and {2}, {3} and {4} give three animal examples. Sentence {X} is about the effect of the same light on astronomers, who are not a species harmed in the sense of {1}.");

  oso("cv-oo-23", 3, "12354", [
    "A legal ceiling on rents is meant to keep housing within the reach of people on modest incomes.",
    "Its first effect is the intended one, since those who already hold a tenancy pay less than the market would have charged them.",
    "Over the following years, however, owners let buildings decay or convert them to other uses, and fewer new flats are built for letting.",
    "The gains thus go to whoever was housed when the ceiling was imposed, while later arrivals, often poorer, find nothing to rent.",
    "Cash allowances paid directly to poor tenants are an alternative, though an expensive one that is difficult to confine to those in need."
  ], "Sentences {1}, {2}, {3} and {4} follow the effects of a rent ceiling through time: the aim, the first effect, the later shrinking of supply and who gains in the end. Sentence {X} weighs a different policy. 'The gains thus go' draws its conclusion from the shrinking supply, not from anything said about allowances.");

  oso("cv-oo-24", 2, "12345", [
    "Modern surgery involves so many steps that even an experienced team will occasionally omit one of them.",
    "Hospitals that required staff to read aloud a short list of basic precautions before each operation recorded markedly fewer complications.",
    "Senior surgeons often resisted the list at first, regarding it as an insult to their training.",
    "Pilots, whose training is no less rigorous, have accepted such lists for decades, having learned that expertise does not prevent lapses of memory.",
    "Infections acquired in hospital are increasingly caused by bacteria that no longer respond to the usual drugs."
  ], "Sentences {1}, {2}, {3} and {4} are about checklists: the problem of omitted steps, the list that reduced complications, the resistance to it and the example of pilots. Sentence {X} is about drug-resistant infections, a hospital problem that no checklist argument touches.");

  oso("cv-oo-25", 3, "12453", [
    "A monument is an attempt by one generation to tell its successors what they ought to remember.",
    "Its makers cannot control how it will be read, however, because the public that passes it changes while the stone does not.",
    "A general raised on a pedestal as a liberator may thus come to be seen, a century later, as an oppressor.",
    "Quarrels over whether such a figure should remain are therefore arguments about present values conducted in the vocabulary of history.",
    "Some communities commemorate through annual rites instead of statues, and memories kept in this way have often outlasted those cast in bronze."
  ], "The chain {1}, {2}, {3}, {4} is about the changing meaning of a monument: the intention, the loss of control, the example ('thus') and the nature of the resulting quarrels ('such a figure'). Sentence {X} compares rites with statues as ways of remembering, which is a question of durability and not of changing interpretation.");

  oso("cv-oo-26", 3, "12354", [
    "It seems obvious that a country less efficient than its neighbour at producing every single good can have nothing to gain from trading with it.",
    "The intuition is mistaken, because what matters is not whether a country is better at something but what it gives up in order to do it.",
    "A lawyer who types faster than her secretary still does well to employ him, since each hour she spends typing costs her an hour of legal fees.",
    "In the same way, the less efficient country gains by concentrating on the goods in which its disadvantage is smallest.",
    "Within a country the benefits of trade are unevenly shared, and workers in industries that contract may never recover their former wages."
  ], "Sentences {1}, {2}, {3} and {4} explain why a country that is worse at everything still gains from trade: the intuition, the correction, the lawyer and the parallel ('in the same way'). Sentence {X} is about how the gains are divided inside a country. It qualifies the case for trade but is no part of the explanation, and it separates 'in the same way' from the lawyer.");

  oso("cv-oo-27", 2, "12345", [
    "Epics of many thousands of lines were performed for centuries by singers who could neither read nor write.",
    "These singers did not memorise a fixed text, as was once assumed.",
    "They commanded instead a large stock of ready-made phrases, each shaped to fill a particular part of the verse line, and assembled the story from them as they sang.",
    "A tale was consequently never told twice in the same words, growing longer before an eager audience and shorter before a restless one.",
    "After the poems were at last written down, scholars disputed for generations whether each was the work of one author or of many."
  ], "Sentences {1}, {2}, {3} and {4} explain how unlettered singers performed long epics: not by memory but by composing from stock phrases, so that each telling differed. Sentence {X} is about a later scholarly dispute over authorship, and 'consequently' in {4} follows from the stock phrases, not from that dispute.");

  oso("cv-oo-28", 3, "12453", [
    "It was once expected that engines needing less coal for each unit of work would reduce a nation's total consumption of coal.",
    "The opposite occurred, because an engine that is cheaper to run is worth installing in mines, mills and ships where it had previously been too costly.",
    "Demand for the fuel therefore grew much faster than the amount each engine saved.",
    "Lighting has followed the same course: every cheaper lamp has led people to illuminate more rooms and streets for more hours.",
    "The savings had been won chiefly by raising the pressure at which steam was used, which demanded stronger boilers."
  ], "The chain {1}, {2}, {3}, {4} shows efficiency raising total use: the expectation, the reverse outcome and its reason, the net result ('therefore') and a parallel case. Sentence {X} tells how the efficiency was achieved. That engineering detail does not bear on what happened to consumption, and it breaks the link between the reason in {2} and 'therefore' in {3}.");

  oso("cv-oo-29", 2, "32415", [
    "Newly learned material fades quickly at first, most of the loss occurring within a day or two.",
    "A review made just as the material is about to slip away restores it and, more importantly, slows the next round of forgetting.",
    "Successive reviews can therefore be spaced further and further apart, days growing into weeks and weeks into months.",
    "Repeating everything many times in a single evening, by comparison, produces a sense of mastery that does not survive the week.",
    "Going without sleep before an examination impairs attention and reasoning on the day itself."
  ], "Sentences {1}, {2}, {3} and {4} are about the timing of revision: rapid forgetting, the well-timed review, widening intervals and the contrast with cramming. Sentence {X} is about the effect of lost sleep on performance, not about how memories are retained.");

  oso("cv-oo-30", 3, "12453", [
    "An idea, once disclosed, can be copied at almost no cost, which leaves its originator little hope of recovering what it cost to develop.",
    "A patent answers this difficulty by giving the inventor, for a limited term, the sole right to exploit the invention.",
    "The remedy has a price, since during that term the invention is sold for more and used less than it otherwise would be.",
    "How long the term should last is thus the central question, for each added year buys some further incentive at the expense of the public.",
    "In several industries firms prefer to protect their discoveries by secrecy or simply by reaching the market first."
  ], "The chain {1}, {2}, {3}, {4} presents the patent as a bargain: the difficulty, the remedy ('this difficulty'), its price ('the remedy', 'that term') and the question of length. Sentence {X} is about alternatives to patenting. It does not enter into the weighing of incentive against public cost, and it separates 'the remedy' from the patent.");

  oso("cv-oo-31", 2, "23451", [
    "Snow that falls on the polar ice sheets never melts, and each year's fall is pressed into a thin layer by the next.",
    "Tiny bubbles of air are sealed into every layer as it hardens into ice.",
    "A cylinder drilled from the surface to the bedrock therefore contains samples of the atmosphere reaching back hundreds of thousands of years.",
    "Measurements of those samples show that carbon dioxide and temperature have risen and fallen together throughout that period.",
    "If these sheets were to melt entirely, the oceans would rise by tens of metres and drown most coastal cities."
  ], "Sentences {1}, {2}, {3} and {4} explain the ice sheet as a record: yearly layers, trapped air, the drilled core and what its samples show. Sentence {X} is about the consequence of the ice melting, and 'therefore' in {3} follows from the sealed bubbles, not from any melting.");

  oso("cv-oo-32", 3, "12354", [
    "In most situations a person is better off with more choices than with fewer.",
    "In a contest of wills, however, a party can gain by visibly destroying some of its own options.",
    "A commander who burns the bridge behind his troops shows the enemy that they cannot withdraw and will therefore fight to the end.",
    "His threat to stand firm, which might otherwise have been doubted, is believed precisely because he has made himself unable to abandon it.",
    "Retreating armies have likewise destroyed bridges, in order to delay the forces pursuing them."
  ], "Sentences {1}, {2}, {3} and {4} are about commitment: giving up one's own options to make a threat credible. Sentence {X} also has armies destroying bridges, and 'likewise' makes it look parallel, but there the bridge is destroyed to slow the enemy, which removes the enemy's option and not one's own. 'His threat' in {4} refers to the commander of {3}.");

  oso("cv-oo-33", 3, "23451", [
    "Competitive examinations were introduced to ensure that posts went to the able and not to the well connected.",
    "Performance in them depends heavily on preparation, however, and intensive preparation can be bought.",
    "Families with means accordingly spend on coaching what earlier generations spent on influence.",
    "Privilege is thereby handed down as before, but it now arrives with a certificate stating that it was earned.",
    "Examinations are also blamed for narrowing what schools teach, since teachers concentrate on whatever will be tested."
  ], "The chain {1}, {2}, {3}, {4} argues that examinations let wealth be converted into merit: the aim, the weakness, the response of rich families ('accordingly') and the result ('thereby'). Sentence {X} is a different criticism of examinations, their effect on the curriculum. 'Accordingly' in {3} follows from bought preparation, not from narrowed teaching.");

  oso("cv-oo-34", 2, "23451", [
    "A system in which the position of a digit fixes its value needs some way of showing that a position is empty.",
    "Early scribes simply left a gap, which made it easy to confuse numbers that differed only in the gap.",
    "Indian mathematicians went further than filling the gap with a mark: they treated the mark as a number, with rules for adding and multiplying it.",
    "Calculation with pen and paper, which had been impractical under older notations, followed from that step.",
    "Roman numerals, which have no such requirement, survive today mainly on clock faces and monuments."
  ], "Sentences {1}, {2}, {3} and {4} trace the zero: the need for a placeholder, the ambiguous gap, the mark treated as a number and what that made possible. Sentence {X} is about where Roman numerals survive, a remark on a different notation that leads nowhere in this account.");

  oso("cv-oo-35", 3, "12354", [
    "Governments are widely said to derive their authority from the consent of those they govern.",
    "Hardly any citizen, however, has ever been asked for that consent, let alone given it in so many words.",
    "The usual reply is that a person who goes on living in a country and using its roads and courts has agreed to its rule without saying so.",
    "But remaining is evidence of agreement only if departure is a real possibility, and for most people, tied by language, family and poverty, it is not.",
    "Elections supply a further claim to authority, since those who hold office have been chosen by more voters than their rivals."
  ], "The chain {1}, {2}, {3}, {4} is a debate about consent: the doctrine, the objection, the reply from continued residence and the rejoinder ('But remaining'). Sentence {X} offers a different ground of authority, election. It is not a step in the argument about whether staying counts as consent, and it separates the reply from its rejoinder.");

  /* ---------- Para Summary ---------- */
  var fs = G.add("Verbal", "Para Summary", "C");
  function ps(id, d, para, o, a, e) {
    fs(id, d, para + "\n\nWhich option best summarises the paragraph?", o, a, e);
  }

  ps("cv-ps-01", 2,
    "The steel shipping container is a plain box, and nothing about its construction would have puzzled an engineer of the nineteenth century. Its effect on trade came not from the box but from the agreement of ports, railways and shipping lines to handle boxes of identical dimensions. Once cranes, wagons and holds were built to a common size, cargo that had taken a week to load by hand could be transferred in hours, and the cost of moving goods across an ocean fell so far that distance almost ceased to matter in deciding where to manufacture. The episode suggests that the decisive innovations are sometimes not new devices but new standards, which create value only when nearly everyone adopts them.",
    ["Standard-sized containers cut loading times from a week to a few hours and sharply reduced the cost of moving goods across oceans.",
      "The container transformed trade through the general adoption of a common size and not through its design, which shows that a shared standard can matter more than a new device.",
      "The falling cost of ocean transport persuaded ports, railways and shipping lines to agree on containers of identical dimensions.",
      "Since standards matter more than devices, governments should require industries to agree on common standards as early as possible."], 1,
    "The paragraph makes two moves: the container's effect came from a shared size, and this illustrates that standards can be the decisive innovation. Only one option has both. The option about loading times and cost stops at the example. The option about falling costs persuading ports reverses cause and effect. The option about governments adds a recommendation the paragraph never makes.");

  ps("cv-ps-02", 3,
    "Experienced firefighters and chess masters often reach sound decisions in seconds, without being able to say how. This has encouraged the belief that the hunches of any seasoned professional deserve trust. But intuition is recognition: the expert has met a similar pattern before and has learned what followed. Such learning requires an environment regular enough for patterns to recur and feedback prompt enough to show whether a judgement was right. Fire-grounds and chessboards supply both. Stock markets and long-range political forecasting supply neither, and practitioners there acquire, with experience, mainly confidence. The feeling of certainty is the same in both cases, which is why it cannot itself be used to tell skilled intuition from the illusion of it.",
    ["Expert intuition is largely an illusion, because the confidence professionals feel bears no relation to the accuracy of their judgements.",
      "Firefighters and chess masters decide well within seconds because they recognise patterns that they have met before.",
      "Since intuition fails in irregular fields, forecasters of markets and politics should replace their judgement with statistical models.",
      "Intuition is trustworthy only where regular patterns and prompt feedback allow it to be learned; elsewhere experience brings confidence without skill, and the two feel the same."], 3,
    "The paragraph sets a condition for reliable intuition (regularity and feedback), contrasts fields that meet it with fields that do not, and ends on the point that confidence cannot distinguish them. The correct option carries all three. Calling intuition 'largely an illusion' ignores the fields where it works. The firefighter option covers only the first half. The option about statistical models adds advice that is not in the text.");

  ps("cv-ps-03", 2,
    "It is an article of faith in consumer societies that more choice means more freedom and therefore more satisfaction. Up to a point the evidence agrees: people offered some options are happier than people offered none. Beyond that point the relation reverses. Shoppers shown two dozen varieties of a product are less likely to buy any of them than shoppers shown six, and those who do buy report more doubt afterwards. Each additional option raises the effort of comparing and, more subtly, the number of rejected alternatives one may later regret. A wide range also removes the excuse that nothing better was available, so that disappointment is felt as a personal failure.",
    ["Choice raises satisfaction only up to a point; beyond it, further options make deciding harder and increase regret and self-blame.",
      "Shoppers who are shown two dozen varieties of a product buy less often than shoppers who are shown six.",
      "More choice makes people less satisfied, so that having no options at all is preferable to having many.",
      "Retailers would increase both their sales and their customers' satisfaction by sharply reducing the range they stock."], 0,
    "The paragraph says choice helps up to a point and then harms, and gives the reasons: effort, regret and self-blame. The shopper option is one piece of evidence. The option preferring no options contradicts 'people offered some options are happier than people offered none'. The retailer option turns the finding into advice the paragraph does not give.");

  ps("cv-ps-04", 3,
    "Biographical history attributes the turning points of the past to exceptional individuals, and its critics reply that such individuals merely ride forces, economic, demographic and technological, that would have produced much the same result without them. Neither position survives a close look at particular cases. Where many people were independently approaching the same discovery or reform, the individual who arrived first can fairly be called replaceable. Where a decision rested with one person at a moment when the alternatives were evenly balanced, as in certain wars and successions, character plainly mattered. The useful question is therefore not whether individuals shape history but under what conditions they are able to.",
    ["When many people are independently approaching the same discovery or reform, the one who reaches it first is replaceable.",
      "Impersonal forces, and not individuals, produce the turning points of history, apart from a few wars and successions.",
      "Whether an individual matters in history depends on the situation: he is replaceable where many converge on an outcome and decisive where a finely balanced choice rests with him alone.",
      "Historians have exaggerated the role of exceptional individuals because the lives of such people are easier to narrate than impersonal forces."], 2,
    "The paragraph rejects both the biographical view and its critics and replaces them with a conditional answer. The correct option states that condition in both directions. The option about impersonal forces sides with the critics and treats the other case as a minor exception, which distorts the balance. The option about the first discoverer is half the argument. The option about narration supplies a motive the paragraph never mentions.");

  ps("cv-ps-05", 2,
    "Cities are expensive, crowded and noisy, and for a century observers have predicted that cheaper communication would dissolve them. The telephone, the motorway and the internet each prompted such forecasts, and after each the largest cities grew. The explanation lies in the kind of knowledge on which advanced work depends. Routine information travels well over a wire, but judgement, trust and half-formed ideas are exchanged most readily between people who meet often and unexpectedly. Better communication increases the volume of routine exchange and so raises, not lowers, the value of the encounters that only proximity allows. Firms accordingly pay high rents to be near one another.",
    ["Forecasts that the telephone, the motorway and the internet would dissolve large cities have each proved wrong.",
      "Because firms pay high rents to be near one another, the knowledge on which advanced work depends has come to be exchanged face to face.",
      "Large cities will go on growing indefinitely, since no technology can ever replace meeting in person.",
      "Cities survive cheaper communication because subtle knowledge passes best in person, and more remote exchange makes such contact more valuable, not less."], 3,
    "The paragraph explains why the forecasts failed: tacit knowledge needs proximity, and remote communication raises the value of proximity. The correct option gives that explanation. The forecast option reports the fact without the reason. The rent option reverses the causal direction, since rents are the result. The 'indefinitely' option adds a prediction the paragraph does not make.");

  ps("cv-ps-06", 3,
    "Appeals to scientific consensus are often attacked on the ground that science is not decided by vote and that every great advance began as a minority view. Both statements are true and neither shows what it is meant to show. A consensus among researchers is not a tally of opinions but the residue left when many groups, with every incentive to overturn one another's results, have failed to do so. And although successful revolutions began with dissenters, so did a vastly larger number of errors now forgotten; being in a minority is evidence of nothing. The layperson who must act cannot assess the arguments directly, and for him the agreement of competing experts remains the best available guide, though never an infallible one.",
    ["Because science is not decided by vote, the agreement of experts settles nothing and laypeople must weigh the arguments for themselves.",
      "A scientific consensus records results that have survived the attacks of rivals, and since dissent is far more often wrong than right, it is the layperson's best guide, though a fallible one.",
      "Most of the minority views put forward in the history of science were errors that have since been forgotten.",
      "As dissenters are usually mistaken, scientists who reject the consensus of their field should not be given a public hearing."], 1,
    "The paragraph answers two objections to consensus and concludes that it is the best, though fallible, guide for a non-expert. The correct option holds both answers and the conclusion. The first option draws the opposite conclusion from the 'not decided by vote' objection. The option on forgotten errors is one supporting point. The option on denying dissenters a hearing adds a proposal that is not in the text.");

  ps("cv-ps-07", 2,
    "Defenders of unequal societies commonly argue that large gaps in income are acceptable so long as anyone can climb. The difficulty is that the two things tend to move together in the wrong direction. Comparisons across countries show that where incomes are most unequal, a child's eventual earnings are most closely tied to those of the parents. Wide gaps allow prosperous families to buy advantages, in schooling, housing and connections, that poorer families cannot match, and the rungs of the ladder grow further apart as the ladder lengthens. Inequality of outcome in one generation thus becomes inequality of opportunity in the next.",
    ["Mobility cannot excuse inequality, because the most unequal societies are the least mobile: wide gaps let prosperous families buy advantages for their children.",
      "In countries where incomes are very unequal, a child's eventual earnings are closely tied to the earnings of the parents.",
      "Low mobility is the cause of wide income gaps, since children who cannot climb remain as poor as their parents were.",
      "Governments that wish to give every child a fair start must therefore redistribute income on a large scale."], 0,
    "The paragraph answers a defence of inequality by showing that inequality itself reduces mobility, and says how. The correct option has the defence, the finding and the mechanism. The option on children's earnings gives the finding alone. The option making low mobility the cause reverses the direction argued in the text. The redistribution option adds a policy conclusion.");

  ps("cv-ps-08", 3,
    "Privacy is usually pictured as a wall between what is secret and what is public, and on this picture a person who has disclosed a fact to anyone has lost any claim over it. The picture fits experience badly. A patient tells a doctor things withheld from an employer; neighbours know one's comings and goings but would be alarmed to find them compiled in a file. What people object to is seldom that information is known and nearly always that it has moved, from the setting in which it was given to one governed by different expectations. Privacy, on this view, is not secrecy but the appropriate flow of information, and a fact can be violated without ever having been hidden.",
    ["Since nearly every personal fact is already known to somebody, the idea of privacy has lost most of its meaning.",
      "People are alarmed when the scattered observations of their neighbours are gathered together in a single file.",
      "Privacy is better understood as keeping information within the setting in which it was shared than as secrecy; the injury lies in its movement to a setting with other expectations.",
      "Because privacy concerns the movement of information, the law should forbid organisations to combine data from different sources."], 2,
    "The paragraph replaces the secrecy picture with one of appropriate flow between contexts. The correct option states the replacement and where the harm lies. The first option draws the conclusion of the picture being rejected. The neighbours option is one illustration. The option on the law adds a prescription.");

  ps("cv-ps-09", 2,
    "Many religious and communal rituals are costly: they demand fasting, pain, long hours or the destruction of valuable goods, and they yield no material return. Their persistence puzzled observers who assumed that customs survive by being useful. One answer is that the cost is the use. A group that depends on cooperation is vulnerable to members who take its benefits and shirk its burdens, and professions of loyalty are cheap. A demanding rite is a profession that cannot be made cheaply; only those who value membership highly will pay. Studies of communes found accordingly that those imposing the heaviest requirements on their members lasted longest.",
    ["Communes that imposed heavy requirements on their members survived longer than those that imposed light ones.",
      "Rituals become costly because groups that have lasted a long time keep adding new and heavier demands to their customs.",
      "Costly rituals persist because their cost filters out the uncommitted and so protects cooperative groups from members who would exploit them.",
      "Costly rituals explain why religious communities are always more cooperative than secular ones."], 2,
    "The paragraph solves a puzzle: costly rites survive because the cost is a signal of commitment that free riders will not pay. The correct option states this. The commune option is the supporting evidence only. The option about long-lived groups adding demands reverses the causal direction. The comparison of religious and secular communities is not made anywhere in the text.");

  ps("cv-ps-10", 3,
    "Every wave of mechanisation has provoked the fear that machines would leave most people without work, and every such fear has so far been disappointed. Machines displaced particular tasks, but by cheapening goods they raised real incomes, and the new spending created occupations no one had foreseen. It does not follow that the process was painless or that it must continue. The weavers displaced by power looms did not become engineers; the gains went largely to their grandchildren, and a generation lived worse. Moreover the historical record covers machines that replaced muscle and routine, and it is an open question whether the same reassurance applies to machines that replace judgement.",
    ["History shows that fears of technological unemployment are unfounded, because cheaper goods raise incomes and create new occupations.",
      "Machines that replace judgement will, unlike earlier machines, leave most people permanently without work.",
      "The weavers displaced by power looms gained nothing, and the benefits of mechanisation went to their grandchildren.",
      "Mechanisation has so far created more work than it destroyed, but at a heavy cost to those displaced, and the precedent may not cover machines that replace judgement."], 3,
    "The paragraph grants the reassuring record and then qualifies it twice: the transition was painful, and the record may not extend to new kinds of machine. The correct option keeps the grant and both qualifications. The 'unfounded' option keeps only the reassuring half and so distorts the emphasis. The option predicting permanent unemployment turns 'an open question' into a claim. The weavers option is a single example.");

  ps("cv-ps-11", 2,
    "When a painting long admired as the work of a master is shown to be a forgery, its price collapses and museums remove it from their walls, although not a brushstroke has changed. Some conclude that the art world values signatures, not pictures. A more charitable reading is available. We admire a work partly as an achievement, the solving of a problem by someone who had to invent the solution. The forger, however skilled, solved a different and lesser problem: he imitated a manner that another had originated. To learn that a picture is forged is thus to learn something real about what was accomplished in making it, and the change in our estimate need not be snobbery.",
    ["The collapse in the price of an exposed forgery proves that the art world cares about signatures and not about pictures.",
      "A forgery loses its standing not out of mere snobbery but because art is valued partly as original achievement, and the forger achieved only imitation.",
      "An exposed forgery is removed from museum walls although nothing in its appearance has changed.",
      "Because the appearance of a painting is irrelevant to its worth, a forger's technical skill deserves no admiration at all."], 1,
    "The paragraph rejects the cynical reading and offers another: value depends partly on what was achieved, so discovering a forgery is discovering a real fact. The correct option gives both the rejection and the reason. The first option is the cynical view the paragraph sets aside. The museum option only restates the puzzle. The last option overstates: the text says 'partly' and 'however skilled'.");

  ps("cv-ps-12", 3,
    "A nation is a community most of whose members will never meet, and its sense of fellowship therefore cannot rest on acquaintance. It had to be produced, and the means of production were, to a large degree, print and schooling. A newspaper read each morning by hundreds of thousands gave strangers the experience of attending to the same events at the same time; a standard language taught in classrooms allowed a peasant from one province to recognise one from another as a compatriot. To call nations constructed in this sense is not to call them false. The loyalty they command is real enough to die for; the point is only that it has a history and is not a fact of nature.",
    ["Since nations were manufactured by newspapers and schools, the loyalty they inspire rests on an illusion.",
      "Newspapers gave strangers the experience of attending to the same events at the same moment.",
      "National feeling, having been produced by print and schooling, will weaken as newspapers and common schooling decline.",
      "Fellowship among the strangers who make up a nation was produced historically, largely by print and schooling; it is constructed, but no less real for that."], 3,
    "The paragraph says national fellowship was made, names the means, and insists that 'constructed' does not mean 'false'. The correct option has all three. The 'illusion' option contradicts the explicit statement that the loyalty is real. The newspaper option is one of two mechanisms. The option predicting decline adds a forecast that is not in the text.");

  ps("cv-ps-13", 2,
    "For nearly all of human history, sugar, fat and salt were scarce, and a strong appetite for them served survival: whoever found them ate as much as possible, because the next opportunity was uncertain. That appetite has been inherited by people who live among shops where these foods are cheap and always available. The desire that once guarded against starvation now drives overconsumption, and willpower is a weak opponent for a craving shaped over hundreds of thousands of years. Seen in this light, the modern rise in obesity and diabetes is less a failure of individual character than the predictable result of placing an old appetite in a new environment.",
    ["An appetite for rich food that aided survival when such food was scarce does harm now that it is plentiful, so modern diet-related disease reflects a mismatch more than weak character.",
      "Willpower is a weak opponent for cravings that were shaped over hundreds of thousands of years.",
      "Human beings evolved to overeat, which is why obesity and diabetes have been common throughout their history.",
      "As cravings for sugar, fat and salt cannot be resisted, governments must restrict the sale of foods that contain them."], 0,
    "The paragraph explains modern disease as an inherited appetite meeting a changed environment and draws the conclusion about blame. The correct option covers origin, change and conclusion. The willpower option is a subordinate remark. The option saying obesity has been common throughout history contradicts 'the modern rise'. The option on restricting sales adds a policy.");

  ps("cv-ps-14", 3,
    "The classic defence of free expression holds that truth emerges from open competition among opinions, much as good products prevail in a market. The analogy is more demanding than its users notice. Markets select well only when buyers can judge quality, and in the trade in ideas the buyer often cannot: a false claim that is simple and flattering will outsell a true one that is complicated and unwelcome. Nor is the cost of error borne by those who spread it. These defects weaken the argument that free speech reliably yields truth; they do not strengthen the case for censorship, since a censor is subject to the same failings and has, in addition, the power to make his errors compulsory.",
    ["Simple and flattering falsehoods spread more readily than complicated and unwelcome truths.",
      "Because open competition among opinions does not reliably produce truth, some authority must regulate what may be said.",
      "The market analogy overstates the power of free speech to produce truth, since audiences judge ideas poorly; yet this lends no support to censorship, which shares the defect and can impose its errors.",
      "Free expression is better defended as a right of the individual than by pointing to its good consequences."], 2,
    "The paragraph criticises the market defence of free speech and then blocks the inference to censorship. The correct option holds both halves. The option calling for an authority draws exactly the inference the last sentence rejects. The falsehoods option is one step of the criticism. The option about individual rights proposes a different defence that the paragraph never discusses.");

  ps("cv-ps-15", 2,
    "The arrangement of choices influences what people choose. Employees enrolled automatically in a pension scheme, with freedom to leave, mostly stay; those who must apply to join mostly never do. Advocates of 'nudging' conclude that institutions should set defaults that favour people's long-term interests, and they stress that no option is removed. Critics object that steering people without their awareness is manipulation however kindly meant. The objection has less force than it seems, because some default must exist: a scheme that requires application is no more neutral than one that requires withdrawal. The real issue is not whether to shape choices but who decides the direction and whether the shaping is open to scrutiny.",
    ["Employees who are enrolled automatically in a pension scheme mostly remain in it, while those who must apply mostly never join.",
      "Nudging is a form of manipulation, because it steers people without their awareness even though it removes no option.",
      "Nudges are preferable to regulation because they achieve the same results without removing anyone's freedom to choose.",
      "As some default is unavoidable and none is neutral, the real question about nudging is who sets the direction and how openly, not whether choices should be shaped."], 3,
    "The paragraph reports the debate, answers the critics by noting that a default always exists, and relocates the issue to who decides and how openly. The correct option states the answer and the relocated issue. The manipulation option presents the critics' view as the conclusion. The pension option is the opening example. The comparison with regulation is not made in the text.");

  ps("cv-ps-16", 3,
    "A government that wishes to know whether a training scheme raises earnings will naturally compare those who took it with those who did not. The comparison nearly always flatters the scheme. People who volunteer for training differ from those who do not in ways that also affect earnings: they are typically more motivated, better informed and already on a rising path. Their later success would have exceeded the others' even without the course. Adjusting for measurable differences such as age and schooling helps only partly, because motivation is not recorded in any file. This is why evaluators prize schemes in which places were allotted by lottery: chance, unlike choice, produces groups that differ in nothing but the training itself.",
    ["Comparing volunteers with non-participants overstates what a scheme achieves, because volunteers differ in unrecorded ways that also raise earnings; allotting places by chance removes the problem.",
      "Training schemes make their participants more motivated and better informed, which is why they later earn more than others.",
      "Adjusting for age and schooling cannot capture differences in motivation, because motivation is not recorded.",
      "Most government training schemes, once properly evaluated, turn out to have no effect on earnings."], 0,
    "The paragraph identifies a bias (volunteers differ beforehand), says why statistical adjustment does not cure it, and names the remedy. The correct option has the bias and the remedy. The option saying training makes people motivated reverses the direction: motivation comes before the training. The adjustment option is one step. The option that most schemes have no effect goes beyond 'flatters the scheme'.");

  ps("cv-ps-17", 2,
    "Lists of great books are often defended as the verdict of time: works that are still read after centuries, it is said, have proved their worth. But survival is not a neutral test. A text endures when it is copied, taught and reprinted, and these are decisions taken by institutions, schools, churches and publishers, with purposes of their own. Works by authors without access to such institutions were less likely to be preserved at all, and so could not compete for later esteem. This does not show that the surviving classics are undeserving. It shows that their survival is evidence of merit and of patronage together, and that the absence of a work from the list proves very little.",
    ["The classics have survived because institutions chose to promote them, and not because of any merit of their own.",
      "The survival of a classic reflects institutional backing as well as merit, so a place on the list is mixed evidence of worth and absence from it shows little.",
      "Works by authors who had no access to schools, churches or publishers were less likely to be preserved.",
      "Lists of great books should be rewritten to include the authors whom institutions neglected."], 1,
    "The paragraph qualifies the 'verdict of time' without dismissing it: survival shows merit and patronage together. The correct option keeps that balance and the point about absence. The first option denies merit altogether, against 'this does not show that the surviving classics are undeserving'. The option on excluded authors is one step. The option on rewriting the lists adds a recommendation.");

  ps("cv-ps-18", 3,
    "Managers of listed companies are frequently accused of sacrificing the future to the next quarter's results, and the usual culprit named is the impatient shareholder. The accusation deserves a more careful statement. Share prices, in principle, reflect expected profits over many years, so a market of well-informed investors would reward and not punish a promising long-term investment. The trouble is that outsiders cannot easily tell such an investment from waste, whereas a fall in current earnings is visible to all. Managers who expect to be judged on what can be seen will favour what can be seen. Short-termism, on this account, is produced less by investors' impatience than by their ignorance, and the remedy lies in better disclosure more than in exhortation.",
    ["Since share prices reflect expected profits over many years, the charge that markets make managers short-sighted is mistaken.",
      "A fall in current earnings is visible to every investor, whereas the worth of a long-term investment is not.",
      "Short-termism will end only when companies are no longer required to report their results every quarter.",
      "Corporate short-termism arises chiefly because investors cannot tell sound long-term spending from waste, not because they are impatient, and so calls for better disclosure."], 3,
    "The paragraph accepts that short-termism exists but changes its cause from impatience to ignorance, and draws the remedy. The correct option has the cause, the contrast and the remedy. The first option uses the 'in principle' sentence to deny the problem, which the paragraph does not do. The visibility option is one link in the reasoning. The option on quarterly reporting proposes a remedy that the text does not mention.");

  ps("cv-ps-19", 3,
    "Graduates earn more than non-graduates, and the standard explanation is that study makes people more productive. A rival explanation holds that a degree mainly certifies qualities, intelligence, diligence and conformity, that the student possessed before enrolling. The rival view accounts for some otherwise awkward facts. Students rejoice when a class is cancelled, though on the first theory they are being cheated of what they paid for; and the final year of a course raises earnings far more than the years before it, as if completion mattered more than content. If certification is a large part of the story, then expanding higher education may raise an individual's prospects without raising the wealth of society, since a certificate held by all distinguishes no one.",
    ["Higher education teaches nothing of use, and graduates earn more only because employers are impressed by certificates.",
      "The final year of a degree raises earnings far more than the years that precede it.",
      "A degree may raise earnings largely by certifying qualities students already had, as several facts suggest; if so, expanding education helps individuals more than it enriches society.",
      "If degrees mainly certify existing ability, public spending on universities should be cut and the money returned to taxpayers."], 2,
    "The paragraph presents the certification view, the facts that favour it and a conditional consequence for society. The correct option keeps the hedges ('may', 'largely', 'if so'). The first option turns 'a large part of the story' into 'teaches nothing', a distortion. The final-year option is one piece of evidence. The spending option adds a policy conclusion.");

  ps("cv-ps-20", 3,
    "No contract can specify what each party must do in every circumstance that may arise, and the attempt to write one would cost more than most transactions are worth. Commerce therefore depends on something contracts cannot supply: the expectation that the other side will behave reasonably in situations the document did not anticipate. Where that expectation is widely held, strangers can do business quickly and cheaply. Where it is absent, dealings are confined to relatives and long acquaintances, or are hedged with guarantees, inspections and lawsuits that consume resources without producing anything. Differences in the general level of trust thus help to explain why societies with similar laws and similar endowments have grown at very different rates.",
    ["Societies that have grown rich develop high levels of trust, which in turn makes detailed contracts unnecessary.",
      "Because contracts are bound to be incomplete, trade relies on trust; where trust is common exchange is cheap, where it is scarce exchange is costly, and this helps to explain differences in growth.",
      "Where trust is lacking, business is confined to relatives or burdened with guarantees, inspections and lawsuits.",
      "Trust between strangers is created by strong courts that punish those who break their agreements."], 1,
    "The paragraph argues from incomplete contracts to the need for trust, to the cost of exchange, to growth. The correct option follows the whole chain. The first option reverses the direction, making trust a result of wealth. The option on relatives and lawsuits describes only the low-trust case. The option on courts adds a source of trust that the paragraph never discusses.");

  ps("cv-ps-21", 3,
    "A census is commonly understood as a count of groups that already exist. In practice the act of counting helps to bring them into being. To be enumerated, people must be assigned to categories, and the categories must have sharp edges that everyday life often lacks: a villager who thought of himself in terms of lineage, trade or locality was required to declare a single religion or caste from a printed list. Once published, the totals acquired consequences. Seats, jobs and funds were distributed according to them, leaders arose to speak for each column of the table, and people learned to see themselves in the terms by which they had been counted. Identities that the census claimed merely to record, it had in part hardened and in some cases created.",
    ["By forcing people into sharp categories and attaching rewards to the totals, the census hardened, and sometimes created, the identities it claimed only to record.",
      "Group identities such as religion and caste did not exist until census officials invented them.",
      "When seats, jobs and funds were distributed by census totals, leaders arose to speak for each category.",
      "Rulers designed the categories of the census with the deliberate aim of dividing the people they governed."], 0,
    "The paragraph says counting requires sharp categories, the totals carry rewards, and identities are thereby hardened and partly created. The correct option keeps the mechanism and the careful 'hardened, and sometimes created'. The option that identities did not exist before overstates 'in part' and 'in some cases'. The leaders option is one consequence. The option about deliberate division adds an intention the text does not attribute to anyone.");

  ps("cv-ps-22", 2,
    "The thresholds that define conditions such as high blood pressure and raised blood sugar have been lowered repeatedly, and each revision turns millions of people who felt well into patients. The intention is to catch disease early, and for those at the upper end of the old 'normal' range early treatment may help. For those barely over the new line the arithmetic is less favourable: their risk was low to begin with, so treatment can reduce it only slightly, while the side effects, costs and anxiety of being labelled ill are incurred in full. As definitions widen, the average benefit of a diagnosis falls and the proportion of people harmed more than helped rises.",
    ["Each lowering of a diagnostic threshold turns millions of people who felt well into patients.",
      "Early treatment of raised blood pressure and blood sugar does more harm than good.",
      "Lower thresholds draw in people at low risk, who gain little from treatment but bear its full burdens, so each widening brings less average benefit and more net harm.",
      "Thresholds have been lowered mainly because treating larger numbers of people is profitable."], 2,
    "The paragraph explains why widening a definition yields diminishing benefit: the newly included have little risk to reduce but bear all the costs. The correct option states the mechanism and the result. The first option is the opening fact. The option that early treatment does more harm than good ignores those for whom 'early treatment may help'. The profit option adds a motive that is not in the text.");

  ps("cv-ps-23", 3,
    "Large-scale philanthropy is praised as generosity, and the praise is often deserved. It is nonetheless a form of power. A foundation that funds schools, clinics or research decides which problems are addressed and by what methods, and unlike a government it answers to no electorate, while unlike a firm it faces no customers who can go elsewhere. Its mistakes are therefore corrected slowly, if at all. Where gifts are deducted from taxable income, moreover, part of what is given is revenue the public would otherwise have spent through its own representatives. None of this is an argument against giving. It is an argument that giving on this scale shapes public life and deserves the scrutiny applied to other institutions that do so.",
    ["Large-scale philanthropy is less an act of generosity than a way for the wealthy to avoid taxes and accountability.",
      "Where gifts are deducted from taxable income, part of what is given is revenue that the public would otherwise have spent.",
      "Because foundations answer to nobody, the tax deductions allowed on large gifts ought to be abolished.",
      "Large-scale philanthropy, though often generous, is an unaccountable and partly tax-funded power over public priorities, and so deserves scrutiny, not rejection."], 3,
    "The paragraph grants the generosity, argues that such giving is unaccountable power partly paid for by the public, and concludes with scrutiny, explicitly 'not an argument against giving'. The correct option keeps every part. The first option drops the concession and distorts the tone. The tax option is one point. The abolition option adds a remedy the paragraph does not propose.");

  ps("cv-ps-24", 2,
    "The landscapes that modern conservation first set out to protect were described as wilderness, land untouched by human beings. Most were nothing of the kind. Forests admired for their open, park-like appearance had been kept that way by generations of deliberate burning; grasslands owed their composition to herding and hunting. When the people responsible were removed in order to keep these places 'natural', the landscapes began to change, often in ways the conservationists disliked: undergrowth thickened, fires became fiercer, and favoured species declined. Protecting such places has turned out to require not the exclusion of human activity but the continuation of particular kinds of it.",
    ["Forests admired for their open appearance had been kept open by generations of deliberate burning.",
      "Many landscapes valued as wild had been shaped by their inhabitants, so removing those people changed them; preserving them means continuing certain human practices.",
      "Conservationists removed the inhabitants of protected landscapes because those landscapes had begun to change for the worse.",
      "Traditional inhabitants are always better guardians of a landscape than the governments that displace them."], 1,
    "The paragraph corrects the idea of untouched wilderness, shows what happened when people were removed and concludes that protection needs some human activity. The correct option has all three steps. The burning option is one example. The option saying people were removed because the land had begun to change reverses the sequence. The 'always better guardians' option generalises far beyond the text.");

  ps("cv-ps-25", 3,
    "It is tempting to describe the abolition of slavery and the extension of rights to women as discoveries, moments at which humanity at last perceived truths that had always been there. The description flatters us. The arguments against slavery were available and were stated in the ancient world; what was missing was not insight but motive. Reform came when the people harmed acquired the means to make their exclusion costly, or when economic change made the old arrangement less profitable to those who had defended it. Arguments mattered, but chiefly by giving shape and respectability to demands already backed by pressure. Anyone who expects further moral progress from reasoning alone should find this history sobering.",
    ["Moral arguments have played no part in reform, which has resulted from economic change alone.",
      "The arguments against slavery had already been stated in the ancient world.",
      "Since reform follows interest, rights that are recognised today will be withdrawn once they cease to be profitable.",
      "Reforms such as abolition owed less to new moral insight than to pressure and changed interests, with argument in a supporting role, so reasoning alone is unlikely to bring further progress."], 3,
    "The paragraph denies that reform was a discovery, credits pressure and interest, gives argument a secondary role and draws a sober lesson. The correct option has all of this. 'No part' contradicts 'arguments mattered'. The ancient-world option is one piece of evidence. The option predicting that rights will be withdrawn adds a claim found nowhere in the paragraph.");

  ps("cv-ps-26", 2,
    "A recommendation system is built to predict what a user will choose next, and it learns from what users chose before. This sounds like a neutral service, the automation of a helpful shop assistant. But the system's predictions also alter the behaviour it predicts. Items shown prominently are chosen more often simply because they are seen; those choices are recorded as evidence of preference; and the items are then shown more prominently still. Over many rounds a small initial lead, which may have arisen by chance, is amplified into dominance, while equally good alternatives never receive the exposure needed to be tested. What the system reports as popular taste is partly its own echo.",
    ["Because recommendation systems learn from choices that they themselves influence, they magnify early leads and present popularity they partly produced as if it were independent taste.",
      "Items that are displayed prominently are chosen more often simply because they are seen.",
      "Users' settled preference for popular items leads recommendation systems to display those items more prominently.",
      "Recommendation systems are designed to favour the products that earn most for the companies that run them."], 0,
    "The paragraph describes a feedback loop: display causes choice, choice is read as preference, preference causes more display. The correct option states the loop and its result. The display option is one link. The option beginning with users' settled preference makes taste the cause, which is the neutral picture the paragraph rejects. The option about company earnings adds a motive not mentioned.");

  ps("cv-ps-27", 3,
    "Water for irrigation is supplied in many countries at a small fraction of what it costs to deliver, on the principle that farmers are poor and food must be cheap. The principle is generous and its effects are not. A resource that is nearly free is used as if it were limitless: thirsty crops are grown in dry regions, channels are left unlined, and fields are flooded where a trickle would do. The largest share of the subsidy, being proportional to water used, goes to those with the most land. Meanwhile the supplying agency, starved of revenue, cannot maintain its canals, and it is the farmers at the far end, usually the poorest, whose supply fails first. A policy adopted for the sake of the poor thus ends by wasting the resource and favouring the better off.",
    ["Irrigation subsidies are wasteful because the poor farmers who receive most of the benefit use water carelessly.",
      "Irrigation water should be sold at its full cost and poor farmers compensated with direct payments.",
      "Supplying irrigation water far below cost, though meant to help poor farmers, encourages waste, rewards large landholders most and runs down the system on which the poorest depend.",
      "When canals are not maintained, the farmers at the far end, who are usually the poorest, lose their supply first."], 2,
    "The paragraph contrasts the generous aim with three effects: waste, a subsidy tilted to the land-rich, and decay that hits the poorest. The correct option lists the aim and all three. The first option wrongly says the poor receive most of the benefit. The full-cost option adds a proposal. The canal option is one of the three effects.");

  ps("cv-ps-28", 2,
    "For most of history, forgetting was the default and remembering took effort: records had to be written, copied and stored, and most of what people said and did left no trace. Digital technology has reversed the relation. Storage is now so cheap that keeping everything costs less than deciding what to discard, and retrieval is a matter of seconds. The change is usually celebrated, but forgetting had its uses. It allowed people to outgrow youthful errors, and it let communities extend second chances because the details of old offences faded. A society in which every remark and misstep remains permanently searchable may find its members more cautious, less forgiving, and less willing to change their minds in public.",
    ["Storage is now so cheap that keeping everything costs less than deciding what to throw away.",
      "People have become more cautious and less forgiving, which is why they now keep permanent records of what others say and do.",
      "Digital storage has made remembering the default, and this may cost society what forgetting provided: the room to outgrow mistakes, to forgive and to change.",
      "The law should therefore require that personal information be erased after a fixed number of years."], 2,
    "The paragraph describes the reversal from forgetting to remembering and warns of what may be lost. The correct option has the reversal and the possible cost, keeping the tentative 'may'. The storage option explains only why the reversal happened. The option making caution the reason for record-keeping reverses the causal direction. The option on the law adds a remedy.");

  ps("cv-ps-29", 3,
    "In certain occupations a small difference in ability produces an enormous difference in reward. The explanation has two parts. First, buyers in these fields do not regard a lesser performer as a partial substitute for a better one: nobody wants to hear several mediocre singers in place of one excellent one. Second, technology allows the best performer to serve nearly the whole market at once, since a recording costs no more to copy for the millionth listener than for the first. Where both conditions hold, the leader takes most of the revenue and the nearly-as-good take very little. As recording and broadcasting extend to more activities, the same pattern appears among lecturers, lawyers and designers who were once protected by distance.",
    ["The best performers earn enormously more than their rivals because they are enormously more able.",
      "Where quality cannot be made up by quantity and technology lets the best serve the whole market, small gaps in ability become huge gaps in reward, and the pattern spreads as that technology does.",
      "A recording costs no more to copy for the millionth listener than for the first, so one singer can serve a whole market.",
      "The rewards of top performers are unjust and ought to be reduced by taxation."], 1,
    "The paragraph gives two conditions under which small differences in ability produce huge differences in reward, and notes that the pattern is spreading. The correct option has both conditions and the spread. The first option contradicts the opening sentence: the difference in ability is small. The recording option is one of the two conditions. The option on taxation adds a judgement the paragraph does not make.");

  ps("cv-ps-30", 2,
    "Large projects, from bridges to software systems, run late and over budget with such regularity that the overrun could itself be budgeted for, yet each new plan is drawn up as though it will be the exception. Planners build their estimate from the inside, listing the steps of this particular project and assuming each will go as intended. What they neglect is the outside view: how long comparable projects actually took. The inside view is persuasive because it is detailed, but its detail covers only the difficulties that can be foreseen, and delays mostly come from those that cannot. An estimate drawn from the record of similar ventures is cruder and, as a rule, far more accurate.",
    ["Large projects run late and over budget so regularly that the overrun could itself be budgeted for.",
      "Planners understate costs and durations on purpose, in order to have their projects approved.",
      "Detailed planning is itself the cause of delay, so projects that are planned in less detail finish sooner.",
      "Projects overrun because planners reason from the details of their own project, which leave out unforeseeable problems, and ignore the more reliable record of similar projects."], 3,
    "The paragraph explains overruns by the inside view and recommends the outside view as more accurate. The correct option states the cause and the neglected alternative. The first option only describes the phenomenon. The deliberate-understatement option adds a motive; the text describes an honest error. The option blaming detailed planning distorts the point: detail makes the estimate persuasive, it does not cause the delay.");

  ps("cv-ps-31", 3,
    "Scientists asked to advise the public face an awkward choice. If they report their findings with all the qualifications that honesty requires, the message is easily read as ignorance, and those who dislike the conclusion will cite every caveat as a reason to do nothing. If they simplify, they will be believed for a time, but the first revision of the simplified claim, and in science revisions are certain, will be presented as proof that the experts were wrong. Neither course is safe. The second, however, spends a resource that cannot easily be replaced. An audience that has been told plainly what is known, what is probable and what is guesswork is at least prepared for change, whereas one that was promised certainty feels betrayed by it.",
    ["Scientists should simplify their advice, because a message loaded with qualifications is read as ignorance.",
      "Those who dislike a scientific conclusion will cite every caveat attached to it as a reason for doing nothing.",
      "Both qualified and simplified advice carry risks, but overstating certainty is the worse course, since later revisions then destroy trust, whereas candour prepares the public for change.",
      "As neither course is safe, scientists would do better to stay out of public debate altogether."], 2,
    "The paragraph sets out a dilemma and then tilts it: simplification spends trust, which is hard to replace. The correct option has the dilemma and the preference. The first option chooses the horn the paragraph judges worse. The caveat option is the risk of one horn only. The option on staying out of debate adds a conclusion the paragraph does not draw.");

  ps("cv-ps-32", 2,
    "A field planted with a single high-yielding variety will, in a good year, outproduce a field of mixed varieties. The comparison changes when years are bad. A uniform crop responds uniformly: a pest or a drought that defeats one plant defeats all. In a mixture some varieties resist what destroys others, so that the harvest is reduced but not lost. Diversity thus works like an insurance policy, paid for by somewhat lower output in ordinary seasons and repaid when conditions turn. Farmers who can borrow or draw on savings after a failure may reasonably decline the insurance; for those who cannot survive a single lost harvest, the mixed field is the rational choice, not the backward one.",
    ["Planting mixed varieties gives up some yield in good years for protection in bad ones, which makes it the rational choice for farmers who cannot survive a lost harvest.",
      "A pest or a drought that defeats one plant in a uniform crop defeats every plant in the field.",
      "Mixed fields yield more than fields of a single variety, which is why poor farmers prefer them.",
      "Governments should stop promoting high-yielding varieties among farmers who have no savings."], 0,
    "The paragraph treats diversity as insurance: a premium in good years, a payout in bad ones, worth buying for those who cannot bear a total loss. The correct option has the trade-off and the conclusion. The uniform-crop option is one step. The option that mixed fields yield more contradicts the first sentence. The option about governments adds a recommendation.");

  ps("cv-ps-33", 3,
    "People predict that a large rise in income, or a serious injury, would change their happiness permanently. Follow-up studies find that in most cases it does not: within a year or two, reported well-being drifts back towards its earlier level. Attention is the mechanism. A new circumstance occupies the mind while it is new, and ceases to do so once it has become the background of ordinary life. The exceptions are instructive. People do not fully adapt to conditions that keep intruding on attention, such as chronic pain, noise or a long daily commute. This suggests that in choosing between, say, a larger house and a shorter journey to work, we systematically overvalue the gain we will soon stop noticing.",
    ["People do not fully adapt to chronic pain, to noise or to a long daily commute.",
      "We adapt to most changes because they stop holding our attention, but not to those that keep intruding on it, and so we tend to overvalue gains that we shall soon cease to notice.",
      "Since well-being returns to its earlier level within a year or two, a higher income cannot make anyone happier.",
      "A person's level of happiness is largely fixed by temperament and cannot be altered by circumstances."], 1,
    "The paragraph gives a finding (adaptation), a mechanism (attention), the exceptions and a lesson for choices. The correct option has the mechanism, the exceptions and the lesson. The exceptions option is one part. The income option turns 'in most cases' and 'drifts back towards' into an absolute. The temperament option offers a different explanation, one the paragraph never mentions.");

  ps("cv-ps-34", 2,
    "New antibiotics are badly needed and seldom developed, and the reason lies in how medicines are paid for. A company recovers the cost of research by selling as many doses as it can while its patent lasts. A truly novel antibiotic, however, is exactly the drug that doctors ought to hold in reserve, using it rarely so that bacteria do not learn to resist it. The better the medicine is managed, the fewer doses are sold, and the worse the return to its maker. Firms have responded as the incentive directs, by leaving the field. Proposals to pay a fixed sum for access to an effective drug, regardless of how much is used, aim to cut the link between revenue and volume that makes prudence unprofitable.",
    ["Doctors ought to hold a novel antibiotic in reserve and use it rarely, so that bacteria do not learn to resist it.",
      "Firms have stopped developing antibiotics because doctors refuse to prescribe new drugs that bacteria will soon resist.",
      "As private firms have abandoned the field, governments must take over the whole of antibiotic research.",
      "Because drug makers are paid by volume while a new antibiotic must be used sparingly, developing one does not pay; payment for access, not doses, is proposed to end that conflict."], 3,
    "The paragraph locates the shortage in a conflict between payment by volume and sparing use, and reports a proposal that removes the conflict. The correct option has the conflict, its effect and the proposal. The reserve option is one premise. The option about doctors refusing to prescribe distorts the reason: restraint is prudent, and the trouble is how firms are paid. The option on governments taking over research is not proposed in the text.");

  ps("cv-ps-35", 3,
    "Accounts of technology dwell on novelty, and so give the impression that the modern world runs on recent inventions. Most of what people depend on daily is old: pipes, wires, rails and concrete laid down generations ago and kept working by repair. The labour of maintenance is far larger than the labour of innovation, yet it earns little prestige and is the first item cut when budgets tighten, because the savings are immediate and the consequences deferred. A bridge does not fall in the year its inspection is skipped. When neglect finally shows itself, it does so as a sudden failure that is blamed on age or accident, and the lesson drawn is usually that something new should be built.",
    ["Daily life rests mainly on old systems kept going by maintenance, which is undervalued and readily cut because the harm of neglect arrives late and is then blamed on something else.",
      "Maintenance is the first item to be cut when budgets tighten, because the savings are immediate.",
      "Old infrastructure fails suddenly on account of its age, which shows that it ought to be replaced with something new.",
      "Societies should stop paying for new inventions until their existing infrastructure has been fully repaired."], 0,
    "The paragraph claims that maintenance, not novelty, sustains daily life, and explains why it is neglected: delayed harm that is then misattributed. The correct option has the claim and the explanation. The budget option is one step. The option blaming age repeats the mistaken lesson that the paragraph criticises. The option on stopping new inventions adds a prescription.");

  /* ---------- Para Completion ---------- */
  G.tips("Para Completion", [
    "Read the sentences on both sides of the blank first. The missing sentence must take something from the one before and hand something to the one after.",
    "For a final blank, the answer closes the paragraph's own argument. Reject options that give advice, bring in a new subject or claim more than the paragraph has shown.",
    "For a 'where does this sentence fit' question, find its hooks: a pronoun or 'such', 'this', 'neither', 'the second', or a connector such as 'however'. The antecedent must sit just before the chosen position.",
    "After placing the sentence, reread the sentence that follows it. If a 'therefore', 'it' or 'they' there now points to the wrong thing, the position is wrong.",
    "A candidate that is true and on the topic is not enough. Ask whether the next sentence still makes sense straight after it."
  ]);
  var fc = G.add("Verbal", "Para Completion", "C");
  // A sentence is missing at the blank; choose it.
  function pcs(id, d, para, o, a, e) {
    fc(id, d, "One sentence is missing from the paragraph below, at the blank. Choose the sentence that completes it best.\n\n" + para, o, a, e, { k: "Missing sentence" });
  }
  // A sentence is given; choose where it goes. a is the blank number (1 to 4).
  function pcp(id, d, sentence, para, a, e) {
    fc(id, d, "The sentence below is missing from the paragraph that follows. Decide at which blank, (1), (2), (3) or (4), it fits best.\n\nSentence: " + sentence + "\n\nParagraph: " + para,
      ["Blank 1", "Blank 2", "Blank 3", "Blank 4"], a - 1, e, { k: "Sentence placement", fix: 1 });
  }

  pcs("cv-pc-01", 2,
    "Languages borrow words freely, but they borrow grammar reluctantly. English took thousands of nouns and verbs from French after the Norman conquest, yet its system of tenses and its word order remained Germanic. __________ A speaker can adopt a foreign word by simply inserting it into a familiar sentence frame, whereas adopting a foreign construction means altering the frame itself, which every other sentence also uses.",
    ["French, for its part, had earlier absorbed a number of Germanic words from the Franks.",
      "This shows that the conquerors were too few to impose their language on the population.",
      "The asymmetry reflects how differently the two kinds of borrowing disturb the habits of a speaker.",
      "Borrowed words are usually reshaped to fit the sounds of the language that receives them."], 2,
    "The sentence after the blank explains why words are easy to adopt and constructions hard, in terms of what each demands of a speaker. The missing sentence must announce that explanation, and 'the asymmetry' picks up the contrast between words and grammar. The option about the number of conquerors offers a rival explanation that the next sentence does not develop; the other two are side remarks about borrowing.");

  pcs("cv-pc-02", 3,
    "Economists measure the cost of a public project by what is spent on it and its benefit by what people would be willing to pay for the result. The method works tolerably for a road or a dam. It works badly for goods that people value but are unaccustomed to pricing, such as a view, a species or an hour of quiet. Asked what they would pay to preserve a wetland, respondents give figures that vary wildly with the wording of the question and bear little relation to what they later contribute. __________",
    ["The numbers entered for such goods are therefore better regarded as products of the survey than as measurements of value.",
      "This confirms that people place little value on goods for which they have never had to pay.",
      "Wetlands should therefore be left out of the assessment of any project that would destroy them.",
      "Roads and dams, by contrast, are nearly always worth more than they cost to build."], 0,
    "The last sentence before the blank shows that stated figures depend on wording and do not match behaviour. The natural close is that such figures are not measurements. The option that people place little value on these goods contradicts 'goods that people value but are unaccustomed to pricing'. The option on leaving wetlands out makes a recommendation the paragraph has not argued for, and the option on roads and dams claims far more than 'works tolerably'.");

  pcs("cv-pc-03", 2,
    "The human eye has a blind spot where the optic nerve leaves the retina, yet no one notices a hole in the visual field. __________ The brain does not leave the gap empty; it fills it with whatever surrounds it, extending a line or continuing a pattern across the missing patch. What we experience as seeing is thus partly a confident guess.",
    ["The spot can be located by closing one eye and moving a small object slowly across the field of view.",
      "The reason is not that the missing region is small but that the visual system conceals it.",
      "Some animals, whose nerve fibres leave from behind the retina, have no such spot.",
      "The reason is that each eye sees the region that is missing from the field of the other."], 1,
    "The next sentence says the brain 'fills' the gap, and the last calls seeing 'a confident guess'. The missing sentence must introduce concealment by the visual system. The option about the other eye gives a different mechanism: if the second eye supplied the region, nothing would need to be filled in or guessed, so the following sentences would not fit. The other two options leave 'no one notices' unexplained.");

  pcs("cv-pc-04", 3,
    "A tax on a commodity is collected from the seller, and it is natural to assume that the seller therefore pays it. Who actually bears the burden depends on something the statute never mentions. __________ If buyers can easily do without the product or switch to a substitute, the seller must absorb most of the tax or lose the sale; if they cannot, as with salt or fuel, the price rises by nearly the full amount and the buyers pay. The legislature decides who hands the money over, but the market decides whose pocket it comes from.",
    ["It depends on whether the tax is charged as a fixed sum or as a percentage of the price.",
      "It depends on how efficiently the revenue authorities are able to collect it.",
      "It depends on whether sellers are numerous enough to compete with one another.",
      "It depends on which side of the transaction is less able to walk away."], 3,
    "The sentence after the blank contrasts buyers who can do without the product with buyers who cannot, and assigns the burden accordingly. Only 'which side is less able to walk away' names that factor. The option on competition among sellers sounds like economics, which makes it tempting, but the following sentence says nothing about the number of sellers. The form of the tax and the efficiency of collection are matters the statute or the state controls, so they cannot be 'something the statute never mentions' that the market decides.");

  pcs("cv-pc-05", 2,
    "Early European travellers in Asia and Africa reported what they saw with an eye trained at home. A market was judged orderly or chaotic by the standard of the markets they knew; a ritual was described as a version, usually a debased one, of some ceremony familiar to their readers. Their accounts remain valuable, since they are often the only written record of what they describe. __________",
    ["For this reason modern historians have ceased to make any use of them.",
      "They should therefore be accepted as accurate wherever no other written record contradicts them.",
      "But they must be read as evidence of two things at once, the society observed and the assumptions of the observer.",
      "Asian travellers who visited Europe in the same centuries left very few descriptions of this kind."], 2,
    "The paragraph has said two things: the accounts are coloured by the travellers' own standards, and they are valuable all the same. The close must hold both, which 'evidence of two things at once' does. Accepting them as accurate ignores the first point; saying historians no longer use them contradicts 'remain valuable'; the remark on Asian travellers opens a new subject.");

  pcs("cv-pc-06", 3,
    "Bees, ants and termites build structures of great regularity without any individual possessing a plan of the whole. Each insect follows a few simple rules that respond to its immediate surroundings: deposit a pellet of mud where the scent of earlier pellets is strongest, for instance. __________ Pillars rise where deposits happen to cluster, and arches form when neighbouring pillars grow close enough for their scents to overlap. The architecture is in the interaction, not in any architect.",
    ["Such rules are inherited and do not have to be learned from older members of the colony.",
      "The structure itself, as it grows, thereby directs the work that will be added to it.",
      "The queen, though far larger than the workers, issues no instructions about the design.",
      "Human builders, by contrast, cannot begin without a drawing of the finished structure."], 1,
    "The rule before the blank makes each deposit depend on earlier deposits. The sentence after it describes pillars and arches arising from clusters of deposits. The link between them is that the growing structure guides further building, and 'thereby' ties this to the rule. The option about the queen is true to the theme of 'no architect' but only repeats the opening sentence and does not lead to the pillars. The options on inheritance and human builders change the subject.");

  pcs("cv-pc-07", 2,
    "Sailors on long voyages once died in great numbers of scurvy, and a naval surgeon showed by a controlled comparison in the 1740s that citrus fruit cured it. One might expect the disease to have vanished from the fleet within a few years. In fact the navy took more than four decades to issue lemon juice routinely, and merchant ships took far longer. The cure contradicted prevailing theories of disease, it came from a man of little standing, and no one could say why it worked. __________",
    ["Scurvy is now known to result from a lack of vitamin C, which the human body cannot make for itself.",
      "The delay shows that the surgeon's comparison had been badly designed and that its result was open to doubt.",
      "Had the surgeon held a higher rank, the navy would certainly have adopted his remedy at once.",
      "A demonstration, it appears, is not enough to change practice when it cannot be fitted into what a profession already believes."], 3,
    "The paragraph sets up an expectation (the cure should have spread), reports the delay and gives three reasons, all about how the finding sat with existing beliefs and authority. The close generalises from those reasons. The option blaming the design contradicts 'showed by a controlled comparison'. The option about rank picks one reason of three and makes it certain. The vitamin C option is a later fact that explains the cure, not the delay.");

  pcs("cv-pc-08", 3,
    "Laws against bribery assume a clear line between a corrupt payment and a legitimate one. Anthropologists have often found the line hard to draw in societies where officials are expected to favour kin and where a gift accompanies every request as a matter of courtesy. Some have concluded that corruption is merely a label that outsiders attach to customs they do not share. __________ Villagers who offer the customary gift to a clerk are frequently bitter about clerks who demand more than custom allows, and they have words that separate the one from the other. The standard may differ from the statute's, but it is a standard.",
    ["The conclusion follows naturally once one accepts that every society defines its own obligations.",
      "The conclusion overlooks the distinctions that the people concerned draw for themselves.",
      "The conclusion has been welcomed by officials who stand accused of taking bribes.",
      "The conclusion applies with equal force to the gifts exchanged between firms in wealthy countries."], 1,
    "After the blank, the villagers are shown separating the customary gift from the excessive demand, and the last sentence insists that 'it is a standard'. So the paragraph turns against the conclusion that corruption is only an outsider's label, and the missing sentence must make that turn by pointing to local distinctions. The option that the conclusion 'follows naturally' would have the paragraph endorse a view it then refutes. The remaining two leave the villagers' bitterness unconnected to anything.");

  pcs("cv-pc-09", 2,
    "Medical trials frequently judge a treatment by its effect on some indicator that stands in for the outcome patients actually care about. A drug that lowers cholesterol is approved because cholesterol is easier and quicker to measure than heart attacks, on the assumption that fewer of the first will mean fewer of the second. __________ Several drugs that improved the measured marker spectacularly were later found to leave death rates unchanged or to raise them, because they affected the body in other ways that the marker did not capture.",
    ["The assumption allows a trial to be completed in months instead of decades.",
      "The assumption has been confirmed for every class of drug examined so far.",
      "The assumption is usually sound, but it has failed often enough to be dangerous.",
      "The assumption is unnecessary when a trial is large enough to count deaths directly."], 2,
    "The sentence after the blank reports drugs that improved the marker and did not save lives. The paragraph needs a turn from 'this is why markers are used' to 'markers can mislead', and only 'usually sound, but it has failed' supplies it. The option about saving time continues the previous sentence but leaves the failures arriving with no warning. 'Confirmed for every class' is contradicted by what follows, and the option on large trials is a side remark.");

  pcs("cv-pc-10", 3,
    "It is often proposed that juries be replaced by panels of professional judges, who know the law and are less easily swayed by a skilful advocate. The proposal treats the jury as a device for finding facts and asks only whether another device would find them more accurately. But the jury was never justified on that ground alone. Its older purpose was to ensure that no one could be punished by the state without the agreement of ordinary citizens who were not in the state's pay. __________",
    ["It follows that juries reach the correct verdict more often than professional judges do.",
      "Most countries that have abolished the jury have nevertheless kept fair systems of justice.",
      "Judged by that purpose, professional judges would be both cheaper and more consistent.",
      "Judged by that purpose, the amateurism for which juries are criticised is not a defect but the point."], 3,
    "The paragraph moves from accuracy to an older purpose: a check by citizens who are not the state's servants. The close must apply that purpose to the proposal, and it does so by turning the criticism (jurors are amateurs) into the merit. Cost and consistency have nothing to do with 'that purpose'. The claim that juries are more often correct is not made, since the paragraph has left the question of accuracy aside. The option on other countries argues against the paragraph's direction.");

  pcp("cv-pc-11", 2,
    "The trouble is that the two aims pull in opposite directions.",
    "A good dictionary is asked to do two things. (1) ______ It is expected to record the language as people actually use it, including usages that purists deplore. (2) ______ It is also expected to tell readers which usages are correct. (3) ______ A work that faithfully records every common error can no longer be consulted as an authority, and one that rules on correctness has stopped merely recording. (4) ______ Most dictionaries settle for describing and add a cautious label where a usage is disputed.",
    3,
    "'The two aims' can be used only after both aims have been stated, which rules out blanks 1 and 2. The sentence after blank 3 then shows the opposition: recording everything undermines authority, and ruling on correctness abandons recording. At blank 4 the conflict would be announced after it had already been explained.");

  pcp("cv-pc-12", 2,
    "Neither device, however, could keep time at sea, where the deck pitched and the temperature swung between extremes.",
    "To find its longitude a ship needed to know the time at its home port, since every four minutes of difference from local noon corresponds to one degree. (1) ______ Astronomers proposed to read that time from the position of the moon among the stars, but the calculation took hours and cloud often hid the moon. (2) ______ By the early eighteenth century, pendulum clocks on land were accurate to a few seconds a day and good pocket watches to about a minute. (3) ______ The problem was eventually solved by a carpenter turned clockmaker, who spent decades devising mechanisms that compensated for motion and heat. (4) ______ His final instrument lost only a few seconds on a voyage across the Atlantic.",
    3,
    "'Neither device' needs two devices just before it, and these are the pendulum clock and the pocket watch. 'However' sets their accuracy on land against their failure at sea, and 'motion and heat' in the next sentence answers 'the deck pitched and the temperature swung'. At blank 2 the only thing mentioned so far is the lunar method, which is not a device and is not two things.");

  pcp("cv-pc-13", 3,
    "Such a distribution is a property of the group and licenses no conclusion about any one of its members.",
    "Twin and adoption studies show that, within the populations examined, roughly half of the variation in many traits is associated with genetic differences. (1) ______ The figure is widely misread as saying that half of each person's height or temperament is fixed by inheritance. (2) ______ Heritability describes how differences are distributed across a group under the conditions in which that group lives. (3) ______ Change the conditions, for example by feeding every child well, and the same trait can become more heritable, since less of the remaining variation is due to environment. (4) ______ A high figure therefore tells us nothing about how far a trait could be altered.",
    3,
    "'Such a distribution' takes up 'how differences are distributed across a group', so the sentence must follow the definition of heritability, and it completes the correction of the misreading about 'each person'. Blank 2 is tempting because the misreading has just been stated, but the word 'distribution' has not yet been introduced there, and 'however' would then oppose the misreading before the correct account has been given. At blank 4 it would separate the example of changed conditions from the 'therefore' that depends on it.");

  pcp("cv-pc-14", 2,
    "The reverse error is just as common.",
    "Reviewers of translated novels tend to praise the translation when the prose reads smoothly and to blame it when the prose is awkward. (1) ______ Yet a translator may have smoothed away a roughness that the author intended, giving a difficult writer an ease he never had. (2) ______ An accurate rendering of a deliberately clumsy narrator may be taken for incompetence. (3) ______ Without the original before him, the reviewer cannot know which he is looking at. (4) ______ What is being judged, in most cases, is simply whether the English is agreeable.",
    2,
    "The first error is praising a smoothness that betrays the author. Its reverse is blaming an awkwardness that is faithful, which is the sentence after blank 2. So the given sentence stands between the two. At blank 1 no error has yet been described, and at blank 3 no 'reverse' case follows.");

  pcp("cv-pc-15", 3,
    "The recovery owed nothing to any change in the animals; what had changed was the incentives of the people who lived beside them.",
    "For decades, wildlife in several African countries was state property, and villagers who killed an elephant that trampled their crops were prosecuted as poachers. (1) ______ Elephant numbers fell regardless, because rural people had every reason to tolerate, and sometimes to assist, the ivory hunters. (2) ______ In the 1980s a few governments transferred rights over wildlife to local councils, which could sell hunting and tourism concessions and keep the proceeds. (3) ______ Within a decade, herds in those districts were growing while they continued to shrink elsewhere. (4) ______ The lesson has since been applied, with mixed success, to forests and fisheries.",
    4,
    "'The recovery' must come after the herds are said to be growing, and that is stated only in the sentence before blank 4. The given sentence then states the cause, and 'the lesson' in the final sentence refers to it. Blank 3 is the trap: the policy has been described there, but no recovery has yet been reported.");

  pcp("cv-pc-16", 2,
    "A third group, larger than either, simply did not read the figures.",
    "When calorie counts were first printed on restaurant menus, health officials expected customers to order lighter meals. (1) ______ Some customers did, particularly those who were already watching their weight. (2) ______ Others, it turned out, used the figures to find the most food for their money and ordered more. (3) ______ Averaged over all customers, the calories purchased scarcely moved. (4) ______ Information alone, the episode suggests, changes behaviour only among those already inclined to change.",
    3,
    "'A third group, larger than either' needs two groups before it: 'some customers' and 'others'. It must also come before the average, because the unchanged average is explained by all three groups together. At blank 4 the third group would be introduced after the result that it helps to explain.");

  pcp("cv-pc-17", 3,
    "The inference would be sound only if the two periods were alike in every other respect.",
    "A city installs cameras at its most dangerous junctions and finds, a year later, that accidents at those junctions have fallen by a third. (1) ______ The officials responsible naturally credit the cameras. (2) ______ But junctions are chosen for treatment precisely because their recent record was unusually bad, and an unusually bad year tends to be followed by a more ordinary one whatever is done. (3) ______ Part of the fall, perhaps most of it, would therefore have occurred without any cameras at all. (4) ______ Only a comparison with equally dangerous junctions left untreated can show how much the cameras achieved.",
    2,
    "'The inference' is the officials' crediting of the cameras, so the sentence follows it at blank 2. It states the condition for the inference, and 'But' in the next sentence shows that the condition fails. At blank 1 no inference has been drawn. At blank 3 the sentence would cut 'therefore' off from the reason that supports it.");

  pcp("cv-pc-18", 3,
    "The first of these explanations has received the most attention and probably deserves the least.",
    "Birth rates have fallen in almost every country that has grown rich, and three explanations are usually offered. (1) ______ Contraception made it possible to separate sex from childbearing; the education and employment of women raised the cost of the time that children require; and the decline of child labour turned children from a source of income into an expense. (2) ______ Birth rates in parts of Europe began to fall a century before modern contraceptives existed, through late marriage and other old methods. (3) ______ Where the wish for smaller families was present, the means were found. (4) ______ The other two explanations concern that wish itself, and they fit the timing far better.",
    2,
    "'The first of these explanations' is contraception, and the sentence after blank 2 gives the evidence against it: births fell before modern contraceptives existed. The judgement must come before its evidence and after the list. Blank 1 is the trap, since 'three explanations' has just been mentioned, but there the reader would not yet know which explanation is first, and the evidence about Europe would be left without the claim that it supports.");

  pcp("cv-pc-19", 3,
    "It is this second kind of ignorance that no amount of data can remove.",
    "Forecasters distinguish two sources of uncertainty. (1) ______ Some of it arises because we have too few observations, as when a new drug has been tried on only a hundred patients; more trials will narrow the range. (2) ______ Some arises because the system itself is changeable, as when the question is how consumers will respond to a product that has never existed. (3) ______ Confusing the two leads to a characteristic mistake, the belief that every forecast could be made reliable if only enough information were gathered. (4) ______ Economists have been especially prone to it.",
    3,
    "'This second kind' must follow directly on the second source, the changeable system. The sentence also parallels 'more trials will narrow the range', which was said of the first kind. Blank 4 is tempting because the mistake about gathering information has just been named, but there 'this second kind' is separated from its referent and 'prone to it' in the last sentence would point to the ignorance and not to the mistake.");

  pcp("cv-pc-20", 2,
    "Such a rule is easy to state and almost impossible to apply.",
    "Museums holding objects taken from colonised countries increasingly accept that some should be returned. (1) ______ The principle most often proposed is that an object should go back if it was acquired without the free consent of its owners. (2) ______ Records of acquisition are frequently missing, and where they exist they were written by the acquirers. (3) ______ Even a documented purchase raises the question of what consent meant between a colonial officer and a subject who could not safely refuse. (4) ______ Curators are consequently driven to decide case by case, with results that satisfy no general standard.",
    2,
    "'Such a rule' refers to the principle of free consent, stated just before blank 2. The two sentences that follow give the reasons why it is 'almost impossible to apply': missing or one-sided records, and doubtful consent. At blank 4 the judgement would come after its reasons and would separate them from 'consequently'.");
})();
