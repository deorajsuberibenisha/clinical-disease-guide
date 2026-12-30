/* Seasonal influenza. NEW disease (batch N-55, 6 Dec 2026).
   Sources read: Bhutan EPI manual influenza programme (as summarised on this guide's immunisation-schedule page: high-risk groups —
   pregnant women, health workers, heart/lung/liver/kidney disease, cancer, active pulmonary TB, diabetes on treatment, HIV, ≥ 65,
   children 6–23 months; one dose each season; children < 9 two doses 4 weeks apart in first season; vaccine supplied through the
   programme). NEML 2025: no oseltamivir, zanamivir or baloxavir. Bhutan STG: no influenza section. WHO Influenza (seasonal) fact
   sheet (28 Feb 2025: ~1 billion cases, 3–5 million severe, 290,000–650,000 respiratory deaths a year; types A and B cause epidemics;
   incubation ~2 days (1–4); sudden fever, dry cough, headache, aches, malaise, sore throat, runny nose; cough ≥ 2 weeks; high risk —
   pregnant, < 5, older people, chronic disease, immunosuppression; health workers; treat high-risk or severely ill as soon as
   possible; RT-PCR, rapid tests less sensitive; annual vaccination for pregnant women, children 6 months–5 years, > 65, chronic
   conditions, health workers; tropics year-round irregular outbreaks). CDC Influenza antiviral medications: summary for clinicians
   (Mar 2026: treat as soon as possible hospitalised, severe/complicated/progressive, higher-risk; do not wait for test; otherwise
   healthy outpatients within 2 days on judgement; benefit even after 48 h in hospitalised; oseltamivir preferred in pregnancy, same
   dose; baloxavir not in pregnancy/breastfeeding; oseltamivir 5 days — < 1 year 3 mg/kg twice daily; ≥ 1 year ≤ 15 kg 30 mg,
   > 15–23 kg 45 mg, > 23–40 kg 60 mg, > 40 kg 75 mg twice daily; adults 75 mg twice daily; prophylaxis same doses once daily 7 days,
   3 months–1 year 3 mg/kg once daily; zanamivir 10 mg inhaled twice daily ≥ 7 years, not in asthma/COPD; peramivir 12 mg/kg (max
   600 mg) IV once ≥ 6 months; baloxavir ≥ 5 years < 20 kg 2 mg/kg, 20–< 80 kg 40 mg, ≥ 80 kg 80 mg single dose; secondary bacterial
   pneumonia S. pneumoniae, S. pyogenes, S. aureus incl. MRSA). Merck Manual Professional Influenza (Jul/Aug 2026: type A > 70%;
   incubation 1–4 days, average 48 h; symptoms subside 3–7 days, cough and malaise > 2 weeks; high risk incl. < 2 particularly,
   pregnancy 2nd/3rd trimester, neuromuscular disorders, aspirin ≤ 18 years — Reye; complications pneumonia, secondary bacterial
   pneumonia (recurrent fever after improvement), ARDS, myocarditis, encephalitis, myositis, febrile seizures; rapid antigen tests
   low-to-moderate sensitivity, rapid molecular preferred, RT-PCR for inpatients; test all admitted). */
