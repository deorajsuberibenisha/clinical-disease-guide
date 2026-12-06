/* Cat-scratch disease and other Bartonella infections. NEW disease (batch N-52, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no section); NEML 2025 (doxycycline, gentamicin, cotrimoxazole, rifampicin; azithromycin listed as
   injection only in our copy). Merck Manual Professional, Cat-Scratch Disease (review Jun 2024, updated Sept 2026: B. henselae; kittens
   main reservoir; bite, lick or scratch; cat flea; children most often; papule 3–10 days after scratch; regional nodes within 2 weeks,
   tender then fluctuant, may drain; subside in 2–5 months; atypical in 11–12% (more in adults): Parinaud oculoglandular ~50% of
   atypical, neurological 2% (encephalopathy, seizures, neuroretinitis), hepatosplenic < 1%, FUO; culture-negative endocarditis;
   bacillary angiomatosis and peliosis in immunosuppressed; diagnosis by paired serology 6 weeks apart or node PCR; local heat,
   analgesics, needle aspiration of fluctuant node; antibiotics usually not needed in immunocompetent localised disease — azithromycin
   may shorten adenopathy; systemic disease azithromycin or doxycycline; endocarditis add IV gentamicin 2 weeks). Merck Bartonella
   overview, Bacillary angiomatosis (erythromycin or doxycycline ≥ 3 months; add rifampin if severe) and Trench fever (B. quintana,
   body lice; doxycycline 4–6 weeks). CDC Bartonella clinical overview and Cat Scratch Disease (Mar 2026: disproportionately children
   < 15; clinical diagnosis usually; culture held ≥ 21 days; serology cross-reacts and persists for years; PCR of node aspirate;
   aspiration only for severe pain or unclear diagnosis; antibiotics may reduce duration; disseminated disease needs longer courses,
   often combination; prevention: hand washing, avoid scratches, flea control). Puspitasari et al., Open Vet J 2025 (doi
   10.5455/ovj.2025.v15.i5.5: azithromycin 10 mg/kg day 1 then 5 mg/kg days 2–5 for severe lymphadenopathy). */
