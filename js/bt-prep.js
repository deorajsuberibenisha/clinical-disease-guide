/* Bhutan guidelines: Clinical guideline / standard operating procedure for HIV pre-exposure prophylaxis (PrEP), first edition 2024. Our own summary; pages are printed page numbers (PDF page = printed + 7) */
(function () {
const topics = [
{ id: "what", pg: "1–5", pdf: 11, t: "What is PrEP, and who gains from it?",
  one: ["HIV medicine taken by an **HIV-negative** person **before** contact with the virus. Bhutan uses **one tablet a day: tenofovir 300 mg + lamivudine 300 mg**."],
  b: [
    ["s", "How well does it work?", ["Taken well: about **99%** protection from HIV by sex", "Seven daily tablets before full protection", "No protection from other sexual infections, none from pregnancy"]],
    ["s", "Who gains", ["Whoever **asks** for it", "More than one partner, or no condom each time", "A sexual infection a short time ago, or PEP a short time ago", "Partner with HIV who is not (yet) suppressed", "Sex workers, men who have sex with men, transgender people", "People who inject drugs", "Young people, pregnant and breastfeeding women at risk"]],
    ["s", "Risk is a season", ["It may last days or years. PrEP can start, stop and start again", "Speak of “who can gain”, not of “risk groups”: shame keeps people away"]],
    ["tb", "Bhutan", ["What", "Numbers"], [["HIV in all people", "0.2%"], ["Female sex workers, transgender people", "3%"], ["Women who sometimes sell sex", "2%"], ["Men who have sex with men", "1.5%"], ["Way of infection", "82% man–woman; about half of these linked with sex work"]]],
    ["tb", "Start in three steps", ["When", "Where"], [["October 2024", "Thimphu, Paro"], ["April 2025", "Chhukha, Sarpang; also people who inject drugs"], ["Planned from January 2026", "Whole country"]]]],
  cmp: [["Which products", "Only the daily tablet", "WHO: tablet, vaginal ring, cabotegravir injection every 2 months; since July 2025 also **lenacapavir, 2 injections a year** (strong recommendation)", "The tablet stays a good choice. Ask the programme if injections have come", "diff", ["wholen25", "whoprep22"]]],
  rel: [["hiv-pep-prep", "PEP and PrEP"], ["hiv-adult", "HIV, adults"]] },

{ id: "ask", pg: "7–9", pdf: 16, t: "Questions about risk",
  one: ["Ask everybody in the same calm way about the **last 6 months** and the **next 3**. One “yes” = talk about PrEP."],
  b: [
    ["s", "Seven questions", ["Sex without condom with more than one partner of unknown HIV status?", "Sex with a partner who has HIV?", "Signs of a sexual infection?", "Sex after alcohol or drugs?", "PEP taken?", "Do you think you are at risk?", "Sex without condom planned in the next 3 months, for example a new partner?"]],
    ["s", "Partner has HIV: ask more", ["On treatment? Over **6 months**? Every day?", "Last viral load: undetectable?", "Do you want a child together?", "Condom each time?"]],
    ["s", "How to ask (added)", ["Alone, door closed, nothing goes to family or employer", "“I ask everybody these questions”", "Low risk: test once a year, condoms, and come **within 72 hours** after a risk"]]],
  cmp: [["Partner suppressed on treatment", "PrEP until the partner has been suppressed for 6 months", "WHO: undetectable = **no** sexual transmission", "PrEP is then only for other partners, or if the person feels safer", "same", ["whohiv21"]]] },

{ id: "package", pg: "6–7", pdf: 13, t: "What belongs to a PrEP visit",
  one: ["More than a tablet: test, PEP, kidney, sexual infections, hepatitis B vaccine, contraception, condoms."],
  b: [
    ["s", "Always", ["Risk", "HIV test", "PEP needed?", "Signs of fresh HIV?", "Kidney", "Reasons against the medicine", "Explain use and side effects", "Tablets"]],
    ["s", "Also offer", ["Syphilis, gonorrhoea, chlamydia", "Hepatitis B and C", "Pregnancy test, contraception", "Condoms, gel, clean needles", "Hepatitis B vaccine: born before 1997, or after and missed"]],
    ["s", "Who helps", ["Hospitals and HIV centres (HISC)", "Trained outreach workers and groups: find people, self-test with help, bring tablets, stay in contact"]]] },

{ id: "test", pg: "9–10, 14", pdf: 16, t: "HIV test before and during PrEP",
  one: ["Rapid test **negative and no risk in the last 72 hours** = start the same day. Send blood for the **4th-generation test**, but do not wait for it."],
  b: [
    ["do", "Start", ["Two tubes of blood", "Rapid test here", "Second tube to Thimphu (JDWNRH or RCDC) for the 4th-generation test: **must** be sent", "Rapid test positive: HIV guideline, no PrEP", "Negative: PEP or fresh HIV? No: **start today**", "Later the 4th-generation test is positive: **stop PrEP, full treatment at once**"]],
    ["s", "During PrEP", ["Rapid test at month 1, 3, 6", "After that every 3 months, self-test and rapid test in turn: month 9 self-test, month 12 rapid test"]],
    ["s", "Self-test", ["Good for comfort between visits", "Positive: go to the HIV centre for the full test", "Done at home alone: **not** enough to start PrEP"]]],
  flag: ["Page 9 says a self-test outside a health facility is not used for planned visits; page 10 plans one for month 9. Safest: do this one **in** the facility or with a trained helper."],
  cmp: [["Why two tests?", "Rapid antibody test and 4th generation", "WHO: rapid tests alone are enough to start", "Bhutan is stricter. The antibody test misses the first 3 weeks or more; the 4th generation shortens this to about 2", "diff", ["whoprep22", "wholen25"]]],
  rel: [["hiv-test-interpretation", "Reading HIV tests"]] },

{ id: "pep", pg: "11–12", pdf: 18, t: "First: PEP needed? Fresh HIV?",
  one: ["Risk in the last **72 hours**: PEP for **28 days**, test, then PrEP **without a gap**. Fever, rash and sore throat after a risk: **wait and test again after 28 days**."],
  b: [
    ["do", "PEP", ["Sex without condom with a partner who has HIV, or with several partners; condom broke; shared needle; or on PrEP but tablets forgotten", "Within 72 hours, best **within 24**: PEP now", "28 days, HIV test negative: start PrEP the next day"]],
    ["s", "Signs of fresh HIV (acute infection; added, the booklet does not list them)", ["2 to 4 weeks after the risk", "Fever, sore throat, rash on the body, big nodes, tired, muscle pain, mouth ulcers, diarrhoea", "Looks like flu or glandular fever. **The antibody test may still be negative**"]],
    ["tb", "Signs of fresh HIV: what now?", ["Risk in the 14 days before the signs", "Do"], [["Yes, high", "**No PrEP.** 4th-generation test, condoms, test again after 28 days"], ["No, or low", "Think again, PrEP may start"]]]],
  flag: ["Figure 2 sends a person whose partner is **not known to have HIV** straight to PrEP. The text on the same page gives PEP also after sex without condom with several partners. Unknown is not negative: decide case by case, in doubt PEP."],
  cmp: [["PEP medicine", "See the national PEP guideline", "WHO 2024: tenofovir + lamivudine + **dolutegravir**, 28 days, as early as possible", "The same in <a href=\"#/bt/hiv\">Bhutan’s HIV guideline 2024</a>", "same", ["whopep24"]],
    ["Why not PrEP in fresh HIV?", "Two medicines are too weak", "WHO: the same; the virus learns to resist lamivudine", "Resistance then harms the later treatment", "same", ["whoprep22"]]] },

{ id: "fit", pg: "12", pdf: 19, t: "Who can take it, who not?",
  one: ["Over 15 years, **over 35 kg**, HIV-negative, kidney **60 or more**, and willing."],
  b: [
    ["s", "Can take", ["Age over 15 years, weight over 35 kg", "HIV-negative, no signs of fresh HIV", "Wants to take it, and comes for tests"]],
    ["red", "Not now", ["HIV-positive", "High risk in the last 72 hours: PEP first", "Fresh HIV suspected, risk in the last 14 days", "Allergy to tenofovir or lamivudine", "Creatinine clearance **under 60 ml/min**"]],
    ["s", "Not a reason against it", ["Pregnancy, breastfeeding", "Hepatitis B or C", "Alcohol, drugs", "Contraceptive pill, hormones, TB or malaria medicine"]]],
  flag: ["Page 17 says men with poor kidneys may choose the event scheme. This does **not** count under 60 ml/min: page 12 forbids tenofovir there."],
  cmp: [["Kidney limit", "60 ml/min", "WHO and most: 60 for this tablet. Tenofovir alafenamide (TAF) down to 30, not in Bhutan’s guideline", "Under 60: condoms, ask the specialist", "same", ["whoprep22"]]] },

{ id: "labs", pg: "12–14", pdf: 20, t: "Other tests at the start",
  one: ["Take all blood on day 1. **Only the HIV test decides on starting today**; the rest may come later."],
  b: [
    ["tb", "Test and answer", ["Test", "Normal", "Not normal"], [
      ["**Kidney** (creatinine)", "Go on", "Under 60: **phone, stop now**, repeat after 2 weeks; over 60 again: start"],
      ["**Hepatitis B** (HBsAg)", "Vaccinate if not done", "PrEP may start, **daily scheme**; doctor sees the liver. **Never stop suddenly**"],
      ["**Hepatitis C**", "Go on", "PrEP may start; refer for cure"],
      ["**Syphilis, gonorrhoea, chlamydia**", "Again after 6 months", "Treat, also the partner"],
      ["**Pregnancy**", "Contraception if wanted", "PrEP may start; link with antenatal care"]]],
    ["s", "Added: TPHA for syphilis", ["TPHA stays positive for life after treatment. Positive: **RPR** too, to see if it is active"]]],
  cmp: [["Kidney test", "Everybody, month 0, 3, then every 6 months", "WHO 2022: may be **left out under 30 years** without kidney disease; 30–49 once; from 50, with diabetes, high pressure or low clearance more often", "Test, but never delay the start for it", "diff", ["whoprep22"]]],
  rel: [["syphilis-serology", "Syphilis tests"], ["hepatitis-b-serology", "Hepatitis B tests"], ["hepatitis-c-serology", "Hepatitis C tests"]] },

{ id: "daily", pg: "17–19", pdf: 24, t: "How to take it: daily",
  one: ["**7 days before** the first risk, every day during it, **7 days after** the last one. For **everybody**; the only way for women and people who inject."],
  b: [
    ["dose", "Medicine", [["Tenofovir 300 mg + lamivudine 300 mg", [["Dose", "1 tablet once a day"], ["Food", "With or without"], ["Time", "Always the same hour"], ["How long", "As long as there is risk; no limit"]]]]],
    ["s", "Only the daily scheme for", ["Women", "Transgender women who take **oestrogen**", "Transgender men", "Whoever injects drugs", "Chronic hepatitis B"]],
    ["s", "Until day 7", ["Condom each time"]],
    ["tb", "Forgotten", ["When", "Do"], [["Remember the same day", "Take it now"], ["Remember next day", "Only the usual **one** tablet"], ["Over 2 days without", "Start new: 7 days again"], ["Many missed and a risk in the last 72 hours", "HIV test, **think of PEP**"]]]],
  flag: ["Page 17 allows two tablets in one day after a missed one, page 24 and the checklist say one. **One** is right.", "Pages 24 and 29: stop and think of PEP if a **man** missed 3 of 7 tablets, but for all **others** only after 5 of 7. This is probably **the wrong way round**: women need nearly every tablet (6–7 a week), men are still well protected with 4. For a woman with a risk, act already after 2 missed tablets."],
  cmp: [["Days until protected", "7 for all on the daily scheme", "WHO: men by sex: **2 tablets, 2–24 hours before**; all others 7 days", "A man on the daily scheme can also begin with 2 tablets and is safe the same day", "diff", ["whoprep22"]]] },

{ id: "event", pg: "17–19", pdf: 26, t: "How to take it: only around sex (2+1+1)",
  one: ["**2 tablets 2–24 hours before, 1 after 24 hours, 1 after 48 hours.** Only for people born male who do not take oestrogen, and only for sex."],
  b: [
    ["do", "One day of sex", ["**2 tablets**, at least 2 hours and at most 24 hours before", "**1 tablet** 24 hours after the first two", "**1 tablet** 48 hours after the first two"]],
    ["do", "Several days", ["2 tablets before the first day", "1 every day while it goes on", "Then **2 more days** after the last sex"]],
    ["s", "Good for men who", ["Know 2 hours before", "Have sex less than twice a week", "Have side effects with the daily scheme"]],
    ["red", "Not for", ["Women, transgender men, people on oestrogen", "Injecting drugs", "Chronic hepatitis B (Bhutan)"]],
    ["s", "Change", ["Event to daily: just go on, one each day", "Daily to event: 2 days after the last sex, then next time 2+1+1", "Tell the provider"]]],
  cmp: [["Hepatitis B", "Event scheme not allowed", "WHO 2022: may be used also with hepatitis B, with liver checks", "Stay with Bhutan’s safer rule: a gap in the medicine can wake the hepatitis", "diff", ["whoprep22"]],
    ["For whom", "Page 17: men who have sex with men. Table 3: all born male without oestrogen", "WHO: all born male without oestrogen, for sex", "Also right for a man with a woman who has HIV", "same", ["whoprep22"]]] },

{ id: "follow", pg: "14–16", pdf: 21, t: "Visits",
  one: ["Month **1, 3, 6, 9, 12**, then every 3 months. Without a negative HIV test **no new tablets**."],
  b: [
    ["tb", "What when", ["", "0", "1", "3", "6", "9", "12"], [
      ["HIV test", "✓", "✓", "✓", "✓", "✓", "✓"], ["PEP or fresh HIV?", "✓", "✓", "✓", "✓", "✓", "✓"], ["Talk, condoms, tablets", "✓", "✓", "✓", "✓", "✓", "✓"], ["Reasons against it", "✓", "", "", "", "", ""],
      ["Kidney", "✓", "", "✓", "", "✓", ""], ["Syphilis and others", "✓", "", "", "✓", "", "✓"], ["Hepatitis B and C", "✓", "", "", "", "", "yearly"]]],
    ["s", "Tablets", ["Day 0: tablets and condoms for 1 month. From month 1 on: tablets for **3 months** each time (figure 1)"]],
    ["s", "At each visit ask", ["How many tablets missed? When was the risk?", "Side effects?", "Still needed? Which scheme fits?", "Pregnancy wanted?"]],
    ["s", "Life does not fit the table", ["Travelling: give more, change the date", "Problem: come at any time", "Young people, alcohol, drugs: better every month at first"]]],
  flag: ["Table 2 has no cross for hepatitis B and C at month 12, but its text says once a year."] },

{ id: "stop", pg: "20–21", pdf: 27, t: "Stopping and starting again",
  one: ["Stop: **7 days** after the last risk (2 days for the event scheme). Start again: **always a new HIV test**. Hepatitis B: do not stop without a doctor."],
  b: [
    ["s", "Stop at once", ["HIV test positive: full treatment", "Kidney disease", "Medicine does more harm than good"]],
    ["s", "Stop when it suits", ["No more risk, or does not want it", "Partner with HIV suppressed for 6 months or more", "Cannot take it: look for another protection", "Another method"]],
    ["do", "When stopping", ["Write down why", "**HBsAg negative?** If positive: liver doctor first, the hepatitis can flare", "Test HIV, sexual infections, pregnancy", "Condoms, how to come back, PEP within 72 hours", "Protection is gone after about a week"]],
    ["s", "Start again", ["Before travel, new partner, sex work, end of a relationship", "HIV test as at the first start, also if the last one is under 3 months old", "Other tests only if they are due", "Again 7 days (or 2+1+1)"]]],
  flag: ["Page 20 names “a faithful relationship with a sero-discordant partner” as a reason to stop. This is only true **when the partner is suppressed**. Otherwise it is a reason to go on."] },

{ id: "side", pg: "22, 25", pdf: 29, t: "Side effects and kidney",
  one: ["1 in 10: nausea, cramps, headache, gone in a month. 1 in 200: creatinine rises, mostly by itself or after stopping it falls."],
  b: [
    ["s", "Help", ["Take it with food or at bedtime", "**Do not stop** before you have asked your provider", "Bone gets a little thinner, and recovers after stopping"]],
    ["do", "Creatinine is higher", ["**Repeat on another day**: 80% are normal then", "Confirmed and clearance under 60: stop", "Again after 1–3 months. Over 60: may start again", "Look for another cause if: over 1.5 times normal; not normal after 3 months; still rising a month after stopping", "Added: ask for ibuprofen, diclofenac, herbs, creatine powder; test urine for protein and sugar"]],
    ["s", "Serious reaction", ["Death, danger to life, hospital, disability", "Report to the national group (TAG) **within 24 hours**", "Unexpected ones: full report in 7 days if deadly or dangerous, otherwise 15 days"]]],
  flag: ["Page 22 gives 7 days for “fatal or life-threatening” and 15 days for “non-fatal life-threatening”. The second should be **not** life-threatening."] },

{ id: "special", pg: "23–24", pdf: 30, t: "Special situations",
  one: ["Safe in **pregnancy and breastfeeding**, safe with hormones, TB and malaria medicine."],
  b: [
    ["tb", "Who", ["Situation", "Remember"], [
      ["**Pregnant, breastfeeding**", "Daily. HIV caught now passes to the baby very easily, so protection counts double"],
      ["**Couple, one has HIV**", "PrEP is the bridge until the partner is suppressed for 6 months. Also when they want a child"],
      ["**Injecting drugs**", "Daily. Clean needles and methadone or similar are the base"],
      ["**Stimulants (amphetamine)**", "Tablets are easily forgotten: phone alarm, friend, more visits"],
      ["**Young people**", "Monthly contact, simple plan, no blame"],
      ["**Transgender**", "PrEP does not weaken hormones. With oestrogen: daily scheme"]]],
    ["s", "Other medicines", ["No problem: contraception, antidepressants, TB, malaria", "Added: careful with other medicines that harm the kidney: ibuprofen for a long time, gentamicin, amphotericin"]],
    ["s", "Alcohol and drugs", ["Do not weaken the tablet, but one forgets it"]]],
  rel: [["hiv-pregnancy", "HIV in pregnancy"], ["contraception-adult", "Contraception"]] },

{ id: "positive", pg: "25, 31", pdf: 32, t: "HIV test positive during PrEP",
  one: ["Stop PrEP, confirm, **start full treatment at once**. Two medicines alone make resistance."],
  b: [
    ["s", "Why does it happen?", ["HIV was there already at the start", "Tablets were not taken around the risk"]],
    ["do", "Do", ["Confirm by the national steps", "PrEP off, **treatment on**, no gap", "Report to the national group within 24 hours", "Added: resistance test if you can; viral load as usual"]],
    ["do", "Talk", ["Time for tears and anger", "Ask what HIV means to them", "Today a **normal length of life** with one tablet a day", "Undetectable = the partner cannot catch it", "Who had contact in the **last 72 hours**? They need PEP. It can be done without a name", "Bring them to the HIV clinic yourself"]]],
  flag: ["Page 31 calls an undetectable viral load a “functional cure”. It is **not** a cure: without medicine the virus comes back. Do not use this word."],
  rel: [["hiv-adult", "HIV, adults"]] },

{ id: "talk", pg: "27–31", pdf: 34, t: "What to say: checklists",
  one: ["Start, visit, stop: three short talks. Let the person **repeat the plan in their own words**."],
  b: [
    ["do", "At the start", ["Your risk and what PrEP can do", "Your scheme: when to begin, how to go on, how to end", "Condoms until protected, and against other infections", "Not a contraceptive", "Missed tablet: what to do", "Side effects: mild, one month", "Visits: month 1, then every 3 months", "Tablets dry, dark, away from children, **never share**"]],
    ["do", "At each visit", ["Any trouble getting here?", "Side effects, worries", "Missed tablets: why, what would help (alarm, key ring, tablet box, friend)", "Risk now", "Results of the tests", "Other health questions"]],
    ["do", "At the end", ["Why?", "Hepatitis B excluded", "Tests", "Condoms, PEP, clean needles", "**You can always come back**"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/prep.pdf", 7);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "prep", title: "PrEP, tablets that prevent HIV: Bhutan guideline 2024", pdf: PDF, topics,
subtitle: "Who gains, tests, daily and event schemes, visits, side effects, stopping and starting again, compared with WHO",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["hiv-pep-prep", "hiv-test-interpretation", "hiv-adult", "syphilis", "hepatitis-b-serology", "contraception-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For everybody who gives PrEP or meets people who could use it. Treatment of HIV, and PEP, are in <a href="#/bt/hiv">the HIV guideline</a>. Lines with “Added” are not in the booklet.</p>
<div class="glance">
<div><h4>Tablet</h4><p>Tenofovir 300 + lamivudine 300 mg, once a day.</p></div>
<div><h4>Start today if</h4><p>Rapid test negative, no risk in 72 hours, no fever or rash after a risk.</p></div>
<div><h4>Risk under 72 hours?</h4><p><b>PEP</b> 28 days, then PrEP.</p></div>
<div><h4>Daily</h4><p>7 days before, 7 days after.</p></div>
<div><h4>2+1+1</h4><p>Only born male, no oestrogen, only sex.</p></div>
<div><h4>Kidney</h4><p>60 ml/min or more.</p></div>
<div><h4>Visits</h4><p>Month 1, then every 3 months, always an HIV test.</p></div>
<div><h4>Hepatitis B</h4><p>Allowed; never stop suddenly.</p></div>
</div>
${chart("Can this person start PrEP today?", [s("Asks for PrEP, or answers yes to a risk question"), a, s("Rapid HIV test. Second tube for the 4th-generation test"), a, d("Rapid test?"), a, b([["Positive", e("Confirm, HIV treatment. No PrEP")], ["Negative", d("Risk in the last 72 hours?"), b([["Yes", e("PEP now, 28 days. Test negative: PrEP without a gap")], ["No", d("Fever, rash, sore throat, with a risk in the 14 days before?"), b([["Yes", e("No PrEP. Condoms, 4th-generation test, again after 28 days")], ["No", d("Over 35 kg, no known kidney disease, no allergy?"), b([["No", s("Other protection, ask the doctor")], ["Yes", ok("Start today. Condoms for 7 days")]])]])]])]]), a, s("Kidney, hepatitis B and C, syphilis and others: blood today, results later"), a, ok("Come back after 1 month")])}` },
top("what"),
top("ask"),
top("package"),
top("test"),
top("pep", chart("Risk in the last 72 hours", [d("Partner has HIV?"), a, b([["Yes", d("On treatment over 6 months and suppressed?"), b([["Yes", s("No PEP. PrEP possible")], ["No, not known", e("PEP now")]])], ["Not known", s("Several partners, sex work, injecting, wound, rape: PEP. Low risk: PrEP")], ["Surely negative", s("PrEP if there is a risk later")]]), a, s("PEP 28 days, HIV test"), a, b([["Negative", ok("PrEP the next day")], ["Positive", e("HIV treatment")]])]), drugs(["tld", "tenofovir + lamivudine + dolutegravir (PEP and treatment)"])),
top("fit", "", calc("egfrcalc", "Calculator: kidney function")),
top("labs"),
top("daily", chart("Which scheme?", [d("Woman, on oestrogen, injects drugs, or hepatitis B?"), a, b([["Yes", s("Daily: 7 days before, 7 days after")], ["No: born male, only sex", d("Sex less than twice a week and known 2 hours before?"), b([["Yes", s("2+1+1 or daily, free choice")], ["No", s("Daily")]])]]), a, ok("Changing later is allowed")])),
top("event"),
top("follow", chart("Visit during PrEP", [s("HIV test"), a, d("Result?"), a, b([["Positive", e("Stop, confirm, treat")], ["Negative", d("Tablets missed around a risk?"), b([["No", s("Go on")], ["Yes, under 72 hours", e("PEP, then PrEP again")], ["Yes, longer ago", s("Signs of fresh HIV? 4th-generation test, repeat after 28 days")]])]]), a, s("Side effects, kidney and infections by the table"), a, ok("Tablets for 3 months")])),
top("stop"),
top("side", chart("Creatinine is high", [s("Other day, new blood, well hydrated, no ibuprofen"), a, d("Clearance?"), a, b([["60 or more", ok("Go on, test again after 3 months")], ["Under 60", e("Stop PrEP, condoms")]]), a, s("After stopping: again in 1–3 months"), a, d("60 or more now?"), a, b([["Yes", ok("PrEP may start again")], ["No, or still rising", s("Kidney doctor, look for another cause")]])])),
top("special"),
top("positive"),
top("talk"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The booklet follows the WHO rules of 2022. Bhutan tests more (4th-generation test, kidney for all). New since then: an injection only <b>twice a year</b> (lenacapavir). One point in the booklet should be read with care: the number of missed tablets for women.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "PrEP or PEP?", "PrEP: before the risk, HIV-negative, two medicines. PEP: after a risk, within 72 hours, three medicines, 28 days.")}
${qa("Student", "Which tablet does Bhutan use?", "Tenofovir disoproxil 300 mg with lamivudine 300 mg.")}
${qa("Student", "Why test for HIV first?", "Two medicines cannot control an existing HIV. The virus becomes resistant and later treatment is harder.")}
${qa("Student", "What does 2+1+1 mean?", "Two tablets 2 to 24 hours before sex, one 24 hours and one 48 hours after the first two.")}
${qa("Student", "Why not 2+1+1 for women?", "Tenofovir reaches the tissue of the vagina more slowly and in smaller amounts than the rectum. It has not been shown to be safe.")}
${qa("Student", "Does PrEP protect from syphilis?", "No, and not from pregnancy. Condoms and tests stay important.")}
${qa("Intern", "Rapid test negative, creatinine comes in 5 days. Wait?", "No, start. If the clearance is under 60, phone and stop.")}
${qa("Intern", "She forgot yesterday’s tablet. Take two today?", "No, only today’s.")}
${qa("Intern", "He wants to stop today. Last sex 3 days ago, daily scheme.", "Four more tablets, until 7 days after the last sex. Look at the hepatitis B result first.")}
${qa("Intern", "Nausea since 5 days on PrEP.", "Usual. With food or in the evening, it goes within a month. Do not stop.")}
${qa("Intern", "He lost his PrEP tablets on a journey for 10 days and had sex without condom yesterday.", "PEP now, HIV test, then PrEP again after 28 days.")}
${qa("Doctor", "HBsAg positive, liver tests normal, wants PrEP.", "Yes, daily. Tenofovir also treats hepatitis B. Clinic for the liver; when PrEP ends, do not simply stop: follow the liver tests for months or go on with tenofovir.")}
${qa("Doctor", "Pregnant in week 10, husband has HIV, on treatment for 2 months.", "PrEP daily now and condoms, until he has been suppressed for 6 months. HIV test again and again in pregnancy and breastfeeding.")}
${qa("Doctor", "Clearance 55. He says 2+1+1 needs fewer tablets.", "No. Under 60 no tenofovir disoproxil in any scheme. Repeat, look for the cause, condoms; ask about other products.")}
${qa("Doctor", "Woman missed 3 tablets last week, sex without condom yesterday. The booklet allows up to 4 missed.", "Do not rely on this. Women need nearly all tablets. HIV test and think of PEP.")}
${qa("Doctor", "TPHA positive on PrEP, treated for syphilis 2 years ago.", "TPHA stays positive for life. RPR: a four-fold rise or new signs mean a new infection.")}
${qa("Case", "Sex worker, 24 years, wants PrEP. Last sex without condom 30 hours ago with an unknown client. Well.", O(["Rapid test; second tube to Thimphu", "Under 72 hours, unknown partner, many partners: PEP now", "Tests: kidney, hepatitis B and C, syphilis, pregnancy; vaccine for hepatitis B", "Day 28: HIV test, PrEP daily from the next day", "Contraception, condoms, contact of an outreach worker"]))}
${qa("Case", "Man, 30 years, sex with men about once a month, always planned, HBsAg negative, clearance 98.", O(["2+1+1 or daily: his choice", "Friday 18:00 two tablets, sex from 20:00", "Saturday 18:00 one, Sunday 18:00 one", "Sex again on Saturday night: one each day until 2 days after the last sex", "HIV test every 3 months, syphilis every 6 months"]))}
${qa("Case", "Man, 27 years, came for PrEP. Fever, rash and sore throat for 3 days. Sex without condom 2 weeks ago. Rapid test negative.", O(["Looks like fresh HIV; the antibody test can still be negative", "No PrEP", "4th-generation test today, viral load if possible; also syphilis", "Condoms: he is now very infectious", "Positive: treatment at once. Negative: test again after 28 days, then PrEP"]))}
${qa("Case", "Month 6 visit: rapid test positive. She took the tablets only at weekends.", O(["Stop PrEP, confirm the same day", "Treatment without a gap, resistance test if possible", "Pregnancy test, hepatitis B result", "Report to the national group within 24 hours", "Time to talk; partners of the last 72 hours: PEP"]))}` },
refs("prep", ["whoprep22", "wholen25", "whopep24", "whohiv21"])
]});
})();
