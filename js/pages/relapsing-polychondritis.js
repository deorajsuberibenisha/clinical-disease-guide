/* Relapsing polychondritis. NEW disease (batch N-50, 6 Dec 2026).
   Sources read: Bhutan STG 2024 and NEML 2025 (no RP section; prednisolone 5/20 mg, methotrexate 2.5 mg, cyclophosphamide, dapsone 50 mg
   on NEML; colchicine NOT on NEML). Merck Manual Professional, Relapsing Polychondritis (Full review Nov 2024: rare immune-mediated
   recurrent inflammation of ear and nose cartilage, also eyes, tracheobronchial tree, heart valves, kidneys, joints, skin, vessels; men
   and women equally, onset middle age; associations RA, vasculitis, SLE, IBD, spondyloarthritis, Behçet, MAGIC, myelodysplastic syndrome;
   VEXAS (UBA1 mutation) mainly in older men; ear most common, then nose, then arthritis (costochondral joints, knees); hoarseness, cough,
   laryngeal tenderness; hearing loss; aortic/mitral regurgitation, aortitis, aneurysm; RF or ANA positive in up to 25%; anti-collagen II
   neither sensitive nor specific; laryngoscopy, spirometry, expiratory chest CT, bronchoscopy; baseline echo; biopsy rarely needed;
   mild ear/nose disease: NSAIDs, colchicine 0.6 mg twice daily, dapsone 50–100 mg once daily; then corticosteroids; methotrexate
   15–25 mg weekly for steroid-refractory; severe: cyclosporine, cyclophosphamide, TNF inhibitors, abatacept, IL-6 inhibitors; no RCTs;
   avoid intubation if possible — anticipate cricothyrotomy; tracheostomy or stent for stridor; deaths from airway collapse and
   cardiovascular complications). Zhou P, Yu W, Ma J, Zhang W, Dong Y, He C. Diagnosis and treatment strategies for airway involvement in
   relapsing polychondritis: a comprehensive review. Front Immunol 2026;17:1843988. doi 10.3389/fimmu.2026.1843988 (Crossref-verified;
   airway involvement about 50% (70.5% in a Chinese series of 295); subglottic stenosis most common airway phenotype; McAdam 1976 criteria
   ≥ 3 of 6 features; Damiani & Levine add biopsy and steroid response; local airway procedures must be combined with systemic
   immunosuppression; TNF inhibitors preferred biologics; BiPAP for airway collapse). */