registerPage({
id: "cat-scratch-disease",
title: "Cat-Scratch Disease and Bartonella Infections",
subtitle: "A kitten's scratch or bite can pass Bartonella bacteria. One to two weeks later a lymph node near the scratch swells and stays big for weeks to months; most children get better on their own. A few develop eye, brain, liver or heart-valve infection, and people with advanced HIV can get bleeding purple skin lumps (bacillary angiomatosis). Lice spread a related fever (trench fever).",
age: "Mostly children under 15; any age", specs: ["paeds", "medicine", "derm"],
keywords: ["cat scratch disease", "cat-scratch fever", "Bartonella henselae", "Bartonella quintana", "trench fever", "bacillary angiomatosis", "kitten scratch lymph node", "regional lymphadenopathy child", "Parinaud oculoglandular", "neuroretinitis", "culture negative endocarditis", "peliosis hepatis", "body lice fever"],
related: ["lymphnode-adult", "endocarditis-adult", "fever-approach", "hiv-adult", "uveitis", "pediculosis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Cat-scratch disease (CSD) is infection with <i>Bartonella henselae</i>, mostly from kittens and cat fleas (Merck; CDC).${r(2)}${r(4)}</p>
<div class="glance">
<div><h4>Story</h4><p>Kitten contact → small papule 3–10 days later → tender node within 2 weeks (Merck).</p></div>
<div><h4>Course</h4><p>Node subsides in 2–5 months; usually full recovery.</p></div>
<div><h4>Atypical</h4><p>11–12% — eye (Parinaud, neuroretinitis), brain, liver/spleen, endocarditis.</p></div>
<div><h4>Diagnosis</h4><p>Usually clinical; serology or node PCR if unclear (CDC).</p></div>
<div><h4>Treat</h4><p>Heat, pain relief; azithromycin may shorten node swelling.</p></div>
<div><h4>Weak immunity</h4><p>Bacillary angiomatosis — doxycycline or erythromycin ≥ 3 months (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. A child with one large node in the armpit, neck or groin and a kitten at home rarely needs a TB work-up first — ask about scratches and look for the papule. <b>Doxycycline</b>, <b>gentamicin</b>, <b>rifampicin</b> and <b>cotrimoxazole</b> are on the NEML; our NEML copy lists azithromycin only as an injection.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Infection", "Organism and spread (Merck; CDC)"], [
["Cat-scratch disease", "B. henselae — kitten scratch, bite or lick; cat fleas"],
["Bacillary angiomatosis, peliosis", "B. henselae or B. quintana in immunocompromised (e.g. advanced HIV)"],
["Trench fever", "B. quintana — body-louse faeces rubbed into skin; homelessness"],
["Endocarditis", "B. henselae or B. quintana; culture-negative; usually damaged valves"],
["Oroya fever / verruga", "B. bacilliformis — sand flies, South America"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cat-scratch disease", [F.s("Scratch contaminated with flea faeces"), F.a, F.e("Papule at site (3–10 days)"), F.a, F.e("Regional lymph node granulomas (within 2 weeks)"), F.a, F.d("Immune response"), F.a, F.b([["Normal", F.ok("Settles in 2–5 months")], ["Weak", F.e("Dissemination: angiomatosis, peliosis, bacteraemia")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "CDC", "This guide"], [
["Antibiotics for simple CSD", "Usually not given; azithromycin may reduce symptom duration", "May reduce duration; outcomes overall similar", "Offer azithromycin for large, painful nodes"],
["Node aspiration", "Relieves pain of fluctuant node", "Only for severe pain/swelling or unclear diagnosis", "Aspirate fluctuant painful nodes"],
["Azithromycin dose", "Not stated", "Not stated", "10 mg/kg day 1, then 5 mg/kg days 2–5 (Puspitasari 2025)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Form", "Features (Merck)"], [
["Typical CSD", "Red crusted painless papule at scratch; tender regional nodes (axilla, neck, groin), may become fluctuant and drain; fever, malaise, headache"],
["Parinaud oculoglandular", "Conjunctivitis + preauricular node (~50% of atypical cases)"],
["Neurological (2%)", "Encephalopathy, seizures, neuroretinitis with sudden one-eye vision loss, myelitis"],
["Hepatosplenic (< 1%)", "Prolonged fever, abdominal pain; granulomas in liver/spleen"],
["Bacillary angiomatosis", "Purple to bright-red berry-like skin lumps that bleed easily (Merck)"],
["Trench fever", "Sudden fever up to 40.5 °C for 5–6 days, relapsing every 5–6 days in about half; transient rash (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Bacterial lymphadenitis", "Acute, very tender, responds to antistaphylococcal antibiotics"],
["TB lymphadenitis", "Matted nodes, weight loss, no cat contact"],
["Lymphoma", "Painless, growing, several regions — biopsy"],
["Kaposi sarcoma (HIV)", "Biopsy separates from bacillary angiomatosis"],
["Toxoplasmosis, EBV", "Serology"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["None", "Typical CSD is a clinical diagnosis (CDC)"],
["Bartonella serology", "Paired sera 6 weeks apart (Merck); cross-reacts; may stay positive for years (CDC)"],
["PCR of node aspirate", "Useful; less sensitive in blood (CDC)"],
["Node biopsy", "Suppurative granulomas; Warthin-Starry silver stain (Merck)"],
["Blood culture", "Immunocompromised/systemic; hold ≥ 21 days (CDC)"],
["Echocardiogram", "High IgG or culture-negative endocarditis (Merck)"],
["Eye exam", "Visual symptoms"]])}
` },

{ id: "staging", title: "Bartonella treatment helper", html: `
<p>Choose the picture and enter weight; the tool gives the regimen from the sources.</p>
<div class="calc" data-calc="bartplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Typical CSD</b>: reassure; local heat and analgesics (Merck).${r(2)} Azithromycin may shorten node swelling (Merck; CDC) — child 10 mg/kg on day 1 then 5 mg/kg on days 2–5 (Puspitasari 2025).${r(5)}</li>
<li>Painful fluctuant node: needle aspiration usually relieves pain (Merck); CDC limits aspiration to severe pain or unclear diagnosis.</li>
<li><b>Systemic or immunocompromised</b>: ${dr("azithromycin")} or ${dr("doxycycline")}; alternatives fluoroquinolones, ${dr("rifampicin")}, ${dr("cotrimoxazole")}; combination for neuroretinitis; weeks to months (Merck).</li>
<li><b>Endocarditis</b>: add IV ${dr("gentamicin")} for 2 weeks (Merck).</li>
<li><b>Bacillary angiomatosis</b>: erythromycin or doxycycline for at least 3 months; add rifampin if severe (Merck).</li>
<li><b>Trench fever</b>: doxycycline for 4–6 weeks; delouse (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("azithromycin"), "CSD, systemic disease", "Child 10 mg/kg day 1 then 5 mg/kg days 2–5 (Puspitasari 2025); NEML injection only"],
[dr("doxycycline"), "Systemic CSD, angiomatosis, trench fever", "NEML"],
[dr("gentamicin"), "Endocarditis, first 2 weeks", "NEML; kidney, hearing"],
[dr("rifampicin"), "Combination for severe/neuroretinitis", "NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children < 15", "Most affected (CDC)"],
["Adults", "Atypical forms more likely (Merck)"],
["Advanced HIV, transplant", "Bacillary angiomatosis, peliosis; long treatment"],
["Homeless, lice", "Trench fever; endocarditis"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child, 6 weeks of a large armpit node, new kitten", "CSD — reassure, heat, analgesia; azithromycin if large/painful"],
["Same child, sudden blurred vision in one eye", "Neuroretinitis — urgent eye review; combination antibiotics (Merck)"],
["HIV, CD4 50, bleeding red skin lumps", "Biopsy (vs Kaposi); doxycycline/erythromycin ≥ 3 months"],
["Culture-negative endocarditis with cat or lice exposure", "Bartonella serology/PCR; add gentamicin"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Draining sinus", "Fluctuant node (Merck)"],
["Vision loss", "Neuroretinitis"],
["Encephalopathy, seizures", "2% (Merck)"],
["Endocarditis", "Valve damage"],
["Disseminated disease", "Immunocompromised"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review in 2–4 weeks; the node should shrink over 2–5 months (Merck). Re-assess if fever persists, the node keeps growing, or vision, neurological or cardiac symptoms appear.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Cat-scratch inoculation papule", src: "images/csd-papule.jpg", mod: "Clinical photograph", ctx: "Patient with cat-scratch disease", loc: "Hand, near the thumb", find: "A small reddish papule on the skin of the hand", interp: "Primary papule at the scratch site, appearing 3–10 days after the scratch (Merck)", by: "CDC / Dr Thomas F. Sellers, Emory University", page: "https://commons.wikimedia.org/wiki/File:Cat-scratch_disease_lesion.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Single enlarged node + cat contact", [F.e("Look for papule; ask about kitten scratch"), F.a, F.d("Immunocompromised or systemic signs?"), F.a, F.b([["No", F.ok("Heat, analgesia ± azithromycin; aspirate if fluctuant and painful")], ["Yes", F.e("Serology/PCR, blood culture; azithro or doxy ± rifampicin")]]), F.a, F.d("Eye, brain, heart?"), F.a, F.e("Specialist; combination; gentamicin for endocarditis")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating every node with surgery", "Fistula, scarring", "Needle aspiration if fluctuant (Merck)"],
["Not asking about cats", "Unnecessary biopsy or TB treatment", "Ask every node patient"],
["Single serology as proof", "Cross-reaction, persistence", "Paired sera or PCR"],
["Short course for angiomatosis", "Relapse", "≥ 3 months (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main reservoir of B. henselae?", "Cats, especially kittens; spread among cats by fleas.")}
${qa("Intern/MO", "Commonest atypical form?", "Parinaud oculoglandular syndrome (~50% of atypical cases).")}
${qa("Specialist", "Bacillary angiomatosis treatment?", "Erythromycin or doxycycline for at least 3 months; add rifampin if severe (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Cat-Scratch Disease. Updated Sept 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/gram-negative-bacilli/cat-scratch-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Bacillary Angiomatosis (Jun 2024); Trench Fever (Aug 2026). <a href="https://www.merckmanuals.com/professional/infectious-diseases/gram-negative-bacilli/bacillary-angiomatosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">CDC. Clinical Overview of Cat Scratch Disease. Mar 2026. <a href="https://www.cdc.gov/bartonella/hcp/clinical-overview/cat-scratch-disease.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-5">Puspitasari, et al. Uncovering the truth about cat-scratch disease. Open Vet J 2025. doi:10.5455/ovj.2025.v15.i5.5</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck CSD, angiomatosis, trench fever", "<span class='pass'>Read directly</span>", ""],
["CDC", "<span class='pass'>Read directly</span>", "Mar 2026"],
["DermNet / NIH OI", "<span class='unv'>Not read</span>", "404 / blocked"],
["Azithromycin dose", "<span class='unv'>1 source</span>", "Puspitasari 2025 (DOI checked); adult dose not read"],
["Calculator", "<span class='pass'>Tested</span>", "bartplan"]], "qc")}` }
]
});
