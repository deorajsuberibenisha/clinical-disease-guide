/* Bhutan guidelines: Tobacco Cessation Guideline, Department of Public Health, Ministry of Health (no date printed; its newest source is from 2015). Our own summary; pages are printed page numbers (PDF page = printed + 7) */
(function () {
const topics = [
{ id: "why", pg: "1–3", pdf: 8, t: "Tobacco in Bhutan: the numbers",
  one: ["In Bhutan **chewing** is more common than smoking. **8 of 10 young smokers want to stop**, only 1 in 4 got help."],
  b: [
    ["tb", "Who uses it", ["Group", "Smoke", "Chew, snuff"], [["18–39 years (2014)", "9.5%", "**20.3%**"], ["40–69 years", "3.5%", "18.7%"]]],
    ["tb", "School children (Global Youth Tobacco Survey)", ["", "2006", "2013"], [["Any tobacco, all (see the warning)", "28.6%", "41.2%"], ["Any tobacco, girls", "12.4%", "25.5%"], ["Chewing, boys", "14.5%", "27.2%"], ["Chewing, girls", "6%", "19.8%"]]],
    ["s", "Smokers of school age", ["Want to stop: 81.8%. Tried: 82.8%. Got help: 26.1%"]],
    ["s", "Why it is worth it", ["Tobacco kills 5.4 million a year, by 2030 over 8 million", "It causes over 90% of lung cancer in men, 70% in women, 22% of heart and vessel disease", "1–2 packets a day cost 4.4 to 6.8 years of life; stopping early gives back **up to 10 years**", "Few treatments in medicine give so much for so little money"]],
    ["s", "Products", ["Cigarette, biri, cigar; khaini, zarda, surti, snuff"]],
    ["s", "Smoke of others", ["Smoke from the burning end has twice the nicotine and tar and 5 times the carbon monoxide of what the smoker draws in", "It also causes cancer, heart disease, sick children"]],
    ["s", "Law", ["The Tobacco Control Act 2010 obliges health services to help people stop", "Added: the law was changed in 2021 and sale is allowed again, so asking has become more important"]]],
  flag: ["Page 1 gives 28.6% → 41.2% “both among boys and girls” and then the girls alone. It is not clear whether the first number means all children or the boys. The foot of the table keeps the word of the book."],
  rel: [["tobacco-dependence", "Tobacco dependence, full chapter"]] },

{ id: "brain", pg: "3–6, 10", pdf: 10, t: "Why it is so hard to stop",
  one: ["Nicotine makes the brain’s **reward system** get used to it. Without nicotine the person feels bad. This is an illness, not weak will."],
  b: [
    ["do", "What happens", ["Nicotine sits on its receptor in the brain within seconds", "Dopamine rises 2 to 10 times more than from food or sex: pleasure, “do it again”", "The brain protects itself: less dopamine, fewer receptors", "Normal joy no longer reaches: more is needed (**tolerance**)", "Without it: **withdrawal**"]],
    ["s", "Signs of addiction", ["Craving", "Withdrawal", "More and more, every day", "Cannot control it", "Goes on although it harms and the person knows it"]],
    ["tb", "Withdrawal", ["What", "When"], [["Starts", "Within hours, worse in the evening"], ["Better", "After 4–5 days for most"], ["Signs", "Irritable, tired, bad sleep, dry cough, no concentration, tight chest, belly pain, constipation, **craving**"]]],
    ["s", "Tell the patient", ["One craving lasts only **some minutes** (added)", "Added: more hunger and low mood are usual too; many gain some kilograms"]]] },

{ id: "harm", pg: "3, 6–9", pdf: 13, t: "What tobacco does to the body",
  one: ["Nearly every organ. **Chewing is not safe**: mouth cancer and white patches."],
  b: [
    ["tb", "In the smoke: 7,000 substances, over 60 cause cancer", ["Substance", "Does"], [["Tar", "Sticks in lung, on teeth and fingers; cancer"], ["Carbon monoxide", "Takes the place of oxygen on the red cells"], ["Hydrogen cyanide", "Stops the fine hairs that clean the lung"], ["Free radicals", "Damage heart and vessels"], ["Arsenic, cadmium, lead, radioactive substances", "Cancer"]]],
    ["tb", "In the body", ["Where", "What"], [
      ["Lung", "Cough, infections, COPD, cancer"],
      ["Heart, vessels", "Pressure and pulse up, thick blood, infarct, stroke, cold feet up to amputation"],
      ["Defence", "Pneumonia, influenza, longer illness"],
      ["Bones", "Thin bones, hip fracture"],
      ["Men", "Fewer and damaged sperm, impotence"],
      ["Women", "Less fertile, periods disturbed, menopause 1–2 years earlier, cancer of the cervix. **Over 35 and on the pill: stroke, infarct**"],
      ["Others", "Ulcers, less taste and smell, wrinkles, blindness, gums"],
      ["Cancer", "Lung, mouth, nose, larynx, throat, oesophagus, stomach, pancreas, liver, bowel, kidney, ureter, bladder, cervix, ovary, blood (myeloid)"]]],
    ["s", "The baby", ["Miscarriage, stillbirth, too early, too small, cleft lip and palate; also when only the **father** smokes", "First year: ear infection, pneumonia, meningococcal disease, **sudden death in the cot**"]],
    ["s", "Chewing and snuff: 3,000 substances, 29 cause cancer", ["Mouth, digestive tract, nose (snuff)", "White or red patch, stiff mouth (submucous fibrosis), bad teeth", "**Look into the mouth of everyone who chews.** Patch over 2 weeks: biopsy (added)"]]],
  rel: [["oral-submucous-fibrosis", "Oral submucous fibrosis"], ["oral-cancer", "Mouth cancer"], ["copd-adult", "COPD"]] },

{ id: "gain", pg: "11", pdf: 18, t: "What gets better, and when",
  one: ["It begins after **20 minutes**. After one year the danger for the heart is about half."],
  b: [["tb", "After the last one", ["After", "Better"], [
    ["20 minutes", "Pulse and pressure fall"], ["8 hours", "Oxygen up, carbon monoxide down"], ["24 hours", "Danger of infarct begins to fall"], ["48 hours", "Smell, taste"], ["2 weeks – 3 months", "Warm hands, lung up to 30% better"], ["1–9 months", "Less cough and breathlessness"], ["**1 year**", "Extra danger for the heart **half**"], ["5 years", "Stroke, cancer of mouth and throat: far less"], ["10 years", "Death from lung cancer: half"], ["15 years", "Heart: like someone who never smoked"]]]],
  flag: ["The table says two things twice with different times: the lung cancer danger is halved “by 5 years” and “by 10 years”, the stroke danger normal “by 5” and “by 15 years”. The later times (10 and 5–15) agree with most other sources."] },

{ id: "fivea", pg: "11–13", pdf: 18, t: "The way: 5 A",
  one: ["**Ask everyone, at every visit.** Ask, advise, assess, assist, arrange: 3 minutes are enough."],
  b: [
    ["tb", "5 A", ["", "Do", "Say"], [
      ["**Ask**", "Everyone; write it down", "“Do you smoke or chew?”"],
      ["**Advise**", "Clear, strong, personal", "“Stopping is the best you can do for your cough.”"],
      ["**Assess**", "Ready now?", "“Would you like to try in the next weeks?”"],
      ["**Assist**", "Day to stop, earlier attempts, difficulties, medicine, addresses", "“Which day suits you?”"],
      ["**Arrange**", "After **1 week**, then each visit or by phone", "“I call you on Monday.”"]]],
    ["tb", "Three answers to Ask", ["", "Do"], [["Never", "Praise"], ["Stopped", "Praise, talk about dangers of falling back"], ["Uses it", "5 A; not willing: 5 R"]]],
    ["s", "Did not work?", ["More talks, other medicine, **next try**"]],
    ["s", "Prepare the day (added)", ["Within 2 weeks; throw away tobacco, lighter, ashtray", "Tell family and friends"]]] },

{ id: "fiver", pg: "22–26", pdf: 32, t: "Not ready: stages and 5 R",
  one: ["Do not argue. **5 R** at every visit, about one minute each."],
  b: [
    ["tb", "5 stages", ["Stage", "Person", "You"], [
      ["1 Not thinking", "“No problem”", "Inform"],
      ["2 Thinking", "“Yes, but…”, no date", "Bring out own reasons"],
      ["3 Preparing", "Has a date", "Plan: first one later, fewer, tell family"],
      ["4 Acting, up to 6 months", "Has stopped; **most fall back in the first 2–3 weeks**", "Often in contact, medicine"],
      ["5 Holding, after 6 months", "Free", "Prevent relapse"]]],
    ["tb", "5 R", ["", "Ask"], [
      ["Relevance", "“Why would it matter to **you**?” Children, money, pregnancy"],
      ["Risks", "“What do you fear?” Now: breath, impotence. Later: infarct, cancer. Others: cot death, asthma"],
      ["Rewards", "“What would be good?” Taste, money, example for the children"],
      ["Roadblocks (3 minutes)", "“What stops you?” Withdrawal, weight, low mood, fear to fail"],
      ["Repetition", "Every visit. Most need several tries: on average 3–4"]]]] },

{ id: "talk", pg: "16–21", pdf: 23, t: "How to talk: motivational interviewing",
  one: ["The person finds the reasons, not you. **Repeat back 2–3 times for each question** you ask."],
  b: [
    ["s", "Five rules", ["Show that you understand", "Let the person see the gap between life now and the wish", "No quarrel", "Go along with resistance", "Give confidence"]],
    ["s", "FRAMES", ["**F**eedback, **R**esponsibility, **A**dvice, **M**enu of ways, **E**mpathy, **S**elf-efficacy"]],
    ["s", "Two numbers, 1–10", ["How much do you **want** to stop? How **sure** are you that you can?", "At a 3 the book asks “Why not 10?”. Better known (added): “**Why 3 and not 1?**” The person then names own reasons"]],
    ["s", "Sheet with 4 fields", ["Good and bad about smoking, good and bad about stopping"]],
    ["tb", "“I can’t stop, all my friends smoke”", ["Way", "Answer"], [
      ["Simple", "“It seems nearly impossible with so many smokers around you.”"],
      ["Stronger (never mocking)", "“You would no longer belong to them.”"],
      ["Both sides", "“You cannot imagine it, and you worry about your health.”"],
      ["Change the subject", "“We are not there yet. First let us look at it.”"],
      ["Go along", "“Perhaps you will decide to go on. It is your choice.”"],
      ["New light", "Husband nags: “He must care about you a lot.”"]]]] },

{ id: "test", pg: "14, 38–40", pdf: 45, t: "How dependent? Fagerström test",
  one: ["The most important question: **how soon after waking?** Within 30 minutes = dependent, think of medicine."],
  b: [
    ["tb", "Six questions", ["Question", "Points"], [
      ["First one after waking", "5 minutes 3, 6–30 minutes 2, 31–60 minutes 1, later 0"],
      ["Hard not to smoke where it is forbidden?", "Yes 1"],
      ["Which one is the hardest to give up?", "The first in the morning 1"],
      ["How many a day?", "Up to 10: 0. 11–20: 1. 21–30: 2. 31 and more: 3"],
      ["More in the morning?", "Yes 1"],
      ["Also when ill in bed?", "Yes 1"]]],
    ["tb", "Sum and nicotine", ["Points", "Dependence", "One", "Both together"], [
      ["1–2", "Low", "Perhaps none; patch 7 mg/24 h or 5 mg/16 h, or gum 2 mg", "–"],
      ["3–4", "Low to middle", "Patch 14 mg/24 h or 10 mg/16 h, or gum 2 mg", "Patch + gum 2 mg"],
      ["5–7", "Middle", "Patch 21 mg/24 h or 15 mg/16 h, or gum 2 mg", "Patch + gum 2 mg"],
      ["8–10", "High", "Patch 21 mg/24 h or 15 mg/16 h, or gum **4 mg**", "Patch + gum 2 mg"]]],
    ["s", "Needs medicine", ["First one within 30 minutes, more than 10 a day, or withdrawal in earlier tries"]],
    ["s", "Chewing (added)", ["The test is made for cigarettes. Ask: first one after waking, how many packets a week, swallows the juice?"]]],
  flag: ["Page 39 explains the groups with wrong numbers: “Score of 5–7: a client who scores **4**” and “Score of 8 and over: a client who scores **5** and over”. The headings (5–7 and 8+) are right.",
    "Page 40, low to moderate: patch alone 10 mg/16 h, but with gum 15 mg/16 h. The same 10 mg would be logical.",
    "The points for 21–30 and over 30 cigarettes stand in one line: 2 and 3."] },

{ id: "nrt", pg: "26–27, 40", pdf: 33, t: "Nicotine: patch and gum",
  one: ["**Patch for the day plus gum for the craving** works best. Nicotine as medicine is always safer than tobacco."],
  b: [
    ["dose", "Doses, more than 8 weeks", [
      ["Patch", [["Over 10 a day and over 45 kg", "21 mg/24 h or 15 mg/16 h"], ["Under 10 a day, under 45 kg or heart disease", "14 mg/24 h or 10 mg/16 h"]], "New place without hair every morning; bad sleep: off at night."],
      ["Gum 2 mg", [["10–20 a day", "8–12 pieces a day"]]],
      ["Gum 4 mg", [["Over 20 a day", "6–10 pieces a day"]]]]],
    ["do", "Chewing the gum rightly", ["Nothing sour or coffee 15 minutes before (added: time)", "Chew slowly until it tastes sharp", "**Park** it between cheek and gum", "Taste gone: chew again", "Away after 30 minutes"]],
    ["s", "Know", ["50–70% more succeed", "May start some weeks **before** the last cigarette", "Patch: itching, rash, bad sleep. Gum: jaw, hiccup, belching, nausea (chewed too fast)"]],
    ["s", "Patch: going down (added)", ["21 mg for 6 weeks, 14 mg for 2, 7 mg for 2"]]] },

{ id: "tablets", pg: "28–31", pdf: 35, t: "Varenicline, bupropion, nortriptyline",
  one: ["**Varenicline** is the strongest. All start **1–2 weeks before** the last cigarette."],
  b: [
    ["dose", "Doses", [
      ["Varenicline", [["Day 1–3", "0.5 mg once a day"], ["Day 4–7", "0.5 mg twice"], ["From day 8", "1 mg twice, 12 weeks; stopped: 12 more weeks possible"], ["Creatinine clearance under 30", "Less (added: up to 0.5 mg twice)"]], "After food with water (added). Nausea, bad sleep, odd dreams."],
      ["Bupropion", [["Day 1–3", "150 mg once a day"], ["Then", "150 mg twice, at least 8 hours apart, 7–12 weeks"]], "**Never**: fits, eating disorder, MAO inhibitor in the last 14 days, brain tumour, alcohol problem. Dry mouth, bad sleep: second dose in the afternoon. May be used with the patch."],
      ["Nortriptyline", [["Start", "25 mg once a day, 10–28 days before"], ["Slowly up to", "75–100 mg a day, about 12 weeks"]], "Heart disease: care. Not with MAO inhibitors. **Overdose kills**: small packets. Sleepy, dry mouth, blurred sight, urine stops, tremble."]]],
    ["s", "Mood", ["Ask at 2–3 weeks and at the end: low mood, thoughts of suicide, strange behaviour → stop, see at once"]],
    ["tb", "Whom to give what", ["Who", "Nicotine", "Varenicline", "Bupropion", "Nortriptyline"], [
      ["Pregnant, breastfeeding", "**Only this**, gum rather than patch, if talking fails", "No data", "No data", "No data"],
      ["12–18 years", "Yes", "No data", "No data", "No data"],
      ["Heart disease", "Yes; fresh infarct or stroke: in hospital", "Care", "Yes", "Care"],
      ["COPD", "Yes", "Yes", "Yes", "No data"],
      ["Diabetes", "Yes, watch sugar", "No data", "No data", "No data"],
      ["Kidney, severe", "Yes", "Less", "Less", "No data"],
      ["Liver", "Yes", "Yes", "Less", "No data"],
      ["Mental illness", "Yes", "Follow closely", "Yes", "Follow closely"],
      ["Other drugs, alcohol", "Yes", "Care", "Care", "Care"]]],
    ["red", "Stopping changes other medicines", ["Smoke makes the liver faster. After stopping the level **rises**: clozapine, olanzapine, theophylline (names added), insulin need falls", "Check after 1 week"]]],
  flag: ["The pages 28–31 still give strong warnings about mood with varenicline. A large trial (EAGLES, 2016) found no more serious events than with placebo, and the American FDA took away its strongest warning. Ask about mood all the same.",
    "Page 28: varenicline should not be joined with other medicine. Newer advice allows it with nicotine.",
    "Page 31 gives two starting times for nortriptyline: 1–2 weeks and 10–28 days before."],
  cmp: [
    ["First choice", "Nicotine, varenicline, bupropion, nortriptyline", "WHO 2024: varenicline, nicotine, bupropion and **cytisine**", "Nortriptyline is a reserve only", "diff", ["whotob24"]],
    ["Mood and varenicline", "Strong warning", "FDA 2016: strongest warning taken away", "Can be used in mental illness", "diff", ["fdaeagles"]],
    ["Chewing", "No own advice for medicine", "WHO: talking; varenicline or nicotine", "Offer it: chewing is the commoner form in Bhutan", "adds", ["whotob24"]],
    ["E-cigarette", "Not mentioned", "WHO does not recommend them to stop", "Do not advise them", "adds", ["whotob24"]],
    ["Pregnancy", "Talking first, then nicotine under control", "USPSTF 2021: talking for all; not enough proof for medicine", "Same direction", "same", ["uspstftob"]],
    ["12–18 years", "Nicotine allowed", "USPSTF: not enough proof for medicine in children", "Talk first; nicotine only if dependent", "diff", ["uspstftob"]]] },

{ id: "phone", pg: "32–34", pdf: 39, t: "Telephone 112 and self-help",
  one: ["Health Help Centre, **112, free**. When the centre calls the person again and again it works better than waiting for a call."],
  b: [
    ["do", "The call", ["Say your name, thank, say what will be talked about", "Earlier tries, will, what stands in the way", "Plan: talk, medicine, confidence", "Sum up, **day and hour to stop**, phone number", "Later calls: relapse, medicine, sending on"]],
    ["s", "New caller gets a number; old one is asked for it. End: send on, record, report", []],
    ["s", "Alone with paper or phone", ["Leaflets alone help little; made for the person they help more", "**SMS** helps at 6 weeks and longer, internet up to 12 months"]]].map(x => x[2].length ? x : ["p", "Record", x[1] + "."]),
  cmp: [["Phone", "112, calls by the centre are better", "WHO: phone, text messages, apps as addition", "Same", "same", ["whotob24"]]] },

{ id: "relapse", pg: "34–35, 41", pdf: 41, t: "Falling back, and how to hold out",
  one: ["Falling back is **part of learning**, not failure. Craving: **4 D**."],
  b: [
    ["tb", "4 D", ["", "Do"], [["**Delay**", "Wait: it passes"], ["**Deep breaths**", "A few, hold the last, breathe out slowly"], ["**Drink water**", "Keeps the mouth busy"], ["**Do something else**", "Go out, call a friend, busy hands"]]],
    ["s", "Dangers", ["**Alcohol**, stress, quarrel, low mood", "Others smoke at home", "Strict diet", "Medicine too little, stopped too early", "Other drugs, nobody helps"]],
    ["do", "Fell back?", ["One cigarette is a slip: go on", "What was the trigger? What will you do next time?", "Medicine right and long enough? Add a second", "New date"]],
    ["s", "Register (Annex II)", ["Date, name, sex and age, smoke or chew, kind of help, sent on, phone"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/tobacco.pdf", 7);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
const base = (...l) => `<p>In the medicine base: ${l.map(x => `<a href="#/fdb/${x[0]}">${x[1]}</a>`).join(", ")}.</p>`;
CDG_BT.chapter({ g: "tobacco", title: "Stopping tobacco: Bhutan guideline", pdf: PDF, topics,
subtitle: "5 A, 5 R, talking, Fagerström test, nicotine, tablets, telephone 112, relapse",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["tobacco-dependence", "copd-adult", "oral-cancer", "oral-submucous-fibrosis", "lung-cancer-adult", "cardiovascular-risk-assessment"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Smoking and chewing: ask everyone, help those who want to stop, keep the door open for the others. This page keeps the whole content of the guideline. Lines with “Added” are not in it.</p>
<div class="glance">
<div><h4>Ask</h4><p>Everyone, every visit, also about chewing.</p></div>
<div><h4>Ready</h4><p>5 A: date, medicine, call after 1 week.</p></div>
<div><h4>Not ready</h4><p>5 R, no quarrel.</p></div>
<div><h4>Dependent?</h4><p>First one within 30 minutes after waking.</p></div>
<div><h4>Best nicotine</h4><p>Patch plus gum.</p></div>
<div><h4>Strongest tablet</h4><p>Varenicline.</p></div>
<div><h4>Pregnant</h4><p>Talk; then nicotine gum.</p></div>
<div><h4>Free help</h4><p>Telephone 112.</p></div>
</div>
${chart("Every patient, every visit", [d("Tobacco?"), b([["Never", ok("Praise")], ["Stopped", s("Praise, talk about relapse")], ["Yes", s("Clear personal advice"), a, d("Ready to stop?"), b([["No", s("5 R, again next visit")], ["Yes", s("Date, plan, 112"), a, d("First one within 30 minutes, over 10 a day, or withdrawal before?"), b([["No", s("Talking, 4 D")], ["Yes", s("Talking and medicine")]]), a, s("Contact after 1 week"), a, d("Free?"), b([["Yes", ok("Praise, prevent relapse")], ["No", e("Why? More talks, other medicine, new date")]])]])]])])}` },
top("why"),
top("brain"),
top("harm"),
top("gain"),
top("fivea"),
top("fiver"),
top("talk"),
top("test", "", calc("tobquit", "Calculator: dependence and quit plan")),
top("nrt", "", base(["nicotine", "nicotine"])),
top("tablets", chart("Which medicine?", [d("Pregnant, breastfeeding or under 18?"), b([["Yes", s("Talking. If dependent: nicotine, short-acting")], ["No", d("Fits, eating disorder, MAO inhibitor?"), b([["Yes", s("Varenicline or patch + gum. No bupropion")], ["No", d("Fresh infarct, stroke, bad rhythm?"), b([["Yes", e("Nicotine in hospital, by the doctor")], ["No", ok("Varenicline, or patch + gum; then bupropion; reserve nortriptyline")]])]])]])]), base(["varenicline", "varenicline"], ["bupropion", "bupropion"], ["nortriptyline", "nortriptyline"], ["cytisine", "cytisine"]) + drugs(["olanzapine", "olanzapine (level rises after stopping)"], ["insulin_soluble", "insulin (need falls after stopping)"])),
top("phone"),
top("relapse"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The talking part (5 A, 5 R) is the same as today. The medicine part is older: WHO wrote its first treatment guideline for adults in 2024.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "The 5 A?", "Ask, advise, assess, assist, arrange.")}
${qa("Student", "The 5 R, and for whom?", "Relevance, risks, rewards, roadblocks, repetition: for people who do not want to stop now.")}
${qa("Student", "Why nicotine as medicine if nicotine is the addiction?", "It takes the withdrawal. Cancer and lung damage come from the other substances of the smoke.")}
${qa("Student", "Why does a patch lead less to addiction than a cigarette?", "It brings nicotine slowly. The cigarette sends a high wave to the brain in seconds.")}
${qa("Student", "Is chewing safer?", "For the lung yes, but it causes mouth cancer, and the dependence is the same.")}
${qa("Student", "4 D?", "Delay, deep breaths, drink water, do something else.")}
${qa("Intern", "20 a day, first one 10 minutes after waking, forbidden places easy, first is the hardest to give up, more in the morning, not when ill.", "2 + 0 + 1 + 1 + 1 + 0 = 5: middle. Patch 21 mg plus gum 2 mg, or varenicline.")}
${qa("Intern", "The gum burns in the throat and gives hiccups.", "Chewed too fast. Chew, park, chew.")}
${qa("Intern", "Patch and vivid dreams.", "Take it off at night, or a 16 hour patch.")}
${qa("Intern", "He smoked one cigarette with the patch on. Dangerous?", "No. Patch stays, talk about the trigger, go on.")}
${qa("Intern", "When to see the person again?", "One week after the day to stop. Most fall back in the first 2–3 weeks.")}
${qa("Doctor", "Epilepsy, wants tablets.", "No bupropion. Patch plus gum; varenicline with care (rare fits are described).")}
${qa("Doctor", "Infarct 3 days ago, strong craving.", "Nicotine under observation is better than smoking. Talk and date now: the will is never greater.")}
${qa("Doctor", "Clozapine, patient stops smoking.", "Level can rise by half or more: level, sleepiness, fits, lower the dose. The same with olanzapine and theophylline. Nicotine patches do not prevent this, because the smoke does it.")}
${qa("Doctor", "Pregnant 14 weeks, chews 10 times a day.", "Clear advice, 112, often in contact. Still not free: nicotine gum, the lowest amount, with follow-up. No tablets.")}
${qa("Doctor", "Depression, stable on treatment.", "Stopping does not worsen it in the long run. Varenicline or nicotine, look at the mood after 2–3 weeks.")}
${qa("Case", "Man, 45 years, COPD, 30 a day, failed twice with gum alone.", O(["Praise the two tries: what helped, why did he start again?", "Medicine was too weak: varenicline, or patch 21 mg plus gum", "Day to stop in the second week of varenicline", "No cigarettes at home, alcohol less", "Call at 1 week, visit at 4 and 12 weeks; go on 12 weeks more"]))}
${qa("Case", "Boy, 16 years, chews secretly. The father brings him.", O(["Talk alone, no threats", "What does he like about it, what not? Sport, money, teeth, breath", "Show his own mouth in the mirror", "First one after waking? Dependent: think of nicotine gum with the parents", "School, friends, 112, contact each week"]))}
${qa("Case", "Woman, 38 years, smokes 15 a day, takes the combined pill.", O(["Infarct and stroke danger: over 35 and smoking = **stop the combined pill**, other method today".replace(/\*\*(.+?)\*\*/, "<b>$1</b>"), "Blood pressure", "5 A, patch plus gum or varenicline", "She is not ready: 5 R, but the pill stays stopped"]))}
${qa("Case", "Man, 60 years, chews, white patch in the cheek for 2 months, mouth opens 2 fingers.", O(["Submucous fibrosis and leukoplakia: send for biopsy", "Lymph nodes of the neck", "Stop tobacco and areca nut now", "Varenicline or nicotine gum/patch (gum is hard with a stiff mouth: patch)", "Mouth control for life"]))}` },
refs("tobacco", ["whotob24", "uspstftob", "fdaeagles"])
]});
})();
