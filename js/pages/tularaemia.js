/* Tularaemia (rabbit fever, deer-fly fever) — Francisella tularensis. NEW disease (batch N-97, finished 13 Dec 2026).
   Related: plague, brucellosis, cat-scratch-disease, lymphnode-adult, anthrax, pneumonia-adult, fever-approach.
   Sources read: Bhutan STG 2024 (_work/stg-full.txt) — no tularaemia section (grep 0). Merck Manual Professional, Tularemia
   (Vazquez-Pertejo; full review Jun 2024, last updated Oct 2026: transmission by ticks/deer flies, contact with rabbits/hares/rodents,
   ingestion, inhalation; no person-to-person spread; type A North America, type B Northern Hemisphere; onset 1–10 (usually 2–4) days;
   forms table ulceroglandular most common, typhoidal, oculoglandular, glandular, pneumonic, oropharyngeal, septicaemic; pneumonia in
   10–15% of ulceroglandular and ~50% of typhoidal; tube agglutination 4-fold rise or single titre > 1:160; warn lab, BSL-3; treatment
   streptomycin 10 mg/kg IM q12h (adult, max 2 g/day), 15–20 mg/kg q12h (child), gentamicin 1.7 mg/kg q8h adult / 2.5 mg/kg q12h child,
   ciprofloxacin 500 mg q12h 10–14 d, doxycycline 100 mg q12h 14–21 d (mild–moderate), chloramphenicol for meningitis only; meningitis
   regimens; relapse and node suppuration possible; mortality ~6% untreated ulceroglandular, up to 50% untreated severe forms; PEP 14 d
   doxycycline or ciprofloxacin; no vaccine licensed). Di Spirito M et al. Biomedicines 2026 (PMC13024352: subspecies holarctica in
   Eurasia; 35 countries, most cases USA, Turkey, Sweden, Finland, Japan; waterborne oropharyngeal outbreaks in Turkey and Bulgaria;
   incubation 3–5 days, up to 2–3 weeks; case definitions; PCR fopA/tul4; MALDI-TOF unreliable; gentamicin 5 mg/kg/day in 2 doses,
   streptomycin 2 g/day, ciprofloxacin 800–1000 mg/day, doxycycline ≥ 15 days; children gentamicin 5–6 mg/kg/day, streptomycin 15 mg/kg
   bd, ciprofloxacin 15 mg/kg bd max 1 g/day; PEP within 24 h for 14 days). Image: CDC tularaemia skin lesion (public domain). */
