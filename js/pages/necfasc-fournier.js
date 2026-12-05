/* Necrotising soft-tissue infection (necrotising fasciitis) and Fournier gangrene — adults and children. NEW page (batch N-19, 4 Dec 2026, scheduled run).
   Sources read directly 4 Dec 2026: Merck Manual Professional, 'Necrotizing soft-tissue infection' (last updated May 2026: polymicrobial type I —
   torso/perineum, GAS + aerobes/anaerobes, from ulcer/trauma/surgery; perineal = Fournier gangrene after recent surgery, perirectal abscess,
   periurethral gland infection or retroperitoneal infection from perforated viscus; diabetes; gas in tissue; type II monomicrobial — group A strep,
   then S. aureus, younger, injection drug use/trauma/surgery, toxic shock; Vibrio after aquatic injury; clostridial myonecrosis; ~20% no portal;
   risk: diabetes, immunosuppression, CKD, cancer, alcohol, injection drug use; global mortality 23.1%, 20–30% in treated; microthrombi → necrosis;
   intense pain out of proportion — may be absent with neuropathy; erythema/violaceous, bullae, crepitus, gangrene, fever, tachycardia, confusion,
   hypotension; diagnosis clinical; surgical exploration gold standard (grey exudate, friable fascia, no pus); WBC, CRP, gas on x-ray, cultures;
   CT/MRI must not delay surgery; LRINEC moderate specificity, poor sensitivity — do not use to rule out; NECROSIS score; surgery + empiric broad
   IV antibiotics (IDSA: vancomycin, linezolid or daptomycin + piperacillin-tazobactam, carbapenem, ceftriaxone + metronidazole or FQ + metronidazole;
   clindamycin/linezolid against toxin); incise until fascia no longer separates; serial debridement every 1–2 days; NPWT; amputation sometimes;
   large-volume IV fluids; IVIG data lacking; commonest error = insufficient surgery).
   Wong CH et al. Crit Care Med 2004 (LRINEC; PubMed abstract read: cut-off 6, PPV 92%, NPV 96%). Hsiao CT et al. PLoS One 2020 (PMC6980593, read:
   glucose >180 mg/dL, creatinine >1.6 mg/dL, max 13, ≥6 suspicious, ≥8 strongly predictive). CRP/WBC/Hb/Na point cut-offs from Wong Table 2 — table
   not read directly; marked. Bhutan STG 2024: no NSTI section found (grep); NEML 2025: ceftriaxone, metronidazole, benzylpenicillin, vancomycin,
   gentamicin listed; piperacillin-tazobactam, meropenem, clindamycin not found; linezolid only for MDR-TB. Child and adult doses marked or via drug cards. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "necfasc-fournier",
title: "Necrotising Fasciitis and Fournier Gangrene",
subtitle: "Pain far worse than the skin looks, spreading fast, with fever or shock: call the surgeon now — early, repeated debridement plus broad IV antibiotics saves life and limb",
age: "All ages", specs: ["surg", "id", "emerg", "uro", "derm"],
keywords: ["necrotising fasciitis", "necrotizing fasciitis", "necrotising soft tissue infection", "NSTI", "Fournier gangrene", "Fournier's gangrene", "flesh-eating bacteria", "gas gangrene", "clostridial myonecrosis", "LRINEC", "crepitus", "scrotal gangrene", "perineal gangrene", "group A streptococcus", "streptococcal toxic shock", "debridement"],
related: ["ssti-adult", "ssti-child", "sepsis-adult", "sepsis-child", "shock-adult", "dm-adult", "diabeticfoot-adult", "perianal-abscess", "wounds", "pyomyositis", "aki-adult", "urethral-stricture"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Necrotising soft-tissue infection (NSTI) destroys fat and fascia faster than the skin shows. About 1 in 4 patients die even with treatment; delay and too little surgery are the main causes of death ${r(1)}. Fournier gangrene is NSTI of the perineum and genitals ${r(1)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Severe pain out of proportion, rapid spread, dusky/violaceous skin, bullae, crepitus, fever, confusion, low BP ${r(1)}.</p></div>
<div><h4>Do now</h4><p>Surgeon today — exploration is the test. Do not wait for CT or scores ${r(1)}.</p></div>
<div><h4>Drugs</h4><p>Broad IV cover of strep, staph (incl. MRSA if risk), gram-negatives and anaerobes, plus a toxin blocker ${r(1)}.</p></div>
<div><h4>Then</h4><p>Back to theatre every 1–2 days until no dead tissue; fluids, ICU ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No NSTI section was found in the STG 2024. Ceftriaxone, metronidazole, benzylpenicillin, gentamicin and vancomycin are on the NEML 2025; piperacillin–tazobactam, meropenem and clindamycin were not found ${r(4)}. Start IV antibiotics and fluids at the first facility and refer immediately to a hospital with a surgeon and theatre ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "Organisms", "Typical patient " + r(1)], [
["Type I (polymicrobial) — most common", "Group A strep + mixed aerobes and anaerobes (e.g. Bacteroides, E. coli)", "Diabetes, after surgery or ulcer; torso and perineum; gas in tissue"],
["Fournier gangrene (type I of the perineum)", "Mixed bowel and skin flora", "After perianal abscess, periurethral infection (stricture, catheter), recent surgery, perforated viscus"],
["Type II (monomicrobial)", "Group A strep; S. aureus second", "Younger, healthy; trauma, injection drug use, surgery; toxic shock"],
["Vibrio (type II subgroup)", "Vibrio vulnificus", "Sea-water injury; cirrhosis, diabetes"],
["Clostridial myonecrosis (gas gangrene)", "Clostridium spp.", "Deep traumatic wound or spontaneous"]
])}
<p>Risk factors: diabetes, immunosuppression, CKD, cancer, alcohol use disorder, injection drug use. In about 20% no entry wound is found ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Why the skin lies", [F.s("Bacteria spread along the fascia (often from a small breach)"), F.a, F.s("Toxins block neutrophils and trigger microthrombi"), F.a, F.s("Small vessels occlude → fat, fascia, skin infarct"), F.a, F.s("Dead tissue feeds anaerobes → gas, more spread"), F.a, F.e("Sepsis, toxic shock, multiorgan failure")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["LRINEC score", "Wong 2004: ≥6 suggests NSTI (PPV 92%, NPV 96%) " + r(2) + "; later work: poor sensitivity — never use a low score to rule out " + r(1) + " " + r(3)],
["Antibiotic regimen", "IDSA (via Merck): vancomycin/linezolid/daptomycin + piperacillin–tazobactam or carbapenem or ceftriaxone + metronidazole " + r(1) + ". Bhutan: use what NEML has — ceftriaxone + metronidazole + vancomycin " + r(4) + " " + LB.loc()],
["IVIG", "Suggested for streptococcal toxic shock; robust data lacking " + r(1)],
["Imaging", "CT/MRI show extent but must not delay surgery " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Early: severe pain, swelling, warmth and redness like cellulitis — but pain far worse than it looks; tenderness beyond the red area ${r(1)}.</li>
<li>Later: dusky or violaceous skin, bullae (often haemorrhagic), crepitus, numb skin, gangrene ${r(1)}.</li>
<li>Systemic: high fever, tachycardia, confusion, hypotension; toxic shock ${r(1)}.</li>
<li>Diabetic neuropathy can hide the pain ${r(1)}.</li>
<li>Fournier: scrotal/perineal pain and swelling, then discoloration and smell; history of perianal abscess, urethral stricture or catheter ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 58-year-old man with poorly controlled diabetes and a perianal abscess drained 3 days ago has severe scrotal pain, a swollen dusky scrotum with crepitus, temperature 39 °C, pulse 120 and BP 90/60. → Fournier gangrene: fluids, blood cultures, IV broad antibiotics, surgeon and theatre now ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Cellulitis / erysipelas", "Pain matches the redness; responds to antibiotics in 24–48 h " + P("ssti-adult", "SSTI")],
["Abscess", "Fluctuant, localised pus " + P("perianal-abscess", "Perianal abscess")],
["Pyomyositis", "Deep muscle pain, swelling; tropical " + P("pyomyositis", "Pyomyositis")],
["DVT", "Calf swelling, no systemic toxicity " + P("vte-adult", "VTE")],
["Compartment syndrome", "Tense compartment after injury " + P("compartment-adult", "Compartment syndrome")],
["Testicular torsion / epididymo-orchitis", "Testis tender, skin not necrotic"]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Diagnosis is clinical; <b>surgical exploration is the gold standard</b>: grey "dishwater" fluid, friable fascia that separates easily, no pus ${r(1)}.</li>
<li>Bloods: FBC, CRP, sodium, creatinine, glucose (LRINEC), lactate, blood cultures; tissue cultures at surgery ${r(1)} ${r(2)}.</li>
<li>X-ray may show soft-tissue gas; CT/MRI for extent only if it will not delay theatre ${r(1)}.</li>
<li>LRINEC ≥6 supports NSTI; a low score does <b>not</b> exclude it ${r(1)} ${r(2)} ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "NSTI check and LRINEC", html: `<div class="calc" data-calc="nsticheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Resuscitate ${r(1)}</h3>
<ul><li>ABC, oxygen, two large IV lines, crystalloid boluses (large volumes may be needed), lactate, urine output; treat as ${P("sepsis-adult", "sepsis")}/${P("shock-adult", "septic shock")}.</li></ul>
<h3>Surgery — the main treatment ${r(1)}</h3>
<ul>
<li>Immediate exploration and debridement when there are bullae, ecchymosis, fluctuance, crepitus or systemic spread.</li>
<li>Extend the incision until fascia can no longer be separated from skin by finger; remove all dead tissue.</li>
<li>Planned return to theatre every 1–2 days until no further necrosis. Too little surgery is the commonest error.</li>
<li>NPWT between debridements; amputation sometimes needed. Fournier: urology/colorectal input; urinary catheter or suprapubic catheter, faecal diversion if needed ${LB.exp("DIVERSION CRITERIA NOT IN SOURCE")}.</li>
</ul>
<h3>Antibiotics — start immediately, 2 or more drugs ${r(1)}</h3>
<ul>
<li>Cover MRSA + gram-negatives + anaerobes, e.g. ${dr("vancomycin")} + ${dr("piptazo")} or ${dr("meropenem")}; or ${dr("vancomycin")} + ${dr("ceftriaxone")} + ${dr("metronidazole")}.</li>
<li>Add clindamycin (or linezolid) to switch off streptococcal toxin production.</li>
<li>Narrow according to blood and tissue cultures; group A strep alone → high-dose ${dr("benzylpenicillin")} + clindamycin ${LB.exp("IDSA DETAIL NOT READ DIRECTLY")}.</li>
</ul>
<h3>Supportive</h3><ul><li>ICU, glucose control, nutrition, analgesia, tetanus prophylaxis if wound ${LB.exp("STANDARD")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Role", "NEML 2025"], [
[dr("vancomycin"), "MRSA / gram-positive cover " + r(1), "Listed " + r(4)],
[dr("piptazo"), "Gram-negative + anaerobe cover " + r(1), "Not found"],
[dr("meropenem"), "Gram-negative + anaerobe cover " + r(1), "Not found"],
[dr("ceftriaxone") + " + " + dr("metronidazole"), "Alternative gram-negative + anaerobe cover " + r(1), "Both listed " + r(4)],
["Clindamycin", "Toxin suppression " + r(1), "Not found " + r(4)],
["Linezolid", "MRSA + toxin suppression " + r(1), "Listed for MDR-TB only " + r(4)],
[dr("benzylpenicillin"), "Confirmed group A strep, with clindamycin " + LB.exp("NOT IN MERCK TEXT"), "Listed " + r(4)],
[dr("gentamicin"), "Gram-negative option when others unavailable " + LB.exp("NOT IN SOURCE"), "Listed " + r(4)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Diabetes:</b> highest risk of type I and Fournier; pain may be absent ${r(1)} ${P("dm-adult", "Diabetes")}, ${P("diabeticfoot-adult", "Diabetic foot")}.</li>
<li><b>Children:</b> rare; can follow chickenpox lesions (group A strep) ${LB.exp("NOT IN SOURCE")} ${P("chickenpox-child", "Chickenpox")}; doses by weight via drug cards.</li>
<li><b>After childbirth or surgery:</b> wound pain out of proportion — reopen and explore ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>Cirrhosis:</b> Vibrio after sea water exposure ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Cellulitis not better after 24 h, pain worse, BP falling", "Treat as NSTI until proven otherwise — surgeon now " + r(1)],
["LRINEC 3 but crepitus and bullae", "Clinical signs win: explore " + r(1) + " " + r(3)],
["District hospital, no surgeon, 6 h transfer", "IV fluids, ceftriaxone + metronidazole (+ vancomycin if available), catheter, call the referral surgeon before sending " + LB.loc()],
["Diabetic foot with gas on x-ray", "Urgent debridement; see " + P("diabeticfoot-adult", "Diabetic foot")]
])}
` },

{ id: "complications", title: "Complications and outcome", html: `<p>Septic and toxic shock, AKI, multiorgan failure, limb loss, large skin defects needing grafts or flaps, death in 20–30% of treated patients. Worse with older age, comorbidity, delayed diagnosis and insufficient debridement ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Wound care, NPWT, skin grafting/reconstruction; rehabilitation ${r(1)}.</li><li>Fix the cause: diabetes control, urethral stricture, perianal disease ${LB.exp("NOT IN SOURCE")} ${P("urethral-stricture", "Urethral stricture")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Severe soft-tissue infection", [F.d("Pain out of proportion, bullae, crepitus, dusky skin, shock?"), F.a, F.b([["Yes", F.s("Resuscitate + broad IV antibiotics + surgeon NOW")], ["Unsure", F.s("Bloods incl. LRINEC, x-ray; senior surgical review within hours")]]), F.a, F.d("Exploration: grey fluid, friable fascia?"), F.a, F.b([["Yes", F.s("Debride all dead tissue; back every 1–2 days")], ["No", F.s("Treat as cellulitis; re-examine often")]]), F.a, F.e("Narrow antibiotics by culture; reconstruct")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for CT or a score", "Every hour of delay raises mortality", "Exploration is the test " + r(1)],
["Small first debridement", "Infection keeps spreading", "Debride until fascia no longer separates; planned re-look " + r(1)],
["Low LRINEC = safe", "Score misses many cases", "Clinical signs override " + r(1) + " " + r(3)],
["Marking the red edge and waiting", "Necrosis spreads under normal skin", "Look for tenderness beyond the redness " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Single most useful clinical clue to NSTI?", "Pain out of proportion to the visible skin changes.")}
${qa("Intern/MO", "What is Fournier gangrene?", "Necrotising (usually polymicrobial) soft-tissue infection of the perineum/genitals.")}
${qa("Registrar", "Operative findings that confirm NSTI?", "Grey watery exudate, friable fascia separating easily, absence of pus.")}
${qa("Specialist", "Why add clindamycin?", "It inhibits bacterial protein (toxin) synthesis in streptococcal and clostridial infection.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Necrotizing soft-tissue infection. Last updated May 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/bacterial-skin-infections/necrotizing-soft-tissue-infection" target="_blank" rel="noopener">merckmanuals.com</a> (cites IDSA 2014 SSTI guideline, Stevens et al., Clin Infect Dis).</li>
<li id="ref-2">Wong CH, Khin LW, Heng KS, Tan KC, Low CO. The LRINEC score: a tool for distinguishing necrotizing fasciitis from other soft tissue infections. Crit Care Med. 2004;32(7):1535-41. <a href="https://doi.org/10.1097/01.ccm.0000129486.35458.7d" target="_blank" rel="noopener">doi:10.1097/01.ccm.0000129486.35458.7d</a></li>
<li id="ref-3">Hsiao CT, Chang CP, Huang TY, et al. Prospective validation of the LRINEC score for necrotizing fasciitis of the extremities. PLoS One. 2020;15(1):e0227748. <a href="https://doi.org/10.1371/journal.pone.0227748" target="_blank" rel="noopener">doi:10.1371/journal.pone.0227748</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck NSTI", "<span class='pass'>Read</span>", "May 2026"], ["LRINEC (Wong abstract, Hsiao PMC)", "<span class='pass'>Read</span>", "Cut-off 6/8, glucose and creatinine bands"], ["LRINEC CRP/WBC/Hb/Na bands", "<span class='unv'>Not read</span>", "Wong Table 2 not opened"], ["Bhutan STG", "<span class='unv'>No section</span>", "NEML checked"], ["Antibiotic doses", "<span class='unv'>Not in source</span>", "Use drug cards"]], "qc")}` }
]
});
})();
