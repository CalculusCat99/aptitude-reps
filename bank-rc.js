// Reading Comprehension bank: 32 original passages, 4 questions each.
// p01 to p16 are GMAT-style (250 to 350 words), p17 to p32 are CAT-style (380 to 500 words).
(function () {
  "use strict";
  var G = window.G;
  var g = G.add("Verbal", "Reading Comprehension", "GC");
  var c = G.add("Verbal", "Reading Comprehension", "C");
  function para() { return Array.prototype.slice.call(arguments).join("\n\n"); }

  /* ================= GMAT-style passages ================= */

  /* ---- p01: the island rule ---- */
  var P01 = para(
    "On islands, large mammals tend over many generations to become smaller, while small mammals tend to become larger. Fossil elephants no taller than a pony once lived on several Mediterranean islands, and island rodents frequently outweigh their mainland relatives several times over. Biologists call the pattern the island rule, and for decades the standard account attributed both halves of it to a single cause: release from mainland constraints. Islands hold few predators and few competitors. A small mammal that no longer needs to hide in burrows can afford a larger body, which stores energy better and bears larger young. A large mammal, confined to a small area with limited forage, gains from a smaller body that needs less food and reaches breeding age sooner.",
    "The account is elegant, but later work has complicated it. When researchers assembled body-size data for hundreds of island populations, the trend proved weaker and less uniform than the classic examples suggested. Carnivores often failed to follow it, and among rodents the direction of change depended on diet and on which other species happened to reach the island. Some critics concluded that the rule is an artefact: a few spectacular cases, remembered because they are spectacular, lend a spurious pattern to what is really a scatter of independent histories.",
    "A more moderate view now commands wider support. On this view the island rule is not a law but a tendency whose strength depends on measurable conditions. The shift in size is most pronounced on islands that are small and remote, where predators and competitors are most thoroughly absent and resources most restricted, and it weakens on large islands close to a continent, which resemble the mainland ecologically. If so, the exceptions do not refute the original explanation. They are what that explanation predicts wherever the conditions it invokes are only partly met."
  );
  g("rc-p01-q1", 2, "The primary purpose of the passage is to",
    ["argue that the island rule is an illusion created by a handful of memorable cases.",
     "describe a biological generalisation, present a challenge to it, and outline a qualified version that absorbs the challenge.",
     "explain why mammals evolve more rapidly on islands than on continents.",
     "reconcile two competing explanations of why large mammals become smaller on islands, showing that each holds under different conditions."], 1,
    "The three paragraphs give the classic account, the critics' data, and a moderate view that treats the exceptions as predicted. The 'illusion' option is the critics' position, which the passage reports and then moves beyond. There are not two rival explanations of dwarfing: the classic account is one explanation covering both halves of the rule.", { p: P01, k: "Primary purpose" });
  g("rc-p01-q2", 3, "If the moderate view described in the last paragraph is correct, which of the following would be most likely?",
    ["Deer isolated on a large island a few kilometres from a continent would show little reduction in body size.",
     "Rodents on a small, remote island that holds several predators would grow larger than rodents on a similar island that holds none.",
     "Carnivores on small, remote islands would change in size more than herbivores on the same islands.",
     "Mammals on large islands near a continent would change in the direction opposite to that predicted by the island rule."], 0,
    "The moderate view says the shift weakens on large islands close to a continent because they resemble the mainland. So a large mammal there should shrink little. The 'opposite direction' option distorts 'weakens' into 'reverses', and the predator option reverses the logic, since predators are a mainland constraint.", { p: P01, k: "Inference" });
  g("rc-p01-q3", 3, "The last two sentences of the passage serve primarily to",
    ["concede that the original explanation fails wherever its conditions are only partly met.",
     "introduce a new explanation that replaces release from mainland constraints.",
     "recast the cases that critics treated as counterexamples as outcomes consistent with the original explanation.",
     "suggest that the critics' data on island populations were inaccurately collected."], 2,
    "'The exceptions do not refute the original explanation. They are what that explanation predicts' where its conditions are only partly met. The data are accepted, but their meaning is changed. The 'concede' option reads a prediction of weaker effects as a failure of the explanation, which is the reverse of the author's point.", { p: P01, k: "Function" });
  g("rc-p01-q4", 2, "The standard account described in the first paragraph cites each of the following as an advantage of a changed body size on an island EXCEPT:",
    ["A larger body stores energy more effectively than a smaller one does.",
     "A smaller body allows a large mammal to reach breeding age sooner.",
     "A smaller body requires less food where forage is limited.",
     "A larger body helps a small mammal fend off the predators that islands harbour."], 3,
    "Energy storage, earlier breeding and lower food needs are all stated. The account says islands hold few predators, so a small mammal can afford to be large because it no longer needs to hide. Defence against island predators is never claimed and runs against the account.", { p: P01, k: "Detail (EXCEPT)" });

  /* ---- p02: two-sided platforms ---- */
  var P02 = para(
    "A firm that sells a single product to a single group of customers will rarely set a price below the cost of supplying it. A platform that brings two groups together often does exactly that, and does so profitably. A payment card network charges merchants a fee on each transaction while offering cardholders the service free or even paying them rewards. The reason is that each group's willingness to join depends on the size of the other. Merchants accept a card only if many shoppers carry it; shoppers carry it only if many merchants accept it. The platform therefore subsidises the side whose participation is most sensitive to price and most valued by the other side, and recovers the subsidy from the side that is less sensitive.",
    "This logic has an awkward consequence for competition authorities. The conventional test for predatory pricing asks whether a firm is selling below cost in order to drive out rivals and raise prices later. Applied to one side of a platform in isolation, the test will condemn conduct that is in fact an efficient way of building a market that would otherwise not exist. Several economists have accordingly argued that authorities should assess the price structure as a whole, treating the two sides as a single market.",
    "That prescription, however, can excuse too much. A below-cost price on one side may be an efficient subsidy, but it may equally be a weapon: an incumbent with deep reserves can extend the subsidy beyond what the cross-group benefit justifies, precisely to prevent a smaller rival from attracting the users it needs to reach viable scale. Because a platform's value rises with its size, a rival denied that scale does not merely lose sales; it may never become a credible alternative. The difficulty is that the efficient subsidy and the exclusionary one look identical in the price list. Distinguishing them requires evidence about the incumbent's costs on both sides and about whether the subsidy would be rational if no rival were present."
  );
  g("rc-p02-q1", 2, "The primary purpose of the passage is to",
    ["argue that competition authorities should treat the two sides of a platform as a single market.",
     "show that below-cost pricing by platforms is usually intended to exclude rivals.",
     "explain why platform pricing departs from ordinary pricing and why this makes harm to competition hard to identify.",
     "describe how payment card networks decide the fees they charge merchants."], 2,
    "Paragraph 1 explains the subsidy logic, paragraph 2 shows the conventional test misfires, and paragraph 3 shows the proposed fix also misfires. The single-market option is a view the passage reports and then criticises ('can excuse too much'), so it cannot be the passage's purpose.", { p: P02, k: "Primary purpose" });
  g("rc-p02-q2", 3, "The passage suggests that which of the following would be the strongest evidence that an incumbent platform's subsidy is exclusionary and not merely efficient?",
    ["The price charged to one group of users is well below the cost the platform incurs in serving that group.",
     "The incumbent is far larger and better financed than any of the rivals it faces in the market.",
     "The group that is not subsidised is charged well above the cost of serving it.",
     "Taking both sides together, the subsidy would lose the incumbent money unless it kept a rival from reaching viable scale."], 3,
    "The last sentence gives the test: costs on both sides, and 'whether the subsidy would be rational if no rival were present'. A subsidy that pays only by blocking a rival fails that test. A below-cost price on one side is exactly what the passage says efficient and exclusionary subsidies have in common, so it distinguishes nothing.", { p: P02, k: "Inference" });
  g("rc-p02-q3", 1, "A new platform matches job seekers with employers. Employers will pay substantial fees to reach a large pool of applicants, while most job seekers abandon any site that charges them even a small fee. By the reasoning of the first paragraph, the platform would most likely",
    ["charge both groups the same fee so that neither subsidises the other.",
     "let job seekers use the site free and recover its costs from employers.",
     "charge job seekers and let employers post vacancies free, since employers bring the jobs.",
     "price each side at exactly the cost of serving that side."], 1,
    "The platform subsidises the side 'most sensitive to price and most valued by the other side' and recovers from the less sensitive side. Job seekers are price-sensitive and valued by employers. Charging job seekers reverses the relationship.", { p: P02, k: "Application" });
  g("rc-p02-q4", 3, "In saying that the economists' prescription 'can excuse too much', the author means that assessing the price structure as a whole",
    ["would let a subsidy designed to starve a rival of users pass as an ordinary feature of platform pricing.",
     "would lead authorities to overlook excessive fees charged to users on the unsubsidised side.",
     "would condemn efficient subsidies along with harmful ones, as the conventional test does.",
     "would make dominant platforms appear smaller than they are."], 0,
    "The sentences that follow explain the phrase: a below-cost price 'may equally be a weapon' used to deny a rival scale, and it looks identical to an efficient subsidy. Condemning efficient subsidies is the fault of the conventional test in paragraph 2, the opposite error.", { p: P02, k: "Meaning in context" });

  /* ---- p03: minimum wage ---- */
  var P03 = para(
    "The textbook prediction about a minimum wage is unambiguous. If the law raises the price of labour above the level at which the market clears, employers will buy less of it, and some of the workers the law was meant to help will lose their jobs. For much of the twentieth century most economists treated this as settled. The prediction, however, rests on an assumption that is seldom stated: that employers are price takers who must pay the going wage or lose their entire workforce.",
    "Where an employer has some power over wages, the analysis changes. Workers cannot switch jobs without cost; they must search, travel, and give up what they know of their present workplace. An employer who faces such workers can pay somewhat less than their labour is worth without losing them all, but only by hiring fewer people than it otherwise would, since attracting an additional worker means raising pay for everyone already employed. A legal minimum set moderately above the prevailing wage removes that penalty for expansion. Up to a point, then, a higher minimum can raise both pay and employment.",
    "Studies comparing neighbouring areas that set different minimums have often found employment effects close to zero, and advocates cite them as confirmation of this second model. The inference is too quick. A finding of no net change in the number of jobs is compatible with employers responding in ways the count does not capture: trimming hours, cutting training, or replacing less experienced workers with more experienced ones at the new wage. Moreover, the second model itself implies a limit. Once the minimum exceeds the value of what a worker produces, the textbook result returns in full. The evidence so far comes largely from moderate increases, and it licenses no conclusion about large ones."
  );
  g("rc-p03-q1", 2, "The passage is primarily concerned with",
    ["defending the textbook prediction against recent empirical challenges.",
     "showing that minimum wages raise both pay and employment wherever employers have some power over the wages they offer.",
     "qualifying a standard prediction by means of an alternative model, and then cautioning against over-reading the evidence cited for that model.",
     "comparing the methods and findings of studies of neighbouring areas that set different minimum wages."], 2,
    "Paragraph 1 states the prediction and its hidden assumption, paragraph 2 gives the alternative model, and paragraph 3 says the advocates' inference 'is too quick'. The second option drops both limits the author insists on ('up to a point', and only for moderate increases).", { p: P03, k: "Primary purpose" });
  g("rc-p03-q2", 3, "It can be inferred from the second paragraph that, in the absence of a legal minimum, an employer with power over wages",
    ["pays each worker exactly the value of what that worker produces, since otherwise the worker would leave for a rival.",
     "leaves unhired some workers whose labour would be worth more than their pay, because hiring them would raise its wage bill for existing staff.",
     "would lose its whole workforce to rivals if it paid even slightly less than the wage they offer.",
     "employs more workers than it would if a moderate minimum wage were imposed on it by law."], 1,
    "Such an employer pays 'less than their labour is worth' but only 'by hiring fewer people than it otherwise would', since each extra hire means a raise for everyone. So profitable hires are forgone. The last option reverses the passage: a moderate minimum removes the penalty for expansion, so employment can rise.", { p: P03, k: "Inference" });
  g("rc-p03-q3", 3, "The author's objection to the advocates' inference in the third paragraph would be most directly supported if it were found that, in the areas that raised their minimum wage,",
    ["the number of jobs held steady while average weekly hours per worker fell.",
     "employers reported no change in hours, training or the experience of those they hired.",
     "workers changed jobs less often than workers in neighbouring areas.",
     "the industries present differed from those in the neighbouring areas."], 0,
    "The objection is that a zero change in the job count can hide other responses, the first of which is 'trimming hours'. Steady jobs with shorter hours is that case exactly. A difference in industries is a possible criticism of such studies, but it is not the objection the author makes.", { p: P03, k: "Strengthen" });
  g("rc-p03-q4", 1, "According to the passage, the textbook prediction depends on the assumption that",
    ["workers cannot change jobs without incurring costs.",
     "employers respond to a higher minimum by cutting hours instead of jobs.",
     "the minimum is set above the value of what workers produce.",
     "an employer that pays less than the going wage will lose all of its workers."], 3,
    "The first paragraph names the unstated assumption: employers are price takers 'who must pay the going wage or lose their entire workforce'. Costly job switching is the premise of the rival model, not of the textbook one.", { p: P03, k: "Detail" });

  /* ---- p04: printing and the Reformation ---- */
  var P04 = para(
    "Few claims about technology and history are repeated as confidently as the claim that the printing press made the Protestant Reformation possible. Earlier movements of religious dissent in Europe had been contained, the argument runs, because their ideas travelled no faster than a copyist's pen. By the early sixteenth century a reformer's pamphlet could be reproduced in thousands of copies within weeks, and the authorities who tried to suppress it found that it had already crossed every border. Quantitative work appears to bear the claim out: towns that had acquired a press by 1500 were noticeably more likely to turn Protestant in the following decades than towns that had not.",
    "The correlation is real, but what it shows is less clear. Presses were not scattered at random. Printers set up shop where they expected customers, in towns with universities, busy trade and a literate merchant class, and such towns may have been receptive to reform for reasons that had nothing to do with print. Nor was the press a partisan instrument. Its largest early customer was the established Church, which commissioned service books and printed indulgences in great numbers, and defenders of the old faith answered the reformers pamphlet for pamphlet.",
    "A third difficulty concerns the audience. Most people could not read. The reformers' message reached them through sermons, songs, woodcut images and pamphlets read aloud in taverns and workshops. Print supplied much of this material, yet its effect depended on an oral culture that long predated it.",
    "None of this restores the older view that the press was incidental. It suggests that printing mattered less as a cause than as an amplifier: it gave reach and permanence to a message that existing grievances, existing networks and existing habits of listening had prepared people to hear. Where those were absent, the same pamphlets fell flat."
  );
  g("rc-p04-q1", 2, "Which of the following best states the main idea of the passage?",
    ["The printing press had little to do with the success of the Reformation.",
     "The printing press contributed to the Reformation by magnifying conditions already present, not as an independent cause.",
     "The statistical link between presses and Protestantism is an illusion produced by the way towns were chosen for study.",
     "The Reformation succeeded chiefly because most people met its message through speech and song."], 1,
    "The final paragraph gives the thesis: printing 'mattered less as a cause than as an amplifier'. The author explicitly refuses the view that the press was 'incidental' and says the correlation 'is real', which rules out the first and third options. The oral-culture option turns one of three complications into the whole argument.", { p: P04, k: "Main idea" });
  g("rc-p04-q2", 2, "The author mentions the Church's commissioning of service books and indulgences primarily in order to",
    ["explain why the reformers objected to the sale of indulgences.",
     "suggest that most printers sympathised with the old faith.",
     "show that access to the press did not in itself favour the reformers.",
     "demonstrate that the Church tried to bring printing under its control."], 2,
    "The detail supports the sentence it follows: 'Nor was the press a partisan instrument.' Both sides used it. The objection to indulgences is true historically, but the passage does not raise it, and nothing is said about printers' sympathies.", { p: P04, k: "Function" });
  g("rc-p04-q3", 3, "The second paragraph's observation about where printers chose to set up shop implies that the correlation reported in the first paragraph",
    ["runs the other way: towns acquired presses because their inhabitants had already turned Protestant.",
     "would vanish entirely if only university towns were compared with one another.",
     "may partly reflect traits of towns that both attracted printers and disposed their inhabitants toward reform.",
     "shows that printers preferred to work in towns whose inhabitants were sympathetic to reform."], 2,
    "Printers went to towns with universities, trade and literate merchants, and such towns 'may have been receptive to reform for reasons that had nothing to do with print'. That is a common cause behind both variables. Reverse causation is ruled out by the dates (press by 1500, conversion later), and 'vanish entirely' goes beyond 'may have been'.", { p: P04, k: "Inference" });
  g("rc-p04-q4", 3, "Which of the following, if true, would most strengthen the view the author reaches in the final paragraph?",
    ["Towns that had no press but harboured strong grievances against the Church turned Protestant as readily as towns with presses.",
     "In regions with presses but little prior resentment of the Church, reformist pamphlets circulated widely and won few adherents.",
     "Literacy rates in northern European towns rose quickly in the decades after 1500.",
     "Reformist pamphlets sold in larger numbers than the replies written by defenders of the old faith."], 1,
    "An amplifier needs something to amplify. Wide circulation with few converts where grievances were absent supports exactly that. The first option would suggest the press added nothing, which is the 'incidental' view the author rejects, so it weakens the amplifier thesis.", { p: P04, k: "Strengthen" });

  /* ---- p05: sleep and memory ---- */
  var P05 = para(
    "That sleep benefits memory is no longer disputed; how it does so remains contested. According to one influential account, sleep is a period of active consolidation. During deep sleep the hippocampus, which holds recent experiences in a temporary form, repeatedly replays the patterns of neural activity recorded during the day, and this replay gradually transfers the memories to the cortex for long-term storage. Recordings from sleeping rodents support the account: sequences of cells that fired as an animal ran through a maze fire again in the same order, compressed in time, during subsequent sleep.",
    "A rival account holds that sleep helps memory chiefly by what it removes. Waking experience strengthens connections between neurons across the brain, and this cannot continue indefinitely, since stronger connections consume more energy and leave less room for new learning. On this view, sleep scales connections down across the board. Because the scaling is proportional, strong connections survive while weak ones fall below the threshold of effectiveness, so that the important stands out more sharply against a quieter background. Consistent with this, measures of overall connection strength in several species rise during waking and fall during sleep.",
    "The two accounts are usually presented as competitors, but they make different kinds of claim. The first concerns particular memories and predicts that disrupting replay of a specific experience should impair recall of that experience alone. The second concerns the network as a whole and predicts that a sleepless brain should learn new material poorly whatever the material is. Both predictions have found experimental support. It is therefore possible that replay marks out which connections are to be protected, while general downscaling does the pruning around them. What neither account yet explains is why either process should require the loss of consciousness, given that brief replay has also been observed in animals resting quietly awake."
  );
  g("rc-p05-q1", 2, "The primary purpose of the passage is to",
    ["argue that active consolidation is better supported by evidence than downscaling.",
     "present two accounts of how sleep aids memory and suggest that they may be complementary.",
     "explain why the consolidation of memory requires the loss of consciousness.",
     "show that the claim that sleep improves memory is still in dispute."], 1,
    "Two accounts are set out, and the third paragraph says they 'make different kinds of claim' and may work together. The first sentence says the benefit of sleep 'is no longer disputed', and the need for unconsciousness is named as unexplained, so the last two options contradict the text.", { p: P05, k: "Primary purpose" });
  g("rc-p05-q2", 3, "If the downscaling account is correct, a memory that was encoded only weakly during the day would, after a night's sleep, most likely be",
    ["unchanged, because the scaling is proportional and so affects all connections alike.",
     "strengthened, because the hippocampus replays the day's activity during deep sleep.",
     "harder to retrieve, because its connections may have dropped below the level at which they are effective.",
     "moved to the cortex for long-term storage."], 2,
    "Under proportional scaling 'strong connections survive while weak ones fall below the threshold of effectiveness'. Proportional does not mean harmless: the same percentage cut pushes a weak connection under the threshold. Replay and transfer to the cortex belong to the other account.", { p: P05, k: "Inference" });
  g("rc-p05-q3", 2, "According to the passage, which of the following results would bear most specifically on the first account and not the second?",
    ["Overall connection strength in the brain falls during sleep.",
     "An animal deprived of sleep learns every kind of new task poorly, whatever the task.",
     "Brief replay of recent activity occurs in animals that are resting quietly awake.",
     "Interrupting the replay of one experience impairs recall of that experience but not of others."], 3,
    "The third paragraph says the first account 'predicts that disrupting replay of a specific experience should impair recall of that experience alone'. Falling connection strength and poor learning of all material are the evidence and prediction of the downscaling account.", { p: P05, k: "Detail" });
  g("rc-p05-q4", 3, "The final sentence of the passage serves primarily to",
    ["undermine the evidence for replay presented in the first paragraph.",
     "identify a question that would remain open even if the two accounts were reconciled.",
     "suggest that sleep is not in fact necessary for memory.",
     "indicate that the author prefers the downscaling account to the consolidation account."], 1,
    "'What neither account yet explains' marks a limit shared by both, placed after the proposed reconciliation. Awake replay is offered as the reason the puzzle is sharp, not as a refutation of replay. The author asks why sleep is needed for these processes, which is different from claiming it is not needed for memory.", { p: P05, k: "Function" });

  /* ---- p06: the bystander effect ---- */
  var P06 = para(
    "Laboratory experiments conducted from the late 1960s onward established what came to be called the bystander effect. A participant who believed that he or she alone had overheard a stranger in distress usually went to help; a participant who believed that several others had overheard the same thing usually did not, or did so more slowly. The researchers proposed that responsibility is diffused among those present: each person reasons that someone else will act, and each takes the inaction of the others as a sign that no action is needed. The finding entered textbooks and public discussion as proof that crowds make people callous.",
    "More recent research has unsettled that conclusion without overturning the experiments. Analyses of video recordings of real public conflicts in several countries found that in the great majority of incidents at least one onlooker intervened, and that the victim was more likely to receive help the more people were present. The two bodies of evidence seem to conflict, yet they measure different things. The experiments recorded the probability that a given individual would act; the recordings show the probability that anyone at all would. If each of twenty onlookers is individually less inclined to step forward than a lone witness would be, the chance that at least one of the twenty does so may still be far higher.",
    "There is a further difference. The classic experiments typically staged ambiguous situations, such as a noise from the next room, in which participants could not be sure that anything was wrong. Reviews of the experimental literature indicate that the inhibiting effect of other people shrinks, and sometimes vanishes, when the emergency is unmistakable and dangerous. In such cases other bystanders may be seen less as an excuse for inaction than as a source of physical support. The popular lesson, that a victim is safer with one witness than with many, is thus one the original research never actually supported."
  );
  g("rc-p06-q1", 2, "Which of the following best expresses the main point of the passage?",
    ["The classic bystander experiments were flawed, since behaviour in real emergencies contradicts them.",
     "People are more willing to help in dangerous emergencies than in ambiguous ones.",
     "The bystander experiments were sound, but later evidence shows they do not justify the popular conclusion drawn from them.",
     "Diffusion of responsibility is a laboratory phenomenon that does not occur in real public settings."], 2,
    "The second paragraph says the newer research 'unsettled that conclusion without overturning the experiments', and the last sentence says the popular lesson is one 'the original research never actually supported'. The first option treats the experiments as refuted, which the passage denies. The second is one supporting point only.", { p: P06, k: "Main idea" });
  g("rc-p06-q2", 3, "Which of the following, if found in the video recordings, would suggest that the reconciliation offered in the second paragraph is not the whole explanation of the difference between the two bodies of evidence?",
    ["In incidents with about twenty onlookers, typically only one or two of them intervened.",
     "A lone onlooker intervened in most of the recorded incidents that were witnessed by only one person.",
     "Victims were more likely to receive help in incidents at which more onlookers were present.",
     "Each onlooker in a large group was, on average, more likely to intervene than the sole onlooker in incidents that had only one."], 3,
    "The reconciliation keeps the experimental result (each individual is less inclined to act in a group) and explains the recordings by numbers alone. If individuals in real crowds were each more likely to act than lone witnesses, numbers would not be the explanation and something else, such as the clear danger discussed in paragraph 3, would be at work. The other three findings all fit the reconciliation as it stands.", { p: P06, k: "Evaluate" });
  g("rc-p06-q3", 2, "Based on the third paragraph, the presence of other bystanders would be LEAST likely to hold an individual back from intervening in which of the following situations?",
    ["A passenger on a crowded train slumps in his seat and might be either asleep or ill.",
     "A man is plainly being beaten by an armed attacker on a crowded railway platform.",
     "A muffled thud is heard from the neighbouring flat during a noisy party.",
     "A child stands crying quietly in a busy market, where her parents may be close by."], 1,
    "The inhibiting effect 'shrinks, and sometimes vanishes, when the emergency is unmistakable and dangerous', and others then count as physical support. Only the beating is both unmistakable and dangerous. The other three are ambiguous, the condition under which the classic effect is strongest.", { p: P06, k: "Application" });
  g("rc-p06-q4", 2, "It can be inferred that the author regards the classic experiments as studies that",
    ["measured something real but were credited with a wider meaning than their design could support.",
     "were carelessly designed and have since been discredited by studies of real incidents.",
     "remain the most reliable guide to how people behave in real emergencies.",
     "were deliberately staged to produce an alarming result."], 0,
    "The author accepts the experiments (not 'overturned') but notes they measured one individual's probability of acting, in ambiguous situations, and that the popular lesson was never supported by them. Nothing suggests careless design or deliberate staging, and the recordings are treated as the better guide to real emergencies.", { p: P06, k: "Inference" });

  /* ---- p07: make or buy ---- */
  var P07 = para(
    "Why do firms make some things themselves and buy others? If markets allocate resources efficiently, a company could in principle purchase every component and service from independent suppliers and consist of little more than a set of contracts. The classic answer is that using the market has costs of its own: finding a supplier, negotiating terms, and enforcing them. A firm brings an activity inside when those costs exceed the cost of directing the work through its own hierarchy.",
    "The costs of contracting are highest when a transaction requires investments that have little value outside the relationship. A supplier that builds a plant beside a single customer's factory, or designs tooling that fits only that customer's product, becomes vulnerable once the money is spent: the customer can demand a lower price, knowing the supplier has nowhere else to sell. Foreseeing this, the supplier will underinvest or demand costly safeguards. Ownership removes the problem, which is why, on this theory, firms tend to integrate precisely those stages of production that require specialised assets.",
    "The theory explains a good deal, but it treats integration as nearly costless once the hazards of contracting are removed, and it is not. A division that sells only to its parent is shielded from the competition that disciplines an independent supplier. Its managers are rewarded for meeting internal targets, which are negotiable, and not for surviving in a market, which is not. Over time an integrated unit may become more expensive than the outside supplier it replaced, and the parent, having dismantled its alternatives, is poorly placed to notice. Many firms have therefore adopted intermediate arrangements, such as long-term contracts with a small number of suppliers in which each side holds some stake in the other's success. These seek to protect specialised investment while preserving the supplier's exposure to rivals. Their existence suggests that the choice is less a matter of make or buy than of how much market pressure a given relationship can bear."
  );
  g("rc-p07-q1", 2, "The primary purpose of the passage is to",
    ["argue that firms should buy from outside suppliers instead of producing in-house, since integrated units grow costly.",
     "explain how suppliers protect themselves against customers who demand lower prices after an investment is made.",
     "recommend long-term contracts as the most efficient way to organise production.",
     "set out a theory of why firms integrate, identify a cost the theory underrates, and note arrangements that respond to it."], 3,
    "Paragraphs 1 and 2 give the theory, and paragraph 3 says it 'treats integration as nearly costless ... and it is not', then describes intermediate arrangements. The author describes those arrangements as something firms have adopted and draws a lesson from their existence, which is short of recommending them as best.", { p: P07, k: "Primary purpose" });
  g("rc-p07-q2", 2, "According to the theory described in the second paragraph, a manufacturer would be LEAST likely to bring in-house the production of",
    ["a component that requires tooling usable only for the manufacturer's own product.",
     "an input made in a plant that must be built next to the manufacturer's factory.",
     "a standard fastener that many suppliers make on general-purpose machines and sell to many buyers.",
     "a part whose production requires workers trained in methods of use to no other customer."], 2,
    "The theory says firms integrate stages 'that require specialised assets', meaning investments with little value outside the relationship. A standard fastener needs none: the supplier can sell elsewhere, so neither side can be held to ransom. The other three all involve relationship-specific investment.", { p: P07, k: "Application" });
  g("rc-p07-q3", 3, "The statement that the parent, 'having dismantled its alternatives, is poorly placed to notice' most strongly implies that",
    ["the parent stops caring about the division's costs once it owns the division outright.",
     "with no outside suppliers left to compare against, the parent lacks a benchmark for the division's costs.",
     "managers of the division deliberately conceal their true costs from the parent company.",
     "the outside suppliers have left the industry and cannot return."], 1,
    "What the parent cannot notice is that the unit has become 'more expensive than the outside supplier it replaced'. The reason given is that the alternatives are gone, so the comparison that would reveal the gap is missing. Concealment and indifference are not suggested, and 'cannot return' goes beyond 'dismantled its alternatives'.", { p: P07, k: "Inference" });
  g("rc-p07-q4", 3, "The author mentions intermediate arrangements such as long-term contracts chiefly in order to",
    ["show that the theory described in the second paragraph is false.",
     "illustrate how customers exploit suppliers that have made investments specific to the relationship.",
     "suggest that make and buy are the ends of a range along which firms trade protection of investment against competitive discipline.",
     "argue that specialised assets matter much less to the decision to integrate than the theory supposes."], 2,
    "The arrangements 'seek to protect specialised investment while preserving the supplier's exposure to rivals', and the author concludes the choice is 'less a matter of make or buy than of how much market pressure a given relationship can bear'. The theory is said to explain 'a good deal', so it is supplemented, not declared false.", { p: P07, k: "Function" });

  /* ---- p08: antibiotic resistance ---- */
  var P08 = para(
    "The usual advice for slowing antibiotic resistance rests on a simple evolutionary premise. A mutation that protects a bacterium against a drug generally alters some essential piece of cellular machinery, such as the ribosome or an enzyme that builds the cell wall, and the altered machinery works less well. In the presence of the drug, resistant cells thrive because their competitors die. In its absence, they reproduce more slowly than susceptible cells and should gradually be displaced. Reduce the use of an antibiotic, the reasoning goes, and resistance to it will recede.",
    "Experience has been less encouraging. In several well-documented cases, national programmes cut the prescription of a particular drug sharply, yet the proportion of resistant infections declined slowly, partially, or not at all. Laboratory work points to two reasons. First, resistant bacteria that continue to multiply soon acquire additional mutations that restore their growth rate without removing their resistance. Once such compensatory mutations are in place, losing the resistance mutation itself may actually be harmful, because the compensating changes are adapted to the altered machinery and not to the original. Second, resistance genes are frequently carried on mobile pieces of DNA alongside genes for resistance to other drugs or to heavy metals. Any agent that favours one gene on the element preserves all of them, so withdrawing a single antibiotic achieves little while its companions remain in use.",
    "It does not follow that restraint is pointless. Lower consumption reduces the rate at which new resistant strains arise, and where resistance is recent and compensation has not yet evolved, reversal has sometimes been observed. What the evidence undermines is the expectation that resistance, once established, can be undone by the same lever that created it. The practical implication is that prevention is worth far more than cure: the time to limit a drug is before resistance to it becomes common, not after."
  );
  g("rc-p08-q1", 2, "Which of the following best summarises the passage?",
    ["Reducing antibiotic use is pointless, because resistant bacteria are never displaced by susceptible ones once they appear.",
     "Cutting the use of an antibiotic often fails to reverse established resistance, for identifiable reasons, but restraint remains valuable as prevention.",
     "Resistance mutations do not in fact impair the bacteria that carry them.",
     "Resistance spreads chiefly because resistance genes for different drugs travel together on mobile pieces of DNA."], 1,
    "Paragraph 2 gives two reasons reversal fails, and paragraph 3 says 'It does not follow that restraint is pointless' and that prevention is worth more than cure. The first option is the conclusion the author explicitly refuses. The third is too strong: the mutations do impair, until compensation evolves.", { p: P08, k: "Main idea" });
  g("rc-p08-q2", 3, "It can be inferred that, in an environment free of the drug, a resistant strain that has acquired compensatory mutations",
    ["will lose its resistance sooner than a resistant strain that has acquired no such mutations.",
     "will reproduce faster than any susceptible strain, because its machinery has been improved.",
     "need not be outcompeted by susceptible strains, and a cell in it that lost the resistance mutation could be at a disadvantage.",
     "will keep its resistance only so long as heavy metals or other antibiotics are present to favour it."], 2,
    "Compensation restores growth rate, so the handicap that would let susceptible cells displace it is gone. And losing the resistance mutation 'may actually be harmful' because the compensating changes fit the altered machinery. 'Faster than any susceptible strain' overshoots: growth is restored, not surpassed. Heavy metals belong to the separate, second reason.", { p: P08, k: "Inference" });
  g("rc-p08-q3", 2, "A hospital stops using drug A. In its bacteria, the gene for resistance to A sits on the same mobile piece of DNA as a gene for resistance to drug B, which the hospital continues to use heavily. The passage suggests that resistance to A will most likely",
    ["disappear quickly, since no antibiotic in use at the hospital now favours it.",
     "decline at the same rate as resistance to B, since the two genes are linked.",
     "be converted into resistance to B as the element is passed between bacteria.",
     "persist, since the use of B keeps favouring bacteria that carry the whole element."], 3,
    "'Any agent that favours one gene on the element preserves all of them.' Continued use of B selects for the element, and the A-resistance gene rides along. Resistance to B is not declining at all, so 'the same rate as B' misreads the case.", { p: P08, k: "Application" });
  g("rc-p08-q4", 3, "Which of the following, if true, would most seriously weaken the practical conclusion the author draws in the final sentence?",
    ["Compensatory mutations usually take decades to arise, so even long-established resistant strains mostly remain slower-growing.",
     "New resistant strains arise more often in regions where antibiotic consumption is high than where it is low.",
     "Resistance genes for several drugs are often found on the same mobile element.",
     "In one country, resistance that had appeared only recently declined after use of the drug was restricted."], 0,
    "The conclusion (limit a drug before resistance is common, not after) rests on established resistance being hard to reverse, mainly because compensation comes 'soon'. If compensation took decades, established strains would still carry their handicap and later restriction would work, so timing would matter far less. The other options are points the passage itself makes in support of its conclusion.", { p: P08, k: "Weaken" });

  /* ---- p09: the resource curse ---- */
  var P09 = para(
    "Countries rich in oil or minerals have, on average, grown more slowly over recent decades than countries with few natural resources, a pattern known as the resource curse. Economists first explained it through the exchange rate. Large export earnings from a commodity drive up the value of the national currency, which makes the country's other exports, especially manufactures, more expensive abroad. Factories close, and with them goes the sector in which productivity usually improves fastest. When the commodity price later falls, the country finds that it has nothing else to sell.",
    "A second line of explanation is political. Governments that can finance themselves from resource revenues have less need to tax their citizens, and citizens who are not taxed have less reason and less leverage to demand that the government account for what it spends. Revenue that arrives without effort also rewards those who control the state, so that talent and ambition flow toward capturing public office and away from building businesses. On this account the damage is done not by the resource but by what it does to institutions.",
    "The political account has an implication that the first lacks: the curse should be conditional. A country whose courts, civil service and legislature were already robust when the resource was discovered should be able to withstand the temptations it brings, and comparative studies broadly confirm that resource wealth is associated with slow growth mainly where institutions were weak at the outset. This finding is sometimes taken to show that the curse is simply a symptom of bad government. That overstates the case. Institutions are not fixed; sustained windfalls can erode even sound ones over time, and the exchange-rate mechanism operates whatever the quality of government, although a prudent state can blunt it by saving revenues abroad. The more defensible conclusion is that resources magnify existing strengths and weaknesses, and that the list of weaknesses they can create is longer than the list of strengths."
  );
  g("rc-p09-q1", 2, "The primary purpose of the passage is to",
    ["discuss two explanations of the resource curse and argue that its dependence on institutions does not reduce it to a mere symptom of bad government.",
     "show that the exchange-rate explanation of the resource curse has been displaced by a political explanation that fits the evidence better.",
     "argue that countries with strong institutions are immune to the harmful effects of resource wealth, whatever the size of the windfall.",
     "explain why manufacturing declines in countries that export large quantities of oil or minerals when commodity prices are high."], 0,
    "The passage gives the exchange-rate and political accounts, notes the curse is conditional, and then says the 'symptom of bad government' reading 'overstates the case'. The exchange-rate mechanism is said to operate 'whatever the quality of government', so it has not been displaced, and sound institutions 'can erode', so immunity is too strong.", { p: P09, k: "Primary purpose" });
  g("rc-p09-q2", 3, "The political account described in the second paragraph most strongly implies that a government which depends on taxing its citizens for most of its revenue will",
    ["achieve faster economic growth than any government that is financed mainly by resource revenues.",
     "find that its currency is weaker than the currencies of countries that export oil or minerals.",
     "face more pressure from citizens to justify its spending than a government financed mainly by resource revenues.",
     "be unable to save any part of its revenues abroad when commodity prices are unusually high."], 2,
    "Citizens 'who are not taxed have less reason and less leverage to demand that the government account for what it spends'. The mirror image is that taxed citizens have more of both. The growth option turns an average tendency into a guarantee, and the currency option belongs to the exchange-rate account, not the political one.", { p: P09, k: "Inference" });
  g("rc-p09-q3", 2, "The passage mentions each of the following as a way in which resource wealth can harm an economy EXCEPT:",
    ["It raises the foreign price of the country's manufactured exports through a stronger currency.",
     "It leads foreign investors to withdraw their capital from sectors unrelated to the resource.",
     "It weakens the incentive of citizens to hold the government to account for its spending.",
     "It draws able and ambitious people toward the pursuit of public office and away from business."], 1,
    "The currency effect is in paragraph 1, and reduced accountability and the diversion of talent are in paragraph 2. Withdrawal of foreign capital is plausible in the world but appears nowhere in the passage.", { p: P09, k: "Detail (EXCEPT)" });
  g("rc-p09-q4", 3, "The final sentence of the passage most strongly suggests that the author believes that",
    ["resource-rich countries generally have more institutional weaknesses than institutional strengths to begin with.",
     "resource wealth affects every country in the same way, whether its institutions are strong or weak.",
     "a country whose institutions are sound at the time of discovery has nothing to fear from resource wealth.",
     "resource wealth amplifies what a country already is, and beyond that has more ways of producing new problems than new advantages."], 3,
    "Two claims are joined: resources 'magnify existing strengths and weaknesses', and 'the list of weaknesses they can create is longer than the list of strengths'. The word 'create' concerns what resources add, not what countries start with, so the first option distorts it. The third option ignores 'sustained windfalls can erode even sound ones'.", { p: P09, k: "Meaning in context" });

  /* ---- p10: the Indus cities ---- */
  var P10 = para(
    "The great cities of the Indus civilisation, with their planned streets, covered drains and standardised weights, were largely abandoned in the centuries around 1900 BCE. For much of the twentieth century the favoured explanation was invasion: migrants from the north-west were supposed to have overrun the cities. The theory has not survived scrutiny. Excavation has produced no layers of destruction, no arsenals and few skeletons bearing marks of violence, and the supposed invaders are now thought to have arrived, if at all, well after the cities had emptied.",
    "Attention has shifted to the environment. Sediment cores and other climate records indicate that the summer monsoon weakened over several centuries beginning before 2000 BCE, and one of the major river systems along which many settlements lay appears to have dwindled. Cities that depended on reliable floods to water winter crops would have found their surpluses shrinking. Because urban specialists such as scribes, metalworkers and administrators live on the surplus of farmers, a modest fall in yields can make a city unsustainable long before it makes farming impossible.",
    "Yet drought alone explains too little. The same centuries saw a sharp contraction of the long-distance trade with Mesopotamia that had enriched Indus merchants, for reasons that lay partly at the Mesopotamian end. And the archaeological record shows something other than extinction. The number of settlements did not fall; it rose, as small villages multiplied toward the east, where rainfall remained more dependable. Pottery styles, crop choices and craft techniques persisted in these villages, while writing, standard weights and large public works disappeared.",
    "What ended, then, was not a population but a way of organising it. Seen this way, the question is less why a civilisation died than why its people concluded that cities were no longer worth their cost, and climate is better understood as one pressure among several that tipped that calculation."
  );
  g("rc-p10-q1", 2, "Which of the following best states the main idea of the passage?",
    ["The Indus cities were abandoned because a weakening monsoon made farming in the region impossible.",
     "The theory that invaders destroyed the Indus cities has been disproved by the findings of excavation.",
     "The end of the Indus cities is best seen as a dispersal of people under several pressures, not as destruction by a single cause.",
     "The Indus civilisation declined mainly because its trade with Mesopotamia collapsed for reasons beyond its control."], 2,
    "The last paragraph says 'What ended ... was not a population but a way of organising it' and calls climate 'one pressure among several'. The monsoon option contradicts the passage, which says farming continued. The invasion point is true to the passage but covers only the first paragraph.", { p: P10, k: "Main idea" });
  g("rc-p10-q2", 3, "The statement that 'a modest fall in yields can make a city unsustainable long before it makes farming impossible' implies that",
    ["farmers could go on feeding themselves in conditions under which they could no longer feed people who did not farm.",
     "urban specialists such as scribes and metalworkers consumed more food per head than farmers did.",
     "the Indus cities had been built on land less fertile than the land that surrounded the villages.",
     "farming in the Indus region became impossible within a short time of the cities being abandoned."], 0,
    "Specialists 'live on the surplus of farmers'. A modest fall in yield removes the surplus first, while the farmers' own subsistence remains. Nothing is said about how much specialists ate or about the quality of city land, and the eastward villages show that farming went on.", { p: P10, k: "Inference" });
  g("rc-p10-q3", 2, "The author cites the rise in the number of settlements primarily in order to",
    ["prove that the weakening of the monsoon played no part in the abandonment of the cities.",
     "suggest that the eastern region had been urbanised before the western cities declined.",
     "lend support to the theory that newcomers from the north-west settled the region.",
     "show that the population moved and reorganised itself and did not simply perish."], 3,
    "The rise is offered as evidence of 'something other than extinction', and leads to the conclusion that a way of organising people ended, not the people. The author keeps climate as one pressure, so 'no part' is too strong. The new settlements are small villages, the opposite of urbanisation.", { p: P10, k: "Function" });
  g("rc-p10-q4", 3, "Which of the following, if discovered, would most weaken the interpretation the author offers in the final paragraph?",
    ["The decline in trade with Mesopotamia began somewhat earlier than the weakening of the summer monsoon is thought to have begun.",
     "The eastern villages were founded by a people whose crops, pottery and craft techniques were unrelated to those of the Indus cities.",
     "Some Indus cities were abandoned a century or two earlier than others in the same region.",
     "The eastern villages used no writing and no standardised weights at any point in their history."], 1,
    "The claim that the population survived and reorganised rests on continuity: Indus pottery, crops and techniques 'persisted in these villages'. If the villagers were an unrelated people, the villages would no longer show where the city-dwellers went. The absence of writing and weights is already part of the author's account.", { p: P10, k: "Weaken" });

  /* ---- p11: magnetic sense in birds ---- */
  var P11 = para(
    "Migratory songbirds that have never made the journey before set off in the correct direction, at night, under overcast skies. Experiments in which caged birds are surrounded by artificial magnetic fields leave no doubt that they sense the Earth's field. How they do so is still debated, and two mechanisms have been proposed.",
    "The first relies on particles of magnetite, an iron oxide, which would twist or pull on surrounding tissue as the bird changes its heading, much as a compass needle does. Iron-rich cells were reported in the upper beak of several species, near branches of a nerve that responds to magnetic stimuli. The second mechanism is chemical. Certain light-sensitive proteins in the retina form pairs of molecules with unpaired electrons when struck by light, and the subsequent reactions of such pairs are, in theory, influenced by the direction of a weak magnetic field.",
    "Behavioural evidence favours the chemical mechanism for the compass itself. Birds orient magnetically only under light of certain wavelengths. Their compass detects the angle the field lines make with the ground, not their polarity, which is what the chemical model predicts and a magnetite needle would not. And weak oscillating fields at radio frequencies, far too feeble to move a magnetic particle, disorient them. Meanwhile many of the iron-rich cells in the beak proved on closer study to be immune cells and not sensory ones.",
    "The magnetite hypothesis has nevertheless not been abandoned, because a compass is not enough. To correct course after being blown off track, a bird must also know roughly where it is, and field strength, which varies with latitude, could tell it. A brief strong magnetic pulse, which should remagnetise magnetite but leave the chemical process untouched, alters the headings of experienced adult birds while leaving first-time migrants unaffected. This is what one would expect if the particles serve a map learned through experience and not the inborn compass."
  );
  g("rc-p11-q1", 2, "The primary purpose of the passage is to",
    ["argue that the magnetite hypothesis should be given up in favour of the chemical hypothesis.",
     "explain how songbirds on their first migration are able to set off in the right direction at night.",
     "show that experiments on caged birds cannot reveal how wild birds find their way.",
     "describe two proposed mechanisms of magnetic sensing in birds and indicate that the evidence points to a different role for each."], 3,
    "Paragraph 2 sets out the two mechanisms, paragraph 3 assigns the compass to the chemical one, and paragraph 4 says magnetite 'has nevertheless not been abandoned' because it may serve a map. The first option ignores the whole last paragraph.", { p: P11, k: "Primary purpose" });
  g("rc-p11-q2", 3, "The passage suggests that first-time migrants are unaffected by the strong magnetic pulse because they",
    ["have not yet developed the light-sensitive proteins on which the chemical mechanism depends.",
     "navigate with the inborn compass alone and have not yet acquired the map that the pulse disturbs.",
     "have fewer iron-rich cells in the upper beak than experienced adult birds have.",
     "are less sensitive than adults to magnetic fields of every kind, strong or weak."], 1,
    "The pulse should affect magnetite and not the chemical process, and the result is 'what one would expect if the particles serve a map learned through experience and not the inborn compass'. A first-timer has no learned map to disrupt. The opening sentence says novices do orient correctly, so they are not insensitive to the field.", { p: P11, k: "Inference" });
  g("rc-p11-q3", 2, "The passage cites each of the following as evidence favouring the chemical mechanism as the basis of the birds' compass EXCEPT:",
    ["Birds orient by the magnetic field only when light of certain wavelengths is present.",
     "The compass responds to the inclination of the field lines and not to their polarity.",
     "A brief strong magnetic pulse changes the headings chosen by experienced adult birds.",
     "Weak radio-frequency fields that could not move a magnetic particle disorient birds."], 2,
    "Light dependence, the inclination compass and radio-frequency disruption are the three points of paragraph 3. The pulse experiment appears in paragraph 4 as evidence for a role for magnetite.", { p: P11, k: "Detail (EXCEPT)" });
  g("rc-p11-q4", 3, "Which of the following, if true, would most weaken the reasoning of the final paragraph?",
    ["The strength of the Earth's magnetic field varies more with latitude than with longitude.",
     "First-time migrants that are blown off course are generally unable to correct their headings.",
     "A strong magnetic pulse is found to disturb the light-dependent reactions in the retina for several days.",
     "Radio-frequency fields of the kind used in the experiments have no effect on particles of magnetite."], 2,
    "The inference from the pulse experiment to magnetite depends on the pulse leaving 'the chemical process untouched'. If the pulse also disturbs the retinal reactions, its effect on adults no longer singles out magnetite. The inability of novices to correct course fits the idea that they lack a map, so it supports the paragraph.", { p: P11, k: "Weaken" });

  /* ---- p12: share buybacks ---- */
  var P12 = para(
    "When a company has more cash than it needs, it can return the surplus to shareholders by paying a dividend or by buying back its own shares. Buybacks have grown to rival dividends in many markets, and they attract persistent criticism. Critics argue that managers whose pay is tied to earnings per share have an incentive to repurchase shares simply because doing so reduces the number of shares over which earnings are divided, and that money spent this way is money not spent on research, equipment or wages. On this view buybacks enrich executives and short-term investors at the expense of the firm's future.",
    "Defenders reply that the criticism confuses a transfer with a loss. Cash paid out does not vanish: shareholders who receive it reinvest it, often in younger firms with better prospects than the mature company that had no profitable use for it. A firm that retains surplus cash, by contrast, is prone to waste it on acquisitions and projects that flatter management's ambitions.",
    "Each side describes something real, and the dispute cannot be settled in general terms. The defenders' argument assumes that the firm has already funded every project worth funding, which is the very point at issue: the firm's managers decide which projects count, and the critics' claim is that their pay distorts that judgement. The critics, for their part, tend to treat any fall in investment after a buyback as caused by it, when a firm with few opportunities would both invest less and distribute more. What would distinguish the two accounts is evidence on firms that repurchased shares while rejecting projects whose expected returns exceeded their cost of capital. Such evidence is hard to obtain from outside, since rejected projects leave no public trace."
  );
  g("rc-p12-q1", 2, "The passage is primarily concerned with",
    ["demonstrating that share buybacks reduce the amount that firms invest in research and equipment.",
     "weighing a dispute over share buybacks and identifying the kind of evidence that would be needed to resolve it.",
     "defending share buybacks against the charge that they benefit executives at the expense of the firm.",
     "explaining why buybacks have come to rival dividends as a way of returning cash to shareholders."], 1,
    "The third paragraph finds a gap in each side's case and then names what 'would distinguish the two accounts'. The author neither endorses the critics' causal claim nor sides with the defenders: 'Each side describes something real.'", { p: P12, k: "Primary purpose" });
  g("rc-p12-q2", 3, "The author implies that a fall in a firm's investment in the years after a buyback",
    ["shows that the cash returned to shareholders would otherwise have been spent on investment.",
     "is evidence that the firm's managers were rewarded according to earnings per share.",
     "may stem from a shortage of opportunities that would by itself explain both the buyback and the lower investment.",
     "indicates that shareholders reinvested the cash in firms with better prospects."], 2,
    "The critics 'treat any fall in investment after a buyback as caused by it, when a firm with few opportunities would both invest less and distribute more'. A third factor can produce both. The first option is the critics' inference, which the author is questioning.", { p: P12, k: "Inference" });
  g("rc-p12-q3", 3, "According to the author, the defenders' argument is open to challenge because it",
    ["overlooks the fact that cash paid out to shareholders is reinvested elsewhere in the economy.",
     "treats every fall in investment that follows a buyback as a consequence of the buyback.",
     "assumes that buybacks are always carried out when the firm's shares are cheap.",
     "relies on managers' own judgement of which projects are worthwhile, the judgement that critics say is distorted."], 3,
    "The defenders assume every worthwhile project is already funded, 'which is the very point at issue', since managers decide which projects count and the critics say pay distorts that decision. Reinvestment is the defenders' own point, and treating falls in investment as caused by buybacks is the critics' weakness.", { p: P12, k: "Detail" });
  g("rc-p12-q4", 2, "Which of the following cases would, by the author's reasoning, lend the strongest support to the critics?",
    ["A firm's internal records show that, in the year of a large buyback, it turned down a project expected to earn well above its cost of capital.",
     "A firm reduced its research budget in the year after it completed a large buyback of its shares.",
     "A mature firm with few growth prospects returned cash to shareholders, who invested it in younger companies.",
     "A firm that kept its surplus cash spent it on an acquisition that later had to be written off."], 0,
    "The author names the decisive evidence: firms that 'repurchased shares while rejecting projects whose expected returns exceeded their cost of capital'. A cut in research after a buyback is exactly the ambiguous pattern the author warns against. The last two cases support the defenders.", { p: P12, k: "Application" });

  /* ---- p13: induced demand ---- */
  var P13 = para(
    "Widening a congested road seems an obvious remedy for traffic, and the short-run results usually vindicate it: speeds rise and journeys shorten. Within a few years, however, congestion on the widened road commonly returns to something like its former level. Transport researchers attribute this to induced demand. Travel has a cost in time as well as money, and when the time cost falls, people respond as they do to any fall in price. Some switch to the improved road from other routes or from public transport; some travel at the peak hour they previously avoided; some make trips they would not otherwise have made; and, over a longer period, households and firms move to locations that the faster road has made accessible. Studies across many cities have found that the total distance driven rises roughly in proportion to the road space added.",
    "Opponents of road building often cite this finding as proof that new capacity is futile. The conclusion does not follow. If a widened road carries twice as many vehicles at the old speed, twice as many journeys are being made, and those who make them presumably value them. Restored congestion is evidence that the benefit of the road has been taken in the form of additional travel instead of faster travel, not that there was no benefit.",
    "The finding does, however, defeat the usual justification for such projects, which is that they will reduce delays. It also draws attention to costs that the additional travel imposes on others, in emissions, noise and accidents, and to the diversion of passengers from public transport, which may lose revenue and cut services as a result. The deeper lesson is that congestion is the means by which a scarce and unpriced resource is rationed. As long as using a busy road at a busy time costs the driver nothing but time, queues will perform the function that a price performs elsewhere, and no feasible amount of construction will abolish them."
  );
  g("rc-p13-q1", 2, "Which of the following best expresses the main idea of the passage?",
    ["Widening roads is futile, because the traffic it attracts soon cancels any improvement in speed.",
     "Induced demand means that wider roads seldom cure congestion; this shows that their benefit takes another form and that congestion is a problem of rationing, not that they are worthless.",
     "The costs that additional traffic imposes on others, in emissions, noise and accidents, are larger than the benefits enjoyed by those who make the additional journeys.",
     "Road widening should be judged by the number of journeys it makes possible and not by its effect on public transport."], 1,
    "The passage rejects 'futile' in paragraph 2, grants that the finding defeats the usual justification in paragraph 3, and ends on rationing by queue. The futility option is the opponents' view. The passage never compares the size of the external costs with the travellers' benefits.", { p: P13, k: "Main idea" });
  g("rc-p13-q2", 3, "The author would most likely regard which of the following as capable of producing a lasting reduction in peak-hour congestion on a busy road?",
    ["Adding lanes until the road's capacity is twice the present volume of peak-hour traffic.",
     "Increasing the frequency of bus and train services that run parallel to the road.",
     "Charging drivers a fee for using the road that is higher at the busiest times.",
     "Building a second road along the same corridor to divide the traffic between the two."], 2,
    "Queues persist 'as long as using a busy road at a busy time costs the driver nothing but time', because they do what 'a price performs elsewhere'. A peak charge supplies the missing price. Better public transport frees road space just as a new lane does, and by the passage's logic that space is refilled by induced demand.", { p: P13, k: "Inference" });
  g("rc-p13-q3", 3, "Which of the following, if true, would most undermine the assumption on which the author's reply to the opponents of road building in the second paragraph depends?",
    ["Congestion on widened roads typically returns within five years and not within ten.",
     "Drivers who begin to use a widened road say in surveys that the trips they now make are worth the time.",
     "Much of the added driving consists of longer trips to the same jobs and shops, made necessary as these relocate along the new road.",
     "A widened road carries more freight vehicles in proportion to cars than it did before."], 2,
    "The reply assumes that the extra journeys are a benefit because 'those who make them presumably value them'. If people are simply driving farther to reach what they reached before, more travel does not mean more benefit. The survey result supports the assumption, and how fast congestion returns does not touch it.", { p: P13, k: "Weaken" });
  g("rc-p13-q4", 2, "The passage identifies each of the following as a source of the additional traffic on a widened road EXCEPT:",
    ["travellers who formerly used public transport or other routes.",
     "people who shift their journeys to the peak hour they used to avoid.",
     "households and firms that relocate to places the road has made easier to reach.",
     "drivers who replace small vehicles with larger ones as the road becomes wider."], 3,
    "The first paragraph lists switching from other routes or public transport, retiming to the peak, new trips, and relocation. Vehicle size is not mentioned anywhere.", { p: P13, k: "Detail (EXCEPT)" });

  /* ---- p14: the end-Cretaceous extinction ---- */
  var P14 = para(
    "The extinction that ended the age of the dinosaurs about 66 million years ago is among the most studied events in Earth's history, and for some decades its cause seemed settled. A thin layer of clay found at sites around the world and dated to the moment of the extinction is enriched in iridium, an element rare in the Earth's crust but common in asteroids. The later discovery of a buried crater of the right age and size off the coast of Mexico appeared to complete the case: a large asteroid struck, the debris and soot it raised darkened the sky, photosynthesis failed, and food chains collapsed.",
    "A rival explanation never quite went away. In western India, lava flows known as the Deccan Traps cover an area larger than many countries and in places lie more than two kilometres thick. Eruptions on this scale release enormous quantities of carbon dioxide and sulphur gases, capable of warming the climate over millennia, cooling it over years and acidifying the oceans. Proponents point out that several earlier mass extinctions coincide with similar outpourings of lava.",
    "For a time the debate turned on dating. Increasingly precise measurements show that the eruptions began several hundred thousand years before the impact and continued long after it, so that the two events overlap. The fossil record of marine plankton, which is detailed enough to resolve short intervals, shows an abrupt extinction at the iridium layer itself and not a decline spread across the eruptive period, which favours the impact as the immediate cause. Yet the same records show climatic disturbance and shifts in the ranges of species before the impact, consistent with ecosystems already under volcanic stress. Many researchers now ask not which event was responsible but whether the impact would have been as lethal had it struck a world that was not already disturbed."
  );
  g("rc-p14-q1", 2, "The primary purpose of the passage is to",
    ["trace how a debate between two explanations of an extinction has moved toward asking how the two causes combined.",
     "argue that volcanic eruptions and not an asteroid impact caused the extinction of the dinosaurs.",
     "explain how the iridium layer and the crater established the asteroid as the cause of the extinction.",
     "show that improved dating has made the volcanic explanation of the extinction untenable."], 0,
    "The passage moves from the impact case, to the volcanic rival, to dating that shows overlap, and ends with researchers asking whether the impact would have been as lethal in an undisturbed world. Dating did not eliminate volcanism: it showed the two events overlap.", { p: P14, k: "Primary purpose" });
  g("rc-p14-q2", 3, "It can be inferred that the author gives weight to the fossil record of marine plankton because that record",
    ["comes from organisms that stood at the base of the food chains that collapsed.",
     "contains the iridium that links the extinction to an asteroid.",
     "can tell a sudden extinction apart from one drawn out over the long period of the eruptions.",
     "shows that marine organisms were unaffected by the gases the eruptions released."], 2,
    "The record is described as 'detailed enough to resolve short intervals', and what it shows is 'an abrupt extinction ... and not a decline spread across the eruptive period'. Its value is its time resolution. That plankton sit at the base of food chains is true in the world but is not the reason the passage gives.", { p: P14, k: "Inference" });
  g("rc-p14-q3", 3, "Which of the following findings would most strongly support the suggestion with which the passage ends?",
    ["The asteroid impact released more sulphur into the atmosphere than the eruptions did over a comparable period.",
     "Impacts of similar size at times without major eruptions were followed by extinctions just as severe.",
     "Most of the Deccan lava is found to have erupted in the period after the impact.",
     "Groups whose ranges had already contracted before the impact suffered far heavier losses at the boundary than groups whose ranges had not."], 3,
    "The closing suggestion is that prior volcanic stress made the impact more lethal. If the groups already under stress were the ones hit hardest, the stress mattered. Equally severe extinctions after impacts without eruptions would show the stress was not needed, which weakens the suggestion.", { p: P14, k: "Strengthen" });
  g("rc-p14-q4", 1, "According to the passage, increasingly precise dating has shown that the Deccan eruptions",
    ["were largely over long before the asteroid struck.",
     "began before the impact and went on after it.",
     "were set off by the shock of the asteroid impact.",
     "came to an end at about the time of the impact."], 1,
    "'The eruptions began several hundred thousand years before the impact and continued long after it, so that the two events overlap.' The passage does not say the impact triggered or ended them.", { p: P14, k: "Detail" });

  /* ---- p15: microfinance ---- */
  var P15 = para(
    "Microfinance, the provision of very small loans to poor borrowers who lack collateral, was for two decades promoted as a way of lifting households out of poverty. The reasoning was attractive. The poor were assumed to be full of entrepreneurial ideas and held back only by lack of capital; lend them a little, usually through groups whose members guarantee one another's repayment, and they would start businesses, raise their incomes, and repay. High repayment rates were taken as a sign that the reasoning was sound.",
    "The first rigorous tests, in which access to microcredit was offered in some randomly chosen neighbourhoods or villages and not in others, told a more subdued story. Across studies in several countries, borrowing rose and investment in small businesses rose with it, but average household income and consumption did not change detectably over periods of up to several years, and measures of schooling, health and women's say in household decisions moved little. Demand was also lower than expected: in most sites only a minority of eligible households chose to borrow.",
    "Some commentators concluded that microfinance had failed. That verdict judges it against the promise made by its promoters and not against what credit can reasonably do. Averages conceal variation: households that already ran a business tended to expand it profitably, while those who started one because credit was available gained little, which suggests that entrepreneurial talent is scarcer than the original reasoning assumed. Moreover, the studies found that borrowers altered what they spent on, buying durable goods and cutting back on small indulgences, and used loans to cope with illness or a failed harvest. For a household whose income is both low and irregular, the ability to move money across time has value even when it does not raise income. High repayment, on this reading, showed that the poor are reliable customers, not that the loans made them less poor."
  );
  g("rc-p15-q1", 2, "Which of the following best states the main idea of the passage?",
    ["Rigorous studies show that microcredit does not, on average, raise incomes as promised, yet it offers real if limited benefits and should not be written off.",
     "Microfinance has failed, because rigorous studies show that it has not raised the incomes or the consumption of the households that borrow.",
     "Microcredit raises the incomes only of households that were already running a business before they borrowed.",
     "The high repayment rates of poor borrowers show that small loans are a sound way of reducing poverty."], 0,
    "Paragraph 2 reports no detectable average gain in income, and paragraph 3 rejects the verdict of failure while pointing to gains for existing businesses and the value of moving money across time. The 'failed' option is the commentators' verdict that the author disputes.", { p: P15, k: "Main idea" });
  g("rc-p15-q2", 3, "The finding that households already running a business gained from credit while households that started one gained little suggests that the promoters of microfinance were mistaken in assuming that",
    ["poor borrowers without collateral could be relied upon to repay their loans.",
     "most poor people would run profitable businesses if only they had capital.",
     "groups of borrowers would be willing to guarantee one another's repayment.",
     "existing small businesses among the poor were short of capital for expansion."], 1,
    "The author draws the lesson directly: 'entrepreneurial talent is scarcer than the original reasoning assumed'. That reasoning held that the poor were 'held back only by lack of capital'. Repayment did prove reliable, and existing businesses did benefit, so those two assumptions were borne out.", { p: P15, k: "Inference" });
  g("rc-p15-q3", 3, "The author returns to the subject of repayment rates in the final sentence primarily in order to",
    ["show that the randomised studies measured repayment less accurately than income.",
     "suggest that repayment rates were lower than the promoters of microfinance had claimed.",
     "argue that lenders ought to judge a loan programme by its repayment rate alone.",
     "show that a fact once taken as proof of the promoters' reasoning supports only a weaker conclusion."], 3,
    "In paragraph 1 high repayment was 'taken as a sign that the reasoning was sound'. The last sentence reinterprets the same fact: it shows the poor are 'reliable customers, not that the loans made them less poor'. The rates themselves are not disputed.", { p: P15, k: "Function" });
  g("rc-p15-q4", 2, "According to the passage, the randomised studies found each of the following EXCEPT:",
    ["more borrowing in the places where microcredit was made available.",
     "a rise in investment in small businesses where microcredit was available.",
     "a marked improvement in the schooling of children in borrowing households.",
     "a shift in borrowers' spending toward durable goods and away from small indulgences."], 2,
    "Borrowing and business investment rose, and spending shifted toward durable goods. Measures of schooling 'moved little', so a marked improvement was not found.", { p: P15, k: "Detail (EXCEPT)" });

  /* ---- p16: why Britain industrialised first ---- */
  var P16 = para(
    "Why sustained industrial growth began in Britain in the eighteenth century, and not in France, China or the Netherlands, remains a central question of economic history. One school emphasises institutions. After the political settlement of the late seventeenth century, the argument goes, property was secure against arbitrary seizure, the state honoured its debts, and investors could therefore commit capital to long-lived ventures. A difficulty for this view is that the Dutch Republic enjoyed comparable security and more sophisticated finance a century earlier and yet did not industrialise first.",
    "A second school looks to prices. British wages were high by the standards of the time, while coal, thanks to accessible deposits, was exceptionally cheap. The early steam engines and spinning machines were so wasteful of fuel and capital that they paid for themselves only where labour was dear and energy cheap; elsewhere, adopting them would have lost money. On this account the Industrial Revolution was a rational response to a peculiar set of prices, and it spread abroad only after British engineers had improved the machines enough to make them profitable at other countries' prices.",
    "The price-based account explains why the new machines were adopted in Britain, but critics observe that a motive to invent is not the same as the capacity to do so. High wages had existed in other times and places without calling forth mechanisation. What Britain also possessed, a third school contends, was an unusually dense population of skilled artisans, such as clockmakers, millwrights and instrument makers, together with a culture in which practical men and natural philosophers exchanged knowledge freely. Prices may have set the direction of invention; they did not supply the inventors.",
    "These explanations are often presented as rivals, but each addresses a different link in the chain: the security to invest, the incentive to mechanise, and the ability to build. The more fruitful question may be why all three were present together only once."
  );
  g("rc-p16-q1", 2, "The primary purpose of the passage is to",
    ["argue that high wages and cheap coal were the decisive cause of Britain's early industrialisation.",
     "show that secure property rights played no part in the Industrial Revolution.",
     "survey three explanations of Britain's early industrialisation and suggest that they complement one another.",
     "explain why the Dutch Republic, despite its advanced finance, failed to industrialise."], 2,
    "Three schools are presented, each with a limit, and the last paragraph says 'each addresses a different link in the chain'. The author gives no school priority, and institutions are kept as 'the security to invest', not dismissed.", { p: P16, k: "Primary purpose" });
  g("rc-p16-q2", 3, "On the price-based account, a French mill owner of the 1770s who chose not to install one of the early spinning machines was most likely",
    ["acting sensibly, since at French wages and fuel costs the machine would not have repaid its cost.",
     "held back by the lack of skilled artisans able to build and maintain such a machine.",
     "deterred by the fear that the state might seize the profits the machine produced.",
     "unaware that such machines were being used profitably by mill owners in Britain."], 0,
    "The early machines 'paid for themselves only where labour was dear and energy cheap; elsewhere, adopting them would have lost money'. On this account, not adopting was rational. The shortage of artisans is the third school's point and insecurity of property is the first school's.", { p: P16, k: "Inference" });
  g("rc-p16-q3", 1, "The author mentions the Dutch Republic in the first paragraph in order to",
    ["give an example of a country that industrialised before Britain did, though by a different route.",
     "show that high wages were not peculiar to the British economy.",
     "suggest that Dutch finance was less developed in that period than is usually supposed.",
     "indicate that secure property and good finance were not enough by themselves to bring about industrialisation."], 3,
    "The Dutch had 'comparable security and more sophisticated finance a century earlier and yet did not industrialise first', which is called 'a difficulty' for the institutional view. The conditions that school stresses were present without the result.", { p: P16, k: "Function" });
  g("rc-p16-q4", 3, "Which of the following, if true, would most weaken the price-based account described in the second paragraph?",
    ["Wages in the Dutch Republic were also high by the standards of the time, but coal there was far more expensive than in Britain.",
     "Over several decades British engineers greatly reduced the fuel consumed by steam engines.",
     "Unmodified early British spinning machines were adopted at a profit, within a few years, in regions abroad where wages were low and fuel was dear.",
     "Skilled instrument makers were more numerous in Britain than in France throughout the eighteenth century."], 2,
    "The account says the early machines would have 'lost money' outside Britain's unusual prices and spread only after improvement. Quick, profitable adoption of unmodified machines where labour was cheap and fuel dear contradicts that directly. The Dutch case fits the account (dear labour but not cheap energy), and the artisan point adds to the account without contradicting it.", { p: P16, k: "Weaken" });

  /* ================= CAT-style passages ================= */

  /* ---- p17: luck and blame ---- */
  var P17 = para(
    "Two contractors, each hurrying to finish, skip the same inspection of the scaffolding they have put up. That night a storm passes over one site and misses the other. One scaffold stands; the other falls and kills a passer-by. We do not hesitate to judge the second contractor more harshly, and the law agrees with us, yet nothing within either man's control distinguishes them. The difference lies wholly in the weather.",
    "This is awkward for a conviction that most of us would also affirm without hesitation: that people can be blamed only for what is up to them. The conviction is not a philosopher's invention. It is what we appeal to when we excuse the person who was pushed, or deceived, or ill. If it is sound, the two contractors are equally culpable and our differing reactions are a kind of superstition, a habit of reading guilt off outcomes that a clearer mind would give up.",
    "Some philosophers have drawn exactly that conclusion and recommended that we reform our reactions accordingly. The recommendation has an austere appeal. But consider how far the principle reaches once it is let loose. The contractor did not choose the temperament that made him careless, nor the training that failed to correct it, nor the deadline that pressed on him that week. If luck in outcomes is to be discounted, consistency seems to require discounting luck in character and situation as well, and when everything a person did not control has been subtracted, what remains to be judged is a point without extension. The principle that promised to purify moral judgement ends by abolishing its object.",
    "The opposite response, which simply accepts that results matter and leaves it there, is hardly more comfortable; it cannot say why the unlucky contractor, of all the equally reckless, deserves what falls on him. It may be that the discomfort is not a defect awaiting repair. The contractor whose scaffold fell does not think of himself as merely one of many who cut a corner. He thinks: I did this. An account of responsibility that had no room for that thought, that told him his anguish rested on a confusion, would be tidier than the one we have. Whether it would describe creatures who take their own actions seriously is another matter. Our practice of judging by results may be less a failure to apply our principles than a sign that those principles, taken alone, were never the whole of what we believe."
  );
  c("rc-p17-q1", 2, "Which of the following best captures the central idea of the passage?",
    ["We ought to reform our moral reactions so that people who are equally careless are blamed equally, whatever happens to follow from their carelessness.",
     "Since nobody controls his character or circumstances, the practice of holding people morally responsible has no rational basis and should be given up.",
     "The law is right to punish according to results, because results are the only evidence of carelessness that a court is in a position to examine.",
     "Judging by outcomes conflicts with the principle that blame depends on control, but the conflict may show the limits of that principle and not an error to be removed."], 3,
    "The last paragraph says the discomfort may not be 'a defect awaiting repair' and that judging by results may show our principles 'were never the whole of what we believe'. The reform option is the philosophers' proposal that the author shows to be self-defeating. The second option is where that proposal leads, which the author treats as a reason to reject it.", { p: P17, k: "Main idea" });
  c("rc-p17-q2", 3, "The phrase 'a point without extension' is used to suggest that",
    ["a person stripped of everything he did not choose has no features left on which a moral judgement could fasten.",
     "the moment at which a careless decision is taken is too brief for anyone to be held accountable for it.",
     "moral judgement is at its most exact when it attends only to what lay within the agent's control.",
     "the difference between the two contractors is too small to justify any difference in the way they are treated."], 0,
    "The phrase describes 'what remains to be judged' once outcome, character and situation have all been subtracted, and the next sentence says the principle 'ends by abolishing its object'. A point has position and no size: nothing is left to assess. The third option takes the image as praise of precision, when it is the author's objection.", { p: P17, k: "Meaning in context" });
  c("rc-p17-q3", 3, "With which of the following statements would the author most likely agree?",
    ["The belief that people can be blamed only for what they control is a product of philosophy with little part in everyday moral thinking.",
     "The second contractor deserves the heavier penalty because his conduct showed a greater disregard for the safety of others.",
     "An account of responsibility can be more consistent than our actual practice and, for that very reason, a poorer description of what we are.",
     "Unease about a moral practice is a reliable sign that the principles behind it have not yet been worked out with enough care."], 2,
    "The author says an account with no room for 'I did this' 'would be tidier than the one we have', and doubts it 'would describe creatures who take their own actions seriously'. Tidiness is bought at the cost of fidelity. The first option contradicts 'not a philosopher's invention', and the last contradicts 'not a defect awaiting repair'.", { p: P17, k: "Inference" });
  c("rc-p17-q4", 3, "The author introduces the contractor's thought, 'I did this', primarily in order to",
    ["show that the second contractor was in fact more careless than the first.",
     "suggest that an agent's relation to what he has brought about is something the control principle leaves out.",
     "illustrate how feelings of guilt can lead people to judge themselves irrationally.",
     "show that the law's verdict shapes the way an offender comes to see himself."], 1,
    "The thought is set against an account that would tell him 'his anguish rested on a confusion'. The author uses it as something a control-only view cannot accommodate. The author declines to call the anguish irrational, and the two men are stipulated to be equally careless.", { p: P17, k: "Function" });

  /* ---- p18: language and thought ---- */
  var P18 = para(
    "The idea that the language we speak shapes the world we perceive has had an unusual career: embraced with enthusiasm, discredited with equal enthusiasm, and now readmitted in a form that neither its early champions nor its debunkers would quite recognise. In its strong version the idea held that speakers of different languages inhabit different realities, that a people whose grammar lacks tenses cannot conceive of time as we do. This was always more thrilling than plausible. The examples offered for it tended to dissolve on inspection, and the claim sat badly with the plain fact of translation: if thought were imprisoned by grammar, we could not explain to one another what our languages fail to say, yet we do so constantly, at the cost of a few extra words.",
    "The reaction went further than the evidence required. For a generation it was orthodox to hold that languages differ only on the surface, as different costumes over one universal body of thought. That position has in turn been worn down by careful experiment. Speakers of languages that mark a boundary between two shades of blue with separate basic words are fractionally quicker to tell those shades apart. Speakers of languages that locate objects by compass direction, saying that the cup is to the north of the plate, keep track of their orientation with an accuracy that astonishes those of us who make do with left and right.",
    "What should be noticed about these findings is their scale. The effects are real, repeatable and small. The blue advantage is measured in milliseconds and vanishes if the speaker is given a verbal task to perform at the same time, which suggests that language is helping during the act of discrimination and has not rebuilt the eye. The compass-users have a skill, the fruit of lifelong practice their language obliges them to undertake, and not a different concept of space; taught the game, others improve.",
    "It is tempting to say, then, that the truth lies in the middle, but that formula flatters both sides. The interesting result is not that language influences thought a moderate amount. It is that the influence is of a particular kind: a language does not limit what its speakers can think so much as determine what they must attend to in order to speak at all. A grammar that requires me to mark whether I witnessed an event or merely heard of it does not give me a concept of evidence that you lack. It makes me exercise that concept a hundred times a day. Habits of attention so relentlessly drilled are not a prison, and they are not nothing either. Whoever finds this conclusion a disappointment was probably hoping that other minds would prove more foreign than they are, a hope that says more about the hoper than about language."
  );
  c("rc-p18-q1", 2, "The main point of the passage is that",
    ["the truth about language and thought lies roughly midway between the strong claim and its outright denial.",
     "recent experiments have vindicated the old claim that speakers of different languages live in different realities.",
     "language shapes thought by drilling speakers in attention to particular distinctions, not by restricting what they are able to conceive.",
     "differences between languages are superficial, since the effects found by experiment are too small to matter."], 2,
    "The fourth paragraph states it: a language determines 'what they must attend to in order to speak at all' without limiting what can be thought. The midway option is tempting, but the author rejects it by name: that formula 'flatters both sides', because the result concerns the kind of influence and not its amount.", { p: P18, k: "Main idea" });
  c("rc-p18-q2", 3, "The author takes the fact that the blue advantage disappears during a simultaneous verbal task to indicate that",
    ["the advantage depends on language being available at the moment of judging, and reflects no lasting change in perception.",
     "speakers of such languages perceive blue differently from other people even when they are not using words.",
     "the experiments that first reported the advantage were unreliable and have failed to be repeated.",
     "performing two tasks at once slows speakers of every language to the same degree."], 0,
    "The inference drawn is that 'language is helping during the act of discrimination and has not rebuilt the eye'. Occupying the language faculty removes the help, so the help was linguistic and momentary. The effects are called 'real, repeatable', which rules out the unreliability option.", { p: P18, k: "Inference" });
  c("rc-p18-q3", 3, "The tone of the final sentence of the passage toward those who are disappointed by the author's conclusion is best described as",
    ["sympathetic, since the author shares their regret that the strong claim turned out to be false.",
     "indignant, since the author holds them responsible for a generation of careless research.",
     "detached, since the author expresses no view on why anyone should find the conclusion disappointing.",
     "wryly critical, since the author hints that their disappointment betrays an appetite for the exotic."], 3,
    "The disappointed reader 'was probably hoping that other minds would prove more foreign than they are, a hope that says more about the hoper than about language'. This is a dry rebuke, delivered in passing. It is neither sympathetic nor angry, and the author does offer a view about the source of the disappointment.", { p: P18, k: "Author's tone" });
  c("rc-p18-q4", 2, "Which of the following would best illustrate the kind of influence of language on thought that the author accepts?",
    ["Speakers of a language with no number words above three prove unable to learn to count larger sets of objects even after long and patient instruction.",
     "Speakers of a language whose verbs must mark the shape of the object handled sort objects by shape more readily than others, yet sort by colour without difficulty when asked.",
     "Speakers of two unrelated languages perform identically on every test of memory, attention and classification.",
     "Speakers of a language that lacks a word for a certain colour cannot see the difference between that colour and its neighbours."], 1,
    "The accepted influence is a habit of attention drilled by what the grammar requires, which leaves the capacity to think otherwise intact. The shape-marking case shows a trained tendency and no incapacity. The counting and colour cases are the strong 'prison' version, and identical performance is the universalist view.", { p: P18, k: "Application" });

  /* ---- p19: meritocracy ---- */
  var P19 = para(
    "The word 'meritocracy' was coined as a warning and adopted as a boast, and the reversal tells us something about the idea's power to flatter. A society in which positions go to the able and industrious, whatever their birth, is plainly preferable to one in which they go to the well-born. On that comparison nearly everyone agrees, and it is the only comparison that defenders of meritocracy usually care to make. The more searching question is what such a society does to the people in it once the principle is believed as well as practised.",
    "An aristocracy of birth had at least this to be said for it: nobody supposed that the duke had earned his dukedom, least of all the labourer on his estate. The labourer could regard his own station as a misfortune, an injustice, or the will of heaven; he was not invited to regard it as a verdict. Where advancement is understood to track merit, that consolation is withdrawn. Those who rise are encouraged to see their success as their own doing and to feel that they owe little to anyone. Those who do not rise are left with an explanation that is harder to bear than bad luck, namely that they were measured and found wanting. Inequality that is believed to be deserved is, for that reason, less likely to trouble the conscience of those it favours.",
    "It may be replied that this is a complaint about imperfect meritocracy, to be met by making opportunity more genuinely equal. Certainly the present arrangements are imperfect; the children of the successful arrive at every selective gate already coached. But the reply misses the form of the objection. Suppose the coaching were abolished and the race run fair. The talents that win it would still be an inheritance the winner did nothing to deserve, and the fact that a given society pays handsomely for skill at mathematics and poorly for skill at nursing the dying would still be no achievement of the mathematician's. A perfected meritocracy would not soften the verdict on the losers. It would remove their last grounds for appeal.",
    "None of this is an argument for appointing surgeons by lot. Competence must be sought where competence matters, and no one has devised a better means than open competition for finding it. The argument concerns something else: the slide from the sensible claim that jobs should go to those who can do them to the quite different claim that those who get them thereby deserve all that follows, and that the rest have no one to blame but themselves. The first is a rule for filling posts. The second is a theory of human worth, and a society can keep the rule while declining the theory. Whether ours shows much inclination to do so is doubtful."
  );
  c("rc-p19-q1", 2, "The author's central concern in the passage is",
    ["the unfairness of present arrangements, under which the children of the successful are coached for every competition.",
     "the attitudes toward success and failure that belief in meritocracy fosters, which would persist even if opportunity were made equal.",
     "the superiority of a society ordered by birth over one in which positions are filled by open competition.",
     "the impossibility of measuring ability accurately enough to decide who should hold responsible positions."], 1,
    "The first paragraph announces the question: what such a society 'does to the people in it once the principle is believed'. Paragraph 3 shows the objection survives a fair race. Coaching is conceded and then set aside as missing 'the form of the objection', and competition for posts is endorsed in the last paragraph.", { p: P19, k: "Main idea" });
  c("rc-p19-q2", 3, "The discussion of the labourer and the duke implies that",
    ["an aristocracy of birth distributed positions more justly than a meritocracy does.",
     "labourers under an aristocracy were on the whole content with their station in life.",
     "the duke acknowledged obligations to his labourers that the successful in a meritocracy no longer feel toward anyone.",
     "a hierarchy that does not claim to be deserved may be easier on the self-respect of those at the bottom than one that does."], 3,
    "The labourer 'was not invited to regard it as a verdict', and where rank tracks merit 'that consolation is withdrawn'. The point is about what the losing position means to the person in it. The author says meritocracy is 'plainly preferable', so no claim of greater justice is made, and the labourer may have thought his lot 'an injustice', which is hardly contentment.", { p: P19, k: "Inference" });
  c("rc-p19-q3", 3, "The author asks the reader to suppose 'the coaching were abolished and the race run fair' in order to",
    ["show that the objection holds, and holds more strongly, under ideal conditions, and so is not a complaint about imperfect practice.",
     "concede that genuine equality of opportunity would meet most of the objections raised in the second paragraph.",
     "argue that genuine equality of opportunity can never be achieved in any actual society.",
     "suggest that inherited talent ought to be offset by handicaps imposed on the gifted."], 0,
    "The supposition answers the reply that the complaint is only about 'imperfect meritocracy'. Even in a fair race talent is undeserved and the market's valuations are no one's achievement, so a perfected system 'would remove their last grounds for appeal'. The author grants the fair race for the sake of argument and does not claim it is unattainable.", { p: P19, k: "Function" });
  c("rc-p19-q4", 2, "With which of the following statements would the author be LEAST likely to agree?",
    ["Hospitals ought to select their surgeons by tested ability and not by family connection.",
     "That a society pays more for one skill than for another reflects its circumstances, not the virtue of those who have the skill.",
     "Someone who wins a fairly run competition for a highly paid post may take the pay as the measure of what he or she deserves.",
     "Making opportunity more equal would leave the author's principal objection to meritocracy unanswered."], 2,
    "The author attacks 'the slide' from jobs going to the able to the claim that 'those who get them thereby deserve all that follows'. Treating pay as a measure of desert is that slide. The other three restate the last paragraph on surgeons, the point about mathematics and nursing, and the reply to the equal-opportunity objection.", { p: P19, k: "Author's view (EXCEPT)" });

  /* ---- p20: clock time ---- */
  var P20 = para(
    "We are so accustomed to asking what time it is that we forget the question once had no precise answer, and that nobody felt the lack. For most of history the day was divided by tasks and by the sun. Work began at first light and ended when it was done or when the light failed; a journey took as long as it took to cook rice or say a prayer. The hours, where they were counted at all, stretched in summer and shrank in winter, since each was simply a twelfth part of the daylight. Time, in this dispensation, was not a container in which events occurred. It was a property of the events themselves.",
    "The mechanical clock, spreading from monasteries to town squares in late medieval Europe, is usually given the credit, or the blame, for changing this. The story is a good one: once equal hours could be struck by a machine, time detached itself from tasks and seasons and became an abstract quantity that could be measured, sold and wasted. But machines do not impose themselves. Public clocks existed for centuries without much disturbing the rhythms of rural labour, and societies that admired clocks as marvels did not all reorganise their days around them. A clock tells you the hour; it cannot make you care.",
    "What made people care was a change in how labour was bought. A farmer who works his own field, or an artisan paid by the piece, has no reason to count hours, because what is exchanged is the product. An employer who hires labour by the day or the hour has every reason, because what he has bought is time itself, and time not filled with work is money lost. It was in the workshops and mills where labour was hired in this way that bells, timetables and fines for lateness appeared, and it was there that workers were taught, often against fierce resistance, to feel idleness as theft. Within a generation or two they had learned the lesson well enough to turn it round, and were demanding shorter hours and payment for overtime. They had accepted their employers' categories in order to fight them.",
    "It would be a mistake to treat this as a story of loss only, as some of its narrators do, lingering over the vanished ease of task-time as though hunger had not been its frequent companion. Synchronised time is what allows strangers to cooperate at a distance, trains to connect, surgeons to assemble. Still, something in the older experience has become almost unimaginable to us, and its unimaginability is the measure of the change. We no longer merely use the clock. We consult it to find out whether we are hungry, whether we are tired, and whether we have done enough."
  );
  c("rc-p20-q1", 2, "Which of the following best expresses the main idea of the passage?",
    ["The modern sense of time owes less to the invention of the clock than to the hiring of labour by the hour, and it has reshaped experience in ways that are useful and hard to see.",
     "The mechanical clock detached time from tasks and seasons and so turned it into an abstract quantity that could be measured, bought and sold.",
     "The replacement of task-time by clock-time was a loss, since it deprived working people of an ease they had enjoyed for most of history.",
     "Workers who at first resisted the discipline of the clock eventually used it to win shorter hours and payment for overtime."], 0,
    "Paragraph 2 denies that the clock alone did the work ('machines do not impose themselves'), paragraph 3 locates the cause in how labour was bought, and paragraph 4 weighs the gains against what has become unimaginable. The second option is 'the story' the author questions, and the third is the loss-only reading the author calls a mistake.", { p: P20, k: "Main idea" });
  c("rc-p20-q2", 3, "The statement that workers 'had accepted their employers' categories in order to fight them' implies that",
    ["workers came in time to agree with their employers that long hours of work were necessary for production.",
     "employers encouraged the campaigns for shorter hours as a way of raising output per hour.",
     "the demand for shorter hours took for granted the very view of time as a measured commodity that workers had earlier resisted.",
     "workers gave up their resistance to time discipline once they were paid for overtime."], 2,
    "To demand fewer hours and overtime pay is already to treat time as something measured and sold, which is the employers' view that workers had first fought. They 'learned the lesson well enough to turn it round'. Nothing says they came to accept long hours or stopped contending with employers.", { p: P20, k: "Inference" });
  c("rc-p20-q3", 3, "The observation that 'public clocks existed for centuries without much disturbing the rhythms of rural labour' serves to",
    ["show that early clocks were too inaccurate to be used for organising work.",
     "cast doubt on the view that the technology was sufficient to produce the new attitude to time.",
     "suggest that rural workers were more attached to tradition than workers in towns.",
     "support the claim that clocks were first valued for religious and not economic reasons."], 1,
    "The sentence backs up 'machines do not impose themselves' and leads to 'A clock tells you the hour; it cannot make you care'. If the clock were enough, centuries of public clocks would have changed rural routines. Accuracy and rural temperament are not discussed.", { p: P20, k: "Function" });
  c("rc-p20-q4", 2, "By the reasoning of the third paragraph, which of the following workers would have had the LEAST reason to keep count of the hours worked?",
    ["A spinner engaged by a mill at a fixed wage for each day of attendance.",
     "A clerk whose employer deducts pay for each quarter of an hour of lateness.",
     "A weaver who owns her loom and is paid for each finished length of cloth.",
     "A labourer hired by the hour to load carts at a warehouse."], 2,
    "An artisan 'paid by the piece has no reason to count hours, because what is exchanged is the product'. The weaver sells cloth, not time. The other three are hired by the day or hour, the arrangement under which time itself is what the employer has bought.", { p: P20, k: "Application" });

  /* ---- p21: forgery ---- */
  var P21 = para(
    "Suppose a painting has hung for forty years in a great museum, admired by scholars and loved by the public, and is then shown beyond doubt to be a forgery. It is taken down. Nothing about the canvas has changed: the same colours, the same composition, the same power to hold the eye. If aesthetic value is a matter of how a work looks, the museum has done something irrational, and the visitors who now feel cheated ought instead to feel grateful that a second master was at work.",
    "The tough-minded response is to say exactly this, and to diagnose our reaction as snobbery, a reverence for names and prices dressed up as taste. There is enough snobbery in the art world to make the diagnosis tempting. Yet it proves too much. It would follow that a flawless copy of a poem written out by a schoolchild is the same achievement as the poem, and nobody believes that. We distinguish, without strain, between what a thing is like and what it took to bring it about.",
    "A work of art is not only an arrangement of surfaces; it is the trace of a performance. When we admire a painting from the seventeenth century, part of what we admire is that someone, then, with the means and conventions available, solved certain problems in this way for the first time, or pushed a manner further than it had gone. The forger solves a different and lesser problem: how to produce what will pass for such a solution three centuries after the solution is known. His skill may be considerable. It is not the skill we took ourselves to be admiring, and our sense of having been deceived is a recognition of that fact, not a failure of nerve.",
    "This account, however, is more comfortable than it should be, for it suggests that our eyes were never wrong, only our information. The embarrassing truth is that forgeries commonly look obvious a generation later. Each age reads its own taste into the masters it admires, and the forger, who shares his age's taste, paints the old master as his contemporaries wish to see him; when taste moves on, the disguise falls away. If so, the forty years of admiration were not admiration of the seventeenth century at all. They were the museum-going public admiring its own reflection. The forger's offence is to have deceived us; his unintended service is to have shown how much of what we call seeing is expecting. That is not a reason to rehang the picture among the masters. It might be a reason to hang it somewhere, with an honest label, as a document of ourselves."
  );
  c("rc-p21-q1", 3, "Which of the following best states the main idea of the passage?",
    ["Our rejection of forgeries is a form of snobbery dressed up as taste, since a forged painting looks exactly as it did before it was exposed and has lost none of its power to please.",
     "The aesthetic value of a painting lies wholly in its appearance, so that an undetected forgery is as valuable as an original.",
     "We are right to value an original above a forgery because art is prized as achievement, yet the success of forgeries shows how far admiration is shaped by the expectations of the admirer's own time.",
     "Forgeries deserve to hang beside the works they imitate, because they reveal the taste of the period in which they were made."], 2,
    "Paragraph 3 justifies the rejection (a work is 'the trace of a performance'), and paragraph 4 adds the uncomfortable second half: 'how much of what we call seeing is expecting'. The snobbery view 'proves too much', and the author says exposure is 'not a reason to rehang the picture among the masters'.", { p: P21, k: "Main idea" });
  c("rc-p21-q2", 3, "The claim that forgeries 'commonly look obvious a generation later' implies that",
    ["techniques for detecting forgeries improve with each generation of scholars and scientific instruments.",
     "forgers of an earlier generation were less skilful than the forgers who came after them.",
     "a later generation has a better understanding of the old masters than an earlier one had.",
     "a forgery succeeds partly through features of the forger's own period, which his contemporaries are unable to see as such."], 3,
    "The forger 'paints the old master as his contemporaries wish to see him; when taste moves on, the disguise falls away'. What hid the forgery was shared taste, invisible to those who shared it. The passage speaks of taste moving on, not of better understanding or better detection: each age 'reads its own taste' into the masters, the later one included.", { p: P21, k: "Inference" });
  c("rc-p21-q3", 2, "The author mentions a schoolchild's copy of a poem in order to",
    ["show that the charge of snobbery leads to a conclusion that nobody accepts.",
     "argue that copying a great work is a worthwhile exercise for a beginner.",
     "suggest that poems, unlike paintings, cannot be forged in any real sense.",
     "illustrate the difference between the skill of a forger and that of a child."], 0,
    "The example follows 'Yet it proves too much'. If only what a thing is like mattered, the child's copy would equal the poem as an achievement, 'and nobody believes that'. It is a reduction of the tough-minded view to an absurdity.", { p: P21, k: "Function" });
  c("rc-p21-q4", 2, "The author calls the account given in the third paragraph 'more comfortable than it should be' because that account",
    ["excuses the forger by granting that his skill may be considerable.",
     "lets us suppose that our perception was sound and that only our knowledge of the facts was at fault.",
     "implies that museums act irrationally when they take down an exposed forgery.",
     "treats a painting as nothing more than an arrangement of surfaces."], 1,
    "The reason follows at once: 'it suggests that our eyes were never wrong, only our information'. The fourth paragraph then argues that our eyes were wrong too. Treating a painting as a mere arrangement of surfaces is the view the third paragraph rejects, not the one it holds.", { p: P21, k: "Detail" });

  /* ---- p22: translation ---- */
  var P22 = para(
    "The complaint against translation is old and always the same: something is lost. The complaint is true, and those who make it generally suppose that it settles a question, when it merely opens one. Lost compared with what? The standard implied is the original as it exists for an ideal reader of the original language, one who catches every allusion and hears every cadence. Such readers are rare even among native speakers, and for a text several centuries old there are none at all. The contemporary reader of an old poem in her own language is already reading across a distance; words have shifted, references have died, the music of the line is heard through an accent the poet never knew. She is, in effect, translating, and is spared the knowledge only because the spelling looks familiar.",
    "To see translation as loss is to picture meaning as a cargo carried from one vessel to another, some of it inevitably spilt. The picture is natural and misleading. A poem's meaning is not a content separable from its words and then repackaged. It is something that happens when those words meet a reader formed by a particular language and time. The translator, then, cannot transport what the poem means. He can only make a second thing, in other words, that will happen to a different reader in a comparable way, and to do so he must decide what, in the first thing, mattered most: the sense, the metre, the strangeness, the ease. Every translation is in this respect a piece of criticism, an argument about the original conducted by other means.",
    "This is why great works need to be translated again in each generation, a fact the cargo picture cannot explain. If meaning were simply carried over, one sound translation would serve for ever. In practice translations age faster than their originals. The original is allowed its archaism; it belongs to its period and we make allowances. The translation was made to be transparent to its own moment, and when that moment passes, what once seemed natural reads as mannered.",
    "One might conclude that translators deserve more honour than they get, and so they do. But the argument has a less soothing implication for those of us who read only in translation and suppose that we know the book. We know a reading of it, one among the many it can bear, chosen by someone whose priorities we were not told. This is no cause to stop reading translations; the alternative, for most of us, is not the original but nothing. It is a reason to read two where we can, and to distrust the one that reads as though it had been written in our own language yesterday. Its smoothness is not a window. It is the translator's most thorough intervention."
  );
  c("rc-p22-q1", 2, "The main idea of the passage is that",
    ["translation always loses something of the original, so that serious readers should learn the language of the works they care about.",
     "translators are artists in their own right and deserve far more honour than they have generally received.",
     "old poems are as remote from modern readers of their own language as they are from readers of a translation.",
     "translation is better understood as an interpretive remaking than as a transfer with losses, and translations should be read with that in mind."], 3,
    "Paragraph 2 replaces the cargo picture with translation as 'a piece of criticism', and paragraph 4 draws the consequence for readers: we know 'a reading' of the book. The author grants that translators deserve honour but calls that the soothing conclusion and moves past it. The author says the alternative to translation is 'nothing', and does not urge learning languages.", { p: P22, k: "Main idea" });
  c("rc-p22-q2", 3, "The author's advice to 'read two where we can' most strongly implies that comparing two translations of a work allows a reader to",
    ["decide which of the two translators had the better command of the original language.",
     "see something of the choices each translator made, and so of what the original leaves open.",
     "arrive, by combining them, at the meaning that the original has for an ideal reader.",
     "discover which of the two versions has aged less since the time it was made."], 1,
    "A single translation is 'one among the many' readings the original can bear, 'chosen by someone whose priorities we were not told'. A second version exposes those priorities by differing from the first. Reaching the ideal reader's meaning is ruled out: the passage denies that such a reader, or a separable meaning, is available.", { p: P22, k: "Inference" });
  c("rc-p22-q3", 3, "The author describes the contemporary reader of an old poem in her own language primarily in order to",
    ["argue that old poems ought to be modernised for present-day readers.",
     "show that native speakers understand poetry less well than is usually assumed.",
     "undermine the assumption that readers of the original have access to it without any mediation.",
     "explain why translations of old poems age more quickly than the poems themselves."], 2,
    "The complaint about loss measures translation against the original as an ideal reader has it. The example shows that even a reader of the original language is 'in effect, translating', so that standard is not available to anyone. Ageing of translations is a separate point made in paragraph 3.", { p: P22, k: "Function" });
  c("rc-p22-q4", 3, "In the context of the passage, the statement that a translation's 'smoothness is not a window' means that",
    ["a fluent translation conceals the many decisions by which the foreignness of the original has been removed.",
     "a fluent translation is usually a less accurate one, because accuracy requires awkward phrasing.",
     "a translation should preserve the word order of the original even where this is hard to read.",
     "a fluent translation will date sooner than a translation written in a deliberately archaic style."], 0,
    "A window would let us see the original directly. The author says instead that smoothness is 'the translator's most thorough intervention': the more natural the result, the more has been decided on the reader's behalf and hidden. The author does not say fluent versions are less accurate, only that their ease should not be mistaken for transparency.", { p: P22, k: "Meaning in context" });

  /* ---- p23: what GDP measures ---- */
  var P23 = para(
    "National income accounting was devised in the 1930s and 1940s for a limited and urgent purpose: governments facing depression and then war needed to know how much the economy was producing and how much of that output they could commandeer. The architects of the accounts were candid about what the resulting figure left out, and at least one of them warned explicitly against treating it as a measure of welfare. The warning was noted and ignored. Within two decades gross domestic product had become the scoreboard by which nations ranked themselves, and its growth the test of a government's competence.",
    "The defects of the measure as a guide to well-being are by now a familiar litany. It counts what is sold and overlooks what is done for nothing, so that a country grows richer on paper when its citizens stop cooking for their families and start buying meals. It treats the depletion of a forest as income and not as the sale of an asset. It adds the cost of cleaning up a spill to the output that caused it. It is indifferent to who receives the income it totals. Every finance minister can recite the list, and the recital changes nothing.",
    "It is worth asking why. The usual answer is that no alternative commands agreement, and this is true as far as it goes: composite indices of well-being require someone to decide how much a year of schooling is worth against a unit of clean air, and such weights are easily attacked as arbitrary. But GDP embodies weights of its own. It values each good at its market price, which is to say according to the purchasing power of those who want it, and it sets the value of everything unpriced at zero. These are not the absence of a judgement. They are a judgement made long ago and since forgotten, which is the most secure condition a judgement can attain.",
    "The real advantage of GDP lies elsewhere. It is a single number, issued quarterly, comparable across countries and decades, and intimately tied to things a treasury must know: tax receipts, employment, the capacity to service debt. For those purposes it remains excellent, and proposals to abolish it mistake the fault. The fault is not in the instrument but in the habit of reading from it an answer to a question it was never built to address. A thermometer is not discredited because it cannot tell us whether the patient is happy. What would be odd is a medicine that, having only a thermometer, came to define health as a temperature, and odder still if the patients came to agree."
  );
  c("rc-p23-q1", 2, "Which of the following best expresses the main idea of the passage?",
    ["GDP should be replaced by a composite index of well-being, since its defects as a measure of welfare are well known and serious.",
     "GDP is a sound instrument for its original purposes; the trouble lies in treating it as a measure of well-being, a habit helped by the invisibility of the value judgements it contains.",
     "GDP is preferable to composite indices of well-being, because it rests on market prices, which involve no judgement, and not on arbitrary weights chosen by experts.",
     "The economists who devised national income accounts did not foresee that their figure would be used to rank nations."], 1,
    "The last paragraph says 'The fault is not in the instrument but in the habit of reading from it an answer to a question it was never built to address', and paragraph 3 explains why the habit persists. Abolition is said to 'mistake the fault', and the author denies that market prices are free of judgement.", { p: P23, k: "Main idea" });
  c("rc-p23-q2", 3, "The remark that being forgotten 'is the most secure condition a judgement can attain' implies that",
    ["value judgements made long ago are more likely to be sound than those made recently.",
     "the designers of the national accounts concealed the judgements built into their figure.",
     "a value judgement that is no longer recognised as one escapes the criticism aimed at those that are stated openly.",
     "the weights used in composite indices will be accepted once they have been in use for long enough."], 2,
    "Composite indices are 'easily attacked as arbitrary' because their weights are visible. GDP's weights (market price, and zero for the unpriced) are 'a judgement made long ago and since forgotten', so nobody attacks them. Security here means safety from challenge, not soundness. The designers were 'candid', so nothing was concealed.", { p: P23, k: "Inference" });
  c("rc-p23-q3", 2, "The passage mentions each of the following as a defect of GDP as a guide to well-being EXCEPT:",
    ["It ignores work that is done without payment, such as cooking for one's family.",
     "It records the using up of a natural resource as income and not as the loss of an asset.",
     "It takes no account of how the income it adds up is shared among people.",
     "It makes no allowance for changes in the general level of prices from one year to the next."], 3,
    "Unpaid work, depletion of a forest and indifference to distribution are all in the second paragraph. Adjustment for price changes is not mentioned (and in practice real GDP does adjust for it).", { p: P23, k: "Detail (EXCEPT)" });
  c("rc-p23-q4", 3, "The words 'and odder still if the patients came to agree', which end the passage, most strongly suggest that",
    ["citizens themselves have come to judge how well they are doing by the growth figure.",
     "doctors, unlike economists, would never mistake a single measurement for health.",
     "the public is better placed than governments to say what well-being consists in.",
     "citizens have been deceived by finance ministers about what the growth figure measures."], 0,
    "In the analogy the medicine that defines health as a temperature is the practice of treating GDP as welfare, and the patients are those whose welfare is in question. Their agreement means the public has adopted the scoreboard too. Nothing suggests deliberate deception: ministers 'can recite the list' of defects openly.", { p: P23, k: "Meaning in context" });

  /* ---- p24: wilderness ---- */
  var P24 = para(
    "The idea of wilderness, of land untouched by human hands, has been one of the most productive ideas in the history of conservation. It has inspired the setting aside of vast tracts as national parks and reserves, and it supplies the image, of forest or tundra empty of people, by which environmental campaigns still stir the public. It is also, as a description of almost any actual landscape, false.",
    "The forests that European colonists took for primeval had in many regions been shaped for millennia by their inhabitants, who burned undergrowth to favour game, tended groves of useful trees, and moved crops and animals from valley to valley. The open, park-like woodland the newcomers admired was a managed condition, and where the managers were removed, by disease or by force, it grew into the dense thicket that later generations mistook for the original state. Grasslands that now carry the status of natural heritage are in many cases the work of herders and their fires. To designate such places as wilderness, and then to protect them by excluding the people whose practices made them, is to preserve a landscape by abolishing its cause. The record of parks created through the eviction of their residents is long, and it is a record neither of justice nor, uniformly, of ecological success.",
    "One response to this history is to say that since no landscape is pristine, the distinction between the natural and the artificial is empty, and a plantation is as good as an old forest. The inference is as careless as the myth it replaces. That humans have influenced a place does not mean that all human influences are alike, and a woodland shaped over centuries by low-intensity burning harbours a diversity of life that a field of a single crop does not. To deny wilderness is not to deny that there are better and worse ways of living in a place.",
    "What the denial does require is a change in the question conservation asks. The old question was how to keep people out. It assumed that nature left alone would return to a known and stable condition, and that human presence could only degrade it. The questions that replace it are less clean: which processes, including which human ones, sustain what we value in a given landscape, and who is to decide what is valued? These cannot be answered by drawing a boundary and posting a guard. They require the tedious work of negotiation with those who live there, whose knowledge is frequently better than the ecologist's and whose interests do not always coincide with the animals'. It is a less romantic programme than the defence of Eden. It has the advantage that Eden was never available."
  );
  c("rc-p24-q1", 2, "The main argument of the passage is that",
    ["conservation has failed, because the landscapes it set out to protect were never natural in the first place.",
     "since every landscape bears the mark of human activity, there is no ground for preferring an old forest to a plantation.",
     "local residents, being the makers of the landscapes they live in, know them better than ecologists do and should be left to manage those landscapes as they see fit.",
     "the idea of untouched nature misdescribes most landscapes and has misdirected conservation, which should ask instead what processes, human ones included, sustain what is valued."], 3,
    "Paragraphs 1 and 2 show the idea is false and its effects harmful, paragraph 3 blocks the overreaction, and paragraph 4 gives the new question. The plantation option is the 'careless' inference the author rejects. Handing everything to residents ignores the remark that their interests 'do not always coincide with the animals''.", { p: P24, k: "Main idea" });
  c("rc-p24-q2", 3, "The second paragraph most strongly implies that, in some protected areas,",
    ["removing the inhabitants altered the very features of the landscape that protection was meant to preserve.",
     "the inhabitants were removed because their burning and herding were damaging the landscape.",
     "the dense thicket that replaced open woodland supported a greater variety of life than the woodland had.",
     "the eviction of residents was reversed once its ecological consequences became clear."], 0,
    "Where the managers were removed, open woodland 'grew into the dense thicket', and excluding the people whose practices made a place is 'to preserve a landscape by abolishing its cause'. The record of such parks is not 'uniformly' one of ecological success. The passage presents the residents' practices as what made the valued landscape, not as damage.", { p: P24, k: "Inference" });
  c("rc-p24-q3", 3, "The third paragraph functions in the passage chiefly to",
    ["offer a second argument against the creation of national parks and reserves.",
     "concede that the idea of wilderness, though false, remains useful to conservation.",
     "head off a conclusion that might be drawn from the author's argument but that the author does not accept.",
     "show that plantations of a single crop are the main threat to old forests."], 2,
    "Having denied that landscapes are pristine, the author anticipates the inference that 'a plantation is as good as an old forest' and calls it 'as careless as the myth it replaces'. The paragraph limits how far the denial of wilderness reaches. It concedes nothing to the wilderness idea and is not about threats to forests.", { p: P24, k: "Function" });
  c("rc-p24-q4", 2, "Which of the following policies would be most consistent with the view of conservation that the author favours?",
    ["Moving the villages that lie inside a reserve to its edge, with compensation, so that the core can return to its natural state.",
     "Agreeing with resident herders that they will continue the seasonal burning that maintains a grassland, while negotiating limits on grazing near nesting sites.",
     "Transferring a reserve to its residents to use entirely as they wish, on the ground that no landscape is natural.",
     "Ending all burning and grazing in a grassland reserve and allowing it to change without interference."], 1,
    "The author wants to identify 'which processes, including which human ones, sustain what we value' and to settle this by negotiation with residents, whose interests need not match the animals'. Continued burning plus negotiated limits fits both halves. Relocation and non-interference repeat the 'keep people out' approach, and unconditional transfer ignores the conflict of interests.", { p: P24, k: "Application" });

  /* ---- p25: recommendation systems ---- */
  var P25 = para(
    "The defence of the recommendation engine is disarmingly simple. It gives people what they want. The system that selects the next video or song or news item has no agenda of its own, we are told; it merely observes what each user chooses and supplies more of the same. If the result is sometimes trivial or inflammatory, the fault lies with human appetite and not with the mirror that reflects it. To object is to place oneself in the unattractive position of knowing better than other people what they ought to enjoy.",
    "The defence depends on a picture of wants as settled facts about a person, waiting to be detected. Sometimes they are. But consider what the system can observe. It sees what I click on, how long I linger, whether I return. It does not see what I would endorse on reflection, and the two come apart in ways everyone knows from the inside. I may linger over a quarrel between strangers and resent the hour it cost me. I may never click on the long essay that I would be glad, afterwards, to have read. A system tuned to the first kind of evidence serves the impulsive self at the expense of the considered one, and then cites the impulses as proof of what I wanted.",
    "There is a further difficulty, which the mirror image conceals. Tastes are not merely revealed by what we are offered; they are formed by it. Someone fed a narrowing diet of what she lingered on yesterday will, after a year, have preferences that the diet itself produced. At that point the claim that the system gives her what she wants is true and empty, as it would be true of a gardener who admires how well his plants have taken to the trellis.",
    "It does not follow that the engineers are villains or that an editor's hand was better. The old gatekeepers shaped taste as well, on the strength of far less information and with prejudices of their own, and nostalgia for them is mostly nostalgia for having been the kind of person they catered to. The difference worth attending to is one of visibility. An editor's choices were made by a nameable person, on grounds that could be stated and disputed. The system's choices emerge from an objective, such as time spent, that was chosen by someone, for commercial reasons, and is then presented as no choice at all. What should trouble us is not that our preferences are shaped. They always were. It is that the shaping is done in the name of a neutrality that, in the nature of the case, nobody can occupy, and that the only question asked of the outcome is whether we stayed."
  );
  c("rc-p25-q1", 2, "Which of the following best summarises the author's argument?",
    ["The claim that recommendation systems merely satisfy existing wants fails, because they act on partial evidence of wants, help to form them, and embody a chosen objective that goes unacknowledged.",
     "Recommendation systems are harmful because they supply trivial and inflammatory material, and human editors should be restored to select what people see.",
     "Recommendation systems are neutral mirrors of human appetite, and those who object to them presume to know better than others what they should enjoy.",
     "People's preferences have always been shaped by others, so there is nothing new or troubling about the influence of recommendation systems."], 0,
    "Paragraph 2 gives the partial evidence, paragraph 3 the formation of taste, and paragraph 4 the hidden objective 'presented as no choice at all'. The author says it does not follow 'that an editor's hand was better'. The last option stops halfway: preferences were always shaped, but what troubles the author is the claim of neutrality.", { p: P25, k: "Main idea" });
  c("rc-p25-q2", 3, "The comparison with the gardener and the trellis is meant to suggest that",
    ["a recommendation system, like a gardener, improves the things in its care.",
     "users are as passive as plants and bear no responsibility for what they watch.",
     "tastes that have grown slowly over many years are more genuine than tastes acquired in a short time.",
     "a preference that a system has itself cultivated cannot serve as independent justification for what the system supplies."], 3,
    "The claim that the system gives her what she wants is 'true and empty' once the diet has produced the wants. The gardener admires a shape he imposed. The fit between supply and preference then proves nothing about the merits of the supply. The author does not deny users' responsibility or rank tastes by how slowly they formed.", { p: P25, k: "Inference" });
  c("rc-p25-q3", 3, "The author's attitude toward the 'old gatekeepers' is best described as the view that they",
    ["were better judges of quality than any automated system, and are rightly missed.",
     "formed taste no less than the systems do and were no less partial, but could at least be identified and challenged.",
     "exercised little influence over what their readers and viewers came to prefer.",
     "were more biased and worse informed than the systems, and so deserve no place in the comparison."], 1,
    "They 'shaped taste as well ... with prejudices of their own', and nostalgia for them is deflated. The one difference the author keeps is 'visibility': choices 'by a nameable person, on grounds that could be stated and disputed'. The last option notes their faults but drops that difference, which is the point of the paragraph.", { p: P25, k: "Author's tone" });
  c("rc-p25-q4", 2, "Which of the following measures would most directly address what the author says 'should trouble us'?",
    ["Replacing automated recommendation with selection by teams of experienced human editors.",
     "Improving the accuracy with which the system predicts how long a user will stay.",
     "Requiring a platform to state publicly what its system is built to maximise, so that the aim can be examined and disputed.",
     "Removing inflammatory items from the pool of material that the system is able to recommend."], 2,
    "The trouble named is shaping 'done in the name of a neutrality' nobody can occupy, with an objective 'presented as no choice at all'. Making the objective explicit and open to dispute answers that directly. Human editors are said to be no better as such, and removing inflammatory items leaves the hidden objective in place.", { p: P25, k: "Application" });

  /* ---- p26: models and idealisation ---- */
  var P26 = para(
    "Every working scientist uses models known to be false. The economist reasons about markets populated by perfectly informed agents; the physicist treats a gas as a swarm of point particles that never attract one another; the population biologist lets generations succeed each other without overlap. None of these assumptions is believed. Each is adopted because the world, taken whole, is too tangled to reason about, and a simplified stand-in can be made to yield conclusions.",
    "The natural way to make this respectable is to treat idealisation as a temporary debt. The false assumption, on this view, is a first approximation, to be corrected as knowledge grows; friction is ignored today and added tomorrow, and the model converges on the truth as the omissions are restored. This describes some scientific practice accurately. It does not describe the cases that matter most. Many of the most valued models in science are kept deliberately simple long after the means of complicating them exist, and are valued for the simplicity. A model of predator and prey that tracks only two populations and two rates is retained not because ecologists are unaware of weather, disease and the rest, but because the stripped model shows that oscillation can arise from the interaction alone. Add the detail back and the prediction improves while the insight dims: one can no longer see which of forty factors is doing the work.",
    "This suggests that models serve two purposes that pull against each other. One is to forecast what a system will do, and here every relevant detail helps. The other is to understand why it does it, and here detail is frequently the enemy, since to understand is to see which features make the difference and which are along for the ride. A perfectly accurate simulation of the atmosphere, could one be built, would predict the weather superbly and would be very nearly as hard to understand as the atmosphere.",
    "Those who distrust models make much of their falsity, and those who build them are sometimes driven to defend each assumption as nearly true. Both have mistaken the terms of the bargain. The right question about an idealisation is not whether it is true, for it is not, but whether its falsity matters to the conclusion being drawn: whether the result survives when the assumption is relaxed. A conclusion that holds only so long as agents are perfectly informed is an artefact of the model. One that holds across many ways of being imperfectly informed has told us something about the world. The discipline lies in knowing which kind one has, and it is a discipline more often praised than practised, because the fragile result and the robust one look the same on the page, and telling them apart is expensive."
  );
  c("rc-p26-q1", 2, "The main point of the passage is that",
    ["scientific models rest on assumptions known to be false and therefore cannot be trusted to tell us about the world.",
     "idealised models are first approximations, which approach the truth as the details they omit are gradually put back.",
     "idealised models are valuable partly because of what they leave out, and should be judged by whether their conclusions depend on their false assumptions.",
     "the most useful scientific models are those that predict the behaviour of a system with the greatest accuracy."], 2,
    "Paragraph 2 shows simplicity is often the point, paragraph 3 separates understanding from forecasting, and paragraph 4 gives the test: 'whether the result survives when the assumption is relaxed'. The 'first approximation' option is the 'temporary debt' view, which the author says fails for 'the cases that matter most'.", { p: P26, k: "Main idea" });
  c("rc-p26-q2", 3, "The example of a perfectly accurate simulation of the atmosphere is used to imply that",
    ["such a simulation could never be built, whatever computing power were available.",
     "predictive accuracy and intelligibility can come apart, so that perfecting the first need not advance the second.",
     "weather forecasting would gain more from simpler models than from more detailed ones.",
     "the atmosphere is too complex a system for science ever to understand."], 1,
    "The simulation 'would predict the weather superbly and would be very nearly as hard to understand as the atmosphere'. It illustrates the two purposes that 'pull against each other'. For forecasting the author says 'every relevant detail helps', so simpler models are not recommended for prediction.", { p: P26, k: "Inference" });
  c("rc-p26-q3", 2, "By the author's criterion, which of the following would count as 'an artefact of the model'?",
    ["A result about pricing that was derived from a plainly unrealistic assumption and persists when that assumption is relaxed in several ways.",
     "A forecast that proved wrong because the data fed into an otherwise sound model were inaccurate.",
     "A result about the stability of a population that holds whether or not generations are assumed to overlap.",
     "A result about pricing that disappears as soon as buyers are assumed to have even slightly incomplete information."], 3,
    "An artefact is 'a conclusion that holds only so long as' the idealisation is in force. The pricing result that vanishes when information is slightly imperfect is that case. An unrealistic assumption does not by itself make a result an artefact: the first option survives relaxation, which is the mark of a robust result.", { p: P26, k: "Application" });
  c("rc-p26-q4", 3, "The author discusses the model of predator and prey primarily in order to",
    ["illustrate a model that is kept simple on purpose, because its simplicity isolates a cause sufficient for the effect.",
     "show that ecologists have neglected the influence of weather and disease on animal populations.",
     "give an example of a first approximation that was later corrected as knowledge grew.",
     "demonstrate that simple models predict the behaviour of populations better than detailed ones."], 0,
    "The model is retained 'not because ecologists are unaware of weather, disease and the rest, but because the stripped model shows that oscillation can arise from the interaction alone'. It is the counterexample to the 'temporary debt' view. The passage says adding detail improves prediction, so the last option reverses it.", { p: P26, k: "Function" });

  /* ---- p27: the gift ---- */
  var P27 = para(
    "Economists have long been puzzled by the gift. A sweater bought for a relative costs the giver a certain sum and is typically worth less than that sum to the recipient, who would have chosen differently; cash would have left her better off and him no worse. On this reckoning the annual exchange of presents destroys value on a grand scale, and the rational course is to hand over an envelope. That almost nobody outside the family circle regards the envelope as an adequate substitute is, for the theory, an anomaly to be explained away, usually by reference to sentiment.",
    "The anomaly dissolves once we stop assuming that the point of a gift is the transfer of a useful object. Anthropologists who studied societies in which gift exchange organised much of social life noticed that a gift carries three obligations: to give, to receive, and in time to return. The return must not be immediate and must not be exact. To repay at once, and to the same value, is to treat the gift as a sale and to announce that one wishes to owe nothing, which is to say that one wishes the relationship to end. A gift, properly conducted, leaves a remainder, a slight imbalance that gives the parties a reason to meet again. Its inefficiency is its function. The market transaction is designed so that the parties may walk away quits; the gift is designed so that they may not.",
    "Seen this way, the sweater that does not quite suit is doing its work. It shows that the giver thought about the recipient, guessed, and took a risk, none of which cash can show, because cash is precisely the thing that requires no knowledge of the person to whom it is given. The loss the economist measures is real. It is the price of a message that could not have been sent more cheaply, for a message that cost nothing would not be believed.",
    "It is easy, having seen this, to grow sentimental about the gift and to set it against the cold market as warmth against calculation. The societies that lived most fully by the gift would have found the contrast naive. There the gift was also an instrument of rivalry and rank; one could be crushed by a generosity one was unable to return, and chiefs competed to give more than their rivals could repay. The obligation that binds can also bind tightly. Part of what the market offered those who entered it was release from exactly this: the freedom to pay and be gone, owing nothing to anyone. We tend to count that freedom as a loss of community when we are lonely and as a liberation when our relatives are visiting, and both descriptions are accurate."
  );
  c("rc-p27-q1", 2, "Which of the following best states the main idea of the passage?",
    ["Gift-giving is economically wasteful, and people persist in it only out of sentiment.",
     "The gift embodies human warmth, which the spread of the market has steadily driven out.",
     "Societies organised around gift exchange were more competitive and oppressive than societies organised around the market.",
     "Gifts work by creating and sustaining obligations, which explains their apparent waste and also means they are no simple benign alternative to the market."], 3,
    "Paragraphs 2 and 3 explain the 'inefficiency' as function, and paragraph 4 warns against sentimentality: the obligation 'can also bind tightly', and the market offers release. The second option is the 'naive' contrast the author rejects. The third overstates paragraph 4, which ends by calling both descriptions of the market's freedom accurate.", { p: P27, k: "Main idea" });
  c("rc-p27-q2", 3, "By the reasoning of the second paragraph, a dinner guest who insists, before leaving, on paying the host the full cost of the meal would be",
    ["signalling, whether or not he means to, that he does not wish to remain under any obligation to the host.",
     "fulfilling in the most scrupulous way the obligation to return what he has received.",
     "showing that he values the host's company more highly than the food that was served.",
     "creating a slight imbalance that gives the two of them a reason to meet again."], 0,
    "'To repay at once, and to the same value, is to treat the gift as a sale and to announce that one wishes to owe nothing.' The return 'must not be immediate and must not be exact', so prompt exact payment breaks the rule and does not fulfil it. It removes the remainder that would give a reason to meet again.", { p: P27, k: "Inference" });
  c("rc-p27-q3", 3, "The statement that 'a message that cost nothing would not be believed' means, in context, that",
    ["recipients judge a gift mainly by the amount of money that the giver is known to have spent on it.",
     "the thought and risk a giver invests are what make the gift credible evidence of regard for the recipient.",
     "givers knowingly choose unsuitable presents in order to prove their sincerity.",
     "cash is an unacceptable gift because it is too easily spent on other things."], 1,
    "The gift 'shows that the giver thought about the recipient, guessed, and took a risk, none of which cash can show'. The cost that makes the message believable is that effort and exposure, with the economist's 'loss' as its price. It is not the sum spent, and the giver does not aim to miss.", { p: P27, k: "Meaning in context" });
  c("rc-p27-q4", 3, "The final sentence of the passage chiefly conveys the author's view that",
    ["people are inconsistent in their attitude to the market, and their complaints about it need not be taken seriously.",
     "the loss of community brought about by the market outweighs the freedom that it offers.",
     "the impersonality of the market is at once a real deprivation and a real relief.",
     "family obligations are more burdensome than the obligations created by gifts between strangers."], 2,
    "The freedom to 'pay and be gone' feels like loss when we are lonely and liberation when relatives visit, 'and both descriptions are accurate'. The humour does not dismiss either view: it affirms both. No weighing of one against the other is offered.", { p: P27, k: "Author's tone" });

  /* ---- p28: archives and silence ---- */
  var P28 = para(
    "Historians like to say that they follow the evidence, and the phrase carries a quiet assurance that the evidence is simply there, a deposit left by the past for anyone patient enough to sift it. Anyone who has worked in an archive knows better. What survives is what someone had the means and the motive to write down, the authority to file, and the luck or the power to keep. A colonial district office preserved its tax registers, its court proceedings and its reports on disturbances. It did not preserve the conversations in which those taxes were discussed by the people who paid them, because no one who could write was employed to listen.",
    "The consequence is not merely that some voices are missing. It is that those who are absent as speakers are abundantly present as objects. The peasant appears in the register as an amount owed, in the court record as an accused, in the report as a problem of order. We meet her only at the moments when she collided with the state, and only in the state's vocabulary. A history written innocently from such sources will reproduce the perspective of the office that compiled them, and will do so most completely when the historian is most scrupulous about citing nothing that the documents do not say.",
    "Two remedies have been proposed. The first is to read the official record against its grain: to treat the magistrate's report of a riot not as an account of what the rioters wanted but as evidence of what the magistrate feared, and to look in his omissions, his irritations and his inconsistencies for the outline of what he did not understand. The second is to go beyond the archive, to songs, oral tradition, the layout of villages, the memory of families. Both have produced remarkable work. Both carry a risk that their practitioners do not always admit. The historian who reads against the grain must supply, from somewhere, the voice that the document suppresses, and the supply is apt to come from her own sympathies. The rebels of one generation's scholarship have a way of sounding like the scholars.",
    "There is no clean exit from this. To write only what the archive permits is to write the state's history; to write past it is to risk ventriloquism. What can be asked of historians is perhaps a kind of candour that the genre has traditionally discouraged: to make the reader aware, in the telling, of where the sources stop and the inference begins, and to treat the silence not as a gap to be papered over but as a fact about the past as solid as any document. That a society left no record of what most of its members thought is itself something we know about it."
  );
  c("rc-p28-q1", 2, "The main idea of the passage is that",
    ["official archives are so biased toward the state that historians should set them aside and rely instead on songs, oral tradition and family memory.",
     "archives carry the outlook of those who made them, the methods for getting past this have risks of their own, and historians should therefore be open about where their sources end.",
     "historians who read official records against the grain can recover what ordinary people thought.",
     "colonial governments destroyed the records that would have preserved the views of the people they ruled."], 1,
    "Paragraphs 1 and 2 describe the bias, paragraph 3 the two remedies and their shared risk, and paragraph 4 the modest recommendation of 'candour'. The first and third options each adopt one remedy without the caution the author attaches. The passage says the views were never recorded, not that records were destroyed.", { p: P28, k: "Main idea" });
  c("rc-p28-q2", 3, "The claim that a history will reproduce the office's perspective 'most completely when the historian is most scrupulous about citing nothing that the documents do not say' implies that",
    ["historians ought to be less careful than they are about citing their sources.",
     "the more documents a historian consults, the more distorted the resulting account will be.",
     "careful historians are those most likely to sympathise with the officials who wrote the records.",
     "strict fidelity to the documents can pass on the bias of those who compiled them instead of correcting it."], 3,
    "If the documents speak only 'in the state's vocabulary', an account confined to what they say inherits that vocabulary whole. The care that guards against invention offers no protection against this. The author does not recommend carelessness: the last paragraph asks for more candour about inference, and sympathy with officials is not at issue.", { p: P28, k: "Inference" });
  c("rc-p28-q3", 3, "The sentence 'The rebels of one generation's scholarship have a way of sounding like the scholars' suggests that",
    ["historians who reconstruct suppressed voices tend to lend their own outlook to the people they write about.",
     "rebels of the past were often educated people whose views resembled those of later scholars.",
     "each generation of historians studies the rebels it finds most congenial to its own politics.",
     "scholars who write about rebellion are usually rebels against their own profession."], 0,
    "The preceding sentence says the suppressed voice must be supplied 'from somewhere', and 'the supply is apt to come from her own sympathies'. The rebels sound like the scholars because the scholars are, in part, speaking for them, which the last paragraph calls 'ventriloquism'. The third option concerns the choice of subject, but the sentence is about what the subjects are made to say.", { p: P28, k: "Meaning in context" });
  c("rc-p28-q4", 2, "Which of the following is the best example of reading a record 'against its grain' in the sense described in the passage?",
    ["Collecting the songs still sung in a district about an uprising that took place there.",
     "Adding up the entries in a district's tax registers to estimate the revenue it yielded.",
     "Taking a police report's repeated complaints of villagers' 'insolence' as a sign that officials felt their authority challenged in ways they could not name.",
     "Accepting a magistrate's statement of what a crowd was demanding as the most direct evidence available of the crowd's intentions."], 2,
    "Reading against the grain treats the official's report 'as evidence of what the magistrate feared' and looks in 'his irritations' for what he did not understand. The complaints of insolence are read for what they reveal about the officials. Collecting songs is the second remedy, going 'beyond the archive'.", { p: P28, k: "Application" });

  /* ---- p29: photographs as evidence ---- */
  var P29 = para(
    "When photography was new, its admirers and its detractors agreed about what it was: a mechanical record, made by light itself without the intervention of a hand. The admirers concluded that it could not lie; the detractors, that it could not be art. Both conclusions rested on the same premise, and the premise was mistaken from the first. Somebody chose where to stand, when to release the shutter, what to leave outside the frame, and which of forty exposures to print. The camera records what is in front of it, but what is in front of it has been arranged by a series of decisions, and a photograph of a crowd taken from within its densest part tells a different story from one taken at its thin edge.",
    "This is now so widely understood that it has hardened into a contrary dogma: that photographs are constructions like any other, no closer to the truth than a painting or a paragraph. The dogma has grown more confident as the tools of alteration have become universal. If any image may have been fabricated, why grant special credit to any?",
    "Because the scepticism, like the naivety it replaced, overlooks a distinction. A painting of a man on a bridge is evidence only of what the painter wished to show. An unaltered photograph of a man on a bridge is evidence, whatever the photographer wished, that the man was on the bridge. The photographer controls a great deal, but not everything; the lens admits whatever is there, including what he did not notice and would have preferred to exclude. It is this involuntary surplus, the detail nobody intended, that historians prize in old photographs and that painters never supply. Selection is not fabrication. A witness who tells us only part of what he saw is not thereby a liar, though we do well to ask what the rest was.",
    "The spread of convincing synthetic images does change something, but it is not what the sceptics suppose. It does not reveal that photographs were never evidence. It removes the visual marks by which we used to tell the trace from the invention, and so shifts the burden from the image to its history. We shall have to ask of a picture what we have always asked of a document: who made it, when, how it reached us, and who vouches for each step. This is a loss of convenience. For about a century and a half it was possible to learn something about the world from a picture whose origin one knew nothing about, and that period, which we mistook for the normal condition of images, appears to be closing. What ends with it is not photographic truth but a certain laziness about where truth comes from."
  );
  c("rc-p29-q1", 2, "Which of the following best expresses the main idea of the passage?",
    ["Photographs are selective and yet keep an evidential force that paintings lack; synthetic images do not abolish that force but make an image's history, not its look, the ground for trusting it.",
     "Photographs are constructions like paintings or paragraphs, and the spread of synthetic images has finally shown that they were never reliable evidence of anything.",
     "Early admirers of photography were right that the camera cannot lie, since the lens records whatever is placed in front of it.",
     "The spread of synthetic images means that pictures can no longer tell us anything about the world."], 0,
    "Paragraph 3 separates selection from fabrication, and paragraph 4 says synthetic images shift 'the burden from the image to its history' without showing 'that photographs were never evidence'. The second option is the sceptics' dogma, and the third is the naive premise called 'mistaken from the first'.", { p: P29, k: "Main idea" });
  c("rc-p29-q2", 3, "It can be inferred that the author differs from those who hold the 'contrary dogma' in believing that",
    ["a photographer's decisions have little effect on what a photograph conveys.",
     "the choices a photographer makes limit, but do not remove, the photograph's dependence on what was actually in front of the lens.",
     "an altered photograph can always be told from an unaltered one by sufficiently careful inspection of the image.",
     "paintings are of no use to historians as evidence about the past."], 1,
    "Both sides grant that the photographer chooses. The author adds that he controls 'a great deal, but not everything; the lens admits whatever is there', so the unaltered image remains a trace. The author says synthetic images remove the visual marks, so inspection is not relied on, and paintings are said to be evidence of what the painter wished to show.", { p: P29, k: "Inference" });
  c("rc-p29-q3", 3, "The sentence about the witness 'who tells us only part of what he saw' serves chiefly to",
    ["suggest that photographers, like dishonest witnesses, hold back what does not suit them.",
     "argue that the testimony of witnesses is more reliable than photographic evidence.",
     "show that a photograph taken from the edge of a crowd is less truthful than one taken from its centre.",
     "separate incompleteness from falsehood while granting that incompleteness calls for questions."], 3,
    "It restates 'Selection is not fabrication' through an analogy: the partial witness 'is not thereby a liar', and the closing clause, 'though we do well to ask what the rest was', keeps the caution. The first option turns the analogy upside down by making the partial witness dishonest.", { p: P29, k: "Function" });
  c("rc-p29-q4", 2, "Which of the following best exemplifies the 'involuntary surplus' that the author says historians prize?",
    ["A portrait in which the sitter was carefully posed to appear wealthier than he was.",
     "A news photograph cropped by an editor so as to leave out a section of the crowd.",
     "A photograph taken to record a procession that also happens to show the prices chalked up outside a shop.",
     "A painted street scene in which the artist included the signboards of real shops."], 2,
    "The surplus is 'the detail nobody intended', admitted by the lens whatever the photographer wished. The shop prices were no part of the purpose. Posing and cropping are examples of control, and a painter's signboards are there because the painter chose to put them in.", { p: P29, k: "Application" });

  /* ---- p30: languages falling silent ---- */
  var P30 = para(
    "Of the roughly seven thousand languages spoken today, linguists expect a large share, by some estimates half, to fall silent within a century. The fact is generally reported in the tone reserved for the extinction of species, and the comparison is invited by the linguists themselves, who speak of endangered languages and of diversity under threat. It is a comparison that deserves more scrutiny than it gets, because it does the cause it serves both a favour and an injury.",
    "The favour is obvious. The biological analogy lends urgency, and it captures something true: each language is the product of a long, unrepeatable history, and holds distinctions, classifications of plants, kinship, landscape and time, that were worked out by no one else. When the last fluent speaker dies, a way of sorting the world that took millennia to form is no longer available for study or for use. Those who shrug that people have merely exchanged one means of communication for another have not grasped what a language is.",
    "The injury is less obvious. A species does not choose to go extinct. A language dies because parents stop speaking it to their children, and the parents generally have reasons. The dominant language is the language of the school, the clinic, the court and the employer; to raise a child in the ancestral tongue alone is, in many places, to raise her to be poor. An account that treats these parents as the passive habitat of a vanishing organism misses that they are agents making a painful calculation under conditions they did not set. It also licenses a certain kind of outside enthusiasm, in which a community is urged to maintain its language for the sake of human diversity by people whose own children will grow up speaking one of the six or seven languages that open every door.",
    "None of this means the loss should be accepted with a shrug of a different kind. The calculation is painful because the conditions are unjust, and conditions can be changed. Where schooling is offered in the home language alongside the dominant one, where the courts and clinics will hear it, the choice between heritage and prospects becomes less stark, and languages that were declining have been known to stabilise. The lesson is that languages are seldom saved by efforts aimed at languages. Dictionaries and recordings preserve a record, which is worth having, but a language lives only in the mouths of children, and children speak what it is worth their while to speak. Those who wish to keep a language alive would do better to ask what would make it useful to its speakers than to tell them what it means to the rest of us."
  );
  c("rc-p30-q1", 2, "The central argument of the passage is that",
    ["the loss of languages, though regrettable, is the result of free and reasonable choices made by their speakers and should therefore be accepted.",
     "comparing dying languages to endangered species is wholly misleading and ought to be abandoned by linguists.",
     "every language holds knowledge found nowhere else, and so each should be recorded before its last speakers die.",
     "the comparison with species conveys what is lost but hides the choices speakers face, and a language is kept alive by changing the conditions that make giving it up sensible."], 3,
    "The comparison does 'both a favour and an injury' (paragraphs 2 and 3), and paragraph 4 concludes that 'languages are seldom saved by efforts aimed at languages' but by making them worth speaking. Acceptance is rejected as 'a shrug of a different kind', and the analogy is partly endorsed, so 'wholly misleading' is too strong.", { p: P30, k: "Main idea" });
  c("rc-p30-q2", 3, "The author's remarks about 'a certain kind of outside enthusiasm' imply that",
    ["outsiders ought to take no part in efforts to maintain languages that are not their own.",
     "appeals to diversity ask a community to bear a cost that those who make the appeals do not bear themselves.",
     "communities resent linguists who come to record their languages.",
     "the six or seven dominant languages are spreading because their speakers promote them."], 1,
    "The enthusiasts' 'own children will grow up speaking one of the six or seven languages that open every door', while the community is asked to keep a language that may mean raising a child 'to be poor'. The benefit goes to 'human diversity' and the cost stays with the speakers. The author criticises one kind of enthusiasm and does not bar outsiders, who could help change the conditions.", { p: P30, k: "Inference" });
  c("rc-p30-q3", 2, "The author would be likely to agree with each of the following statements EXCEPT:",
    ["Parents who stop passing on a minority language are usually acting on a reasonable view of their children's prospects.",
     "A community that changes its language loses more than a means of communication.",
     "Dictionaries and recordings of a declining language are of little real value.",
     "Making a minority language usable in schools, courts and clinics can slow its decline."], 2,
    "The author says dictionaries and recordings 'preserve a record, which is worth having'. They do not keep a language alive, but that is a different claim from having little value. The other three statements restate paragraphs 3, 2 and 4.", { p: P30, k: "Author's view (EXCEPT)" });
  c("rc-p30-q4", 3, "Which of the following, if true, would most strengthen the conclusion the author reaches in the final paragraph?",
    ["A language with full dictionaries, archives and an annual festival went on losing child speakers, while a little-documented neighbouring language used in local schools and offices held steady.",
     "A language that had no remaining child speakers was thoroughly documented by linguists, in dictionaries and recordings, before its last fluent speakers died.",
     "Children who are schooled in two languages do as well in examinations as children schooled in one.",
     "Languages with large numbers of speakers are documented more thoroughly than languages with few."], 0,
    "The conclusion is that efforts aimed at the language itself (records) seldom save it, while usefulness to speakers does. The paired case shows exactly that contrast. Successful documentation of a language with no child speakers shows a record was made, not that the language lived.", { p: P30, k: "Strengthen" });

  /* ---- p31: automation and skill ---- */
  var P31 = para(
    "The promise of automation has always been that machines would take over the drudgery and leave the interesting work to us. In field after field something closer to the reverse has occurred, and the reason is instructive. A system is automated in stages, and the parts that are automated first are those that are easiest to specify: the routine, the repetitive, the well understood. What remains for the human being is whatever the designers could not work out how to automate, which is to say the rare, the irregular and the unforeseen. The operator of a highly automated plant or aircraft is thus asked to do two things: to watch, for long uneventful stretches, a process that almost never goes wrong, and to take command instantly and expertly on the occasions when it does.",
    "These two demands are in conflict. Human beings are poor at sustained vigilance over events that seldom happen; attention drifts, and no amount of exhortation prevents it. And the skill needed to intervene in a crisis is built and kept sharp by exactly the routine handling that the machine has taken away. So the more reliable the automation, the less prepared the human is for its failure, and the failure, when it comes, arrives in the form the designers themselves did not anticipate, since anything they anticipated they would have handled in the machine.",
    "One conclusion sometimes drawn is that the human should be removed altogether. If people are bad at monitoring and their skills decay, the argument runs, let the system be made complete. For some tasks that will prove right. But the argument assumes what is in question, that the unforeseen can be designed out, and the history of complex systems gives little ground for the assumption. Another conclusion is that the machine should be made less capable so that the human stays in practice, which sacrifices the ordinary day to the extraordinary one and is unlikely to be chosen by anyone who pays the bills.",
    "The more interesting designs begin from a different description of the problem. They treat the human not as a backup for the machine but as a participant whose understanding of the system's present state must be actively maintained: by having the machine show what it is doing and why, by handing over tasks at moments chosen for the human's benefit and not only at the moment of breakdown, by leaving in some manual work whose purpose is to keep the hand in. Such designs are less efficient on paper. They accept a modest cost every day against a large one on a day that may never come, and that is a trade which organisations find easy to approve in principle and hard to keep making when each quarter's accounts show the cost and nothing else."
  );
  c("rc-p31-q1", 2, "Which of the following best states the main idea of the passage?",
    ["Automation should be taken to completion, because human operators are poor monitors and their skills decay.",
     "Automation has failed to deliver its promise and should be scaled back so that operators stay in practice.",
     "Automating the routine leaves people with the tasks they are worst placed to perform; the better answer keeps them engaged, at a cost that organisations are reluctant to go on paying.",
     "Highly automated systems fail in ways their designers did not foresee, and are for that reason more dangerous than the manual systems they replaced."], 2,
    "Paragraphs 1 and 2 set out the conflict, paragraph 3 rejects both removing the human and weakening the machine, and paragraph 4 describes designs that keep the human a participant and why they are hard to sustain. The first two options are the two conclusions the author sets aside. The passage never says automated systems are more dangerous overall.", { p: P31, k: "Main idea" });
  c("rc-p31-q2", 3, "The final sentence of the passage implies that organisations tend to abandon designs that keep operators engaged because",
    ["such designs turn out, in practice, to make accidents more likely.",
     "operators dislike being given manual work that they know a machine could do faster and better than they can.",
     "managers do not accept in principle that operators' skills decay.",
     "the cost of such designs appears in routine accounts while their benefit, an accident that did not happen, appears nowhere."], 3,
    "The trade is 'easy to approve in principle and hard to keep making when each quarter's accounts show the cost and nothing else'. The benefit falls on 'a day that may never come' and leaves no entry. The principle is accepted, so the third option contradicts the sentence.", { p: P31, k: "Inference" });
  c("rc-p31-q3", 3, "The author's objection to the proposal that the human be removed altogether is that the proposal",
    ["takes for granted the complete foresight whose absence gave rise to the problem.",
     "would cost more than any organisation would be willing to pay.",
     "ignores the fact that operators' skills can be restored by regular practice.",
     "is contradicted by the success of fully automated systems in some tasks."], 0,
    "'The argument assumes what is in question, that the unforeseen can be designed out.' Failures arrive in forms 'the designers themselves did not anticipate', so a complete system would need the foresight that is missing. The author grants that for some tasks removal 'will prove right', which is a concession and not the objection. Cost is the objection to the other proposal, a less capable machine.", { p: P31, k: "Detail" });
  c("rc-p31-q4", 2, "Which of the following features would be most in keeping with the 'more interesting designs' described in the final paragraph?",
    ["An autopilot that sounds an alarm and hands over control only when it meets a situation it cannot manage.",
     "An autopilot that passes routine stretches of a flight to the pilot in calm conditions and displays the reasons for its own actions.",
     "A control system with no manual controls, so that operator error is ruled out.",
     "An autopilot built to be less capable, so that the pilot must fly by hand for most of each flight."], 1,
    "The designs have 'the machine show what it is doing and why' and hand over 'at moments chosen for the human's benefit and not only at the moment of breakdown'. Handing over only at breakdown is the arrangement criticised, and the deliberately less capable machine is the second conclusion the author dismisses in paragraph 3.", { p: P31, k: "Application" });

  /* ---- p32: expertise ---- */
  var P32 = para(
    "It has become common to say that we live in an age that has lost its respect for expertise, and to treat the loss as a kind of epidemic of unreason. The diagnosis flatters those who make it, most of whom are experts, and it obscures a distinction on which the whole question turns. Experts are asked two different kinds of question. One kind concerns what is the case and what will follow from what: whether a bridge will bear a load, whether a vaccine reduces the risk of a disease, what a tax will do to the price of fuel. The other concerns what ought to be done, given that the bridge costs this much and the risk is that large and the people who gain are not the people who lose.",
    "On questions of the first kind the layman has no rational alternative to deference. He cannot check the engineer's calculations, and the fact that he has a vote does not make his guess about load-bearing as good as hers. On questions of the second kind the expert has no special standing at all. How much risk is acceptable, whose losses count for how much, what a community is willing to give up for what: knowledge of bridges does not answer these, and an engineer who pronounces on them speaks as one citizen among others.",
    "The difficulty is that practical questions almost never arrive sorted. Advice to governments comes as a single recommendation in which estimates of fact and judgements of value have been blended, often by the advisers themselves and often without their noticing, since the values of a profession feel to its members like common sense. A recommended safety limit embodies a view about how cautious one ought to be. A forecast offered with a confident central figure embodies a decision about how much uncertainty the public can be trusted to hear. When such a blend is presented with the authority that properly belongs only to its factual part, people who dissent from the values have no way of saying so except by doubting the facts. Much of what is deplored as hostility to science is hostility to being told that a choice is not a choice.",
    "This does not excuse those who meet an unwelcome finding by inventing a rival one. It does suggest that sermons on the authority of science will not restore what has been lost, because they repeat the offence. What might help is harder for experts than for anyone else: to separate, in public, what they know from what they prefer; to state uncertainty without fearing that candour will be used against them, though it will be; and to accept that when the factual part of their advice has been heard and understood, a public that still chooses otherwise has not thereby shown itself ignorant. Authority that claims less is in a better position to be believed about what it does claim."
  );
  c("rc-p32-q1", 2, "The main argument of the passage is that",
    ["the public has become irrational about science and needs to be reminded of the authority of experts.",
     "experts have no more right than other citizens to advise governments on matters of public policy.",
     "distrust of experts arises largely because value judgements are presented with the authority of fact, and experts would be better believed if they kept the two apart.",
     "laymen are entitled to doubt expert findings of fact whenever they disagree with the policies that experts recommend on the strength of them."], 2,
    "Paragraph 3 gives the diagnosis (a blend 'presented with the authority that properly belongs only to its factual part') and paragraph 4 the remedy and its rationale: 'Authority that claims less is in a better position to be believed'. On questions of fact the layman 'has no rational alternative to deference', and the author does not excuse those who invent rival findings, so the last option is wrong.", { p: P32, k: "Main idea" });
  c("rc-p32-q2", 3, "The third paragraph implies that, if the value judgements contained in expert advice were stated openly,",
    ["some disputes now conducted as disagreements about the facts would be conducted as disagreements about priorities.",
     "the public would accept the recommendations of experts more readily than it does at present.",
     "experts would cease to hold any views about what ought to be done.",
     "disagreement over the factual part of expert advice would disappear entirely."], 0,
    "At present those 'who dissent from the values have no way of saying so except by doubting the facts'. Give them a way, and some of that doubt would be redirected to where the disagreement lies. The passage does not promise readier acceptance: the last paragraph allows that an informed public may still choose otherwise. 'Entirely' is too strong, since some people invent rival findings.", { p: P32, k: "Inference" });
  c("rc-p32-q3", 3, "According to the author, 'sermons on the authority of science' are said to 'repeat the offence' because they",
    ["insult the intelligence of those to whom they are addressed.",
     "are delivered by experts who stand to gain from being believed.",
     "exaggerate the certainty of scientific findings on matters of fact, as confident forecasts do.",
     "again claim, for a recommendation as a whole, an authority that belongs only to its factual part."], 3,
    "The offence, defined in paragraph 3, is presenting a blend of fact and value 'with the authority that properly belongs only to its factual part'. A sermon on authority demands deference to the whole package once more. Overstated certainty is mentioned separately, as a point about forecasts, and is not what 'the offence' refers to.", { p: P32, k: "Meaning in context" });
  c("rc-p32-q4", 2, "On the author's account, which of the following is a question on which an epidemiologist has no special standing?",
    ["By how much closing schools would reduce the spread of an infection.",
     "Whether the reduction in infections from closing schools is worth the cost to children's learning.",
     "How many hospital beds would be needed if the schools were kept open.",
     "Which age groups are most likely to fall seriously ill if they are infected."], 1,
    "Questions of 'what is the case and what will follow from what' call for deference to the expert. Whether a gain is worth a loss is a question of 'what a community is willing to give up for what', on which the expert 'speaks as one citizen among others'. The other three are factual estimates.", { p: P32, k: "Application" });
})();
