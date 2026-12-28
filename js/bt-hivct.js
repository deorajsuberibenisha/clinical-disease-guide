/* Bhutan guidelines: National guidelines for HIV Counseling and Testing, third edition 2021. Our own summary; pages are printed page numbers (PDF page = printed + 7) */
(function () {
const topics = [
{ id: "why", pg: "1–2", pdf: 8, t: "Why test? Bhutan in numbers",
  one: ["Of about 1,300 people thought to have HIV in 2020, only **741 were found**. Whoever is not found is not treated, and can pass it on."],
  b: [
    ["tb", "HIV in Bhutan, 1993 to December 2020", ["What", "Number"], [["Found", "741 (384 men, 357 women)"], ["Still missing", "559, or 43%"], ["Age", "25–49 years 70%, 15–24 years 14%, under 15 years 5%, over 50 years 10%"], ["Way", "Man–woman 93.9%, mother to child 5.3%, injecting 0.4%, blood given abroad 0.4%"]]],
    ["s", "Why people do not come", ["Fear and shame, not lack of a laboratory", "Many do not know that treatment works so well"]],
    ["s", "Aims", ["Find HIV early and start treatment", "Negative but at risk: <a href=\"#/bt/prep\">PrEP</a>, PEP, condoms, gel, clean needles", "One test for **HIV and syphilis** in antenatal care", "National aim: 95–100–95 by 2025, end of AIDS by 2030"]]],
  rel: [["hiv-adult", "HIV, adults"]] },

{ id: "fivec", pg: "2–4", pdf: 9, t: "The five Cs",
  one: ["**Consent, Confidentiality, Counselling, Correct result, Connection.** They count in every place, also in the bar, in the van and at home."],
  b: [
    ["tb", "What each C asks from you", ["C", "Do"], [
      ["**Consent**", "Explain, then ask. A spoken yes is enough. No is allowed. Nobody may force: not the health worker, partner, family, or outreach worker"],
      ["**Confidentiality**", "Tell nobody without the client’s yes. All staff who see names sign an agreement. Help the client to choose whom to tell: one trusted person often helps"],
      ["**Counselling**", "Short information before, alone or in a group, with a chance to ask alone. Good talk after the result, always"],
      ["**Correct result**", "Quality checks. Nobody “has HIV” before the reference laboratory has confirmed it"],
      ["**Connection**", "Positive: care and treatment, best **within 24 hours**, and partner testing. Negative: prevention"]]],
    ["s", "Standards for every site", ["Trained staff, also trained lay testers", "Written steps and a code of conduct", "Partner testing offered to everybody with HIV, always voluntary"]]],
  cmp: [["Forced testing", "Never", "WHO: the same, never", "Also not before a job, marriage or operation. Offer it, do not order it", "same", ["whohts24"]]] },

{ id: "where", pg: "5, 25", pdf: 12, t: "Testing in health facilities",
  one: ["Two ways: the client **asks** for it (VCT), or the health worker **offers** it (PIHCT). Offer it to all adults and adolescents, and always to the groups below."],
  b: [
    ["s", "Always offer", ["Inpatients, outpatients, emergency", "Pregnancy: **first and last trimester, and after birth**", "Sexual infection, hepatitis B or C, **tuberculosis**", "Before an operation or endoscopy", "Complaints nobody can explain", "Partner has HIV", "Blood donors", "People at higher risk, if they want"]],
    ["tb", "Who can do what", ["Place", "Tests"], [
      ["Primary health centre, small hospital", "Rapid test"],
      ["Information centre (HISC), also with van or at home", "Rapid test from blood or mouth"],
      ["Community site", "Mouth test by trained lay testers"],
      ["Private laboratory", "Rapid test"],
      ["District hospital", "Rapid test; some also ELISA and CD4"],
      ["National and regional referral hospital", "Rapid test, ELISA, CD4, viral load (GeneXpert)"],
      ["Royal Centre for Disease Control (RCDC)", "All, **confirms HIV**; test for babies, viral load"]]],
    ["s", "How to offer it (added)", ["“We offer an HIV test to everybody with TB. It helps us to treat you right. Is that all right?”"]]],
  flag: ["Page 25 calls the viral load a “PCR-DNA” test. The viral load measures **RNA**. For babies DNA or RNA can be used."],
  cmp: [["Test for the patient on the ward", "Offer to all", "WHO: in countries with little HIV, to those with a fitting illness, pregnant women, and people at higher risk", "Minimum: TB, sexual infections, hepatitis, pregnancy, unexplained weight loss, fever, shingles, thrush", "adds", ["whohts24"]]] },

{ id: "community", pg: "6–7", pdf: 13, t: "Testing in the community",
  one: ["Trained lay testers go to people who do not come. They do **one** test (A0) only to sort. **Reactive = go together to the health centre.**"],
  b: [
    ["s", "Who and where", ["Sex workers, men who have sex with men, transgender people, people who inject", "Bars, karaoke, clubs, events, mapped meeting places", "Offer other tests for sexual infections at the same time"]],
    ["do", "Test for triage", ["One rapid test, mostly from the **mouth**; blood from the finger if the programme allows it", "**Reactive**: say “needs a second test”, go with the client to the HISC or nearest health centre", "**Not reactive**: ask about the last 3 months, plan the next test, prevention"]],
    ["s", "Friends find friends (EPOA)", ["A member of the group invites people from their own circle", "When this circle is used up, a new person begins", "People with HIV can also do it, if they wish"]]],
  flag: ["The booklet writes “report HIV-negative” after one mouth test. Say also: “if you had a risk in the last 3 months, test again.”"],
  cmp: [["Lay testers", "Trained, with the mouth test, sometimes blood", "WHO: trained lay testers may do all rapid tests alone", "Fits; training and quality checks decide", "same", ["whohts24"]]] },

{ id: "self", pg: "7–9", pdf: 14, t: "Self-test",
  one: ["The client takes the sample, does the test and reads it, alone or with help. **A reactive self-test is not HIV yet.** Mouth test in Bhutan: OraQuick."],
  b: [
    ["tb", "Two ways", ["With help", "Alone"], [["Trained person shows it, before or during the test", "Instructions, video, telephone number of a counsellor"], ["Good for the first time, reading problems, fear", "Good for people who want to hide it. Call the counsellor for the result"]]],
    ["do", "After the test", ["**Reactive**: blood rapid test by a trained person", "Again reactive: reference laboratory", "Confirmed: care and treatment", "Not reactive at any step: prevention, test again if there was a risk in the last **12 weeks**"]],
    ["red", "Not right for", ["People **already on HIV treatment**: may look negative", "Risk under 72 hours: **PEP**, do not wait for a self-test", "Added: babies and small children"]]],
  cmp: [["Who may have one", "Mostly people at higher risk; a counsellor always helps with the result", "WHO 2024: for everybody, also at the clinic, pharmacy, online; also double tests for HIV and syphilis", "Trust people to do it; make the second test easy", "adds", ["whohts24"]]],
  rel: [["hiv-test-interpretation", "Reading HIV tests"]] },

{ id: "partner", pg: "10–13, 41–42", pdf: 17, t: "Partner testing (index testing)",
  one: ["Offer the test to **sex partners, people who shared needles, and children** of a person with HIV. In Bhutan the second-best way to find HIV. Always voluntary; **never give a name**."],
  b: [
    ["tb", "Four ways to tell", ["Way", "Who tells"], [
      ["**Client** (passive)", "Client tells and sends the partner"],
      ["**Contract**", "Client promises to tell **within 30 days**; after that the counsellor helps"],
      ["**Provider**", "Counsellor calls or visits, says no name"],
      ["**Together** (dual)", "Client and counsellor tell together"]]],
    ["do", "Six steps", ["Explain why, at the talk after the result", "List partners, needle partners, children; for a child with HIV the **parents**", "For **each** partner ask about violence", "Choose the way for each one", "Contact them, up to 3 tries by phone or visit", "Write down: told? tested? result? treatment started? Too early after the risk: test again"]],
    ["s", "Promise the client", ["The partner does not hear your name or result", "You will not hear the partner’s result", "Your care stays the same, also if you say no"]],
    ["s", "“Who gave you my name?”", ["“I am not allowed to say. We offer this test to many people. It is for your health.”"]]],
  flag: ["How far back to ask: the text says 3 months, figure 4 says 14 days, the form in annex 3 says **12 months**. Better long than short: 12 months, or since the last negative test.",
    "Page 10 lets the counsellor begin after 30 days **without** the client. Annex 1 says: ask the client first and get a yes. Keep to the **yes**, and speak with the programme if somebody is in danger.",
    "Page 13 calls the result form annex 5; it is annex 7."],
  cmp: [["Without consent", "After 30 days possible (page 10)", "WHO: partner services are **always voluntary**; pressure drives people away", "Ask again kindly. Do not contact secretly", "diff", ["whohts24"]],
    ["Whom to reach", "Sex and needle partners, children", "WHO 2024: also friends and others of the same circle (social network)", "A client may invite friends too, with no names given", "adds", ["whohts24"]]] },

{ id: "ipv", pg: "12, 46–47", pdf: 19, t: "Violence: ask before you tell a partner",
  one: ["Ask four questions about **each** partner. One yes = look for a safer way, or **do not** tell this partner now."],
  b: [
    ["do", "“Your safety matters to us. We ask everybody:”", ["Has this partner ever hit, kicked, slapped or hurt you?", "Ever threatened to hurt you?", "Ever forced you to something sexual you did not want?", "Ever threatened you in another way: leaving, no money, taking the children?"]],
    ["red", "If yes", ["Leave this partner out, or let the counsellor tell without a name if the client feels safe", "Partner is the only one possible? Then no name also gives it away: **do not tell now**", "Offer help: One Stop Crisis Centre, RENEW, police if the client wishes (added)", "Injury or rape: treat, PEP within 72 hours"]]],
  flag: ["The step on page 12 has three questions, the form in annex 5 has four. Ask **all four**."],
  rel: [["hiv-pep-prep", "PEP and PrEP"]] },

{ id: "online", pg: "14–15", pdf: 21, t: "Counselling online",
  one: ["Risk check, chat and booking by phone, for those who are afraid to come."],
  b: [
    ["s", "How", ["Link by SMS or chat to people at risk, partners, friends", "Online: questions about risk, choice of place and time", "Then: self-test, community test or health centre"]],
    ["s", "Take care (added)", ["Never write a result or “HIV” in a chat others may see", "Use the service account, not your private one"]]] },

{ id: "pre", pg: "16", pdf: 23, t: "Before the test: short information",
  one: ["A few minutes are enough. Long counselling before the test only keeps people away."],
  b: [
    ["do", "Say", ["Why it is good to know, and what happens if nobody knows", "What positive and negative mean", "Treatment early = healthy life; **undetectable = no transmission by sex**", "**Tell me if you already know that you have HIV or take treatment**: the test may be wrong", "Where treatment is given", "Telling the partner helps; we can assist", "How to stay negative", "The result stays between us", "You may say no. Your other care stays the same", "Any danger for you if somebody hears of it?", "Questions? Then: “Is it all right to do the test?”"]]] },

{ id: "post", pg: "17–18", pdf: 24, t: "After the test: giving the result",
  one: ["In person, alone, calm and **straight**. Check name and result first. Do not hand out the result on paper."],
  b: [
    ["tb", "Three results", ["Result", "Say and do"], [
      ["**Reactive** (first test)", "“This test needs a second one. It is not yet a diagnosis.” Private room. Give a day for the answer, take a phone number, condoms until then"],
      ["**Negative**", "“No HIV found.” Risk in the last 3 months: test again. Plan for safer sex, needles, breastfeeding. PrEP? Very afraid and not convinced: mental health specialist"],
      ["**Confirmed positive**", "“You have HIV.” Then silence. Follow the steps below"]]],
    ["do", "Confirmed positive", ["Is the client ready to hear it?", "Say it in one clear sentence", "**Wait.** Tears, anger, silence, disbelief are all normal", "Listen, do not argue, do not take it personally", "“Today people with HIV live a normal life with one tablet a day”", "Questions; correct wrong ideas", "Who can be with you today? How do you get home?", "**Ask directly about thoughts of suicide**; if yes do not leave alone, same-day help", "Partner, safer sex, food, rest, sport", "Treatment today or tomorrow, next date in the hand"]]],
  flag: ["Page 17 allows a reactive result by telephone if the client insists. Then add: is anybody there with you, are you safe, and when can you come?"],
  rel: [["hiv-adult", "HIV, adults"]] },

{ id: "link", pg: "19–20", pdf: 26, t: "Connection: a test without the next step is useless",
  one: ["Confirmed HIV: treatment **at once, at any CD4**. Not ready: keep contact, again within **30 days**."],
  b: [
    ["s", "Negative, risk goes on", ["Next test, condoms and gel, PrEP, PEP, clean needles, treatment for opioid use"]],
    ["do", "Positive", ["Talk after the result", "Risk history (case-based surveillance), partner testing", "Blood: CD4, viral load, liver, kidney", "**HIV treatment, do not wait for the CD4**", "**CD4 200 or less**: search for advanced disease (TB, cryptococcus)"]],
    ["s", "Bring back", ["Found before “treat all” and never treated", "Not ready then", "Stopped treatment: CD4, viral load, new start"]]],
  flag: ["The booklet gives CD4 in “cells/ml”. It is cells/**mm³** (µl)."],
  cmp: [["How quickly", "At once; care within 24 hours", "WHO: within 7 days, same day if ready and no sign of TB or meningitis", "Headache, stiff neck, cough, fever: look first", "same", ["whohiv21"]]] },

{ id: "window", pg: "21–22", pdf: 28, t: "The virus, and when a test finds it",
  one: ["Nothing is found in the first **7–10 days**. A 4th-generation test finds 95% after about **4 weeks**. Safe answer: **3 months** after the risk."],
  b: [
    ["tb", "Time after infection", ["Phase", "Time", "What can be found"], [
      ["Blind phase (eclipse)", "Day 0 to 7–10", "Nothing"],
      ["Fresh HIV (acute)", "From about day 10", "First RNA, a little later p24 antigen. **Very infectious**"],
      ["Antibodies come", "About a week after the antigen, or later", "4th generation, then rapid test"],
      ["End of the window", "4 weeks: 95% (4th generation); 3 months: over 99.9%", "All tests"],
      ["Recent HIV", "First 6 months", ""]]],
    ["tb", "Tests", ["Test", "Finds"], [["Rapid test, finger or mouth", "Antibody"], ["4th-generation ELISA", "Antibody **and** p24 antigen"], ["PCR (NAAT)", "The virus itself: babies, viral load"]]],
    ["s", "HIV-1 and HIV-2", ["HIV-1: nearly all in the world, group M", "HIV-2: West Africa, weaker, slower; also leads to AIDS", "Added: HIV-2 does not react to nevirapine and efavirenz"]],
    ["s", "Late treatment or tablets left out", ["More virus, more transmission, resistance, dearer medicine with more side effects"]]],
  flag: ["Page 22 still has a note of the authors in the text (“Revise/validate the test kit and window period, 21 days to 3 months”). Use: 4 weeks first answer, 3 months final."],
  cmp: [["Final negative", "3 months", "4th generation: many countries accept 6 weeks (45 days). Mouth tests: 3 months", "Bhutan’s 3 months fits every test. After PEP or during PrEP follow those guidelines", "diff", ["whohts24"]]],
  rel: [["hiv-test-interpretation", "Reading HIV tests"]] },

{ id: "algo", pg: "23–24, 27–28", pdf: 34, t: "Laboratory: three tests, one diagnosis",
  one: ["**A1, A2 and A3 all reactive = HIV.** Anything else: negative, or “not clear”, then again in **14 days**. For age over 18 months."],
  b: [
    ["tb", "The three tests in this booklet", ["Step", "Test", "Where"], [["A1", "Rapid test from blood (Determine HIV 1/2) or mouth", "First place"], ["A2", "Particle agglutination (GPA)", "Confirming laboratory"], ["A3", "4th-generation ELISA", "Confirming laboratory"]]],
    ["tb", "Reading it", ["A1", "A2", "Then", "Report"], [
      ["−", "", "", "**Negative**"],
      ["+", "+", "A3 +", "**Positive**"],
      ["+", "+", "A3 −", "**Not clear**: again in 14 days"],
      ["+", "−", "A1 again −", "**Negative**"],
      ["+", "−", "A1 again +", "**Not clear**: again in 14 days"]]],
    ["s", "Remember", ["Repeat a reactive A1 at your place, then send the blood", "Private laboratory or community: second test at the HISC or health centre first", "**Sensitive** test: misses few. **Specific** test: few false alarms"]],
    ["s", "Why three? (added)", ["In Bhutan 2 in 1,000 have HIV. Test 1,000 with a test that is 99% specific: about 10 false alarms and 2 true ones. **One reactive test is more often wrong than right**"]]],
  flag: ["Page 24 says an unclear result is repeated after **6 weeks**, page 28 says **14 days**. Take 14 days, as WHO.",
    "The newer <a href=\"#/bt/hiv/test\">HIV guideline 2024</a> uses ELISA as A2 and particle agglutination as A3. The laboratory follows the newer one; for you nothing changes."],
  cmp: [["Number of tests", "Three reactive", "WHO: three for all countries since 2019", "Two rapid tests are no longer enough", "same", ["whohts24", "whohiv21"]],
    ["Before treatment", "Not mentioned", "WHO: test once more with a **new blood sample** before treatment, against mixed-up tubes", "Do it on the day of the start, but do not wait for it", "adds", ["whohts24"]]] },

{ id: "sample", pg: "23–24, 26–27", pdf: 30, t: "Taking and sending blood",
  one: ["Three layers, cold (2–8 °C), form outside the inner bag. Serum lasts **1 week** in the fridge, the box **48 hours** with 4 ice packs."],
  b: [
    ["do", "From the vein", ["Clean, take 3–4 ml", "Centrifuge there: stand 20–30 minutes, spin, separate", "No centrifuge: leave overnight at room temperature until clear serum stands on top"]],
    ["do", "From the finger", ["Ring finger, alcohol, **let it dry**", "New lancet, side of the fingertip (added), press gently", "50 µl for each test (HIV, syphilis, HBsAg)"]],
    ["do", "Packing", ["Tube closed, in absorbent paper, rubber band = layer 1", "Zip bag = layer 2; form in a **second** zip bag: dry", "Cold box with 4 ice packs = layer 3", "Outside: “Biological Substance, Category B”, name, address, telephone", "Send quickly, call the laboratory (added)"]]],
  flag: ["The booklet itself says that the vaccine cold box is not what WHO recommends, but is used because it is there. Never put blood and **vaccines** in the same box or fridge (added)."] },

{ id: "baby", pg: "28–29", pdf: 35, t: "Babies of mothers with HIV",
  one: ["Under 18 months the mother’s antibodies confuse the rapid test. Need: **PCR**. Positive: treat **at once**, second sample on the way."],
  b: [
    ["tb", "When and what", ["Age", "Test", "Then"], [
      ["As early as possible after birth", "PCR (JDWNRH)", "Positive: treatment now, second sample. Negative: again after 4 weeks"],
      ["4–6 weeks", "PCR", "All exposed babies, also if the mother’s state is unknown"],
      ["9 months or later", "Rapid test", "Positive: PCR. Negative: again after a month"],
      ["18 months", "Rapid test", "Final answer"]]],
    ["tb", "Viral load", ["Who", "When"], [["Pregnant", "At start, within 6 months, then yearly"], ["All others", "At 6 months, then yearly"]]]],
  flag: ["Table 3 calls a baby negative after two rapid tests from 9 months on. This is only safe if it had **no breast milk for 3 months**. Still breastfed: test again 3 months after the last milk.",
    "In pregnancy a yearly viral load is far too seldom. Follow the <a href=\"#/bt/hiv/preg\">HIV guideline 2024</a>.",
    "Table 2 gives the viral load in “copies/mm³”; it is copies/**ml**."],
  cmp: [["At 9 months", "Rapid test first", "WHO 2021: **PCR** at 9 months, because a rapid test misses new infections", "Send a PCR if you can, above all if breastfed", "diff", ["whohiv21"]]],
  rel: [["hiv-child", "HIV, children"], ["hiv-pregnancy", "HIV in pregnancy"]] },

{ id: "dual", pg: "29–31", pdf: 36, t: "One test for HIV and syphilis in pregnancy",
  one: ["One drop, two answers, at the **first** antenatal visit. HIV line: go on with A2, A3. **Syphilis line: treat the same day.**"],
  b: [
    ["tb", "Reading it", ["HIV", "Syphilis", "Do"], [
      ["−", "−", "Negative, but think of the window"],
      ["+", "−", "A2 and A3. Syphilis probably negative"],
      ["−", "+", "Syphilis now or in the past: RPR, ask about treatment, treat"],
      ["+", "+", "Both ways"]]],
    ["s", "Good", ["Quick, cheap, one prick, less waste, less transport"]],
    ["red", "Limits", ["Cannot tell old, treated syphilis from new", "Not for women **on HIV treatment**, or with **syphilis under treatment**: take RPR"]],
    ["s", "Treat (added)", ["**Benzathine penicillin 2.4 million units** into the muscle, before the RPR is back; partner too", "At least 4 weeks before birth, or the baby counts as untreated"]]],
  flag: ["Page 30 lists “for testing for HIV” as a reason **against** the double test. A word is missing. Meant is probably the **repeat** test for HIV alone."],
  cmp: [["When to treat syphilis", "After the final, confirming test", "WHO: in pregnancy **treat after the first positive rapid test**, same day, then RPR", "A dose too many harms little; a dose too late kills the baby", "diff", ["whosti21", "whohts24"]]],
  rel: [["syphilis-serology", "Syphilis tests"], ["syphilis", "Syphilis"]] },

{ id: "quality", pg: "9, 32, 36", pdf: 39, t: "Quality, stock and reports",
  one: ["Wrong results destroy lives. Control every day inside, and by RCDC from outside."],
  b: [
    ["tb", "Two controls", ["Inside", "Outside (EQA)"], [["From the sample to the report, by the staff, planned and written down", "RCDC sends known samples, tests again, or visits"]]],
    ["s", "Added: before you read a test", ["Expiry date, storage temperature, control line there? **No control line = no result**", "Read in the time window of the maker, not later"]],
    ["s", "Stock", ["Same brand everywhere, order early, watch the expiry", "Private laboratories: same kits"]],
    ["s", "Report", ["DHIS-2, checked every month", "Positive: register in the case-based form for follow-up"]]] },

{ id: "centre", pg: "33–35", pdf: 40, t: "Running a testing centre",
  one: ["Easy to find, friendly, private. Not like a hospital."],
  b: [
    ["tb", "Rooms", ["Room", "Why"], [["Reception, two waiting areas", "One before, one while waiting for the result"], ["Two counselling rooms", "Nobody waits, nobody listens"], ["Laboratory", "Samples and kits"], ["Examination room", "If there is a doctor"], ["Records", "**Locked**"], ["Toilets", "Staff and clients"]]],
    ["s", "Team", ["Trained counsellor leads; reception, laboratory, outreach, doctor if needed, helpers", "The first face counts: a bad word at reception and the client never comes back"]],
    ["s", "Hours", ["HISC: Monday–Friday 10–19, Saturday 10–13, then as clients need", "In the hospital: hospital hours"]]] },

{ id: "safe", pg: "37–40", pdf: 44, t: "Safe work and needle injury",
  one: ["Treat **every** drop of blood as infectious. Needle injury: wash, report, **PEP at once**."],
  b: [
    ["do", "Each client", ["Wash hands, new gloves, coat", "New lancet, straight into the sharps box", "Gloves off, wash hands", "Wipe the place with bleach every day and after each spill"]],
    ["red", "Never", ["Bend, break, recap or use again", "Shake or press the sharps box", "Fill over **¾**", "Sharps in a plastic bag or office bin", "Pipette by mouth; eat, drink, smoke; food in the test fridge"]],
    ["s", "Sharps box", ["Lid, thick walls, leak-proof, label, hole big enough for needles", "An empty bleach bottle also works", "Within reach; then burnt completely, under supervision"]],
    ["do", "After an injury (partly added)", ["Wash with soap and water; do not squeeze or cut. Eye: rinse with water", "Tell the person in charge, write it down", "Test source and yourself: HIV, hepatitis B, C", "**PEP within hours, at most 72**", "Hepatitis B vaccine state?", "Report to the programme"]]],
  rel: [["hiv-pep-prep", "PEP and PrEP"]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/hivct.pdf", 7);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "hivct", title: "HIV testing and counselling: Bhutan guideline 2021", pdf: PDF, topics,
subtitle: "Consent, who to test, self-test, partners, giving the result, the three laboratory tests, babies, syphilis, safety, compared with WHO",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["hiv-test-interpretation", "hiv-adult", "hiv-child", "hiv-pregnancy", "hiv-pep-prep", "syphilis-serology"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">How to offer an HIV test, read it, and tell the result. Treatment is in <a href="#/bt/hiv">the HIV guideline 2024</a>, prevention tablets in <a href="#/bt/prep">the PrEP guideline</a>. Where the two differ, the newer one counts. Lines with “Added” are not in the booklet.</p>
<div class="glance">
<div><h4>Ask first</h4><p>A spoken yes. No pressure, no secret test.</p></div>
<div><h4>One reactive test</h4><p>Not a diagnosis. <b>Three</b> tests must agree.</p></div>
<div><h4>Not clear?</h4><p>Again in 14 days.</p></div>
<div><h4>Window</h4><p>First answer 4 weeks, final 3 months after the risk.</p></div>
<div><h4>Risk under 72 hours</h4><p>PEP now, not later.</p></div>
<div><h4>Baby under 18 months</h4><p>PCR, not only the rapid test.</p></div>
<div><h4>Partner</h4><p>Ask about violence first. Never say a name.</p></div>
<div><h4>Positive</h4><p>Treatment at once, at any CD4.</p></div>
</div>
${chart("From the offer to the next step", [s("Short information, consent"), a, d("Risk in the last 72 hours?"), a, b([["Yes", e("PEP today; test today too")], ["No", s("Rapid test (A1)")]]), a, d("Result?"), a, b([["Not reactive", d("Risk in the last 3 months?"), b([["No", ok("Negative. Prevention")], ["Yes", s("Negative so far. Again at 4 weeks and 3 months. PrEP?")]])], ["Reactive", s("“Needs a second test”. Repeat A1, send blood for A2 and A3"), a, d("Three reactive?"), b([["Yes", e("HIV: talk, treatment, partners")], ["Not clear", s("Again in 14 days")], ["Negative", ok("Prevention")]])]])])}` },
top("why"),
top("fivec"),
top("where"),
top("community"),
top("self", chart("Self-test", [s("Self-test, with help or alone"), a, b([["Not reactive", ok("Prevention. Risk in the last 12 weeks: test again")], ["Reactive", s("Blood rapid test by a trained person"), a, b([["Not reactive", ok("Prevention, again if there was a risk")], ["Reactive", s("Reference laboratory"), a, b([["Positive", e("Care and treatment")], ["Negative", ok("Prevention")]])]])]])])),
top("partner", chart("Partner testing", [s("Client with HIV agrees"), a, s("List: sex partners, needle partners, children"), a, d("Violence from this partner?"), a, b([["Yes", e("Safer way, or leave out now. Offer help")], ["No", d("Who tells?"), b([["Client", s("Card and words to help")], ["Contract", s("30 days, then the counsellor asks the client again")], ["Counsellor", s("Phone or visit, no name")], ["Together", s("Both, in a quiet room")]])]]), a, d("Partner reached?"), a, b([["Yes", ok("Offer the test, write down the outcome")], ["No", s("Up to 3 tries, write it down")]])])),
top("ipv"),
top("online"),
top("pre"),
top("post"),
top("link"),
top("window"),
top("algo", chart("Three tests (over 18 months of age)", [s("A1"), a, b([["Not reactive", ok("HIV negative")], ["Reactive", s("A2"), a, b([["Reactive", s("A3"), b([["Reactive", e("HIV POSITIVE")], ["Not reactive", s("Not clear: again in 14 days")]])], ["Not reactive", s("Repeat A1"), b([["Not reactive", ok("HIV negative")], ["Reactive", s("Not clear: again in 14 days")]])]])]])]), calc("hivtestcalc", "Calculator: HIV test and window")),
top("sample"),
top("baby", chart("Baby of a mother with HIV", [s("PCR as early as possible after birth, and again at 4–6 weeks"), a, d("PCR?"), a, b([["Positive", e("Treatment today, second sample to confirm")], ["Negative", s("Preventive medicine as planned; test at 9 months")]]), a, d("Still breastfed?"), a, b([["Yes", s("Test again 3 months after the last milk")], ["No", ok("Rapid test at 18 months: final answer")]])])),
top("dual", chart("Double test in pregnancy", [s("One drop of blood, first visit"), a, b([["HIV line", s("A2 and A3 for HIV"), a, s("Do not wait long: treatment protects the baby")], ["Syphilis line", d("Treated before, with proof, no new risk?"), b([["Yes", s("RPR decides")], ["No, not known", e("Benzathine penicillin today, RPR, partner")]])], ["No line but control", ok("Negative. Again in the last trimester")], ["No control line", s("Not valid: new test")]])])),
top("quality"),
top("centre"),
top("safe", "", drugs(["tld", "tenofovir + lamivudine + dolutegravir (PEP)"], ["hepb_vaccine", "hepatitis B vaccine"])),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The booklet follows WHO 2019: five Cs, three reactive tests, self-test, partner testing. WHO renewed its advice in July 2024. The points to know: partner testing is only with consent, syphilis in pregnancy is treated after the first positive test, and babies need a PCR at 9 months.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "What are the five Cs?", "Consent, confidentiality, counselling, correct result, connection.")}
${qa("Student", "Must consent be written?", "No, a spoken yes is enough. But it must be free.")}
${qa("Student", "What is the window period?", "The time from infection until the test finds it. 4th generation about 4 weeks for 95%, final answer at 3 months.")}
${qa("Student", "Rapid test and 4th-generation test: what is the difference?", "The rapid test finds antibodies. The 4th generation also finds p24 antigen of the virus, and so finds HIV earlier.")}
${qa("Student", "Why does a baby need a PCR?", "The mother’s antibodies pass to the child and stay up to 18 months. The rapid test may then be positive without HIV.")}
${qa("Student", "What is VCT and PIHCT?", "VCT: the client asks. PIHCT: the health worker offers.")}
${qa("Intern", "One rapid test is reactive. What do you say?", "“This test needs a second one. I do not know yet if you have HIV.” Then repeat, send blood, give a date.")}
${qa("Intern", "A1+, A2−, A1 repeated +.", "Not clear. Again in 14 days, condoms until then.")}
${qa("Intern", "A1+, A2+, A3−.", "Not clear, again in 14 days. If there was a fresh risk or fever, think of fresh HIV: 4th generation and PCR.")}
${qa("Intern", "His test is negative; he takes HIV tablets from India.", "Treatment can make antibodies very low. Do not stop anything. Tell the laboratory, viral load, old papers.")}
${qa("Intern", "The brother calls and asks for the result.", "Say nothing, also not that a test was done. “I cannot speak about any patient.”")}
${qa("Doctor", "Patient with TB refuses the HIV test.", "Respect it, treat the TB. Explain at the next visit again why it matters: treatment, co-trimoxazole, timing.")}
${qa("Doctor", "Unconscious patient, suspected meningitis. Test without consent?", "If the result changes the treatment now and nobody can speak for the patient, a doctor may decide in the patient’s interest. Write down why; tell the patient later. The booklet does not cover this.")}
${qa("Doctor", "He has HIV and does not want to tell his wife.", "Ask what he fears. Offer: together, or contract with 30 days. Condoms, treatment, PrEP for her. No secret call; discuss with the programme if she stays in danger.")}
${qa("Doctor", "Syphilis positive on the double test, 20 weeks pregnant, never treated.", "Benzathine penicillin 2.4 million units today, RPR, partner. Do not wait for the RPR.")}
${qa("Doctor", "Baby 10 months, still breastfed, rapid test negative.", "Good, but not final. PCR if possible, mother’s viral load, test again 3 months after the last milk.")}
${qa("Case", "Woman, 27 years, first antenatal visit. Double test: HIV reactive, syphilis negative.", O(["Private room: “needs a second test”", "Repeat A1, blood for A2 and A3 today, marked urgent", "Three reactive: tell her, treatment at once, viral load", "Violence questions, then partner and older children", "Plan birth and the baby’s PCR"]))}
${qa("Case", "Man, 22 years, self-test reactive at home, calls you at night, crying.", O(["Listen. “It is good that you called. This is not yet a diagnosis”", "Alone? Thoughts of hurting yourself? If yes: somebody comes now", "Tomorrow blood test, name a time, go with him", "Reactive: reference laboratory. Not reactive: explain, prevention", "No sex without condom until then"]))}
${qa("Case", "Woman with HIV names two partners. The husband hit her last year.", O(["Husband: do not contact him without a safe plan. She decides", "Offer RENEW or the crisis centre, a safe phone number", "Second partner: counsellor calls without a name, if she agrees", "Children: offer the test", "Her treatment starts today in any case"]))}
${qa("Case", "Nurse pricks herself with a lancet used on a client. Rapid test of the client is reactive.", O(["Wash with soap and water", "PEP at once, do not wait for the confirmation", "Her tests now: HIV, hepatitis B, C; vaccine state", "Client’s confirmation. Negative: stop PEP", "Report; tests again as in the PEP plan; talk about condoms"]))}` },
refs("hivct", ["whohts24", "whohiv21", "whosti21"])
]});
})();
