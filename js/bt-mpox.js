/* Bhutan guidelines: National Guideline for Management of Mpox, 2nd edition, September 2024. Our own summary; pages are the printed page numbers (PDF page = printed + 1) */
(function () {
const topics = [
{ id: "basics", pg: "4–8", pdf: 5, t: "The illness and how it spreads",
  one: ["A pox virus that spreads by **close touch**: skin to skin, sex, kissing, breath at close range, bedding. A person is infectious from the first sign until **new skin has grown under every scab**."],
  b: [
    ["tb", "Facts", ["Question", "Answer"], [["Time from contact to illness", "1 to 21 days, usually within a week"], ["Types", "Clade I (Central Africa, worse) and clade II (milder, world outbreak of 2022). Clade **Ib** spreads easily between people"], ["Risk after contact with a case", "About 3% in all; up to 50% in the same house"], ["Deaths", "4 to 22% in African reports; 234 of 106,310 confirmed cases in the world, 2022 to August 2024"], ["Protection", "An old smallpox vaccine still helps after 25 years"]]],
    ["s", "Ways it spreads", ["**Person:** sores, body fluid, sex of any kind, kissing, talking or breathing close by", "**Things:** sheets, towels, clothes, needles", "**Animals:** bites, scratches, hunting, skinning, cooking or eating. Squirrels, pouched rats, dormice, monkeys", "**Mother to child:** through the placenta or at birth. It can cause stillbirth"]],
    ["s", "Who becomes very ill", ["Young children, pregnant women, weak immune system, above all HIV without treatment"]],
    ["s", "Bhutan, September 2024", ["No case. The risk is an ill traveller. India and Thailand had reported clade Ib"]]],
  cmp: [
    ["World emergency", "Declared 14 August 2024", "WHO: **ended on 5 September 2025**. The virus still spreads", "Keep asking about travel", "adds", ["whompox26"]],
    ["Death rate, clade I", "4 to 22% in Africa", "In a Congo trial with good hospital care: **1.7%**, with or without tecovirimat", "Good basic care saves lives, even without an antiviral", "adds", ["whompox26"]]],
  rel: [["mpox", "Mpox"]] },

{ id: "case", pg: "9–12", pdf: 10, t: "Who is a suspected case?",
  one: ["**Travel to an affected country in the last 21 days + unexplained rash and/or fever**, and no common cause fits. Report at once."],
  b: [
    ["s", "May also have", ["Headache, swollen lymph nodes, muscle pain, back pain, great weakness"]],
    ["tb", "Course", ["Phase", "When", "What"], [["Before the rash", "1 to 5 days", "Fever over 38 °C, headache, back pain, **swollen nodes** near the ear, neck, armpit or groin"], ["Rash", "2 to 4 weeks", "Spot, bump, blister, pus, scab. Deep, round, often with a dimple. Most on **face, palms, soles**; also mouth and genitals. From one to hundreds. Painful, then itchy. Scars may stay"]]],
    ["tb", "Mpox or chickenpox?", ["", "Mpox", "Chickenpox"], [["Lymph nodes", "Swollen", "Usually not"], ["Rash", "All at **one stage** in a place, deep", "**All stages together**, shallow"], ["Where", "Face, palms, soles, genitals", "Mostly trunk"], ["Speed", "Weeks", "Days"]]],
    ["s", "Think also of", ["Shingles, herpes, measles, hand-foot-mouth disease, molluscum, scabies, orf", "Syphilis, chancroid, gonorrhoea in the blood, lymphogranuloma", "Bacterial skin infection, drug or plant allergy, glandular fever"]],
    ["s", "Confirmed case", ["Suspected case with virus DNA found by PCR or sequencing"]]],
  cmp: [["New pattern", "Fever first, then rash everywhere", "Since 2022 many had **few sores**, on genitals, anus or mouth, sometimes with no fever before", "Ask about sex and look at the genitals. Mpox and syphilis can come together", "adds", ["whompox26"]]],
  flag: ["The definition needs travel. If mpox is already spreading in Bhutan, a patient without travel can have it. Ask RCDC if the picture fits."],
  rel: [["mpox", "Mpox"], ["chickenpox-child", "Chickenpox"], ["syphilis", "Syphilis"]] },

{ id: "test", pg: "12–13", pdf: 13, t: "Take the sample",
  one: ["**Two swabs from sores in different places, in one container.** Keep cold. Send to RCDC for PCR."],
  b: [
    ["do", "Steps", ["N95, eye protection, gown, gloves.", "Swab **two** typical sores from different places: one container.", "Roof of a blister: another container. Scabs: another.", "Throat swab as well if there is no sore. A negative throat swab does **not** rule it out.", "In the fridge or freezer within **1 hour**.", "Triple pack, label, form. RCDC or the nearest PCR laboratory, as soon as possible."]],
    ["s", "Also take", ["Blood count, kidney and liver tests, albumin"]],
    ["s", "Afterwards", ["PCR-positive samples go to a WHO reference laboratory for gene study"]]],
  cmp: [["HIV test", "Not in the list of tests", "WHO 2026: test **everyone** with suspected mpox for HIV, early", "Offer HIV and syphilis tests at the first visit", "adds", ["whompox26"]]],
  rel: [["hiv-adult", "HIV"]] },

{ id: "triage", pg: "13–15, 18", pdf: 14, t: "Screen, sort, and decide where to treat",
  one: ["Keep 1 metre away, mask on the patient, separate room. **One** danger sign or a high-risk patient: hospital. While cases are few, **every** confirmed case is treated in hospital isolation."],
  b: [
    ["tb", "Severe or high risk: one is enough", ["Group", "Look for"], [
      ["High-risk person", "Child (above all under 8 years), pregnant, weak immune system, poorly controlled HIV; eczema or burns"],
      ["Signs", "Vomiting, eats or drinks little, dry, neck nodes that block swallowing, **eye pain or bad sight**, hard breathing, confusion, sepsis, large liver"],
      ["Blood: **3 or more**", "High AST or ALT, high urea, high white cells, low platelets, low albumin"],
      ["Number of sores", "**100 or more**"]]],
    ["tb", "Count the sores", ["Level", "Sores"], [["Mild", "Under 25"], ["Moderate", "25 to 99"], ["Severe", "100 to 250"], ["Very severe", "Over 250"]]],
    ["s", "Home care: only in the red stage, and only if all are true", ["Mild, not high risk, can feed, wash and dress alone", "Own room with window and toilet; water and washing at home", "One healthy person to help", "Everyone understands how it spreads", "Weak people in the house have been thought of, and it is safe", "Social and mental needs are known"]],
    ["s", "At home, the health worker", ["Contacts the patient every day, by phone or visit", "Gives masks and gloves, paracetamol, food and skin advice", "Moves the patient to hospital if worse"]]],
  rel: [["mpox", "Mpox"]] },

{ id: "isolate", pg: "16–17", pdf: 17, t: "Isolation, cleaning and protection",
  one: ["Until **every scab has fallen and new skin has grown**, usually 2 to 4 weeks. No repeat PCR."],
  b: [
    ["s", "Health worker wears", ["Long gown, gloves, **N95**, goggles or face shield", "Support staff: plastic shoe covers and gum boots"]],
    ["s", "Patient, home or hospital", ["Single room, own toilet, door closed", "Medical mask, long sleeves and trousers when someone is near. **Alone: skin dry and open**", "Wash hands often, above all after touching sores", "Share nothing: sheets, towels, cups, spoons", "Roll the sheets, never shake. Wash own clothes apart. Cover the sofa", "Stay away from pets", "Waste in strong tied bags"]],
    ["s", "Helper at home", ["One healthy person. Mask, gloves, gown; 1 metre away; wash hands", "Others do not go in"]],
    ["s", "Hospital also", ["Own thermometer and cuff for this patient", "Leave the room only for needed care. No visitors, but let the parents of a child stay", "**0.5% bleach** for surfaces and linen; touch points often", "All waste: biohazard bag, burn"]]],
  cmp: [
    ["Mild illness at home", "Stay alone in a room until healed", "WHO: need not stay alone, **if** all sores are covered and a mask is worn near others", "In Bhutan isolate as the guideline says", "diff", ["whompox26"]],
    ["Mask of the health worker", "N95 for all", "WHO: gown, gloves, medical mask, perhaps eye protection. N95 for bad air, mouth sores or weak immunity; always when chickenpox or measles is possible", "N95 is safe. If there are few, keep them for these cases", "diff", ["whompox26"]],
    ["After healing", "No sex until the scabs are gone", "WHO: **condoms for 12 weeks** after recovery", "Tell every patient", "adds", ["whompox26"]]],
  rel: [["mpox", "Mpox"]] },

{ id: "care", pg: "17–18", pdf: 18, t: "Skin, pain and sores",
  one: ["Wash gently, keep dry, do not scratch. Treat pain step by step. **Antibiotics only if the skin is infected.**"],
  b: [
    ["tb", "Care", ["Problem", "Do"], [
      ["Sores", "Gentle washing, clean and dry. Vaseline gauze on raw skin. Look for infection each day"],
      ["Pain, fever", "Paracetamol, ibuprofen; then tramadol; then morphine"],
      ["Itch", "Antihistamine"],
      ["Mouth", "Salt water at least 4 times a day, antiseptic rinse, lidocaine gel"],
      ["Genitals, anus", "Sit in warm salt water, lidocaine on the skin, stool softener if the rectum is sore"],
      ["Pus, deep infection", "Open and drain; surgeon"]]],
    ["red", "Watch for", ["Sepsis, pneumonia, encephalitis", "**Eye sores: can blind**", "Swelling in the throat, abscess behind it", "Dehydration, wrong salts"]]],
  cmp: [
    ["Cleaning", "Gentle washing", "WHO 2026: **soap and clean water or saline**. Antiseptic only for genitals, anus or skin folds, for example", "No daily antiseptic on whole skin", "adds", ["whompox26"]],
    ["Antibiotics", "Watch for infection", "WHO 2026: not as a routine, not even as a cream. Infected skin: co-amoxiclav, cefalexin or cloxacillin by mouth, by vein if severe", "Weak immunity: a lower threshold", "adds", ["whompox26"]],
    ["Eye", "Named as a danger", "WHO 2026: **no steroid drops**. Trifluridine drops if possible in a study. Moisten the eye", "Red or painful eye: eye doctor the same day", "adds", ["whompox26"]]],
  flag: ["Page 17 says “rash should not be covered”, page 16 says cover it when others are near. Both are right: **open when alone, covered when someone is near**."],
  rel: [["mpox", "Mpox"], ["ssti-adult", "Skin infection"]] },

{ id: "antiviral", pg: "18–19", pdf: 19, t: "Antiviral: tecovirimat",
  one: ["No medicine is proven. **Good basic care comes first.** Ask the infectious disease specialist about tecovirimat in severe illness or high risk."],
  b: [
    ["s", "Discuss with an expert", ["Severe: bleeding, sores that join, sepsis, encephalitis, hospital care needed", "HIV or other weak immunity, cancer treatment, transplant", "Under 8 years, pregnant", "Complication, or sores in the eye, mouth, genitals or anus"]],
    ["tb", "Doses in the guideline", ["Weight", "By mouth, every 12 hours, 14 days", "By vein, over 6 hours, every 12 hours"], [["3 to under 13 kg", "Not given", "6 mg/kg"], ["13 to 25 kg", "200 mg", "6 mg/kg"], ["25 to 35 kg", "400 mg", "6 mg/kg"], ["35 to 40 kg", "400 mg", "200 mg"], ["Over 40 kg", "600 mg", "200 mg; 300 mg over 120 kg"]]]],
  cmp: [
    ["Does tecovirimat work?", "First trial: no faster healing; others go on", "WHO 2026: the antiviral advice is **being revised**. The Congo trial showed the same deaths with and without it", "Do not wait for it. It is not on Bhutan’s medicines list", "adds", ["whompox26"]],
    ["HIV", "Named as high risk", "WHO: **strong** advice to start HIV treatment fast, within 7 days, the same day if possible", "The most useful antiviral for these patients is HIV treatment", "adds", ["whompox26"]]],
  rel: [["hiv-adult", "HIV"]] },

{ id: "mother", pg: "8, 18", pdf: 9, t: "Pregnant, breastfeeding, newborn",
  one: ["High risk: treat in hospital with an obstetrician. The Bhutan guideline says little here; the steps below are from WHO."],
  b: [["s", "From Bhutan", ["The virus can cross the placenta: stillbirth, sick newborn", "A pregnant woman counts as high risk"]]],
  cmp: [
    ["Birth", "Not written", "WHO 2026: caesarean or induction only for the **usual reasons**. Watch mother and baby more often", "Mpox alone is no reason to operate", "adds", ["whompox26"]],
    ["Breastfeeding", "Not written", "WHO: **go on breastfeeding**. Wash hands, mask, cover the sores, limit other contact until healed", "If she cannot, express milk to keep it flowing", "adds", ["whompox26"]]],
  rel: [["mpox", "Mpox"]] },

{ id: "contacts", pg: "10, 21", pdf: 22, t: "Contacts: 21 days",
  one: ["**One case is an outbreak.** Find every close contact, ask daily about fever and rash for **21 days** after the last contact."],
  b: [
    ["tb", "Close contact", ["Who", "Means"], [
      ["Sex partner", "Any sexual contact since the first signs"],
      ["Same house", "Lives there, or shared bed, clothes or spoons, or cared for the patient"],
      ["Health worker", "Without right protection: touched sores, or face to face **over 3 hours** within **2 metres**; needle injury; splash; aerosol procedure"],
      ["Laboratory", "Splash, needle injury, aerosol"],
      ["Others", "Case by case: next seat on a long journey, shared things"]]],
    ["do", "What a contact does", ["Checked at least daily for 21 days.", "Gives no blood, organs, tissue or semen.", "Small children may have to stay away from day care.", "**Unprotected health worker: off work**, watched for 21 days.", "Fever or rash: isolate and test."]],
    ["s", "Report", ["Suspected case: NEWARS, “immediately notifiable”, at once", "The rapid response team investigates every single case, back to the source and forward to contacts"]]],
  rel: [["mpox", "Mpox"]] },

{ id: "vaccine", pg: "20", pdf: 21, t: "Vaccine",
  one: ["No mass vaccination. For people at high risk, and after contact: best **within 4 days**, up to **14 days** if still well."],
  b: [["s", "Who, in an outbreak", ["Health workers at risk", "Same house or close community as a case, children too", "People with many sex partners, men who have sex with men; sex workers and clients"]]],
  cmp: [["Doses of MVA-BN", "Not written", "WHO 2024: **2 doses** of 0.5 mL under the skin, 4 weeks apart. When there is little: one full dose, or 2 small doses of 0.1 mL into the skin, 4 weeks apart, from 18 years", "Not in Bhutan’s programme. Ask the Department of Public Health", "adds", ["whomva24"]]],
  rel: [["mpox", "Mpox"]] },

{ id: "mind", pg: "19–22", pdf: 20, t: "Mind, shame and talking with people",
  one: ["Alone for weeks, afraid and scarred: **ask about mood and about thoughts of self-harm.** Helplines: **1010** mental health, **1098** violence."],
  b: [
    ["s", "Do", ["Look for fear and depression. Basic support, breathing and sleep exercises, talking therapy", "Phone counselling when a visit is not possible", "Still low after healing: refer", "Scars: support goes on after recovery"]],
    ["s", "Who leads", ["The PEMA leads mental health; in the district the CMO, counsellors and outreach workers"]],
    ["s", "Tell the public", ["Rash with fever: call a health worker, stay apart, no sex, oral sex too", "Carers: mask, clean what was touched", "Rash during or after a journey: say where you were", "**No blame.** Anyone can catch it"]]],
  rel: [["depression-adult", "Depression"]] },

{ id: "stages", pg: "8–9, 23–26", pdf: 24, t: "The country’s four stages",
  one: ["Green, yellow, orange, red. The stage decides testing, isolation and who may stay at home."],
  b: [
    ["tb", "Stages", ["Stage", "Means", "Main actions"], [
      ["**Green**", "No case in Bhutan, few countries hit", "Train staff, find rooms for isolation, buy PCR reagents, daily life goes on. Expert group monthly or as needed"],
      ["**Yellow**", "No case here, but in a neighbouring country", "Screen at the borders, test suspects, prepare wards, travel advice, vaccine for high risk if possible. Expert group twice a week"],
      ["**Orange**", "Single cases, no spread", "Isolate, trace, contacts in home quarantine, active search, hotline, vaccine for high risk"],
      ["**Red**", "Spread in the community", "Mass screening, more beds, **mild cases at home**, limit crowds, vaccine for high risk and contacts, whole society"]]]],
  flag: ["For green the original says “TAG meeting: once a” and the word is missing. We read it as once a month; it is not certain."],
  rel: [["mpox", "Mpox"]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/mpox.pdf", 1);
CDG_BT.chapter({ g: "mpox", title: "Mpox: Bhutan guideline 2024", pdf: PDF, topics,
subtitle: "Recognise, isolate, test, treat and trace, compared with the new WHO guideline of September 2026, with flowcharts and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["mpox", "chickenpox-child", "varicella-adult", "hiv-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rash or fever after a journey: <b>mask, separate room, swab, report.</b> Most people heal in 2 to 4 weeks with good skin care and pain relief.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Travel in 21 days + rash or fever.</p></div>
<div><h4>Sign</h4><p>Swollen nodes; deep sores on face, palms, soles, genitals.</p></div>
<div><h4>Test</h4><p>2 sores swabbed, PCR at RCDC. HIV test too.</p></div>
<div><h4>Protect</h4><p>N95, eyes, gown, gloves.</p></div>
<div><h4>Isolate</h4><p>Until new skin has grown.</p></div>
<div><h4>Pain</h4><p>${dr("paracetamol", "Paracetamol")}, ${dr("ibuprofen", "ibuprofen")}, then ${dr("tramadol", "tramadol")}, then ${dr("morphine", "morphine")}.</p></div>
<div><h4>Contacts</h4><p>21 days, every day.</p></div>
<div><h4>Danger</h4><p>Eye pain, sepsis, 100 sores or more, pregnant, child, HIV.</p></div>
</div>
${chart("Rash or fever after travel", [e("Mask on the patient, 1 metre away, separate room"), a, d("Fits the case definition?"), a, b([["Does not fit", ok("Usual care")], ["Fits", e("Report in NEWARS. PPE. Swab 2 sores, blood tests, HIV test")]]), a, d("High-risk person, danger sign, 3 bad blood tests, or 100+ sores?"), a, b([["Any of these", e("Hospital isolation, ICU if needed. Specialist. Ask about antiviral")], ["None", d("Which stage is the country in?"), b([["Green, yellow, orange", s("Hospital isolation for every confirmed case")], ["Red", s("Home, if all home rules are met. Daily check")]])]]), a, s("Skin, pain, food, drink, mind"), a, s("Trace contacts, 21 days"), a, ok("All scabs gone and new skin: free. Condoms 12 weeks (WHO)")])}
<p>Built on ${P(14)} and ${P(15)}.</p>` },
{ top: "basics" }, { top: "case" }, { top: "test" }, { top: "triage" }, { top: "isolate" }, { top: "care" }, { top: "antiviral" }, { top: "mother" },
{ top: "contacts", pre: chart("A contact of a case", [d("Fever or rash now?"), a, b([["Yes", e("Isolate, PPE, swab, report")], ["No", s("Watch every day for 21 days from the last contact")]]), a, d("Health worker without right protection?"), a, b([["Yes", s("Off work for 21 days")], ["No", s("Daily check. No blood donation")]]), a, d("Days since contact, and is vaccine available?"), a, b([["Under 4 days", ok("Best time for the vaccine")], ["4 to 14 days, well", s("Can still be given")], ["More than 14 days, or ill", s("No vaccine as protection")]])]) },
{ top: "vaccine" }, { top: "mind" }, { top: "stages" },
{ id: "compare", title: "Bhutan compared with WHO", html: `<p>The Bhutan guideline is built on WHO’s advice of 2022. WHO replaced that advice in 2025 and again in <b>September 2026</b>; we read the new one in the original.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Longest time from contact to illness?", "21 days.")}
${qa("Student", "Which sign helps to tell mpox from chickenpox?", "Swollen lymph nodes. Also deep sores at one stage, on palms and soles.")}
${qa("Student", "Until when is the patient infectious?", "Until all scabs have fallen and new skin has grown.")}
${qa("Student", "Best sample?", "Swabs of two sores from different places.")}
${qa("Intern", "Throat swab negative, typical sores. Mpox excluded?", "No. Swab the sores.")}
${qa("Intern", "Healed patient. PCR again before going home?", "Not needed.")}
${qa("Intern", "How many sores count as severe?", "100 or more.")}
${qa("Intern", "Bleach strength for the ward?", "0.5%.")}
${qa("Intern", "Clean sores, no pus. Antibiotic to be safe?", "No.")}
${qa("Doctor", "Patient with mpox and a new HIV diagnosis. Wait with HIV treatment?", "No. Start within 7 days, the same day if possible.")}
${qa("Doctor", "Red painful eye in mpox. Steroid drops?", "No. Eye doctor the same day.")}
${qa("Doctor", "Mother with mpox, healthy baby of 2 months. Stop the breast?", "No. Go on, with clean hands, mask and covered sores. Limit other contact.")}
${qa("Doctor", "Nurse cared for a case with full PPE. Off work?", "No. Watch for signs. Off work is for contact without right protection.")}
${qa("Doctor", "Tecovirimat by mouth for a child of 20 kg?", "200 mg every 12 hours for 14 days, only through a specialist.")}
${qa("Case", "Man of 29, back from abroad 9 days ago: fever, groin nodes, 6 painful dimpled sores on the genitals and one on the palm. Plan?", O(["Mask, separate room, PPE. Report now.", "Swab two sores: mpox PCR. Also syphilis, herpes, HIV.", "Under 25 sores, no danger sign: mild. No case in the country before: hospital isolation all the same.", "Salt-water sitting baths, lidocaine, paracetamol and ibuprofen, stool softener.", "List partners and the household, 21 days.", "Speak kindly. No blame. Condoms for 12 weeks after healing."]))}
${qa("Case", "Girl of 5: fever, itchy blisters, spots and scabs together on the trunk, no travel, brother had the same. Mpox?", O(["No. This is chickenpox: all stages together, trunk, contact.", "Keep her away from pregnant women and people with weak immunity.", "No aspirin."]))}` },
refs("mpox", ["whompox26", "whomva24"])
]});
})();
