/* Q fever (Coxiella burnetii). NEW disease (batch N-55, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no section); NEML 2025: doxycycline 100 mg capsule, cotrimoxazole; hydroxychloroquine 200 mg tablet (district hospitals with a medical specialist).
   Merck Manual Professional, Q fever (Jun 2026, updated Sept 2026: rickettsia-like bacillus; ruminant reservoir — sheep, cattle,
   goats, parturient cats; persists in faeces, urine, milk, placenta; inhaled aerosols travel downwind; raw milk; no vector;
   person-to-person rare; symptoms within 2–3 weeks; about half asymptomatic; fever to 40 °C for 1 to > 3 weeks, headache, chills,
   myalgia; dry cough and pleuritic pain day 4–5, interstitial pneumonitis; hepatitis; no rash; ~40% with valve disease develop
   endocarditis; post-Q fever fatigue up to 20%; pregnancy — miscarriage, preterm birth; chronic < 5% — endocarditis (aortic),
   hepatitis, osteomyelitis; risk — valve defects, aneurysm, vascular graft, pregnancy, immunosuppression; occupations — vets,
   farmers, abattoir workers; IFA serology phase II = acute, phase I + II = chronic; PCR early; WBC up in ~30%, ALP/AST/ALT 2–3×;
   vegetations seen in only ~12%; endocarditis doxycycline + hydroxychloroquine ≥ 18 months, untreated always fatal, treated < 5%
   mortality; monitor HCQ eye exam every 6 months, ECG QTc; vaccine only in Australia). CDC Q fever clinical guidance (updated Mar
   2025, reviewed Nov 2026: adults doxycycline 100 mg every 12 h × 14 days, best if started within 3 days; pregnancy TMP-SMX 160/800 mg
   every 12 h until 32 weeks; children ≥ 8 y and high-risk < 8 y doxycycline 2.2 mg/kg (max 100 mg) every 12 h × 14 days; mild < 8 y
   × 5 days then TMP-SMX 4–20 mg/kg/day (TMP) if still febrile, max 320 mg/day; no treatment if asymptomatic/recovered; no
   post-exposure prophylaxis; chronic endocarditis/vascular doxycycline 100 mg every 12 h + hydroxychloroquine 200 mg every 8 h
   ≥ 18 months; postpartum with high titres > 12 months — same regimen 12 months). */
