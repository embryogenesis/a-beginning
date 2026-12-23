// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Difficult experiences and figures at every stage of the journey, from
// docs/DIFFICULT-EXPERIENCES.md section 1 (before conception to the first
// hour and after). `name` is the heading, `what` is the entry's "What it is"
// paragraph (events and figures, as biology and obstetrics). The docs are the
// origin; the display wording has been edited for viewers (planning-document
// references and editorial notes removed, citation trail moved to `source`).
// Shown only as text, never drawn.
//
// Fields: id; stage (the heading a scene groups its list by); name; what;
// reading (optional: what some writers of prenatal psychology say, with whose
// reading it is, shown apart from `what` and never as a fact about the
// child); chapters (the journey chapters 0-13 where it belongs: a scene asks
// hardForChapter(n)); kind ("event" = main line, "reading" = exists only as a
// school's reading); lineage (true when the whole entry is a school's
// reading); source (locators, only here, as "corpus note N §M").
// Wording that blames a parent, or derives an adult trait or illness from an
// event, is left out; so are the doc's "what helps" notes beyond one line.

export const HARD = [
 {
  "id": "hard.pre.unwished",
  "stage": "Before conception: the parents and what came before",
  "name": "the absence of a wish; the parents' motives",
  "what": "A child conceived without being wished for, or into parents' conflict. Evertz cites a WHO estimate of 41% unintended pregnancies worldwide and a German study (BZgA 2016) of 33.7% \"unintended, ambiguous or 'intended, but later'.\" Both are cited at second hand and have not been checked.",
  "chapters": [0],
  "kind": "event",
  "source": "corpus note 06"
 },
 {
  "id": "hard.pre.ancestral-trauma",
  "stage": "Before conception: the parents and what came before",
  "name": "the parents' and grandparents' unhealed wounds",
  "what": "The family history the parents bring: war, flight, hunger, earlier losses. We have no figure for this. What has been measured is narrower: epigenetic studies cited by Menzam-Sills (Dutch famine, Holocaust survivors' offspring, grandpaternal smoking) concern health outcomes, \"not memories.\"",
  "chapters": [0],
  "kind": "reading",
  "lineage": true,
  "source": "corpus note 04"
 },
 {
  "id": "hard.pre.previous-loss",
  "stage": "Before conception: the parents and what came before",
  "name": "the \"haunted womb\": a loss before this child",
  "what": "A pregnancy that follows an earlier loss. We have no figure for this as such. After three or more unexplained miscarriages, three clinics followed women into the next pregnancy: with weekly visits to the same small team, scans and support (in one clinic also scans they could watch and a room to come to on the hard days), 74 to 86% did not miscarry again, and in two clinics 86% had a live birth; without such care, 33 to 49% (Stray-Pedersen 1984, Liddell 1991, Clifford 1997). None randomized women between the two kinds of care; the women chose or were assigned by circumstance.",
  "reading": "Clinicians in Rome (Nesci and colleagues) describe a common way of holding back after the death of an earlier child: the mother acknowledges the pregnancy but keeps her dreams and plans for the baby to herself. A woman in therapy after repeated miscarriages said: \"If I could be unaware of being pregnant, then, perhaps, I could deliver a baby!\" What helps, in one Danish hospital's account (Odense, 300 parents seen after a baby's death around birth, 1979 to 1989): support groups for both parents, with fathers encouraged to mourn too. The staff observed much more favorable conditions for the next pregnancy; there was no comparison group.",
  "chapters": [0],
  "kind": "event",
  "source": "corpus note 60; corpus note 70 (SP84, LID91, CLI97)"
 },
 {
  "id": "hard.pre.leaving",
  "stage": "Before conception: the parents and what came before",
  "name": "leaving \"the other side\"",
  "what": "Not an event this journey can show. We have no figure for it.",
  "chapters": [0],
  "kind": "reading",
  "lineage": true
 },
 {
  "id": "hard.pre.egg-fall",
  "stage": "Before conception: the parents and what came before",
  "name": "the egg's release as a fall",
  "what": "The egg leaves the follicle and is picked up by the fimbriae of the tube. \"Suctional\" is Emerson's image, not biology.",
  "chapters": [0],
  "kind": "reading",
  "lineage": true,
  "source": "corpus note 01"
 },
 {
  "id": "hard.con.violence",
  "stage": "Conception",
  "name": "conception in violence or rape",
  "what": "A child conceived in a rape or in violence between the parents. How often this happens is not something we have a figure for.",
  "chapters": [1],
  "kind": "event"
 },
 {
  "id": "hard.con.substances",
  "stage": "Conception",
  "name": "conception under alcohol or drugs",
  "what": "Conception while a parent is drunk or drugged. We have no figure for this.",
  "chapters": [1],
  "kind": "event"
 },
 {
  "id": "hard.con.unwanted",
  "stage": "Conception",
  "name": "a conception that one parent did not want",
  "what": "Contraception failed, or a parent did not want the child. The figure is the same as for a child not wished for: a WHO estimate of 41% unintended pregnancies, cited at second hand.",
  "chapters": [1],
  "kind": "event",
  "source": "corpus note 06"
 },
 {
  "id": "hard.con.struggle",
  "stage": "Conception",
  "name": "conception reported as struggle, death, engulfment",
  "what": "Most sperm never reach the egg; one fuses. The race is not what the research shows: sperm are mostly *carried* by the uterus, and in the body probably tens to a few hundred come near the egg.",
  "chapters": [2, 4, 5],
  "kind": "reading",
  "lineage": true,
  "source": "corpus notes 12, 25, 29"
 },
 {
  "id": "hard.con.gelatin",
  "stage": "Conception",
  "name": "the egg that \"refuses\" a feared conception",
  "what": "No such mechanism exists.",
  "chapters": [4],
  "kind": "reading",
  "lineage": true,
  "source": "corpus note 01"
 },
 {
  "id": "hard.con.laboratory",
  "stage": "Conception",
  "name": "conception in the laboratory (IVF, ICSI, donor gametes, freezing)",
  "what": "Fertilization in a dish, by adding sperm (IVF) or injecting one (ICSI); embryos cultured, transferred or frozen; donor eggs or sperm. Figures: a median of 9 eggs per UK retrieval; \"only 5% of oocytes collected eventually result in a live birth\" (cited); live birth per first transfer, USA 2022, 52.7% under 35 to 17.8% over 42; pregnancy loss after IVF/ICSI 19.9%, after frozen transfer 21.5% (Europe 2019); frozen transfers 45% of UK transfers in 2023; \"around 1 in 32 UK births\" (2023). These are registry figures, some of them cited from elsewhere.",
  "chapters": [5],
  "kind": "event",
  "source": "corpus note 33 §§3, 8, 10, 12"
 },
 {
  "id": "hard.tube.fall",
  "stage": "The first week and implantation",
  "name": "leaving the tube",
  "what": "The embryo arrives in the uterus on the 3rd–4th day after ovulation. We have no figure for how hard this is.",
  "chapters": [6],
  "kind": "reading",
  "lineage": true,
  "source": "corpus note 18 §3"
 },
 {
  "id": "hard.imp.hatching",
  "stage": "The first week and implantation",
  "name": "hatching, \"core starvation\"",
  "what": "The blastocyst leaves its shell; this has been observed only in a dish (days 5–6), never in the body.",
  "chapters": [7],
  "kind": "reading",
  "lineage": true,
  "source": "corpus notes 18 §5, 20 §§9–10"
 },
 {
  "id": "hard.imp.implantation",
  "stage": "The first week and implantation",
  "name": "implantation as a near-death or as not being received",
  "what": "Attachment about 5½–7 days after ovulation; invasion shown by the hormone signal 6–12 days after ovulation, 84% on days 8–10; first maternal plasma about day 9. The embryo meets the wall with its future back, not its forehead.",
  "chapters": [7],
  "kind": "reading",
  "lineage": true,
  "source": "corpus notes 18, 26"
 },
 {
  "id": "hard.imp.early-loss",
  "stage": "The first week and implantation",
  "name": "loss before or at implantation; early miscarriage",
  "what": "Many beginnings end before anyone knows. Figures: 31% of pregnancies detected by hormone were lost, 22% before clinical recognition (Wilcox 1988, 198 pregnancies; measured); from fertilization to birth about 40–60% as a modeled range, loss before implantation not measurable (Jarvis). \"70 % and more\" and \"only 25 % survive to birth\" are unsupported.",
  "reading": "In the Dagara tradition of Burkina Faso, as Sobonfu Somé tells it, the answer to a miscarriage is grief, and it is shared: the women of the village surround the woman, in a grieving ritual that can last 72 hours. Somé writes against telling her not to worry because she can have another child, which leaves a woman feeling she must have done something to cause it.",
  "chapters": [7, 9],
  "kind": "event",
  "source": "corpus note 26 §2; corpus note 23 §4; corpus note 65"
 },
 {
  "id": "hard.imp.twin-loss",
  "stage": "The first week and implantation",
  "name": "the loss of a twin (\"vanishing twin\")",
  "what": "One of two early embryos stops developing and is resorbed. No measured frequency is known to us. Piontelli: twins first answer each other's touch at 9–10 weeks (shared placenta) or 12–13 (separate) — after most vanishing twins are gone, her argument against a remembered loss.",
  "chapters": [7],
  "kind": "event",
  "source": "corpus note 14"
 },
 {
  "id": "hard.disc.unwanted",
  "stage": "Discovery",
  "name": "being found, and not welcomed",
  "what": "The parents learn of the pregnancy, usually in weeks 4 to 6 from the last period; the embryo has by then been developing about two weeks. Their reaction ranges from joy to shock. The only figure held is the one for a child not wished for: a WHO estimate of 41% unintended pregnancies worldwide, cited at second hand and unchecked. Being found has no single day, and no study measures this social event.",
  "reading": "Castellino holds that the discovery shapes what the child will expect of being received into the world, and Emerson, as Menzam-Sills reports him, that anything less than celebration at that moment is shocking for the little one. Peschek calls the discovery of pregnancy a possible shock for the growing embryo. Terry holds that the words travel in the mother's hormones; a reviewer answers that no molecule carries a meaning. These are claims of those schools; none is tested. Brisch locates the distress with the parents. In Castellino's account a parent can say to the child, at any time, that the struggle is not about it; it is never too late.",
  "chapters": [9],
  "kind": "event",
  "source": "corpus notes 01, 04, 06, 10; corpus note 26"
 },
 {
  "id": "hard.disc.abortion-thought",
  "stage": "Discovery",
  "name": "the thought of abortion",
  "what": "A parent considers ending the pregnancy and does not. No figure is held, and nothing here judges a parent.",
  "reading": "A school of prenatal psychology (Castellino's) lists thoughts of abortion and failed abortion among early stresses; Brisch names the parent's question whether to accept the pregnancy after all or to end it. A parent who had wanted an abortion is quoted as saying: I fell in love with you.",
  "chapters": [9],
  "kind": "event",
  "source": "corpus notes 06, 08, 11"
 },
 {
  "id": "hard.fet.attempted-abortion",
  "stage": "The months in the womb",
  "name": "an attempted abortion survived",
  "what": "A pregnancy that continued after an attempt to end it. No figure is held.",
  "reading": "Grof reported that adults in LSD sessions whose births had been threatened by imminent miscarriage or attempted abortion described bloody apocalyptic visions. Janus's volumes hold single cases of adults in LSD, ketamine or breathwork sessions whose mothers later confirmed an attempt; in one the patient herself doubted the cause. These are reports of adults, one case at a time, not findings about the child, and they can hurt people who had abortions and parents who were pressured to. In one session report the person feels the hands of a midwife holding and supporting them.",
  "chapters": [11],
  "kind": "event",
  "source": "corpus notes 01, 02, 05, 08, 15"
 },
 {
  "id": "hard.fet.unwanted",
  "stage": "The months in the womb",
  "name": "not being wanted during the pregnancy",
  "what": "A pregnancy carried by a parent who does not want it. Unintended pregnancies are counted as for a child not wished for (a WHO estimate of 41%, cited at second hand). Janov cites Blomberg's study of 1,263 women refused an abortion, whose children had more malformations; this is known only at second hand. In 121 women at the 20-week scan in Salzburg, of the burdens asked about, the woman's own feeling of isolation went most closely with an ambivalent or avoiding bond to the child (one survey at one time).",
  "reading": "Janov wrote that there is probably no heavier stress for a fetus than being unwanted by its mother, and that the cushion of the womb can become a prison of lifelong trauma. Käppeli holds that the child's question is whether it is wished for. These are claims of their schools. Clinicians in Toronto (Doan and Zimerman) describe a first-time mother who at 32 weeks felt no closeness to the child and expected to feel indifferent if she lost it, and who at the birth felt an \"unexpected closeness\"; another, who hated every moment of her pregnancy, related to her baby warmly as soon as it was born. Käppeli also says there is no if-then relation between a parent's state and the child's life, and Menzam-Sills that it has never occurred to her that prenatal or birth trauma is the fault of parents. Käppeli suggests telling the child: I love you even if you are different; you do not need to be afraid, we will manage.",
  "chapters": [11],
  "kind": "event",
  "source": "corpus notes 04, 05, 06, 10, 62"
 },
 {
  "id": "hard.fet.toxic-womb",
  "stage": "The months in the womb",
  "name": "the \"bad\" or \"toxic\" womb; what comes through the cord",
  "what": "The placenta passes nutrients, oxygen, hormones and drugs. The mother's cortisol crosses in part and is in part inactivated (measured). How distressed a mother feels and the cortisol in her blood barely go together: about 3% shared variation (DiPietro 2012, cited). Readers of these studies avoid the image of stress hormones flooding the baby, and the word toxic.",
  "reading": "Grof reported that adults in sessions described a sense of being poisoned through the navel area. Terry holds that the cord brings the child its mother's diet, hormones, neurotransmitters and feelings, and that the fetus pinches off its navel to reduce the flow; his claim that toxins are shunted to the legs is contested, and his arteries and veins are mislabelled. One therapist's clients describe a garbage-dump uterus; Renggli reads a baby's vomiting after birth as refusing a mother's blood experienced as poisoned. These are readings of their schools, and the image of poisoned blood can wound mothers. What they say helps: Menzam-Sills suggests telling the baby that mother is upset just now, that it is not about the baby and that mother is taking care of it.",
  "chapters": [11],
  "kind": "event",
  "source": "corpus note 04; corpus note 10; corpus note 24 §9"
 },
 {
  "id": "hard.fet.stress-grief",
  "stage": "The months in the womb",
  "name": "the mother's stress, fear, grief; violence against her; a death in the family",
  "what": "What is measured: the child's state shifts within minutes of the mother's. Fetal heart-rate variability rose and movement fell during a short laboratory stressor (137 women, Baltimore, at 24 and 36 weeks), and movement was also suppressed during guided relaxation (100 women); the authors call this curious (abstracts only). In Venice, while 15 first-time mothers at about 30 weeks looked at frightening or calming pictures for 20 seconds each, the mother's heart rate and the child's rose and fell together within those seconds (Righetti; one small study). None of it licenses picturing a mother's passing feeling as a wound to the child. Longer term, anxiety at 19 weeks went with lower gray-matter density at age 6 to 9 in 35 children, but not at 25 or 31 weeks (Buss 2010; association only). For maternal illness, grief and famine no figure is held. For violence there is one: among 38 women pregnant near the World Trade Center on 11 September 2001, those who developed PTSD had babies with lower cortisol at about a year, most clearly when the attack came in the last third of pregnancy (10 to 12 babies). The authors leave open whether this came before birth, after it, or through genes (Yehuda 2005). Van den Bergh describes early life events as conditional determinants, not ones that always lead to problems. In one study higher prenatal distress went with higher developmental scores at two years (DiPietro, cited).",
  "reading": "Renggli holds that the unborn is bathed in or soaked through by its parents' unfinished fears, and Castellino that the baby in the womb is having the mother's experience (after van der Wal). Both are claims of their schools. What they say helps: telling the baby that this is a tough day and that it is not causing it; rest for a tired mother; a parent who explains and apologizes after an outburst. Fodor (1949): \"The mother’s fond expectations and reassuring thoughts may have a very salutary influence on the psyche of the unborn child.\" Randomized trials of treating anxiety and depression in pregnancy report better infant self-regulation and stress reactivity (Milgrom 2015, cited).",
  "chapters": [11],
  "kind": "event",
  "source": "corpus note 34 §5; corpus note 24 §8, §9; corpus note 70 (YEH05); corpus note 77 (FOD49); corpus notes 02, 06, 08, 10, 62"
 },
 {
  "id": "hard.fet.substances",
  "stage": "The months in the womb",
  "name": "alcohol, smoking, drugs, medication in pregnancy",
  "what": "Substances reach the fetus through the placenta. Held: flavors of the mother's food, alcohol included, reach the amniotic fluid (limited but consistent evidence; abstract only); nicotine, alcohol, methadone, barbiturates and benzodiazepines decrease fetal movement (a review, no figures). How many smoke: in Warsaw in the late 1990s, of 609 women asked at their first antenatal visit and 553 asked again three months later, nonsmokers rose from 68.2% at the start of pregnancy to 80.7% after the first trimester; smoking in the first trimester went with education, civil status and stress in the family (self-report, one city). In Belfast, the fetuses of 9 women who smoked a cigarette during the scan had moved about 14 times in 5 minutes beforehand, against about 35 for 9 nonsmokers, and startles rose in the fetuses of 9 other smokers while their mothers only went through the motions with an unlit cigarette (one small study; the week of pregnancy not given). Sibling and IVF-donor designs suggest that the observed association between smoking and ADHD is spurious (cited).",
  "reading": "Castellino reports, of his own mother's three packs of cigarettes a day, that the nicotine sped up his nervous system; his school lists drugs, alcohol, medication, smoke and caffeine among early stresses. Emerson's reply to him: all the skills you have, you have because of that sensitivity. A claim that prenates breathe less when parents drink comes from ultrasound literature that is not cited.",
  "chapters": [11],
  "kind": "event",
  "source": "corpus note 34 §5; corpus note 27 §3c; corpus note 24 §9; corpus notes 01, 02, 08, 61"
 },
 {
  "id": "hard.fet.threat",
  "stage": "The months in the womb",
  "name": "a pregnancy under threat: bleeding, illness, bed rest, hospital",
  "what": "Bleeding, pre-eclampsia, a high-risk pregnancy, bed rest, a hospital stay. Held: bleeding in weeks 4 to 7 from the last period in the hormone records of early losses. Pre-eclampsia (blood pressure over 140/90 on two days) was found in 27 of 261 women in a first pregnancy at one Prague center in the 1990s, 10.3%. In Heidelberg in 1992, 50 women who had been admitted for preterm labor alone were interviewed afterward: they came in at 29 weeks of pregnancy on average (20 to 36) and stayed 18 days on average (3 to 79). What they said helped: regular contact with the partner, a room with one or two beds, a telephone by the bed, support from the medical staff, and a social worker's weekly hour. No separate figure is held for threatened miscarriage.",
  "reading": "Saltuari lists the mother's fear of miscarriage, guilt and powerlessness at bed rest, and notes that a hospital gives little or no time for the mind. Other writers read pre-eclampsia as psychodynamics tied to implantation, or premature contractions as coming in the same week the mother herself experienced as a fetus (Raffai, about 900 mothers, no controls); these are claims. What Saltuari says helps: art therapy, functional relaxation, inviting the baby to make room.",
  "chapters": [11],
  "kind": "event",
  "source": "corpus note 26 §2c; corpus notes 02, 06, 15, 61"
 },
 {
  "id": "hard.fet.procedures",
  "stage": "The months in the womb",
  "name": "prenatal tests and procedures: ultrasound, amniocentesis, chorionic villus sampling, fetal needling",
  "what": "A needle through the mother's abdomen into the sac, the placenta or the fetal vessels. Held: a needle through the fetal trunk raised fetal noradrenaline more than one into the cord insertion, which has no nerves (0.67 against 0.36 nmol/L, 41 pairs, 18 to 37 weeks); fentanyl reduced the rise of beta-endorphin (16 fetuses) (abstracts only). A hormonal or blood-flow stress response is not evidence of felt pain; it is also not evidence of its absence. Fetal pain is contested. One review dates processing in the cortex from about 26 weeks, when the connections from the thalamus are complete, and calls the reactions of head, hands and legs seen at 7½ to 14 weeks spinal cord reflexes (Rokyta). Amniocentesis itself was not read in a primary study. Diagnostic ultrasound is considered safe at standard exposures.",
  "reading": "Mothers reported seeing on the monitor how the babies withdrew from the needle (Lipsitt 1990, via Janus and Haibach; secondary and old); Chamberlain tells of a report from 1978 of a fetus at 22 weeks that struck the needle and a second published report of a hand knocking it away, and of stories from mothers and doctors of babies batting at or kicking the needle, one at about 16 weeks; there is no study. A boy said, after a chorionic villus sampling at 10 weeks: a needle came in when I was in your tummy (one anecdote). Terry advises against ultrasound; this contradicts the clinical consensus. Brisch notes that unusual findings usually cause the parents great stress. A scan is also a meeting in a room. In Rome, psychiatrists and obstetricians sat in on the scans of women in high-risk pregnancies and wrote down what happened (Nesci and colleagues, 1996). At one, with a woman admitted to hospital in the 27th week, the sonographer warmed the gel in her own hands before putting it on, and saw the child's hands playing with the cord: \"Suddenly, he catches the cord in his hands and squeezes it.\" The mother said: \"He does not want to be seen, he does not want to be disturbed.\" She felt the probe as burning, then some pain, and they stopped. The observers' own fantasies, talked through afterwards, they read as their own feelings, not as facts about her. Dolto-Tolitch, a haptotherapist in Paris, reports that when the parents stay in contact with the child during the scan, its movements become calmer (no figures). Verny lists ultrasound among the poisons from outside, with no data on harm. What is said to help: telling the baby beforehand that a scan is coming; the parents staying in contact with the child while it is done (Dolto-Tolitch).",
  "chapters": [11],
  "kind": "event",
  "source": "corpus note 34 §10; corpus notes 02, 06, 08, 09, 10, 62, 68; corpus note 80 (NES96, DOL97, VER96)"
 },
 {
  "id": "hard.onset.induction",
  "stage": "The onset of labor",
  "name": "induction; the date; being \"held back\" or taken before ready",
  "what": "Labor started by drugs or mechanical means. The due date is a calculation: about 5% of spontaneous labors begin on it, about two thirds within a week, and healthy term pregnancies differ by about five weeks. The added stillbirth risk of one more week rises from about 1 in 9,000 (37 to 38 weeks) to about 1 in 600 (41 to 42). In trials, induction at 41 weeks against waiting gave severe adverse outcomes in 0.4% against 1.0% (SWEPIS and INDEX, 4,561 women); a Cochrane review reports perinatal deaths of 0.4 against 3 per 1,000, with cesareans not increased. How labor starts in humans is not known. For induction methods no figures are held. In one US hospital, 5 of 34 babies suckled within the first hour after induced labor, against 18 of 50 after labor that began by itself; induced babies were also more often separated from their mothers right after birth (21 of 34 against 22 of 50). The study did not separate induction from what came with it (Cadwell 2018). Which date is used decides who is called overdue: at 42 weeks or later, 11.5% by the last period and 3.5% by a scan, mostly at 13 to 24 weeks, among about 32,000 births (Mongelli 1996). The waiting arm of the trials is not harmless either, and nothing here is a verdict on any one birth.",
  "reading": "Janov held that the timing is set by the doctor and the child held back until the doctor is ready; Emerson that induction shock is identical in its first features to anesthesia shock; Castellino that synthetic oxytocin upsets the rhythm. Menzam-Sills: birth interventions, however well meant, interrupt a movement sequence the baby began. Van der Wal pictures the pregnancy running on until either the mother reclaims the space or the child decides to withdraw. These are readings, none tested. Reported cases put the timing with the institution: a woman learned from her parents, after her analyst had suggested it, that her birth was induced in mid-December so that the hospital's Christmas routine would not be disturbed, on a miscalculated date, six weeks early (Volz-Boers); Leni Schwartz's mother, in the second stage at noon, was asked by the obstetrician to cross her legs and wait while he and the nurse went for lunch (Grof); another mother told her daughter that a nurse held her legs together until the doctor came, because the hospital had blamed another nurse for a stillbirth the day before (Carman). What these writers say helps: being allowed one's own time; speaking to the baby beforehand; silence, dim light and privacy (Odent).",
  "chapters": [12],
  "kind": "event",
  "source": "corpus note 30; corpus note 71 (CAD18); corpus note 72 (MON); corpus notes 04, 05, 08, 10, 62, 64, 66"
 },
 {
  "id": "hard.stage1.long",
  "stage": "The first stage",
  "name": "long or stopped labor; the \"no exit\"",
  "what": "Contractions while the cervix opens. First labors admitted at 2 to 2.5 cm reached full opening in a median 8.4 hours, 20 hours at the 95th percentile, counted from admission. In the same study: no appreciable change in dilation for 4 hours may be normal in early labor but is probably too long after 6 cm (Zhang 2010, 19 US hospitals). In this group of spontaneous labors 45 to 47% had oxytocin and 71 to 84% an epidural, so it is not a course without intervention. For very fast labor no figure is held.",
  "reading": "In what Grof calls the second matrix, adults in sessions reported a sense of utter helplessness and hopelessness. Menzam-Sills, after Grof, calls this stage no exit; Renggli quotes: I'm stuck, there is no way out, it's all taking endlessly long. Winnicott held that delay, not birth itself, produces helplessness: the intolerable nature of experiencing something without any knowledge whatever of when it will end. These are readings; none is measured in a child. What they say helps: surrender (Grof), the end in sight (Winnicott), something to push against, slower pacing.",
  "chapters": [12],
  "kind": "event",
  "source": "corpus note 24 §2; corpus notes 02, 04, 05, 10, 16"
 },
 {
  "id": "hard.stage1.drugs",
  "stage": "The first stage",
  "name": "drugs in labor: opioids, synthetic oxytocin, epidural, general anesthesia",
  "what": "Opioids (pethidine) cross the placenta; the half-life is 3 to 4.5 hours in the mother and 13 to 23 hours in the infant (cited). Of 26 babies who did not suck within 2 hours, 25 had been exposed to pethidine (72 babies, not randomized). Epidural fentanyl crosses the placenta by about 90% (cited). In a US group of spontaneous labors 71 to 84% had an epidural and 45 to 47% oxytocin. The second stage took a median 1.1 hours with an epidural against 0.6 without in first births. A review asserts that medicated babies can go through the nine stages after birth and attach on their own. In 63 low-risk births at one US hospital, babies whose mothers had received more epidural fentanyl, or more synthetic oxytocin, were less likely to suckle within the first hour; the drop began at about 150 micrograms of fentanyl. The women chose whether to have an epidural and were not randomized; the two drugs went together, though the authors analysed them separately (Brimdyr 2015). The doses are set by hospital routine, not by the mother alone.",
  "reading": "Janov held that in a drugged birth the child is squeezed and suffocated at once, close to drowning; Grof, that the time after a drugged birth might feel like a slow recovery from a crippling disease; Emerson called it anesthesia shock; Renggli, that through an epidural the baby loses contact with its mother. Winnicott held that unconsciousness is not remembered and the anesthetic unlikely to prove significant. These are claims of schools; Janov's figures are dated and Renggli's twentyfold overdose is unsourced. Blasco says that it does not mean the child will be much more likely to be an addict.",
  "chapters": [12],
  "kind": "event",
  "source": "corpus note 28 §4; corpus note 24 §2, §7b; corpus note 71 (BRI15); corpus notes 02, 04, 05, 06, 08, 16"
 },
 {
  "id": "hard.stage1.monitoring",
  "stage": "The first stage",
  "name": "electronic fetal monitoring",
  "what": "Continuous recording of the fetal heart. No figure is held here for how often it is used.",
  "reading": "Janov cites a Denver comparison of 483 high-risk mothers that found no benefit over listening at intervals (reported; dated). Castellino lists scalp monitors among the early betrayals; Renggli, the lying position the monitor forces.",
  "chapters": [12],
  "kind": "event",
  "source": "corpus notes 01, 02, 05"
 },
 {
  "id": "hard.stage2.stuck",
  "stage": "The second stage",
  "name": "stuck in the canal; the head pressed; a posterior head",
  "what": "In seven women scanned by open MRI in the second stage, all the babies' heads were molded into a sugarloaf shape, with compression of the brain at the middle strait; the molding remained in 2 of the 7 after birth, and two of the seven had emergency cesareans for stagnation when fully dilated (n = 7; measured). No measured time sequence of the turning exists. The paper's figure of up to 43% newborn brain hemorrhage is cited from elsewhere, not their data.",
  "reading": "Grof's third matrix gathers what adults reported of this stage in LSD-assisted and breathwork sessions. Janov: mouth and nose pressed against the sacral promontory, dragged over sandpaper. Castellino believes the greater percentage of all babies experience some degree of shock in birth; Rank, that the head experiences the birth trauma most intensely; Winnicott, that a headache like a band round the head is sometimes a direct derivative of birth sensations. These are claims; Terry's figures for brain injury and broken noses are uncited and are not taken as fact. What they say helps: slight resistance to feel oneself moving through; a held head (Winnicott).",
  "chapters": [12],
  "kind": "event",
  "source": "corpus note 21 §2; corpus note 24 §3, §6d; corpus notes 01, 04, 05, 08, 16, 17"
 },
 {
  "id": "hard.stage2.forceps",
  "stage": "The second stage",
  "name": "forceps",
  "what": "Metal blades placed round the head to assist delivery. Instrumental delivery (forceps and vacuum together) was 12% of first births in a US group. Janov's about 90 percent forceps (about 1980) and Blasco's 70% of US births about 1950 are dated or unsourced.",
  "reading": "Renggli, second-hand from Emerson, Castellino and Terry: the baby is met not by two loving, supporting hands but by two cold irons that squeeze its head. In Grof's reports forceps pressure is relived and bruises reappear. Blasco, presenting Castellino, says forceps might be the least invasive of the assisted methods in the hands of a well-trained obstetrician. What is said to help: choice, for instance letting a client push the practitioner's hands away; slow hands; naming.",
  "chapters": [12],
  "kind": "event",
  "source": "corpus note 24 §2a; corpus notes 02, 04, 05, 08"
 },
 {
  "id": "hard.stage2.vacuum",
  "stage": "The second stage",
  "name": "vacuum extraction",
  "what": "A suction cup on the head. Its rate is included in the 12% instrumental figure above; no separate figure is held.",
  "reading": "Blasco, presenting Castellino, calls traction non-physiological; Sills describes fluid shock; Janus's volume mentions vacuum, fundal pressure and hematoma. What is said to help: that it is up to the baby to show with its movement.",
  "chapters": [12],
  "kind": "event",
  "source": "corpus note 24 §2a; corpus notes 04, 08, 15"
 },
 {
  "id": "hard.stage2.cord-neck",
  "stage": "The second stage",
  "name": "the cord round the neck",
  "what": "Cord entanglement (round the neck or another part) was found at birth in 20.67% of 856,300 Norwegian single births in 1999 to 2013; a true knot in 1.32%. Associations with death in the womb are odds ratios, not causes: perinatal death 0.20% at term without a knot, 0.86% with one (Linde 2018; measured). The fetus may entangle or untangle itself during delivery. A cord round the neck is common and usually harmless.",
  "reading": "Janov held that a loop pressed against the canal acts as a tourniquet; Grof reported petechiae in breathwork in people born with the cord round the neck; Käppeli holds that the child cleverly refuses to descend, which is listed as not established.",
  "chapters": [12],
  "kind": "event",
  "source": "corpus note 23 §3; corpus notes 05, 10"
 },
 {
  "id": "hard.stage2.breech",
  "stage": "The second stage",
  "name": "breech",
  "what": "Bottom or feet first. Held: only associations, such as a short cord with breech (odds ratio 1.74). Assel (in Ruppert's volume) says about 5% of German births are breech and nearly all go to cesarean (reported). In Norway's birth registry, 2.5 to 3.5% of births were breech (1967 to 2004). Women and men who were themselves born breech at term had about twice the chance of a breech first child (mothers 8.5% against 4.1%, fathers 8.8% against 4.2%, among parents themselves first-born at term), as much through fathers as through mothers; among those born early it did not run in families. The parents' own birth position accounts for about 6% of breech births (Nordtveit 2008).",
  "reading": "Janov held that a breech child born by cesarean comes into the world disoriented, not knowing which way is up; Renggli reads breech as protest against being born. These are claims, none tested. What is said to help: inviting the baby to change position (Saltuari); telling the baby and waiting 15 to 20 minutes (Jackson).",
  "chapters": [12],
  "kind": "event",
  "source": "corpus note 23 §3; corpus note 70 (NOR08); corpus notes 05, 08, 09, 11, 15"
 },
 {
  "id": "hard.stage2.fast",
  "stage": "The second stage",
  "name": "a very fast birth",
  "what": "No figure is held.",
  "reading": "Castellino holds that if babies come out too fast they will be shocked into their bodies, and that after very long or very fast labors a baby may not be ready for attachment until later. Winnicott counts neither delay nor precipitation as part of a normal birth. What is said to help: putting a hand out as an offering and allowing the baby to choose to come to you.",
  "chapters": [12],
  "kind": "event",
  "source": "corpus notes 08, 16"
 },
 {
  "id": "hard.stage2.shoulders",
  "stage": "The second stage",
  "name": "the shoulders stuck (shoulder dystocia)",
  "what": "The head is born and the shoulders do not follow: an obstetric emergency with standard maneuvers and a risk of injury to the nerves of the arm. No figure is held.",
  "reading": "One midwife traced her own fear of it to a cord round her neck at her own birth, head out and shoulders in; after a session she told a baby that it was past its stuck place (a single reported anecdote, not a method). Castellino says the moment when the head is out and the body still in touches everyone's own birth.",
  "chapters": [12],
  "kind": "event",
  "source": "corpus notes 08, 10"
 },
 {
  "id": "hard.stage2.caesarean",
  "stage": "The second stage",
  "name": "cesarean, planned or in labor; general anesthesia",
  "what": "Birth through an incision in the abdomen and uterus, before labor (planned) or during it. In one Paris referral group, not representative, 21.7% were scheduled and 41.1% cesarean in all; a German source gives 32% in 2010 against 18% in 1995. Elective cesarean before 39 weeks brings more breathing trouble (odds ratio 3.9 at 37 weeks, 1.9 at 39; abstract only). The first breath came at a median 19 seconds after cesarean against 14 after vaginal birth. No measured timings for the first hour after cesarean are held. A midwife with 25 years in German delivery rooms (Franzmann) describes the room as seven to nine strangers, unfamiliar voices and sounds, bright light and cold, and the common course in many clinics: the mother can look at the child for perhaps five minutes, maybe has it briefly on her chest, and then the operation goes on for 30 to 40 minutes while the child leaves with the father and she stays behind on her back, alone. In her own unit the light is turned away from the child as it is born, the child goes straight onto the mother's chest for the rest of the operation, and the checks, weighing and measuring are done later.",
  "reading": "Janov held that without labor the child misses the contraction process and that no later stimulation can make up for it; Renggli, that the idea that a cesarean avoids birth trauma is a myth; Käppeli, that a planned-cesarean child is broken into; Menzam-Sills, that it missed the chance to initiate labor. Castellino: a cesarean is a perfectly good way to be born, and there is always a gift in it. None of these imprint claims is supported by a citation, and Winnicott and the kangaroo-care evidence on repair speak against the claim that nothing can make up. Ruppert's volume: a cesarean can be life-saving; the harm lies in routine, speed and not being spoken to. What is said to help: telling the baby beforehand, skin to skin behind the drape, body contact straight after; Käppeli: guilt has no place, and grief can become a resource.",
  "chapters": [12],
  "kind": "event",
  "source": "corpus note 24 §4; corpus note 30; corpus note 32 §9; corpus notes 02, 04, 05, 06, 08, 10, 63"
 },
 {
  "id": "hard.stage2.episiotomy",
  "stage": "The second stage",
  "name": "routine episiotomy and the lying position",
  "what": "A cut of the perineum; delivery on the back. No figure is held.",
  "reading": "Renggli, describing his old clinic: a lying position forced by the monitor and routine episiotomy, so that the woman did not actively give birth but was passively delivered of her baby. Knöbl cites the WHO against the lying position. What is said to help: upright positions.",
  "chapters": [12],
  "kind": "event",
  "source": "corpus notes 02, 06"
 },
 {
  "id": "hard.post.cord-early",
  "stage": "Emergence and arrival",
  "name": "the cord cut early",
  "what": "Clamping and cutting within seconds of birth. The pulse felt by hand stops at a median 68 seconds (345 births); flow on Doppler goes on for about 4½ to 5 minutes where present (abstract only); transfer to the baby is usually complete by 2 minutes (abstract only). In the one trial read, clamping at a median 45 seconds against 180 seconds made no difference to hemoglobin at 24 hours. Delayed clamping (WHO: 1 to 3 minutes) is measured as a benefit for the blood count only.",
  "reading": "Laing held that many suffer lasting effects from a cord cut too soon, and reported that some babies jerk with the whole body at the cut, though the cord has no nerves. Leboyer wrote that cutting the cord the moment a baby has emerged is an act of extreme cruelty, and that the cord goes on beating strongly for several minutes, four or five, sometimes even longer. Sills calls it umbilical implosion; Menzam-Sills says the first breath is designed to be relatively relaxed because the cord goes on supplying oxygen; Castellino lists the cord cut too soon among the early betrayals; van der Wal, as his reading, says that with the cutting we die out of this body of envelopes; Käppeli calls it an abrupt separation. Terry's claim that early cutting makes the baby swallow stress hormones is not taken as fact. What is said to help: waiting until the cord dries and stops pulsing; Leboyer's cutting some minutes after birth.",
  "chapters": [13],
  "kind": "event",
  "source": "corpus note 32 §4; corpus note 31 §8a; corpus note 28 §7; corpus notes 03, 04, 05, 08, 15, 66; corpus note 74 (LAI76)"
 },
 {
  "id": "hard.post.reception",
  "stage": "Emergence and arrival",
  "name": "the routine reception: suctioning, slapping, cold, light, washing, weighing, eye drops, heel sticks, vaccination",
  "what": "Suctioning may disrupt the inborn sequential behaviors (cited, Widström 1987); Widström recommends that checks and vitamin K be done on the mother's chest and the baby not be washed. Babies washed before being laid on the mother seldom brought hand to mouth (12 of 30, against 27 of 30 unwashed babies in the same group's earlier study; Varendi 1996). No frequency is held for any routine procedure. Strauss describes the routine of the 1950s: held by the feet, slapped, cord cut at once, examined away from the mother, then the nursery (reported). Janov: a delivery room at 20 degrees after a womb at 37.8 (claimed). In a trial, Leboyer's method showed no advantage over a gentle conventional delivery; crying in the first hour was 6 against 7.5 minutes, not significant (Nelson 1980).",
  "reading": "Castellino's list of early betrayals: scalp monitors, anesthesia, forceps, vacuum, cesarean, cord cut too soon, eye drops, bathing, heel sticks, vaccinations, circumcision. He thinks it possible that a child's head movement was an imprint of how he was suctioned (inferred). Renggli: how a baby first sees the light of the world is an essential first imprint. Rank: the first reaction is the cry. What is said to help: telling the baby beforehand what will be done; warm air from a hair dryer, often the only thing that calms the child (Braasch); Fodor (1949): subdued light for the newborn, as maternity wards keep it, and the same care at a home birth; the blinds drawn when a thunderstorm comes during a birth; a warmed room for a baby born at home.",
  "chapters": [13],
  "kind": "event",
  "source": "corpus note 24 §7; corpus note 28 §7; corpus note 70 (VAR96); corpus note 77 (FOD49); corpus notes 01, 02, 05, 08, 10, 15, 17"
 },
 {
  "id": "hard.post.resuscitation",
  "stage": "Emergence and arrival",
  "name": "resuscitation; a baby who does not breathe",
  "what": "No figure is held.",
  "reading": "Renggli describes a blue baby after a water birth kept on the mother's body until stable. A midwife traced a colleague's over-tending to that colleague's own resuscitation (reported). Winnicott: a girl born after placenta praevia, delayed birth and asphyxiation complained at six of lack of oxygen. Janov: anoxia. What is said to help: the mother's body.",
  "chapters": [13],
  "kind": "event",
  "source": "corpus notes 02, 05, 10, 16"
 },
 {
  "id": "hard.post.mother-death",
  "stage": "Emergence and arrival",
  "name": "the mother's death at the birth",
  "what": "A mother who dies in labor or soon after it. No worldwide figure is held. In Yemen, where Kempe interviewed 250 women in five districts, she gives a maternal mortality of 1,000 per 100,000 live births. Most of the women had been told something about their own birth, and death was by far the most common theme.",
  "reading": "Kempe places the responsibility for these deaths with health services and development policy, not with the women.",
  "chapters": [12, 13],
  "kind": "event",
  "source": "corpus note 60"
 },
 {
  "id": "hard.post.not-received",
  "stage": "Emergence and arrival",
  "name": "not being received; shock in the newborn",
  "what": "Not a measurable event; a quality of the first minutes.",
  "reading": "Renggli names signs of newborn shock, a glassy gaze, low tone and inconsolable crying, and writes that no shock pattern lasts for ever (claimed, not diagnostic). Castellino: babies are just beginning to orient themselves in their bodies and may not be all the way in, and birth attendants often override the need of baby and mother to rest. Terry asks: how is this planet welcoming you? In Grof's fourth matrix, how a person is mothered afterward matters. What is said to help: slowing the pace, slowing your own voice; a sensitive, compassionate welcome (Menzam-Sills).",
  "chapters": [13],
  "kind": "reading",
  "lineage": true,
  "source": "corpus notes 02, 04, 05, 08"
 },
 {
  "id": "hard.post.premature",
  "stage": "Emergence and arrival",
  "name": "born too early; the incubator; neonatal intensive care",
  "what": "Birth before 37 weeks. In England in 2019 to 2020, 7.7% of spontaneous labors began before 37 weeks (sum of two rows); rupture of the membranes before labor and before 37 weeks happens in about 3% (cited). No figure is held for the incubator or the stay in intensive care. Kangaroo care in one Vienna unit (Marcovich; 42 consecutive infants under 1,500 g, at 30 weeks on average; her own series, without controls): from the delivery room on, parents held their babies naked on the chest for many hours a day, and infusion, oxygen and even ventilation were no obstacle; 20% of the infants were ventilated and 5 died. Piontelli: extremely premature infants are not equivalent to fetuses of the same gestational age.",
  "reading": "Linderkamp: the premature infant is a competent fetus living in the wrong place. Winnicott: a premature infant is not experiencing much that is vital until the age at which he should have been born (claimed). Harms: preterm babies' hands and feet are places that were pricked. Menzam-Sills: always looking through glass after an incubator. Three clinicians' readings of single cases, which do not agree: Mothander (Uppsala, 1999), from her work with the mother of a baby born in the 25th week, holds that \"it is not only the infant that is premature but also the mother\"; the staff of the intensive care unit have to do what the womb did until then, and mother and baby need to be cared for together, in body and mind. Hungar (Heidelberg, 1996) reads the fear of death and the rages of a boy of four and a half, who had spent five weeks in an incubator, as coming from being isolated and alone there with the machines; his early months held other burdens too, which her reading does not separate from the incubator. Buchholz (New York, 1999) tells of a woman of 55 who, as she had been told, spent six months in an incubator as a baby, and who now and then shut herself away in dark and quiet; when she came to see this as restorative and not as depression, her treatment moved faster. What helps, best supported: kangaroo care, the baby unclothed on the bare chest of mother or father, with trial evidence for temperature, heart rate and breathing regulation. Harms: touch begins where the baby chooses. Szejer and Barbier, from maternity and neonatal units in France, advise leaving a piece of cloth with the smell of the mother's body in the incubator for when she is away, telling the baby its name, its family and why it is being cared for, and giving the mother a photograph of her baby (practice advice, not measured). In Glasgow, mothers of babies born at 23 to 30 weeks recorded their voices to be played while they were away (McVey); the mothers' anxiety fell, and the effect on the babies was not measured. Janus (1991): the outcome depends strongly on the parents' situation, and early support helps.",
  "chapters": [13],
  "kind": "event",
  "source": "corpus note 30 §4; corpus note 31 §5; corpus notes 02, 04, 05, 06, 09, 15, 16, 17, 61, 62; corpus note 80 (MOT99, HUN96, BUC99)"
 },
 {
  "id": "hard.post.separation",
  "stage": "The first hour and after",
  "name": "separation after birth; the nursery; no skin contact",
  "what": "On the mother's chest, Widström's 28 babies began crawling at a median 36 minutes (21 of 28) and suckling at 62 minutes (15 of 28). In Righard and Alade, babies separated for about 20 minutes sucked correctly within 2 hours in 7 of 34, against 24 of 38 left in contact; pethidine was the larger factor; not randomized. The study shows an association, not that the separation itself disturbed the sequence. The sequence is common, not a rule, and medicated babies can attach on their own. Babies who miss the first hours may attach weeks later (second-hand). A golden hour as a norm is not supported. A midwife reports that in many large German perinatal centers every child is first examined by the pediatricians and so does not come to its mother's chest, although, when all is well, these checks can be done much later. In a US hospital trained in skin to skin, 31 of 84 babies of planned vaginal births did not go straight to the mother's chest, mostly for urgent care of mother or child, and 23 of 84 suckled within the hour (Cadwell 2018).",
  "reading": "Janov called the separation of the newborn from its mother straight after birth the basic trauma; Renggli says the baby feels directly threatened with death without body contact; Winnicott calls trauma a break in life's continuity. Odent: the first hour following birth might be one such sensitive period in humans; strong critical-period claims have been softened to sensitive, and Klaus and Kennell's mother-side imprinting is contested. What is said to help: skin to skin, rooming-in; Castellino: it is never too late; Ikegawa: with kangaroo care almost all crying babies stopped (her own count, uncontrolled).",
  "chapters": [13],
  "kind": "event",
  "source": "corpus note 28 §4, §5c, §9; corpus note 24 §11; corpus note 71 (CAD18); corpus notes 02, 04, 05, 08, 09, 16, 17, 63"
 },
 {
  "id": "hard.post.clock-feeding",
  "stage": "The first hour and after",
  "name": "feeding by the clock; crying left alone",
  "what": "Four-hourly feeding in the clinic nursery; babies left to cry. A historical routine, outside the hour this journey ends with. No figure is held in medical sources; Renggli's historical figures (clinic births from 5 to 30% to about 99% after the war) have no source.",
  "reading": "Renggli: no baby cries without reason; the baby learns that crying is pointless, before its memory sets in (claimed); doctors consoled that crying is healthy for the lungs. His universal wording is unmatched by evidence. What is said to help: letting the baby cry in the parents' arms; Solter: every tear cried on the parents' body is a healing.",
  "chapters": [13],
  "kind": "event",
  "source": "corpus note 02"
 },
 {
  "id": "hard.post.adoption",
  "stage": "The first hour and after",
  "name": "adoption at or soon after birth",
  "what": "The child is given to other parents. No figure is held. Nothing here ranks any way of becoming someone's child.",
  "reading": "Pesso holds that the child notices a different voice, heartbeat and breathing, like the replanting of a young tree; this reading can hurt adoptive and birth parents. Lamby: the adopted infant meets strangers after losing the known voice, smell and rhythm. Castellino: adopted children have at least four sets of ancestors to negotiate. What is said to help: a therapist as interpreter who turns failed interactions into togetherness; hearing the baby's screaming as the baby's communication, not a verdict (Lamby). Winnicott allows the adoptive mother the same devoted preoccupation.",
  "chapters": [13],
  "kind": "event",
  "source": "corpus notes 01, 08, 15, 16"
 },
 {
  "id": "hard.post.infant-procedures",
  "stage": "The first hour and after",
  "name": "circumcision and other procedures on the infant",
  "what": "Circumcision appears in the sources read only as an item on Castellino's list of early betrayals, with no description and no figure. Surgery in the first months appears in Janus's volumes and in Castellino's apology to his son for an early operation he had consented to.",
  "reading": "Castellino's seven steps for healing include acknowledging to the baby our part in what happened.",
  "chapters": [13],
  "kind": "event",
  "source": "corpus notes 01, 08, 15"
 },
 {
  "id": "hard.post.mother-trauma",
  "stage": "The first hour and after",
  "name": "the mother's traumatic birth",
  "what": "The mother's side. Reported at second hand: 34% of mothers (103) and 21.3% (211) described traumatic birth experiences four weeks after birth; clinical post-traumatic stress 1.5 to 5.6% (Diederichs, citing Soet 2003 and Davies 2008).",
  "reading": "Diederichs: this dynamic must be understood and the mother not condemned across the board. Mary Jackson: the mother needs someone to be with her in the pain and the grief of that loss. It is never too late to heal.",
  "chapters": [13],
  "kind": "event",
  "source": "corpus notes 10, 15"
 }
];

export const HARD_BY_ID = Object.fromEntries(HARD.map((h) => [h.id, h]));

/** Every entry that belongs to chapter n (0-13), in journey order. */
export const hardForChapter = (n) => HARD.filter((h) => h.chapters.includes(n));

/** The ids of hardForChapter(n): what a scene lists in its `hard` field. */
export const hardIdsForChapter = (n) => hardForChapter(n).map((h) => h.id);
