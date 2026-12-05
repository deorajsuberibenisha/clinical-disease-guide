/* Antimicrobial resistance and antibiotic stewardship (WHO AWaRe) — practical prescribing page. NEW page (batch N-22, 4 Dec 2026).
   Sources read 4 Dec 2026: WHO 'AWaRe classification of antibiotics for evaluation and monitoring of use, 2023' (WHO/MHP/HPS/EML/2023.04, 26 Jul 2023:
   classification updated every 2 years; GPW13 2019–2023 country target ≥60% of total antibiotic consumption from Access group); WHO 'The WHO AWaRe antibiotic
   book' (9 Dec 2022, ISBN 978-92-4-006238-2; >30 common infections; being updated); WHO Antibiotics Portal aware.essentialmeds.org (group definitions:
   Access — narrow-spectrum, lower resistance potential, first/second-choice empiric, nearly all primary-care oral antibiotics; Watch — broader spectrum,
   higher resistance potential, stewardship priority; Reserve — last resort for MDR infections, closely monitored; 'Not recommended' fixed-dose combinations;
   ear infections and sore throat usually need no antibiotic) and its /list page (groups for 25 named antibiotics read: Access amoxicillin, co-amoxiclav,
   ampicillin, benzylpenicillin, cefalexin, cloxacillin, doxycycline, metronidazole, gentamicin, nitrofurantoin, co-trimoxazole, clindamycin; Watch
   ceftriaxone, cefixime, cefotaxime, cefuroxime, ciprofloxacin, azithromycin, clarithromycin, piperacillin–tazobactam, meropenem, vancomycin; Reserve
   linezolid, colistin) — fetched via web-fetch agent, verbatim group labels.
   Merck Manual Professional 'Overview of antibacterial medications' (last updated Sept 2026: antibiotic use for viral illness/undifferentiated fever
   inappropriate — harms, microbiota disruption, resistance; AMR associated with ~5 million deaths in 2019; narrowest spectrum, shortest duration; narrow
   to culture results).
   Bhutan STG 2024 / NEML 2025: no stewardship section found (grep 'AWaRe', 'stewardship'); NEML restricts some agents by level (e.g. linezolid MDR-TB only,
   meropenem/pip-tazo not found). AWaRe book disease-specific durations NOT read — the duration table below is marked LB.exp. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "amr-stewardship",
title: "Antimicrobial Resistance and Antibiotic Stewardship (AWaRe)",
subtitle: "No antibiotic for colds, most sore throats and viral fever; when one is needed, choose an Access drug, the narrowest that works, for the shortest course — save Watch and Reserve drugs",
age: "All ages", specs: ["id", "medicine", "paeds", "ph"],
keywords: ["antimicrobial resistance", "AMR", "antibiotic resistance", "antibiotic stewardship", "AWaRe", "Access Watch Reserve", "rational antibiotic use", "WHO AWaRe antibiotic book", "MRSA", "ESBL", "carbapenem resistance", "superbug", "antibiotic duration", "de-escalation", "culture-directed therapy"],
related: ["urti-adult", "urti-child", "otitis-child", "pneumonia-adult", "pneumonia-child", "uti-adult", "ge-adult", "ge-child", "sepsis-adult", "fever-approach", "ssti-adult", "immunisation-schedule"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Antimicrobial-resistant infections were linked to about 5 million deaths worldwide in 2019, and misuse of antibiotics drives resistance ${r(4)}. The WHO AWaRe system groups antibiotics into <b>Access</b>, <b>Watch</b> and <b>Reserve</b>; at least 60% of all antibiotics used in a country should be Access drugs ${r(1)} ${r(3)}.</p>
<div class="glance">
<div><h4>No antibiotic</h4><p>Colds, most sore throats and ear infections, viral fever, most acute diarrhoea ${r(3)} ${r(4)}.</p></div>
<div><h4>Access first</h4><p>Amoxicillin, co-amoxiclav, cefalexin, cloxacillin, doxycycline, metronidazole, gentamicin, nitrofurantoin, co-trimoxazole ${r(3)}.</p></div>
<div><h4>Watch carefully</h4><p>Ceftriaxone, cefixime, ciprofloxacin, azithromycin, meropenem, vancomycin ${r(3)}.</p></div>
<div><h4>Reserve</h4><p>Linezolid, colistin — only for proven/suspected multidrug-resistant infection ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No stewardship section was found in the STG 2024 or NEML 2025; the NEML limits some drugs by facility level (e.g. linezolid for MDR-TB only) ${r(5)}. Self-medication with ciprofloxacin, azithromycin and cefixime bought privately is common — ask about it ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "AWaRe groups", html: `
${tbl(["Group", "Meaning " + r(2), "Examples " + r(3)], [
["Access", "Narrow spectrum, lower resistance potential; first/second-choice empiric treatment; nearly all oral primary-care antibiotics", "Amoxicillin, amoxicillin–clavulanate, ampicillin, benzylpenicillin, cefalexin, cloxacillin, doxycycline, metronidazole, gentamicin, nitrofurantoin, co-trimoxazole, clindamycin"],
["Watch", "Broader spectrum, higher resistance potential; stewardship priority; mainly hospital use", "Ceftriaxone, cefotaxime, cefixime, cefuroxime, ciprofloxacin, azithromycin, clarithromycin, piperacillin–tazobactam, meropenem, vancomycin"],
["Reserve", "Last resort for multidrug-resistant bacteria; closely monitored", "Linezolid, colistin"],
["Not recommended", "Mostly fixed-dose antibiotic combinations not on the EML", "—"]
])}
<p>The groups reflect resistance impact, not strength: Access drugs are not weaker ${r(2)}.</p>
` },

{ id: "patho", title: "How resistance spreads", html: `${F.chart("Resistance", [F.s("Every antibiotic course kills susceptible bacteria in gut, skin, throat"), F.a, F.s("Resistant strains survive and multiply"), F.a, F.s("Spread by hands, food, water, hospitals, animals"), F.a, F.e("Infections need Watch/Reserve drugs → those also fail")])} <p>${r(4)} ${LB.exp("MECHANISM SUMMARY")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Access target", "WHO GPW13: ≥60% of consumption Access " + r(1) + "; newer targets " + LB.exp("NOT READ")],
["Course length", "Shortest effective course; many infections now 3–7 days " + r(4) + " " + LB.exp("DISEASE DURATIONS NOT READ IN AWaRe BOOK")],
["Ear infection and sore throat", "Usually no antibiotic; analgesia first " + r(2) + "; Bhutan STG uses antibiotics for streptococcal tonsillitis features " + LB.exp("SEE URTI PAGES")]
])}
` },

{ id: "presentation", title: "Prescribing checklist", html: `
<ol>
<li>Is this a bacterial infection? Viral illness and undifferentiated fever usually need no antibiotic ${r(4)}.</li>
<li>Take cultures (blood, urine, pus) <b>before</b> starting, when possible ${r(4)} ${LB.exp("TIMING")}.</li>
<li>Choose an Access antibiotic unless guidelines say otherwise ${r(2)}.</li>
<li>Use the right dose (weight in children) and the shortest effective duration; write a stop date ${r(4)}.</li>
<li>Review at 48–72 h: switch IV to oral, narrow to culture, or stop ${r(4)} ${LB.exp("48–72 H REVIEW")}.</li>
</ol>
<h3>The typical patient</h3>
<p>A 24-year-old with 2 days of runny nose, sore throat and cough asks for "a strong antibiotic" — he has azithromycin at home. → Viral URTI: explain no antibiotic is needed, symptom relief, return if worse; azithromycin is a Watch drug ${r(2)} ${r(3)} ${P("urti-adult", "URTI")}.</p>
` },

{ id: "ddx", title: "Common misuse", html: `
${tbl(["Situation", "Better choice"], [
["Cold, cough, viral sore throat", "No antibiotic " + r(2) + " " + P("urti-child", "URTI (child)")],
["Watery diarrhoea", "ORS and zinc; antibiotic only for dysentery/cholera " + P("ge-child", "Diarrhoea")],
["Cefixime or ciprofloxacin first-line for simple cystitis", "Access: nitrofurantoin or co-trimoxazole per local pattern " + r(3) + " " + P("uti-adult", "UTI")],
["Ceftriaxone 'to be safe' for every fever", "Find the focus; test malaria/dengue/scrub; reserve for sepsis " + P("fever-approach", "Fever")],
["Meropenem continued after culture shows sensitive organism", "De-escalate to the narrowest active drug " + r(4)]
])}
` },

{ id: "invest", title: "Tests that guide antibiotics", html: `
<ul>
<li>Cultures with sensitivity before antibiotics in sepsis, UTI with complications, meningitis, deep abscess ${r(4)} ${LB.exp("LIST")}.</li>
<li>Rapid tests that avoid antibiotics: malaria RDT, dengue NS1, CRP where available ${LB.exp("NOT IN SOURCE")}.</li>
<li>Know your hospital's antibiogram ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
` },

{ id: "staging", title: "AWaRe check", html: `<div class="calc" data-calc="awarecheck"></div>` },

{ id: "manage", title: "Stewardship in practice", html: `
<h3>Prescriber ${r(4)}</h3>
<ul>
<li>Narrowest spectrum that controls the infection; shortest duration; narrow to culture results.</li>
<li>Do not give antibiotics for viral illness or undifferentiated fever without a reason.</li>
<li>Delayed ("back-up") prescription with clear return advice where appropriate ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
<h3>Hospital ${r(1)}</h3>
<ul>
<li>Track antibiotic use by AWaRe group; aim for ≥60% Access.</li>
<li>Restrict Reserve drugs (approval needed); audit Watch use ${LB.exp("RESTRICTION MECHANISM")}.</li>
<li>Infection prevention: hand hygiene, catheter and line care, isolation of resistant organisms ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
<h3>Community</h3>
<ul><li>Vaccination (pneumococcal, Hib, typhoid, measles) prevents infections and antibiotic use ${LB.exp("NOT IN SOURCE")} ${P("immunisation-schedule", "Immunisation")}; no antibiotics without prescription; finish/stop as directed.</li></ul>
` },

{ id: "drugs", title: "Medicines by AWaRe group", html: `
${tbl(["Antibiotic", "AWaRe " + r(3)], [
[dr("amoxicillin"), "Access"], [dr("coamoxiclav"), "Access"], [dr("cefalexin"), "Access"], [dr("cloxacillin"), "Access"], [dr("doxycycline"), "Access"], [dr("metronidazole"), "Access"], [dr("gentamicin"), "Access"], [dr("benzylpenicillin"), "Access"],
[dr("ceftriaxone"), "Watch"], [dr("cefixime"), "Watch"], [dr("cefotaxime"), "Watch"], [dr("cefuroxime"), "Watch"], [dr("ciprofloxacin"), "Watch"], ["Azithromycin", "Watch"], [dr("piptazo"), "Watch"], [dr("meropenem"), "Watch"], [dr("vancomycin"), "Watch"],
["Linezolid", "Reserve"], ["Colistin", "Reserve"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> most fevers and coughs are viral; IMNCI classifies who needs antibiotics ${P("pneumonia-child", "Pneumonia (child)")} ${LB.exp("SEE IMNCI PAGES")}.</li>
<li><b>Newborns:</b> ampicillin + gentamicin (both Access) for possible serious bacterial infection ${r(3)} ${P("neosepsis-child", "Neonatal sepsis")}.</li>
<li><b>Pregnancy:</b> avoid doxycycline and fluoroquinolones ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>Older adults and catheters:</b> do not treat asymptomatic bacteriuria (except pregnancy) ${LB.exp("NOT IN SOURCE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Patient insists on antibiotics for a cold", "Explain harms (side effects, resistance), symptom care, safety-net " + r(4)],
["ESBL E. coli in urine of a well patient with catheter", "Colonisation — remove/change catheter; no antibiotic unless symptomatic " + LB.exp("NOT IN SOURCE")],
["Septic patient, no cultures possible", "Start empiric per sepsis page, review at 48–72 h " + P("sepsis-adult", "Sepsis")]
])}
` },

{ id: "complications", title: "Harms of unnecessary antibiotics", html: `<p>Adverse drug reactions, C. difficile and other diarrhoea, disrupted normal flora, resistant infections that need Watch/Reserve drugs, higher cost ${r(4)} ${LB.exp("C. DIFF NOT NAMED IN EXTRACT")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review every antibiotic prescription at 48–72 h in hospital; document indication and stop date ${LB.exp("NOT IN SOURCE")}.</li><li>Feed culture results back to the ward; update local guidance every 2 years with the WHO classification ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Antibiotic decision", [F.d("Likely bacterial?"), F.a, F.b([["No", F.s("No antibiotic; symptom care; safety-net")], ["Yes", F.s("Cultures first if serious")]]), F.a, F.s("Access drug per guideline; correct dose; stop date"), F.a, F.d("48–72 h: culture/clinical response?"), F.a, F.b([["Better", F.s("IV→oral, narrow, complete short course")], ["Not better", F.s("Re-assess focus; Watch only if indicated")]]), F.a, F.e("Reserve only for proven MDR")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ceftriaxone for every admission", "Watch drug overuse", "Access first; review " + r(2)],
["No stop date", "Courses run on", "Write duration " + r(4)],
["Treating a culture, not the patient", "Colonisation treated", "Symptoms + signs " + LB.exp("NOT IN SOURCE")]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Name the three main AWaRe groups.", "Access, Watch, Reserve.")}
${qa("Intern/MO", "AWaRe group of ceftriaxone and of amoxicillin?", "Ceftriaxone Watch; amoxicillin Access.")}
${qa("Registrar", "WHO target for Access antibiotic use?", "At least 60% of total consumption (GPW13).")}
${qa("Specialist", "Two Reserve antibiotics?", "Linezolid and colistin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. AWaRe classification of antibiotics for evaluation and monitoring of use, 2023 (WHO/MHP/HPS/EML/2023.04). <a href="https://www.who.int/publications/i/item/WHO-MHP-HPS-EML-2023.04" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">WHO. The WHO AWaRe (Access, Watch, Reserve) antibiotic book. 2022. <a href="https://www.who.int/publications/i/item/9789240062382" target="_blank" rel="noopener">who.int</a>; WHO Antibiotics Portal <a href="https://aware.essentialmeds.org/" target="_blank" rel="noopener">aware.essentialmeds.org</a></li>
<li id="ref-3">WHO Antibiotics Portal. List of antibiotics (AWaRe groups). <a href="https://aware.essentialmeds.org/list" target="_blank" rel="noopener">aware.essentialmeds.org/list</a></li>
<li id="ref-4">Merck Manual Professional. Overview of antibacterial medications. Last updated Sept 2026.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["WHO AWaRe classification + portal list", "<span class='pass'>Read</span>", "Groups for 25 drugs"], ["Merck antibacterial overview", "<span class='pass'>Read</span>", "Sept 2026"], ["AWaRe book durations", "<span class='unv'>Not read</span>", "Marked"], ["Bhutan stewardship policy", "<span class='unv'>Not found</span>", "NEML only"]], "qc")}` }
]
});
})();