registerPage({
id: "influenza",
title: "Influenza (Seasonal Flu)",
subtitle: "A sudden fever, aches, headache and dry cough from influenza A or B viruses — a week in bed for most people, but a killer of older adults, small children, pregnant women and people with chronic disease. In Bhutan and the tropics it circulates all year in waves. Yearly vaccination for high-risk groups and early oseltamivir for the sick or vulnerable are the two tools that matter.",
age: "All ages; highest risk under 5, over 65, pregnant, chronic illness", specs: ["medicine", "paeds", "emerg"],
keywords: ["influenza", "flu", "seasonal flu", "influenza A", "influenza B", "H1N1", "H3N2", "swine flu", "oseltamivir", "Tamiflu", "baloxavir", "zanamivir", "flu vaccine", "influenza-like illness", "ILI", "SARI", "Reye syndrome", "the flu"],
related: ["urti-adult", "urti-child", "covid-19", "pneumonia-adult", "immunisation-schedule", "fever-approach"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">For anyone in hospital, seriously ill or at high risk, start oseltamivir as soon as flu is suspected — do not wait for a test, and do not withhold it because 48 hours have passed (CDC).${r(4)}</p>
<div class="glance">
<div><h4>Burden</h4><p>~1 billion cases, 290,000–650,000 deaths a year (WHO).</p></div>
<div><h4>Onset</h4><p>1–4 days after exposure; sudden fever, aches, dry cough (WHO; Merck).</p></div>
<div><h4>High risk</h4><p>&lt; 5, ≥ 65, pregnancy, chronic disease, immunosuppression (WHO).</p></div>
<div><h4>Treat</h4><p>Oseltamivir 75 mg twice daily × 5 days (CDC).</p></div>
<div><h4>Test</h4><p>RT-PCR or rapid molecular; rapid antigen misses cases (Merck).</p></div>
<div><h4>Prevent</h4><p>Yearly vaccine for high-risk groups (Bhutan EPI; WHO).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's EPI programme gives seasonal influenza vaccine each season to pregnant women, health workers, people with chronic heart, lung, liver or kidney disease, cancer, active TB, diabetes on treatment or HIV, people 65 and over and children 6–23 months (children under 9: two doses 4 weeks apart in their first season). Oseltamivir is not on the NEML 2025 — supply for severe cases is through the programme or referral hospitals. No STG section.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Virus", "Influenza A (H1N1, H3N2) and B; A causes > 70% in a typical season (Merck; WHO)"],
["Spread", "Droplets and contact"],
["Incubation", "About 2 days (1–4) (WHO)"],
["Season", "Tropics: year-round, irregular outbreaks; temperate: winter (WHO)"],
["Burden", "3–5 million severe cases a year (WHO)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Influenza", [F.s("Virus infects airway lining"), F.a, F.e("Fever, aches, cough 3–7 days"), F.a, F.b([["Most", F.ok("Recover in 1–2 weeks")], ["Some", F.e("Viral or bacterial pneumonia, ARDS")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "WHO", "CDC", "Merck", "This guide"], [
["When to start", "As soon as possible", "Ideally ≤ 48 h; still benefit later if hospitalised", "Within 1–2 days", "Start at once for high-risk/severe at any time"],
["Under-5 risk", "Children under 5", "—", "Under 2 particularly", "Under 5, especially under 2"],
["Bhutan vaccine group", "6 months–5 years", "—", "All eligible", "Bhutan EPI: 6–23 months"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Typical", "Sudden fever, chills, prostration, dry cough, headache, aches, sore throat, runny nose (WHO; Merck)"],
["Course", "Acute symptoms 3–7 days; cough and malaise can last > 2 weeks (Merck)"],
["Pneumonia", "Worsening cough, bloody sputum, breathlessness, crackles (Merck)"],
["Bacterial superinfection", "Fever and cough return after initial improvement (Merck)"],
["Children", "Febrile seizures (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["COVID-19", "Test both"],
["Common cold", "Milder, no prostration"],
["Dengue, scrub typhus, malaria", "Fever with aches — test in endemic season"],
["Bacterial pneumonia", "Focal signs, X-ray"],
["Meningitis", "Neck stiffness, drowsiness"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["RT-PCR (nasopharyngeal)", "Very sensitive; for inpatients (Merck)"],
["Rapid molecular test", "Preferred over antigen tests for outpatients (Merck)"],
["Rapid antigen test", "Specific but low-to-moderate sensitivity — negative does not exclude (Merck)"],
["Chest X-ray, oxygen saturation", "If breathless"],
["Who to test", "All admitted with suspected flu (Merck)"]])}
` },

{ id: "staging", title: "Oseltamivir dose and who to treat", html: `
<p>Enter age, weight and kidney function, and tick risk features; the tool says whether antivirals are recommended (CDC) and gives the CDC oseltamivir dose for treatment or prophylaxis.</p>
<div class="calc" data-calc="fluplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Treat as soon as possible</b>: hospitalised, severe/complicated/progressive illness, and higher-risk people — without waiting for test results (CDC).${r(4)}</li>
<li>Healthy outpatients: may treat if within 2 days of onset (CDC).</li>
<li>Oseltamivir 5 days; preferred in pregnancy at the same dose (CDC).</li>
<li>Fever and pain: ${dr("paracetamol")}; <b>no aspirin under 18</b> (Reye syndrome — Merck).</li>
<li>Pneumonia or relapse of fever: cover bacteria including S. aureus (CDC).</li>
<li>Isolation, mask, hand hygiene; vaccinate high-risk groups each season.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (CDC)", "Notes"], [
["Oseltamivir", "Adult 75 mg twice daily × 5 days; child ≥ 1 y by weight (≤ 15 kg 30 mg, > 15–23 kg 45 mg, > 23–40 kg 60 mg, > 40 kg 75 mg) twice daily; &lt; 1 y 3 mg/kg twice daily", "Not on NEML; renal adjustment"],
["Zanamivir", "10 mg inhaled twice daily × 5 days (≥ 7 y)", "Not in asthma/COPD"],
["Baloxavir", "Single dose ≥ 5 y: &lt; 20 kg 2 mg/kg; 20–&lt; 80 kg 40 mg; ≥ 80 kg 80 mg", "Not in pregnancy/breastfeeding"],
["Peramivir", "12 mg/kg IV once (max 600 mg), ≥ 6 months", "If oral not possible (Merck)"],
[dr("paracetamol"), "Weight-based", "Avoid aspirin &lt; 18 y"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "High risk (WHO); oseltamivir preferred (CDC); vaccine in Bhutan EPI"],
["Infants", "3 mg/kg twice daily under 1 year (CDC)"],
["Older adults", "Highest death risk; vaccinate"],
["Immunosuppressed", "No baloxavir monotherapy (CDC)"],
["Health workers", "Vaccinate each season (Bhutan EPI; WHO)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Pregnant woman, flu symptoms day 3", "Oseltamivir 75 mg twice daily now (CDC)"],
["Admitted elderly man, day 5 of illness", "Treat — benefit even after 48 h in hospitalised (CDC)"],
["Rapid antigen negative, typical illness in outbreak", "Does not exclude flu (Merck); treat if high risk"],
["Fever returns on day 6 with productive cough", "Secondary bacterial pneumonia — X-ray, antibiotics"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note (Merck)"], [
["Viral pneumonia, ARDS", "Severe cases"],
["Secondary bacterial pneumonia", "S. pneumoniae, S. aureus (CDC)"],
["Exacerbation of asthma/COPD", "Merck"],
["Myocarditis, encephalitis, myositis", "Infrequent"],
["Reye syndrome", "Aspirin in children"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review if breathlessness, chest pain, confusion or fever returns. Offer vaccine next season to high-risk patients.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Influenza A virus", src: "images/influenza-tem.jpg", mod: "Negative-stain transmission electron micrograph", ctx: "Virus particles", loc: "—", find: "A cluster of rounded virus particles with a fuzzy outer surface", interp: "The surface spikes (haemagglutinin and neuraminidase) change each year — the reason for a new vaccine every season (WHO)", by: "CDC Public Health Image Library (PHIL 1838)", page: "https://commons.wikimedia.org/wiki/File:Influenza_A_virus_-_negative_stain_image_TEM.JPG", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + cough/aches in flu season", [F.d("Severe, hospitalised or high risk?"), F.a, F.b([["Yes", F.e("Oseltamivir now; test; oxygen if needed")], ["No", F.d("Within 2 days?")]]), F.a, F.b([["Yes", F.e("Consider oseltamivir")], ["No", F.ok("Symptomatic care")]]), F.a, F.e("Return if breathless or fever returns")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for test before oseltamivir", "Delay in sick patients", "Treat empirically (CDC)"],
["Withholding after 48 h in admitted", "Benefit lost", "Treat"],
["Aspirin for a febrile child", "Reye syndrome", "Paracetamol"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Incubation period of influenza?", "About 2 days, range 1–4 (WHO).")}
${qa("Intern/MO", "Adult oseltamivir dose?", "75 mg twice daily for 5 days (CDC).")}
${qa("Specialist", "Antiviral of choice in pregnancy?", "Oral oseltamivir, same dose (CDC).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. National EPI manual — seasonal influenza vaccination (high-risk groups). National Essential Medicines List 2025.</li>
<li id="ref-2">World Health Organization. Influenza (seasonal) — fact sheet. 28 Feb 2025. <a href="https://www.who.int/news-room/fact-sheets/detail/influenza-(seasonal)" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-3">Merck Manual Professional. Influenza. Jul 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/respiratory-viruses/influenza" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Centers for Disease Control and Prevention. Influenza antiviral medications: summary for clinicians. Mar 2026. <a href="https://www.cdc.gov/flu/hcp/antivirals/summary-clinicians.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan EPI / NEML", "<span class='pass'>Read</span>", "Via immunisation page; no STG section"],
["WHO", "<span class='pass'>Read directly</span>", "Feb 2025"],
["Merck", "<span class='pass'>Read directly</span>", "2026"],
["Antiviral doses", "<span class='unv'>1 source</span>", "CDC (WHO/Merck give no doses)"],
["Calculator", "<span class='pass'>Tested</span>", "fluplan"]], "qc")}` }
]
});
