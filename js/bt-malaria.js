/* Bhutan guidelines: National Guideline for Diagnosis and Treatment of Malaria in Bhutan, 6th edition, 2024. Our own summary; PDF page = printed page + 7 */
(function () {
const topics = [
{ id: "suspect", pg: "1–6, 20", pdf: 11, t: "Who to test, and how",
  one: ["Fever, or fever in the past days, **plus a stay in an endemic area** (Bhutan’s south, India, abroad): test the same day. Report within 1 hour. **A negative rapid test does not rule it out.** Test again if the fever goes on."],
  b: [
    ["s", "Malaria in Bhutan now", ["18 cases in 2023; the last local case was in November 2021", "From 2019 to 2023, 45% were imported", "Spread is possible below 1700 m, mostly April to September. The seven southern districts carry the risk; the recent local spots were all in Sarpang", "Two types matter: vivax and falciparum. Mixed infection happens"]],
    ["do", "Test", ["Ask about travel, and blood transfusion. Fever, headache, vomiting, diarrhoea and body ache can all be malaria.", "Blood film, **thick and thin**. Thick finds and counts, thin names the type.", "No microscopist, or you need an answer in 20 minutes: rapid test (RDT).", "Every positive RDT needs a film for the type, stage and count.", "Do not treat without a positive test.", "Take dried or whole blood for PCR from every positive patient and send it to RCDC within a week."]],
    ["red", "Look for danger at once", ["Drowsy, coma or fits", "Too weak to sit", "Very pale, yellow, or dark red urine", "Fast deep breathing", "Shock, bleeding, little urine, low glucose", "**Any of these: go to severe malaria**"]],
    ["s", "When the rapid test misleads", ["False negative: few parasites (under 200 per microlitre), or a falciparum strain without the HRP2 protein", "False positive: rheumatoid factor and other autoantibodies", "It stays positive after cure. Never use it to follow treatment; use the film"]]],
  cmp: [["Test before treatment", "Film or RDT for all", "The same", "No change", "same", ["whomal26"]]],
  rel: [["malaria-adult", "Malaria, adults"], ["malaria-child", "Malaria, children"]] },

{ id: "vivax", pg: "8–9", pdf: 15, t: "Vivax malaria",
  one: ["**Chloroquine for 3 days** clears the blood. **Primaquine 0.5 mg/kg a day for 7 days** clears the liver, so it does not come back. Test G6PD first. No primaquine in pregnancy or under 6 months."],
  b: [
    ["tb", "Chloroquine 150 mg base: tablets a day", ["Age", "Day 0", "Day 1", "Day 2"], [
      ["Under 1 year", "½", "½", "¼"], ["1 to 4 years", "1", "1", "½"], ["5 to 8 years", "2", "2", "1"], ["9 to 15 years", "3", "3", "1½"], ["Over 15 years", "4", "4", "2"]]],
    ["p", "Syrup", "One tablet is 15 mL of syrup, half a tablet 7.5 mL, a quarter 3.75 mL."],
    ["tb", "Primaquine 7.5 mg base: once a day for 7 days", ["Age", "Each day"], [
      ["Under 6 months", "**None**"], ["6 months to 4 years", "0.5 mg/kg"], ["5 to 8 years", "2 tablets"], ["9 to 15 years", "3 tablets"], ["Over 15 years", "4 tablets"]]],
    ["do", "How to give it", ["Admit for the first 3 days and watch each dose being swallowed.", "Vomits within 1 hour: repeat the dose.", "Name a person who will watch the rest of the primaquine at home.", "Chloroquine fails or is out of stock: use artemether + lumefantrine.", "Film on days 0, 1, 2, 7 and 28, at 3 months, and up to 1 year."]],
    ["red", "Primaquine can break red cells", ["**Test G6PD before the first dose**", "Stop and come back for dark urine, pallor, tiredness, breathlessness or yellow eyes", "Not in pregnancy, and not under 6 months of age"]],
    ["dose", "G6PD deficiency", [["Primaquine", [["Dose", "0.75 mg/kg **once a week for 8 weeks**, closely watched"]]]]]],
  cmp: [
    ["Primaquine total", "0.5 mg/kg × 7 days = **3.5 mg/kg**", "WHO now prefers **7 mg/kg**: 0.5 mg/kg for 14 days, or 1 mg/kg for 7 days if G6PD is 70% or more. It allows 3.5 mg/kg on the **Indian subcontinent**, where the gain is small", "Bhutan’s 7 days still fits. If it was caught in South-East Asia, Africa or Oceania, or it relapses, ask the programme about the higher dose", "diff", ["whomal26"]],
    ["Chloroquine", "By age", "25 mg/kg base in all, over 3 days", "Weigh small and heavy patients and check the total", "adds", ["whomal26"]],
    ["G6PD test", "Where feasible", "Use the result to choose the dose. The simple yes-or-no test **misses women with half levels**", "Watch women for dark urine even when the test is normal", "adds", ["whomal26"]],
    ["Youngest age for primaquine", "6 months", "WHO now: not under **1 month**, nor if breastfeeding a baby under 1 month", "Follow Bhutan’s 6 months unless the programme changes it", "diff", ["whomal26"]],
    ["G6PD deficiency", "0.75 mg/kg weekly for 8 weeks", "The same", "No change", "same", ["whomal26"]]],
  flag: ["The text says **7 days** of primaquine, but the table runs from day 0 to day 7, which is 8 doses. Give 7 doses, days 0 to 6."],
  rel: [["malaria-adult", "Malaria, adults"], ["malaria-child", "Malaria, children"]] },

{ id: "falciparum", pg: "9", pdf: 16, t: "Falciparum malaria, not severe",
  one: ["**Artemether + lumefantrine (Coartem), 6 doses over 3 days**, by weight. Add **one** dose of primaquine on day 0 to stop spread. Admit for all 3 days: it can turn severe within hours."],
  b: [
    ["tb", "Coartem (20 mg + 120 mg): tablets a dose", ["Weight", "Tablets each time", "Times"], [["Under 15 kg", "1", "0, 8, 24, 36, 48 and 60 hours"], ["15 to 24 kg", "2", "The same"], ["25 to 34 kg", "3", "The same"], ["35 kg and over", "4", "The same"]]],
    ["dose", "Once, on day 0", [["Primaquine", [["Bhutan", "0.5 mg/kg"], ["WHO", "0.25 mg/kg"], ["Not for", "pregnant women, or babies under 6 months"]], "A G6PD test is not needed for this single dose."]]],
    ["do", "Follow up", ["Film on days 0, 1, 2 and 28.", "Worse, or still positive: look for severe signs and other causes. Then think of the second-line drug."]]],
  cmp: [
    ["First drug", "Artemether + lumefantrine", "Any of six combinations, this one included", "No change", "same", ["whomal26"]],
    ["Single primaquine dose", "0.5 mg/kg", "**0.25 mg/kg** works, and is safer if G6PD is low", "Untested or G6PD-deficient: 0.25 mg/kg is the safer choice", "diff", ["whomal26"]],
    ["Top weight group", "Two rows both hold 34 kg", "4 tablets from **35 kg**", "34 kg takes 3 tablets", "diff", ["whomal26"]]],
  flag: ["In the original, 34 kg falls in both the 3-tablet and the 4-tablet row. The table here uses the WHO limit."],
  rel: [["malaria-adult", "Malaria, adults"], ["malaria-child", "Malaria, children"]] },

{ id: "mixed-second", pg: "10–11", pdf: 17, t: "Mixed infection, treatment failure, HIV and TB",
  one: ["Mixed infection: Coartem for 3 days **and** primaquine for 7 days. Malaria back within 28 days: change to dihydroartemisinin + piperaquine, by weight."],
  b: [
    ["dose", "Mixed vivax and falciparum", [["Artemether + lumefantrine", [["Dose", "by weight for 3 days, as for falciparum"]]], ["Primaquine", [["Dose", "0.5 mg/kg a day for 7 days"], ["Not for", "babies under 6 months, pregnancy; test G6PD first"]]]]],
    ["s", "When to use the second line", ["The patient cannot take the first drug", "Fever and parasites return within 28 days of treatment", "It is kept at the national and regional referral hospitals"]],
    ["tb", "Dihydroartemisinin 40 mg + piperaquine 320 mg: tablets once a day for 3 days", ["Weight", "Bhutan table", "WHO dose in tablets"], [["5 to 7 kg", "½", "½"], ["8 to 10 kg", "¾", "¾"], ["11 to 16 kg", "1", "1"], ["17 to 24 kg", "1¼", "**1½**"], ["25 to 35 kg", "2", "2"], ["36 to 59 kg", "3", "3"], ["60 to 79 kg", "4", "4"], ["80 kg and over", "5", "5"]]],
    ["s", "HIV and TB", ["They have more severe malaria and more relapse: watch closely", "On co-trimoxazole: no artesunate + SP. On efavirenz or zidovudine: no artesunate + amodiaquine"]],
    ["s", "Back from Cambodia, Laos, Myanmar, Thailand or Vietnam", ["Parasites there may resist artemisinin. If usual treatment fails, consider 5 to 7 days of it, or artesunate + pyronaridine, with the programme’s advice"]]],
  cmp: [["Second-line dose, 17 to 24 kg", "1¼ tablets", "**60 mg + 480 mg = 1½ tablets**", "Give 1½. Children under 25 kg need more piperaquine for each kg", "diff", ["whomal26"]]],
  flag: ["The Bhutan table does not match its own text for 17 to 24 kg. The text asks for 24 mg/kg of piperaquine; 1¼ tablets gives a 24 kg child only about 17 mg/kg."],
  rel: [["malaria-adult", "Malaria, adults"], ["malaria-child", "Malaria, children"]] },

{ id: "pregnancy", pg: "12", pdf: 19, t: "Malaria in pregnancy and breastfeeding",
  one: ["Ask every woman about pregnancy. Vivax: **chloroquine, then weekly chloroquine**. Falciparum: Coartem in any trimester. **Never primaquine in pregnancy.** Severe: artesunate, at once."],
  b: [
    ["tb", "What to give", ["Type", "Treatment"], [
      ["Vivax", "Chloroquine 4 tablets day 0, 4 tablets day 1, 2 tablets day 2. Then **2 tablets once a week** until the baby is 6 months old"],
      ["Vivax, when the baby is 6 months old", "Primaquine 4 tablets a day for 7 days, after a G6PD test"],
      ["Falciparum, not severe", "Coartem 4 tablets at 0, 8, 24, 36, 48 and 60 hours"],
      ["Severe", "Artesunate injection, the same dose as others"]]],
    ["s", "Why it matters", ["Anaemia, small babies, loss of the pregnancy, and death of the mother"]]],
  cmp: [
    ["First trimester, falciparum", "Coartem", "Coartem is the recommended drug since 2022", "No change. Quinine is no longer first", "same", ["whomal26"]],
    ["Weekly chloroquine", "Until the baby is 6 months old", "Until delivery **and breastfeeding** are over, then primaquine by G6PD result", "Follow Bhutan’s 6 months; do not forget the primaquine afterwards", "diff", ["whomal26"]],
    ["Severe malaria", "Artesunate", "Artesunate in **every** trimester", "Do not delay it for the baby’s sake", "same", ["whomal26"]]],
  rel: [["malaria-pregnancy", "Malaria in pregnancy"]] },

{ id: "severe", pg: "13–15, 22", pdf: 20, t: "Severe malaria: artesunate now",
  one: ["Any danger sign with a positive test: **artesunate 2.4 mg/kg into a vein or muscle at once**. Under 20 kg: **3 mg/kg**. Repeat at 12 and 24 hours, then daily. Check glucose. Give at least 24 hours, then 3 days of Coartem."],
  b: [
    ["red", "It is severe if there is any one of these", ["Drowsy, coma, fits", "Haemoglobin under 7 g/dL, or jaundice", "Trouble breathing or acidosis", "Low glucose", "Kidney failure, dark urine", "Bleeding or shock"]],
    ["dose", "Artesunate, the first choice at every age", [["Artesunate IV or IM", [["20 kg and over", "2.4 mg/kg each dose"], ["Under 20 kg", "**3 mg/kg** each dose"], ["When", "0, 12 and 24 hours, then once a day"], ["Then", "3 full days of Coartem once the patient can swallow, after at least 24 hours of injections"]]]]],
    ["do", "Preparing artesunate", ["Weigh the patient and count the vials.", "Mix the powder with 1 mL of 5% sodium bicarbonate, just before use.", "Add saline or 5% dextrose: **5 mL for IV, 2 mL for IM**.", "IV: slowly, 3 to 4 mL a minute.", "IM: slowly. Split it over different places if more than 2 mL in a baby or 5 mL in an adult.", "Make it fresh each time. Never store it."]],
    ["dose", "Only if there is no artesunate", [
      ["Artemether IM (second choice)", [["First", "3.2 mg/kg"], ["Then", "1.6 mg/kg once a day, then a full Coartem course"]]],
      ["Quinine IV (third choice)", [["Loading", "20 mg salt/kg over **4 hours** in 5% glucose"], ["Then", "10 mg/kg every 8 hours, starting 8 hours after the first"], ["In all", "7 days, changing to tablets 10 mg/kg every 8 hours"], ["Limit", "5 mg/kg an hour. **Never push it**: the pressure can crash and kill"], ["No loading dose if", "quinine was given in the past 12 hours, or you cannot tell"], ["Kidney failure or deep jaundice", "after 48 hours, cut the dose"]], "Keep the patient lying down. Check pulse, pressure and glucose."]]],
    ["ref", "From a PHC", ["Give **one dose of artesunate IM or IV, then send**. No artesunate: artemether IM, then quinine IM", "Do not wait for transport to give the first dose"]]],
  cmp: [
    ["Drug and dose", "Artesunate 2.4 mg/kg; 3 mg/kg under 20 kg", "The same", "No change", "same", ["whomal26"]],
    ["Order if artesunate is missing", "Artemether, then quinine", "The same", "No change", "same", ["whomal26"]],
    ["Before referral, child under 6 years", "Injection only", "No injection possible: **one rectal dose of artesunate, 10 mg/kg**. Not for older children or adults", "Useful for a PHC if the programme supplies it", "adds", ["whomal26"]],
    ["Severe anaemia in a child", "Haemoglobin under 7 g/dL", "5 g/dL or less under 12 years, with more than 10,000 parasites", "Treat as severe under 7. Decide on blood by the child’s state", "diff", ["whomal26"]],
    ["Coma score and others", "Described in words", "Adult coma score under 11; more than 2 fits in 24 hours; lactate 5 or more; creatinine over 3 mg/dL; parasites over 10%", "Use these limits when you have the tests", "adds", ["whomal26"]]],
  flag: ["For quinine in kidney failure the original gives a halved dose and also “10 mg/kg every 12 hours”, which is a cut of one third. WHO’s step is **10 mg/kg every 12 hours**."],
  rel: [["malaria-adult", "Malaria, adults"], ["malaria-child", "Malaria, children"]] },

{ id: "complications", pg: "15–16", pdf: 22, t: "Severe malaria: the complications",
  one: ["Check the ABC, **glucose** and urine first. Go slowly with fluid: adults drown easily. Think of bacterial infection in every patient in shock."],
  b: [
    ["tb", "What to do", ["Problem", "Do this"], [
      ["Coma", "Open the airway, lay on the side. Rule out low glucose and meningitis. Tube if needed"],
      ["Fits", "Airway, glucose, then diazepam IV or rectal, lorazepam or midazolam"],
      ["Low glucose", "Under 54 mg/dL below 5 years; under 40 mg/dL in others. Correct it and keep glucose in the drip"],
      ["Haemoglobin under 7 g/dL", "Transfuse screened fresh whole blood"],
      ["Lung oedema", "Sit up, oxygen, diuretic, **stop the drip**, CPAP or ventilator"],
      ["Kidney failure", "Rule out dehydration, chart the fluids, dialyse if established"],
      ["Bleeding", "Fresh blood, plasma, cryoprecipitate or platelets; vitamin K"],
      ["Acidosis", "Look for low glucose, dehydration and sepsis. Dialysis if severe"],
      ["Shock", "Blood culture and broad antibiotics; correct the circulation"]]],
    ["s", "Watch", ["Vital signs every 2 to 4 hours; at least every 2 hours on quinine", "Catheter if unconscious or passing little urine"]]],
  cmp: [
    ["Fluid boluses", "Not mentioned", "**Rapid boluses are contraindicated.** Work out the deficit for each patient", "Give small amounts and look again. Falciparum is not dengue", "adds", ["whomal26"]],
    ["Low glucose, when to treat", "54 mg/dL under 5 years; 40 mg/dL in others", "The same", "A drowsy patient with a value near the limit: give glucose", "same", ["whomal26"]]],
  rel: [["malaria-adult", "Malaria, adults"], ["malaria-child", "Malaria, children"]] },

{ id: "followup", pg: "6–7, 17–19, 24–25", pdf: 23, t: "Watched treatment, side effects, follow-up, travel",
  one: ["Every dose is watched. Three days in hospital, then a named person at home for primaquine. **Dark urine: stop primaquine and come back today.** Drugs to prevent malaria are not needed for travel inside Bhutan."],
  b: [
    ["tb", "Blood film again on", ["Type", "Days"], [["Falciparum", "0, 1, 2 and 28"], ["Vivax", "0, 1, 2, 7 and 28, then 3 months, up to 1 year"]]],
    ["do", "If red cells break down on primaquine", ["Stop primaquine. It usually settles by itself.", "Give fluids by mouth; think of admission.", "Check haemoglobin and creatinine or urea.", "Haemoglobin under 7: transfuse.", "Under 9 and still falling: transfuse.", "7 to 9 and steady: careful fluids, and watch the urine colour."]],
    ["tb", "Side effects and who must not have it", ["Drug", "Side effects", "Do not give"], [
      ["Chloroquine", "Itch, headache, vomiting, raised liver tests, rarely fits", "Allergy"],
      ["Primaquine", "Stomach pain, red cell breakdown in G6PD deficiency", "G6PD deficiency (daily dose), pregnancy, under 6 months"],
      ["Coartem", "Nausea, dizziness, headache", "Allergy"],
      ["Artesunate", "Stomach upset, dizziness, **late red cell breakdown**, low neutrophils", "Allergy"],
      ["Quinine", "Ringing ears, low glucose, low pressure, deafness, blindness", "Allergy"]]],
    ["s", "Travel", ["Inside Bhutan: nets and repellent. Preventive drugs are not recommended", "Any malaria death is investigated (Annexure 8)"]]],
  cmp: [],
  flag: ["The guideline does not say how to prevent malaria for travel **abroad**. Check the advice for that country."],
  rel: [["malaria-adult", "Malaria, adults"], ["malaria-child", "Malaria, children"]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/malaria.pdf", 7);
const al = t => dr("artemether_lumefantrine", t || "Coartem"), pq = t => dr("primaquine", t || "Primaquine"), cq = t => dr("chloroquine", t || "Chloroquine"), as = t => dr("artesunate", t || "Artesunate"), qn = t => dr("quinine", t || "Quinine");
CDG_BT.chapter({
g: "malaria", title: "Malaria: Bhutan national guideline 2024", pdf: PDF, topics,
subtitle: "The whole 6th edition, checked against the WHO malaria guidelines, with flowcharts, dose tables, a weight calculator and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["malaria-adult", "malaria-child", "malaria-pregnancy"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever and a stay in a malaria area: <b>test the same day</b>. Vivax can come back from the liver. Falciparum can kill within hours.</p>
<div class="glance">
<div><h4>Test</h4><p>Thick and thin film. Result in 1 hour. Rapid test if no microscopist.</p></div>
<div><h4>Admit</h4><p>Every patient, 3 days. Watch each dose.</p></div>
<div><h4>Vivax</h4><p>${cq()} 3 days + ${pq("primaquine")} 0.5 mg/kg a day for 7 days.</p></div>
<div><h4>Falciparum</h4><p>${al()} 6 doses in 3 days + primaquine once.</p></div>
<div><h4>Mixed</h4><p>${al()} 3 days + primaquine 7 days.</p></div>
<div><h4>Severe</h4><p>${as()} <b>2.4 mg/kg</b>; under 20 kg <b>3 mg/kg</b>. At once.</p></div>
<div><h4>Pregnant</h4><p><b>No primaquine.</b> Vivax: chloroquine, then weekly.</p></div>
<div><h4>Before primaquine</h4><p>G6PD test. Dark urine: stop.</p></div>
<div><h4>Film again</h4><p>Falciparum: day 0, 1, 2, 28. Vivax: also day 7, 3 months, up to 1 year.</p></div>
</div>
${chart("Malaria: the whole path", [d("Fever over 37.5 °C or recent fever, and a stay in a malaria area?"), a, d("Any danger sign?"), a, b([["Danger sign", e("Film or rapid test at once. Positive: artesunate now"), s("Send urgently to a higher hospital")], ["No danger sign", s("Film or rapid test within the hour")]]), a, b([["Negative", s("Look for another cause. Still ill: test again")], ["Positive", s("Admit 3 days. Which type?"), b([["Vivax", s("Chloroquine 3 days + primaquine 7 days")], ["Falciparum", s("Coartem 3 days + primaquine once")], ["Mixed", s("Coartem 3 days + primaquine 7 days")]])]]), a, s("Films on the follow-up days"), a, b([["Well, film clear", ok("Cured. Finish the follow-up")], ["Fever or parasites again", e("Film with count. Positive: second-line drug. Refer")]])])}
<p>Drawn from the original algorithm, ${P(20)}.</p>` },
{ id: "calc", title: "Dose calculator", html: `<div class="calc" data-calc="malariadose"></div><p>Enter weight and type. Check the answer against the tables below before you prescribe.</p>` },
{ id: "bhutan", title: "Malaria in Bhutan", html: `
<p>${P(1, 3)}</p>
${tbl(["Year", "Cases", "Deaths"], [["1993–94, the peak", "39,852", "62"], ["2010", "436", "–"], ["2017 and 2018", "–", "1 each year"], ["2023", "18", "0"]])}
${L(["Last case caught inside Bhutan, at the time of writing: November 2021.", "Seven southern districts are low risk, eight have potential risk, five have none.", "Spread is possible below 1700 m, mostly April to September, with a peak before the monsoon and one after.", "From 2019 to 2023 all active spots were in Sarpang, and 45% of cases were imported.", "In 2023, 56% were falciparum and 44% vivax. Over the years vivax is the commoner one."])}
<h3>How it spreads</h3>${O(["An infected female Anopheles mosquito bites and injects the parasite.", "It hides and grows in the liver. <b>Vivax can leave sleeping forms there</b>, which wake weeks or months later.", "It then breaks red cells: fever, chills, anaemia.", "Another mosquito bites, takes up the sexual forms, and carries them on."])}
<p>Rarely it comes by blood transfusion, by a dirty needle or from mother to baby.</p>
<h3>Who does what</h3>${tbl(["Place", "Work"], [["Village", "Community groups find fever and send people for a test"], ["PHC", "Test. Treat malaria that is not severe. First dose, then refer, in severe malaria"], ["Hospital", "Treat all malaria"]])}
<h3>Four rules of treatment</h3>${L(["Test early and treat within 24 hours", "Drugs only for proved malaria, each dose watched", "Two drugs that work in different ways", "Dose by weight or age, with good-quality drugs"])}` },
{ top: "suspect", post: `<h3>Is it malaria or something else?</h3><p>${P(20)}. Look for sore throat, ear pain, rash, swollen glands, belly pain, burning urine, boil, infected wound or joint pain. <b>Even then, in an endemic area every fever is tested</b> (${P(4)}). Think also of dengue, scrub typhus and typhoid.</p>
<h3>Other clues</h3><p>Pallor, big spleen, low platelets, low glucose.</p>
<h3>Which test for what?</h3>${tbl(["Test", "Best for", "Weak point"], [["Thick film", "Finding and counting parasites; following treatment", "Needs skill"], ["Thin film", "Naming the type", "Misses low counts"], ["Rapid test", "Answer within 20 minutes, no laboratory", "Misses under 200 per µL; stays positive after cure"], ["PCR", "Very low counts; new infection or the old one", "Slow, sent to RCDC"]])}` },
{ id: "g6pd", title: "G6PD test before primaquine", html: `
<p>${P(9)}, ${P(24)}, ${P(32)}. G6PD protects the red cell. People born with little of it lose red cells on ${pq("primaquine")}.</p>
${chart("Vivax: primaquine by G6PD result", [d("Pregnant, breastfeeding a baby under 6 months, or a baby under 6 months?"), a, b([["Yes to one", e("No primaquine now"), s("When the baby is 6 months: G6PD test, then treat by the result")], ["None of these", s("G6PD test"), b([["Normal", ok("0.5 mg/kg a day for 7 days")], ["Intermediate", s("0.5 mg/kg a day for 7 days, watched closely"), s("Dark urine, pale, breathless, yellow: stop, treat, then change to the weekly dose")], ["Deficient", e("0.75 mg/kg once a week for 8 weeks, watched closely")]])]])])}
<p>This is the original flowchart. <b>No test available:</b> weigh risk and benefit for that patient, and watch closely.</p>
<h3>What to say before the test</h3>${L(["This blood test is a routine part of malaria care. The answer takes a few minutes.", "The condition comes from your parents. If you have it, some foods and medicines can harm you.", "Has your urine ever turned dark, or have you needed blood?", "Look at your urine every day. Dark: stop the tablet and come at once.", "Back pain, fever, breathlessness, yellow eyes, dizziness or pallor: come at once."])}` },
{ top: "vivax", pre: chart("Vivax, day by day", [s("Day 0: film, G6PD, pregnancy test, weight"), a, s("Days 0, 1, 2: chloroquine, watched, in hospital"), a, s("Primaquine from day 0 for 7 days, if allowed"), a, d("Vomits within 1 hour?"), a, s("If so, repeat the dose"), a, s("Home after day 2 with a named treatment watcher"), a, ok("Films: day 7, day 28, 3 months, up to 1 year")]), post: `<h3>Example</h3><p>Man of 60 kg, G6PD normal. Chloroquine 4, 4 and 2 tablets on days 0, 1 and 2. Primaquine 0.5 × 60 = <b>30 mg, 4 tablets, once a day for 7 days</b>.</p>` },
{ top: "falciparum", pre: chart("Falciparum, not severe", [d("Any danger sign?"), a, b([["Danger sign", e("Go to severe malaria: artesunate")], ["None", s("Admit. Coartem by weight at 0 and 8 hours"), s("Then 24, 36, 48 and 60 hours, with fatty food or milk"), s("Primaquine once on day 0, unless pregnant or under 6 months")]]), a, d("Day 2: better, film clearing?"), a, b([["Better", ok("Home. Film on day 28")], ["Worse", e("Look for danger signs. Artesunate. Refer")]])]), post: `<p>Milk or fatty food helps lumefantrine to be absorbed. This is general practice; the guideline does not mention it.</p><h3>Example</h3><p>Girl of 22 kg: 2 tablets each time, 12 tablets in all. First dose at 10 am, second at 6 pm, then 10 am and 10 pm on the next two days.</p>` },
{ top: "mixed-second" },
{ top: "pregnancy", pre: chart("Pregnant with malaria", [d("Danger sign?"), a, b([["Danger sign", e("Artesunate now, any trimester. Refer")], ["None", d("Which type?"), b([["Vivax", s("Chloroquine 4, 4, 2 tablets"), s("2 tablets a week until the baby is 6 months"), s("Then G6PD test and primaquine 7 days")], ["Falciparum", s("Coartem 4 tablets, 6 doses. No primaquine")]])]])]), post: `<p>New in this edition: Coartem replaces quinine with clindamycin in the first trimester.</p>` },
{ top: "severe", pre: chart("Severe malaria: the first hour", [e("Positive test and one danger sign"), a, e("Airway, oxygen, glucose, IV line"), a, e("Weigh. Artesunate 2.4 mg/kg; under 20 kg 3 mg/kg"), a, d("Where are you?"), a, b([["PHC", e("One dose, then send at once")], ["Hospital", s("Again at 12 and 24 hours, then once a day"), s("Urine output, haemoglobin, kidney, blood culture")]]), a, d("At least 24 hours of injections, and can swallow?"), a, b([["Both", ok("Coartem for 3 full days")], ["Not yet", s("Artesunate once a day")]])]), post: `<h3>Ask</h3>${L(["Where do you live, and where have you been?", "Any fits now or before?", "How much urine in the last 8 to 12 hours?"])}
<h3>How dangerous?</h3><p>Untreated, severe malaria kills almost everyone. With treatment 10–20% die (${P(13)}).</p>
<h3>Vials of artesunate</h3><p>One vial holds 60 mg. Man of 60 kg: 2.4 × 60 = <b>144 mg, 3 vials</b>. Child of 12 kg: 3 × 12 = <b>36 mg, 1 vial</b>.</p>
<p>With 1 mL bicarbonate and 5 mL saline, one vial makes 6 mL of 10 mg/mL for IV. With 2 mL saline it makes 3 mL of 20 mg/mL for IM. So the man gets 14.4 mL IV or 7.2 mL IM.</p>
<h3>More on ${qn("quinine")}, the last choice</h3>${L(["Most: 2000 mg a day in adults. Children 600 mg a dose, 1800 mg a day.", "No vein: the same dose IM, thinned with saline to 60–100 mg/mL, half into the front of each thigh. Never the buttock.", "Keep the patient lying down. Standing up on quinine has killed.", "Pulse and blood pressure at least every 2 hours."])}
<h3>After discharge</h3><p>Artesunate can break red cells late. WHO’s product advice is to check haemoglobin again in the weeks after. Tell the patient to come back for dark urine or pallor.</p>` },
{ top: "complications" },
{ top: "followup", pre: chart("Dark urine on primaquine", [e("Stop primaquine"), a, s("Drinks. Haemoglobin, creatinine or urea. Think of admission"), a, d("Haemoglobin?"), a, b([["Under 7", e("Transfuse")], ["7 to 9 and still breaking", e("Transfuse")], ["7 to 9, steady", s("Careful fluids. Watch the urine colour")], ["9 or more", ok("Drinks and watch")]])]), post: `<p>For 9 or more the original gives no line of its own.</p>
<h3>Who watches the tablets?</h3><p>${P(16, 17)}. A health worker, village health worker, teacher, colleague or family member.</p>${tbl(["Person", "Task"], [["Doctor, clinical officer, health assistant", "Explain the visits. Tell the malaria or laboratory focal person"], ["Malaria technician or laboratory", "Find the watcher, hand over the tablets, do the follow-up films, send the form to VDCP"], ["Watcher", "Give each dose. Report if the patient moves away. Send back for dark urine, pallor, tiredness, breathlessness, yellow eyes"], ["District health officer", "Teach village health workers each year"], ["Chief medical officer or in-charge", "Check that the forms are complete"]])}` },
{ id: "programme", title: "Reporting, drug checks, stock and deaths", html: `
<h3>Is the drug still working? (iDES)</h3><p>${P(6, 7)}. With so few cases, Bhutan follows <b>every</b> patient to be sure of cure.</p>
${tbl(["Step", "What is needed"], [["Class", "Imported, local, from blood, relapse or true failure"], ["Day 0", "Symptoms, type, film with count; blood for PCR <b>before</b> treatment"], ["Follow-up", "Film on each day. Positive: send blood to the national malaria laboratory"], ["Failure", "Second-line drug, then the full follow-up again"]])}
<h3>What must be in stock</h3><p>${P(18)}</p>${tbl(["Item", "PHC", "Hospital"], [["Rapid tests", "Yes", "Yes"], ["Microscope", "In endemic areas", "Yes"], ["Chloroquine, primaquine, Coartem", "Yes", "Yes"], ["Artesunate or artemether injection", "Yes", "Yes"], ["Quinine injection", "Yes", "Yes"], ["Dihydroartemisinin + piperaquine", "–", "National and regional referral"], ["G6PD tests", "–", "Endemic areas and referral hospitals"]])}
<h3>A death from malaria</h3><p>${P(16)}, ${P(27, 31)}. Every one is investigated by the VDCP officer (leader), a medical officer from another centre, the district health officer and a laboratory officer. They ask about delay, distance, awareness, drug failure and complications.</p>
<h3>Serious side effect</h3><p>Report it to the drug authority (${P(26)}).</p>` },
{ id: "patient", title: "What to tell the patient", html: L(["You must finish every tablet, even when you feel well. Vivax sleeps in the liver and comes back.", "Take the tablets with food.", "Vomited within 1 hour? Tell us. You need the dose again.", "Dark urine, yellow eyes, pale or breathless: stop primaquine and come at once.", "Fever in the next year: say “I had malaria” and ask for a test.", "Sleep under a treated net. Wear long sleeves at dusk. Use repellent.", "Going to India, Africa or South-East Asia? Ask about preventive tablets before you leave."]) },
{ id: "compare", title: "Bhutan compared with WHO", html: `<p>Compared with the WHO guidelines for malaria, 2026. The main difference is the total dose of primaquine for vivax.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
<h3>Basics</h3>
${qa("Student", "Which two types are found in Bhutan?", "Vivax and falciparum.")}
${qa("Student", "Which one kills most, and which one comes back?", "Falciparum kills. Vivax comes back from the liver.")}
${qa("Student", "Up to what height can malaria spread in Bhutan?", "1700 metres.")}
${qa("Student", "Thick or thin film to name the type?", "Thin. Thick finds and counts.")}
${qa("Student", "Why not follow treatment with a rapid test?", "It stays positive after the parasites are dead.")}
${qa("Student", "What does chloroquine not do in vivax?", "It does not kill the sleeping liver forms. Primaquine does.")}
${qa("Student", "What does the single primaquine dose do in falciparum?", "It kills the sexual forms, so mosquitoes cannot pass it on.")}
<h3>Treatment</h3>
${qa("Intern", "Vivax, 60 kg, G6PD normal. Primaquine?", "0.5 mg/kg = 30 mg, 4 tablets, once a day for 7 days.")}
${qa("Intern", "Falciparum, 34 kg. How many Coartem tablets a dose?", "3 by the WHO limit, 4 from 35 kg. The original prints 34 kg in both rows.")}
${qa("Intern", "At which hours is Coartem given?", "0, 8, 24, 36, 48 and 60.")}
${qa("Intern", "Vomits 40 minutes after the dose. What now?", "Repeat it.")}
${qa("Doctor", "G6PD deficient with vivax. Primaquine?", "0.75 mg/kg once a week for 8 weeks, closely watched.")}
${qa("Doctor", "Falciparum in a patient with G6PD deficiency. Can they have the single dose of primaquine?", "Yes. One dose needs no G6PD test. WHO’s 0.25 mg/kg is the safer amount.")}
${qa("Doctor", "Fever and parasites on day 20 after Coartem. What next?", "Film with a count, blood to RCDC, then dihydroartemisinin + piperaquine once a day for 3 days. Refer.")}
${qa("Doctor", "Mixed infection?", "Coartem 3 days and primaquine 0.5 mg/kg a day for 7 days, after a G6PD test.")}
<h3>Pregnancy and babies</h3>
${qa("Intern", "Pregnant, 9 weeks, falciparum. Which drug?", "Coartem. Quinine with clindamycin is the old choice.")}
${qa("Doctor", "Why weekly chloroquine in a pregnant woman with vivax?", "She cannot have primaquine, so chloroquine holds back relapse until the baby is 6 months old.")}
${qa("Intern", "Baby of 4 months with vivax?", "Chloroquine only. No primaquine under 6 months.")}
<h3>Severe malaria</h3>
${qa("Student", "Name the danger signs.", "Coma or drowsiness, fits, too weak to sit, deep breathing, shock, bleeding, dark or little urine, yellow eyes, haemoglobin under 7, low glucose.")}
${qa("Intern", "Child of 14 kg. Artesunate dose?", "3 mg/kg = 42 mg, at 0, 12 and 24 hours, then daily.")}
${qa("Intern", "Woman of 50 kg. How many vials?", "2.4 × 50 = 120 mg: 2 vials.")}
${qa("Intern", "She can swallow after 10 hours. Change to tablets?", "Not yet. Give injections for at least 24 hours, then Coartem for 3 full days.")}
${qa("Doctor", "Shock in falciparum malaria. A fast litre of saline?", "No. WHO warns against rapid boluses: lung oedema. Small amounts, culture, antibiotics.")}
${qa("Doctor", "On quinine the patient becomes sweaty and confused. First thought?", "Low glucose. Check and correct.")}
${qa("Doctor", "Why is quinine never pushed?", "The pressure can crash and the heart can stop.")}
<h3>Cases</h3>
${qa("Case", "Driver of 32, back from Assam 10 days ago. Fever, headache, platelets 70,000. Rapid test negative. What do you do?", O(["Do a thick and thin film today.", "Test for dengue and think of scrub typhus.", "Still feverish and no cause: repeat the film.", "Do not give malaria drugs without a positive test, unless he becomes gravely ill: then call the specialist."]))}
${qa("Case", "PHC in Sarpang. Child of 10 kg, fits, drowsy, rapid test positive for falciparum. Steps?", O(["Airway, on the side. Glucose. Diazepam if the fit goes on.", "Artesunate 3 mg/kg = 30 mg IM or IV now.", "Send at once with a health worker. Write the time of the dose.", "Do not wait for the ambulance before the injection."]))}
${qa("Case", "Woman on day 4 of primaquine: urine like cola, tired, haemoglobin 8.2, was 11. What do you do?", O(["Stop primaquine.", "Admit. Drinks, creatinine, haemoglobin again in some hours.", "Still falling under 9: transfuse. Under 7: transfuse.", "Later, with the specialist, think of the weekly dose."]))}` },
refs("malaria", ["whomal26"])
]});
})();
