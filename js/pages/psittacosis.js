/* Psittacosis (parrot fever) — NEW (batch N-393, 22 Dec 2026). Related: pneumonia-adult, mycoplasma-pneumoniae-infection, legionnaires-disease, q-fever, pneumonia-child, hospital-acquired-pneumonia, organising-pneumonia, splenomegaly-approach, headache-adult, rat-bite-fever. Sources (search summaries): CDC Clinical overview of psittacosis (incubation, route, symptoms, imaging, diagnosis methods, doxycycline over macrolides, start promptly, reportable, no isolation); MedlinePlus (5–15 days); NASPHV Compendium of measures to control C. psittaci 2017 (bird control); older guidance 2–3 weeks. Exposure groups, signs, lab pattern, complications, dosing, alternatives recalled, marked. Calculator: psitcalc. */
registerPage({
id: "psittacosis",
title: "Psittacosis (parrot fever)",
subtitle: "CDC clinical overview, MedlinePlus, NASPHV compendium (via search summary): Chlamydia psittaci; incubation 5–14 days (occasionally longer); usual route inhaling dust from dried bird droppings or respiratory secretions; fever, chills, headache, myalgia, dry cough; pneumonia with lobar or interstitial infiltrates; diagnosis difficult — PCR (NAAT), serology, culture only in reference labs; doxycycline first-line (macrolide failures reported), start promptly if suspected in severe cases; older guidance 2–3 weeks to prevent relapse; reportable; no isolation or contact prophylaxis. Recalled: exposure to parrots, pigeons, poultry (ducks, turkeys), pet shops, poultry processing; relative bradycardia, splenomegaly, Horder spots (rare), hepatitis, raised CK, normal or low white cell count; severe — respiratory failure, endocarditis, myocarditis, encephalitis; doxycycline 100 mg twice daily for 10–14 days after fever settles (typical); azithromycin for children under 8 and pregnancy; fever usually settles in 24–48 h; birds should be treated by vets; masks when cleaning cages.",
age: "Adults (bird owners, poultry and pet-shop workers); children less often", specs: ["id","resp","medicine"],
keywords: ["psittacosis","parrot fever","ornithosis","chlamydia psittaci","bird exposure pneumonia","pigeon pneumonia","poultry worker pneumonia","atypical pneumonia bird","pet bird illness"],
related: ["pneumonia-adult","mycoplasma-pneumoniae-infection","legionnaires-disease","q-fever","pneumonia-child","hospital-acquired-pneumonia","organising-pneumonia","splenomegaly-approach","headache-adult","rat-bite-fever"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever, severe headache, muscle aches and a dry cough or pneumonia 1–2 weeks after contact with parrots, pigeons or poultry suggest psittacosis (Chlamydia psittaci); ask every pneumonia patient about birds, send PCR or paired serology, and start doxycycline (azithromycin for young children and pregnant women) — it usually works within 1–2 days; standard pneumonia antibiotics such as amoxicillin do not cover it.${r(1,2)}</p>
<div class="glance">
<div><h4>Exposure</h4><p>Birds.</p></div>
<div><h4>Incubation</h4><p>5–14 days.</p></div>
<div><h4>Symptoms</h4><p>Fever, headache, cough.</p></div>
<div><h4>Test</h4><p>PCR, serology.</p></div>
<div><h4>Treat</h4><p>Doxycycline.</p></div>
<div><h4>Not</h4><p>Amoxicillin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, backyard poultry, pigeons around temples and dzongs, and pet birds are common; ask about birds in atypical pneumonia, give ${dr("doxycycline")} at the BHU or hospital (or ${dr("azithromycin")} in children under 8 and pregnancy), report clusters to the district health office and coordinate with livestock services for bird die-offs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Probably under-diagnosed; accounts for about 1% of community-acquired pneumonia in some studies (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Inhaled C. psittaci (an intracellular bacterium) infects lung and spreads in blood to liver, spleen and other organs; birds may carry it without illness and shed it in droppings, especially when stressed.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment duration: 10–14 days after defervescence in many references; older guidance suggested 2–3 weeks to prevent relapse.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Abrupt fever, chills, severe headache, myalgia, dry cough, breathlessness.</li><li>Relative bradycardia, splenomegaly, rash (rare), confusion.</li><li>Chest X-ray worse than examination suggests (lobar or interstitial).</li><li>Labs: normal/low white cells, raised liver enzymes, low sodium, raised CK.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Mycoplasma pneumonia", "Young people, no bird exposure"],["Legionnaires' disease", "Water exposure, diarrhoea, urinary antigen"],["Q fever", "Livestock birthing exposure"],["Influenza / avian influenza", "Sick or dead poultry, rapid PCR — notify"],["Typhoid", "Travel/food, blood culture"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Respiratory PCR (sputum, throat swab) for C. psittaci.</li><li>Serology: fourfold rise in paired sera 2–4 weeks apart (MIF).</li><li>Chest X-ray, blood count, liver tests, sodium, CK; blood cultures for other causes.</li></ul>
` },

{ id: "staging", title: "Psittacosis tool", html: `
<p>Enter age and findings: the tool suggests treatment and checks.</p>
<div class="calc" data-calc="psitcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>${dr("doxycycline")} 100 mg twice daily (IV if severe) for 10–14 days after fever settles.${r(1,2)}</li><li>Children under 8 and pregnancy: ${dr("azithromycin")} (or erythromycin).</li><li>Severe: hospital or ICU care, oxygen, IV doxycycline.</li><li>Public health: report; vet treatment of birds; protective masks when cleaning cages.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Doxycycline: take with water upright (oesophagitis), avoid dairy/iron close to dose, photosensitivity; tetracycline is an alternative.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: severe disease possible — macrolide, specialist.</li><li>Immunocompromised and older adults: higher risk of severe pneumonia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pneumonia not improving on amoxicillin, keeps pigeons", "Add doxycycline, send PCR"],["Cluster in poultry workers", "Notify, consider avian influenza too"],["Endocarditis with negative cultures and bird contact", "Chlamydia serology/PCR"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, endocarditis, myocarditis, hepatitis, encephalitis, relapse if treatment too short.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 48–72 hours; repeat chest X-ray at 6 weeks in smokers or older adults.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pneumonia + bird exposure", [F.s("PCR/serology, CXR"), F.a, F.d("Severe?"), F.b([["Yes", F.e("Admit, IV doxycycline")], ["No", F.e("Oral doxycycline 10–14 days")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about birds", "Missed diagnosis", "Bird history in every pneumonia"],["Amoxicillin alone", "Treatment failure", "Doxycycline"],["Stopping when fever ends", "Relapse", "Complete course"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Organism?", "Chlamydia psittaci.")}
${qa("Intern/MO", "First-line drug?", "Doxycycline.")}
${qa("Specialist", "Typical bedside clue?", "Relative bradycardia with severe headache.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Clinical overview of psittacosis (via search summary). <a href="https://www.cdc.gov/psittacosis/hcp/clinical-overview/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">MedlinePlus. Psittacosis (via search summary). <a href="https://medlineplus.gov/ency/article/000088.htm" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Incubation, route, doxycycline", "<span class='warn'>Search summary</span>", "CDC"],["Signs, labs, dosing, alternatives", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "psitcalc"]], "qc")}
` }
]
});
