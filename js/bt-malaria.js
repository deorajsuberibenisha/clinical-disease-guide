/* Bhutan guidelines: National Guideline for Diagnosis and Treatment of Malaria in Bhutan, 6th edition, 2024. Our own summary; PDF page = printed page + 7 */
CDG_BT.add("malaria", [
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
]);
