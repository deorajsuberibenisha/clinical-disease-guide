/* Bhutan guidelines: National Guidelines on Treatment and Management of HIV and AIDS, 2024. Our own summary; pages are printed page numbers (PDF page = printed + 8) */
(function () {
const topics = [
{ id: "test", pg: "1–6", pdf: 9, t: "Testing: who, where, how",
  one: ["Testing is **voluntary, private and free of pressure**. One reactive rapid test is **not** a diagnosis: HIV is reported positive only after **three different tests (A1, A2, A3) are all positive**."],
  b: [
    ["tb", "The five Cs", ["C", "Meaning"], [["Consent", "Ask first. The person says yes after understanding"], ["Confidentiality", "The result stays private"], ["Counselling", "Information before, counselling after"], ["Correct test", "Checked, good-quality testing"], ["Connection", "Straight to prevention, care and treatment"]]],
    ["s", "Offer a test to", ["Everyone who asks (also at health information centres, HISC)", "TB, sexually transmitted infection, antenatal care, before invasive surgery, other fitting illness"]],
    ["tb", "What to talk about", ["Before the test", "After the test"], [["Why it helps to know", "Explain the result"], ["What HIV is and how it spreads", "**Window period**: any risk just before the test? Then repeat"], ["Own risk and how to lower it", "Safer sex; next appointment; partner notification if positive; support; referral"]]],
    ["tb", "Who can test what", ["Place", "Tests"], [["Primary health centre, HISC, 10-bed hospital, private laboratory", "Rapid test"], ["District hospital", "Rapid test; in chosen hospitals ELISA, NAAT, CD4"], ["National and regional referral hospital", "Rapid, ELISA, viral load, NAAT for babies, CD4"], ["Royal Centre for Disease Control (RCDC)", "Rapid, 4th-generation ELISA, NAAT; quality control"]]],
    ["s", "Confirmation and viral load", ["Confirmation: RCDC, the three regional referral hospitals and Phuentsholing", "GeneXpert machines: JDWNRH, Mongar (ERRH), Gelephu (CRRH), Phuentsholing, Samtse, Samdrup Jongkhar, Nganglam, Trashigang, Wangdue Phodrang"]],
    ["do", "Laboratory steps", ["**A1**: rapid test or ELISA where the person is. Reactive? Repeat it. Still reactive: send the sample on", "**A2**: ELISA for antigen and antibody at the confirming centre", "**A3**: particle agglutination, Western blot or NAAT", "A1+ A2+ A3+: **positive**. A1+ A2+ A3−: **inconclusive**, test again in 14 days", "A1+ A2−: repeat A1. Now negative: **negative**. Again positive: **inconclusive**, test again in 14 days"]],
    ["s", "Self-testing", ["For people with a high risk, from district hospitals and HISC, with information", "A reactive self-test must be confirmed in the normal way"]],
    ["s", "Quality", ["Every laboratory that tests for HIV takes part in the national quality check; RCDC sends a panel at least once a year"]]],
  cmp: [["When is it positive?", "Three positive tests", "WHO: the same, three reactive tests in a row", "Never tell a patient “you have HIV” after one rapid test", "same", ["whohiv21"]], ["Self-test", "High-risk people, hospital or HISC", "WHO: for everybody, also through pharmacies, shops and online", "A wider offer finds more people", "adds", ["whohiv21"]]],
  rel: [["hiv-test-interpretation", "Reading an HIV test"]] },

{ id: "start", pg: "7–10", pdf: 15, t: "First visit: aims, history, examination, tests",
  one: ["**Treat everybody with HIV, as soon as possible, at any CD4 count and any stage.** First ask, examine and look for TB and meningitis."],
  b: [
    ["tb", "What we want to reach", ["Aim", "Measure"], [["Virus", "Viral load **under 50** copies/mL within 6 months, and it stays there"], ["Immunity", "CD4 over 200 within 6 months"], ["Patient", "Long, good life without other infections"], ["Drugs", "Right order, few side effects, options left for later"], ["Community", "Nobody else is infected"]]],
    ["s", "Needed before a centre starts treatment", ["Counselling and follow-up", "Doctors who can find and treat opportunistic infections", "Laboratory: blood count, chemistry, CD4, cultures, viral load", "HIV medicines and medicines for opportunistic infections, always in stock"]],
    ["s", "Ask", ["When and where was HIV found? How was it caught?", "Complaints now and before; other illnesses", "**TB** or contact with TB; sexually transmitted infections", "HIV medicines taken before", "Pregnancy, contraception, sexual and social life"]],
    ["s", "Examine", ["Weight; skin (herpes, Kaposi sarcoma, itchy papules, dermatitis); lymph nodes", "Mouth: thrush, herpes, hairy leukoplakia, Kaposi sarcoma", "Heart, lungs; big liver or spleen, ascites", "Mental state, nerve signs; **eye background** (CMV)", "Genitals: ulcers, warts"]],
    ["tb", "Tests", ["Group", "Tests"], [["Specific", "HIV serology, **viral load, CD4** number and percentage, hepatitis B and C, STI tests, pregnancy test"], ["Routine", "Blood count, kidney, electrolytes, liver, sugar, lipids, chest X-ray, sputum GeneXpert and TB culture"], ["If needed", "Cultures, HPV or Pap test, urine LAM, cryptococcal antigen, spinal tap, brain MRI"]]]],
  cmp: [["When to start", "As soon as possible", "WHO: within 7 days, on the same day if the person is ready and has no sign of TB or meningitis", "Ready today? Start today", "adds", ["whohiv21"]]],
  rel: [["hiv-adult", "HIV, adults"]] },

{ id: "stage", pg: "8, 122–123", pdf: 16, t: "WHO stages 1 to 4",
  one: ["Stage 1 no complaints, stage 2 mild, stage 3 advanced, **stage 4 = AIDS**. The stage no longer decides **whether** to treat, but it shows how much danger there is today."],
  b: [
    ["tb", "Adults and teenagers", ["Stage", "Signs"], [
      ["1", "No signs; swollen lymph nodes at two or more places for a long time; acute infection"],
      ["2", "Weight loss **under 10%**; repeated sinus, ear, throat infections; shingles; sore mouth corners; mouth ulcers; itchy papules; seborrhoeic dermatitis; nail fungus"],
      ["3", "Weight loss **over 10%**; diarrhoea or fever **over 1 month**; thrush that stays; hairy leukoplakia; **lung TB**; severe bacterial infection; ulcerating gums; Hb under 8 g/dL, neutrophils under 0.5 × 10⁹/L, platelets under 50 × 10⁹/L. In bed less than half of the day"],
      ["4", "Wasting; Pneumocystis pneumonia; repeated bacterial pneumonia; herpes over 1 month; oesophageal thrush; **TB outside the lung**; Kaposi sarcoma; CMV; toxoplasmosis of the brain; HIV encephalopathy; cryptococcal meningitis; spread mycobacteria or fungi; PML; cryptosporidiosis, isosporiasis; lymphoma; HIV kidney or heart disease; repeated sepsis; cancer of the cervix; leishmaniasis. In bed over half of the day"]]],
    ["tb", "Children: what is different", ["Stage", "Signs"], [
      ["1", "No signs, or swollen lymph nodes"],
      ["2", "Big liver and spleen without cause; ear, sinus, throat infections; red line on the gums; many warts or molluscum; big parotid glands; shingles; mouth ulcers; itchy papules; nail fungus"],
      ["3", "Moderate malnutrition that does not improve; diarrhoea **14 days**; fever over 37.5 °C for 1 month; thrush after 6 weeks of age; lymph node or lung TB; repeated severe pneumonia; lymphoid lung disease (LIP), bronchiectasis; the same blood limits"],
      ["4", "Mostly the same illnesses as in adults"]]]],
  flag: ["Page 123 writes “lymphoid **intestinal** pneumonitis”. The right word is **interstitial**."] },

{ id: "first", pg: "10–12", pdf: 18, t: "First treatment: TLD, one tablet a day",
  one: ["Adults, teenagers and pregnant women: **tenofovir 300 + lamivudine 300 + dolutegravir 50 mg (TLD), one tablet once a day, for life.**"],
  b: [
    ["tb", "Which regimen", ["Who", "First choice", "Other choice"], [
      ["Adult, teenager", "**TDF + 3TC + DTG**", "TAF + 3TC + DTG, or ABC + 3TC + DTG, or TDF + 3TC + boosted PI"],
      ["Kidney problem", "TAF + 3TC + DTG", "No TAF: ABC + 3TC + DTG"],
      ["Pregnant", "**TDF + 3TC + DTG** in all months", "None is listed. Ask the HIV specialist"],
      ["Child from 4 weeks (tablet from 6 kg)", "**ABC + 3TC + DTG**", "ABC + 3TC + NVP; ABC or AZT + 3TC + LPV/r; AZT + 3TC + NVP"],
      ["Newborn under 4 weeks", "AZT + 3TC + NVP", ""]]],
    ["tb", "When not to start at once", ["Illness", "Start HIV medicine"], [
      ["TB outside the brain", "Within **2 weeks** of TB treatment, at any CD4"],
      ["TB meningitis", "After at least **4 weeks** (another page: 4–8 weeks)"],
      ["Cryptococcal meningitis", "After **4–6 weeks** of antifungal treatment"],
      ["Most other infections", "Within 2 weeks"]]],
    ["dose", "Adult doses", [
      ["TLD", [["Dose", "1 tablet once a day"]]],
      ["Dolutegravir (DTG)", [["Dose", "50 mg once a day"], ["With rifampicin", "**50 mg twice a day**"]]],
      ["Tenofovir (TDF)", [["Dose", "300 mg once a day"]]],
      ["Lamivudine (3TC)", [["Dose", "300 mg once a day"]]],
      ["Abacavir (ABC)", [["Dose", "300 mg twice or 600 mg once a day"]]],
      ["Zidovudine (AZT)", [["Dose", "300 mg twice a day"]]],
      ["Efavirenz (EFV)", [["Dose", "600 mg at night"]]],
      ["Lopinavir/ritonavir (LPV/r)", [["Dose", "400/100 mg twice a day"]]]]]],
  cmp: [
    ["First choice", "TDF + 3TC + DTG", "WHO 2026: DTG stays first choice for first and later treatment", "Bhutan is up to date", "same", ["whohiv26"]],
    ["Fewer drugs", "Always three drugs", "WHO 2026: **DTG + 3TC** (two drugs) is possible in a stable patient with undetectable virus and **no hepatitis B**", "Only with a specialist. Test hepatitis B first", "adds", ["whohiv26"]],
    ["Injections", "Not in the book", "WHO 2026: long-acting injections for adults and teenagers who cannot manage daily tablets", "Not available in the Bhutan guideline; know that they exist", "adds", ["whohiv26"]]],
  flag: ["Page 10 lists TAF + 3TC + DTG twice, as “other choice” and as “special case”. It is the choice when TDF cannot be given."] },

{ id: "childdose", pg: "11–13", pdf: 19, t: "Doses for children by weight",
  one: ["**Weigh at every visit and change the dose when the child grows.** The child tablet (pALD) holds abacavir 60 + lamivudine 30 + dolutegravir 5 mg and melts in water."],
  b: [
    ["tb", "Child tablet pALD, once a day", ["Weight", "Tablets"], [["3–5.9 kg", "Separate: 1 tablet ABC 120/3TC 60 + **½** tablet DTG 10 mg"], ["6–9.9 kg", "**3**"], ["10–13.9 kg", "**4**"], ["14–19.9 kg", "**5**"], ["20–24.9 kg", "**6**"]]],
    ["tb", "Dolutegravir once a day", ["Weight", "Dose"], [["3 to under 6 kg, under 6 months", "5 mg"], ["3 to under 6 kg, over 6 months", "10 mg"], ["6 to under 10 kg", "15 mg"], ["10 to under 14 kg", "20 mg"], ["14 to under 20 kg", "25 mg"], ["20 kg and over", "50 mg"]]],
    ["tb", "Abacavir twice a day (from 3 months: 8 mg/kg)", ["Weight", "Dose"], [["3 to under 6 kg", "60 mg"], ["6 to under 10 kg", "80 mg"], ["10 to under 14 kg", "120 mg"], ["14 to under 20 kg", "150 mg"], ["20 to under 25 kg", "150 mg morning, 300 mg evening"], ["25 kg and over", "300 mg"]]],
    ["tb", "Nevirapine twice a day, as treatment", ["Weight", "Dose"], [["Under 4 weeks: 2 to under 3 kg", "15 mg"], ["Under 4 weeks: 3 to under 4 kg", "20 mg"], ["Under 4 weeks: 4 to under 5 kg", "25 mg"], ["3–5.9 kg", "50 mg"], ["6–9.9 kg", "80 mg"], ["10–13.9 kg", "100 mg"], ["14–19.9 kg", "130 mg"], ["20–24.9 kg", "150 mg"], ["25 kg and over", "200 mg twice, or 400 mg once"]]],
    ["tb", "Efavirenz once a day", ["Weight", "Dose"], [["3.5 to under 5 kg", "100 mg"], ["5 to under 7.5 kg", "150 mg"], ["7.5 to under 15 kg", "200 mg"], ["15 to under 20 kg", "250 mg"], ["20 to under 25 kg", "300 mg"], ["25 to under 32.5 kg", "350 mg"], ["32.5 to under 40 kg", "400 mg"], ["40 kg and over", "600 mg"]]],
    ["tb", "Others", ["Medicine", "Dose"], [["Lamivudine, every 12 h", "Newborn 2 mg/kg; from 1 month 4 mg/kg; from 3 months 5 mg/kg"], ["Zidovudine, every 12 h", "Birth to 4 weeks 4 mg/kg; older 12 mg/kg"], ["Tenofovir TDF, once a day", "Over 2 years and over 10 kg: 8 mg/kg, not over 300 mg; over 35 kg adult dose"], ["Lopinavir part of LPV/r, every 12 h", "7 to under 15 kg 12 mg/kg; 15–40 kg 10 mg/kg; over 40 kg adult dose"]]]],
  rel: [["hiv-child", "HIV, children"]] },

{ id: "monitor", pg: "15–20", pdf: 23, t: "Follow-up: viral load tells the truth",
  one: ["**Viral load at the start, after 3, 6 and 12 months, then every year.** Under 50 = success. **Over 1000 twice, 3 months apart, with good tablet-taking = failure.**"],
  b: [
    ["s", "Every visit: A B C D and TB", ["**A**ppetite, **B**ody weight, **C**omplaints, **D**isease getting worse", "TB: cough, fever, night sweats, weight loss?"]],
    ["tb", "Which test when", ["When", "Must", "Good to have"], [["Diagnosis", "HIV serology, CD4, TB screening", "Hepatitis B and C, STI, blood pressure, sugar, lipids, heart risk"], ["Before and at the start", "CD4, viral load", "Hb for AZT; pregnancy test; blood pressure; urine sugar, creatinine and eGFR for TDF"], ["On treatment", "Viral load", "Urine sugar, creatinine for TDF"], ["Failure", "Viral load, **resistance test**", "Hepatitis B before the change"]]],
    ["tb", "What the number means", ["Viral load", "Do"], [["Under 50", "Go on. It cannot build resistance and **is not passed on by sex (U = U)**"], ["Over 50 at month 3", "Has it fallen more than 100 times (2 log)? Help with tablets, repeat after 3 months"], ["50 to 1000", "Same medicines, help with tablets, repeat after 3 months. On NVP or EFV and still over 50 the second time: think of a change"], ["Over 1000", "Help with tablets, repeat after 3 months. On NVP or EFV: change already after the first"], ["Over 1000 again in spite of good tablet-taking", "**Failure**: resistance test, second line with the expert group (TAG)"]]],
    ["tb", "Three kinds of failure (after 6 months of treatment)", ["Kind", "Adults", "Children"], [["Virus", "Two loads over 1000, 3 months apart", "Same"], ["CD4", "250 or less after clinical failure, or always under 100", "Under 5 years: always under 200. Older: always under 100"], ["Illness", "New stage 4 illness (some stage 3: lung TB, severe bacterial infection). Exclude IRIS", "New stage 3 or 4 illness, not TB"]]],
    ["s", "CD4 count", ["Can stop when CD4 is over 200 and the virus is suppressed", "Do it again: failure, load back over 1000, return after a break"]]],
  cmp: [["Resistance to dolutegravir", "High barrier", "WHO 2024 report: 3.9–8.6% in surveys, and **19.6%** in treated people who were changed to DTG with a high viral load", "Failure on DTG: first tablets, then a resistance test, not a blind change", "adds", ["whodtg"]]] },

{ id: "second", pg: "13–14, 53", pdf: 21, t: "Second treatment after failure",
  one: ["**Do not change alone.** First check tablet-taking and resistance, then discuss with the Technical Advisory Group."],
  b: [
    ["tb", "Adults and teenagers", ["Failing", "Change to", "Other choice"], [["TDF + 3TC + **DTG**", "AZT + 3TC + LPV/r", "AZT + 3TC + DRV/r"], ["TDF + 3TC + EFV", "AZT + 3TC + **DTG**", "AZT + 3TC + ATV/r"], ["AZT + 3TC + EFV", "TDF + 3TC + **DTG**", "TDF + 3TC (or FTC) + ATV/r"]]],
    ["tb", "Children", ["Failing", "Change to", "Other choice"], [["ABC + 3TC + DTG", "ABC or AZT + 3TC + LPV/r", ""], ["ABC + 3TC + NVP", "ABC or AZT + 3TC + DTG", ""], ["ABC or AZT + 3TC + EFV", "ABC or AZT + 3TC + DTG", "AZT or ABC + 3TC + LPV/r (or ATV/r)"], ["ABC or AZT + 3TC + LPV/r", "ABC + 3TC + DTG", ""]]]],
  cmp: [
    ["Which protease inhibitor", "Lopinavir first", "WHO 2026: **darunavir/ritonavir** first, instead of lopinavir or atazanavir", "Better tolerated. Ask if darunavir can be ordered", "diff", ["whohiv26"]],
    ["Tenofovir after failure", "Change to zidovudine", "WHO 2026: **keep or reuse tenofovir** (abacavir in children)", "Avoids the anaemia of zidovudine", "diff", ["whohiv26"]]] },

{ id: "nrti", pg: "21–26", pdf: 29, t: "Medicines 1: lamivudine, tenofovir, abacavir, zidovudine",
  one: ["**Tenofovir: check the kidney. Abacavir: allergy kills on the second try. Zidovudine: check the Hb. Lamivudine: hardly any trouble.**"],
  b: [
    ["tb", "Remember", ["Medicine", "Side effects", "Do not mix, or watch"], [
      ["Lamivudine 3TC (150 mg, syrup 10 mg/mL)", "Few: headache, nausea, diarrhoea, cough", "Emtricitabine (same drug family); sorbitol lowers it. With or without food"],
      ["Tenofovir TDF (300 mg)", "Nausea, weakness; **kidney damage, Fanconi syndrome**, low phosphate, weak bones; **hepatitis B flare**", "Aspirin and amphotericin harm the kidney too; dabigatran rises. Take with food"],
      ["Abacavir ABC (300 mg, 20 mg/mL)", "Nausea, fever, headache; **severe allergy in about 5%** if HLA-B*5701 is not tested; heart risk", "Ganciclovir, ribavirin, alcohol; rifampicin may lower it. No change in kidney disease"],
      ["Zidovudine AZT (300 mg, 10 mg/mL)", "**Anaemia, low neutrophils**, headache, nausea; muscle disease, lactic acidosis, fatty liver", "Only with **Hb over 8 g/dL**. Ganciclovir, valproate, doxorubicin. Clarithromycin: 2 hours apart"]]],
    ["tb", "Kidney: dose by creatinine clearance", ["mL/min", "Lamivudine", "Tenofovir TDF"], [["50 and over", "Normal", "Normal"], ["30–49", "150 mg daily", "300 mg every 48 h"], ["15–29", "150 mg once, then 100 mg daily", "300 mg every 72–96 h (10–29)"], ["5–14", "150 mg once, then 50 mg daily", "Not given in the book"], ["Under 5", "50 mg once, then 25 mg daily", "Haemodialysis: 300 mg every 7 days, or after about 12 hours of dialysis"]]],
    ["s", "Better in kidney disease", ["Do not use TDF under eGFR 50", "TAF: combined tablet down to 30; single tablet down to 15 and on dialysis", "**Abacavir: no change at all**"]],
    ["red", "Abacavir", ["Give only if **HLA-B*5701 is negative**", "Fever, rash, belly, breath complaints: stop. **Never give it again**", "Mild liver disease (Child-Pugh 5–6): 200 mg twice a day"]]],
  cmp: [["Lamivudine in weak kidneys", "Lower the dose under 50 mL/min", "American experts: 300 mg is commonly kept down to 30 mL/min, because it is so safe", "Avoid splitting a good combined tablet without need. Ask", "adds", []]],
  flag: ["Page 24 gives TDF doses for under 50 mL/min, but the text above says do **not** use TDF there. Prefer TAF or abacavir."] },

{ id: "nnrti", pg: "26–31", pdf: 34, t: "Medicines 2: nevirapine, efavirenz, lopinavir",
  one: ["Old medicines, still met. **Nevirapine: rash and liver. Efavirenz: head and mood. Lopinavir: belly, fat, many interactions, and never with rifampicin.**"],
  b: [
    ["tb", "Remember", ["Medicine", "Side effects", "Interactions"], [
      ["Nevirapine (200 mg, 10 mg/mL)", "**Rash** 15% (children 21%), mostly in the first 6 weeks, up to Stevens-Johnson; **liver failure**, more in women and with high CD4", "Lowers ketoconazole and the **pill**. Rifampicin lowers nevirapine"],
      ["Efavirenz (600 mg)", "Dizzy, strange dreams, poor sleep, depression, psychosis, fits; rash; liver; lipids", "Lowers amiodarone, apixaban, atazanavir, carbamazepine; raises chloroquine. Empty stomach, bedtime"],
      ["Lopinavir/ritonavir (200/50 mg, 80+20 mg/mL)", "**Diarrhoea 15–25%**, nausea; lipids, sugar, fat change; liver; longer PR time", "**Rifampicin: forbidden.** Pill fails: other contraception. Atorvastatin 10 mg at most. Clarithromycin half dose. Not with carbamazepine"]]],
    ["do", "Nevirapine in adults", ["**200 mg once a day for 14 days**", "No rash: 200 mg twice a day. Rash: do not raise until it is gone", "Watch the liver and skin closely for **18 weeks**", "Moderate or severe liver change: stop"]],
    ["red", "Efavirenz not in", ["Earlier severe skin reaction to it", "Severe liver disease", "Care: epilepsy, mental illness"]]],
  cmp: [["Nevirapine after hepatitis", "May start again when the liver is normal", "Product information: after **severe** hepatitis, or hepatitis with rash or fever, **never again**", "Use dolutegravir instead", "diff", []]] },

{ id: "dtg", pg: "32–33", pdf: 40, t: "Medicines 3: dolutegravir and its interactions",
  one: ["**Ask about rifampicin, epilepsy tablets, metformin, iron, calcium and antacids** in everyone who takes dolutegravir."],
  b: [
    ["tb", "What to do", ["Together with", "Do"], [
      ["Rifampicin", "DTG **50 mg twice a day**"],
      ["Carbamazepine, phenytoin, phenobarbital", "Change to levetiracetam, lamotrigine, topiramate or valproate (**valproate never in pregnancy**). Impossible: DTG 50 mg twice a day"],
      ["Metformin", "Not over **500 mg twice a day**"],
      ["Calcium or iron tablets", "At the **same time with food**. Not on an empty stomach. Calcium and iron 4 hours apart from each other"],
      ["Antacid with magnesium or aluminium, sucralfate", "DTG at least **2 hours before** or 6 hours after it"]]],
    ["s", "Side effects", ["Weight gain, poor sleep (then take it in the morning), higher lipids", "Rare: liver, allergy", "Tablets for children can be melted in breast milk"]]],
  cmp: [["Rifampicin", "50 mg twice a day", "WHO: the same. New studies suggest that once a day may be enough", "Stay with twice a day until the guideline changes", "same", ["whotbhiv"]]],
  rel: [["prescribing-renal-hepatic", "Doses in kidney and liver disease"]] },

{ id: "toxic", pg: "36–39", pdf: 44, t: "Side effect: what now?",
  one: ["Mild: treat and go on. **Severe: stop all, support, then start again without the guilty medicine.**"],
  b: [
    ["tb", "By problem", ["Problem", "More likely if", "Do"], [
      ["Abacavir allergy", "HLA-B*5701", "Stop, **never again**"],
      ["AZT: anaemia, low neutrophils", "CD4 under 200, low before, co-trimoxazole, ganciclovir", "Change to TDF or ABC; or low-dose AZT"],
      ["AZT: lactic acidosis", "BMI over 25, long use", "Stop all, support; later ABC, TDF or 3TC"],
      ["AZT: fat loss", "Low CD4", "Change to TDF or ABC"],
      ["TDF: kidney, Fanconi", "Kidney disease, over 60, under 50 kg, diabetes, hypertension, with PI", "Stop; then ABC, TAF or AZT"],
      ["TDF: bones", "Rickets, old fracture, low vitamin D", "Watch; other medicine"],
      ["TDF: acid blood, fatty liver", "Long use, obesity, liver disease", "Stop, support"],
      ["NVP (EFV less): rash", "", "Mild: antihistamine. Moderate, dry, no fever: change NVP to EFV. **Mucosa, fever, severe: stop everything**; later other class"],
      ["NVP: liver", "Hepatitis B or C", "ALT over 5 times the baseline: stop, later another medicine"],
      ["EFV: head, mood", "Mental illness", "At bedtime; 400 mg; or DTG"],
      ["EFV: fits, breast growth, liver", "Epilepsy, liver disease", "Change"],
      ["PI: diarrhoea (LPV/r most)", "", "Treat, go on"],
      ["PI: lipids, ECG, liver", "Obesity, heart block, hepatitis", "ATV/r or DRV/r instead of LPV/r; ask an expert"],
      ["DTG: sleep, weight", "Over 60, women, low CD4, with TAF", "Morning dose; food and movement; other medicine if much"],
      ["DTG: liver, allergy", "Hepatitis B or C", "EFV or boosted PI"]]]] },

{ id: "preg", pg: "40–43", pdf: 48, t: "HIV in pregnancy",
  one: ["**Test every pregnant woman early and again at 36 weeks. TLD the same day, for life.** With treatment under 2% of babies are infected, without it 25–45%."],
  b: [
    ["tb", "When does the virus reach the baby? (without treatment)", ["Time", "Risk", "Higher with"], [["Pregnancy", "5–10%", "High viral load, malaria, STI, poor food"], ["Birth", "10–20%", "High viral load, waters broken over 4 hours, instruments, scalp electrode, infection of the membranes"], ["Breastfeeding", "10–20%", "High viral load, long feeding, early mixed feeding, sore nipples, mastitis, thrush in the baby"]]],
    ["s", "Test", ["First antenatal visit, best in the first 3 months. Missed? Next visit", "Never tested: in labour or right after birth", "Again in the last 3 months, best at **36 weeks**"]],
    ["s", "Care", ["Normal antenatal care, in a team. Look for TB and other infections", "**TDF + 3TC + DTG** at any CD4", "**Folic acid 5 mg a day** if she wants a baby or is in the first 3 months, on DTG", "TB prevention: **isoniazid 300 mg a day for 6 months**. No skin test needed. 3HP is not studied enough in pregnancy", "Pregnancy does not make HIV worse. HIV is no reason to end a pregnancy"]],
    ["tb", "Tests", ["Test", "When"], [["Blood count, kidney, liver", "First visit, 24–28 weeks"], ["Viral load", "First visit, then every 3 months. Rising: resistance test"], ["CD4", "First visit, then every 3 months"], ["Viral load for the birth plan", "**36 weeks**"]]]],
  cmp: [["Dolutegravir at conception", "Allowed, folic acid 5 mg", "First worry in Botswana (4 of 426 births) got much smaller: 10 of 9460 (0.11%) in 2022, near the normal rate", "Do not change DTG because of pregnancy", "same", ["tsepamo"]], ["Folic acid dose", "5 mg", "Usual advice: 0.4 mg for all; 5 mg only for high risk", "The Bhutan dose is safe; do not stop it", "diff", []]],
  rel: [["hiv-pregnancy", "HIV in pregnancy"]] },

{ id: "birth", pg: "42–43, 47", pdf: 50, t: "Birth and after birth",
  one: ["Viral load **under 50 at 36 weeks: normal birth. Over 50 or unknown: planned caesarean at 38 weeks.** Never stop the tablets."],
  b: [
    ["tb", "Way of birth", ["Viral load", "Plan"], [["Under 50", "Vaginal. Caesarean only for the usual reasons, at the usual time"], ["Over 50, or unknown", "Caesarean at **38 completed weeks**, before labour and before the waters break"], ["Comes in labour or with broken waters", "Vaginal birth is allowed; no proof that a caesarean still helps"]]],
    ["dose", "Load over 1000, or not on treatment", [
      ["Zidovudine into the vein", [["First hour", "2 mg/kg"], ["Then", "1 mg/kg per hour until the cord is clamped"], ["Planned caesarean", "Start at least **3 hours** before"]], "The book writes “1 mg/kg for 2 hours”; the usual dose is 1 mg/kg **each hour**."],
      ["No zidovudine infusion?", [["Give at once", "1 tablet TLD + nevirapine 200 mg once, more than 2 hours before birth"]], "Order 1–2 nevirapine doses in time."]]],
    ["s", "Vaginal birth: avoid", ["Cutting (episiotomy)", "Many internal examinations", "Scalp electrode", "Long labour", "Vacuum and forceps"]],
    ["s", "After birth", ["Normal care. Firm bra, paracetamol; the book gives pyridoxine 100 mg a day for 5 days to stop milk", "Go on with the tablets for life. After 6 weeks to the care unit (CST)", "Talk about contraception; her choice", "HPV test from **25 years**, or at 6 weeks after birth if never done; negative: every 3 years", "HPV vaccine if never given: 0, 2, 6 months"]]],
  cmp: [
    ["Limit for caesarean", "Over **50**", "USA: over **1000** near the birth. Britain: consider from 50, advise from **400**", "Bhutan operates earlier. Between 50 and 1000 discuss the risk of the operation too", "diff", ["nihhiv"]],
    ["Stopping milk", "Pyridoxine, firm bra", "Not a proven way. Britain uses one dose of cabergoline", "Pyridoxine probably does little", "diff", []]],
  rel: [["postpartum-contraception", "Contraception after birth"], ["cervical-screening-results", "Cervical screening"]] },

{ id: "newborn", pg: "44–46", pdf: 52, t: "The newborn of a mother with HIV",
  one: ["**Preventive medicine within 6–12 hours of birth.** Low risk: nevirapine. High risk: nevirapine **and** zidovudine for 6 weeks. Positive test: three medicines."],
  b: [
    ["do", "In the first minutes", ["Wipe mouth, nose, eyes when the head is out", "Clamp the cord at once, do not milk it; cover it when cutting", "Suck out gently, only with meconium", "Warm bath with mild soap, with gloves", "Vitamin K and vaccines as for every baby"]],
    ["tb", "Risk and medicine", ["Risk", "Who", "Medicine"], [["Low", "Mother’s load 1000 or less, always; or load unknown but 4 weeks or more of treatment", "**Nevirapine** once a day, 4–6 weeks. Book: 2 mg/kg. **WHO gives more from 2 kg (15 mg from 2.5 kg): ask the paediatrician**"], ["High", "Mother untreated or under 4 weeks; load over 1000 in the last 4 weeks; found in labour or after birth", "**Zidovudine + nevirapine**, 6 weeks (WHO 2026: three medicines)"], ["Infected", "Baby’s NAAT positive", "**AZT + 3TC + NVP**, treatment doses"]]],
    ["tb", "Zidovudine, twice a day", ["Baby", "Dose"], [["35 weeks or more, birth to 4 weeks", "4 mg/kg (syrup 10 mg/mL: 2 to under 3 kg **1 mL**, 3 to under 4 kg **1.5 mL**, 4 to under 5 kg **2 mL**)"], ["30 to under 35 weeks", "2 mg/kg for 2 weeks, then 3 mg/kg to 6 weeks"], ["Under 30 weeks", "2 mg/kg for 4 weeks, then 3 mg/kg to 8–10 weeks"], ["Older than these, **only if infected**", "12 mg/kg"]]],
    ["tb", "Nevirapine, twice a day, treatment of an infected baby", ["Baby", "Dose"], [["37 weeks or more", "6 mg/kg for 4 weeks"], ["34 to under 37 weeks", "4 mg/kg for 1 week, then 6 mg/kg to 4 weeks"], ["32 to under 34 weeks", "2 mg/kg for 2 weeks, 4 mg/kg to 4 weeks, 6 mg/kg to 6 weeks"], ["After that, only if infected", "200 mg/m²"]]],
    ["tb", "Lamivudine, twice a day (32 weeks or more)", ["Age", "Dose"], [["Birth to 4 weeks", "2 mg/kg"], ["Older", "4 mg/kg"]]]],
  cmp: [
    ["Nevirapine to prevent, low risk", "**2 mg/kg once a day** at every weight", "WHO weight table: 2 mg/kg only for babies **under 2 kg**; about 10 mg a day for 2–2.5 kg and 15 mg a day above", "A 3 kg baby gets 6 mg here and 15 mg by WHO. **Ask the paediatrician for the dose**", "diff", ["whonvp"]],
    ["High risk", "Two medicines", "WHO 2026: **three** medicines", "Ask the paediatrician", "diff", ["whohiv26"]],
    ["Low risk, how long", "4–6 weeks", "WHO 2026: 6 weeks for all exposed babies", "Give 6 weeks", "adds", ["whohiv26"]]],
  flag: ["Page 45, babies under 30 weeks: the last line says 12 mg/kg “after **6** to 10 weeks”, but 3 mg/kg goes on until 8–10 weeks. Read: 12 mg/kg after 8–10 weeks, only if infected."] },

{ id: "feed", pg: "46, 64–67", pdf: 54, t: "Feeding the baby",
  one: ["Bhutan: **no breastfeeding; the government gives infant formula free.** Safe water, clean cup, right amount. Never mix breast milk and formula."],
  b: [
    ["tb", "How much formula", ["Month", "Weight", "Per day", "Feeds", "500 g tins a month"], [["1", "3 kg", "450 mL", "8 × 60 mL", "4"], ["2", "4 kg", "600 mL", "7 × 90 mL", "6"], ["3", "5 kg", "750 mL", "6 × 120 mL", "7"], ["4", "5 kg +", "750 mL", "6 × 120 mL", "7"], ["5", "6 kg", "900 mL", "6 × 150 mL", "8"], ["6", "6 kg +", "900 mL", "6 × 150 mL", "8"], ["7–8", "", "", "", "7"], ["9–24", "", "", "", "6"]]],
    ["s", "Up to 6 months", ["Only formula, nothing else", "Right strength, made just before. Use within 2 hours, throw the rest away", "**Cup, not bottle.** Wash with hot soapy water", "At least 8 feeds in the first 2 months, later 6"]],
    ["s", "6 to 12 months", ["About 500 mL milk or formula from a cup. No milk: 4–5 meals", "3 meals of ¾ cup and 1 snack: protein, fruit, vegetables; liver or meat if possible"]],
    ["s", "1 to 2 years", ["3 meals of 1 cup and 2 snacks; about 500 mL milk; fruit or vegetables twice a day", "Own plate and spoon, help the child to eat"]],
    ["s", "HIV needs more energy", ["Infected child: **+10%**. With chronic illness or TB: +25–30%. After severe malnutrition: +50–100%"]],
    ["s", "Wasting is", ["Weight loss over 10%; **or** two big lines down on the growth chart; **or** under the 5th line weight-for-height twice, 30 days apart, with chronic diarrhoea or fever"]]],
  cmp: [
    ["Breastfeeding", "Advised against", "WHO: mother on good treatment breastfeeds **only breast milk for 6 months** and may go on longer; the baby takes medicine", "Two different ways: formula is right only with safe water and enough supply. A mother who wants to breastfeed needs support, not blame: undetectable virus, medicine for the baby, frequent tests", "diff", ["whohiv26"]],
    ["Cow’s milk at home", "Recipe: 2 parts milk, 1 part water, sugar", "WHO no longer advises home-made milk under 6 months", "Use only formula", "diff", []]],
  flag: ["Page 64 says formula for the first **two years** and, two lines later, until **one year**. Page 46 says two years. Ask the programme."] },

{ id: "eid", pg: "4–5, 49–50, 124", pdf: 57, t: "Is the baby infected?",
  one: ["Under 18 months an **antibody test shows the mother’s antibodies**. Use the virus test (**NAAT**): at birth, at 4–6 weeks, at 9 months, and antibodies at 18 months."],
  b: [
    ["do", "Steps", ["**Birth (0–2 days)**: NAAT if possible", "**4–6 weeks**, or as soon as the baby is seen: NAAT for all", "**9 months**: NAAT, also when well", "**18 months**, or 3 months after the last breast milk, whichever is later: antibody test", "Any NAAT positive: **start treatment now** and take a second sample"]],
    ["s", "Rules", ["Second test negative? Do a **third** before you stop the medicine", "Few infected mothers’ babies are infected today, so false positives count more", "Negative antibody in a baby without breast milk for 6 weeks: most probably not infected", "9–18 months: antibody test first is possible; reactive → NAAT", "Ill baby that looks like HIV: NAAT today"]],
    ["red", "No virus test? Treat as severe HIV when", ["Antibody positive **and** an AIDS illness", "**or** antibody positive and two of: thrush, severe pneumonia, severe sepsis", "More likely: mother died of HIV or is very ill"]]],
  flag: ["Page 5 says for 9 months “repeat at 18 months if positive”. The text below and the flowchart say: reactive → **NAAT now**, and treat. Do not wait until 18 months.", "Page 4 says 4–6 weeks, page 5 six weeks. Take the first chance from 4 weeks."],
  rel: [["hiv-child", "HIV, children"]] },

{ id: "childsign", pg: "48–54", pdf: 56, t: "The child with HIV: signs, start, CD4",
  one: ["Think of HIV in a child who has **thrush after the newborn time, big parotid glands, repeated severe infections or does not grow**. Start treatment at once."],
  b: [
    ["s", "Why children are different", ["Without help about a third of the babies are infected, and they die 4 times more often before the age of 2", "The immune system is young: illness runs fast, the brain is hit early", "CD4 is normally higher: under 5 years use the **percentage**", "Doses change with growth; explain the illness step by step as the child gets older"]],
    ["s", "Think of HIV", ["3 or more severe bacterial infections in 12 months", "Thrush: without antibiotics, over 30 days, coming back, or in the gullet", "Parotid swelling over 14 days; lymph nodes at 2 places; big liver", "Fever over 7 days or again and again", "Late steps, small head, stiff limbs", "Shingles; much fungus or molluscum; itchy rash; chronic pus in the lung", "No growth, above all in a breastfed baby under 6 months"]],
    ["red", "Almost only in HIV", ["Pneumocystis pneumonia, oesophageal thrush", "Lymphoid interstitial pneumonia (LIP)", "Fistula between rectum and vagina in a girl"]],
    ["tb", "CD4 stage by age", ["Stage", "Under 1 year", "1–5 years", "6 years and over"], [["1", "1500 or more (34%)", "1000 or more (30%)", "500 or more (26%)"], ["2", "750–1499 (23–33%)", "500–999 (22–29%)", "200–499 (14–25%)"], ["3 (AIDS)", "under 750 (under 26%)", "under 500 (under 22%)", "under 200 (under 14%)"]]],
    ["s", "Outlook", ["Worse: ill in the first year, opportunistic infection, brain disease", "Better: only lymph nodes, big liver or spleen, parotid glands", "Viral load tells most"]]],
  flag: ["CD4 stage 3 under 1 year is printed as **under 26%** although stage 2 begins at 23%. The American original has 26–33% for stage 2."],
  rel: [["hiv-child", "HIV, children"], ["moderate-acute-malnutrition", "Malnutrition"]] },

{ id: "childoi", pg: "55–62", pdf: 63, t: "Infections in children with HIV",
  one: ["Pneumonia that does not improve in 5–7 days: **think of Pneumocystis** and give high-dose co-trimoxazole."],
  b: [
    ["tb", "Illness and treatment", ["Illness", "Signs, proof", "Treatment"], [
      ["Pneumonia", "Fever, fast breathing, X-ray", "Ampicillin or penicillin + gentamicin; fails: ceftriaxone, or ciprofloxacin + gentamicin"],
      ["Pneumocystis (PCP)", "Dry cough, blue, **little to hear**; ground-glass X-ray; high LDH", "**Trimethoprim part 15–20 mg/kg per day** in 3–4 doses, 21 days; prednisolone if severe"],
      ["Mouth thrush", "White, can be wiped off", "Clotrimazole lozenge or nystatin 400,000–600,000 units 5 times a day, or fluconazole 3–6 mg/kg a day, 7–14 days"],
      ["Oesophageal thrush", "Pain on swallowing", "Fluconazole 3–6 mg/kg a day, 14–21 days"],
      ["Cryptococcus", "Fever, headache, drowsy; papules with a dent", "Amphotericin B 0.7–1.5 mg/kg a day + flucytosine 25 mg/kg 4 times a day, 2 weeks; fluconazole 5–6 mg/kg twice a day 8 weeks; then 3–6 mg/kg a day"],
      ["Herpes of the mouth", "Fever, painful ulcers", "Aciclovir 20 mg/kg 3 times a day by mouth, or 5–10 mg/kg 3 times into the vein, 7–14 days"],
      ["Herpes of the brain, or spread", "Fever, strange, fits", "Aciclovir **10 mg/kg** (500 mg/m²) 3 times into the vein, 21 days"],
      ["Chickenpox", "Itchy blisters", "Weak immunity: aciclovir 10 mg/kg 3 times into the vein, 7 days. Mild: by mouth"],
      ["Shingles", "Painful band", "Aciclovir 20 mg/kg 4 times a day (800 mg at most), 7 days"],
      ["CMV", "Often no complaint; floaters, loss of sight", "Ganciclovir 5 mg/kg twice a day 14–21 days, then maintenance"],
      ["MAC", "Fever, thin, diarrhoea", "Clarithromycin 7.5–15 mg/kg twice (500 mg at most) + ethambutol 15–25 mg/kg a day, 12 months; severe: third medicine"],
      ["Cryptosporidium", "Long watery diarrhoea", "**HIV treatment**, fluids, food. Nitazoxanide twice a day: 1–3 years 100 mg, 4–11 years 200 mg"]]],
    ["tb", "HIV and the organs", ["Organ", "Look for"], [["Brain", "Lost skills, small head"], ["Heart", "Big weak heart, fluid, rhythm"], ["Kidney", "Protein, blood, hypertension, acidosis, failure"], ["Blood", "Anaemia, low platelets, low white cells"]]]],
  flag: ["Page 57 prints clotrimazole “10 **g**”. A lozenge holds 10 **mg**.", "Page 59 prints aciclovir “10 mg/**mg**”. It means 10 mg/**kg**."],
  rel: [["pneumocystis-pneumonia", "Pneumocystis pneumonia"], ["cryptosporidiosis", "Cryptosporidiosis"]] },

{ id: "childprev", pg: "63–64", pdf: 71, t: "Prevention in children: co-trimoxazole, TB, vaccines",
  one: ["Every exposed baby gets **co-trimoxazole from 6 weeks** until HIV is excluded. Child with HIV under 5: always."],
  b: [
    ["tb", "Co-trimoxazole", ["Child", "Start", "Stop"], [["Exposed baby", "6 weeks of age", "HIV excluded at the right age, no more risk"], ["HIV, under 5 years", "**All**", "Over 5, well, 6 months of treatment, virus suppressed, CD4 over 350"], ["HIV, over 5 years", "Stage 3 or 4, or CD4 350 or less", "The same"]]],
    ["tb", "Dose once a day", ["Weight", "Dose"], [["2.5–4.9 kg", "100 mg sulfamethoxazole + 20 mg trimethoprim"], ["5–13.9 kg", "200 + 40 mg"]]],
    ["s", "TB prevention", ["No sign of TB: isoniazid **10 mg/kg a day** (300 mg at most) for 6 months, with pyridoxine 5–10 mg a day"]],
    ["s", "Vaccines", ["All normal vaccines", "**BCG**: exposed baby yes. **Proven HIV: only after treatment has started**", "Measles: extra dose from 6 months where measles is common", "Pneumococcus: extra dose in the second year if the three doses came before 12 months"]]],
  cmp: [["TB prevention", "6 months isoniazid", "WHO and the Bhutan TB guideline also have 3 months isoniazid + rifampicin; with DTG double the DTG dose", "Shorter is more often finished. On nevirapine or lopinavir keep isoniazid", "adds", ["tbtpt24"]]],
  flag: ["The tables on page 63 are headed “**clotrimazole** prophylaxis”. It means **co-trimoxazole**. Clotrimazole is a cream or lozenge against fungus!"] },

{ id: "prep", pg: "68–75", pdf: 76, t: "PrEP: tablets before the risk",
  one: ["For HIV-**negative** people with a high risk: **TDF 300 + 3TC 300 mg once a day.** HIV test before the start and every 3 months. No protection against other infections or pregnancy."],
  b: [
    ["s", "Who", ["HIV negative, **and** partner with HIV whose virus is not suppressed, **or**", "Sex in a group with much HIV **and** one of: no condom with more than one partner, partner at risk, had an STI, used PEP, asks for PrEP"]],
    ["red", "Not when", ["HIV positive", "Fever, rash, sore throat after a fresh risk: could be acute HIV", "Allergy; eGFR **under 60**"]],
    ["tb", "Before the start", ["Test", "What then"], [["HIV", "Risk in the last 72 hours: **PEP first for 28 days, then PrEP**"], ["Creatinine", "eGFR under 60: repeat. Over 60: start"], ["Hepatitis B", "Negative: vaccinate. Positive: assess; PrEP is allowed"], ["Hepatitis C, syphilis, STI", "Treat"], ["Pregnancy", "PrEP is allowed, also when breastfeeding"], ["Talk", "Condoms, contraception, violence at home, drugs, mood; vaccines (hepatitis A, HPV, mpox)"]]],
    ["tb", "Follow-up", ["What", "When"], [["HIV test", "Every 3 months"], ["Creatinine", "Month 3, then every 6 months"], ["Side effects, tablets, STI signs", "Every visit (3, 6, 9, 12 months); teenagers monthly"], ["Syphilis, gonorrhoea, chlamydia", "Every 6 months"], ["Hepatitis C (men with men)", "Every 12 months"]]],
    ["s", "Daily PrEP", ["Any time, with or without food. Forgotten? Take it when you remember", "**7 days** before full protection: use condoms", "Stop: go on for **7 days** after the last risk", "Nausea, headache in the first month; creatinine can rise and falls again"]],
    ["do", "Event-driven 2 + 1 + 1: only men who have sex with men", ["**2 tablets, 2 to 24 hours before** sex", "1 tablet 24 hours after the first two", "1 tablet 48 hours after the first two", "More sex? One tablet a day until 2 days after the last time"]],
    ["s", "2 + 1 + 1 not for", ["Women, trans women, trans men with vaginal sex, men who have sex with women", "Chronic hepatitis B", "Fits when sex is less than twice a week and can be planned 2 hours ahead"]]],
  cmp: [
    ["Injections", "Tablets only", "WHO: also **lenacapavir every 6 months** (July 2025), cabotegravir every 2 months, vaginal ring", "Lenacapavir is a strong new choice for people who forget tablets", "adds", ["wholen25"]],
    ["2 + 1 + 1", "Only men with men; not with hepatitis B", "WHO 2022: **all** cisgender men, and trans and gender-diverse people assigned male at birth (sexual risk); hepatitis B is no barrier", "Wider use possible", "diff", ["whoprep22"]],
    ["Creatinine", "For all", "WHO 2022: may be left out under 30 years without kidney risk", "Do not refuse PrEP because a laboratory is missing", "adds", ["whoprep22"]]],
  rel: [["hiv-pep-prep", "PEP and PrEP"]] },

{ id: "pep", pg: "80–85", pdf: 88, t: "PEP: after the risk",
  one: ["**An emergency. First dose now, at the latest 72 hours after.** TDF + 3TC + DTG once a day for **28 days**. Test afterwards, not before."],
  b: [
    ["do", "The first hour", ["Wash the wound with **soap and water**. Do not squeeze, no brush, no spirit, iodine or peroxide", "Eye or mouth: rinse with water or saline", "**First dose now.** Then talk, assess, test"]],
    ["tb", "Which fluid?", ["Infectious", "Possibly", "Not, unless bloody"], [["Blood, semen, vaginal fluid, breast milk", "Fluid of the brain, joint, chest, belly, amniotic fluid", "Saliva, tears, sweat, urine, stool"]]],
    ["tb", "Which contact?", ["PEP", "No PEP"], [["Needle or cut with blood; splash into eye, nose, mouth; broken skin; bite with blood", "Kiss, spit, mouth-to-mouth; bite without blood"], ["Shared needle; vaginal or anal sex; sexual abuse; oral sex: low risk", "Needle that never touched a person with or at risk of HIV"]]],
    ["s", "More risk, less risk", ["More: high viral load, genital ulcer, thick hollow needle, blood to blood", "Less: undetectable virus (**no** sexual transmission), gloves"]],
    ["dose", "28 days", [
      ["Adult", [["First choice", "TDF + 3TC + DTG"], ["Other", "TDF + 3TC + LPV/r"]]],
      ["Child under 10 years", [["First choice", "ABC + 3TC + DTG by weight"], ["Other", "ABC + 3TC + LPV/r"]]]]],
    ["tb", "The source person", ["Finding", "Do"], [["Known HIV, or cannot or will not be tested", "**Full 28 days**"], ["Tested (with consent): negative, no risk in the last 4 weeks", "Stop PEP"], ["Negative, but a risk in the last 4 weeks", "HIV RNA; go on until the result. Negative: stop. Positive: 28 days"]]],
    ["s", "Tests and care", ["Exposed person: HIV at once and again 3–6 months after; pregnancy; hepatitis B and C; Hb if AZT is used", "Consent (spoken is enough), side effects, safer sex, support after violence, record kept private"]],
    ["s", "Later than 72 hours", ["No PEP. HIV test now, after **4 and 12 weeks**"]]],
  cmp: [
    ["How fast", "72 hours at the latest", "WHO 2024: best within **24 hours**; PEP also in the community, pharmacies, by trained non-doctors", "Every hospital and PHC needs a starter dose", "adds", ["whopep24"]],
    ["Last test", "3–6 months", "USA 2025: 4–6 weeks and **12 weeks**, no test at 6 months", "12 weeks is enough and ends the worry earlier", "diff", ["cdcpep25"]]],
  flag: ["Page 83 sends you to “chapter 7” for child doses. They stand in chapter **2**, table 7."],
  rel: [["hiv-pep-prep", "PEP and PrEP"]] },

{ id: "iris", pg: "76–79", pdf: 84, t: "IRIS: worse after starting treatment",
  one: ["In the first **4–8 weeks** the immune system wakes up and fights hidden or known germs. **Go on with the HIV medicine**, treat the germ, give steroids if severe."],
  b: [
    ["tb", "Two kinds", ["Kind", "Meaning"], [["Paradoxical", "Known illness (TB, cryptococcus) gets worse"], ["Unmasking", "Hidden illness appears for the first time"]]],
    ["s", "Diagnosis: all of", ["HIV", "Inflammation after starting, restarting or changing treatment, with CD4 up or virus down", "Not explained by the infection itself, a new infection or a drug", "Fitting time"]],
    ["s", "More likely", ["CD4 **under 100** at the start; fast rise of CD4, fast fall of virus (90 days)", "Many germs before; young; men; genes. 25–30% of patients get it"]],
    ["s", "Prevent", ["Look for TB and cryptococcus **before** the start; keep the waiting times", "TB of the lung, better on treatment, CD4 100 or less: **prednisone 40 mg a day 14 days, then 20 mg a day 14 days**", "CD4 under 100: eye doctor soon after the start (CMV)", "Hepatitis B or C: liver values before, at 6 and 12 weeks, then every 6 months"]],
    ["tb", "Treat", ["Severity", "Do"], [["Mild", "NSAID; drain pus; take out painful nodes; inhaled steroid for cough"], ["Severe: breathing, brain, sight", "Prednisone 1–2 mg/kg a day 1–2 weeks and slowly down, or 40 mg 14 days, then 20 mg 14 days"], ["Life in danger", "Only then think of stopping the HIV medicine"]]],
    ["red", "No steroid in", ["Kaposi sarcoma", "Cryptococcal meningitis", "Viral hepatitis and herpes IRIS"]],
    ["s", "Dangers", ["Lung failure, brain pressure, PML, new cancer, blindness from CMV"]]],
  cmp: [["Prednisone to prevent TB-IRIS", "Yes, CD4 100 or less", "South African trial, 240 patients: 39 instead of 56 had IRIS (30% less), no more severe infections or cancers", "Exclude resistant TB, Kaposi sarcoma and hepatitis B first", "same", ["predart"]]],
  flag: ["This chapter delays treatment “up to 4 weeks” in cryptococcal meningitis, page 10 and 106 say **4–6 weeks**. Take 4–6 weeks."],
  rel: [["iris-hiv-tb", "IRIS in HIV and TB"]] },

{ id: "prevent", pg: "86–88", pdf: 94, t: "Adults: three medicines that prevent",
  one: ["**Co-trimoxazole** (CD4 under 350 or stage 3–4), **TB prevention** (all without TB), **fluconazole** (positive cryptococcal antigen without meningitis)."],
  b: [
    ["s", "TB prevention: rules", ["Ask at **every** visit: cough, fever, weight loss, night sweats? Chest X-ray, Xpert or LAM", "No TB: start at once. No skin test needed. Any CD4, also on treatment, after old TB, in pregnancy", "Not now: something speaks against it (for example liver disease). Ask again next time"]],
    ["dose", "TB prevention: choose one", [
      ["3HP, once a week, 12 weeks", [["Over 30 kg", "3 tablets (900 mg rifapentine + 900 mg isoniazid)"], ["14 years and over, 20–30 kg", "2 tablets"]]],
      ["Isoniazid every day, 6 months", [["Adult", "5 mg/kg, 300 mg at most"], ["Pregnant", "This one"]]],
      ["Pyridoxine", [["Dose", "25 mg a day with isoniazid"]]]]],
    ["tb", "Co-trimoxazole 960 mg a day (2 single-strength tablets)", ["Start", "Stop"], [["Stage 3 or 4, or CD4 under 350; **everyone with TB**", "Well, virus suppressed, CD4 recovered"]]],
    ["tb", "Fluconazole when the blood antigen is positive", ["Time", "Dose"], [["2 weeks", "800 mg a day"], ["8 weeks", "400 mg a day"], ["Then", "200 mg a day"], ["Stop", "After 1 year, stable: CD4 **100 or more** twice in 6 months with suppressed virus; without viral load tests CD4 **200 or more** twice"]]]],
  cmp: [
    ["TB prevention", "3HP or isoniazid", "WHO 2025: **3HP first** for adults and teenagers with HIV", "Three months are finished more often. Works with DTG once a day", "same", ["whohiv26"]],
    ["Fluconazole, first 2 weeks", "800 mg", "WHO: 800–1200 mg", "Do a spinal tap first if possible", "same", ["crypto22"]]],
  flag: ["Page 87 says pyridoxine must be given 12 hours apart from TB medicine. This is not needed; give it together."] },

{ id: "coinf", pg: "89", pdf: 97, t: "Hepatitis B and C with HIV",
  one: ["Hepatitis B: the treatment **must hold tenofovir** (TDF or TAF), and it is **never stopped**. Hepatitis C can be cured."],
  b: [
    ["s", "Hepatitis B", ["HIV + B: cirrhosis and liver cancer come 4–5 times faster, death about 10 times more often", "Treat at once, any CD4", "TLD treats both. **Stopping tenofovir can cause a dangerous flare**", "Changing for failure: keep tenofovir in"]],
    ["s", "Hepatitis C", ["Faster cirrhosis, above all with CD4 under 200", "Treat after the national hepatitis guideline"]]],
  cmp: [["Two-drug treatment", "Not in the book", "WHO 2026: DTG + 3TC only **without** hepatitis B", "Lamivudine alone against B leads to resistance", "adds", ["whohiv26"]]],
  rel: [["hepatitis-b-serology", "Hepatitis B tests"], ["hepatitis-c-serology", "Hepatitis C tests"]] },

{ id: "ahd", pg: "90–93", pdf: 98, t: "Advanced HIV: the package",
  one: ["**CD4 under 200 or stage 3–4 = advanced HIV** (from 5 years). Look actively for **TB, cryptococcus, Pneumocystis**. These kill in the first months."],
  b: [
    ["tb", "Which infection at which CD4", ["CD4", "Think of"], [["200–500", "Pneumococcus, lung TB, shingles, thrush"], ["Under 200", "**Pneumocystis**, TB outside the lung"], ["Under 100", "**Toxoplasma, cryptococcus**, other fungi, cryptosporidium, oesophageal thrush"], ["Under 50", "**CMV, MAC**"]]],
    ["tb", "The package", ["What", "For whom"], [["Sputum Xpert", "TB signs, any CD4"], ["Urine **LF-LAM**", "In hospital CD4 200 or less; outside 100 or less; any CD4 with TB signs or very ill"], ["Blood cryptococcal antigen", "CD4 under 100 (not in children). Positive: spinal tap, brain MRI"], ["Co-trimoxazole", "CD4 under 350 or stage 3–4"], ["TB prevention", "All without TB"], ["Fluconazole", "Antigen positive, no meningitis (not children)"], ["HIV medicine", "Fast. **Wait if TB meningitis or cryptococcal meningitis is possible**"], ["Close support", "CD4 under 200: extra counselling, home visits"]]],
    ["s", "Kinds of prevention", ["Primary: before the first time", "Secondary: so that it does not come back"]]],
  cmp: [["Cryptococcal antigen", "CD4 under 100", "WHO: under 100 strongly, and **think of it under 200**", "Test under 200 if you can", "adds", ["crypto22"]], ["Leaving hospital", "Not described", "WHO 2025: plan the discharge and follow up early", "Many die in the weeks after hospital: call and visit", "adds", ["whoahd25"]]] },

{ id: "tb", pg: "94–96", pdf: 102, t: "TB and HIV together",
  one: ["TB is the **first killer** in HIV. Treat TB first, HIV medicine within **2 weeks**, dolutegravir **twice** a day, co-trimoxazole for all."],
  b: [
    ["s", "Why it is hard", ["HIV: half get TB in their life (without HIV 5–10%)", "More TB outside the lung, more resistant TB, unusual X-ray", "Many tablets, more side effects"]],
    ["s", "Find it", ["X-ray, Xpert, culture also when the smear is negative, urine LAM"]],
    ["tb", "Treat", ["Form", "TB medicine", "HIV medicine"], [["TB", "**2HRZE/4HR**", "Within 2 weeks. Already on it: go on"], ["TB meningitis", "12 months + steroid for 8 weeks", "After 4–8 weeks"], ["Resistant TB", "See the TB guideline", "Soon, any CD4. **No zidovudine** with BPaLM (blood)"]]],
    ["s", "Which HIV medicine", ["TDF + 3TC + **DTG 50 mg twice a day**", "Other: TDF + 3TC + EFV 600 mg", "**No protease inhibitor with rifampicin**; then rifabutin"]],
    ["s", "Also", ["Co-trimoxazole 960 mg a day from day 1 to the end of TB treatment, then by CD4"]]],
  cmp: [["TB meningitis: when HIV medicine", "4 weeks (page 10), 4–8 weeks (page 95)", "WHO: 4–8 weeks", "Not earlier than 4 weeks", "same", ["whotbhiv"]]],
  rel: [["hiv-tb-coinfection", "HIV and TB"], ["tb-meningitis", "TB meningitis"]] },

{ id: "mac", pg: "96–99", pdf: 104, t: "MAC and CMV: CD4 under 50",
  one: ["**MAC**: fever, sweats, thin, diarrhoea, blood culture. **CMV**: floaters, loss of sight: eye doctor today."],
  b: [
    ["tb", "MAC", ["Step", "Medicine"], [["Treat 12 months", "Clarithromycin 500 mg twice a day **or** azithromycin 500 mg a day, + ethambutol 15 mg/kg a day"], ["Severe", "Add ciprofloxacin 500–700 mg twice a day and/or amikacin 500 mg a day, 2–3 months"], ["Prevent the first time (CD4 under 50)", "Azithromycin 1000–1250 mg a week or clarithromycin 500 mg twice a day; stop at CD4 over 100 for 3 months"], ["Prevent return", "Same as treatment; stop after 12 months, no signs, CD4 over 100 for 6 months"]]],
    ["s", "MAC: proof", ["Blood culture positive in 90–95%", "Probable: stool, bone marrow, liver, skin"]],
    ["s", "CMV: where", ["Eye (85%), lung, brain, nerve roots, gullet, bowel", "Proof: eye background; PCR of eye fluid"]],
    ["tb", "CMV", ["Place", "Treatment"], [["Eye, 2–3 weeks", "Ganciclovir 5 mg/kg twice a day into the vein, or foscarnet 90 mg/kg twice, or valganciclovir 900 mg twice; sight in danger: injection into the eye"], ["Bowel, 3–8 weeks", "The same; mild: valganciclovir"], ["Brain", "Ganciclovir **+** foscarnet until the CSF is clear"], ["After", "Valganciclovir 900 mg a day; stop after 3 months of treatment and CD4 over 100 for 3 months"]]]],
  cmp: [["MAC prevention", "All with CD4 under 50", "USA: **not** needed when HIV treatment starts at once", "Spares tablets; exclude MAC first", "diff", []]],
  flag: ["Page 99 prints foscarnet “90 mg IV BID” for the eye. It must be 90 mg/**kg**, as in the lines below it.", "Page 34 lists azithromycin syrup as 200 mg/**mL**. The usual syrup is 200 mg in **5 mL**. Read the bottle."] },

{ id: "hsv", pg: "100–102", pdf: 108, t: "Herpes, chickenpox, shingles",
  one: ["With weak immunity sores are large and stay. **Brain, eye, spread over the body: aciclovir into the vein.**"],
  b: [
    ["dose", "Adult doses", [
      ["Herpes, first time, 7–10 days", [["Aciclovir", "400–800 mg 3 times a day"], ["or valaciclovir", "1 g twice a day"], ["Severe", "Aciclovir 5 mg/kg 3 times into the vein, then tablets 21–28 days until healed"]]],
      ["Herpes, again, 5–10 days", [["Aciclovir", "400 mg 3 times a day"], ["or valaciclovir", "1 g twice a day"]]],
      ["To prevent many attacks", [["Aciclovir", "400–800 mg 2–3 times a day"], ["or valaciclovir", "500 mg twice a day"]], "Also CD4 under 250 at the start of HIV treatment. Think again every year."],
      ["Herpes encephalitis", [["Aciclovir", "**10 mg/kg 3 times into the vein, 14–21 days**"]]],
      ["Chickenpox, 5–7 days", [["Valaciclovir", "1 g 3 times a day"], ["or aciclovir", "800 mg 5 times a day"]]],
      ["Shingles, 7–10 days", [["Valaciclovir", "1 g 3 times a day"], ["or aciclovir", "800 mg 5 times a day"]]],
      ["Shingles all over", [["Aciclovir", "10 mg/kg every 8 hours into the vein, then tablets, 10–14 days together"]]]]],
    ["s", "Good to know", ["Grouped painful blisters on red skin: the eye is enough. Unsure: PCR", "Triggers: sun, menstruation, fever", "Aciclovir does not work: foscarnet or cidofovir", "Shingles in several bands: advanced HIV"]]],
  flag: ["Page 101 speaks of the eye branch of the **facial** nerve. It is the **trigeminal** nerve."],
  rel: [["genital-herpes", "Genital herpes"], ["herpes-zoster-ophthalmicus", "Shingles of the eye"], ["varicella-adult", "Chickenpox"]] },

{ id: "pcp", pg: "102–104", pdf: 110, t: "Pneumocystis pneumonia and thrush",
  one: ["CD4 under 200, **dry cough, breathless on walking, fever, low oxygen**, X-ray cloudy on both sides (10–20% normal). High-dose co-trimoxazole 21 days, and a steroid if PaO₂ is under 70."],
  b: [
    ["dose", "Pneumocystis, 21 days", [
      ["Co-trimoxazole", [["Trimethoprim part", "**15–20 mg/kg per DAY** in 3–4 doses"], ["About 70 kg", "6 single-strength tablets (80/400) 3 times a day"], ["About 50 kg", "4 single-strength tablets 3 times a day"]], "The book prints a dose three times higher: see the warning below."],
      ["Prednisolone if PaO₂ under 70 mmHg or A-a gradient over 35", [["Days 1–5", "40 mg twice a day"], ["Days 6–10", "20 mg twice a day"], ["Days 11–21", "20 mg a day"]], "Begin within 72 hours."],
      ["Sulfa allergy", [["Clindamycin", "600–900 mg every 6 h into the vein, or 300–450 mg by mouth"], ["+ primaquine", "15–30 mg a day (test G6PD)"]]]]],
    ["tb", "Prevent", ["Start", "Medicine", "Stop"], [["CD4 under 200 or under 14%; after the illness", "Co-trimoxazole 960 mg a day. Allergy: dapsone 100 mg a day", "CD4 200 or more for over 3 months"]]],
    ["s", "Proof", ["Sputum or lung washing; LDH over 500. Effusion is rare", "**Do not wait for proof if the patient is breathless**"]],
    ["tb", "Thrush (CD4 under 200)", ["Place", "Treatment"], [["Mouth, 7–14 days", "Fluconazole 150 mg a day"], ["Gullet, 14–21 days", "Fluconazole 150–400 mg a day, or voriconazole 200 mg twice"], ["Vagina", "Fluconazole 150 mg once"], ["Prevent", "Not advised"]]]],
  cmp: [["Dose", "“15 mg/kg three times a day”", "All others: 15–20 mg/kg **per day**, divided", "The printed dose is **three times too high**", "diff", ["pcprev"]]],
  flag: ["**Dangerous misprint, page 103: trimethoprim “15 mg/kg TID + sulfamethoxazole 75 mg/kg TID”.** This is the dose for the **whole day**. Divide it by 3. For the same reason 6 tablets 3 times a day is too much for a light patient: count by weight.", "Page 102 gives LDH in mg/dL. The unit is U/L."],
  rel: [["pneumocystis-pneumonia", "Pneumocystis pneumonia"], ["oral-candidiasis", "Thrush"]] },

{ id: "crypto", pg: "104–106", pdf: 112, t: "Cryptococcal meningitis",
  one: ["**Headache + fever + CD4 under 100. A stiff neck is missing in 3 of 4.** Antigen test, spinal tap, and lower the pressure. HIV medicine only after 4–6 weeks."],
  b: [
    ["s", "Find it", ["Fever, headache, double vision, confused; lung or skin", "Spinal tap: **cryptococcal antigen** (result within 24 hours); not available: India ink", "No tap possible: antigen in blood. No test at all: refer now", "The killer is **high brain pressure**"]],
    ["dose", "Step 1: 2 weeks, best choice", [
      ["Liposomal amphotericin B", [["Once", "**10 mg/kg, one single dose**"]]],
      ["+ flucytosine", [["14 days", "100 mg/kg a day in 4 doses"]]],
      ["+ fluconazole", [["Adult, 14 days", "1200 mg a day"], ["Child, teenager", "12 mg/kg, 800 mg at most"]]]]],
    ["tb", "Something is missing?", ["Missing", "Give"], [["Liposomal amphotericin", "Amphotericin B deoxycholate 1 mg/kg a day + flucytosine 7 days, then fluconazole 1200 mg 7 days"], ["Every amphotericin", "Fluconazole 1200 mg + flucytosine 14 days"], ["Flucytosine", "Liposomal amphotericin 3–4 mg/kg a day + fluconazole 1200 mg, 14 days"], ["Liposomal **and** flucytosine", "Deoxycholate 1 mg/kg a day + fluconazole 1200 mg, 14 days"]]],
    ["tb", "Step 2 and 3", ["Time", "Fluconazole"], [["8 weeks", "400–800 mg a day (child 6–12 mg/kg)"], ["Then at least 1 year", "200 mg a day (child 6 mg/kg) until CD4 over 200 and virus suppressed"]]],
    ["red", "Not", ["No routine steroid", "No HIV medicine in the first 4–6 weeks: more deaths"]]],
  cmp: [
    ["First choice", "One dose of liposomal amphotericin", "WHO 2022: the same. AMBITION trial: 10-week deaths 24.8% against 28.7%, fewer severe side effects (50% against 62%)", "Short, safe, less nursing", "same", ["ambition", "crypto22"]],
    ["Brain pressure", "Named as the cause of death, no steps given", "WHO: measure at every tap; over 25 cm: let CSF out, daily if needed", "This saves lives. Repeat the tap when the headache returns", "adds", ["crypto22"]]],
  flag: ["**Cryptococcus in the blood without meningitis (page 106):** the text says “the same as for meningitis” but then prints only fluconazole 800 mg a day for 2 weeks, 400 mg for 8 weeks, then 200 mg. Do a spinal tap first and ask the HIV specialist which plan to use.", "Page 35 (medicine list) still has an older plan with 800 mg fluconazole after amphotericin. Use the plan of page 105–106."],
  rel: [["cryptococcosis", "Cryptococcosis"]] },

{ id: "fungi", pg: "107–108", pdf: 115, t: "Histoplasmosis and talaromycosis",
  one: ["Fever, thin, big nodes, liver and spleen, low blood cells, papules with a dent, travel to Thailand or South China: think of these fungi."],
  b: [
    ["tb", "Compare", ["", "Histoplasmosis", "Talaromycosis"], [
      ["Picture", "Fever, nodes, liver, spleen, weight loss; can look like sepsis; low blood cells", "Fever, **papules with a dent**, ulcers; nodes, liver, anaemia. CD4 under 50"],
      ["Proof", "Culture 85%, but 2–4 weeks; needle sample", "Skin scraping, node, marrow: yeast with a cross wall"],
      ["Severe", "Liposomal amphotericin 3 mg/kg a day 2 weeks (or deoxycholate 0.7–1 mg/kg)", "Liposomal amphotericin 3–5 mg/kg a day 2 weeks"],
      ["Mild, or next step", "Itraconazole 200 mg 3 times a day 3 days, then twice a day", "Itraconazole 200 mg twice a day 10 weeks"],
      ["Meningitis", "Liposomal amphotericin 5 mg/kg, 4–6 weeks", ""],
      ["Maintenance", "Itraconazole 200 mg twice a day 12 months; shorter if well and suppressed", "Itraconazole 200 mg a day until CD4 over 100 for 6 months"],
      ["HIV medicine", "Soon, if the brain is not ill", ""]]],
    ["tb", "Older medicine list: amphotericin B deoxycholate (page 34)", ["Illness", "Dose a day", "How long"], [
      ["Thrush of mouth or gullet, fluconazole does not work", "0.5–1 mg/kg", "Until the signs are gone"],
      ["Histoplasmosis, coccidioidomycosis", "0.5–1 mg/kg", "At least 6 weeks"],
      ["Talaromycosis (penicilliosis)", "0.6–1 mg/kg", "7–14 days, or until better"]]]],
  flag: ["Page 34 and pages 107–108 do not agree on amphotericin. **Use the plan of pages 107–108** (first table); it is the treatment chapter.", "Check on the vial which amphotericin it is. **Liposomal 3–5 mg/kg given as deoxycholate can kill.**"] },

{ id: "toxo", pg: "108–110", pdf: 116, t: "Toxoplasmosis and the brain in HIV",
  one: ["**Several spots in the brain, weakness on one side, fits, CD4 under 100: treat as toxoplasmosis.** Better after 1–2 weeks proves it."],
  b: [
    ["dose", "At least 6 weeks", [
      ["Co-trimoxazole", [["Dose", "Trimethoprim **5 mg/kg** + sulfamethoxazole 25 mg/kg, **twice** a day"]]],
      ["Other", [["Pyrimethamine", "200 mg on day 1, then 75 mg a day (under 60 kg: 50 mg)"], ["+ clindamycin", "600 mg 4 times a day"]], "Give folinic acid with pyrimethamine."],
      ["Swelling", [["Dexamethasone", "Only with swelling"]]],
      ["Fits", [["Epilepsy medicine", "Only after a fit. Not one that lowers DTG"]]]]],
    ["tb", "Prevent", ["", "Start", "Medicine", "Stop"], [["First time", "IgG positive and CD4 under 100", "Co-trimoxazole 960 mg once a day", "CD4 over 200 for 3 months"], ["Return", "After treatment", "Co-trimoxazole 960 mg twice a day", "No signs, CD4 over 200 for 6 months"]]],
    ["s", "Other brain and nerve trouble", ["HIV itself: meningitis, encephalitis, memory loss (HAND), nerve and spinal cord disease", "Others: infections, lymphoma, stroke", "Immune: Guillain-Barré, CIDP, single nerves"]],
    ["s", "Other parasites", ["Cryptosporidium, Cyclospora, Isospora, microsporidia, Strongyloides"]]],
  cmp: [["No better after 2 weeks", "Reduced spot proves it", "Usual teaching: think of brain lymphoma or TB, biopsy", "Do not go on blindly for 6 weeks", "adds", []]],
  rel: [["toxoplasmosis", "Toxoplasmosis"], ["primary-cns-lymphoma", "Brain lymphoma"]] },

{ id: "organs", pg: "110–113", pdf: 118, t: "Gut, skin and cancers",
  one: ["Long diarrhoea: test the stool, then **HIV treatment itself is the best cure**. New purple spots: Kaposi sarcoma. Every woman: HPV test."],
  b: [
    ["s", "Pain or trouble swallowing", ["Candida first; then CMV, herpes, TB, tablets"]],
    ["s", "Diarrhoea", ["Causes: cryptosporidium, microsporidia, Isospora, MAC, CMV, amoeba, giardia, Strongyloides, Salmonella, Shigella, Campylobacter, Clostridium", "Stool: culture, parasites, C. difficile toxin", "Nothing found, over 1 month: HIV enteropathy", "Acute: by cause. Chronic: co-trimoxazole, quinolone, metronidazole or albendazole by suspicion"]],
    ["tb", "Skin", ["Finding", "Meaning"], [["Fever, sore throat, nodes, spotted rash also on palms", "**Fresh HIV infection**: antibody test can still be negative"], ["Herpes ulcer over 1 month", "Advanced HIV"], ["Shingles", "Also with normal CD4: do an HIV test"], ["White frond-like lines at the tongue edge, cannot be wiped off", "Hairy leukoplakia (EBV), not a precancer"], ["Many or giant molluscum", "Advanced HIV"], ["Nail white from the root", "Typical of HIV"], ["Itchy papules (PPE)", "CD4 under 50"], ["Itchy bumps around hairs, high IgE", "Eosinophilic folliculitis; skin cream against mites may help"], ["Pus, boils, impetigo", "Staphylococcus, most common bacterium"], ["Drug rash", "Mostly mild. **Mucosa or peeling: stop** (sulfa, NVP, EFV, abacavir, darunavir)"]]],
    ["tb", "Cancers", ["Cancer", "Remember"], [["Kaposi sarcoma (HHV-8)", "Purple spots, lumps, mouth, nodes, gut, lung. HIV treatment; local freezing, injection, radiation; chemotherapy: liposomal doxorubicin, paclitaxel"], ["Lymphoma", "B-cell, often in the brain, gut, skin; EBV in half"], ["Cervix, anus (HPV 16, 18)", "Men and women. HPV test from 25 years, negative: every 3 years. Vaccine 0, 2, 6 months"]]]],
  cmp: [["Kaposi chemotherapy", "Several listed", "WHO 2025: paclitaxel or liposomal doxorubicin", "Refer early; no steroids", "adds", ["whoahd25"]]],
  rel: [["kaposi-sarcoma", "Kaposi sarcoma"], ["chronic-diarrhoea-adult", "Long diarrhoea"], ["non-hodgkin-lymphoma", "Lymphoma"], ["cervical-cancer-adult", "Cancer of the cervix"]] },

{ id: "adhere", pg: "114–115, 132", pdf: 122, t: "Taking tablets for life",
  one: ["Ask without blame: **“How many tablets did you miss in the last two weeks?”** Fewer than 3 missed days a month is good."],
  b: [
    ["s", "Why people stop", ["Do not know why it matters; bad contact with staff", "**Shame, fear that others find out**", "Alcohol, drugs, low mood", "Side effects; mixing up tablets; too ill"]],
    ["s", "What helps", ["Explain benefit, side effects and whom to call, in simple words, also written", "Explain the viral load: under 50 is the reward", "Fixed visits, hope, another patient as helper (expert patient)", "Say “every 12 hours”, not “BD”"]],
    ["s", "Check", ["What time do you take it? With food? Other medicines?", "Doses missed or late in 1–2 weeks? Count the tablets"]],
    ["tb", "In 30 days (once-a-day medicine)", ["Missed", "Adherence"], [["Under 3", "Over 95%: good"], ["3–12", "80–95%: help"], ["Over 12", "Under 80%: danger of resistance"]]]],
  flag: ["The form counts missed doses for medicine **twice** a day (60 doses). For one tablet a day 3 missed days are already 90%."] },

{ id: "levels", pg: "116–121, 126–141", pdf: 124, t: "Who does what, and the forms",
  one: ["PHC finds and follows, the hospital treats, the **Care, Support and Treatment Unit (CST) at JDWNRH** leads the whole country."],
  b: [
    ["tb", "Level by level", ["Place", "Tasks"], [
      ["PHC", "Rapid test after counselling; reactive: send sample or patient. Known HIV without treatment: **refer at once**. On treatment: tablets, times, safe sex, report to CST; see at least every 3 months"],
      ["PHC refers when", "**Side effects, jaundice, weight loss** in spite of treatment, opportunistic infection"],
      ["District hospital", "CD4, viral load, teach about treatment, partners and contacts, side effects"],
      ["Regional, national hospital", "Confirm, look for infections, start treatment. See again after **2 and 4 weeks**; then blood for CD4 and viral load every 6 months"],
      ["CST, JDWNRH", "Code for each patient, results to counsellors, medicine supply, national records, report every 6 months"]]],
    ["tb", "Team in the hospital", ["Who", "Task"], [["Medical officer", "Leads, reports"], ["Laboratory", "Tests, records"], ["Pharmacy", "Medicines, stock"], ["Ward in-charge", "Care in the ward"], ["Community health (HA)", "Counselling, testing, follow-up"]]],
    ["s", "Partners: three ways", ["The patient tells the partner", "A health worker tells, with consent", "Agreement: the patient has 30 days, then the health worker"]],
    ["red", "Ask first about violence", ["Hit, threatened, forced to sex, other threats by this partner?", "One yes: choose a safe way, or do not notify now"]],
    ["s", "Samples", ["CD4: at the centre within **48 hours, without ice**", "Viral load: microbiology, JDWNRH", "Forms in the book: care and follow-up, CD4 request, viral load, index patient, partner, violence check, partner plan"]],
    ["s", "Training", ["Team training of 10 days against stigma. Lhak-Sam, the network of people with HIV, works with the CST"]]],
  flag: ["Page 118 has viral load **every 6 months**, chapter 3 at 3, 6, 12 months and then **yearly**. Chapter 3 is the newer plan."] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/hiv.pdf", 8);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });

CDG_BT.chapter({ g: "hiv", title: "HIV and AIDS: Bhutan national treatment guideline 2024", pdf: PDF, topics,
subtitle: "Testing, first and second treatment, viral load, pregnancy, babies, children, PrEP, PEP, IRIS and opportunistic infections, compared with WHO",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["hiv-adult", "hiv-child", "hiv-pregnancy", "hiv-pep-prep", "hiv-test-interpretation", "hiv-tb-coinfection", "iris-hiv-tb", "pneumocystis-pneumonia", "cryptococcosis", "toxoplasmosis"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Everybody with HIV is treated, <b>as soon as possible and for life</b>. One tablet a day gives a normal life and stops the virus from being passed on. The dangers are <b>late diagnosis, TB, meningitis and missed tablets</b>. For TB see <a href="#/bt/tb">the national TB guideline</a>.</p>
<div class="glance">
<div><h4>Test</h4><p>Three positive tests: A1, A2, A3.</p></div>
<div><h4>Start</h4><p><b>TLD</b>, 1 tablet a day, any CD4.</p></div>
<div><h4>Wait</h4><p>TB 2 weeks, TB meningitis 4–8, cryptococcus 4–6 weeks.</p></div>
<div><h4>Viral load</h4><p>3, 6, 12 months, then yearly. Under 50 is the goal.</p></div>
<div><h4>Failure</h4><p>Over 1000 twice, 3 months apart.</p></div>
<div><h4>With rifampicin</h4><p>Dolutegravir 50 mg <b>twice</b> a day.</p></div>
<div><h4>Pregnancy</h4><p>TLD. Load at 36 weeks decides the birth.</p></div>
<div><h4>Baby</h4><p>Medicine within 6–12 hours. NAAT at birth, 4–6 weeks, 9 months.</p></div>
<div><h4>PEP</h4><p>Now, under 72 hours, 28 days.</p></div>
<div><h4>CD4 under 200</h4><p>Look for TB, cryptococcus, Pneumocystis. Co-trimoxazole.</p></div>
</div>
${chart("Newly found HIV: the whole way", [s("Confirmed by three tests. Counselling, partner, pregnancy test"), a, s("CD4, viral load, hepatitis B and C, kidney, blood count, X-ray"), a, d("Headache, confusion, stiff neck, fits?"), a, b([["Yes", e("Hospital: cryptococcal antigen, spinal tap, brain picture. No HIV medicine yet")], ["No", d("Cough, fever, weight loss, night sweats?"), b([["Yes", e("Xpert, LAM, X-ray. TB: treat, HIV medicine within 2 weeks")], ["No", d("CD4 under 100?"), b([["Yes", s("Cryptococcal antigen in blood first")], ["No", ok("TLD today")]])]])]]), a, s("Co-trimoxazole if CD4 under 350 or stage 3–4. TB prevention if no TB"), a, s("See after 2 and 4 weeks. Viral load at 3, 6, 12 months, then yearly")])}` },
top("test", chart("Three tests for the diagnosis", [s("A1: rapid test or ELISA"), a, b([["Negative", ok("HIV negative. Fresh risk? Repeat after the window period")], ["Reactive twice", s("A2 at the confirming centre"), b([["Positive", d("A3?"), b([["Positive", e("HIV positive")], ["Negative", s("Inconclusive: again in 14 days")]])], ["Negative", d("Repeat A1"), b([["Negative", ok("HIV negative")], ["Positive", s("Inconclusive: again in 14 days")]])]])]])]), calc("hivtestcalc", "Calculator: reading HIV tests")),
top("start"),
top("stage"),
top("first", chart("Which first treatment?", [d("Newborn under 4 weeks?"), a, b([["Yes", s("AZT + 3TC + NVP")], ["No", d("Child, too light for adult tablets?"), b([["Yes", ok("ABC + 3TC + DTG by weight")], ["No", d("Kidney: eGFR under 50?"), b([["Yes", s("TAF + 3TC + DTG, or ABC + 3TC + DTG (HLA-B*5701 negative)")], ["No", ok("TLD, 1 tablet a day")]])]])]]), a, d("Rifampicin?"), a, b([["Yes", e("Second DTG 50 mg, 12 hours later")], ["No", ok("Once a day")]])]), drugs(["tld", "TLD"], ["dolutegravir", "dolutegravir"]) + calc("egfrcalc", "Calculator: kidney function (eGFR)")),
top("childdose"),
top("monitor", chart("Viral load is not under 50", [d("How high?"), a, b([["50–1000", s("Same medicine. Help with tablets. Again after 3 months"), d("On nevirapine or efavirenz, and still over 50?"), b([["Yes", s("Think of a change to DTG")], ["No", ok("Go on")]])], ["Over 1000", s("Missed tablets? Vomiting? Iron, antacid, rifampicin, epilepsy tablets?"), s("Again after 3 months"), d("Still over 1000?"), b([["No", ok("Go on with the same")], ["Yes, tablets taken", e("Resistance test, expert group, second line")]])]])])),
top("second"),
top("nrti", "", calc("childpugh", "Calculator: Child-Pugh")),
top("nnrti"),
top("dtg", "", drugs(["dolutegravir", "dolutegravir"], ["levetiracetam", "levetiracetam"], ["metformin", "metformin"], ["carbamazepine", "carbamazepine"], ["rifampicin", "rifampicin"])),
top("toxic", "", calc("dilicalc", "Calculator: drug-induced liver injury")),
top("preg", "", drugs(["folic_acid", "folic acid"], ["isoniazid", "isoniazid"])),
top("birth", chart("Mother with HIV: how will the baby be born?", [s("Viral load at 36 weeks. Tablets go on, also in labour"), a, d("Labour started or waters broken?"), a, b([["Yes", s("Vaginal birth allowed")], ["No", d("Under 50?"), b([["Yes", ok("Vaginal birth")], ["No, or unknown", e("Caesarean at 38 completed weeks")]])]]), a, d("Load over 1000, or no treatment?"), a, b([["Yes", e("Zidovudine infusion, 3 hours before a caesarean. None: TLD + nevirapine 200 mg once")], ["No", ok("Only her tablets")]])])),
top("newborn", chart("Which medicine for the newborn?", [s("Within 6–12 hours of birth"), a, d("NAAT at birth positive?"), a, b([["Yes", e("AZT + 3TC + NVP, treatment dose; second sample")], ["No, or not done", d("Mother: load 1000 or less, or 4 weeks and more of treatment?"), b([["Yes", ok("Low risk: nevirapine")], ["No", e("High risk: zidovudine + nevirapine, 6 weeks (WHO: three medicines)")]])]]), a, s("Co-trimoxazole from 6 weeks. NAAT at 4–6 weeks")])),
top("feed"),
top("eid", chart("Exposed baby: is it HIV?", [s("NAAT at birth if possible, and at 4–6 weeks"), a, b([["Positive", e("Treat today. Second sample"), d("Second positive?"), b([["Yes", e("HIV: treatment for life")], ["No", s("Third NAAT before you stop")]])], ["Negative", s("Watch growth. Co-trimoxazole"), s("NAAT at 9 months"), b([["Positive", e("Treat today, second sample")], ["Negative", s("Antibodies at 18 months or 3 months after the last breast milk"), ok("Negative: no HIV. Stop co-trimoxazole")]])]])])),
top("childsign"),
top("childoi", "", drugs(["cotrimoxazole", "co-trimoxazole"], ["fluconazole", "fluconazole"], ["nystatin", "nystatin"], ["aciclovir", "aciclovir"], ["clarithromycin", "clarithromycin"])),
top("childprev"),
top("prep", chart("PrEP: start?", [d("Risk in the last 72 hours?"), a, b([["Yes", e("PEP 28 days, test, then PrEP")], ["No", d("HIV test negative, no signs of fresh HIV?"), b([["No", e("No PrEP. Confirm; treat, or test again after 1 month")], ["Yes", d("eGFR 60 or more?"), b([["No", s("Repeat; look for another way")], ["Yes", ok("TDF + 3TC once a day. Condoms for the first 7 days")]])]])]]), a, s("HIV test every 3 months, creatinine month 3 and then every 6 months")])),
top("pep", chart("Contact with HIV", [s("Wash with soap and water; rinse eyes"), a, d("Under 72 hours, infectious fluid, real contact?"), a, b([["No", s("No PEP. After 72 hours: test now, 4 and 12 weeks")], ["Yes", e("First dose now: TDF + 3TC + DTG"), d("Source person?"), b([["HIV, unknown, refuses", e("28 days")], ["Test negative", d("Own risk in the last 4 weeks?"), b([["No", ok("Stop PEP")], ["Yes", s("HIV RNA; go on until the result")]])]])]]), a, s("Hepatitis B and C, pregnancy, support. Last HIV test at 12 weeks or later")])),
top("iris", chart("Worse 2–8 weeks after the start", [s("Fever, bigger nodes, cough, headache, loss of sight"), a, d("Tablets taken? New infection? Drug reaction? Resistant TB?"), a, b([["One of these", s("Treat it")], ["None", d("Severe: breathing, brain, eye?"), b([["No", s("NSAID, drain pus. Go on with HIV medicine")], ["Yes", d("Kaposi, cryptococcus, hepatitis, herpes?"), b([["Yes", e("No steroid. Specialist")], ["No", e("Prednisone 1–2 mg/kg a day. Go on with HIV medicine")]])]])]])]), drugs(["prednisolone", "prednisolone"])),
top("prevent", chart("TB check at every visit", [d("Cough, fever, weight loss, night sweats?"), a, b([["No", d("Something against preventive tablets?"), b([["No", ok("3HP or isoniazid")], ["Yes", s("Wait. Ask again next time")]])], ["Yes", s("Xpert, X-ray, LAM"), b([["TB", e("Treat TB")], ["Other illness", s("Treat it, then think of prevention")], ["No TB", s("Watch, think of prevention")]])]])]), drugs(["cotrimoxazole", "co-trimoxazole"], ["rifapentine", "rifapentine"], ["isoniazid", "isoniazid"], ["pyridoxine", "pyridoxine"], ["fluconazole", "fluconazole"])),
top("coinf"),
top("ahd", chart("Advanced HIV: eight steps", [s("1. History and examination"), a, d("2. TB signs?"), a, b([["Yes", s("Xpert, LAM. TB: treat. Not TB: look for another cause; very ill: treat as TB")], ["No", ok("TB prevention")]]), a, d("3. Signs of meningitis?"), a, b([["Yes", e("Antigen in blood and CSF, Xpert of CSF. No tests: treat TB, cryptococcus and bacteria")], ["No", d("CD4 under 100: antigen in blood?"), b([["Positive", s("Spinal tap. CSF positive: treat meningitis. Negative or not possible: fluconazole")], ["Negative", ok("Go on")]])]]), a, s("4. Other infections. Severe breathlessness: treat as Pneumocystis"), a, s("5. Co-trimoxazole"), a, d("6. On HIV medicine?"), a, b([["No, or stopped", s("Start; wait with TB or cryptococcal meningitis")], ["Yes", s("Viral load. Failure: change")]]), a, s("7. Close support"), a, s("8. Report back to the PHC or hospital that sent the patient")])),
top("tb", "", drugs(["rifampicin", "rifampicin"], ["dolutegravir", "dolutegravir"], ["cotrimoxazole", "co-trimoxazole"]) + calc("hivtbcalc", "Calculator: HIV and TB plan")),
top("mac", "", drugs(["azithromycin", "azithromycin"], ["clarithromycin", "clarithromycin"], ["ethambutol", "ethambutol"], ["ciprofloxacin", "ciprofloxacin"])),
top("hsv", "", drugs(["aciclovir", "aciclovir"])),
top("pcp", "", drugs(["cotrimoxazole", "co-trimoxazole"], ["prednisolone", "prednisolone"], ["fluconazole", "fluconazole"])),
top("crypto", chart("HIV and headache", [e("Headache or confusion, CD4 low"), a, d("Weak side, swollen discs, fits, very drowsy?"), a, b([["Yes", s("Brain picture first; blood antigen")], ["No", s("Spinal tap: measure the pressure")]]), a, s("Antigen, India ink, Xpert, cells, sugar, protein"), a, b([["Cryptococcus", e("One dose liposomal amphotericin + flucytosine + fluconazole; let CSF out if the pressure is high"), s("HIV medicine after 4–6 weeks")], ["TB", e("TB medicine + steroid"), s("HIV medicine after 4–8 weeks")], ["Spots in the brain", e("Co-trimoxazole for toxoplasmosis")]])])),
top("fungi"),
top("toxo", "", drugs(["cotrimoxazole", "co-trimoxazole"], ["dexamethasone", "dexamethasone"])),
top("organs"),
top("adhere"),
top("levels"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The core of the Bhutan guideline is modern: treat all, TLD, viral load, one-dose treatment of cryptococcal meningitis. WHO changed some points in 2025 and 2026: <b>darunavir</b> as first protease inhibitor, <b>tenofovir can be reused</b>, <b>three medicines</b> for a high-risk baby, long-acting injections. The largest difference is <b>breastfeeding</b>.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "What do U = U and TLD mean?", "Undetectable = untransmittable: under 50 copies the virus is not passed on by sex. TLD: tenofovir, lamivudine, dolutegravir in one tablet.")}
${qa("Student", "Why is one reactive rapid test not enough?", "Where HIV is rare, many first reactions are false. Three different tests make the result safe.")}
${qa("Student", "What is the window period?", "The time after infection when the test is still negative. After a fresh risk repeat the test.")}
${qa("Student", "Why does an antibody test not help in a baby of 3 months?", "The antibodies come from the mother and can stay up to 18 months. Use NAAT.")}
${qa("Student", "Which infections come under CD4 200, 100 and 50?", "200: Pneumocystis. 100: toxoplasma, cryptococcus. 50: CMV, MAC.")}
${qa("Student", "Difference between PrEP and PEP?", "PrEP: before the risk, two medicines, as long as the risk lasts. PEP: after the risk, three medicines, 28 days.")}
${qa("Intern", "CD4 is 650 and the patient feels well. Wait?", "No. Treat everybody, at any CD4.")}
${qa("Intern", "Needle prick at 2 in the night. The source cannot be tested until morning. What first?", "Wash with soap and water, take the first PEP dose now. Tests come afterwards.")}
${qa("Intern", "Patient on TLD starts TB treatment. What changes?", "Add dolutegravir 50 mg 12 hours after TLD. Co-trimoxazole. HIV medicine goes on.")}
${qa("Intern", "Which patients must not get HIV medicine today?", "Possible TB meningitis or cryptococcal meningitis. Test first.")}
${qa("Intern", "How do I read viral load 300?", "Not failure. Ask about tablets, iron and antacids; same medicine; again after 3 months.")}
${qa("Intern", "What does the book mean by “clotrimazole prophylaxis”?", "Co-trimoxazole. It is a misprint.")}
${qa("Doctor", "Pneumocystis, 50 kg. Dose?", "Trimethoprim 15–20 mg/kg per day = 750–1000 mg a day: 4 single-strength tablets 3 times a day (960 mg). The printed “15 mg/kg three times a day” would be 2250 mg: far too much.")}
${qa("Doctor", "Hepatitis B and HIV, treatment fails. May I leave tenofovir out?", "No. Keep tenofovir against hepatitis B and add the new HIV medicines.")}
${qa("Doctor", "Patient on TLD needs carbamazepine for epilepsy.", "Take levetiracetam instead. Impossible: dolutegravir 50 mg twice a day.")}
${qa("Doctor", "eGFR 40. Which treatment?", "No TDF. TAF + 3TC + DTG, or abacavir + 3TC + DTG if HLA-B*5701 is negative. With hepatitis B choose TAF.")}
${qa("Doctor", "Cryptococcal antigen in the blood is positive, no headache. What now?", "Spinal tap if possible. CSF negative: fluconazole 800 mg 2 weeks, 400 mg 8 weeks, then 200 mg. CSF positive: treat as meningitis.")}
${qa("Doctor", "When may co-trimoxazole stop?", "When the patient is well, the virus suppressed and CD4 has recovered: over 200 for more than 3 months for Pneumocystis.")}
${qa("Doctor", "A mother with undetectable virus wants to breastfeed. What do I say?", "Bhutan advises formula and gives it free. WHO supports breastfeeding with good treatment. Explain both, do not blame. If she breastfeeds: only breast milk, medicine for the baby, viral load and baby tests often; involve the paediatrician.")}
${qa("Case", "Man of 34, cough and weight loss for 6 weeks, CD4 80, Xpert positive. No headache. Plan?", O(["TB treatment 2HRZE/4HR today. Pyridoxine.", "Cryptococcal antigen in the blood, hepatitis B, kidney, liver.", "Co-trimoxazole 960 mg a day.", "Within 2 weeks TLD + a second dolutegravir 50 mg.", "With HIV medicine: prednisone 40 mg 14 days, then 20 mg 14 days, if he is better on TB treatment and there is no resistant TB, Kaposi sarcoma or hepatitis B."]))}
${qa("Case", "The same man in week 4: fever, bigger neck nodes, he takes all tablets. Plan?", O(["Think of IRIS, but first resistant TB, new infection, drug reaction.", "Go on with HIV and TB medicine.", "Mild: NSAID, drain pus. Breathing or brain worse: prednisone 1–2 mg/kg.", "See him every week."]))}
${qa("Case", "Woman, 28 weeks pregnant, HIV just found. Plan?", O(["TLD today. CD4, viral load, hepatitis B, blood count, liver, kidney. TB signs?", "Isoniazid for 6 months if no TB.", "Viral load again, above all at 36 weeks.", "Under 50: vaginal birth. Over 50: caesarean at 38 weeks.", "Test the partner and other children, if she is safe.", "Baby: medicine within 6–12 hours, NAAT, formula."]))}
${qa("Case", "Baby of 3.2 kg. The mother’s HIV was found in labour. Plan?", O(["High risk. NAAT now.", "Zidovudine 10 mg/mL: 1.5 mL twice a day.", "Nevirapine every day for 6 weeks: ask the paediatrician for the dose (book 2 mg/kg, WHO 15 mg) and about a third medicine.", "Mother: TLD today.", "NAAT at 4–6 weeks, co-trimoxazole from 6 weeks."]))}
${qa("Case", "Woman of 25, raped 20 hours ago. Plan for HIV?", O(["First dose TDF + 3TC + DTG now, 28 days in the hand.", "HIV, hepatitis B, pregnancy, syphilis. Emergency contraception, STI treatment.", "Emotional support, safety, legal help if she wants it.", "HIV test after 4–6 and 12 weeks."]))}
${qa("Case", "Man on TLD for 2 years: viral load 4500. Plan?", O(["Talk without blame: missed tablets, alcohol, shame, iron or antacids, other medicines.", "Help with tablets, viral load after 3 months.", "Again over 1000 in spite of good taking: resistance test, expert group.", "Do not change blindly. New WHO advice: darunavir/ritonavir, tenofovir can stay."]))}
${qa("Case", "Man, CD4 40, headache for 10 days, neck soft, drowsy. Plan?", O(["A soft neck does not exclude cryptococcus.", "Brain picture if drowsy or weak on one side, blood antigen, then spinal tap with pressure.", "Antigen positive: one dose liposomal amphotericin 10 mg/kg + flucytosine + fluconazole 1200 mg.", "High pressure: let CSF out, again every day if needed.", "No steroid. HIV medicine after 4–6 weeks."]))}
${qa("Case", "Boy of 2 years, 9 kg, thrush for 6 weeks, does not grow. Antibody test positive. Plan?", O(["Over 18 months: an antibody test counts; confirm with the three-test way.", "Look for TB. Hb, CD4 percentage, viral load.", "pALD 3 tablets once a day in water.", "Co-trimoxazole 200/40 mg a day; fluconazole or nystatin for the thrush; food support.", "Test the mother, father, brothers and sisters."]))}` },
refs("hiv", ["whohiv26", "whohiv21", "whoahd25", "crypto22", "ambition", "whotbhiv", "tbtpt24", "whodtg", "wholen25", "whoprep22", "whopep24", "cdcpep25", "nihhiv", "tsepamo", "whonvp", "predart", "pcprev"])
]});
})();