registerPage({
id: "relapsing-polychondritis",
title: "Relapsing Polychondritis",
subtitle: "A rare autoimmune disease in which cartilage becomes inflamed again and again — classically a red, painful outer ear that spares the earlobe. It can also attack the nose, windpipe, eyes, joints, heart valves and aorta. Airway involvement is the main danger. Treatment ranges from NSAIDs or dapsone to steroids and immunosuppressants.",
age: "Adults, usually middle age; men and women equally", specs: ["rheum", "ent", "medicine"],
keywords: ["relapsing polychondritis", "polychondritis", "auricular chondritis", "red ear", "floppy ear", "cauliflower ear", "saddle nose", "tracheomalacia", "subglottic stenosis", "airway chondritis", "VEXAS", "McAdam criteria", "cartilage inflammation"],
related: ["vasculitis-adult", "ra-adult", "uveitis", "hearing-loss", "valvular-heart-disease", "myelodysplastic-syndromes"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Relapsing polychondritis (RP) is a rare immune-mediated disease with recurrent inflammation of cartilage, mainly of the ear and nose, but also the airway, eyes, joints, heart valves and blood vessels (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Classic sign</h4><p>Red, swollen, painful outer ear; the earlobe (no cartilage) is spared.</p></div>
<div><h4>Danger</h4><p>Airway: affected in about half (Zhou 2026) — hoarseness, stridor, collapse.</p></div>
<div><h4>Diagnosis</h4><p>Clinical, after excluding infection and GPA; biopsy rarely needed (Merck).</p></div>
<div><h4>Mild</h4><p>NSAID, colchicine or dapsone (Merck).</p></div>
<div><h4>Moderate–severe</h4><p>Steroids; methotrexate 15–25 mg weekly; others for severe (Merck).</p></div>
<div><h4>Intubation</h4><p>Avoid if possible; be ready for cricothyrotomy (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG has no RP section. NEML has <b>prednisolone</b>, <b>methotrexate</b>, <b>cyclophosphamide</b> and <b>dapsone</b>; colchicine is not on the NEML. RP is rare — refer a suspected case to the physician or ENT at JDWNRH, with urgent referral if there is hoarseness, stridor or breathlessness. Spirometry and CT are available at JDWNRH; bronchoscopy and airway stenting may need referral abroad.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p>RP affects men and women equally, usually starting in middle age (Merck). Attacks heal over days to months and recur over years. Repeated damage destroys cartilage, leaving a floppy ear, saddle nose, or a collapsing windpipe.${r(2)}</p>
${tbl(["Association (Merck)", "Note"], [
["Rheumatoid arthritis, SLE, vasculitis, Behçet", "Suggests an autoimmune cause"],
["IBD, spondyloarthritis", "Overlap"],
["MAGIC syndrome", "Mouth and genital ulcers with inflamed cartilage"],
["Myelodysplastic syndrome", "Blood cancer association"],
["VEXAS syndrome", "UBA1 gene mutation; older men with RP, fevers, macrocytosis, Sweet syndrome — may develop MDS or myeloma"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Relapsing polychondritis", [F.s("Immune attack on cartilage"), F.a, F.e("Acute inflammation — red, painful, swollen"), F.a, F.d("Repeated attacks"), F.a, F.b([["Ear / nose", F.e("Floppy ear, saddle nose")], ["Airway", F.e("Stenosis, collapse")], ["Eye, heart, vessels", F.e("Scleritis, valve leak, aortitis")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Zhou 2026 review", "This guide"], [
["Diagnostic criteria", "Clinical diagnosis; no criteria listed", "McAdam (≥ 3 of 6); Damiani & Levine add biopsy/steroid response", "Use McAdam as a checklist, not a rule"],
["Airway frequency", "Not stated", "About 50%; 70.5% in one Chinese series", "Check every patient's airway"],
["Biologics", "TNF inhibitors, abatacept, IL-6 inhibitors (severe)", "TNF inhibitors preferred", "Specialist choice"],
["Evidence", "No randomised trials", "Case series", "Treat by organ severity"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Site", "Features (Merck)"], [
["Ear (most common)", "Sudden pain, redness, swelling of the outer ear sparing the lobe; later floppy or cauliflower ear"],
["Nose (next most common)", "Pain, redness over the bridge; later saddle nose"],
["Joints", "Arthralgia or non-deforming arthritis; costochondral joints and knees"],
["Larynx / trachea / bronchi", "Hoarseness, cough, tenderness over the larynx, breathlessness, stridor, recurrent pneumonia"],
["Inner and middle ear", "Hearing loss, vertigo"],
["Eyes", "Episcleritis, scleritis, keratitis, iritis"],
["Heart and vessels", "Aortic or mitral regurgitation, pericarditis, aortitis, aneurysm"],
["Rare", "Kidney (glomerulonephritis), skin (Sweet syndrome, vasculitis)"]])}
${tbl(["McAdam 1976 features (Zhou 2026) — ≥ 3 suggests RP", ""], [
["1", "Bilateral auricular chondritis"],
["2", "Non-erosive seronegative polyarthritis"],
["3", "Nasal chondritis"],
["4", "Ocular inflammation"],
["5", "Respiratory tract chondritis"],
["6", "Cochlear or vestibular dysfunction"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Ear cellulitis / perichondritis", "Recent piercing or trauma, fever, Pseudomonas; one ear"],
["Granulomatosis with polyangiitis", "Sinus disease, PR3-ANCA, kidney involvement (Merck)"],
["Trauma (boxer's ear)", "History of injury; haematoma"],
["Relapsing nasal or airway TB / leprosy", "Granulomas, positive tests"],
["Cogan syndrome", "Keratitis with hearing loss, no chondritis"],
["Sarcoidosis", "Lung nodes, granulomas"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Notes (Merck)"], [
["FBC, ESR/CRP", "Anaemia, raised inflammatory markers — nonspecific"],
["RF, ANA", "Positive in up to 25%"],
["ANCA (PR3)", "To look for GPA"],
["Anti-collagen II antibodies", "Neither sensitive nor specific"],
["Creatinine, urine", "Glomerulonephritis"],
["Spirometry (with flow-volume loop)", "Airway obstruction"],
["Expiratory chest CT", "Airway wall thickening, collapse"],
["Laryngoscopy, bronchoscopy", "If airway involvement suspected"],
["Echocardiogram", "Baseline aortic root and valves"],
["Cartilage biopsy", "Rarely needed"],
["Bone marrow / UBA1 test", "If VEXAS suspected (older man, macrocytosis, fever)"]])}
` },

{ id: "staging", title: "RP organ-severity planner", html: `
<p>Tick the involved sites. The tool counts McAdam features and suggests the treatment tier from Merck.</p>
<div class="calc" data-calc="rpplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Mild ear or nose disease (Merck)</h4>
<ul><li>NSAID such as ${dr("ibuprofen")} in anti-inflammatory doses, or ${dr("colchicine")} 0.6 mg twice daily, or dapsone 50–100 mg once daily.${r(2)}</li></ul>
<h4>Not responding, or more organs</h4>
<ul><li>Corticosteroid (${dr("prednisolone")}); dose by severity — specialist.</li>
<li>${dr("methotrexate")} 15–25 mg once weekly for steroid-refractory disease (Merck), with folic acid and blood monitoring.</li></ul>
<h4>Severe (airway, eye, heart, vessels, kidney)</h4>
<ul><li>High-dose steroids plus ${dr("cyclophosphamide")}, cyclosporine, TNF inhibitors, abatacept or IL-6 inhibitors (Merck). TNF inhibitors are the preferred biologics in the Zhou review.${r(3)}</li>
<li>Airway: tracheostomy or stent for stridor; local airway procedures must be combined with immunosuppression, otherwise stenosis recurs (Zhou). BiPAP can support collapsing airways.</li>
<li><b>Avoid endotracheal intubation where possible</b>; if needed, prepare for emergency cricothyrotomy (Merck).</li></ul>
<h4>Supportive (Merck)</h4>
<ul><li>Pneumocystis prophylaxis on combined immunosuppression; vaccines (pneumococcal, influenza, COVID-19); bone protection on long-term steroids.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("ibuprofen"), "Mild disease", "NEML"],
[dr("colchicine"), "Mild disease", "0.6 mg twice daily (Merck); not on NEML"],
["Dapsone", "Mild disease", "50–100 mg daily (Merck); NEML 50 mg; check G6PD"],
[dr("prednisolone"), "Moderate–severe", "NEML"],
[dr("methotrexate"), "Steroid-refractory", "15–25 mg weekly (Merck); NEML"],
[dr("cyclophosphamide"), "Severe", "NEML; specialist"],
["TNF inhibitors, abatacept, tocilizumab", "Severe, refractory", "Not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older men with fever and macrocytosis", "Think VEXAS — haematology (Merck)"],
["Airway disease", "High risk — specialist airway team; avoid intubation"],
["Children", "Rare; emergency tracheostomy is often needed when the airway is involved (Zhou)"],
["On long-term steroids", "Bone protection; infection risk"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Both ears red and painful, lobes normal, no trauma", "Suspect RP — check nose, eyes, airway, joints"],
["RP patient with new hoarseness and stridor", "Airway emergency — ENT/anaesthetist; steroids; avoid casual intubation"],
["Recurrent 'cellulitis' of one ear not responding to antibiotics", "Check the lobe — sparing suggests chondritis"],
["Older man, RP, fevers, MCV 110", "VEXAS — marrow, UBA1 test"],
["RP with scleritis", "Urgent ophthalmology; systemic immunosuppression"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note (Merck)"], [
["Laryngeal / tracheal collapse", "Main cause of death"],
["Aortic or mitral regurgitation, aneurysm", "Cardiovascular deaths"],
["Floppy ear, saddle nose, pectus excavatum", "Cartilage destruction"],
["Hearing and balance loss", "Inner ear"],
["Visual loss", "Scleritis — often resistant to treatment"],
["Myelodysplasia, myeloma", "VEXAS"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular review of airway symptoms, spirometry, eyes and heart (echo). Monitor drug toxicity (blood counts, liver tests on methotrexate). Mortality has fallen with newer treatments (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Auricular chondritis", src: "images/rp-ear.jpg", mod: "Clinical photograph", ctx: "Patient with relapsing polychondritis", loc: "Outer ear", find: "Red, swollen helix and antihelix of the outer ear", interp: "Inflammation of ear cartilage — the commonest sign of RP (Merck); the earlobe, which has no cartilage, is typically spared", by: "John C. Starr et al.", page: "https://commons.wikimedia.org/wiki/File:623158.fig.001.jpg", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red painful ear", [F.d("Lobe spared, both ears, no trauma or infection?"), F.a, F.b([["No", F.e("Treat as perichondritis / cellulitis")], ["Yes", F.s("Suspect RP")]]), F.a, F.e("Check airway, eyes, heart, joints, ANCA"), F.a, F.d("Airway, eye, heart or kidney involved?"), F.a, F.b([["No", F.ok("NSAID / colchicine / dapsone")], ["Yes", F.e("Steroids + immunosuppressant; refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating bilateral red ears as cellulitis repeatedly", "Delayed diagnosis", "Look at the lobe; ask about nose, eyes, voice"],
["Ignoring hoarseness", "Airway collapse", "Spirometry, CT, ENT"],
["Routine intubation for surgery", "Airway may collapse", "Anaesthetic plan; cricothyrotomy ready"],
["Relying on anti-collagen II antibodies", "Not sensitive or specific", "Clinical diagnosis"],
["Missing VEXAS", "Blood cancer risk", "Older man, macrocytosis, fever"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which part of the ear is spared in RP and why?", "The lobe — it has no cartilage.")}
${qa("Intern/MO", "Most dangerous organ involvement?", "The airway (larynx, trachea, bronchi).")}
${qa("Intern/MO", "First-line drugs for mild ear/nose disease?", "NSAIDs, colchicine or dapsone (Merck).")}
${qa("Specialist", "What is VEXAS?", "A UBA1-mutation autoinflammatory syndrome in older men, often with RP, fever and macrocytosis.")}
${qa("Specialist", "McAdam criteria threshold?", "At least 3 of 6 clinical features.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no RP section). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Relapsing Polychondritis. Full review Nov 2024. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/autoimmune-rheumatic-disorders/relapsing-polychondritis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Zhou P, Yu W, Ma J, Zhang W, Dong Y, He C. Diagnosis and treatment strategies for airway involvement in relapsing polychondritis: a comprehensive review. Front Immunol 2026;17:1843988. <a href="https://doi.org/10.3389/fimmu.2026.1843988" target="_blank" rel="noopener">doi:10.3389/fimmu.2026.1843988</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No RP section"],
["Merck RP", "<span class='pass'>Read directly</span>", "Nov 2024"],
["Zhou 2026 review", "<span class='pass'>Read (first half verbatim)</span>", "DOI Crossref-verified"],
["Colchicine, dapsone, methotrexate doses", "<span class='unv'>1 source</span>", "Merck only"],
["Prednisolone dose", "<span class='unv'>Not read</span>", "Neither source gives a dose"],
["Calculator", "<span class='pass'>Tested</span>", "rpplan"]], "qc")}` }
]
});
