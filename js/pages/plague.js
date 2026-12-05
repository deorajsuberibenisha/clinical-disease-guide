/* Plague (Yersinia pestis: bubonic, pneumonic, septicaemic) and other Yersinia infections — children and adults.
   NEW page (batch N-47, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Plague and Other Yersinia Infections (Bush, Vazquez-Pertejo; Full Review
   Jun 2024, updated Oct 2026): Y. pestis gram-negative short bacillus, bipolar "safety-pin" staining (Giemsa); historical pandemics; now
   sporadic/limited outbreaks; worldwide most cases since the 1990s in Africa (DRC, Madagascar), also Peru; US rural Southwest; mostly
   villages/agricultural areas; reservoir wild rodents (rats, mice, squirrels, prairie dogs); rat flea bite; contact with infected animal
   tissue/fluid; human-to-human by droplets in pneumonic plague (highly contagious); cats; laboratory exposure; bioterrorism; forms —
   bubonic (commonest; incubation 2–5 days, hours–12 days; abrupt fever 39.5–41 °C, chills, rapid thready pulse, hypotension; buboes after
   fever — femoral/inguinal > axillary > cervical; extremely tender, firm, oedematous, may suppurate in week 2; overlying skin smooth, red,
   often not warm; primary skin lesion at bite; restless, delirious, confused; hepatosplenomegaly; secondary pneumonic spread; untreated
   case fatality ~60%, deaths from septicaemia in 3–5 days), primary pneumonic (incubation 2–3 days; abrupt high fever, chills,
   tachycardia, chest pain, severe headache; cough within 24 h; sputum mucoid → blood-specked → pink/red foamy "raspberry syrup";
   tachypnoea, dyspnoea; no pleuritic pain; consolidation signs rare; CXR lobar pneumonia → dense consolidation and spread; untreated almost
   always fatal; risk high if treatment not within 24 h), secondary pneumonic (commoner than primary), septicaemic (with or without bubo;
   abdominal pain from mesenteric nodes, diarrhoea; DIC, limb gangrene, multiorgan failure; may kill before other signs), pestis minor
   (benign, endemic areas, settles within a week), pharyngeal and meningitic forms; diagnosis — rapid; stain and culture of bubo needle
   aspirate (surgical drainage may disseminate), blood and sputum cultures; immunofluorescence; serology titre > 1:16 or 4-fold rise; PCR
   diagnostic; prior vaccination does not exclude; warn the laboratory; notify authorities for pneumonic plague; CXR; WBC 10–20 × 10⁹/L
   with immature neutrophils; WHO guidelines on rapid diagnostic tests, fluoroquinolones, PPE; treatment within 24 h for septicaemic/
   pneumonic (normal renal function): streptomycin 1 g IV/IM twice daily or gentamicin 5 mg/kg IM/IV once daily (or 2 mg/kg load then
   1.7 mg/kg 8-hourly) for 10 days or until 3 days after defervescence; doxycycline 200 mg load then 100 mg 12-hourly for 14 days;
   ciprofloxacin, levofloxacin, moxifloxacin, chloramphenicol effective; chloramphenicol 25 mg/kg IV load then 12.5 mg/kg 6-hourly for
   meningitis/endophthalmitis; case fatality 66% pre-antibiotic vs 11% 1990–2010; routine isolation for bubonic, strict respiratory/droplet
   isolation for pneumonic; doxycycline acceptable for bubonic/pharyngeal; prevention — pneumonic plague contacts under surveillance,
   temperature 4-hourly for 6 days; prophylaxis 7 days doxycycline 100 mg 12-hourly or ciprofloxacin 500 mg 12-hourly (children TMP/SMX
   20 mg/kg SMX component 12-hourly; levofloxacin alternative); vaccines unavailable in US; rodent control, flea repellents; other
   Yersinia — Y. enterocolitica and Y. pseudotuberculosis from pork, unpasteurised milk, water; diarrhoea, mesenteric adenitis mimicking
   appendicitis; erythema nodosum, reactive arthritis; septicaemia fatal up to 50% in liver disease/iron overload; special stool culture;
   supportive for diarrhoea; septic — third-generation cephalosporins, fluoroquinolones, TMP/SMX.
   Bhutan STG 2024: no plague or Yersinia section (grep 6 Dec 2026). NEML 2025: streptomycin, gentamicin, doxycycline, ciprofloxacin,
   levofloxacin, cotrimoxazole, chloramphenicol listed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "plague",
title: "Plague (Yersinia pestis) and Other Yersinia Infections",
subtitle: "Sudden high fever with an exquisitely tender groin bubo, or a fulminant pneumonia with bloody foamy sputum after rodent or flea exposure — aspirate, culture, isolate, and give gentamicin or streptomycin within 24 hours",
age: "Child + adult", specs: ["id", "emerg", "medicine", "ph", "paeds"],
keywords: ["plague", "Yersinia pestis", "bubonic plague", "bubo", "pneumonic plague", "septicaemic plague", "black death", "pestis minor", "rat flea", "rodent-borne infection", "zoonosis", "bioterrorism", "streptomycin", "gentamicin plague", "doxycycline prophylaxis plague", "raspberry syrup sputum", "Yersinia enterocolitica", "Yersinia pseudotuberculosis", "mesenteric adenitis", "pseudoappendicitis"],
related: ["fever-approach", "sepsis-adult", "sepsis-child", "pneumonia-adult", "pneumonia-child", "lymphnode-adult", "anthrax", "leptospirosis", "scrub-adult", "brucellosis", "appendicitis-child", "reactive-arthritis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Bubonic</h4><p>2–5 days after a flea bite or rodent contact: abrupt fever 39.5–41 °C, chills, then a very tender firm oedematous node (groin/femoral commonest) — the bubo ${r(1)}.</p></div>
<div><h4>Pneumonic</h4><p>High fever, headache, chest pain, cough within 24 h, sputum turning pink-red and foamy; rapid spread on CXR; <b>spreads person to person</b> ${r(1)}.</p></div>
<div><h4>Diagnose</h4><p>Needle-aspirate the bubo (do not incise) for stain and culture; blood and sputum cultures; PCR; warn the lab and notify public health ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Within 24 h: ${dr("gentamicin")} 5 mg/kg once daily or streptomycin 1 g twice daily; or ${dr("doxycycline")}/fluoroquinolone. Contacts: 7 days prophylaxis ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on plague, and no recent cases are recorded in the sources read ${r(2)} ${LB.exp("PLAGUE BHUTAN SURVEILLANCE STATUS")}. Treat any suspected case as a notifiable public-health emergency: isolate, inform the district health officer and the national surveillance unit ${LB.loc()}. NEML 2025 lists streptomycin, ${dr("gentamicin")}, ${dr("doxycycline")}, ${dr("ciprofloxacin")}, ${dr("levofloxacin")}, ${dr("cotrimoxazole")} and chloramphenicol ${r(3)}. Other causes of fever with tender nodes and eschars in Bhutan — scrub typhus, anthrax, leptospirosis — are far commoner ${P("scrub-adult", "Scrub typhus")} ${P("anthrax", "Anthrax")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["Organism", "<i>Yersinia pestis</i>, gram-negative short bacillus; bipolar 'safety-pin' staining (Giemsa) " + r(1)],
["Reservoir", "Wild rodents (rats, mice, squirrels, prairie dogs); cats can carry infected fleas or develop pneumonic plague " + r(1)],
["Spread", "Rat flea bite; handling infected animal tissue/fluid; respiratory droplets from pneumonic cases; laboratory; bioterrorism " + r(1)],
["Where", "Since the 1990s mostly Africa (DR Congo, Madagascar) and Peru; rural villages and farming areas " + r(1)],
["Untreated mortality", "Bubonic ~60%; pneumonic almost 100% " + r(1)],
["Treated mortality", "66% before antibiotics → 11% with treatment (US data) " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Bacteria inoculated by a flea bite travel to the draining lymph nodes, which become intensely inflamed (bubo). Bloodstream spread causes septicaemic plague with DIC and peripheral gangrene (hence "Black Death"), and haematogenous seeding of the lungs gives secondary pneumonic plague. Inhaled droplets cause primary pneumonic plague directly — the form that spreads between people ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["First-line drug", "Streptomycin or gentamicin; doxycycline, ciprofloxacin, levofloxacin, moxifloxacin, chloramphenicol as alternatives; WHO guidance supports fluoroquinolones " + r(1)],
["Bubo drainage", "Needle aspiration for diagnosis; surgical drainage may disseminate infection " + r(1)],
["Isolation", "Routine for bubonic; strict respiratory/droplet for pneumonic " + r(1)],
["Vaccine", "Killed and live vaccines no longer available in the US; prior vaccination does not exclude plague " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Form", "Features"], [
["Bubonic (commonest)", "Incubation 2–5 days (hours–12 days); abrupt fever 39.5–41 °C, chills, rapid thready pulse, hypotension; bubo appears after fever — extremely tender, firm, surrounded by oedema, skin red and smooth but often not warm; may suppurate in week 2; papule/pustule/eschar at bite; confusion, delirium; hepatosplenomegaly " + r(1)],
["Primary pneumonic", "Incubation 2–3 days; abrupt fever, chills, tachycardia, chest pain, severe headache; cough within 24 h; sputum mucoid → blood-specked → pink/red foamy; dyspnoea; little pleuritic pain, few chest signs " + r(1)],
["Secondary pneumonic", "From a bubo or other focus — commoner than primary " + r(1)],
["Septicaemic", "With or without bubo; abdominal pain (mesenteric nodes), diarrhoea; DIC, gangrene of fingers/toes, multiorgan failure; can kill before other signs " + r(1)],
["Pestis minor", "Benign bubonic form in endemic areas; fever, node, headache settle within a week " + r(1)],
["Others", "Pharyngeal plague; plague meningitis " + r(1)]
])}
<h4>Other Yersinia (Y. enterocolitica, Y. pseudotuberculosis)</h4>
<ul>
<li>From undercooked pork, unpasteurised milk, contaminated water; diarrhoea, mesenteric adenitis mimicking appendicitis, pharyngitis; later erythema nodosum and reactive arthritis ${r(1)} ${P("appendicitis-child", "Appendicitis")} ${P("reactive-arthritis", "Reactive arthritis")}.</li>
<li>Septicaemia with up to 50% mortality in chronic liver disease or iron overload ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Scrub typhus", "Eschar, regional node, rash; doxycycline also covers " + LB.exp("SCRUB VS PLAGUE") + " " + P("scrub-adult", "Scrub typhus")],
["Cutaneous anthrax", "Painless black eschar with oedema " + LB.exp("ANTHRAX VS PLAGUE") + " " + P("anthrax", "Anthrax")],
["Bacterial lymphadenitis (staph/strep)", "Warm fluctuant node, less systemic toxicity " + LB.exp("LYMPHADENITIS VS BUBO") + " " + P("lymphnode-adult", "Lymph nodes")],
["Incarcerated inguinal hernia", "Bubo in the groin can mimic " + LB.exp("HERNIA VS BUBO")],
["Severe community-acquired pneumonia / sepsis", "No rodent/flea exposure; cultures " + P("pneumonia-adult", "Pneumonia") + " " + P("sepsis-adult", "Sepsis")],
["Leptospirosis", "Conjunctival suffusion, myalgia, jaundice, renal failure " + LB.exp("LEPTO VS PLAGUE") + " " + P("leptospirosis", "Leptospirosis")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Needle aspirate of the bubo</b> for Gram/Giemsa stain and culture (avoid surgical drainage) ${r(1)}.</li>
<li><b>Blood and sputum cultures</b> ${r(1)}.</li>
<li>Immunofluorescent staining; serology (titre &gt; 1:16 or 4-fold rise); <b>PCR</b> is diagnostic if available ${r(1)}.</li>
<li>CXR if any chest symptom — rapidly progressing pneumonia in pneumonic plague ${r(1)}.</li>
<li>WBC 10–20 × 10⁹/L with many immature neutrophils ${r(1)}.</li>
<li>Coagulation screen and renal function in septicaemic disease ${r(1)} ${LB.exp("PLAGUE SEPSIS WORKUP")}.</li>
<li><b>Tell the laboratory</b> before sending samples; <b>notify authorities</b> for pneumonic plague ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Plague treatment and prophylaxis calculator", html: `<div class="calc" data-calc="plagueplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Start antibiotics immediately (within 24 h for septicaemic/pneumonic), normal renal function</h4>
<ul>
<li>${dr("gentamicin")} 5 mg/kg IM/IV once daily (or 2 mg/kg load then 1.7 mg/kg every 8 h), <b>or</b> streptomycin 1 g IM/IV twice daily — for 10 days or until 3 days after fever settles ${r(1)}.</li>
<li>Alternative: ${dr("doxycycline")} 200 mg loading dose then 100 mg every 12 h (IV or oral) for 14 days ${r(1)}.</li>
<li>Also effective: ${dr("ciprofloxacin")}, ${dr("levofloxacin")}, moxifloxacin, chloramphenicol ${r(1)}.</li>
<li><b>Meningitis or endophthalmitis:</b> chloramphenicol 25 mg/kg IV load then 12.5 mg/kg IV/oral every 6 h ${r(1)}.</li>
<li>Bubonic and pharyngeal plague: doxycycline is acceptable ${r(1)}.</li>
</ul>
<h4>Supportive and infection control</h4>
<ul>
<li>Sepsis care — fluids, oxygen, vasopressors as needed ${P("sepsis-adult", "Sepsis (adult)")} ${P("sepsis-child", "Sepsis (child)")} ${LB.exp("PLAGUE SUPPORTIVE CARE")}.</li>
<li><b>Pneumonic plague: strict respiratory isolation and droplet precautions</b>; bubonic: routine precautions ${r(1)}.</li>
</ul>
<h4>Contacts and prevention</h4>
<ul>
<li>Close contacts of pneumonic plague (or anyone exposed to infected fluids/tissue): temperature every 4 h for 6 days and <b>7 days of prophylaxis</b> — doxycycline 100 mg every 12 h or ciprofloxacin 500 mg every 12 h (levofloxacin alternative); children ${dr("cotrimoxazole")} 20 mg/kg (sulfamethoxazole component) every 12 h ${r(1)}.</li>
<li>Rodent control and flea repellents ${r(1)}.</li>
</ul>
<h4>Other Yersinia</h4>
<ul><li>Diarrhoea: supportive. Septic disease: third-generation cephalosporin (e.g. ceftriaxone), fluoroquinolone or co-trimoxazole guided by sensitivity ${r(1)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("gentamicin"), "First line, 5 mg/kg once daily " + r(1)],
["Streptomycin", "First line, 1 g twice daily (NEML) " + r(1)],
[dr("doxycycline"), "Alternative treatment 14 days; prophylaxis 7 days " + r(1)],
[dr("ciprofloxacin") + " / " + dr("levofloxacin"), "Alternative treatment; prophylaxis " + r(1)],
["Chloramphenicol", "Plague meningitis, endophthalmitis " + r(1)],
[dr("cotrimoxazole"), "Prophylaxis in children; other Yersinia " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> prophylaxis with co-trimoxazole 20 mg/kg (SMX) every 12 h; treatment doses weight-based ${r(1)} ${LB.exp("PAEDIATRIC PLAGUE TREATMENT DOSES")}.</li>
<li><b>Pregnancy:</b> gentamicin is generally preferred over doxycycline and fluoroquinolones ${LB.exp("PLAGUE IN PREGNANCY")}.</li>
<li><b>Renal impairment:</b> Merck doses assume normal renal function — adjust aminoglycosides ${r(1)}.</li>
<li><b>Liver disease / iron overload:</b> high mortality from Yersinia septicaemia ${r(1)}.</li>
<li><b>Health workers and lab staff:</b> PPE; warn lab ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Herder with fever 40 °C and a hugely tender groin node after dead rodents near the house", "Needle aspirate + blood cultures; start gentamicin now; notify " + r(1)],
["Two family members with fulminant pneumonia and bloody sputum", "Suspect pneumonic plague: strict isolation, gentamicin/streptomycin, prophylaxis for contacts, notify " + r(1)],
["Septic patient with gangrenous fingertips and DIC", "Septicaemic plague possible — culture, aminoglycoside, sepsis care " + r(1)],
["Child with right iliac fossa pain, normal appendix at surgery", "Consider Yersinia mesenteric adenitis " + r(1)],
["Plague patient with neck stiffness", "Chloramphenicol for meningitis " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Septicaemia, DIC, peripheral gangrene, multiorgan failure; secondary pneumonia; meningitis; suppurating buboes ${r(1)}.</li>
<li>Mortality rises sharply with each hour of delay; pneumonic plague untreated is almost always fatal ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Continue therapy until 3 days after defervescence (minimum 10 days for aminoglycosides; 14 for doxycycline) ${r(1)}.</li>
<li>Monitor contacts' temperature 4-hourly for 6 days ${r(1)}.</li>
<li>Gentamicin levels/renal function if prolonged ${LB.exp("GENTAMICIN MONITORING PLAGUE")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Fever + tender bubo, or fulminant pneumonia, after rodent/flea exposure", [F.s("Isolate (strict if respiratory); warn lab; notify"), F.a, F.s("Bubo needle aspirate, blood ± sputum culture, PCR, CXR"), F.a, F.d("Meningitis or eye involvement?"), F.a, F.b([["No", F.s("Gentamicin 5 mg/kg daily or streptomycin 1 g bd (or doxycycline/fluoroquinolone)")], ["Yes", F.s("Chloramphenicol 25 mg/kg load, 12.5 mg/kg 6-hourly")]]), F.a, F.e("Contacts: 7-day doxycycline/ciprofloxacin (child co-trimoxazole); temperature 4-hourly for 6 days")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Incising a bubo", "May disseminate infection", "Needle aspirate " + r(1)],
["Waiting for culture before treating", "Mortality rises with delay", "Treat on suspicion within 24 h " + r(1)],
["Ordinary ward for pneumonic case", "Outbreak", "Strict respiratory isolation " + r(1)],
["Forgetting contacts", "Secondary cases", "7-day prophylaxis + fever watch " + r(1)],
["Not warning the lab", "Lab-acquired infection", "Phone first " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Describe a plague bubo.", "Very tender, firm, oedematous node (often groin), skin red and smooth but often not warm.")}
${qa("Intern/MO", "Which form spreads person to person?", "Pneumonic plague (respiratory droplets).")}
${qa("Registrar", "First-line drugs and doses?", "Gentamicin 5 mg/kg once daily or streptomycin 1 g twice daily, 10 days or until 3 days afebrile.")}
${qa("Registrar", "How is the bubo sampled?", "Needle aspiration — not surgical drainage.")}
${qa("Specialist", "Drug for plague meningitis?", "Chloramphenicol 25 mg/kg load then 12.5 mg/kg 6-hourly.")}
${qa("Specialist", "Prophylaxis for a child contact?", "Co-trimoxazole 20 mg/kg (SMX) every 12 h for 7 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Plague and Other Yersinia Infections. Bush LM, Vazquez-Pertejo MT. Jun 2024, updated Oct 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/gram-negative-bacilli/plague-and-other-yersinia-infections" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no plague section.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck plague and Yersinia", "<span class='pass'>Read</span>", "Jun 2024 / Oct 2026"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; all key antibiotics listed"],
["Paediatric treatment doses, pregnancy, Bhutan surveillance, differential clues", "<span class='warn'>Open</span>", "Not in source; marked for review"]
])}` }
]
});
})();