registerPage({
id: "q-fever",
title: "Q Fever (Coxiella burnetii)",
subtitle: "A zoonosis caught by breathing dust or droplets from cattle, sheep and goats — especially around birthing animals — or by drinking raw milk. Half of those infected never notice; others get a high fever with pneumonia or hepatitis. A few, mainly people with damaged heart valves, develop a silent, deadly endocarditis months or years later. Doxycycline cures acute Q fever.",
age: "Adults mostly; farmers, vets, abattoir workers", specs: ["medicine", "cardio"],
keywords: ["q fever", "coxiella burnetii", "coxiella", "query fever", "zoonosis", "goat farm fever", "atypical pneumonia", "culture-negative endocarditis", "Q fever endocarditis", "phase I antibody", "phase II antibody", "doxycycline hydroxychloroquine", "raw milk", "abattoir fever"],
related: ["pneumonia-adult", "fever-approach", "brucellosis", "endocarditis-adult", "hepatitis-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever with pneumonia or hepatitis in someone who handles cattle, sheep or goats — and no rash — think Q fever (Merck).${r(2)} Ask every patient with Q fever about heart valve disease.</p>
<div class="glance">
<div><h4>Source</h4><p>Inhaled dust from animal birth products, faeces, urine; raw milk (Merck).</p></div>
<div><h4>Silent</h4><p>About half have no symptoms (Merck).</p></div>
<div><h4>Acute</h4><p>Fever, headache, pneumonitis, hepatitis (Merck).</p></div>
<div><h4>Test</h4><p>Serology (phase II IgG) + PCR early (Merck).</p></div>
<div><h4>Treat</h4><p>${dr("doxycycline")} 100 mg 12-hourly × 14 days (CDC).</p></div>
<div><h4>Danger</h4><p>~40% with valve disease get endocarditis (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Bhutan's cattle, yak, sheep and goat farmers and abattoir and veterinary workers are the at-risk groups that Merck describes. Doxycycline and co-trimoxazole are on the NEML. Serology (phase I/II) is a referral-laboratory test — send samples early and treat on suspicion.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Organism", "Coxiella burnetii — tough, rickettsia-like bacillus"],
["Reservoir", "Sheep, cattle, goats; parturient cats"],
["Spread", "Inhaled aerosols (can travel downwind); raw milk; no vector"],
["Onset", "Within 2–3 weeks of exposure"],
["Chronic", "&lt; 5% — endocarditis, hepatitis, osteomyelitis"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Q fever", [F.s("Inhaled Coxiella"), F.a, F.b([["~50%", F.ok("No symptoms")], ["Acute", F.e("Fever, pneumonitis, hepatitis")]]), F.a, F.e("Damaged valve / graft / pregnancy"), F.a, F.e("Persistent focal infection — endocarditis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "CDC", "This guide"], [
["Child high-risk duration", "10 days", "14 days", "CDC 14 days"],
["Adult duration", "Until afebrile ~5 days and 14 days total", "14 days", "14 days"],
["Pregnancy", "TMP-SMX, not beyond 32 weeks", "TMP-SMX 160/800 mg 12-hourly to 32 weeks", "Same"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Form", "Features (Merck)"], [
["Acute febrile", "Fever up to 40 °C for 1–3+ weeks, headache, chills, myalgia, sweats"],
["Pneumonitis", "Dry cough, pleuritic pain from day 4–5; crackles"],
["Hepatitis", "Tender enlarged liver, sometimes jaundice"],
["Rash", "Absent (unlike rickettsial fevers)"],
["Chronic endocarditis", "Culture-negative endocarditis, clubbing, emboli, hepatosplenomegaly, purpura"],
["After illness", "Fatigue syndrome in up to 20%"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Brucellosis", "Same animal exposure; joints, sweats"],
["Scrub typhus", "Eschar, rash"],
["Leptospirosis", "Water exposure, kidney, conjunctival suffusion"],
["Atypical pneumonia (Mycoplasma)", "Younger, no animal exposure"],
["Viral hepatitis", "Serology"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (Merck)"], [
["Serology (IFA)", "Phase II antibodies = acute; phase I + II = chronic"],
["PCR blood/tissue", "Best in first 2 weeks, before or early in treatment; negative does not exclude"],
["Paired sera", "Acute and convalescent"],
["CBC, LFT", "WBC up in ~30%; ALP, AST, ALT 2–3× normal"],
["Echocardiography", "Vegetations seen in only ~12% of Q fever endocarditis"],
["Blood culture", "Routinely negative"]])}
` },

{ id: "staging", title: "Q fever treatment helper", html: `
<p>Choose acute or chronic disease, enter age and weight, and tick pregnancy or risk factors; the tool gives the CDC regimen and endocarditis risk prompts.</p>
<div class="calc" data-calc="qfeverplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Acute adult</b>: ${dr("doxycycline")} 100 mg 12-hourly for 14 days — most effective if started within 3 days of symptoms (CDC).${r(3)}</li>
<li><b>Children</b>: doxycycline 2.2 mg/kg (max 100 mg) 12-hourly — 14 days if ≥ 8 years or high risk; 5 days if under 8 with mild illness (CDC).</li>
<li><b>Pregnancy</b>: ${dr("cotrimoxazole")} 160/800 mg 12-hourly until 32 weeks; specialist after (CDC).</li>
<li>Ask about valve disease, aneurysm, grafts — echocardiography and serology follow-up for those at risk (Merck).</li>
<li><b>Chronic endocarditis/vascular</b>: doxycycline 100 mg 12-hourly + hydroxychloroquine 200 mg 8-hourly for at least 18 months (CDC); eye exam and ECG monitoring (Merck); valve surgery often needed.</li>
<li>No treatment for asymptomatic or recovered people; no post-exposure prophylaxis (CDC).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (CDC)", "Notes"], [
[dr("doxycycline"), "Adult 100 mg 12-hourly × 14 days; child 2.2 mg/kg (max 100 mg) 12-hourly", "NEML"],
[dr("cotrimoxazole"), "Pregnancy 160/800 mg 12-hourly to 32 weeks; child 4–20 mg/kg/day TMP in 2 doses (max 320 mg/day)", "NEML"],
["Hydroxychloroquine", "200 mg 8-hourly with doxycycline ≥ 18 months (endocarditis)", "Eye exam every 6 months; QTc (Merck)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Valve disease", "~40% develop endocarditis after acute Q fever (Merck)"],
["Pregnancy", "Miscarriage, preterm birth (Merck); TMP-SMX (CDC)"],
["Children &lt; 8", "Short doxycycline courses do not stain teeth (CDC)"],
["Immunosuppressed", "Chronic disease risk (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Goat farmer, fever 2 weeks, raised LFTs, dry cough", "Q fever serology + PCR; doxycycline"],
["Culture-negative endocarditis in a herder", "Phase I/II serology; long doxycycline + hydroxychloroquine"],
["Pregnant woman with acute Q fever at 20 weeks", "TMP-SMX 160/800 12-hourly (CDC)"],
["Contact worried after outbreak, well", "No prophylaxis (CDC)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note (Merck)"], [
["Endocarditis", "Untreated always fatal; treated mortality &lt; 5%"],
["Vascular infection", "Aneurysm, graft"],
["Miscarriage, preterm birth", "Pregnancy"],
["Fatigue syndrome", "Up to 20%"],
["Meningoencephalitis", "Rare"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>People with valve disease, aneurysm or grafts need clinical and serological follow-up after acute Q fever (Merck). On chronic treatment: monthly antibody titres, eye exam every 6 months, ECG (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Coxiella burnetii in a host cell", src: "images/coxiella-vacuole.jpg", mod: "Colourised scanning electron micrograph", ctx: "Laboratory cell culture", loc: "Opened cell vacuole", find: "A cell cut open to show a vacuole packed with many small bacteria (coloured yellow-green)", interp: "Coxiella grows inside a vacuole in host cells, which is why it does not grow in routine blood culture (Merck)", by: "NIAID / National Institutes of Health", page: "https://commons.wikimedia.org/wiki/File:Coxiella_burnetii,_the_bacteria_that_causes_Q_Fever.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + animal contact", [F.e("Serology + PCR; LFT, chest X-ray"), F.a, F.e("Doxycycline 100 mg 12-hourly × 14 days"), F.a, F.d("Valve disease, aneurysm, graft, pregnancy?"), F.a, F.b([["Yes", F.e("Echo; serology follow-up")], ["No", F.ok("Routine review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for serology before doxycycline", "Delay", "Treat on suspicion"],
["Missing valve history", "Silent endocarditis", "Ask; echo"],
["Doxycycline in pregnancy", "Not CDC choice", "TMP-SMX"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main route of Q fever infection?", "Inhaling aerosols from infected animal products (Merck).")}
${qa("Intern/MO", "Adult treatment?", "Doxycycline 100 mg 12-hourly for 14 days (CDC).")}
${qa("Specialist", "Antibodies of chronic Q fever?", "Phase I and phase II (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. National Essential Medicines List 2025 (no STG section).</li>
<li id="ref-2">Merck Manual Professional. Q fever. Jun 2026, updated Sept 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/rickettsiae-and-related-organisms/q-fever" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Centers for Disease Control and Prevention. Clinical guidance for Q fever. Updated Mar 2025. <a href="https://www.cdc.gov/q-fever/hcp/clinical-guidance/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "2026"],
["CDC", "<span class='pass'>Read directly</span>", "2025"],
["Doxycycline adult dose", "<span class='pass'>2 sources</span>", "CDC dose; Merck 14 days"],
["Serology cut-offs", "<span class='unv'>Not read</span>", "No titres given"],
["Calculator", "<span class='pass'>Tested</span>", "qfeverplan"]], "qc")}` }
]
});