registerPage({
id: "tularaemia",
title: "Tularaemia (rabbit fever)",
subtitle: "A zoonotic infection with Francisella tularensis caught from ticks and biting flies, handling rabbits, hares and rodents, contaminated water or dust. It usually causes fever with an ulcer at the inoculation site and large, painful regional lymph nodes; pneumonic and typhoidal forms are severe. Treatment is gentamicin or streptomycin for severe disease and ciprofloxacin or doxycycline for mild disease. Warn the laboratory — it is a major laboratory-acquired infection.",
age: "All ages", specs: ["id", "medicine", "paeds"],
keywords: ["tularaemia", "tularemia", "rabbit fever", "deer fly fever", "Francisella tularensis", "holarctica", "ulceroglandular", "oculoglandular", "oropharyngeal tularaemia", "typhoidal tularaemia", "pneumonic tularaemia", "lymphadenitis", "zoonosis", "bioterrorism", "gentamicin", "streptomycin"],
related: ["plague","brucellosis","cat-scratch-disease","lymphnode-adult","anthrax","pneumonia-adult","fever-approach"],
updated: "13 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden fever with an ulcer on the hand and big tender nodes in the armpit or elbow after skinning a hare or a tick bite = ulceroglandular tularaemia, the commonest form (Merck).${r(1)} Severe forms get an aminoglycoside (gentamicin or streptomycin); mild forms get oral ciprofloxacin or doxycycline (Merck; Di Spirito 2026).${r(1, 2)}</p>
<div class="glance">
<div><h4>Catch</h4><p>Ticks, flies, rabbits/hares/rodents, water, dust.</p></div>
<div><h4>Incubation</h4><p>1–10 days (usually 2–4).</p></div>
<div><h4>Commonest</h4><p>Ulcer + regional lymphadenitis.</p></div>
<div><h4>Test</h4><p>Paired serology, PCR; culture only in BSL-3.</p></div>
<div><h4>Severe</h4><p>Gentamicin or streptomycin 7–10 days.</p></div>
<div><h4>Mild</h4><p>Ciprofloxacin or doxycycline orally.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No tularaemia section in the Bhutan STG 2024 ${r(3)}. The disease occurs across the Northern Hemisphere — the Eurasian subspecies (holarctica) is reported from Japan, China, Turkey and Central Asia (Di Spirito 2026) ${r(2)} — but no cases are recorded from Bhutan or India. A fever with an ulcer and nodes in Bhutan is far more likely to be scrub typhus (eschar), cutaneous anthrax, plague-like illness, cat-scratch disease or pyogenic adenitis. Think of tularaemia in travellers, hunters and laboratory staff ${LB.loc()}. Gentamicin, ciprofloxacin and doxycycline are on the NEML; streptomycin is reserved for TB programmes.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Organism", "Francisella tularensis — small Gram-negative coccobacillus; extremely infectious (10–50 organisms)"],
["Subspecies", "Type A (tularensis) — North America, more virulent; type B (holarctica) — whole Northern Hemisphere, milder (Merck; Di Spirito 2026)"],
["Reservoirs", "Rabbits, hares, voles, muskrats, beavers and other rodents; ticks; contaminated water and mud (Merck; Di Spirito 2026)"],
["Spread", "Tick and deer-fly bites; skinning or handling animals; drinking contaminated water; inhaling dust (farming, lawn mowing); laboratory exposure"],
["Person to person", "Does not occur (Merck)"],
["Where", "Reported from 35 countries; most cases USA, Turkey, Sweden, Finland and Japan (Di Spirito 2026)"],
["Bioterrorism", "Category A agent — aerosol release would cause pneumonic and typhoidal disease (Di Spirito 2026)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Francisella tularensis infection", [F.s("Entry: skin break, conjunctiva, mouth, lungs"), F.a, F.e("Bacteria multiply inside macrophages"), F.a, F.e("Spread to regional lymph nodes → necrotic granulomas, suppuration"), F.a, F.b([["Localised", F.e("Ulcer + nodes (ulceroglandular, oculoglandular, oropharyngeal)")], ["Systemic", F.e("Bacteraemia → liver, spleen, lungs (typhoidal, pneumonic, septic)")]])])}
<p>Necrotic foci 1 mm to 8 cm across form in nodes, spleen, liver, kidneys and lungs (Merck) ${r(1)}. Pneumonia develops in 10–15% of ulceroglandular and about half of typhoidal cases (Merck).</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck (2024–2026)", "Di Spirito 2026 review", "This guide"], [
["Adult gentamicin", "1.7 mg/kg every 8 h, 7–10 days", "5 mg/kg/day in 2 doses (every 12 h)", "Either; check kidney function and levels"],
["Adult streptomycin", "10 mg/kg IM every 12 h (max 2 g/day)", "2 g/day in 2 doses, ≥ 10 days", "Use gentamicin (NEML) unless streptomycin is at hand"],
["Doxycycline duration", "14–21 days", "At least 15 days (bacteriostatic)", "14–21 days"],
["Ciprofloxacin dose", "500 mg every 12 h, 10–14 days", "800–1000 mg/day in 2 doses", "500 mg every 12 h; 750 mg every 12 h if heavier/severe " + LB.exp()],
["Oral drugs for severe disease", "Only in mass casualty settings", "Preferred in less severe forms and mass casualties", "IV aminoglycoside for severe disease"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Onset is sudden, 1–10 (usually 2–4) days after exposure: fever 39.5–40 °C, chills, headache, nausea, vomiting, severe prostration and drenching sweats (Merck) ${r(1)}. A papule appears at the inoculation site within 24–48 h, ulcerates and the regional nodes swell and may suppurate.</p>
${tbl(["Form", "Frequency (Merck)", "Features"], [
["Ulceroglandular", "Most common", "Ulcer on finger or hand (or tick-bite site) + tender regional nodes"],
["Typhoidal", "Common", "Fever, prostration, no localising lesion; pneumonia in ~50%"],
["Oculoglandular", "Uncommon", "Painful conjunctivitis + preauricular/cervical nodes (rubbing eye with contaminated finger)"],
["Glandular", "Rare", "Nodes without an ulcer"],
["Pneumonic", "Uncommon", "Inhaled or blood-borne; infiltrates, asymmetric hilar nodes, bloody effusion"],
["Oropharyngeal", "Rare (common in waterborne outbreaks — Turkey, Bulgaria)", "Sore throat, tonsillar ulcers, large cervical nodes after contaminated water/food (Di Spirito 2026)"],
["Septicaemic", "Rare", "Severe systemic illness; shock"]])}
<p>Splenomegaly may occur; a relative bradycardia is described (Merck).</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Scrub typhus", "Painless eschar, fever, nodes — responds to doxycycline (Bhutan STG); see scrub-adult"],
["Plague (bubonic)", "Very tender bubo, rodent/flea exposure; gentamicin/doxycycline also treat it; see plague"],
["Cutaneous anthrax", "Painless black eschar with oedema; animal products; see anthrax"],
["Cat-scratch disease", "Cat scratch, papule, node; see cat-scratch-disease"],
["Pyogenic (staph/strep) adenitis", "Local infected wound; pus"],
["TB lymphadenitis", "Slow, matted nodes, sinus"],
["Sporotrichosis, Nocardia", "Nodular lymphangitic spread"],
["Pharyngitis / diphtheria / EBV (oropharyngeal form)", "Membrane, monospot"],
["Typhoid, brucellosis (typhoidal form)", "Culture, serology; see brucellosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use", "Source"], [
["Tell the laboratory first", "Organism infects lab staff — handle in biosafety level 3; routine cultures often negative", "Merck"],
["Blood, ulcer, node aspirate, sputum culture", "Special media (cysteine-enriched agar); growth 2–4 days", "Merck; Di Spirito 2026"],
["PCR (ulcer swab, node aspirate)", "Rapid diagnosis; fopA/tul4 targets", "Merck; Di Spirito 2026"],
["Tube agglutination / microagglutination / ELISA", "4-fold rise between samples 1–2 weeks apart, or single tube titre > 1:160", "Merck; Di Spirito 2026"],
["CBC", "Leucocytosis or normal count with neutrophilia", "Merck"],
["Chest X-ray", "Infiltrates, hilar nodes, effusion (pneumonic/typhoidal)", "Merck"],
["MALDI-TOF identification", "Unreliable with standard databases", "Di Spirito 2026"]])}
<p>In Bhutan, samples go through the Royal Centre for Disease Control for referral; meanwhile tests for scrub typhus, malaria, plague-like illness and blood cultures continue locally ${LB.loc()}.</p>
` },

{ id: "staging", title: "Regimen tool", html: `
<p>Choose adult or child, the form/severity and weight; the tool gives the aminoglycoside or oral regimen and post-exposure prophylaxis (Merck; Di Spirito 2026).</p>
<div class="calc" data-calc="tularcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Moderate–severe (typhoidal, pneumonic, septicaemic, very ill):</b> admit; ${dr("gentamicin")} 1.7 mg/kg IV/IM every 8 h (or 5 mg/kg/day in 2 doses) for 7–10 days, or streptomycin 10 mg/kg IM every 12 h (max 2 g/day) (Merck; Di Spirito 2026).${r(1, 2)}</li>
<li><b>Mild–moderate (ulceroglandular, glandular):</b> ${dr("ciprofloxacin")} 500 mg orally every 12 h for 10–14 days, or ${dr("doxycycline")} 100 mg every 12 h for 14–21 days (Merck).</li>
<li><b>Meningitis:</b> aminoglycoside plus ciprofloxacin 400 mg IV every 8–12 h, or doxycycline 100 mg IV every 12 h, or chloramphenicol 15–25 mg/kg IV every 6 h (max 4 g/day), for 14–21 days (Merck).</li>
<li><b>Nodes:</b> suppuration can occur despite effective antibiotics — drain fluctuant nodes; this is not treatment failure (Merck).</li>
<li><b>Relapse:</b> occurs with all regimens, more after short or bacteriostatic courses — re-treat with an aminoglycoside (Merck).</li>
<li><b>Mass casualty:</b> oral doxycycline or ciprofloxacin for adults and children (Merck).</li>
<li>Standard precautions only — no isolation needed (no person-to-person spread) (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Adult", "Child", "Notes"], [
[dr("gentamicin"), "1.7 mg/kg every 8 h, 7–10 d (Merck) or 5 mg/kg/day ÷ 2 (Di Spirito)", "2.5 mg/kg every 12 h (Merck); 5–6 mg/kg/day ÷ 2–3 (Di Spirito)", "First line, NEML; levels and creatinine"],
["Streptomycin", "10 mg/kg IM every 12 h (max 2 g/day), 7–10 d", "15–20 mg/kg IM every 12 h (max 2 g/day)", "Classic drug; ototoxic; TB-programme stock"],
[dr("ciprofloxacin"), "500 mg every 12 h, 10–14 d", "15 mg/kg every 12 h (max 1 g/day) (Di Spirito)", "Mild–moderate disease; PEP"],
[dr("doxycycline"), "100 mg every 12 h, 14–21 d", "2.2 mg/kg every 12 h (max 200 mg/day)", "Bacteriostatic — more relapses; PEP"],
["Chloramphenicol", "15–25 mg/kg IV every 6 h (max 4 g/day)", "—", "Meningitis only (Merck)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Gentamicin first line for severe disease; ciprofloxacin for mild disease in holarctica areas (Di Spirito 2026); doxycycline short courses acceptable"],
["Pregnancy", "Gentamicin for severe disease; ciprofloxacin is the usual oral choice in published guidance — fetal ototoxicity of aminoglycosides weighed against maternal risk " + LB.exp()],
["Kidney disease / elderly", "Aminoglycoside dosing by level; prefer ciprofloxacin when disease is mild"],
["Laboratory staff exposed", "Doxycycline or ciprofloxacin twice daily for 14 days, started within 24 h (Merck; Di Spirito 2026)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Hunter, fever, hand ulcer, painful axillary node", "Ulceroglandular: oral ciprofloxacin; aspirate node for PCR; warn lab"],
["Fever and cough 3 weeks after returning from rural Turkey; neck nodes; drank spring water", "Oropharyngeal ± pneumonic: serology/PCR; gentamicin if unwell"],
["Lab worker broke a culture plate", "Post-exposure doxycycline or ciprofloxacin 14 days"],
["Node keeps enlarging on day 10 of ciprofloxacin, fever gone", "Suppuration — drain; antibiotics are working"],
["Relapse after doxycycline", "Gentamicin course"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Node suppuration and draining sinuses", "Merck"],
["Pneumonia, lung abscess, bloody pleural effusion", "Merck"],
["Sepsis, rhabdomyolysis, kidney failure", "Merck"],
["Meningitis, pericarditis (rare)", "Merck"],
["Relapse after inadequate treatment", "Merck"],
["Death: ~6% untreated ulceroglandular; up to 50% untreated typhoidal/pneumonic/septic; almost nil treated", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review at the end of treatment and 2–4 weeks later for relapse or node suppuration (Merck) ${r(1)}.</li>
<li>Convalescent serum 1–2 weeks after the first to confirm by 4-fold rise (Di Spirito 2026) ${r(2)}.</li>
<li>Aminoglycoside courses: creatinine and hearing check ${LB.exp()}.</li>
<li>Notify the Royal Centre for Disease Control (rare agent, potential bioterrorism) ${LB.loc()}.</li>
</ul>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Ulceroglandular tularaemia — ulcer on the hand", src: "images/tularaemia-lesion.jpg", mod: "Clinical photograph", ctx: "Ulceroglandular tularaemia", loc: "Dorsum of the right hand", find: "Skin ulcer at the inoculation site", interp: "The papule appears within 24–48 h, becomes pustular and ulcerates; regional nodes swell and may suppurate (Merck)", by: "CDC Public Health Image Library (PHIL 2037)", page: "https://commons.wikimedia.org/wiki/File:Tularemia_lesion.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + ulcer/conjunctivitis/throat + large nodes, animal/tick/water exposure", [F.e("Warn lab; blood culture, ulcer/node PCR, serology"), F.a, F.d("How ill?"), F.a, F.b([["Mild–moderate", F.e("Ciprofloxacin 10–14 d or doxycycline 14–21 d")], ["Severe / pneumonic / septic", F.e("Gentamicin (or streptomycin) 7–10 d")]]), F.a, F.e("Drain suppurating nodes; review for relapse")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not warning the laboratory", "Lab-acquired infection (Merck)", "Write 'suspected tularaemia' on the request"],
["Treating with beta-lactams", "F. tularensis is not covered", "Aminoglycoside, quinolone or tetracycline"],
["Short doxycycline course", "Relapse (bacteriostatic)", "14–21 days"],
["Calling suppuration a failure", "Unneeded drug switches", "Drain and continue"],
["Isolating the patient", "No person-to-person spread", "Standard precautions"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common form of tularaemia?", "Ulceroglandular — ulcer at the inoculation site with regional lymphadenitis (Merck).")}
${qa("Student", "Does it spread between people?", "No (Merck).")}
${qa("Intern/MO", "Drug of choice for severe disease?", "Streptomycin or gentamicin for 7–10 days (Merck).")}
${qa("Intern/MO", "Serological diagnosis?", "4-fold rise in agglutination titre or a single titre > 1:160 (Merck).")}
${qa("Specialist", "Post-exposure prophylaxis after a laboratory accident?", "Doxycycline 100 mg or ciprofloxacin 500 mg twice daily for 14 days, within 24 h (Merck; Di Spirito 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Vazquez-Pertejo MT. Tularemia. Merck Manual Professional Version. Full review Jun 2024; last updated Oct 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/gram-negative-bacilli/tularemia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Di Spirito M, Pascolini C, Salemi S, et al. Tularemia: historical perspectives and current challenges of a re-emerging zoonosis. Biomedicines 2026. <a href="https://europepmc.org/article/PMC/PMC13024352" target="_blank" rel="noopener">PMC13024352</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025 (no tularaemia section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "Not covered"],
["Merck (Oct 2026), Di Spirito 2026", "<span class='pass'>Read directly</span>", "Doses agree in substance; differences shown in 'Where guidance differs'"],
["Pregnancy, follow-up hearing check", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "tularplan"]], "qc")}` }
]
});
