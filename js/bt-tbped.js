/* Bhutan guidelines: National Guideline on Paediatric Tuberculosis Management, 2024 update. Our own summary; pages are printed page numbers (PDF page = printed + 10) */
(function () {
const topics = [
{ id: "why", pg: "1–4", pdf: 11, t: "Why children are different",
  one: ["Children **catch TB from an ill adult or teenager**, have few germs, seldom cough up sputum, and can fall ill **fast and badly**. Under 5 years is the most dangerous age."],
  b: [
    ["s", "The size of the problem", ["In the world 10.6 million people fell ill with TB in 2022; about 11%, over 1 million, were children under 15, half of them under 5", "Less than half of these children are found", "Bhutan: the true number is not known. Children are missed because of missing samples, wrong ideas and poor reporting"]],
    ["tb", "Infection or disease?", ["", "TB infection", "TB disease"], [["Child", "Well", "Ill, clear symptoms"], ["Skin test", "Positive", "Often positive, can be negative"], ["What", "Preventive treatment", "Full treatment"]]],
    ["s", "Who gets infected more easily", ["Under 5 years; HIV", "The mother or carer is ill with TB", "Long and close contact; the patient’s smear is positive", "Malnutrition, measles a short time ago, immune-weakening medicines for over 1 month"]],
    ["tb", "How long after infection?", ["Form", "Time"], [["Meningitis, miliary", "**2–6 months**"], ["Lymph node, airway", "3–9 months"], ["Lung", "90% in the first year, nearly all within 2 years"], ["Bone, joint", "Some years"], ["Kidney", "Ten years or more"]]],
    ["s", "Resistant TB", ["Spreads as easily as normal TB"]]],
  cmp: [["Risk of falling ill after infection", "About 10%", "Much higher in small children: in pooled data of 46 studies **19% of infected children under 5** without preventive treatment fell ill within 2 years, most of them in the first 3 months", "This is why children under 5 at home with a patient get preventive treatment without a skin test", "diff", ["tbkidrisk"]]] },

{ id: "signs", pg: "4–7, 26", pdf: 15, t: "The four signs of TB in a child",
  one: ["**Cough 2 weeks or more, fever 2 weeks or more, weight loss or no weight gain, tired and not playing.** With a TB patient at home, think TB first."],
  b: [
    ["tb", "The four signs", ["Sign", "Exactly"], [
      ["Cough", "2 weeks or longer, never gone, no better after a usual antibiotic or bronchodilator"],
      ["Fever", "Over 38 °C for 2 weeks or longer, after pneumonia, scrub typhus, malaria and typhoid are excluded"],
      ["Weight", "Lost more than 5% since the last visit; **or** weight-for-age under −3 Z; **or** no gain in 3 months in spite of food advice, micronutrients and deworming; or severe acute malnutrition"],
      ["Tired", "Plays less, moves less"]]],
    ["tb", "Lung TB by age", ["Age", "Looks like"], [["Under 1 year", "Pneumonia"], ["1–9 years", "Long cough"], ["10–19 years", "As in adults: cough, sputum, blood"]]],
    ["s", "What happens in the lung (60% of child TB)", ["Small spot in the lung, **big lymph nodes** at the lung root", "Nodes press on the airway: first too much air behind it, then collapse", "Antibiotics may help for a short time, because bacteria were added. This does not exclude TB"]],
    ["s", "Ask always", ["Who coughs at home? Who had TB in the last year: parents, relatives, carers, neighbours, teachers?", "Did that person get better? If **not**: think of resistant TB in the child too", "Nobody known? Ask who has a long cough and test that person"]]],
  cmp: [["Child with HIV or malnutrition", "The same four signs", "WHO: with HIV, **any** current cough or fever, poor weight gain or contact is enough to test", "Do not wait 2 weeks in a weak child", "adds", ["tbmod5"]]],
  rel: [["tb-child", "Tuberculosis, children"], ["chronic-wet-cough-child", "Long wet cough"]] },

{ id: "eptb", pg: "7–15", pdf: 17, t: "TB outside the lung",
  one: ["In **30 to 40%** of children with TB. Most often a painless lump of nodes in the neck. The most dangerous: **meningitis**, 6 months to 4 years."],
  b: [
    ["tb", "Site by site", ["Site", "Picture", "Tests"], [
      ["Neck nodes", "2–10 years. Painless, stuck together, **over 2 × 2 cm**, mostly one side, no help from antibiotics, may open. Usually no fever", "Needle or biopsy. X-ray normal in 70–80%"],
      ["Pleura", "Over 5 years. Sudden fever, pain on breathing in, dull on one side. Child does not look very ill", "ADA over 40 U/L. Culture positive in under 30%. Biopsy better"],
      ["Heart sac", "5 years and over, rare. Fever, weight loss, quiet heart sounds, pulsus paradoxus. Pain is unusual", "Echo; ADA; culture 30–70%"],
      ["Belly", "Fever, pain, constipation or diarrhoea, weight loss, ascites, mass on the lower right", "Ultrasound, fluid, biopsy"],
      ["Spine, joint", "Over 5 years. Back pain, worse at night; hump. One swollen joint. Weak legs, urine problems", "X-ray, MRI. **A hump that comes fast is almost always TB**"],
      ["Miliary", "Under 5 years. Fever, thin, big liver, spleen, nodes; skin spots; tubercles in the eye", "X-ray like millet seeds. Biopsy of liver or bone marrow. **Under 2 years: always look for meningitis**"]]],
    ["tb", "TB meningitis: three stages", ["Stage", "Picture", "Outlook"], [["1 (1–2 weeks)", "Fever, headache, cross, sleepy; a baby stops learning or loses skills", "Excellent if treated now"], ["2, often sudden", "Drowsy, stiff neck, seizures, vomiting, nerve palsies, stiff limbs", ""], ["3", "Coma, paralysis, stiff arched posture, high pressure", "Death or lasting damage"]]],
    ["s", "Spinal fluid in TB meningitis", ["Sugar under 40 mg/dL, protein 400–5000 mg/dL, Xpert first", "Skin test is negative in half; chest X-ray is normal in 20–50%", "CT or MRI: bright base, wide ventricles, stroke. Early it can be normal"]],
    ["red", "Treat for TB meningitis when", ["Meningitis at the base with hydrocephalus, a nerve palsy or a stroke has no other clear cause", "Do not wait for proof"]]],
  cmp: [["CSF protein", "400–5000 mg/dL", "Other sources: usually about 100–500 mg/dL, higher when the flow is blocked", "A child with 150 mg/dL can very well have TB meningitis", "diff", []]],
  flag: ["Page 12 says that the CSF sugar is “typically under 40 mg/dL but rarely 20”. It means: rarely **below** 20."],
  rel: [["tb-meningitis", "TB meningitis"], ["tb-lymphadenitis", "TB lymph nodes"], ["tb-pericarditis", "TB pericarditis"], ["abdominal-tuberculosis", "Abdominal TB"], ["spondylodiscitis", "Spine infection"]] },

{ id: "tests", pg: "16–25", pdf: 26, t: "Tests: stool, X-ray, skin test",
  one: ["**Xpert (Ultra) on stool, 2 samples**, or on sputum, stomach or nose-throat fluid. **Chest X-ray always.** Skin test helps only when it is positive. A negative test never excludes TB."],
  b: [
    ["s", "Xpert", ["Samples: sputum (also after salt-water inhalation), stomach fluid, nose-throat fluid, **stool**", "Stool is easy and does not hurt. Two samples find more than one", "Try hardest for proof in: suspected resistant TB, HIV, severe TB, unclear picture, treated before"]],
    ["s", "Chest X-ray: look for", ["Big nodes at the lung root or a broad middle. **Side view** helps", "A shadow that stays after antibiotics", "One lung part too bright or collapsed", "Millet-seed pattern", "Fluid on one side (over 5 years)", "Also needed to decide **severe or not severe**"]],
    ["s", "Mantoux test (TST)", ["0.1 mL (5 TU) **into** the skin of the left forearm. Read after 48–72 hours", "Measure only the hard swelling, across the arm. Not the redness. BCG does not change the reading rules"]],
    ["tb", "When is it positive?", ["5 mm or more", "10 mm or more", "15 mm or more"], [["Suspected TB disease: signs, X-ray, or ill after contact", "4 years or younger", "4 years or older, no risk"], ["HIV, severe malnutrition, immune-weakening medicine over 1 month", "Diabetes, kidney failure, mild or moderate malnutrition, hypertension", "BCG and no risk"], ["", "5 years or older, well, close contact, normal X-ray", ""]]],
    ["s", "Falsely negative", ["Up to 40% of children with proven TB. In miliary TB and meningitis: half", "Severe malnutrition, HIV, measles in the last 3 months, whooping cough, steroids, cancer medicine", "Contact less than 3 months ago: too early"]],
    ["s", "New skin tests (TBST: Cy-Tb and others)", ["Same technique, not disturbed by BCG. Will replace Mantoux when they are here"]],
    ["s", "Culture (only RCDC, Thimphu)", ["Best proof. At least 2 samples. Liquid 7–14 days, solid 8–12 weeks"]],
    ["s", "Others", ["HIV test", "Blood count only in a very ill child. **ESR proves nothing**"]]],
  cmp: [
    ["Which sample", "Stool first, 2 samples", "WHO 2025: **two kinds together**, a respiratory sample and stool", "In hospital take both: more children are proven", "adds", ["tbdx25"]],
    ["HIV", "Xpert, HIV test", "WHO: add **urine LF-LAM** in children with HIV", "Useful in a very ill child", "adds", ["tbdx25"]]],
  flag: ["A child of exactly 4 years without risk stands in two columns (10 mm and 15 mm). Take 10 mm: the careful choice."] },

{ id: "dx", pg: "25–28", pdf: 35, t: "Making the diagnosis",
  one: ["Xpert positive: TB. Xpert negative: **contact + positive skin test + fitting signs or X-ray** = treat as TB. **Never “try” TB tablets to see what happens.**"],
  b: [
    ["do", "The way", ["Danger sign? Refer now.", "History: the four signs, contact in the last year. Examine; **weigh and look at the growth curve**.", "Xpert on 2 stool samples or another sample, skin test, chest X-ray, HIV test.", "Site outside the lung: its own tests.", "Decide."]],
    ["tb", "Decide", ["Result", "Do"], [
      ["Xpert positive", "Treat, register"], ["Skin test positive + X-ray suggests TB", "Treat, register"], ["All negative, X-ray normal", "Look for another cause. See again after 1–2 weeks"], ["X-ray suggests TB, but skin test negative and no contact", "Refer"], ["Signs do not fit TB", "Treat the likely cause, see again after 1–2 weeks"], ["No better after 2 months of treatment", "Refer"]]],
    ["s", "Then look backwards", ["A child with TB means an adult with TB nearby: examine the family (**reverse contact tracing**)", "Child with a positive smear: also check other children"]]],
  cmp: [["Negative tests, no skin test here", "Triad, refer", "WHO has **score charts** for children under 10 with suspected lung TB, one with and one without X-ray. Enough points: treat the same day", "Where neither X-ray nor skin test can be done, the WHO chart prevents a long wait", "adds", ["tbmod5"]]],
  flag: ["In figure 3.1 the box “treat for TB” runs into “no response after 2 months”. The two thoughts are: treat and register; refer if there is no response after 2 months."] },

{ id: "treat", pg: "29–32", pdf: 39, t: "Treatment: 4 or 6 months?",
  one: ["**Not severe, 3 months to under 16 years: 4 months (2HRZE/2HR).** Severe, or under 3 months: 6 months (2HRZE/4HR). Meningitis and bone: 12 months."],
  b: [
    ["tb", "Severe or not?", ["Not severe", "Severe"], [
      ["Only neck or other outer nodes", "Cavity"], ["Nodes in the chest **without** blocked airway", "Disease in both lungs"], ["Simple pleural fluid (no pus, no air)", "Miliary pattern"], ["One lung lobe, no cavity, not miliary", "Any other form outside the lung (belly, heart sac, bone, meninges)"]]],
    ["tb", "Regimen", ["Child", "First phase", "Second phase", "In all"], [
      ["Under 3 months **or** under 3 kg", "2 HRZE", "4 HR", "6 months"], ["3 months to under 16 years, not severe", "2 HRZE", "**2 HR**", "**4 months**"], ["The same age, severe lung TB", "2 HRZE", "4 HR", "6 months"], ["Outer lymph nodes only", "2 HRZE", "2 HR", "4 months"], ["Bone and joint", "2 HRZE", "10 HR", "12 months"], ["**Meningitis**", "2 HRZE", "10 HR", "12 months"], ["Meningitis, other choice", "6 months H, R, Z, ethionamide, higher doses", "–", "6 months"], ["Other TB outside the lung", "2 HRZE", "4 HR", "6 months"]]],
    ["s", "Steroid for", ["Meningitis, TB of the heart sac, nodes that block the airway, TB inside the airway, very ill with miliary TB"]],
    ["dose", "Prednisolone", [["Prednisolone", [["Dose", "2–4 mg/kg a day, highest 60 mg"], ["Time", "4 weeks, then down over 1–2 weeks"]]]]],
    ["dose", "Pyridoxine (vitamin B6)", [["Pyridoxine", [["Prevent", "0.5–1 mg/kg a day. To 25 kg: half a 25 mg tablet"], ["Who", "HIV, malnutrition, liver or kidney disease"], ["Nerve damage", "2–5 mg/kg a day"]]]]],
    ["s", "Hospital", ["Start meningitis in hospital"]]],
  cmp: [
    ["4 months for mild TB", "Yes", "WHO: yes. SHINE trial with 1204 children: bad result in **3% after 4 months and 3% after 6 months**", "Shorter is as good, **only** if TB is not severe. The trial children had negative smears", "same", ["shine", "tbmod5"]],
    ["Ethambutol", "In all children", "WHO: ethambutol where HIV or isoniazid resistance is common", "Resistance is common in Bhutan: keep it", "same", ["tbmod5"]],
    ["Steroid in meningitis", "Prednisolone, 5–6 weeks", "WHO: dexamethasone or prednisolone, tapered over **6–8 weeks**. Page 65 of this book says the same", "Plan 6–8 weeks", "diff", ["tbmod5"]]],
  flag: ["The table on page 34 says “3 months to 15 years”; tables 1 and 2 say “under 16 years”. The meaning is the same: until the 16th birthday."],
  rel: [["tb-child", "Tuberculosis, children"], ["tb-meningitis", "TB meningitis"]] },

{ id: "dose", pg: "32–34", pdf: 42, t: "Doses and tablets by weight",
  one: ["Children need **more per kilogram** than adults. Under 25 kg: child tablets that melt in water, **1–2–3–4** by weight, plus ethambutol. From 25 kg: adult tablets."],
  b: [
    ["tb", "First-line drugs, once a day", ["Drug", "mg/kg", "Range", "Highest"], [["Isoniazid (H)", "10", "7–15", "300 mg"], ["Rifampicin (R)", "15", "10–20", "600 mg"], ["Pyrazinamide (Z)", "35", "30–40", "2000 mg"], ["Ethambutol (E)", "20", "15–25", "1200 mg"]]],
    ["tb", "Child tablets", ["Weight", "RHZ 75/50/150", "+ E 100 mg", "Second phase: RH 75/50"], [["4–7 kg", "1", "1", "1"], ["8–11 kg", "2", "2", "2"], ["12–15 kg", "3", "3", "3"], ["16–24 kg", "4", "4", "4"]]],
    ["tb", "Adult tablets from 25 kg", ["Weight", "HRZE 75/150/400/275", "Second phase: HR 75/150"], [["25–29 kg", "2", "2"], ["30–34 kg", "3", "3"], ["35–64 kg", "4", "4"], ["65 kg and over", "5", "5"]]],
    ["s", "Example, 10 kg", ["2 child tablets RHZ + 2 ethambutol 100 mg: R 150, H 100, Z 300, E 200 mg", "Second phase: 2 tablets RH"]],
    ["red", "Often forgotten", ["The child tablet has **no ethambutol**: give it apart", "**Weigh every week in the first month, then every month.** A treated child grows fast: change the dose"]]],
  cmp: [["Doses per kg", "10, 15, 35, 20", "WHO: the same", "Do not use the adult doses per kg in small children: too low", "same", ["tbmod5"]]],
  flag: ["Two Bhutan books, two adult tables: here 4 tablets from 35 to 64 kg, in the adult guideline **3** from 35 to 54 kg. For a child or teenager use this table.", "With 5 adult tablets from 65 kg the child gets rifampicin 750 and isoniazid 375 mg: over the highest doses in table 4.1. Ask the specialist."] },

{ id: "follow", pg: "36–39", pdf: 46, t: "Watching the treatment, and when to refer",
  one: ["See the child after **2 weeks, 4 weeks, 2 months, then every 2 months** (HIV: every month). **Weight gain and playing** tell more than any test. No Xpert and no routine X-ray to follow treatment."],
  b: [
    ["s", "At every visit", ["Signs of TB gone? Side effects?", "Weight, new dose", "Treatment card: tablets taken? Talk with child and carer. Someone watches **every** dose"]],
    ["s", "Sputum", ["Only if a test was positive at the start and the child can give a sample: smear at 2 months and at the end", "Positive: test for resistance, look for other causes", "Not proven at the start: no repeat, unless the child is not better"]],
    ["s", "X-ray", ["Changes go slowly and may still be there at the end. That is **not** failure"]],
    ["red", "Refer", ["Severe TB: meningitis, tuberculoma, heart sac, cavity, miliary, belly, spine, bone", "No weight gain or still ill after 2–3 months", "Resistant TB suspected, or contact with it and no response", "Ill from the tablets, above all the liver"]]],
  cmp: [["Visits", "2 weeks, 4 weeks, 2 months, 2-monthly", "WHO: the same plan", "The week-2 visit finds most early problems", "same", ["tbmod5"]]] },

{ id: "liver", pg: "35–36", pdf: 45, t: "Side effects: liver and nerves",
  one: ["Side effects are rare in children. **Vomiting, yellow eyes, painful big liver: stop everything today**, test the liver, refer. No routine liver tests."],
  b: [
    ["s", "Liver enzymes high but child well", ["Under 5 times normal without signs: go on"]],
    ["do", "Hepatitis: bring the drugs back", ["Stop all. ALT; hepatitis viruses. Severe: ALT over 3 times normal with signs.", "Wait until ALT is **under 2.5 times** normal and the child is well.", "Day 1: ethambutol and rifampicin 5 mg/kg. Day 2: 10 mg/kg. Day 3: 15 mg/kg.", "ALT good: add isoniazid, full dose within 3 days.", "ALT good: from day 8 pyrazinamide, full dose within 3 days."]],
    ["s", "If not possible", ["Liver disease before: no pyrazinamide. H, R, E for 9 months", "Rifampicin not tolerated: H, levofloxacin, E and streptomycin, with a specialist"]],
    ["s", "Nerves (isoniazid)", ["Pain, burning, numb hands or feet, cramps. Pyridoxine 1 mg/kg a day to prevent"]]],
  cmp: [
    ["When to restart", "ALT under 2.5 times", "Adult guideline of Bhutan and ATS: under 2 times", "Small difference; the lower limit is safer", "diff", ["atsliver"]],
    ["Streptomycin", "In the regimen without rifampicin", "WHO: **no injections in children** if there is any other way (deafness)", "Ask for an all-tablet regimen first", "diff", ["tbmod5"]]],
  rel: [["dili-adult", "Drug-induced liver injury"]] },

{ id: "dr", pg: "40–43, 57", pdf: 50, t: "Resistant TB: when to think of it",
  one: ["**Contact with resistant TB, no response after 2–3 months, or TB again after treatment.** A child usually has the germ of the adult at home: use the adult’s drug tests and **start without waiting for proof**."],
  b: [
    ["s", "Think of it if", ["Resistant TB at home or at school", "Contact with someone who died of TB, failed, or did not take the tablets", "First-line treatment taken well for 2–3 months, and still ill, positive or not gaining weight", "TB back after full treatment, or treated in the last 6–12 months"]],
    ["tb", "Three words", ["Word", "Means"], [["Confirmed", "Proven in the child: Xpert or culture"], ["Probable", "TB picture + contact with an infectious MDR patient"], ["Possible", "No better after 2–3 months, or contact with a patient who died, failed or was treated again"]]],
    ["do", "Do", ["Careful contact history. Get the adult’s drug test results.", "Samples: Xpert Ultra, Xpert MTB/XDR, culture, drug tests. HIV test: HIV lung disease can look the same.", "Refer. Start treatment; the child’s own result corrects it later.", "Culture negative later: **finish** the resistant-TB treatment. Culture shows normal TB: change to first-line."]],
    ["s", "Severe resistant TB", ["Cavities, both lungs, miliary or meningitis", "Not severe: outer nodes, one mass of nodes without blocked airway, one lung part without cavity"]],
    ["s", "Isoniazid resistant, rifampicin works", ["**6 months R, E, Z + levofloxacin.** Also with HIV. No streptomycin"]]],
  cmp: [["Does the child have the adult’s germ?", "The same pattern in 83%", "WHO: use the source patient’s results", "In 1 of 6 it differs: always try to get samples from the child too", "same", ["tbmod5"]]] },

{ id: "drrx", pg: "43–50", pdf: 53, t: "Resistant TB: the regimens",
  one: ["First choice: the **9-month regimen of tablets with bedaquiline, at any age**. Not possible: a regimen made for the child with **4 drugs that work**, 6–9 months if mild, 9–12 months if severe."],
  b: [
    ["tb", "The 9-month regimen", ["Months", "Drugs"], [["1 to 4 (6 if still positive)", "Bedaquiline (6 months in all), levofloxacin, clofazimine, pyrazinamide, ethambutol, high-dose isoniazid, ethionamide"], ["Then 5 months", "Levofloxacin, clofazimine, pyrazinamide, ethambutol"]]],
    ["s", "Suitable if", ["Fluoroquinolone works", "None of the drugs taken over 1 month before", "No severe TB outside the lung (outer nodes are fine), no cavity, not both lungs", "**Not** both inhA and katG changes in the child or the adult source"]],
    ["s", "Month 4", ["Smear or culture negative, or no sample but well and heavier: second phase; bedaquiline to month 6", "Positive: first phase up to 6 months", "Still positive or worse at 6 months: send culture, change to an own regimen"]],
    ["tb", "A regimen made for the child", ["Fluoroquinolone", "Drugs", "Add if needed"], [
      ["Works", "Bedaquiline, levofloxacin, linezolid, clofazimine (severe: + cycloserine)", "Cycloserine, delamanid, PAS, ethionamide, (E, Z)"], ["Resistant", "Bedaquiline, linezolid, clofazimine, cycloserine (severe: + delamanid)", "Delamanid, PAS, ethionamide, (E, Z)"], ["Resistant, and bedaquiline too", "Linezolid, cycloserine, delamanid, E, Z", "Meropenem with clavulanic acid, ethionamide, PAS"]]],
    ["s", "Rules", ["Group A: levofloxacin or moxifloxacin, bedaquiline, linezolid. Group B: clofazimine, cycloserine. Group C: delamanid first", "Linezolid often only 2 months because of side effects; bedaquiline 6 months", "Ethionamide only without inhA change. E and Z only if they work", "Cycloserine with delamanid: watch mood and behaviour", "Bedaquiline tablets may be stirred into water", "**No injections**, except as the very last way", "Home and school as soon as possible; no needless hospital stay"]]],
  cmp: [
    ["6-month regimen", "Not in the book", "WHO 2025: **BDLLfxC, 6 months, at every age**", "Ask the national TB committee: much shorter for a small child", "diff", ["tbrx25"]],
    ["Bedaquiline and delamanid", "At every age", "WHO: the same", "", "same", ["tbmod5"]]],
  flag: ["Page 44 lists “mutations in **both** inhA and katG” among the points that make a child suitable. Its own reason (isoniazid and ethionamide do not work) shows the opposite is meant: **both present = not suitable**.", "Page 45 allows the 9-month regimen for children without laboratory proof; page 46 says such children are not eligible. WHO allows it if the source patient’s results fit.", "Length: 6–12 months on page 49, but 9–18 months on page 58, and the control plan runs to month 18."] },

{ id: "drdose", pg: "51–56", pdf: 61, t: "Second-line doses by weight",
  one: ["Under 15 years, once a day unless written. **A specialist writes the order**; this table is for checking. For linezolid read the warning below."],
  b: [
    ["tb", "mg per kg", ["Drug", "Dose a day"], [["Levofloxacin", "15–20 mg/kg"], ["Moxifloxacin", "10–15 mg/kg"], ["Linezolid", "Under 16 kg: 15 mg/kg. Over: 10–12 mg/kg"], ["Bedaquiline", "6 mg/kg for 14 days, then 3–4 mg/kg 3 times a **week**"], ["Clofazimine", "2–5 mg/kg"], ["Cycloserine", "15–20 mg/kg"], ["Delamanid", "3–4 mg/kg"], ["Ethambutol", "15–25 mg/kg"], ["Pyrazinamide", "30–40 mg/kg"], ["Ethionamide", "15–20 mg/kg"], ["PAS", "200 mg/kg"], ["Isoniazid, high dose", "15–20 mg/kg"], ["Meropenem", "20–40 mg/kg every 8 hours, vein"], ["Amikacin", "15–20 mg/kg, last way"]]],
    ["tb", "Tablets by weight, 1", ["Drug", "5–6 kg", "7–9", "10–15", "16–23", "24–30", "31–34"], [
      ["Levofloxacin 100 mg", "1", "1½", "2–3", "3–4", "–", "–"], ["Levofloxacin 250 mg", "½", "½", "1–1½", "1½–2", "2", "3"], ["Moxifloxacin 100 mg", "0.8", "1½", "2", "3", "4", "4"], ["Clofazimine 50 mg", "Every 2nd day 1", "Every 2nd day 1", "Every 2nd day 1", "1", "2", "2"], ["Clofazimine 100 mg", "Mon, Wed, Fri", "Mon, Wed, Fri", "Every 2nd day", "Every 2nd day", "1", "1"], ["Cycloserine 125 mg", "1", "1", "2", "3", "4", "4"], ["Ethambutol 100 mg", "1", "2", "3", "4", "–", "–"], ["Pyrazinamide 150 mg", "1", "2", "3", "4–5", "–", "–"], ["Pyrazinamide 400 mg", "½", "¾", "1", "2", "2½", "3"], ["Ethionamide 125 mg", "7 mL*", "1", "2", "3", "4", "4"], ["Isoniazid 100 mg", "1", "1½", "2", "3", "4", "4"], ["PAS, twice a day", "0.75 g", "1 g", "2 g", "3 g", "3.5 g", "4 g"]]],
    ["tb", "Clavulanic acid, only together with meropenem: co-amoxiclav syrup 250/62.5 mg in 5 mL", ["Weight", "Dose"], [["3 to under 5 kg", "1.5 mL three times a day"], ["5–6 kg", "2 mL three times a day"], ["7–9 kg", "3 mL three times a day"], ["10–15 kg", "5 mL three times a day"], ["16–23 kg", "8 mL twice a day"], ["24–30 kg", "10 mL twice a day"], ["31 kg and over", "The 500/125 mg tablet can be used; how often is not printed (adults: 2 or 3 times a day)"]]],
    ["p", "Time it with the meropenem", "The adult TB guideline wants clavulanic acid with **each** dose of meropenem. This table gives meropenem every 8 hours, but clavulanic acid only twice a day from 16 kg. Ask the TB specialist how to time them."],
    ["s", "* and smaller babies", ["*1 tablet of 125 mg in 10 mL water, give 7 mL", "3 to under 5 kg: half a 100 mg levofloxacin, isoniazid or ethambutol tablet, half a 150 mg pyrazinamide tablet, ethionamide 3 mL; PAS 0.3 g twice a day; others in the original"]],
    ["tb", "Bedaquiline, 20 mg tablets", ["Weight and age", "First 2 weeks, every day", "Next 22 weeks, Mon, Wed, Fri"], [["Under 3 months, 3–9 kg", "1½", "½"], ["3 months or older, 3–4 kg", "3", "1"], ["5–6 kg, 3 months or older", "3", "1"], ["7–9 kg, 3 to 5 months", "3", "1"], ["7–9 kg, 6 months or older", "4", "2"], ["10–15 kg, 3 to 5 months", "3", "1"], ["10–15 kg, 6 months or older", "6", "3"], ["16–30 kg", "10 (= 2 of 100 mg)", "5 (= 1 of 100 mg)"], ["31 kg and over", "20 (= 4 of 100 mg)", "10 (= 2 of 100 mg)"]]],
    ["tb", "Delamanid, 25 mg tablets", ["Weight", "Dose"], [["Under 3 months", "1 once a day"], ["To 15 kg, 3 months or older", "1 twice a day"], ["16–23 kg", "2 in the morning, 1 in the evening"], ["24 kg and over", "2 twice a day"]]],
    ["tb", "Linezolid once a day", ["Weight", "Syrup 20 mg/mL", "600 mg tablet"], [["3–4 kg", "2 mL", "–"], ["5–6 kg", "4 mL", "¼"], ["7–9 kg", "6 mL", "¼"], ["10–15 kg", "8 mL", "¼"], ["16–23 kg", "11 mL", "½"], ["24–30 kg", "14 mL", "½"], ["31–34 kg", "15 mL", "½"], ["Over 34 kg", "20 mL", "¾"]]]],
  flag: ["**Dangerous misprint, linezolid (page 52):** the 600 mg tablet column is printed as “0.25 **ml**, 0.5 **ml**, 0.75 **ml**” of a tablet in 10 mL water. That would be 15 to 45 mg, a tenth of the dose. The syrup row and the mg/kg table show that **tablets** are meant: ¼, ½, ¾. We wrote tablets. In mL (10 mL = 600 mg) this is 2.5, 5 and 7.5 mL.", "¼ tablet (150 mg) at 5–6 kg is about 25–30 mg/kg, more than the 15 mg/kg in table 5.2. Under 10 kg use the syrup.", "The table’s bands are in tight columns; check a real order against the original and with the pharmacist."],
  cmp: [["Levofloxacin", "15–20 mg/kg", "WHO: the same. A pooled study found that over 20 mg/kg is needed to reach adult levels", "Keep to the table; think of a low level when the child does not improve", "adds", ["lfxkid"]]] },

{ id: "drwatch", pg: "58–62", pdf: 68, t: "Watching a child on second-line drugs",
  one: ["Every month: harm, weight **and height**, eyes, blood count with linezolid, ECG for 6 months. Growing and playing = getting better."],
  b: [
    ["tb", "Plan", ["Check", "When"], [["HIV", "Start"], ["Signs of harm", "Every month to month 6, then 3-monthly"], ["Weight, height", "Every month, then 3-monthly"], ["Eyes: sight, colour (ethambutol)", "Every month, then 3-monthly"], ["Blood count (linezolid, HIV)", "Every month, then 3-monthly"], ["Liver", "Start, month 3, 6, then 3-monthly"], ["Thyroid (ethionamide, PAS)", "Start, month 3, 6, then 3-monthly"], ["Chest X-ray", "Start, month 3, 6"], ["ECG (bedaquiline, delamanid, clofazimine, moxifloxacin)", "Every month, 6 months"], ["Hearing (injection)", "Every month, 6 months"], ["Culture, if positive at the start", "Every month until negative, then 3-monthly"], ["HIV: CD4, viral load, cholesterol", "Start, month 6"], ["Talk, support", "Every visit"]]],
    ["tb", "Drug and danger", ["Drug", "Watch"], [["Bedaquiline, delamanid, clofazimine, levofloxacin, moxifloxacin", "ECG, salts; liver"], ["Clofazimine", "**Skin turns dark**: tell the family before"], ["Linezolid", "Blood count, eyes, numb feet"], ["Ethambutol", "Sight, colours"], ["Ethionamide, PAS", "Liver, thyroid (PAS also salts)"], ["Isoniazid high dose", "Liver, nerves: give pyridoxine"], ["Pretomanid", "Nerves, anaemia, liver, acne, vomiting"], ["Amikacin", "Hearing, kidney, salts"]]]],
  flag: ["In table 5.4 the tick for signs of harm in month 2 is missing. Check every month."],
  cmp: [["Eyes and nerves with linezolid", "In the drug list", "WHO: the same, every month", "Small children cannot tell you: watch how they walk, reach and look", "same", ["tbmod5"]]] },

{ id: "hiv", pg: "64–68", pdf: 74, t: "TB and HIV in children",
  one: ["**TB treatment first, HIV tablets within 2 weeks**, whatever the CD4. Meningitis: after 4 to 8 weeks. Add co-trimoxazole and pyridoxine."],
  b: [
    ["s", "Diagnosis is hard", ["HIV lung disease looks alike: lymphocytic pneumonia like miliary TB, Pneumocystis, bacteria, fungi, Kaposi sarcoma", "Skin test is often negative; **5 mm or more is positive**", "Always Xpert, smear and culture. TB can come again"]],
    ["s", "TB treatment", ["The same drugs. Not severe: 4 months is possible, with a close look at month 4; go to 6 months if progress is poor"]],
    ["s", "HIV tablets", ["Already on ART: go on, start TB treatment at once", "Best: **dolutegravir** with two others; from 4 weeks and 3 kg as 10 mg tablets that melt", "No dolutegravir: lopinavir/ritonavir. Newborn: raltegravir. Teenager: efavirenz 400 mg possible"]],
    ["tb", "Co-trimoxazole once a day", ["Age", "TMP + SMX", "Give"], [["Under 6 months", "20 + 100 mg", "2.5 mL"], ["6 months to 5 years", "40 + 200 mg", "5 mL"], ["Over 5 years", "80 + 400 mg", "10 mL or 1 tablet"]]],
    ["s", "Co-trimoxazole: how long", ["Baby of a mother with HIV: from 6 weeks until HIV is excluded", "Child with HIV: until 5 years; then may stop if well and the virus is suppressed"]],
    ["s", "Resistant TB and HIV", ["Dolutegravir goes well with bedaquiline", "**No efavirenz with bedaquiline.** Lopinavir/ritonavir raises it: careful"]]],
  cmp: [["Dolutegravir with rifampicin", "“Dose adjusted”, no number", "WHO: give it **twice a day** instead of once, until 2 weeks after rifampicin", "Write this on the card", "adds", ["whotb"]]],
  flag: ["A sentence on page 65 is broken (“2weeks later…”). The rule before it is clear: within 2 weeks, meningitis at least 4 weeks and within 8."],
  rel: [["hiv-child", "HIV in children"], ["hiv-tb-coinfection", "TB and HIV"]] },

{ id: "newborn", pg: "68–72", pdf: 78, t: "The newborn of a mother with TB",
  one: ["Ill baby: test and **treat fully**. Well baby, tests negative: **3 months HR, keep the breast, BCG later**. The mother wears a mask."],
  b: [
    ["s", "Risk is high if", ["The mother has lung TB or spread TB in pregnancy (nodes or pleura only: low risk)", "She was treated for less than 2 weeks before birth", "No negative sputum in the last 2 months or at birth", "Another person at home has a positive smear"]],
    ["s", "Signs in the baby", ["Mostly in week 2 or 3: feeds badly, no weight gain, fever, fast breathing, jaundice, big belly, big liver and spleen", "TB from the womb: more than half die"]],
    ["do", "Do", ["Examine. X-ray, Xpert (stool, stomach fluid), skin test. **No BCG yet.**", "A test positive: also spinal fluid.", "Ill or proven: 2HRZE/4HR. Meningitis: 2HRZE, then 7–10 months HR, prednisolone 2 mg/kg for 4 weeks, down in 2 weeks.", "Well and tests negative: preventive treatment.", "BCG **2 weeks after** the last tablet.", "See at 2 weeks, 6 weeks, then every month."]],
    ["dose", "Preventive treatment", [
      ["3HR, 3 months, every day", [["Isoniazid", "10 mg/kg"], ["Rifampicin", "15 mg/kg"], ["Pyridoxine", "1 mg/kg"]]],
      ["Baby on nevirapine (mother has HIV)", [["Give", "Isoniazid alone, 6 months"]], "Rifampicin lowers nevirapine."],
      ["Contact has resistant TB", [["Levofloxacin", "15–20 mg/kg once a day, 6 months"], ["Look", "Every month"]]]]],
    ["s", "Breast and mother", ["**Breastfeed.** Mask, clean hands, airy room. The little medicine in milk does no harm, and does not protect the baby", "Apart only if the mother is very ill in hospital, does not take her tablets, or has suspected resistant TB", "Not enough milk or too ill: formula, free from the hospital"]]],
  cmp: [
    ["Preventive regimen", "3HR", "WHO: 3HR or 6H for all ages", "The adult guideline still says 6 months for the baby: either is right", "same", ["tbtpt24"]],
    ["BCG", "2 weeks after the end", "WHO: after the treatment", "Write the BCG date on the card, or it is forgotten", "same", ["tbmod5"]]],
  flag: ["Page 70 says the tests for newborns are described “in chapter 3”, but there is no list for newborns. We named the tests from chapter 3 that can be done in a baby."],
  rel: [["tb-pregnancy", "TB in pregnancy"]] },

{ id: "tpt", pg: "73–82", pdf: 83, t: "Prevention: contacts, tablets, BCG",
  one: ["Every child at home with a TB patient: look for TB. **Under 5 and well: preventive tablets, no skin test needed.** 5 and over: skin test, X-ray, then tablets. Usual: **3 months HR**."],
  b: [
    ["s", "BCG", ["At birth. Up to 90% against meningitis and miliary TB; less against lung TB; fades to nothing after 20 years"]],
    ["do", "Contacts", ["Ask the patient: who lives and sleeps there? How long?", "Home visit; the four signs; weight; HIV test if needed.", "Any sign: full TB tests. TB: treat.", "Well: preventive tablets by the chart.", "Follow until finished. Complete the list, report."]],
    ["s", "The chance of falling ill", ["Under 5 years, close to a smear-positive patient: 5–50%"]],
    ["s", "Who gets preventive tablets", ["HIV, 1 year or older, no signs of TB", "HIV or HIV-exposed under 1 year: only after contact, X-ray and Xpert clear", "Home contact of proven lung TB, any child, no TB disease; also when no skin test is available", "Not with active hepatitis or nerve damage"]],
    ["tb", "3HR under 25 kg: child tablet H50 R75, once a day, 3 months", ["Weight", "Tablets"], [["4–7 kg", "1"], ["8–11 kg", "2"], ["12–15 kg", "3"], ["16–24 kg", "4"]]],
    ["tb", "3HR from 25 kg: adult tablet H75 R150", ["Weight", "Tablets"], [["25 kg", "1"], ["26–34 kg", "2"], ["35–54 kg", "3"], ["55 kg and over", "4"]]],
    ["s", "Other regimens", ["**6H:** isoniazid 7–15 mg/kg a day, 6 months. For children on nevirapine or a protease inhibitor", "3HP weekly: over 30 kg or over 14 years, as adults", "1HP, 1 month: from 13 years (WHO)"]],
    ["tb", "The patient has resistant TB, the child is well", ["Patient’s germ resists", "Give the child"], [["Only isoniazid", "Rifampicin 15 mg/kg, 4 months"], ["Only rifampicin", "Isoniazid, 6 months"], ["Both (MDR)", "Close watch; think of levofloxacin 15–20 mg/kg, 6 months"]]],
    ["tb", "Levofloxacin for contacts, a day", ["Weight", "250 mg tablet", "100 mg tablet"], [["5–6 kg", "½", "1"], ["7–9 kg", "½", "1½"], ["10–15 kg", "1–1½", "2–3"], ["16–23 kg", "1½–2", "3–4"], ["24–30 kg", "2", "–"], ["31–34 kg", "3", "–"], ["Over 34 kg", "Adult dose", "–"]]]],
  cmp: [
    ["Contacts of MDR-TB", "“May be considered”", "WHO 2024: **strong** advice, 6 months levofloxacin is an option for contacts", "Offer it, once TB disease is excluded", "diff", ["tbtpt24"]],
    ["3HP", "Over 30 kg or over 14 years", "WHO: from 2 years", "Child tablets are still rare", "diff", ["tbtpt24"]]],
  flag: ["At 25 kg the preventive table gives **1** adult tablet: isoniazid 75 mg = 3 mg/kg, far below 7–15. The treatment table gives 2 tablets from 25 kg. **Give 2.**", "Page 80 prints a weight-for-age “**over** −3 SD” as a sign of TB. It must be **under** −3, as on pages 5 and 81.", "Figure 7.3 gives isoniazid 15–20 mg/kg to contacts of rifampicin-only resistance. Everywhere else the preventive dose is 7–15 mg/kg (highest 300 mg). Ask before you use the higher one.", "Rifampicin resistance alone is rare: most of these germs resist isoniazid too. Get the isoniazid result first."],
  rel: [["tb-child", "Tuberculosis, children"]] },

{ id: "ipc", pg: "83", pdf: 93, t: "Stopping the spread at home and in the clinic",
  one: ["The best protection for a child: **find and treat the adult early.** Then open windows, cover the cough."],
  b: [["s", "Do", ["Posters and simple teaching, without shame", "Coughing patients: separate and see them first", "Look for adults with TB at home", "Cough into elbow or cloth, wash hands, spit into a cloth or a cup with lid", "Open doors and windows on opposite sides; let the sun in", "Staff and carers with signs: test them"]]],
  cmp: [["Order", "Find early, separate, air, hygiene", "WHO: the same", "Small children with TB are rarely infectious: the coughing adult who brings them may be", "same", ["whoipctb"]]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/tbped.pdf", 10);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "tbped", title: "Tuberculosis in children: Bhutan national guideline 2024", pdf: PDF, topics,
subtitle: "The four signs, stool test, 4 or 6 months, tablets by weight, resistant TB, HIV, newborns and prevention, compared with WHO",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["tb-child", "tb-meningitis", "tb-lymphadenitis", "tb-pleural-effusion", "abdominal-tuberculosis", "hiv-child", "tb-pregnancy", "moderate-acute-malnutrition"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Think of TB in every child who <b>coughs, has fever or does not gain weight for 2 weeks or more</b>, and in every child who lives with a TB patient. For adults see <a href="#/bt/tb">the national TB guideline</a>.</p>
<div class="glance">
<div><h4>Four signs</h4><p>Cough, fever, weight, tired.</p></div>
<div><h4>Tests</h4><p>Xpert on 2 stools, X-ray, skin test, HIV.</p></div>
<div><h4>No proof?</h4><p>Contact + skin test + signs or X-ray: treat.</p></div>
<div><h4>Not severe</h4><p><b>4 months:</b> 2HRZE/2HR, from 3 months of age.</p></div>
<div><h4>Severe</h4><p>6 months. Meningitis and bone: 12.</p></div>
<div><h4>Tablets</h4><p>4–7 kg 1, 8–11 kg 2, 12–15 kg 3, 16–24 kg 4, + ethambutol.</p></div>
<div><h4>Weigh</h4><p>Weekly in month 1, then monthly.</p></div>
<div><h4>Home contact under 5</h4><p>Well: 3 months HR. No skin test.</p></div>
<div><h4>Newborn</h4><p>Breastfeed, 3HR, BCG later.</p></div>
<div><h4>Resistant</h4><p>Use the adult’s results, start early, no injections.</p></div>
</div>
${chart("The child who may have TB", [s("Cough or fever 2 weeks, no weight gain, tired, or contact with TB"), a, d("Danger sign? Fits, drowsy, cannot drink, breathing hard"), a, b([["Yes", e("First help, refer now")], ["No", s("2 stool samples for Xpert, X-ray, skin test, HIV test")]]), a, d("Xpert?"), a, b([["Positive", ok("TB. Resistant to rifampicin? Refer")], ["Negative", d("Contact, positive skin test, fitting X-ray or signs?"), b([["All fit", ok("TB: treat")], ["X-ray fits, the rest not", s("Refer")], ["Nothing fits", s("Other cause; see again after 1–2 weeks")]])]]), a, d("Severe?"), a, b([["No", ok("2HRZE/2HR, 4 months")], ["Yes", e("Refer. 6 months; meningitis, bone: 12")]]), a, s("Find the adult who gave it. Protect the other children")])}` },
top("why"),
top("signs"),
top("eptb", chart("Suspected TB meningitis in a child", [e("Fever, vomiting without diarrhoea, headache, cross or sleepy for days; contact with TB"), a, s("Spinal fluid if safe: Xpert, culture, cells, sugar, protein. Blood sugar. HIV"), a, e("Start today: HRZE + steroid. Do not wait for proof"), a, s("CT or MRI: wide ventricles? Neurosurgeon"), a, s("Hospital. 2 HRZE, then 10 HR. Steroid 6–8 weeks"), a, ok("Follow growth, hearing, sight, learning")]), calc("tbmcalc", "Calculator: severity of TB meningitis") + calc("tblncalc", "Calculator: lymph node")),
top("tests"),
top("dx"),
top("treat", chart("4, 6 or 12 months?", [d("Meningitis, bone or joint?"), a, b([["Yes", e("12 months: 2HRZE/10HR")], ["No", d("Under 3 months or under 3 kg?"), b([["Yes", s("6 months: 2HRZE/4HR")], ["No", d("Cavity, both lungs, miliary, blocked airway, pus in the chest, belly, heart sac?"), b([["Yes", e("6 months: 2HRZE/4HR")], ["No", ok("4 months: 2HRZE/2HR")]])]])]])]), drugs(["isoniazid", "isoniazid"], ["rifampicin", "rifampicin"], ["pyrazinamide", "pyrazinamide"], ["ethambutol", "ethambutol"], ["prednisolone", "prednisolone"], ["pyridoxine", "pyridoxine"])),
top("dose", "", calc("tbpwband", "Calculator: child tablets by weight")),
top("follow", chart("No better after 2 months", [e("No weight gain, still cough or fever"), a, s("Tablets really taken? Dose right for today’s weight?"), a, s("Food at home? HIV test? Other illness?"), a, d("Contact with resistant TB, or test positive?"), a, b([["Yes", e("Xpert Ultra and MTB/XDR, culture; think of resistant TB")], ["No", s("Was it TB? Look for another cause")]]), a, s("Refer")])),
top("liver", "", calc("dilicalc", "Calculator: drug-induced liver injury")),
top("dr"),
top("drrx", chart("Child with rifampicin-resistant TB", [e("Proven, or clinical TB + contact with resistant TB"), a, s("Refer. Child’s samples and the adult’s drug tests"), a, d("Fluoroquinolone works, not severe, drugs never taken, not both inhA and katG?"), a, b([["Yes", ok("9-month regimen with bedaquiline")], ["No", d("Fluoroquinolone resistant?"), b([["No", s("Bedaquiline, levofloxacin, linezolid, clofazimine (+ cycloserine)")], ["Yes", e("Bedaquiline, delamanid, linezolid, clofazimine, cycloserine")]]), s("Not severe 6–9 months, severe 9–12 months")]])]), drugs(["bedaquiline", "bedaquiline"], ["levofloxacin", "levofloxacin"], ["linezolid", "linezolid"], ["clofazimine", "clofazimine"], ["cycloserine", "cycloserine"], ["delamanid", "delamanid"])),
top("drdose"),
top("drwatch"),
top("hiv", "", drugs(["dolutegravir", "dolutegravir"], ["cotrimoxazole", "co-trimoxazole"]) + calc("hivtbcalc", "Calculator: HIV and TB plan")),
top("newborn", chart("Mother has TB, baby is born", [s("No BCG yet. Breast, mask, clean hands"), a, d("Baby ill?"), a, b([["Yes", e("Xpert, X-ray, spinal fluid. Full TB treatment")], ["No", s("X-ray, Xpert, skin test"), d("Any positive?"), b([["Yes", e("Spinal fluid; full treatment")], ["No", d("Mother’s TB resistant?"), b([["No", ok("3HR + pyridoxine; on nevirapine: isoniazid 6 months")], ["Yes", s("Levofloxacin 6 months, specialist")]])]])]]), a, ok("BCG 2 weeks after the last tablet")])),
top("tpt", chart("Child at home with a TB patient", [d("Cough, fever, weight loss, tired?"), a, b([["Yes", e("Tests for TB")], ["No", d("Age?"), b([["Under 5 years", ok("Preventive tablets. No skin test")], ["5 years or older", d("Skin test 10 mm or more?"), b([["No", s("No tablets. Teach the signs")], ["Yes", d("X-ray?"), b([["Normal", ok("Preventive tablets")], ["Not normal", e("Tests for TB")]])]])]])]])]) + chart("Child with HIV, 1 year or older, every visit", [d("Cough or fever over 2 weeks, contact, poor weight?"), a, b([["Yes", s("Tests for TB"), d("TB?"), b([["Yes", e("Treat TB")], ["No", s("Think of preventive tablets")]])], ["No", d("Hepatitis or nerve damage?"), b([["Yes", s("Wait")], ["No", ok("Preventive tablets")]])]])])),
top("ipc"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The Bhutan guideline of 2024 follows the WHO book on children (2022): stool test, 4 months for mild TB, bedaquiline at every age. New since then: <b>two kinds of samples together</b>, the <b>6-month regimen for resistant TB at every age</b>, and a <b>strong</b> advice for levofloxacin in contacts of resistant TB.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Why do children seldom have a positive smear?", "They have few germs and rarely a cavity, and they swallow their sputum. That is why stool and stomach fluid are tested.")}
${qa("Student", "Name the four signs.", "Cough 2 weeks or more, fever 2 weeks or more, weight loss or no weight gain, tired and less play.")}
${qa("Student", "What is the classic triad?", "Contact with an infectious patient, a positive skin test, and fitting signs or X-ray.")}
${qa("Student", "What is reverse contact tracing?", "Starting from the ill child, you look for the adult who gave the TB.")}
${qa("Intern", "Skin test negative. TB excluded?", "No. Up to 40% of children with proven TB have a negative test; in meningitis and miliary TB half.")}
${qa("Intern", "How do I read the skin test?", "After 48–72 hours. Feel the hard swelling and measure it across the arm in mm. Redness does not count.")}
${qa("Intern", "Can I give TB tablets for 2 weeks and see?", "No. A trial of treatment is not a test. Make a decision, and if it is TB, finish the treatment.")}
${qa("Intern", "Child of 14 kg, lung TB, one lobe. Tablets?", "3 child tablets RHZ and 3 ethambutol 100 mg a day for 2 months, then 3 tablets RH for 2 months.")}
${qa("Intern", "Why is ethambutol given apart?", "The child tablet holds only rifampicin, isoniazid and pyrazinamide.")}
${qa("Doctor", "X-ray at the end still shows a big node. Go on?", "Not if the child is well and has gained weight. X-rays clear slowly.")}
${qa("Doctor", "Which children with TB need pyridoxine?", "HIV, malnutrition, liver or kidney disease: 0.5–1 mg/kg a day.")}
${qa("Doctor", "Child of 18 months with miliary TB, wide awake. Spinal tap?", "Yes. Under 2 years with miliary TB always look for meningitis: it changes the length to 12 months and adds a steroid.")}
${qa("Doctor", "Can a baby take bedaquiline?", "Yes, WHO and Bhutan allow it at every age. The 20 mg tablet melts in water. ECG and salts are needed.")}
${qa("Doctor", "Which HIV medicine must not meet bedaquiline?", "Efavirenz: it lowers bedaquiline. Dolutegravir is best.")}
${qa("Case", "Girl of 3 years, 11 kg. Father has smear-positive TB for 1 month. She coughs for 3 weeks and has lost weight. Plan?", O(["2 stool samples for Xpert, X-ray, skin test, HIV test.", "Xpert negative, skin test 12 mm, node at the right lung root without blocked airway: TB, not severe.", "2 tablets RHZ + 2 ethambutol for 2 months, then 2 RH for 2 months.", "Ask for the father’s resistance test. Weigh every week. Look at brothers and sisters."]))}
${qa("Case", "Her brother of 1 year, 9 kg, is well. Plan?", O(["Four signs, examination, weight curve: no TB.", "Under 5: no skin test needed.", "3HR: 2 child tablets a day for 3 months, if the father’s germ is not resistant.", "See him in between. Any sign: test for TB."]))}
${qa("Case", "Boy of 2 years: 10 days of fever, vomits, sleepy, squints since today. Grandmother has TB. Plan?", O(["TB meningitis until proven otherwise.", "Blood sugar, spinal fluid if safe, Xpert, HIV test.", "HRZE and a steroid today. Antibiotic for bacterial meningitis until excluded.", "Refer: CT for wide ventricles.", "12 months of treatment."]))}
${qa("Case", "Boy of 7 years, 20 kg, week 3 of treatment: vomits, yellow eyes. Plan?", O(["Stop all TB tablets today.", "ALT, bilirubin, INR, sugar, hepatitis viruses. Refer.", "ALT under 2.5 times normal and well: ethambutol + rifampicin 5, 10, 15 mg/kg on days 1, 2, 3.", "Then isoniazid, then from day 8 pyrazinamide, ALT before each step."]))}
${qa("Case", "Mother with smear-positive TB, treated for 1 week, gives birth. Baby is well, 3 kg. Plan?", O(["No BCG today.", "X-ray, Xpert on stomach fluid or stool: negative.", "Isoniazid 30 mg, rifampicin 45 mg, pyridoxine 3 mg a day for 3 months.", "Breastfeed with a mask, clean hands.", "Visits at 2 and 6 weeks, then monthly. BCG 2 weeks after the last dose."]))}
${qa("Case", "Girl of 6 years, 18 kg, ill. Mother has MDR-TB, levofloxacin works. Girl’s stool Xpert is negative; X-ray: one lobe. Plan?", O(["Probable resistant TB. Refer, do not start first-line tablets alone.", "More samples: stomach fluid, culture, Xpert MTB/XDR.", "Not severe: 9-month regimen with bedaquiline by the mother’s results. Ask about the 6-month regimen of WHO.", "ECG, blood count, eyes, weight and height.", "Culture negative later: still finish the treatment."]))}
${qa("Case", "Child of 8 kg needs linezolid; only 600 mg tablets. The table says 0.25 ml. What do you do?", O(["Stop: this is a misprint. 0.25 mL would be 15 mg.", "The dose is 15 mg/kg = 120 mg = 6 mL of the 20 mg/mL syrup.", "Only tablets: 600 mg in 10 mL water, 2 mL = 120 mg. The table’s ¼ tablet is 150 mg.", "Let the pharmacist and the specialist check it."]))}` },
refs("tbped", ["tbmod5", "shine", "tbkidrisk", "lfxkid", "tbdx25", "tbrx25", "tbtpt24", "whotb", "whoipctb", "atsliver"])
]});
})();
