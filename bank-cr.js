// Critical Reasoning bank: 120 written questions at GMAT Focus level.
// Sub-types (k): Weaken, Strengthen, Assumption, Inference, Evaluate, Resolve the paradox, Flaw,
// and a mixed group (Boldface roles, Complete the passage, Method of reasoning).
(function () {
  "use strict";
  var G = window.G;
  var f = G.add("Verbal", "Critical Reasoning", "G");
  var fc = G.add("Verbal", "Critical Reasoning", "GC");

  G.tips("Critical Reasoning", [
    "Before reading the options, say the gap in your own words: what would have to be true for this evidence to prove this conclusion?",
    "Check what kind of number the evidence gives (share, count, rate, average) and what kind the conclusion needs. A falling share can hide a steady count.",
    "When groups are compared, ask how people got into each group. If they chose it, or were chosen for it, the groups differed before the treatment did anything."
  ]);

  /* ---------------- Weaken ---------------- */
  var W = "\n\nWhich of the following, if true, most seriously weakens ";

  f("cr-weaken-01", 2, "Last year Pune's municipal corporation replaced fixed-time traffic signals with adaptive signals, which adjust their timing to the traffic they detect, at 40 junctions along three arterial corridors. Over the following twelve months the average peak-hour travel time along these corridors fell by 12 percent. The corporation concludes that the adaptive signals caused the improvement and proposes to install them at every signalled junction in the city." + W + "the corporation's conclusion?",
    ["Adaptive signals cost about three times as much to install and maintain as fixed-time signals, and the corporation's budget for junction works is already committed.",
     "A metro line running parallel to the three corridors opened during the same twelve months, and the number of vehicles using the corridors fell.",
     "On corridors that kept fixed-time signals, peak-hour travel times rose slightly over the same period.",
     "Most signalled junctions elsewhere in the city carry far less traffic than the 40 junctions chosen for the trial, so there is less delay at them to remove."], 1,
    "The evidence is only that travel time fell after the signals changed, so the gap is any other cause at work in the same year. A new metro line that took vehicles off these corridors explains the drop without the signals. The option about quieter junctions elsewhere is tempting, but it questions the proposal to extend the scheme, not the conclusion that the signals caused the improvement. Rising times on the other corridors actually supports the corporation.", { k: "Weaken" });

  f("cr-weaken-02", 3, "Five years ago a state health department began publishing, for every hospital, the death rate of patients within 30 days of heart bypass surgery. Since then the statewide death rate after such surgery has fallen by a quarter. The figures are reported in the state's newspapers every year. The department concludes that public reporting has pushed hospitals to improve the quality of their surgical care." + W + "the department's conclusion?",
    ["Since reporting began, surgeons in the state have become markedly less willing to operate on the oldest and sickest patients, many of whom are now referred to hospitals in other states.",
     "Hospitals ranked near the bottom in the first report spent more on staff training in later years than hospitals ranked near the top.",
     "Death rates after bypass surgery also fell over the five years in neighbouring states that publish no such figures, though by much less than in this state.",
     "The published figures are calculated by the department itself from death records, and not from numbers supplied by the hospitals, so no hospital is in a position to understate the number of its patients who died."], 0,
    "A death rate can fall because care improves or because the patients operated on are healthier. If surgeons now turn away the riskiest patients, the rate falls with no change in quality, which breaks the link between the figure and the conclusion. The neighbouring-states option tempts because it shows a fall without reporting, but 'by much less' leaves most of the fall still credited to reporting. Extra training at low-ranked hospitals strengthens the conclusion.", { k: "Weaken" });

  f("cr-weaken-03", 2, "Excavators at a coastal settlement in Oman have found, in a layer dated to about 2300 BCE, long carnelian beads drilled by a technique known only from the workshops of the Indus valley cities. The settlement stood beside a sheltered bay. Since the beads could not have been made locally, the excavators conclude that merchants from the Indus cities sailed directly to this settlement to trade." + W + "the excavators' conclusion?",
    ["Carnelian occurs naturally in several regions, but the drilling technique has been found only in the Indus workshops.",
     "The same layer contains large amounts of locally made pottery.",
     "The beads were found mostly in the graves of what appear to have been wealthy individuals.",
     "Beads of the same kind are abundant at Mesopotamian ports of that period, and those ports are known to have shipped goods regularly to the Omani coast."], 3,
    "The evidence shows where the beads were made, not who carried them. The conclusion needs direct voyages, so an indirect route is the gap. If Mesopotamian ports held many such beads and shipped regularly to Oman, the beads could have arrived through middlemen. The option about where carnelian occurs only confirms the premise that the beads are Indus-made; it says nothing about the route.", { k: "Weaken" });

  f("cr-weaken-04", 2, "A Bengaluru software services firm moved its support engineers to a four-day week with no cut in pay. In the six months after the change, the number of support tickets closed per engineer per week rose by 8 percent. The firm's HR head concludes that the engineers now accomplish more work in four days than they previously did in five." + W + "the HR head's conclusion?",
    ["Engineers report that each of their four working days is now longer than their working days used to be.",
     "The number of engineers who resigned fell in the six months after the change, and fewer engineers reported sick on their working days than before.",
     "After the change, team leads began recording each large customer problem as several separate tickets where earlier they had recorded one.",
     "Customers were not told that the firm had changed its working week, and the hours during which they could raise tickets stayed exactly the same as before."], 2,
    "The argument treats tickets closed as a measure of work done. If one problem is now logged as several tickets, the count rises with no extra work, so the measure no longer supports the conclusion. Longer working days are tempting, but they only explain how more work might be done in four days; they do not dispute that it is done.", { k: "Weaken" });

  f("cr-weaken-05", 2, "To cut traffic, a city plans to charge every car that enters its central district on weekdays. Shopkeepers in the district object that their sales will collapse. The city's planner replies that a recent count showed that only 15 percent of the people who shop in the district arrive by car, so even if every one of them stayed away, the district's retail sales would fall only slightly." + W + "the planner's reply?",
    ["Some shoppers who now arrive by car would switch to the metro or to buses if the charge were introduced.",
     "Shoppers who arrive by car account for more than half of all the money spent in the district's shops.",
     "The count was carried out on weekdays, when the charge would apply.",
     "Shops just outside the central district, which the charge would not affect, sell many of the same goods as the shops inside it."], 1,
    "The planner moves from a share of shoppers to a share of sales, which assumes car shoppers spend about as much as others. If the 15 percent account for over half the spending, losing them is a large loss. The option about shops outside the district is tempting, but the planner has already granted that every car shopper might leave; what matters is how much those shoppers spend.", { k: "Weaken" });

  f("cr-weaken-06", 3, "A review of the health records of 80,000 patients treated for high blood pressure found that those prescribed drug X were diagnosed with dementia over the next ten years at a much lower rate than those prescribed drug Y. The two groups were similar in age and in blood pressure at the start of treatment. The reviewers conclude that drug X, unlike drug Y, protects the brain against dementia." + W + "the reviewers' conclusion?",
    ["Drug X lowers blood pressure somewhat more than drug Y does, and high blood pressure sustained over many years is known to damage small blood vessels in the brain.",
     "Dementia is often diagnosed several years after its first symptoms appear.",
     "Because drug X must be taken at precise intervals three times a day, doctors seldom prescribe it to patients who already show slight lapses of memory.",
     "Drug Y has been on the market for longer than drug X."], 2,
    "The groups were matched on age and blood pressure only, so they may have differed in something else at the start. If doctors keep drug X away from patients with early memory lapses, the X group began with fewer people on the way to dementia, and the drug need have done nothing. Late diagnosis is tempting but applies equally to both groups. The blood-vessel option gives a mechanism for the conclusion, so it strengthens.", { k: "Weaken" });

  f("cr-weaken-07", 2, "Most smokers under 21 in a certain state buy cigarettes one at a time, because a full pack costs more than they can easily spare. A pack of twenty costs about ₹350 there, while a single cigarette sells for ₹20. The state therefore plans to prohibit shops from selling single cigarettes. Officials reason that young smokers, no longer able to buy singly, will smoke less." + "\n\nWhich of the following, if true, casts the most doubt on the officials' reasoning?",
    ["Smokers over 21 in the state, who account for most of the cigarettes sold there, mostly buy their cigarettes in packs already.",
     "The price of a pack in the state is among the highest in the country, and it has risen considerably faster than the incomes of people under 21 over the past five years.",
     "Shops earn a higher margin on cigarettes sold singly than on cigarettes sold in packs, so the prohibition will reduce the income of small shopkeepers.",
     "Smokers with a pack on hand smoke considerably more each day than those who must go to a shop for each cigarette, and young smokers can easily pool money to buy packs."], 3,
    "The plan assumes that a young smoker who cannot buy one cigarette will go without. If friends pool money for packs, and having a pack on hand raises daily smoking, the ban could increase consumption. The high pack price is tempting but supports the officials, since it makes packs harder to afford. The shops' margin says nothing about how much young people will smoke.", { k: "Weaken" });

  f("cr-weaken-08", 3, "A motor insurer offered its customers a device that records how a car is driven. Over the next two years, customers who had the device fitted made 30 percent fewer claims than customers who did not. The insurer now plans to fit the device in every insured car at its own expense, expecting claims across all its customers to fall by a similar proportion." + "\n\nWhich of the following, if true, casts the most doubt on the insurer's expectation?",
    ["Many customers who have the device say they drive more carefully because they know they are being recorded.",
     "Most customers who declined the device said they did so because they did not want their movements tracked, not because of any doubt about their own driving.",
     "The device costs the insurer less than one-tenth of the value of an average claim, and it can be moved to another car whenever a customer leaves.",
     "The customers who chose to have the device fitted had, on average, made far fewer claims than other customers in the years before it was fitted."], 3,
    "Customers chose whether to take the device, so the two groups may have differed before it was fitted. If those who took it were already the safer drivers, the 30 percent gap reflects who they are, and fitting the device in everyone's car will not reproduce it. The privacy option is tempting because it is about self-selection, but it gives a reason for declining that has nothing to do with driving risk, so it does not undermine the comparison.", { k: "Weaken" });

  f("cr-weaken-09", 3, "A new once-a-week injection for type 2 diabetes costs four times as much per patient as the daily tablets now supplied by public hospitals. Its maker argues that switching all public-hospital patients to the injection would nevertheless lower total spending, citing a two-year trial in which patients given the injection were admitted to hospital for complications 40 percent less often than patients given the tablets." + W + "the maker's argument?",
    ["Hospital admissions for complications make up the largest part of what public hospitals spend on diabetes.",
     "The trial enrolled only patients with a record of frequently missing their daily tablets, whereas most public-hospital patients take their tablets regularly.",
     "The maker of the injection also makes one of the daily tablets.",
     "Some patients in the trial reported mild soreness where the injection was given, but none stopped treatment because of it."], 1,
    "The argument projects a trial result onto all public-hospital patients, so it assumes the trial patients were like them. If the trial took only people who skip tablets, the injection's advantage may come from fixing missed doses, a problem most patients do not have, and the saving will not appear. That admissions are the largest cost strengthens the argument. The maker's other product is irrelevant to whether spending falls.", { k: "Weaken" });

  f("cr-weaken-10", 3, "Riding a two-wheeler without a helmet had long been illegal in the state, but the rule was seldom enforced. After the traffic police in a large city began fining two-wheeler riders who were not wearing helmets, the proportion of the city's road deaths accounted for by helmetless riders fell from 60 percent to 45 percent within two years. The police commissioner concludes that the fines have saved the lives of many riders." + W + "the commissioner's conclusion?",
    ["Sales of helmets in the city rose by half in the first year of the fines, and most of the helmets sold met the national safety standard and were bought by riders who had none.",
     "The number of two-wheelers registered in the city, and the distance they travel each day, grew substantially over the two years.",
     "The number of helmetless riders killed each year was about the same after the fines began as before, while deaths of pedestrians and car occupants rose sharply.",
     "The fines were enforced mainly on the city's main roads, where most fatal accidents involving two-wheelers occur, and only occasionally in residential lanes and side streets."], 2,
    "The evidence is a share of all road deaths; the conclusion is about a number of lives. A share falls if the other categories grow. If helmetless deaths held steady while other deaths rose, the share drops with no rider saved. Growth in two-wheelers is tempting, but more riders with a falling share would, if anything, favour the commissioner.", { k: "Weaken" });

  f("cr-weaken-11", 3, "After a city capped the peak-hour fares of app-based cabs at one and a half times the normal fare, the average peak-hour wait for a cab rose from six minutes to eleven. Cab companies blame the cap. The transport regulator disagrees: its records show that just as many drivers were logged in during peak hours after the cap as before, so the cap, it argues, cannot be what lengthened the waits." + W + "the regulator's argument?",
    ["Drivers' average earnings per peak hour fell after the cap was introduced, and many drivers complained to the regulator about it.",
     "With peak fares lower than before, the number of peak-hour ride requests rose by nearly half after the cap.",
     "Waits outside peak hours, when the cap on fares does not apply, also lengthened somewhat over the same period.",
     "A second cab company that entered the city after the cap also reports long peak-hour waits."], 1,
    "The regulator checks only one route from the cap to longer waits, namely fewer drivers. Waits also lengthen if the same number of drivers must serve more riders, and cheaper peak fares would bring exactly that. So the cap can be the cause even with log-ins unchanged. Lower driver earnings are tempting, but the regulator's point is that drivers stayed logged in anyway. Longer off-peak waits support the regulator by pointing to a cause other than the cap.", { k: "Weaken" });

  f("cr-weaken-12", 2, "Catches of the main commercial fish off a district on the Kerala coast have fallen for a decade. The fisheries department proposes to ban trawling there for 60 days during the monsoon each year. It points to a district in a neighbouring state where catches recovered within three years of an identical monsoon ban, and concludes that the ban will revive catches in the Kerala district as well." + W + "the department's conclusion?",
    ["Trawler crews in the Kerala district would have no income during the 60 days of the ban, and the department has not offered them any compensation.",
     "Catches in the neighbouring district had been falling for about a decade before its ban was introduced, at much the same yearly rate as catches in the Kerala district have fallen.",
     "The fish that dominate the neighbouring district's catch spawn close to shore during the monsoon, whereas the Kerala district's main commercial fish spawn in the winter months.",
     "Some of the trawlers that work off the Kerala district are registered in other districts, though all of them would be bound by the ban while in its waters."], 2,
    "The argument is an analogy, so it assumes the two districts are alike in whatever made the ban work. A monsoon ban helps by protecting fish while they spawn. If the Kerala fish spawn in winter, the ban protects nothing that matters. The decade of decline in the neighbouring district makes the two cases more alike, so it strengthens. The crews' lost income is a cost of the plan, not a reason it would fail to revive catches.", { k: "Weaken" });

  f("cr-weaken-13", 3, "In 2015 a state supplied treated piped water to 200 of its villages. Researchers later compared these villages with 200 villages that still depended on wells and ponds. Both sets of villages are served by similar government clinics. In 2020 the rate of diarrhoeal illness among young children was almost identical in the two sets of villages. The researchers conclude that piped water does little to reduce such illness." + W + "the researchers' conclusion?",
    ["Households in the two sets of villages were found in 2020 to have similar incomes, similar handwashing habits and similar numbers of young children per household.",
     "Diarrhoeal illness among young children fell across the state as a whole between 2015 and 2020, helped by a statewide vaccination drive against one of its causes.",
     "In both sets of villages the researchers counted cases from the records of government clinics.",
     "The 200 villages given piped water were chosen because, before 2015, their children had by far the highest rates of diarrhoeal illness in the state."], 3,
    "Equal rates in 2020 show no effect only if the two sets started level. If the piped-water villages started far worse and are now equal, piped water brought a large fall. The statewide decline is tempting, but it does not tell us whether the piped-water villages fell more than the others. Similar incomes and habits remove other explanations for a difference, which helps the researchers.", { k: "Weaken" });

  f("cr-weaken-14", 2, "To draw in families who cannot afford its ₹300 ticket, a science museum in Kolkata made entry free on Sundays. A year later, Sunday attendance has doubled. The museum's galleries did not change during the year, and the ticket price on other days stayed at ₹300. The director concludes that the policy is bringing in the low-income visitors it was meant for." + W + "the director's conclusion?",
    ["The museum's income from ticket sales was lower in the year after the change than in the year before.",
     "Sunday was the museum's busiest day even before entry was made free.",
     "Attendance on Saturdays has fallen by almost as many visitors as Sunday attendance has gained.",
     "Several schools in low-income neighbourhoods organise visits to the museum on weekdays, during school hours, two or three times a year."], 2,
    "More people on Sundays need not mean new people. If Saturdays lost nearly as many visitors as Sundays gained, the extra Sunday crowd is largely people who used to pay and have simply changed their day, so the families the policy targets are not shown to be coming. Lower ticket income is what the policy would produce either way, so it does not tell the two stories apart.", { k: "Weaken" });

  f("cr-weaken-15", 1, "In September, with onion prices in Indian cities climbing, the government set a minimum price below which onions could not be exported. Exports had been taking about a tenth of the country's onion crop. By late October, wholesale onion prices at home had dropped by a fifth. A ministry spokesperson concludes that keeping more onions in the country is what brought prices down." + W + "the spokesperson's conclusion?",
    ["Onion exports in October were less than half of what they had been in August, before the minimum export price was set.",
     "Onion prices in the countries that usually import Indian onions rose in October, as less Indian produce reached their wholesale markets than in earlier months.",
     "Onions make up a small part of the average household's spending on food, though any rise in their price is widely noticed and is resented by voters.",
     "Every year the main monsoon-season onion crop reaches the wholesale markets in October, and prices usually fall by about a fifth when it does."], 3,
    "The price fell after the export curb, but the argument needs the curb to be the cause. If a fall of the same size happens every October when the new crop arrives, the curb is not needed to explain it. The drop in exports and the rise in prices abroad both fit the spokesperson's story.", { k: "Weaken" });

  /* ---------------- Strengthen ---------------- */
  var S = "\n\nWhich of the following, if true, most strongly supports ";

  f("cr-strengthen-01", 2, "At a rock shelter in central India, archaeologists recovered more than 200 ostrich-eggshell beads from layers about 30,000 years old. Ostriches lived in the region at that time, so the raw material alone does not show where the beads were made. The lead archaeologist nevertheless proposes that the people who used the shelter did not make these beads but obtained them through exchange with distant groups." + S + "the lead archaeologist's proposal?",
    ["Careful sieving of the shelter's deposits yielded no broken, half-drilled or unfinished beads, although such waste is plentiful at a site of the same age 300 km away.",
     "Fragments of ostrich eggshell that had not been worked into beads were found in the shelter's oldest layers, together with stone points of the kind that could be used for drilling.",
     "The beads are of nearly uniform size and shape, which suggests that whoever made them was highly practised at the work.",
     "Similar beads are still made by some communities in southern Africa, who drill each piece of shell before grinding it round."], 0,
    "The proposal needs a sign that distinguishes beads made on the spot from beads brought in. Bead-making leaves waste; no waste at the shelter and plenty at a distant site points to manufacture elsewhere. Uniform size is tempting because it suggests skilled makers, but skilled makers could have lived at the shelter. Unworked eggshell at the shelter weakens the proposal.", { k: "Strengthen" });

  f("cr-strengthen-02", 3, "People with a certain inflammatory bowel condition have far fewer of a gut bacterium, here called bacterium F, in their intestines than healthy people do. The bacterium produces a fatty acid that calms inflammation of the gut lining in laboratory animals. A research team hypothesises that a shortage of bacterium F helps to bring on the condition, and it proposes trials of supplements containing the bacterium." + S + "the team's hypothesis?",
    ["When patients' symptoms are brought under control with standard anti-inflammatory drugs, their levels of bacterium F return to normal.",
     "Bacterium F is among the most common bacteria in the intestines of healthy adults, in whom it makes up about a twentieth of all gut bacteria.",
     "Among patients with the condition, those with the most severe symptoms have the lowest levels of bacterium F, and those with only mild symptoms have levels much closer to those of healthy people.",
     "In stored stool samples taken from several hundred people years before any of them fell ill, those who later developed the condition already had unusually low levels of bacterium F."], 3,
    "A link between low F and the illness could run either way: the shortage may cause the illness, or the inflamed gut may kill the bacterium. Low levels years before illness rule out the second reading. The severity option is tempting because it looks like a dose-response pattern, but worse inflammation destroying more bacteria predicts the same pattern. Levels recovering once inflammation is treated points to the illness causing the shortage, which weakens the hypothesis.", { k: "Strengthen" });

  f("cr-strengthen-03", 2, "A Jaipur maker of handcrafted furniture sells through four showrooms in large metros and through its website. To grow, it plans to open showrooms in mid-sized cities and not to spend more on online advertising there. Each new showroom would cost about as much as a year of such advertising. Its founder reasons that people will not pay ₹50,000 or more for a piece of furniture they have not seen and touched." + S + "the founder's reasoning?",
    ["Rents for showroom space in mid-sized cities are far lower than in the metros.",
     "Website orders from mid-sized cities have grown faster than those from metros over the past two years, though from a much smaller base.",
     "Nearly all of the firm's website orders above ₹50,000 come from customers who had earlier visited one of its showrooms.",
     "The firm's website shows each piece in photographs taken from several angles."], 2,
    "The reasoning is a claim about buyer behaviour: costly furniture is not bought unseen. Evidence that even the big online orders come from people who had first seen the furniture in a showroom supports exactly that. Low rents are tempting because they favour the plan, but the question asks about the founder's reasoning, and rent says nothing about how buyers behave. Fast online growth in mid-sized cities cuts against the reasoning.", { k: "Strengthen" });

  f("cr-strengthen-04", 3, "The area sown with millets in a state rose by 30 percent last year. That year the state both ran a publicity campaign on the health benefits of all millets and, for the first time, guaranteed to buy two millets, ragi and jowar, at a fixed minimum price. An economist argues that the guaranteed price, and not the campaign, accounts for the rise." + S + "the economist's argument?",
    ["Retail sales of packaged millet foods in the state's cities rose sharply last year.",
     "Almost the entire increase was in ragi and jowar; the area under the state's other millets hardly changed.",
     "The area sown with millets in neighbouring states, which had neither a campaign nor a guaranteed price, did not change.",
     "Millets need less water than the rice and sugarcane that they replaced in the state's fields, and they can be grown on poorer soils."], 1,
    "Two things changed together, so support must separate them. The campaign covered all millets; the price guarantee covered two. A rise confined to those two is what the guarantee predicts and the campaign does not. The neighbouring-states option is tempting, but it only shows that something in this state caused the rise, without saying which of the two measures. Rising city sales fit the campaign story.", { k: "Strengthen" });

  f("cr-strengthen-05", 2, "For a fortnight in November, a city allowed private cars on the road only on alternate days. Private cars are estimated to produce about a fifth of the city's fine-particle pollution. Fine-particle pollution during the fortnight was no lower than in the fortnight before. Supporters of the scheme argue that it did cut pollution from traffic, but that unusually still air during the fortnight trapped pollutants and hid the gain." + S + "the supporters' argument?",
    ["Many car owners used two-wheelers, which were exempt from the scheme and which emit more fine particles per kilometre than cars, on the days their cars were barred.",
     "Still air is common in the city in November in most years.",
     "Vehicles are only one of several sources of fine particles in the city, which also include construction dust, industry and the burning of crop stubble in nearby states.",
     "In nearby towns that had the same still weather but no such scheme, fine-particle pollution rose by a third during the fortnight."], 3,
    "The supporters claim that without the scheme pollution would have risen. That needs a picture of what the weather alone did. Towns with the same weather and no scheme saw a rise of a third, so holding level in the city is a real gain. The option about other sources of particles is tempting, but it explains why a traffic scheme might achieve little, not that this one achieved something. Owners switching to two-wheelers weakens the claim.", { k: "Strengthen" });

  f("cr-strengthen-06", 2, "The number of frogs in streams flowing through tea estates in a hill district has fallen steeply. A skin fungus that has wiped out frogs in other parts of the world is present in these streams, and many biologists blame it. A local ecologist argues that fungicide washed off the tea bushes, and not the skin fungus, is the main cause of the decline." + S + "the ecologist's argument?",
    ["The fungicide used on the estates is known to kill several kinds of fungus that attack tea bushes, and estate managers regard it as indispensable in the wet season.",
     "In streams above the estates, where no fungicide enters the water, frog numbers are steady even though the skin fungus is as common there as it is downstream.",
     "Frog numbers have also fallen steeply in some hill districts that have no tea estates and where no fungicide is used.",
     "The estates began using the fungicide more than twenty years ago, and the amount applied each year has been recorded since then."], 1,
    "With two suspects present together, the useful evidence is a place where only one of them is found. Upstream there is fungus but no fungicide, and the frogs are fine, so the fungus alone does not produce the decline. The option that the fungicide kills fungi is tempting because it sounds technical, but it says nothing about harm to frogs. Declines in districts without estates weaken the ecologist.", { k: "Strengthen" });

  f("cr-strengthen-07", 3, "A bank found that branches whose managers had risen through the ranks in the same town have lower default rates on loans than branches whose managers were transferred in from elsewhere. Both kinds of branch offer the same range of loans at the same interest rates. The bank's risk team concludes that managers with long local experience are better at judging which local borrowers will repay." + S + "the risk team's conclusion?",
    ["Managers who rose through the ranks locally stay in their posts longer, on average, than managers who were transferred in.",
     "The bank usually sends transferred managers to branches in towns where defaults have long been high, in the hope that a fresh manager will tighten lending there.",
     "Branches headed by locally experienced managers lend somewhat less in total than other branches do, and they turn down a noticeably larger share of the loan applications that they receive from local borrowers.",
     "The gap in default rates appears in loans to small local businesses, which managers approve at their own discretion, but not in home loans, which are approved by a central scoring system."], 3,
    "The conclusion is about the manager's judgement, so it predicts a gap only where that judgement is used. A gap in discretionary loans and none in centrally scored loans fits that and rules out the idea that the branches simply have better borrowers. Lower total lending is tempting, but it suggests caution, not sharper judgement, as the cause. Sending transferred managers to high-default towns gives a rival explanation and weakens the conclusion.", { k: "Strengthen" });

  f("cr-strengthen-08", 2, "Chennai's planners want to convert two of the four traffic lanes on a busy one-kilometre stretch of road into a cycle track and a wider footpath. The stretch runs between two signalled junctions and is lined with shops, a school and a bus stop. Residents fear much longer car journeys. The planners respond that removing the two lanes will not noticeably slow cars on the stretch." + S + "the planners' response?",
    ["Cyclists and pedestrians together outnumber car users on the stretch, and at present they have no safe space of their own on it.",
     "Parallel streets nearby are too narrow to take additional traffic, so cars now using the stretch have no practical alternative route to the same destinations.",
     "The junctions at both ends of the stretch can pass only two lanes of traffic at a time, so they already limit how many cars can move along it.",
     "The stretch was widened from two lanes to four about fifteen years ago, when the number of cars in the city was about half of what it is today."], 2,
    "The response is a claim about car speeds, not about fairness. If the junctions at each end already restrict flow to two lanes, the extra lanes in between add no capacity and removing them costs little. The option that cyclists and pedestrians outnumber car users is tempting because it justifies the plan, but it does not bear on whether cars will be slowed. Narrow parallel streets make matters worse for the planners.", { k: "Strengthen" });

  f("cr-strengthen-09", 1, "A set of copper plates records a grant of land by a king who ruled in the eighth century. A historian argues that the plates were in fact engraved some two hundred years later, by a family seeking to back its claim to the land, since several letters on them are written in forms that came into use only in the tenth century." + S + "the historian's argument?",
    ["Few genuine grants of this king have survived, and none of those that have survived concerns land in the district where the plates were found.",
     "The plates were found buried in a field within the land that they describe.",
     "Copper plates of much the same size and weight were widely used for recording land grants throughout the eighth, ninth and tenth centuries.",
     "The plates refer to a neighbouring village by a name that, according to other records, it was given only in the tenth century."], 3,
    "The historian dates the plates by one feature that did not exist in the eighth century. A second, independent feature of the same kind, a village name not yet in use, makes a tenth-century date much harder to escape. The use of copper in all three centuries cannot tell one century from another.", { k: "Strengthen" });

  f("cr-strengthen-10", 2, "The unemployment rate among people aged 20 to 24 in a country fell from 18 percent to 14 percent in two years. The government cites this as proof that its skilling scheme is getting young people into work. An economist counters that the fall mostly reflects young people giving up the search for work, since those who stop looking are no longer counted as unemployed." + S + "the economist's position?",
    ["The unemployment rate among people aged 25 to 29 also fell over the two years, though by a smaller margin than among those aged 20 to 24.",
     "Many of the jobs taken by young people during the two years were temporary, and paid less than the jobs young people had held earlier.",
     "Over the two years the number of people aged 20 to 24 who hold jobs did not rise, while the population of that age grew.",
     "Enrolment in the skilling scheme was below the government's target in both years, and a third of those who enrolled did not finish the course."], 2,
    "The rate can fall because more people found jobs or because fewer are counted as looking. If the number with jobs did not rise while the age group grew, the first route is closed and only the second remains. Low enrolment is tempting because it hurts the government's claim, but it does not show that people stopped looking. Temporary jobs are still jobs.", { k: "Strengthen" });

  f("cr-strengthen-11", 3, "An online retailer found that displaying 'Only 3 left in stock' beside a product raises the share of viewers who buy it. One manager says the message works by making shoppers fear that they will miss out. A second manager argues that it works mainly because shoppers read low stock as a sign that the product is popular, and therefore good." + S + "the second manager's view?",
    ["The 'Only 3 left in stock' message raises purchases more for expensive products, such as phones and kitchen appliances, than for cheap ones, such as stationery and soap.",
     "Shoppers shown the message complete their purchases faster, and look at fewer alternative products before buying, than shoppers who are not shown the message.",
     "The message raises purchases even among shoppers who have bought the same product before.",
     "A message stating '300 bought this week', which says nothing about stock, raises purchases about as much, while 'Price goes up tomorrow' has little effect."], 3,
    "To choose between the two accounts, separate popularity from urgency. A message with popularity and no urgency works as well, and a message with urgency and no popularity barely works, so popularity is the active ingredient. Faster purchases point to urgency, the first manager's view. Repeat buyers already know the product's quality, so an effect on them cuts against the second manager.", { k: "Strengthen" });

  f("cr-strengthen-12", 2, "A five-year trial gave 20,000 adults over 60 either a daily vitamin D supplement or a dummy pill. Bone fractures were equally common in the two groups. A researcher argues that the supplement does prevent fractures, but only in people whose vitamin D levels are low, and that the trial missed this because nine in ten of its participants had adequate levels at the outset." + S + "the researcher's argument?",
    ["In the country where the trial was run, most adults over 60 have low vitamin D levels, chiefly because they spend little time outdoors.",
     "Blood tests showed that participants given the supplement had substantially higher vitamin D levels at the end of the five years than participants given the dummy pill, whose levels had not changed.",
     "Among the participants whose vitamin D levels were low at the outset, those given the supplement had markedly fewer fractures than those given the dummy pill.",
     "Fractures in adults over 60 are caused by falls more often than by any other event, and falls were equally frequent in the two groups."], 2,
    "The researcher's claim predicts a benefit inside the low-level subgroup that the overall figures would swamp. Finding that benefit in the trial's own data is direct support. Higher vitamin D levels after supplementation are tempting, but they show the pill was absorbed, not that it prevented fractures. How many older adults nationally have low levels affects how useful the supplement would be, not whether the claim is true.", { k: "Strengthen" });

  f("cr-strengthen-13", 3, "A garment factory in Tiruppur stopped paying its stitchers per piece and began paying an hourly wage with a bonus for work that passes inspection. The styles being stitched and the buyers supplied did not change. Within three months the share of garments rejected by buyers fell by half. The owner concludes that payment per piece had been leading stitchers to hurry at the expense of care." + S + "the owner's conclusion?",
    ["The factory doubled the number of inspectors who check garments before dispatch at the time it changed the pay system.",
     "With the same stitchers and machines as before, the number of garments each stitcher completes in an hour has fallen by about a tenth since the change.",
     "Most stitchers say that they prefer the new pay system, and fewer of them have left the factory since it was introduced.",
     "Buyers began inspecting the factory's garments less strictly soon after the pay system changed."], 1,
    "The conclusion says stitchers were hurrying. Direct support is evidence that they have slowed down, with nothing else changed that could explain better quality. Slower output from the same people and machines shows both. More in-house inspectors would be a rival cause of fewer rejections, and laxer buyers another, so both weaken. The stitchers' preference says nothing about why rejections fell.", { k: "Strengthen" });

  f("cr-strengthen-14", 2, "Five years ago, small check dams were built on the streams above a town in the Konkan. The dams hold back water during heavy rain and release it slowly. In the five monsoons before the dams, the town's low-lying wards were flooded on an average of 14 days a year; in the five monsoons since, on 5 days a year. The town council concludes that the dams have reduced the flooding." + S + "the council's conclusion?",
    ["The council cleared and widened the storm drains of the low-lying wards in the year the dams were completed, and it has kept them clear of silt and rubbish before each monsoon since then.",
     "The check dams have also raised the water level in wells upstream of the town, where farmers now grow a second crop each year.",
     "Several other towns in the Konkan, impressed by the council's figures, plan to build similar check dams on the streams above them.",
     "Rainfall over the streams' catchment, both in total and on the wettest days, was at least as heavy in the five monsoons since the dams were built as in the five before."], 3,
    "Fewer flood days after the dams could simply mean gentler monsoons. Showing that the rain was at least as heavy removes that explanation and leaves the dams. Higher well levels are tempting because they show the dams hold water, but they do not connect to flooding in the town. Improved storm drains are a competing cause and weaken the conclusion.", { k: "Strengthen" });

  f("cr-strengthen-15", 2, "India's gold imports jumped by 40 percent in a year in which the prices of everyday goods were rising fast. Gold is given as jewellery at most Indian weddings. A trade body attributes the jump to an unusually large number of weddings that year. An economist argues that households were instead buying gold chiefly to protect their savings against inflation." + S + "the economist's argument?",
    ["The number of weddings registered that year was the highest in a decade, according to the marriage records of several large states.",
     "The price of gold rose steadily during the year and reached a record level in the final quarter.",
     "Nearly all of the additional gold was sold as coins and bars, while sales of jewellery were no higher than in the year before.",
     "Banks' deposit rates that year were higher than the rate of inflation, so money kept in a fixed deposit did not lose its value."], 2,
    "The two explanations predict different kinds of purchase: weddings mean jewellery, saving means coins and bars. Extra demand in coins and bars with flat jewellery sales favours the economist. A rising gold price is tempting but fits either story. Deposit rates above inflation mean savers had no need of gold, which weakens the economist.", { k: "Strengthen" });

  /* ---------------- Assumption ---------------- */
  var A1 = "\n\nThe argument depends on which of the following assumptions?";
  var A2 = "\n\nWhich of the following is an assumption on which the argument relies?";

  f("cr-assume-01", 2, "Growers in a Coorg cooperative sell ordinary coffee beans at about ₹400 a kilogram. Beans certified as shade-grown sell for 25 percent more. Certification involves an annual inspection, for which growers pay a fee. The cooperative's secretary therefore urges members to obtain the certification, which requires keeping a dense canopy of trees over the coffee bushes, and assures them that their income from each hectare will rise." + "\n\nThe secretary's assurance depends on which of the following assumptions?",
    ["Demand for shade-grown coffee will grow faster than demand for ordinary coffee in the coming years, so that the premium paid for certified beans widens well beyond 25 percent.",
     "Every member of the cooperative, including those with the smallest holdings, will choose to obtain the certification.",
     "Any fall in the quantity of beans a hectare yields under a dense canopy, together with the cost of certification, will be smaller than the gain from the higher price.",
     "Shade-grown beans taste better than ordinary beans, and buyers abroad can tell the difference without being told which is which."], 2,
    "Income per hectare is price times quantity, less costs. The secretary cites only the price. If a dense canopy cuts the yield by a quarter, or certification is costly, the premium is wiped out, so the argument needs those losses to be smaller than the gain. Faster growth in demand is tempting, but the argument needs only that the premium exists, not that demand outpaces ordinary coffee.", { k: "Assumption" });

  f("cr-assume-02", 2, "After a city's police began holding monthly meetings with residents' associations, the number of burglaries reported to the police fell by 20 percent in a year. The meetings were held in every ward. The force made no other change in its methods or its strength during that year. The police chief concludes that the meetings have reduced the number of burglaries committed in the city." + A1,
    ["Residents now trust the police more than they did before the monthly meetings with their associations began.",
     "Residents did not become less likely to report a burglary to the police during that year.",
     "Burglary is the crime that the city's residents fear most.",
     "Crimes other than burglary, such as vehicle theft and chain-snatching, did not fall in number during the year."], 1,
    "The evidence counts reported burglaries; the conclusion is about burglaries committed. The two move together only if the share that gets reported held steady. Negate the assumption, so that residents report less, and the fall proves nothing. Greater trust is tempting, but more trust would normally raise reporting, and the argument does not need it.", { k: "Assumption" });

  f("cr-assume-03", 3, "A courier firm in the National Capital Region found that four-fifths of its late deliveries occur on routes that run more than 25 km from its only depot, although these routes carry just one-third of its parcels. Riders on all routes leave the depot at the same hour. It plans to open a second depot so that no route exceeds 25 km, and expects late deliveries to fall sharply." + A2,
    ["The firm's riders are paid the same amount per parcel on long routes as on short ones, and so have no reason to prefer either.",
     "Customers on the long routes complain about late deliveries more often than customers on the short routes do, and are more likely to take their business to a rival courier firm.",
     "Parcels on routes shorter than 25 km are never delivered late, whatever the weather or the traffic on the day.",
     "The long routes do not run late chiefly for some reason, such as the localities they serve being hard to find addresses in, that would remain after the routes were shortened."], 3,
    "The data link lateness with long routes; the plan assumes that length is the cause. If those routes are late because of the places they end in, a nearer depot changes nothing. Negating the correct option destroys the forecast. 'Never delivered late' is tempting because it sounds like what the plan needs, but it is far stronger than required and contradicts the one-fifth of late deliveries on short routes.", { k: "Assumption" });

  f("cr-assume-04", 3, "When a city's bus service raised its flat fare from ₹10 to ₹12, the number of daily riders fell by 10 percent, so daily fare revenue rose by 8 percent. The service's finance officer now proposes a further rise of 20 percent, to about ₹14.40, arguing that it will again raise daily fare revenue by about 8 percent. No change to routes or timetables is planned." + A1,
    ["The riders who left after the first rise have not since returned to the buses, and are unlikely to do so even if the fare is left unchanged.",
     "The cost of running the buses, including diesel and drivers' wages, will not rise over the coming year.",
     "A second fare rise of 20 percent will not drive away a much larger share of the remaining riders than the first rise drove away.",
     "The riders who left after the first rise made shorter journeys, on average, than the riders who stayed with the buses and went on paying the fare."], 2,
    "The forecast copies the first result: a 20 percent rise loses 10 percent of riders. That holds only if riders react to the second rise as they did to the first. If, say, 25 percent now leave, revenue falls. The cost of running buses is tempting, but the claim is about fare revenue, not profit. With a flat fare, journey length does not matter.", { k: "Assumption" });

  f("cr-assume-05", 2, "The roof of a wooden temple in Himachal Pradesh rests on beams of Himalayan cedar. By matching the pattern of growth rings in the beams against a dated ring sequence for the region, researchers found that the outermost ring of every beam sampled was formed in 1432. They conclude that the temple was built in 1432 or within a few years of it." + A2,
    ["Cedar was the only timber used anywhere in the temple, including its doors, pillars and carved panels.",
     "The beams sampled were cut for the original construction of the temple and were neither reused from an older building nor put in during a later repair.",
     "No other temple in the region was built during the fifteenth century, so that the dated ring sequence could not have been drawn from the timbers of another building.",
     "Ring patterns can be matched to a dated sequence for every species of tree that grows in the region."], 1,
    "The rings date the felling of the trees. To date the temple, the felling and the building must be the same event. Reused beams would make the temple younger than 1432, and repair beams would make it older, so the argument must assume neither. The option about every species is tempting but far too broad; the method need work only for cedar.", { k: "Assumption" });

  f("cr-assume-06", 3, "Since a district began offering a screening test for a slow-developing cancer to all adults over 50, the proportion of patients still alive five years after diagnosis has risen from 40 percent to 65 percent. The test is free and is given at government health centres. Treatment methods did not change over the period. District health officials conclude that screening is extending the lives of people who have this cancer." + A1,
    ["Every adult over 50 in the district has taken the screening test at least once since it was first offered.",
     "The screening test detects the cancer in everyone who has it, including those in whom it has only just begun to develop.",
     "Before screening began, most patients with this cancer were diagnosed only after symptoms had appeared, by which time the cancer had usually spread beyond the organ in which it began.",
     "The higher five-year survival does not result merely from the cancer being diagnosed earlier in its course, with patients dying no later than they otherwise would have."], 3,
    "Survival is counted from the date of diagnosis. Move the diagnosis two years earlier and more patients pass the five-year mark even if nobody lives a day longer. The conclusion that lives are longer assumes the gain is not just this earlier starting point. The two 'every' options are tempting but far stronger than the argument needs; screening could extend lives while missing some people and some cases.", { k: "Assumption" });

  f("cr-assume-07", 2, "A restaurant chain plans to replace printed menus with a system in which diners scan a code at the table and place their orders on their phones. Since waiters now spend about a third of their time taking orders, the chain's operations head expects to run each outlet with a third fewer waiters and so to cut its wage bill." + A2,
    ["Diners will order more food when they order on their phones than when they order from a waiter.",
     "Most diners, including older diners who are less used to smartphones, would rather place an order on a phone than give it to a waiter.",
     "Rival chains have not yet introduced such a system, so the chain will be the first in its cities to offer it and will draw curious diners.",
     "Diners will not need so much help from waiters in using the new system that most of the time saved on taking orders is lost."], 3,
    "The plan converts time saved into waiters removed. That works only if the time is really freed. If waiters must stand by to help diners scan, find dishes and fix wrong orders, the third is not saved. Diners' preference is tempting, but the wage saving does not require that diners like the system, only that it does not consume waiters' time.", { k: "Assumption" });

  f("cr-assume-08", 3, "A state gives a free bicycle to every girl who enrols in class 9. In the three years after the scheme began, girls' enrolment in class 9 rose by 30 percent, against 10 percent for boys, with the largest gains in villages more than 3 km from a secondary school. A second state now plans to copy the scheme and predicts a comparable rise in the enrolment of its girls in class 9." + "\n\nThe second state's prediction depends on which of the following assumptions?",
    ["Girls in the first state use their bicycles only for travelling to school, and not for errands or for carrying other members of the family.",
     "In the second state, the distance between home and the nearest secondary school is a major reason why girls do not enrol in class 9.",
     "Boys' enrolment in class 9 in the second state is already higher than girls' enrolment.",
     "The second state can buy bicycles in bulk at no greater cost per bicycle than the first state did three years ago, when the scheme began."], 1,
    "The detail about distant villages shows why the scheme worked: the bicycle removed a distance barrier. A copy will work only where the same barrier exists. If the second state's girls stay away for other reasons, such as fees or early marriage, bicycles will not bring them in. Higher enrolment among boys is tempting but not needed; a gap between boys and girls says nothing about its cause.", { k: "Assumption" });

  f("cr-assume-09", 2, "Burning coal to heat its kilns accounts for 30 percent of a cement plant's carbon dioxide emissions; nearly all the rest is released by the limestone itself as it is heated. Crop residue is plentiful in the surrounding districts after each harvest. The plant's management announces that by replacing the coal with pellets made from crop residue, it will cut the plant's emissions by 30 percent." + "\n\nThe management's claim depends on which of the following assumptions?",
    ["The crop residue used for the pellets would otherwise have been burnt in the fields.",
     "The pellets will cost the plant no more than the coal they replace.",
     "Making, transporting and burning the pellets will add little or no carbon dioxide to what the plant is counted as emitting.",
     "Limestone releases less carbon dioxide when it is heated with pellets than when it is heated with coal."], 2,
    "Removing coal removes 30 percent of emissions only if what replaces it adds nothing. The claim therefore assumes the pellets count as close to zero. The option about residue being burnt in fields anyway is tempting because it is a common reason for calling such fuel carbon-neutral, but the argument does not need that particular reason. Lower emissions from the limestone would give a cut of more than 30 percent and is not required.", { k: "Assumption" });

  f("cr-assume-10", 3, "A survey of a city's metro found that 70 percent of its regular riders live within 1 km of a station, although only 25 percent of the city's residents do. A planner concludes that people who live farther away have little interest in travelling by metro, and that running feeder buses from outlying neighbourhoods to the stations would therefore attract few new riders." + A1,
    ["Feeder buses from outlying neighbourhoods would cost more to run than the additional metro fares they would bring in over a year.",
     "Most residents who live within 1 km of a station ride the metro regularly, whether for work or for other journeys.",
     "People who live more than 1 km from a station do not stay off the metro mainly because they find it hard to reach a station.",
     "The metro's trains still have room for more riders at peak hours, so that new riders brought in by feeder buses would not crowd out existing ones."], 2,
    "The planner reads low use by distant residents as lack of interest. The same pattern would arise if they wanted the metro but could not easily get to it, which is exactly the problem feeder buses solve. The argument must assume that is not the reason. The option about nearby residents is tempting, but the argument compares shares and does not need most nearby residents to be riders.", { k: "Assumption" });

  f("cr-assume-11", 1, "In the month after a state announced a bypass road around a hill town, the town's weekly newspaper received 60 letters about it, 50 of them opposed. The town has about 30,000 residents, and the bypass would carry through traffic, which now crawls along the main bazaar road, around its eastern edge. The editor wrote that the town's residents are clearly against the bypass." + "\n\nThe editor's conclusion depends on which of the following assumptions?",
    ["Most of the town's residents read the weekly newspaper, which is the only one published in the town.",
     "The bypass would require the felling of forest around the town, which many residents value.",
     "The newspaper printed all 60 of the letters it received, without shortening any of them.",
     "Residents who oppose the bypass were not much more inclined to write to the newspaper than residents who favour it."], 3,
    "Sixty letter-writers stand in for a whole town. That is sound only if writers are typical. People who are angry write more readily than people who are content, so the editor must assume that this did not skew the letters. Wide readership is tempting, but even if everyone reads the paper, those who write can still be an unrepresentative few.", { k: "Assumption" });

  f("cr-assume-12", 3, "A hospital stopped all routine use of antibiotic A for one year. Over that year, the share of bacterial samples from its patients that were resistant to antibiotic A fell from 30 percent to 12 percent. The hospital's infection committee concludes that it can keep antibiotic A effective indefinitely by rotation: using it for one year, withdrawing it for the next, and so on." + A2,
    ["Bacteria that are resistant to antibiotic A are not resistant to any other antibiotic.",
     "No other hospital in the city uses antibiotic A routinely, so few patients arrive at this hospital already carrying bacteria resistant to it.",
     "When antibiotic A is brought back into use, resistance to it will not climb back to its earlier level in much less than a year.",
     "Before the withdrawal, antibiotic A was the antibiotic most often prescribed at the hospital, for infections of the chest and the urinary tract in particular."], 2,
    "The evidence covers only the year off. The plan also needs a year on, during which the drug must stay useful. If resistance returns to 30 percent within a couple of months of renewed use, each 'on' year is mostly wasted and the rotation fails. The option about other hospitals is tempting, but the fall to 12 percent happened whatever other hospitals were doing, so the plan does not depend on it.", { k: "Assumption" });

  f("cr-assume-13", 3, "A state wants to reduce speeding on its highways. Doubling the number of highway patrols, which would double a speeding driver's chance of being caught, has been shown elsewhere to cut speeding by a third, but it is costly. The transport secretary proposes to double the fine for speeding, reasoning that this costs nothing, doubles the penalty a speeding driver can expect just as doubling the patrols would, and so will cut speeding by as much." + "\n\nThe transport secretary's reasoning depends on which of the following assumptions?",
    ["Most drivers who speed on the state's highways have been fined at least once and so know how large the present fine is.",
     "Highway patrols serve no purpose other than catching speeding drivers, so that nothing else would be lost by not adding to them.",
     "The money collected in fines will be spent on road safety, such as better signs and crash barriers on the highways.",
     "Drivers deciding whether to speed are swayed as much by the size of the fine as by the likelihood of being caught."], 3,
    "On paper, twice the chance of a fine and twice the fine give the same expected penalty. The secretary treats equal arithmetic as equal deterrence. That holds only if drivers weigh the two factors equally; if a small chance of being caught makes them ignore the fine's size, doubling the fine does little. The option about other purposes of patrols concerns the cost comparison, not whether the fine will cut speeding as much.", { k: "Assumption" });

  f("cr-assume-14", 3, "A video streaming service releases all the episodes of each new series on a single day. Its data show that 40 percent of subscribers who cancel do so within a month of joining, typically after finishing the series that drew them in. The service plans to release one episode a week, over ten weeks, expecting that such subscribers will then pay for at least three months and that its revenue will rise." + "\n\nThe service's expectation depends on which of the following assumptions?",
    ["Weekly release will attract more new subscribers than releasing all the episodes at once.",
     "Viewers drawn by a particular series will not, in large numbers, wait until all its episodes are out and then subscribe for a single month.",
     "Subscribers who stay for more than three months seldom cancel, since by then they have usually found other series on the service that they want to watch.",
     "Rival services release their series one episode a week, and their subscribers have not objected to the practice."], 1,
    "The plan assumes that viewers will keep their present habit of joining at the start, and only the release schedule will change. Viewers can also change: by joining in week ten they can watch everything in one paid month, exactly as now. The expectation needs that not to happen widely. Attracting more new subscribers is tempting, but the plan is about making existing joiners pay for longer and does not require more of them.", { k: "Assumption" });

  f("cr-assume-15", 3, "Farmers in a drought-prone district of Maharashtra draw groundwater faster than rain replaces it. Most of them irrigate only part of their land and leave the rest to the rains. Fields under drip irrigation need 40 percent less water per hectare than fields watered by flooding. The state therefore plans to pay most of the cost of drip systems for the district's farmers, and expects the district's total groundwater use to fall substantially." + "\n\nThe state's expectation depends on which of the following assumptions?",
    ["Drip irrigation raises the yield of the crops grown under it, since water reaches the roots directly and steadily throughout the season.",
     "Without the subsidy, no farmer in the district would install a drip system, however much water it might save.",
     "Farmers who adopt drip irrigation will not use the water they save to irrigate more land or to grow crops that need more water.",
     "Rainfall in the district will not decline further in the coming years, so the rate at which groundwater is replaced will hold steady."], 2,
    "The evidence is water per hectare; the conclusion is total water. Total use is water per hectare times hectares, and it also depends on the crop. If farmers spread the saved water over new fields or switch to sugarcane, the total need not fall. 'No farmer would install' is tempting but too strong; the plan works if the subsidy merely adds adopters. Rainfall affects recharge, not how much is pumped.", { k: "Assumption" });

  /* ---------------- Inference ---------------- */
  var I1 = "\n\nIf the statements above are true, which of the following must also be true?";
  var I2 = "\n\nThe statements above, if true, most strongly support which of the following?";

  f("cr-infer-01", 3, "A consumer-goods company has two divisions, personal care and packaged foods, and no other source of revenue. It neither bought nor sold any business during the year. Last year the revenue of the personal care division grew by 20 percent and that of the packaged foods division grew by 5 percent, while the company's total revenue grew by 8 percent." + I1,
    ["Last year the personal care division added more revenue, in rupees, than the packaged foods division did.",
     "At the start of last year, the packaged foods division's revenue was more than three times that of the personal care division.",
     "The personal care division was more profitable last year than the packaged foods division.",
     "By the end of last year, the revenue of the personal care division had overtaken the revenue of the packaged foods division for the first time."], 1,
    "Total growth is a weighted average of the two growth rates. 8 lies 3 points from 5 and 12 points from 20, so the weights are 12 : 3, which makes packaged foods four times the size of personal care at the start. The tempting option is that personal care added more rupees: 20 percent of 1 part and 5 percent of 4 parts are equal, so that statement is false.", { k: "Inference" });

  f("cr-infer-02", 2, "A city's building rules state that no building plan may be approved unless it provides for rainwater harvesting. An approved plan qualifies for a rebate on property tax only if it also includes rooftop solar panels. The rebate was introduced three years ago to encourage builders to go beyond the minimum that the rules require. The plan for Shanti Apartments was approved last year but does not qualify for the rebate." + I1,
    ["The plan for Shanti Apartments does not include rooftop solar panels.",
     "Any approved plan that includes rooftop solar panels qualifies for the rebate.",
     "The plan for Shanti Apartments provides for rainwater harvesting.",
     "Any plan that provides for rainwater harvesting will be approved."], 2,
    "Approval requires rainwater harvesting, and the plan was approved, so it has rainwater harvesting. The trap is to conclude that it lacks solar panels. Solar panels are necessary for the rebate, not sufficient, so a plan can have them and still fail to qualify for some other reason. The two 'any plan' options likewise turn a necessary condition into a sufficient one.", { k: "Inference" });

  f("cr-infer-03", 2, "A country's energy ministry reports its progress on clean power with a single figure: over the past decade, the share of the country's electricity generated from coal fell from 75 percent to 60 percent. A second figure appears deeper in the same report: over that decade, the total amount of electricity generated in the country rose by 50 percent. The country neither imported nor exported electricity." + I1,
    ["The country's carbon dioxide emissions from generating electricity were lower at the end of the decade than at the beginning.",
     "At the end of the decade, sources other than coal generated more electricity than coal did.",
     "More electricity was generated from coal at the end of the decade than at the beginning.",
     "No coal-fired power plant was built in the country during the decade."], 2,
    "Take the starting total as 100 units: coal gave 75. The total became 150, and 60 percent of 150 is 90. Coal generation rose by a fifth even as its share fell. Lower emissions is the tempting option because a falling share sounds like progress, but more coal burnt gives no ground for it. Coal still supplied 60 percent at the end, so other sources did not overtake it.", { k: "Inference" });

  f("cr-infer-04", 3, "A rapid test for a certain infection gives a positive result for 90 percent of people who have the infection and also, wrongly, for 10 percent of people who do not. All 1,000 workers at a factory took the rapid test, and the results followed these rates. Laboratory confirmation later showed that exactly 20 of the 1,000 workers had the infection." + I1,
    ["A worker who tested positive had about a 90 percent chance of having the infection.",
     "Most of the workers who tested positive did not have the infection.",
     "Most of the workers who had the infection tested negative.",
     "The rapid test gave a wrong result for most of the workers who took it."], 1,
    "Of the 20 infected, 18 tested positive. Of the 980 not infected, 98 tested positive. So 116 tested positive and only 18 of them, about 16 percent, were infected. The tempting option reads '90 percent of the infected test positive' as '90 percent of positives are infected'; these differ sharply when the infection is rare. The test was wrong for only 2 + 98 = 100 of 1,000 workers.", { k: "Inference" });

  fc("cr-infer-05", 2, "An engineering company has plants in several states. Every one of its plants that makes goods for export holds a quality certificate issued by an international agency. Some of its plants in Gujarat make goods for export. None of the company's plants that hold the certificate has had a production stoppage ordered by safety inspectors in the past five years." + I1,
    ["None of the company's plants in Gujarat has had a stoppage ordered by safety inspectors in the past five years.",
     "Every plant of the company that holds the certificate makes goods for export.",
     "Any plant of the company that has had no such stoppage in the past five years holds the certificate.",
     "Some of the company's plants in Gujarat have had no stoppage ordered by safety inspectors in the past five years."], 3,
    "Chain the statements: some Gujarat plants export, every exporting plant is certified, and no certified plant has had a stoppage. So those Gujarat plants have had none. The claim about all Gujarat plants goes too far, since nothing is said about Gujarat plants that do not export. The other two options reverse a one-way statement.", { k: "Inference" });

  f("cr-infer-06", 2, "At an early farming village site in the Ganga plain, the lower layers contain charred grains and threshing waste of wheat and barley only. The upper layers contain, besides these, grains and threshing waste of rice and of two millets. In this region wheat and barley can be grown only in the cool, dry winter, and rice and millets only during the summer monsoon. Threshing waste is found only where a crop was grown and processed locally." + I2,
    ["The village's population was larger in the period of the upper layers than in the period of the lower layers.",
     "In the period of the upper layers, the villagers raised crops in more than one season of the year.",
     "Monsoon rainfall in the region increased between the period of the lower layers and that of the upper layers.",
     "In the period of the upper layers, rice had replaced wheat as the villagers' main food."], 1,
    "Threshing waste shows all four kinds of crop were grown locally in the later period, and the two groups grow in different seasons, so the later villagers farmed in both. More rain is a tempting explanation for the change, but the passage gives no evidence for it; people may simply have adopted new crops. Wheat is still present in the upper layers, so nothing shows it was replaced.", { k: "Inference" });

  f("cr-infer-07", 2, "A cinema chain that charges one price for every seat cut that price by 20 percent for a year. Over the year it sold 20 percent more tickets than in the year before. The number of screenings and the cost of running them were the same in both years. Sales of food and drink in its lobbies, which the chain does not report separately, usually rise with attendance." + I1,
    ["The chain's total profit, from tickets and from food and drink together, was lower in the year of the price cut than in the year before.",
     "The chain's revenue from ticket sales was the same in both years.",
     "The 20 percent price cut drew customers away from rival cinema chains that had kept their ticket prices unchanged.",
     "The chain's revenue from ticket sales was lower in the year of the price cut than in the year before."], 3,
    "Ticket revenue is price times tickets: 0.8 × 1.2 = 0.96, a fall of 4 percent. Equal percentage changes up and down do not cancel. Lower profit is tempting, but food and drink sales may have risen enough to make up the 4 percent, so profit cannot be determined.", { k: "Inference" });

  f("cr-infer-08", 3, "In several earlier trials, drugs of an established class lowered a certain blood fat by about 30 percent and reduced heart attacks by about a quarter. A new drug that works in a different way was then tested in a large, carefully run trial lasting five years. It lowered the same blood fat by 30 percent, yet heart attacks were just as frequent among patients who took it as among those who took a dummy pill." + I2,
    ["The new drug has harmful effects on the heart that cancel the benefit it would otherwise bring by lowering the blood fat by 30 percent.",
     "This blood fat plays no part in causing heart attacks.",
     "How much a drug lowers this blood fat is not, by itself, a reliable indication of how much it will reduce heart attacks.",
     "The earlier trials overstated the benefit of the established class of drugs, perhaps because they were smaller or shorter than the new trial."], 2,
    "Two kinds of drug lowered the fat equally and had different effects on heart attacks. What follows is only that the fat reading alone does not predict the outcome. A cancelling harmful effect is tempting, but it is one possible explanation among several; the older drugs might instead help through some other action. 'No part' is too extreme, and nothing suggests the earlier trials were wrong.", { k: "Inference" });

  f("cr-infer-09", 3, "Fifteen years ago an asset management company launched 40 equity mutual funds. Its policy throughout has been to close a fund only when the fund has trailed the stock market index for three consecutive years. Today 22 of the 40 funds remain; the other 18 have been closed. The company advertises that its equity funds have returned an average of 13 percent a year over fifteen years, against 11 percent for the index. This average is calculated from the 22 remaining funds." + I1,
    ["None of the 22 remaining funds has ever trailed the index for three consecutive years.",
     "The 40 funds, taken together, earned less than the index over the periods for which they existed.",
     "Each of the 22 remaining funds has returned more than 11 percent a year over the fifteen years.",
     "Each of the 18 closed funds trailed the index for at least three consecutive years."], 3,
    "'Closes a fund only when' makes three years of trailing a necessary condition for closure. So every closed fund met it. It is not a sufficient condition, so a surviving fund may also have trailed for three years without being closed; that is the tempting wrong option. The advertised average leaves out the losers, but whether all 40 together trailed the index cannot be worked out from what is given.", { k: "Inference" });

  f("cr-infer-10", 2, "A species of nectar-feeding bat roosts in a few caves in a dry region of Mexico and visits the flowers of a wild agave at night. After visitors disturbed the caves, the number of these bats fell by 90 percent in two years. Over the same two years the proportion of agave flowers that set seed fell by 80 percent, although rainfall was normal and the moths and bees that also visit agave flowers remained as numerous as before." + I2,
    ["Moths and bees do not carry any agave pollen from one flower to another when they visit the agave's flowers.",
     "Moths and bees account for much less of the agave's pollination than the bats did before their numbers fell.",
     "The wild agave will die out in the region within a few years unless the number of bats recovers.",
     "The disturbance of the caves also harmed the moths that visit agave flowers."], 1,
    "With rain normal and the other visitors unchanged, the collapse in seed set tracks the loss of bats. The other visitors, still at full strength, sustained only a fifth of the former seed set, so their contribution is much the smaller. 'Do not carry any pollen' goes too far, since some flowers still set seed. Extinction of the agave is a prediction the passage does not support.", { k: "Inference" });

  fc("cr-infer-11", 3, "A municipal committee has 19 members. It can vote on a proposal only if at least 10 members are present, and a proposal passes if, and only if, more than half of the members present vote for it. Every member present must vote either for or against. At yesterday's meeting a proposal was put to the vote and did not pass, although all 8 members of the ruling group were present and voted for it. No other member voted for it." + I1,
    ["At least 9 members voted against the proposal.",
     "Every member who is not in the ruling group was present at yesterday's meeting.",
     "At least 16 members were present at yesterday's meeting.",
     "Exactly 10 members were present at yesterday's meeting."], 2,
    "The proposal had exactly 8 votes and failed, so 8 was not more than half of those present. That requires at least 16 present, and hence at least 8 against. The tempting option says at least 9 against, but an 8 to 8 tie also fails, since a tie is not more than half. With 10 present, 8 votes would have carried the proposal.", { k: "Inference" });

  f("cr-infer-12", 3, "During an outbreak of a viral fever in a town, health workers recorded every case. Of the residents who fell ill, 60 percent had received the vaccine against the virus, and a local newspaper reported this under the headline 'Most patients were vaccinated'. Before the outbreak, 90 percent of the town's residents had received the vaccine. No resident was vaccinated during the outbreak." + I2,
    ["The vaccine failed to protect most of the residents who had received it before the outbreak began.",
     "The vaccine prevented illness in about 60 percent of the residents who had received it before the outbreak.",
     "Fewer than half of the town's unvaccinated residents fell ill.",
     "An unvaccinated resident was several times as likely to fall ill as a vaccinated resident."], 3,
    "The unvaccinated were 10 percent of residents but 40 percent of cases; the vaccinated were 90 percent of residents but 60 percent of cases. Per head, that is 40/10 against 60/90, or six times the risk for the unvaccinated. The headline tempts one to think the vaccine failed, but most patients were vaccinated only because nearly everyone was. The passage does not say how many people fell ill, so no statement about what fraction of either group fell ill can be drawn.", { k: "Inference" });

  f("cr-infer-13", 2, "A Marathi-language publisher prints a new title only if advance orders from booksellers are large enough to cover the cost of printing it. Titles by first-time authors rarely attract advance orders of that size unless the author already has a large following online. Last year the publisher printed 12 titles by first-time authors. It had considered manuscripts from several hundred such authors." + I1,
    ["Most of the 12 first-time authors whose titles were printed last year already had a large following online.",
     "Every title for which advance orders covered the cost of printing was printed.",
     "Advance orders for each of the 12 titles were large enough to cover the cost of printing it.",
     "The publisher printed more titles by first-time authors last year than it had printed in the year before."], 2,
    "Sufficient advance orders are a necessary condition for printing, and the 12 titles were printed, so each met it. The tempting option is that most of the 12 authors had an online following. 'Rarely' allows exceptions, and if the publisher considered a great many first-time authors without a following, the rare exceptions among them could make up most of the 12. The second option reverses the condition.", { k: "Inference" });

  f("cr-infer-14", 2, "When a country's central bank raises its policy interest rate, commercial banks there raise the rate they charge on floating-rate loans within a month, because those loans are tied by contract to the policy rate. The rates that banks pay on fixed deposits change only as existing deposits mature and are renewed, which for most deposits takes a year or more." + I2,
    ["Banks' profits are higher, over the long run, when the policy rate is high than when it is low.",
     "Depositors move their money out of fixed deposits when the policy rate rises.",
     "In the months just after a cut in the policy rate, the gap between what banks earn on floating-rate loans and what they pay on fixed deposits widens.",
     "In the months just after a rise in the policy rate, the gap between what banks earn on floating-rate loans and what they pay on fixed deposits widens."], 3,
    "After a rise, loan rates move within a month and most deposit rates stay put for a year, so for some months banks earn more on loans while paying the old rates on deposits. The long-run option is tempting, but once deposits are renewed at the new rates the advantage disappears, so nothing follows about the long run. After a cut the same lag works the other way and the gap narrows.", { k: "Inference" });

  fc("cr-infer-15", 2, "A state pollution board renews a factory's operating licence if, and only if, at least one of two conditions holds: the factory has had no recorded violation in the past three years, or it has both paid every penalty imposed on it and installed continuous monitoring equipment. The board has just refused, in keeping with this rule, to renew the licence of a dyeing unit that has paid every penalty imposed on it." + I1,
    ["The dyeing unit has had more than one recorded violation in the past three years.",
     "The dyeing unit has had a recorded violation in the past three years and has not installed continuous monitoring equipment.",
     "The dyeing unit has installed continuous monitoring equipment but has had at least one recorded violation in the past three years.",
     "Every factory whose licence the board renews has installed continuous monitoring equipment."], 1,
    "A refusal means both conditions failed. The first failing means there was a violation. The second needs penalties paid and equipment installed; the penalties are paid, so the equipment must be missing. One violation is enough, so 'more than one' does not follow. A factory with a clean record is renewed without any equipment, so the last option is false.", { k: "Inference" });

  /* ---------------- Evaluate ---------------- */
  var E1 = "\n\nWhich of the following would be most useful to know in order to evaluate ";

  f("cr-eval-01", 2, "A hill town sends all its household waste to a landfill that is nearly full. The council plans to stop paying for waste collection out of property tax and to charge households ₹20 for each bag of mixed waste collected, while collecting separated food waste and recyclables free of charge. It expects the amount of waste sent to the landfill to fall by a third." + E1 + "whether the plan will have the effect the council expects?",
    ["Whether the ₹20 bag charge will bring in as much money as the collection of household waste now costs the council each year",
     "Whether food waste and recyclables make up a substantial part of what households now put out as mixed waste",
     "Whether the landfill could be enlarged at a reasonable cost",
     "Whether neighbouring towns charge households for waste collection"], 1,
    "The charge can cut landfill waste only by moving material out of the mixed-waste bag into the free streams. That is possible only if a good part of the mixed bag is separable material. If so, a one-third fall is realistic; if the bag is mostly unrecyclable, it is not. The revenue question is tempting, but it concerns the council's finances, not the quantity of waste.", { k: "Evaluate" });

  f("cr-eval-02", 2, "An Assam tea estate has begun harvesting with hand-held shears, with which a worker gathers twice as much leaf in a day as by plucking with the fingers. Shears cut whatever is at the surface of the bush, whereas pluckers pick only the tender shoots. Since workers are paid by the day and wages are the estate's largest cost, the manager predicts that the estate's profit on each kilogram of tea will rise." + E1 + "the manager's prediction?",
    ["Whether other estates in Assam have also begun to harvest with shears in the past few seasons",
     "Whether workers find shears more tiring to use over a full working day than plucking the leaf by hand",
     "Whether tea made from sheared leaf sells for much less than tea made from hand-plucked leaf",
     "Whether the estate's total output of tea this year will exceed its output last year"], 2,
    "Profit per kilogram is price minus cost. The manager shows that cost per kilogram falls and says nothing about price. If sheared leaf makes cheaper tea, the lower price could outweigh the wage saving. Total output is tempting, but the prediction concerns profit on each kilogram, not how many kilograms are made.", { k: "Evaluate" });

  f("cr-eval-03", 3, "Two years ago a large teaching hospital in Delhi made its surgical teams run through a spoken safety checklist before every operation. The checklist covers steps such as confirming that antibiotics have been given and that instruments have been sterilised. The share of operations followed by a wound infection has since fallen from 5 percent to 3 percent. The hospital's director attributes the fall to the checklist." + E1 + "the director's explanation?",
    ["Whether the total number of operations performed at the hospital each year rose or fell over the two years",
     "Whether surgical teams find that running through the spoken checklist lengthens each operation by more than a few minutes and so reduces the number done in a day",
     "Whether wound infections cost the hospital more to treat than other complications that can follow surgery",
     "Whether the share of the hospital's operations that carry a high risk of infection, such as emergency abdominal surgery, changed over the two years"], 3,
    "An infection rate depends on how careful the teams are and also on what kinds of operation they perform. If the hospital now does proportionately fewer high-risk operations, the rate falls without any help from the checklist; if the mix is unchanged, the director's explanation gains. The total number of operations is tempting, but the figure is already a share, so volume alone does not affect it.", { k: "Evaluate" });

  f("cr-eval-04", 3, "In the year after a state banned the sale of liquor, deaths in road accidents in the state fell by 15 percent, having risen in each of the three years before. Police records do not show how many of the accidents involved a drunk driver. The state government presents the fall as evidence that the ban has reduced drunk driving and so saved lives on the roads." + E1 + "the government's claim?",
    ["Whether the state's revenue from taxes fell after the ban, and by how much, compared with the revenue of the year before it",
     "Whether road-accident deaths fell by a similar proportion that year in neighbouring states that did not ban liquor",
     "Whether a majority of the state's voters, and of its women voters in particular, support the ban",
     "Whether most of the state's road-accident deaths occur on national highways or on smaller district and village roads"], 1,
    "The claim rests on a before-and-after comparison within one state. Something else that changed that year, such as fuel prices, new road rules or safer vehicles, would also have acted on neighbouring states. If their deaths fell as much with no ban, the ban is not needed to explain the fall; if theirs did not fall, the claim is much stronger. The other options concern the ban's costs and popularity, not its effect on road deaths.", { k: "Evaluate" });

  f("cr-eval-05", 2, "Villagers ploughing a field in Tamil Nadu uncovered a pot holding 80 Roman gold coins, all struck in the first century CE under two emperors. Excavation of the settlement nearby has so far produced pottery and beads but nothing that can be dated closely. A historian concludes that the ancient settlement nearby, known from excavated house foundations, was trading with the Roman world during the first century." + E1 + "the historian's conclusion?",
    ["Whether the two emperors under whom the coins were struck issued coins in silver as well as in gold",
     "Whether the pot in which the coins were found was made by local potters or was brought from elsewhere, perhaps from the Roman world itself",
     "Whether Roman gold coins went on passing from hand to hand in south India as a store of wealth for centuries after they were struck",
     "Whether Roman coins of any period have been found at other places in Tamil Nadu and Kerala"], 2,
    "The coins tell us when they were minted, not when they reached this settlement or were buried. If such coins circulated in the region for centuries, the hoard could have been gathered long after the first century and from Indian hands. If they did not, a first-century link is likely. A locally made pot is tempting, but local burial is not in doubt; the date and source of the coins' arrival are.", { k: "Evaluate" });

  f("cr-eval-06", 3, "A meal-kit company in Mumbai offered half price on the first month to everyone who signed up through one advertising campaign. Customers who joined with this offer have gone on to spend an average of ₹6,000 each, while the discount cost the company ₹1,500 per customer. The marketing head concludes that the discount pays for itself four times over and should be offered to all new customers." + E1 + "the marketing head's conclusion?",
    ["Whether customers who joined with the offer order more vegetarian kits than the company's other customers do",
     "Whether ₹6,000 is more or less than the company's longest-standing customers have spent, on average, in a comparable period",
     "Whether rival meal-kit companies offer a discount on the first month",
     "What proportion of the customers who joined with the offer would have joined at full price in any case"], 3,
    "The calculation credits the discount with all ₹6,000 from every customer who used it. The discount earns only the spending of customers who would not otherwise have come. If most would have joined anyway, the company gave away ₹1,500 each for nothing; if few would have, the conclusion stands. Comparing ₹6,000 with what old customers spend is tempting, but it does not tell us how much of that spending the discount caused.", { k: "Evaluate" });

  f("cr-eval-07", 2, "At a junction on Bengaluru's Outer Ring Road, vehicles heading towards the IT corridor now wait an average of 12 minutes at the signal in the morning. The city plans a flyover that will carry this traffic over the junction without stopping. Officials state that the flyover will shorten the morning commute of drivers on this route by about 12 minutes." + E1 + "the officials' statement?",
    ["Whether the flyover will be completed within its budget",
     "Whether drivers heading in the opposite direction, away from the IT corridor, also wait at the junction's signal in the morning",
     "Whether the next junction on the route, 800 metres ahead, can clear vehicles as fast as the flyover will deliver them",
     "Whether two-wheelers outnumber cars on the route"], 2,
    "Saving 12 minutes at one point shortens the whole trip by 12 minutes only if the time is not lost again further on. If the next junction cannot take the faster flow, the queue simply moves 800 metres. If it can, the saving is real. The opposite direction is tempting, but the statement is only about drivers on this route towards the IT corridor.", { k: "Evaluate" });

  f("cr-eval-08", 3, "A cotton variety engineered to kill bollworms, the crop's chief pest, was adopted by most farmers in a district. In the first three seasons they sprayed half as much insecticide as before, since they no longer needed to spray against bollworms. Bollworms have not reappeared in the fields. The district's agriculture office projects that insecticide use on cotton will stay at this lower level." + E1 + "the agriculture office's projection?",
    ["Whether seed of the engineered variety, which farmers must buy afresh each season, costs more than seed of the varieties that it replaced in the district",
     "Whether cotton yields per hectare in the district rose, fell or stayed the same in the first three seasons",
     "Whether farmers in neighbouring districts have adopted the variety as quickly as farmers in this district did",
     "Whether insects that the variety does not kill, and that the earlier spraying against bollworms also held down, are increasing in the cotton fields"], 3,
    "The projection assumes that bollworms were the only reason for the spraying that has stopped. The old sprays may also have suppressed other insects. If those are now multiplying, farmers will have to spray again and the saving will fade; if not, the projection is sound. Yields and seed cost are tempting, but they bear on whether the variety pays, not on future insecticide use.", { k: "Evaluate" });

  f("cr-eval-09", 3, "After a state raised its minimum wage by 25 percent, a survey of payroll records found that restaurants in the state employed as many workers six months later as they had before. Nearly all restaurant workers in the state are paid by the hour, and most had been earning the old minimum. A labour-rights group concludes that the increase has raised restaurant workers' earnings without costing them any work." + E1 + "the group's conclusion?",
    ["Whether restaurants raised their menu prices after the increase, and whether they lost customers as a result",
     "Whether restaurants reduced the number of hours each employee works per week after the increase",
     "Whether restaurant owners in the state had publicly opposed the increase in the months before it took effect",
     "Whether restaurants in the state employ more workers than shops do"], 1,
    "A head count shows that no jobs vanished, but work can also be cut by shortening shifts. If hours per worker fell, workers lost work and their weekly earnings may not have risen at all. If hours held, the conclusion follows. Menu prices are tempting, but they show how owners met the cost, not what happened to workers.", { k: "Evaluate" });

  f("cr-eval-10", 3, "A housing society in Gurugram is considering rooftop solar panels costing ₹40 lakh. The supplier calculates that the panels will generate electricity that would cost ₹8 lakh a year to buy from the grid at the present tariff, and concludes that the society will recover its outlay in five years. The panels generate only in daylight, and the society will have no batteries." + E1 + "the supplier's conclusion?",
    ["Whether the panels will still be generating close to their rated output after twenty-five years of use",
     "Whether other housing societies in Gurugram have installed such panels and are satisfied with them",
     "Whether the grid tariff that the society pays for its common areas is higher than the tariff paid by the owners of individual houses elsewhere in Gurugram",
     "Whether electricity that the panels generate when the society is not using it can be sold to the grid at a rate close to the tariff the society pays"], 3,
    "The supplier values every unit generated at the full grid tariff. A unit is worth that much only if it replaces a unit the society would have bought. Homes use most power in the evening, so much daytime output will be surplus. If surplus earns nearly the tariff, five years holds; if it earns little or nothing, the payback is far longer. How long the panels last is tempting, but output after the payback period has no bearing on whether the outlay is recovered in five years.", { k: "Evaluate" });

  f("cr-eval-11", 3, "Thousands of fish died in a lake a week after a food-processing plant released waste water into it. The plant's owners deny responsibility. They point out that tests found nothing in the waste water that is poisonous to fish, and that the fish died of a lack of oxygen brought on by a sudden growth of algae in the lake." + E1 + "the owners' denial?",
    ["Whether the fish that died belonged to species that are sold commercially",
     "Whether the plant has released waste water into other lakes or rivers in the district at any time in the past",
     "Whether the waste water contained substances, such as nitrates and phosphates, on which algae feed",
     "Whether a lack of oxygen in the water kills large fish sooner than it kills small fish"], 2,
    "The owners rule out one route from their waste water to the dead fish, direct poisoning, and treat the algae as a separate cause. The algae may themselves be an effect of the waste water. If it carried nutrients, the plant caused the bloom and so the deaths; if it did not, the denial is credible. The other options do not bear on what caused the bloom.", { k: "Evaluate" });

  f("cr-eval-12", 2, "A government hospital treats a common infection with drug B, which costs ₹30 a tablet. Drug A cures the infection equally reliably and costs ₹18 a tablet, and a course of either drug is ten tablets. The hospital's purchase committee recommends switching to drug A in order to lower what the hospital spends on treating each patient with the infection." + E1 + "the committee's recommendation?",
    ["Whether drug A is made by more companies than drug B, and has been on the market for a longer time",
     "Whether patients find drug A's tablets, which are larger, easier or harder to swallow than drug B's",
     "Whether patients given drug A more often suffer side effects that the hospital must then treat",
     "Whether the infection is more common in some seasons than in others"], 2,
    "The committee compares only the price of the tablets, and the passage closes off cure rates and course length. What remains open is any other cost that follows from the choice of drug. If drug A brings side effects that need treatment, the spending per patient could be higher despite the cheaper tablets. Ease of swallowing has no bearing on cost.", { k: "Evaluate" });

  f("cr-eval-13", 3, "A microfinance lender makes two kinds of loans: loans to women who borrow as members of a village group, in which members are jointly liable for one another's repayments, and loans to men who borrow individually. Ninety-eight percent of the group loans are repaid on time, against 90 percent of the individual loans. Concluding that women are the more reliable borrowers, the lender plans to offer individual loans to women and expects them to be repaid at about the rate of the group loans." + E1 + "the lender's expectation?",
    ["Whether men who now borrow individually would be willing to borrow as members of jointly liable village groups if the lender offered them such loans",
     "Whether the high repayment rate on group loans depends on pressure and help from fellow members that an individual borrower would not have",
     "Whether the lender charges the same rate of interest as other microfinance lenders",
     "Whether the lender has made more group loans than individual loans, and in how many villages it operates"], 1,
    "The two sets of loans differ in two ways at once: who borrows and how the loan is structured. The lender credits the borrowers. If joint liability is what produces the 98 percent, individual loans to women lose that support and the expectation fails. The number of loans of each kind is tempting, but the comparison is already in rates.", { k: "Evaluate" });

  f("cr-eval-14", 3, "For two weeks an online grocery firm showed a redesigned checkout page to a randomly chosen half of its visitors and the old page to the rest. Of the visitors shown the new page, 4.6 percent placed an order, against 4.0 percent of those shown the old page. The product head concludes that adopting the new page for everyone will raise the firm's sales revenue by about 15 percent." + E1 + "the product head's conclusion?",
    ["Whether more visitors came to the site during the two weeks of the test than during the two weeks before it, for instance because of a festival",
     "Whether the average value of an order placed through the new page was about the same as that of an order placed through the old page",
     "Whether the new page took the firm's designers longer to build and test than the old one had taken",
     "Whether the firm's rivals have redesigned their own checkout pages in the past year, and with what result"], 1,
    "The test shows 15 percent more orders. Revenue is orders times order value. If the new page mainly wins over small orders that would otherwise have been abandoned, revenue rises by much less than 15 percent. The number of visitors in the fortnight is tempting, but both pages were shown over the same two weeks to random halves, so any surge affected them equally.", { k: "Evaluate" });

  f("cr-eval-15", 2, "Last year a city's health department identified the ten wards with the most dengue cases. Through this year's monsoon it fogged those wards with insecticide every week. This year dengue cases in the ten wards were 40 percent lower than last year. The department concludes that weekly fogging is effective and asks for funds to extend it to every ward." + E1 + "the department's conclusion?",
    ["Whether the ten wards are more densely populated than the city's other wards",
     "Whether fogging every ward each week would cost more than the department's present budget allows",
     "Whether residents of the ten wards were told in advance when fogging would take place",
     "Whether dengue cases this year also fell substantially in wards that were not fogged"], 3,
    "Dengue swings widely from year to year, and wards picked for being the worst in one year tend to look better in the next whatever is done. Only a comparison with unfogged wards separates the fogging from these effects. If cases fell as much there, fogging is not shown to work. Cost matters to the funding decision, not to whether fogging is effective.", { k: "Evaluate" });

  /* ---------------- Resolve the paradox ---------------- */
  var P1 = "\n\nWhich of the following, if true, most helps to explain ";
  var P2 = "\n\nWhich of the following, if true, most helps to resolve the apparent discrepancy described above?";

  f("cr-paradox-01", 2, "A municipal council replaced every sodium streetlamp in its town with an LED lamp that uses half as much electricity to give the same light. The lamps are switched on and off by timers, at the same hours as before. The electricity tariff did not change. Yet in the following year the council's electricity bill for street lighting was higher than it had been before the change." + P1 + "why the bill rose?",
    ["LED lamps cost more to buy than sodium lamps, and the council paid for all of them out of that year's budget.",
     "LED lamps last several times as long as sodium lamps and so need to be replaced far less often.",
     "Counting on the saving, the council put up lamps along many streets and lanes that previously had none.",
     "Households in the town used more electricity in the following year."], 2,
    "Each lamp uses half the power, so the bill can rise only if there are far more lamps or far more hours of lighting. New lamps on previously unlit streets supply that. The purchase price is tempting, but it is a capital cost and not part of the electricity bill. Household use is billed to households.", { k: "Resolve the paradox" });

  f("cr-paradox-02", 3, "In the past year the average salary of a Hyderabad firm's engineers rose by 6 percent and the average salary of its customer-support staff rose by 4 percent. The figures include all allowances and bonuses. These are the firm's only two categories of employee, and nobody moved from one category to the other. Yet the average salary of the firm's employees as a whole fell." + P2,
    ["The firm's highest-paid engineer retired during the year and was replaced by a junior engineer who was taken on at a much lower salary.",
     "Prices in Hyderabad rose by 7 percent during the year, which is more than the increase in the average salary of either group of employees.",
     "Engineers received their increase earlier in the year than support staff did.",
     "The firm hired a large number of customer-support staff during the year, and support staff are paid far less than engineers."], 3,
    "An overall average depends on each group's average and on the share of each group. Both group averages rose, so the mix must have shifted towards the lower-paid group. Heavy hiring of support staff does that. The inflation option is tempting, but the passage is about salaries in rupees, not purchasing power. A one-for-one replacement leaves the mix unchanged and is already reflected in the engineers' 6 percent.", { k: "Resolve the paradox" });

  f("cr-paradox-03", 2, "After automated cameras were installed along a 40 km stretch of a state highway, the average speed of vehicles on the stretch fell and the number of deaths there dropped. The cameras photograph speeding vehicles, and fines are sent to the owners by post. Yet the number of accidents on the stretch recorded in police statistics rose by a quarter in the first year." + P1 + "the rise in recorded accidents?",
    ["Traffic on the stretch was no heavier in the first year after the cameras were installed than in the year before.",
     "Drivers who are fined on the evidence of the cameras often contest the fines, and about a third of the fines issued in the first year were later cancelled on appeal.",
     "Accidents at lower speeds are less likely to be fatal than accidents at higher speeds.",
     "The cameras log every collision in their view, including minor ones that drivers previously settled between themselves without informing the police."], 3,
    "The puzzle is about recorded accidents. If the cameras now capture minor collisions that never used to reach the police, the record grows even if the road is safer. The option about low-speed accidents being less fatal is tempting, but it explains only why deaths fell, not why the count of accidents rose. Unchanged traffic makes the rise harder to explain.", { k: "Resolve the paradox" });

  f("cr-paradox-04", 2, "Tomato growers around Kolar harvested a record crop this season. Tomatoes must be sold within a few days of picking; the growers sell to traders at the Kolar market, who truck the crop to the city. Retail prices of tomatoes in Bengaluru, their main market, were scarcely lower than last season's, and the growers' costs per acre were unchanged. Nevertheless most growers earned much less from tomatoes this season than last." + P2,
    ["Consumers in Bengaluru bought about as many tomatoes this season as last, and paid about as much for each kilogram.",
     "There were far more tomatoes on offer at Kolar than the available trucks could carry to the city, and traders paid growers a fraction of last season's price per crate.",
     "Growers in a neighbouring state, who sell mainly in Chennai and Hyderabad, also harvested a record tomato crop this season.",
     "Many growers had planted a higher-yielding variety this season, the seed of which was supplied at no extra cost by the state."], 1,
    "Growers are paid the price at the local market, not the retail price in the city. If transport limited what reached Bengaluru, city prices would hold while the glut at Kolar pushed the growers' price down sharply. Steady purchases in Bengaluru are tempting and fit the story, but by themselves they do not say why growers earned less. A record crop next door would be expected to push city prices down, which did not happen.", { k: "Resolve the paradox" });

  f("cr-paradox-05", 3, "To protect a large predatory fish in a coastal lagoon in Odisha, the authorities banned its capture. Within four years its numbers had tripled. Fishers had expected their prawn catch to suffer, since the predator is often found with young prawns in its stomach. The prawn catch in the lagoon instead rose steadily over the four years, although fishing effort and water conditions stayed the same." + P1 + "the rise in the prawn catch?",
    ["The predatory fish fetches a higher price in the market than prawns do, and is much sought after by restaurants across the state.",
     "Prawn catches in other lagoons along the coast did not change over the four years.",
     "The predatory fish feeds chiefly on a crab that eats prawn larvae in far greater numbers than the fish itself eats young prawns.",
     "Young prawns are able to hide from predators among the lagoon's seagrass, which covers about a third of its bed and has not shrunk."], 2,
    "More predators and more prey fit together if the predator removes a worse enemy of the prey. If the fish mainly eats a crab that destroys prawn larvae, tripling the fish cuts the crab and lets more prawns survive. The seagrass option is tempting, but it explains at most why the catch did not fall, not why it rose. Unchanged catches elsewhere only show that the cause is local.", { k: "Resolve the paradox" });

  f("cr-paradox-06", 2, "Drivers in the old commercial centre of an Indian city used to spend an average of 10 minutes looking for a parking space. The city then built three multi-storey car parks there, adding 2,000 spaces, with no reduction in street parking. A year later the car parks are seldom more than half full, yet drivers in the centre spend an average of 14 minutes looking for a space." + P2,
    ["The car parks are within a short walk of the main shopping streets, and signs at every entrance to the centre show drivers the way to the nearest one and display the number of spaces that are free in each of the three.",
     "Some shopkeepers in the centre have always left their own vehicles on the street all day.",
     "The streets of the centre are too narrow for two cars to pass where vehicles are parked on both sides, as they have been for many years.",
     "The car parks charge by the hour while street parking is free, and word of the added spaces has drawn many more drivers to the centre, where they first circle looking for a free space on the street."], 3,
    "Two facts need explaining together: empty car parks and longer searches. Free street parking beside paid car parks explains why drivers avoid the car parks, and extra drivers attracted by the new capacity explain why the hunt for street spaces takes longer. Shopkeepers' all-day parking is tempting, but it was just as true before the car parks were built, so it cannot explain a change.", { k: "Resolve the paradox" });

  f("cr-paradox-07", 2, "In March a country's employers added more jobs than in any month for a decade, and almost no one lost a job. The working-age population did not change during the month. The country counts as unemployed only those people who are without a job and are actively looking for one. Yet the number of people counted as unemployed rose in March." + P2,
    ["Many of the jobs added in March were part-time, and paid less per hour than the jobs that had been added in the earlier months of the year.",
     "Most of the jobs added in March went to people who had been unemployed for less than six months, and few went to those out of work for longer.",
     "Encouraged by news of hiring, a large number of people who had earlier stopped looking for work began looking again in March.",
     "The number of people counted as unemployed had fallen in February, and in each of the three months before it."], 2,
    "The definition is the key: a person without a job who is not looking is not counted. When such people resume the search, they enter the count. If more of them returned than found jobs, unemployment rises alongside record hiring. Who got the new jobs is tempting, but every hire of an unemployed person lowers the count, so that option makes the rise harder to explain.", { k: "Resolve the paradox" });

  f("cr-paradox-08", 2, "A journalist studying a rural district found two official figures hard to reconcile. Life expectancy at birth in the district is 61 years. Yet records show that, of the district's residents who reach the age of 20, well over half go on to live beyond 70, and that this has been so for decades. Both figures are drawn from the same register of births and deaths." + P2,
    ["Women in the district live longer, on average, than men do.",
     "A large proportion of the children born in the district die before their fifth birthday.",
     "Life expectancy at birth in the district has risen slowly over the decades.",
     "The district has fewer hospitals and doctors for each thousand residents than the state as a whole has."], 1,
    "Life expectancy at birth is an average over everyone born, including those who die very young. Many deaths in the first years of life pull the average far down even when those who survive childhood commonly live past 70. The option about hospitals is tempting, but it would lower survival at every age and does not explain why adults live long while the average is low.", { k: "Resolve the paradox" });

  f("cr-paradox-09", 3, "A state cut the stamp duty payable when a property sale is registered from 7 percent of the declared sale price to 5 percent. Property prices and the number of properties changing hands were about the same in the following year as in the year before. Yet the state collected more stamp duty in that year than in the year before." + P1 + "the increase in stamp duty collected?",
    ["The state also cut the registration fee, which is charged separately from stamp duty.",
     "Neighbouring states kept their stamp duty at 7 percent, having considered and rejected a similar cut on the ground that they could not afford it.",
     "Most properties sold in the state are flats in its three largest cities, where prices are several times as high as those in the smaller towns.",
     "At the lower rate, far fewer buyers and sellers understated the sale price in the registered documents or left their sales unregistered."], 3,
    "Duty collected is the rate times the declared value of registered sales. With the rate down and true prices and sales steady, the declared and registered base must have grown. A lower rate weakens the motive to under-declare or to avoid registration, which enlarges that base. Neighbouring states' higher duty is tempting, but the number of sales did not change, so no business was drawn in from outside.", { k: "Resolve the paradox" });

  f("cr-paradox-10", 3, "Sediment studies show that by 1500 BCE the river beside an ancient settlement in Sindh had shifted to a course some 40 km away. Yet the settlement's layers from after 1500 BCE contain more bones of river fish than its earlier layers do. The later fish remains consist almost entirely of vertebrae and rib bones, whereas the earlier layers also hold many skull and fin bones." + P1 + "the findings about the later layers?",
    ["Fish vertebrae are denser than fish skull bones and survive burial better in the kind of soil found at the settlement.",
     "The settlement's population declined after the river shifted, and several of its larger houses were abandoned.",
     "After the river shifted, the settlement's people obtained river fish through trade, as dried fish from which the heads and fins had been removed.",
     "The settlement's people ate sheep and goats in both periods, and the bones of these animals are common in every layer."], 2,
    "Two things need explaining: river fish at a place the river had left, and bodies without heads or fins. Traded, dressed fish accounts for both, and trade is not limited by what local fishers could catch. Better survival of vertebrae is tempting, but it would apply to the earlier layers too, where skull bones are plentiful, and it does not explain fish arriving after the river moved.", { k: "Resolve the paradox" });

  f("cr-paradox-11", 3, "Over a year, a country's currency lost 20 percent of its value against the dollar, which made its manufactured goods cheaper for foreign buyers. Its factories had been running well below capacity. Demand in its main export markets held steady. No new trade barriers were raised against its goods. Yet the quantity of manufactured goods the country exported that year was lower than in the year before." + P2,
    ["The country's exports of farm products, such as rice and tea, rose in quantity during the year.",
     "Rival exporting countries' currencies held their value against the dollar over the year, so the goods those countries sell did not become any cheaper for foreign buyers.",
     "Foreign buyers usually sign contracts with the country's manufacturers a few months ahead of delivery.",
     "The country's manufacturers depend on imported components and fuel priced in dollars, and many cut production when these became much costlier in local currency."], 3,
    "Cheaper goods and steady demand should raise exports, so the limit must be on the supply side. A weak currency makes imported inputs dearer; if factories cut output for that reason, there is less to export. Advance contracts are tempting, but a delay explains exports failing to rise for a few months, not falling below the previous year. Stable rival currencies make the fall more puzzling.", { k: "Resolve the paradox" });

  f("cr-paradox-12", 2, "An apple grower in Himachal Pradesh sowed strips of wildflowers between the rows of trees in order to draw more bees into the orchard. The orchard has two varieties of apple, planted in alternate rows. The following spring, counts showed twice as many bees in the orchard as before, and the weather during flowering was favourable. Yet a smaller proportion of the apple blossoms was pollinated than in previous years." + P2,
    ["Apple blossoms must receive pollen from a different variety of apple tree in order to set fruit, so that bees have to carry pollen from one row to the next for pollination to occur at all.",
     "Bees visit the orchard's blossoms even in years when no wildflowers are sown, coming from hives kept in a neighbouring village.",
     "The wildflower strips occupy ground between the rows that had previously been bare, and they were sown at no great cost.",
     "The wildflowers bloomed in the same weeks as the apple trees and offered richer nectar, and most bees in the orchard worked the strips and seldom went up to the blossoms."], 3,
    "More bees in the orchard is not the same as more bees on the blossoms. If the wildflowers competed with the apple trees for the bees' attention during the same weeks, the trees could receive fewer visits than before. The cross-pollination requirement is tempting, but it held in earlier years as well and so cannot explain a decline.", { k: "Resolve the paradox" });

  f("cr-paradox-13", 3, "In surveys, shoppers at two supermarket chains in Pune overwhelmingly name low prices as their main reason for choosing where to shop. One chain, Chain X, then cut prices on about 4,000 of its 6,000 products so that a typical full basket cost 5 percent less than at its rival, and advertised the fact widely. A year later, shoppers still believed the rival to be the cheaper chain, and Chain X had gained no customers." + P2,
    ["The rival chain has more stores in Pune than Chain X has, and most of them are nearer to large residential areas.",
     "Chain X's profits fell in the year after it cut its prices, and it has since restored the old prices on about 500 of the 4,000 products, though its basket remains cheaper than the rival's.",
     "Shoppers judge how cheap a store is from a few dozen staples that they buy every week, such as milk, atta and onions, and the rival kept its prices on these lower than Chain X's.",
     "Some shoppers tell survey interviewers what they think the interviewers want to hear, and not what actually guides their choices."], 2,
    "The puzzle is that price-sensitive shoppers did not notice a real price advantage. If they judge by a handful of staples and the rival stayed cheaper on those, their belief and their loyalty both follow, even though the full basket was cheaper at Chain X. More stores is tempting as a reason to stay with the rival, but it does not explain why shoppers thought the rival cheaper. Doubting the surveys does not explain that belief either.", { k: "Resolve the paradox" });

  f("cr-paradox-14", 3, "Coaches at a cricket academy keep a record of every net session. The records show that when a trainee bats unusually well and is praised, the next session is usually worse, and when a trainee bats unusually badly and is scolded, the next session is usually better. Yet in controlled comparisons at the same academy, groups of trainees who were regularly praised improved faster over a season than groups who were regularly scolded." + P2,
    ["Trainees who are scolded after a bad session try harder in their next session than trainees who are praised after a good one, who tend to relax and bat with less concentration.",
     "The coaches praise trainees more often than they scold them, and most trainees say they find the coaches fair.",
     "The controlled comparisons involved fewer trainees than the coaches' records cover.",
     "A session far better or far worse than a trainee's usual standard owes much to chance, and is likely to be followed by a more ordinary session whatever the coach says."], 3,
    "Praise follows only unusually good sessions and scolding only unusually bad ones. Extreme sessions are partly luck, so the next one drifts back towards normal in either case. That produces the pattern in the records without scolding helping at all, and leaves the season-long result intact. The option that scolded trainees try harder would explain the records but would clash with the controlled comparisons, so it does not reconcile the two.", { k: "Resolve the paradox" });

  f("cr-paradox-15", 2, "An insurer's records for a metropolitan region show that cars fitted with an anti-theft tracking device are reported stolen more often, per thousand cars, than cars without one. A sticker on the windscreen announces the device. Yet police tests confirm that thieves avoid a car when they know that it carries such a device, and stolen cars that carry one are recovered far more often than others." + P2,
    ["The insurer gives a discount on the premium for cars fitted with the device, and it has done so in every one of the past several years.",
     "Owners fit the device mainly to the models that thieves most favour and in the neighbourhoods where car theft is most common.",
     "Most cars in the region are not fitted with the device, which costs about ₹15,000 to buy and install and a further sum each year to keep active.",
     "The device has become cheaper over the past five years, and several makers now offer it."], 1,
    "The device can deter theft and still be found on the cars stolen most often, if it is fitted mostly to cars that were at high risk to begin with. Those cars would be stolen even more often without it. That most cars lack the device is tempting, but the figures are per thousand cars, so the sizes of the two groups do not matter.", { k: "Resolve the paradox" });

  /* ---------------- Flaw ---------------- */
  var F1 = "\n\nThe argument is most vulnerable to the criticism that it";

  f("cr-flaw-01", 2, "Records of a Bengaluru startup incubator show that every company it has housed that went on to make a profit was led by a founder with at least five years' experience in the company's industry. Ms Rao, whose logistics company has just joined the incubator, worked in the logistics industry for ten years before founding it. The incubator's director concludes that her company will go on to make a profit." + "\n\nThe director's reasoning is most vulnerable to the criticism that it",
    ["draws a general conclusion from a single case",
     "assumes that experience gained in one industry is useful in another",
     "treats a feature shared by all the successful companies as though it guaranteed success",
     "relies on records that may not be representative of startups that are housed outside the incubator"], 2,
    "The records show that experience was present in every success, which makes it at most a necessary condition. The director uses it as a sufficient one. Many experienced founders in the incubator may have failed. The option about startups outside the incubator is tempting, but Ms Rao's company is inside it, so representativeness is not the problem. The reasoning goes from many cases to one, not from one to many.", { k: "Flaw" });

  f("cr-flaw-02", 2, "A road-safety group analysed 2,000 two-wheeler accidents in Nagpur and found that 70 percent of them occurred within 5 km of the rider's home. The accidents were taken from a full year of police records covering every part of the city. It concludes that Nagpur's riders are less careful on familiar roads, and that for them riding close to home is more dangerous, kilometre for kilometre, than riding farther away." + F1,
    ["assumes that accidents close to home are more serious than accidents farther away",
     "relies on a number of accidents that is too small to support any conclusion at all about the behaviour of the city's riders",
     "overlooks the possibility that some of the riders were not at fault in their accidents",
     "fails to consider what proportion of all two-wheeler riding in Nagpur takes place within 5 km of the rider's home"], 3,
    "Danger per kilometre is accidents divided by kilometres ridden. The group has only the numerator. If 85 percent of all riding is done within 5 km of home, then 70 percent of accidents there means riding near home is the safer kind. The sample-size option is tempting as a stock objection, but 2,000 accidents is ample; the missing figure is exposure.", { k: "Flaw" });

  f("cr-flaw-03", 3, "A business historian studied the 40 Indian family firms that have been in continuous operation for more than a hundred years. They range from textile mills to publishers. Every one of them, she found, had kept its borrowing low throughout its history. She concludes that a policy of low borrowing is what enables a family firm to last for a century." + F1,
    ["infers from the fact that the firms have lasted that they have also been highly profitable throughout",
     "does not examine whether family firms that failed to last had also kept their borrowing low",
     "takes for granted that what is true of family firms is true of firms of other kinds",
     "overlooks the possibility that some of the 40 firms borrowed heavily in years for which records are missing"], 1,
    "The historian looked only at survivors. A trait common to all survivors explains survival only if it is less common among firms that died. If most failed family firms also borrowed little, low borrowing distinguishes nothing. The missing-records option is tempting, but it disputes the evidence itself; even with perfect records the reasoning would have the same gap.", { k: "Flaw" });

  f("cr-flaw-04", 1, "Last year consumer prices in the country rose by 7 percent. The government has announced that the rate of inflation this year is 5 percent. The announcement was carried on the front pages of most newspapers. A spokesperson for a consumers' association welcomed the figure, saying that households can now expect to pay less for their monthly purchases than they did a year ago." + "\n\nThe spokesperson's reasoning is flawed because it",
    ["assumes that all households buy the same goods",
     "relies on a figure supplied by a source with an interest in the matter",
     "mistakes a slower rise in prices for a fall in prices",
     "ignores the possibility that household incomes rose by less than 5 percent"], 2,
    "Inflation of 5 percent means prices are 5 percent higher than a year ago. The rate fell; the price level rose. The spokesperson confuses the two. Distrust of a government figure is tempting, but even if the figure is exactly right the conclusion does not follow from it.", { k: "Flaw" });

  f("cr-flaw-05", 2, "A consultancy surveyed 300 team managers at IT firms and rated each on how much decision-making the manager hands over to team members. The teams were of similar size and did similar work. The managers who delegate the most lead the teams with the best record of meeting deadlines. The consultancy advises all managers to delegate more, on the ground that doing so will improve their teams' performance." + F1,
    ["assumes that meeting deadlines is the only thing that managers want from their teams",
     "bases a conclusion about what individual managers should do on evidence about how their teams as a whole have performed",
     "fails to specify how much delegation would be too much for a team to handle",
     "overlooks the possibility that managers hand over more decisions precisely when their teams are already performing well"], 3,
    "The survey shows that delegation and performance go together. The advice assumes that delegation produces performance. The link may run the other way: a manager trusts a team that already delivers and so delegates more. In that case delegating to a weak team would not help. The deadline option is tempting, but the argument uses deadlines as a measure and need not treat them as the only goal.", { k: "Flaw" });

  f("cr-flaw-06", 3, "A state minister has declared a forty-year-old dam structurally sound, citing a report by a panel of engineers. The report itself has not been made public. An opposition legislator responds that all the engineers on the panel are employees of the minister's own department and could hardly be expected to contradict him. The dam, the legislator concludes, is therefore unsafe and must be emptied at once." + "\n\nThe legislator's reasoning is most vulnerable to the criticism that it",
    ["attacks the minister's character and motives instead of addressing the claim he has made",
     "treats a reason for doubting the support offered for a claim as if it were proof that the claim is false",
     "assumes that engineers who are employed by the minister's department lack the technical skill needed to assess a dam",
     "appeals to the opinion of experts on a matter that lies outside their field of expertise"], 1,
    "The legislator gives a fair reason to discount the report: its authors are not independent. That leaves the dam's condition unknown. The legislator jumps from 'not shown to be safe' to 'unsafe'. The character-attack option is tempting, but the legislator says nothing about the minister's character, and questioning a panel's independence is a legitimate point about evidence. The fault lies in the leap that follows.", { k: "Flaw" });

  f("cr-flaw-07", 3, "A widely used pill lowers the chance that a person at high risk will have a heart attack over ten years from 20 percent to 18 percent. It also raises that person's chance of a serious internal bleed over the same period from 1 in 1,000 to 2 in 1,000. A health columnist writes that since the pill doubles the risk of bleeding while cutting the risk of heart attack by only a tenth, it does such patients more harm than good." + "\n\nThe columnist's reasoning is most vulnerable to the criticism that it",
    ["overlooks the possibility that some patients will suffer both a heart attack and a serious internal bleed",
     "draws a conclusion about all patients who take the pill from evidence about patients at high risk of a heart attack",
     "compares proportional changes in two risks without regard to how large each risk is to begin with",
     "relies on figures that cover a period of only ten years"], 2,
    "Among 1,000 such patients the pill prevents 20 heart attacks and causes 1 extra bleed. 'Doubles' against 'a tenth' sounds decisive only because the base rates are ignored: doubling a tiny risk adds little, and a tenth off a large risk removes a lot. The option about all patients is tempting, but the columnist's conclusion is expressly about 'such patients', the high-risk group.", { k: "Flaw" });

  f("cr-flaw-08", 3, "Critics say that the proposed toll on a city's northern bridge will reduce the number of vehicles crossing it. The city engineer rejects this. He points out that after a similar toll was introduced on the southern bridge five years ago, traffic there did not fall: more vehicles cross the southern bridge each day now than before the toll began. A toll, he concludes, will not reduce traffic on the northern bridge." + "\n\nThe engineer's reasoning is most vulnerable to the criticism that it",
    ["assumes that the two bridges carry the same number of vehicles each day and serve similar parts of the growing city",
     "fails to consider how much traffic on the southern bridge would have grown over the five years had there been no toll",
     "takes for granted that the critics have a financial interest in opposing the toll",
     "confuses the number of vehicles crossing a bridge with the number of people crossing it"], 1,
    "The engineer compares traffic now with traffic five years ago. The right comparison is traffic now with what it would have been without the toll. In a growing city, traffic might have risen 40 percent untolled and only 10 percent tolled, in which case the toll did reduce it. The option about equal traffic is tempting, but the analogy does not need the bridges to be the same size.", { k: "Flaw" });

  f("cr-flaw-09", 3, "A city's metro spends an average of ₹40 on each passenger journey when all its costs are divided among its riders, and it collects an average fare of ₹30. It runs the same number of trains each day whatever the number of riders, and most trains have empty seats. A council member argues that every additional passenger therefore adds ₹10 to the metro's losses, and that the council should drop its campaign to attract more riders." + "\n\nThe council member's argument is most vulnerable to the criticism that it",
    ["ignores the benefits that the metro brings to people who never ride it, such as less crowded roads",
     "assumes that the average fare cannot be raised above ₹30",
     "confuses the number of journeys made with the number of different passengers who make them",
     "treats the average cost of a journey as the extra cost of carrying one more passenger"], 3,
    "The ₹40 is total cost divided by riders. Track, trains, staff and stations cost much the same whether a coach carries 100 people or 150. The extra cost of one more rider may be close to zero, so each new rider could cut the loss by nearly ₹30. Benefits to non-riders are tempting, but the argument is about the metro's losses, and on that ground alone it fails.", { k: "Flaw" });

  f("cr-flaw-10", 3, "An investment newsletter urges its readers to sell their shares now on the advice of a market analyst. The analyst has published a commentary on the market every month for more than twenty years. It notes that the analyst warned of a sharp fall in share prices shortly before each of the four sharp falls of the past twenty years, and argues that his present warning of a sharp fall should therefore be trusted." + "\n\nThe newsletter's argument is most vulnerable to the criticism that it",
    ["assumes that share prices fall for the same reasons each time",
     "does not consider how often the analyst has warned of a sharp fall that did not follow",
     "draws a conclusion about what will happen in the future from events that happened in the past",
     "fails to explain what caused each of the four sharp falls in share prices of the past twenty years"], 1,
    "Catching all four falls is impressive only if the analyst's warnings are rare. Someone who warns of a fall every few months will have warned before every fall and will also have been wrong dozens of times. The argument counts the hits and never asks about the false alarms. Reasoning from the past to the future is tempting as a criticism, but all forecasting does that; it is not what is wrong here.", { k: "Flaw" });

  f("cr-flaw-11", 2, "A company has spent ₹200 crore building a plant to make a component whose market price has since halved. The plant has no other use and could be sold only as scrap. Completing the plant will take a further ₹50 crore. At a board meeting, the finance director argues that the plant must be completed, because stopping now would mean that the ₹200 crore already spent had been thrown away." + "\n\nThe finance director's argument is most vulnerable to the criticism that it",
    ["assumes that the market price of the component will go on falling in the years after the plant is completed",
     "fails to say how the further ₹50 crore would be raised, or what rate of interest the company would pay on it",
     "treats money that cannot be recovered whatever is decided as a reason for spending more, without asking whether the plant's future earnings will exceed ₹50 crore",
     "takes for granted that the plant can be completed for ₹50 crore, although the first estimate of its cost may have been too low"], 2,
    "The ₹200 crore is gone whether the plant is finished or not, so it cannot favour either choice. The only live question is whether spending ₹50 crore more will bring back more than ₹50 crore, and with the price halved that is open. The option about the ₹50 crore estimate is tempting, but it questions a stated fact; the flaw would remain even if the estimate were exact.", { k: "Flaw" });

  f("cr-flaw-12", 2, "In 2018, forest staff counted 40 tigers in a reserve by searching for pugmarks along fixed trails. In 2023 the reserve switched to automatic cameras placed throughout the forest, which identify each tiger by its stripe pattern, and counted 55. The reserve's boundaries did not change in that time. The reserve's director announced that its tiger population had grown by more than a third in five years." + "\n\nThe director's reasoning is most vulnerable to the criticism that it",
    ["assumes that no tigers died or left the reserve between 2018 and 2023",
     "overlooks the possibility that the two methods differ in how many of the tigers present they detect",
     "draws a conclusion about the growth of tiger populations in general from the count of tigers in a single reserve",
     "fails to consider that some tigers counted in 2023 were born after 2018"], 1,
    "Two counts made by different methods are compared as if they were the same measurement. Cameras across the whole forest may find tigers that a search along fixed trails misses. The rise from 40 to 55 could be wholly or partly a rise in detection. Tigers born after 2018 are tempting to mention, but births are simply part of population growth and support the director.", { k: "Flaw" });

  f("cr-flaw-13", 3, "Careful studies have established that growing up using two languages every day improves children's ability to sustain attention. The children studied heard and spoke both languages at home and in their neighbourhoods from infancy. Citing these studies, a school principal in Indore announces that the school's new programme, in which pupils will study French for two periods a week, will improve their powers of attention." + "\n\nThe principal's reasoning is most vulnerable to the criticism that it",
    ["infers that because two things have been found to occur together in the same children, one of them must be the cause of the other",
     "assumes that sustained attention is the most important skill for pupils to acquire",
     "takes a benefit found in children who use two languages daily to follow from a far more limited exposure to a second language",
     "fails to consider that French may be harder for the pupils to learn than other languages that the school could have chosen, such as a second Indian language"], 2,
    "The studies concern children who live in two languages every day. Two periods of French a week is a different thing. The principal stretches the finding to a case it does not cover. The cause-and-correlation option is tempting, but the passage says the studies established that daily use of two languages improves attention, so causation in the original setting is given.", { k: "Flaw" });

  f("cr-flaw-14", 3, "Each year a city magazine names the ten restaurants whose food its anonymous reviewers rated highest that year. The reviewers visit each restaurant once a year. An analyst notes that in each of the past eight years, most of the ten restaurants named received lower ratings from the reviewers in the following year. He concludes that the publicity of being named makes restaurants complacent about their cooking." + "\n\nThe analyst's reasoning is most vulnerable to the criticism that it",
    ["assumes that the reviewers know, when they visit a restaurant, whether it was among those named the year before",
     "overlooks the possibility that a restaurant rated among the highest in one year owes its rating partly to chance, and would be likely to score lower the next year in any case",
     "fails to consider that some restaurants are named in more than one year, and a few in most years",
     "draws a conclusion about restaurants from the opinions of a small number of reviewers, whose tastes may differ from those of most diners"], 1,
    "A top-ten list picks out the best scores of the year. A score is partly quality and partly luck: a good night, a generous reviewer. The lucky part does not repeat, so most top scorers drop the next year without any change in effort. The analyst invents a cause for what selection alone predicts. The small-panel option is tempting, but it questions the ratings in general, not the reason they fall after a restaurant is named.", { k: "Flaw" });

  fc("cr-flaw-15", 2, "A town's property-tax revenue has fallen for three years, although the tax rate has not changed. The mayor reasons as follows: revenue falls either because the tax rate is too low or because the tax office fails to collect what is due. An audit has just shown that the office collects 98 percent of what is due. So the rate is too low, and it must be raised." + "\n\nThe mayor's reasoning is most vulnerable to the criticism that it",
    ["assumes that the audit was carried out by the tax office itself and not by an independent auditor",
     "confuses the amount of property tax that is due with the amount that is actually collected",
     "takes for granted that the town's residents can afford to pay property tax at a higher rate than the one they have been paying for the past three years",
     "fails to consider that revenue may have fallen for a reason other than the two mentioned, such as a fall in the assessed value of the town's property"], 3,
    "The argument eliminates one of two causes and accepts the other, which works only if the two are the only possibilities. Revenue is rate times assessed value times the share collected. With the rate fixed and collection at 98 percent, a shrinking assessed value is the obvious third candidate. Whether residents can afford more is tempting, but it concerns the effect of raising the rate, not the reasoning that led to it.", { k: "Flaw" });

  /* ---------------- Boldface roles ---------------- */
  var B1 = "\n\nIn the argument above, the two portions in square brackets, marked 1 and 2, play which of the following roles?";

  f("cr-bold-01", 3, "Economists have long held that [1: a higher minimum wage reduces employment among the least skilled workers]. A recent study of border districts in two states appears to challenge this view: after one state raised its minimum wage, the number of people employed in its border districts did not fall relative to the adjoining districts across the border. But the study is not decisive. [2: Employers in the affected districts cut the weekly hours of their staff substantially], so the total amount of paid work available to the least skilled did decline." + B1,
    ["The first is a view that the argument opposes; the second is evidence against that view.",
     "The first is the main conclusion of the argument; the second is a consideration that the argument weighs against that conclusion.",
     "The first is a view that the argument defends; the second is a finding of the recent study that is said to challenge that view.",
     "The first is a view that the argument defends; the second is evidence offered to show that a challenge to that view fails."], 3,
    "The argument's own conclusion is that the study is not decisive, which protects the long-held view from the study's challenge. So the first is the view being defended. The second is the fact used to defuse the challenge: jobs held, but hours fell. The option that calls the second a finding that challenges the view is tempting because the study is a challenge, but the cut in hours is used against the study, not for it.", { k: "Boldface roles" });

  f("cr-bold-02", 2, "Pune's transport authority plans to buy 500 electric buses. [1: An electric bus costs twice as much to buy as a diesel bus], and critics conclude that the plan will strain the authority's finances. This conclusion is mistaken. Over a twelve-year life, [2: an electric bus costs so much less to fuel and maintain that its total cost is lower than a diesel bus's]. The plan will therefore ease, not strain, the authority's finances in the long run." + B1,
    ["The first is a claim that the argument disputes as factually mistaken; the second is the main conclusion that the argument draws.",
     "The first is a fact that critics cite in support of a conclusion the argument rejects; the second is a consideration that the argument offers in support of its own conclusion.",
     "The first is evidence that the argument offers in support of its main conclusion; the second is that main conclusion.",
     "The first is a fact that critics cite in support of their conclusion; the second is a conclusion drawn by those critics."], 1,
    "The argument does not deny that electric buses cost more to buy; it denies what critics infer from that. So the first is a fact used by the other side. The second is the argument's reason for its own conclusion, which comes in the last sentence. Calling the second the main conclusion is tempting, but it is the support for 'the plan will ease the authority's finances', not that statement itself.", { k: "Boldface roles" });

  f("cr-bold-03", 3, "Archaeologists excavating a mound in Haryana found that its upper levels contain far fewer cattle bones than its lower levels. Some have concluded that [1: the later inhabitants kept fewer cattle]. However, the upper levels also contain many bone tools and a workshop for making them, and [2: bone that has been worked into tools seldom survives in recognisable form]. It is therefore likely that the later inhabitants kept as many cattle as before but used the bones differently." + B1,
    ["The first is an explanation that the argument endorses; the second is evidence for that explanation.",
     "The first is a finding that the argument seeks to explain; the second is the explanation that the argument favours.",
     "The first is an explanation that the argument calls into question; the second is a consideration that supports an alternative explanation.",
     "The first is an explanation that the argument calls into question; the second is the alternative explanation that the argument puts forward."], 2,
    "The finding is fewer cattle bones. The first bracket is one explanation of it, which the argument resists. The second is a general fact that makes a different explanation plausible; that explanation itself is stated in the final sentence. The last option is tempting because it gets the first role right, but the second bracket is support for the alternative, not the alternative itself.", { k: "Boldface roles" });

  f("cr-bold-04", 3, "A drug company's shares fell when it announced that its new diabetes drug had failed to outperform an existing drug in a trial. Analysts who recommend selling the shares argue that [1: the company has no other product close to approval]. That is true, yet selling would be unwise. The company holds patents on a drug-delivery technology that three larger firms have applied to license, and [2: income from such licences is likely to exceed what the failed drug would have earned]." + B1,
    ["The first is a claim that the argument shows to be false; the second is evidence offered against that claim.",
     "The first is a consideration that the argument accepts as true but regards as insufficient to justify a recommendation; the second is the main conclusion of the argument.",
     "The first is the main conclusion of the analysts whom the argument opposes, which the argument goes on to reject as false; the second is a claim offered in support of the argument's own position.",
     "The first is a consideration that the argument accepts as true but regards as insufficient to justify a recommendation; the second is a claim offered in support of the argument's own position."], 3,
    "'That is true, yet selling would be unwise' fixes both roles. The first is conceded as fact but denied its force as a reason to sell. The main conclusion is that selling would be unwise, and the second is a reason for it. The option calling the second the main conclusion is tempting, but the forecast about licence income is why selling is unwise, not the verdict itself. The analysts' conclusion is 'sell', not the first bracket.", { k: "Boldface roles" });

  f("cr-bold-05", 2, "Delhi's planners expected that [1: opening the new ring road would reduce traffic on the inner arterial roads]. Counts taken a year after the opening show that traffic on the arterial roads is as heavy as ever. The planners' expectation was reasonable, though: [2: the counts also show that 40,000 vehicles a day that formerly used the arterial roads now use the ring road]. The arterial roads have filled up again only because the space freed on them drew in trips that people had previously not made." + B1,
    ["The first is an expectation that the argument holds to have been unreasonable from the outset; the second is evidence of its unreasonableness.",
     "The first is an expectation that the argument defends as reasonable although it was not borne out; the second is a finding showing that it was not borne out.",
     "The first is an expectation that the argument defends as reasonable although it was not borne out; the second is evidence offered in that defence.",
     "The first is the main conclusion of the argument; the second is an objection to that conclusion."], 2,
    "The argument concedes that arterial traffic did not fall and then says the expectation was reasonable all the same. The second bracket is why: the ring road did take 40,000 vehicles off the arterial roads. The tempting option gets the first role right but misplaces the second. The finding that the expectation failed is the unbracketed sentence about traffic being as heavy as ever.", { k: "Boldface roles" });

  /* ---------------- Complete the passage ---------------- */
  var C1 = "\n\nWhich of the following most logically completes the passage?";

  f("cr-complete-01", 2, "Publishers once feared that free public libraries would reduce the sale of books. Yet data from several Indian cities show that the number of books bought per resident is highest in the neighbourhoods that have a well-stocked public library. The pattern holds among neighbourhoods with similar household incomes. This does not show that libraries increase book sales, however, since __________." + C1,
    ["people who borrow a book from a library and enjoy it often go on to buy other books by the same author, or copies of the same book to give as gifts",
     "libraries tend to be set up, and kept well stocked, in neighbourhoods whose residents were already keen readers and buyers of books",
     "libraries themselves buy many copies of popular books, and replace them as they wear out",
     "online booksellers now deliver to every neighbourhood in these cities, usually within two days"], 1,
    "The blank must give a reason why the pattern does not prove that libraries cause sales. If libraries are placed where book lovers already live, the same residents account for both the library and the buying. The option about borrowers buying other books by the author is tempting because it is plausible, but it would explain how libraries increase sales, which is the opposite of what the blank needs.", { k: "Complete the passage" });

  f("cr-complete-02", 3, "A health insurer plans to cut premiums by 15 percent for members whose fitness trackers record at least 8,000 steps a day, reasoning that active people make fewer claims and that the discount will lead members to become more active. About a third of its members already own a tracker. The discount may nevertheless leave the insurer worse off, because __________." + C1,
    ["some members, particularly older ones, will find it difficult to walk 8,000 steps every day",
     "active people occasionally make claims for injuries, such as sprains and fractures, suffered during exercise",
     "most of the members who qualify are likely to be those who were already active, who will pay less while claiming no less than before",
     "fitness trackers do not record activities such as swimming and cycling as steps, so that some very active members would fail to qualify for the discount"], 2,
    "The plan pays for itself only through members who change their behaviour. Members who already walk 8,000 steps collect the discount and change nothing, so the insurer loses premium with no fall in claims. That is the reason the blank needs. Difficulty in reaching 8,000 steps is tempting, but members who fail to qualify cost the insurer nothing; at worst the plan would then have no effect.", { k: "Complete the passage" });

  f("cr-complete-03", 3, "A state awards each road-building contract to the lowest bidder. Every bidder must estimate the cost of the work in advance, and even competent contractors' estimates for the same job differ widely, some too high and some too low. Since the lowest bid usually comes from the contractor whose estimate was lowest, it follows that, unless bidders allow for this in advance, __________." + C1,
    ["the state will end up paying considerably more for its roads than the work on them is actually worth to the public",
     "the contractor that wins is, more often than not, one that has underestimated what the work will cost",
     "the contractor that wins will, more often than not, be the one that is able to do the work most efficiently",
     "fewer contractors will come forward to bid for each successive contract"], 1,
    "If estimates scatter around the true cost, the lowest of them is more likely than not below it. Awarding to the lowest bid therefore selects for optimistic error. The 'most efficient contractor' option is tempting because that is what lowest-bid tendering is meant to find, but the passage says even competent contractors' estimates differ widely, so a low bid signals a low estimate more than low cost.", { k: "Complete the passage" });

  f("cr-complete-04", 3, "A state gives a cash award each year to the schools whose average board-examination score rose the most over the previous year. Schools with fewer than 40 examinees dominate the list of winners. They also dominate the list of schools whose average fell the most. The likeliest reason is not that small schools are run more erratically than large ones, but that __________." + C1,
    ["small schools are able to give each pupil more individual attention than large schools can",
     "small schools are more often located in rural areas, where fewer pupils take private tuition",
     "large schools have more teachers for each subject than small schools do, and can more easily cover for a teacher who is absent for part of the year",
     "the average of a small group of pupils is swayed far more by a few unusually strong or weak pupils than the average of a large group is"], 3,
    "The blank must explain why small schools sit at both extremes. An average over 30 pupils swings widely from one batch to the next purely by chance, while an average over 400 hardly moves. That puts small schools at the top and bottom of any list of changes. Individual attention is tempting, but it could explain only the rises, not the falls.", { k: "Complete the passage" });

  f("cr-complete-05", 2, "To clean the air in its cities, a state has sharply raised the registration tax on new diesel cars. Buyers are expected to switch to petrol and electric cars at once. New cars make up about a twentieth of the cars on the state's roads in any year. Even so, pollution from diesel cars in the state's cities will fall only slowly over the coming years, because __________." + C1,
    ["petrol cars also emit some pollutants, though less soot than diesel cars do",
     "diesel is cheaper per litre than petrol in the state, and a diesel car travels farther on a litre than a petrol car does",
     "the diesel cars already on the roads, which the tax does not touch, remain in use for fifteen years or more",
     "the revenue from the tax will be spent on public transport, which itself runs largely on diesel in the state's cities"], 2,
    "The tax acts only on new purchases. Diesel pollution comes from the whole fleet, and the fleet changes only as old cars are scrapped. So the fall is slow even if no new diesel car is ever sold. That petrol cars also pollute is tempting, but the sentence is about pollution from diesel cars specifically.", { k: "Complete the passage" });

  /* ---------------- Method of reasoning ---------------- */
  fc("cr-method-01", 3, "Ministry official: The new entrance examination is fair to candidates from every district. The proof is that the pass rate was almost exactly the same in all 30 districts.\n\nCritic: By that standard, an examination that failed every candidate would be perfectly fair, and so would one that passed candidates by lottery. Equal pass rates cannot, then, be what makes an examination fair." + "\n\nThe critic responds to the official by",
    ["proposing a different definition of fairness and then showing that the new examination fails to meet that definition",
     "questioning the accuracy of the pass rates that the official cites",
     "showing that the official's standard, if accepted, would count as fair some cases that are plainly not fair",
     "suggesting that the official has a personal interest in defending the examination and so cannot be relied on to judge it"], 2,
    "The critic accepts the figures and tests the official's standard on other cases. Since the standard would approve an examination that fails everyone or selects by lottery, it cannot be the right test. That is a refutation by absurd consequence. The option about a different definition is tempting, but the critic offers no definition of fairness; the reply only shows that the official's test is inadequate.", { k: "Method of reasoning" });

  f("cr-method-02", 3, "It is often said that a certain Deccan fort fell in 1687 because a traitor opened its gates. The only source for this story is a chronicle written sixty years later for the descendants of the defeated ruler, who had every reason to prefer a tale of treachery to one of military failure. Dispatches written during the siege by officers on both sides describe the walls being breached by mining. The story of the traitor should be set aside." + "\n\nThe argument proceeds by",
    ["arguing that because a source was written for patrons with an interest in the matter, the opposite of what it reports must be what actually happened during the siege of the fort in 1687",
     "casting doubt on a source by pointing to its distance from the events and its interest in the matter, and setting against it earlier sources from opposed sides that agree",
     "appealing to the view held by the majority of present-day historians who have written about the siege",
     "showing that the event the source describes could not physically have occurred, given how the fort was built"], 1,
    "The argument gives two reasons to distrust the chronicle, its late date and its patrons' interest, and then relies on independent evidence: accounts from the time, by enemies who nevertheless agree. The first option is tempting because the argument does point to bias, but it does not reason from bias alone to falsity. Its conclusion rests on the positive testimony of the dispatches.", { k: "Method of reasoning" });

  f("cr-method-03", 3, "Dr Iyer: Testing every newborn for condition K would be a waste of money. Only one baby in 20,000 has it.\n\nDr Sen: By that reasoning we should stop testing newborns for thyroid deficiency, which is scarcely more common, and nobody proposes that. What matters is that condition K, like thyroid deficiency, does permanent damage unless it is treated in the first weeks of life, and that the treatment is cheap." + "\n\nDr Sen responds to Dr Iyer by",
    ["disputing the figure that Dr Iyer gives for how common condition K is among newborns",
     "arguing that the rarer a condition is among newborns, the more important it becomes to test every newborn for it, since doctors are less likely to recognise it",
     "showing that condition K is in fact more common among newborns than thyroid deficiency is",
     "pointing to an accepted practice that Dr Iyer's reasoning would also rule out, and naming the considerations that she takes to be the relevant ones"], 3,
    "Dr Sen leaves the one-in-20,000 figure alone. She shows that rarity, used as Dr Iyer uses it, would condemn a test everyone accepts, and then says what should decide the question: irreversible harm and cheap treatment. The option about rarer conditions is tempting, but she does not claim that rarity favours testing, only that rarity alone does not settle it.", { k: "Method of reasoning" });

  f("cr-method-04", 2, "The trees along a canal near Nashik lost their leaves and began to die within a single fortnight. Disease is an unlikely cause, since several unrelated species were affected in the same way. Drought is unlikely too: the soil beside the canal stayed moist, and trees farther from the canal, in drier soil, were unharmed. Farms across the canal, however, sprayed a herbicide during a week of strong winds just before the first symptoms appeared. Herbicide carried by the wind is therefore the probable cause." + "\n\nThe argument proceeds by",
    ["inferring that one event caused another solely from the fact that it came before the other",
     "generalising from a few trees to all the trees in the region",
     "setting out the possible explanations and giving reasons to reject all but one",
     "arguing from the similarity between this case and an earlier one in which the cause was known"], 2,
    "Three explanations are considered. Two are rejected with stated reasons, and the third is accepted with supporting circumstances. That is reasoning by elimination. The timing option is tempting because the argument does mention that spraying came first, but timing is not its sole ground; the conclusion rests mainly on ruling out the rivals.", { k: "Method of reasoning" });

  f("cr-method-05", 2, "Ravi: Sales of our premium atta fell after we raised its price. That shows our customers are highly sensitive to price, so we should bring the price back down.\n\nAnita: Look at the figures. We raised the price by 10 percent and sold 4 percent fewer packs, so our revenue from the atta went up. If the figures show anything, it is that our customers are not very sensitive to price." + "\n\nAnita responds to Ravi by",
    ["challenging the accuracy of the sales figures on which Ravi relies for his conclusion",
     "introducing a consideration that has nothing to do with the price increase or the fall in sales that Ravi mentions",
     "showing that Ravi's conclusion contradicts one of the premises from which he draws it",
     "accepting the fact that Ravi cites but arguing that, examined more closely, it supports a conclusion opposed to his"], 3,
    "Anita agrees that sales fell. She adds the sizes of the two changes and shows that a 4 percent fall after a 10 percent rise indicates low sensitivity, the reverse of Ravi's reading. The self-contradiction option is tempting, but Ravi's premise and conclusion are consistent with each other; what Anita shows is that the premise, once quantified, points the other way.", { k: "Method of reasoning" });

})();
