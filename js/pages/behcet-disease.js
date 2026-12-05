/* Behçet disease — adults (occasionally children).
   NEW page (batch N-47, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026:
   (1) Merck Manual Professional — Behçet Disease (Villa-Forte; Full Review Dec 2024): multisystem relapsing chronic vasculitis of small and
   large arteries and/or veins with mucosal inflammation; arterial and venous thrombosis; near equal sex but worse in men; onset usually
   20s; occasionally children; commonest along the silk route (Mediterranean to China); HLA-B51 major risk factor (> 15% prevalence in
   Europe, Middle East, Far East); neutrophil infiltration, nothing pathognomonic; recurrent painful oral ulcers in almost all (usually
   first), round/oval 2–10 mm, shallow or deep with yellow necrotic centre, often clustered, last 1–2 weeks; genital ulcers on penis,
   scrotum, vulva (painful), vagina (little pain); skin — acneiform lesions, nodules, erythema nodosum, superficial thrombophlebitis,
   pyoderma gangrenosum-type, palpable purpura; pathergy; eyes 25–75% — relapsing uveitis/iridocyclitis (pain, photophobia, red eye),
   hypopyon, bilateral episodic panuveitis, choroiditis, retinal vasculitis, vascular occlusion, optic neuritis → blindness; arthralgia/
   arthritis of knees and large joints in 50%, mild, non-destructive; sacroiliitis; arterial thrombosis, aneurysm, pseudoaneurysm,
   haemorrhage, stenosis; large-vessel disease recognised in 3–5% in life, one-third at autopsy; aortic and pulmonary artery aneurysms can
   rupture; pulmonary artery–bronchus fistula → haemoptysis; superficial and deep venous thrombosis incl. IVC, SVC, hepatic veins
   (Budd-Chiari), dural sinuses; CNS — parenchymal (pyramidal signs), MS-like small-vessel, aseptic meningitis/meningoencephalitis, dural
   sinus thrombosis; later personality change, dementia; peripheral neuropathy uncommon; GI — ileal and colonic ulcers resembling Crohn;
   fever, malaise; diagnosis clinical, often delayed; international criteria: recurrent oral ulcers (3 times in 1 year) + 2 of recurrent
   genital ulcers, eye lesions, skin lesions, positive pathergy (erythematous induration with sterile pustule 24–48 h after sterile needle
   prick in forearm); FBC, ESR/CRP, albumin, protein — nonspecific inflammation; DDx reactive arthritis, SLE, Crohn, UC, periodic fever
   syndromes, herpes simplex; treatment — topical corticosteroids, local anaesthetics, sucralfate for mucosal; corticosteroids do not alter
   relapse frequency; high-dose prednisone 60–80 mg daily for some severe uveitis/CNS; colchicine 0.6 mg twice daily (oral/genital ulcers,
   erythema nodosum, arthralgia); apremilast; dapsone 50–100 mg daily (test G6PD first); azathioprine 2.5 mg/kg daily (mucocutaneous,
   eye); TNF inhibitors (etanercept, adalimumab, infliximab) if colchicine fails, GI and refractory eye disease; thalidomide rarely;
   interferon alfa-2a; eye — with ophthalmologist; azathioprine, methotrexate 15–25 mg weekly, cyclosporine 5–10 mg/kg daily, infliximab/
   adalimumab; refractory/life-threatening/CNS — cyclophosphamide, TNF inhibitors (IV cyclophosphamide trend to longer event-free survival
   than azathioprine in severe neuro disease); immunosuppressants prevent recurrent venous thrombosis; unclear if anticoagulation does;
   anticoagulation contraindicated with pulmonary artery aneurysm; prognosis — waxing/waning; worse in young men, HLA-B51; mucocutaneous,
   eye and joint worst early; CNS and large-vessel later; deaths from neuro, vascular (aneurysm), GI disease; many remit.
   (2) MedlinePlus Genetics — Behçet disease: genital ulcers in ~75% (scrotum, labia); acne-like pustules; uveitis in more than half, more
   common in younger people and men; joint involvement one at a time; CNS headaches, confusion, memory loss, speech, balance; intestinal
   perforation; onset usually 20s–30s.
   Bhutan STG 2024: no Behçet section (grep 6 Dec 2026). NEML 2025: prednisolone, methotrexate, cyclosporin, dapsone, cyclophosphamide
   listed; colchicine and azathioprine not found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "behcet-disease",
title: "Behçet Disease",
subtitle: "Recurrent mouth ulcers plus genital ulcers, red painful eyes, acne-like spots or a needle-prick pustule — a relapsing vasculitis that can blind, clot veins and burst pulmonary aneurysms",
age: "Adult (occasionally child)", specs: ["rheum", "medicine", "eye", "derm"],
keywords: ["Behcet disease", "Behçet", "Behcet syndrome", "recurrent oral ulcers", "aphthous ulcers recurrent", "genital ulcers", "orogenital ulcers", "uveitis hypopyon", "panuveitis", "retinal vasculitis", "pathergy test", "HLA-B51", "silk road disease", "vasculitis variable vessel", "pulmonary artery aneurysm", "Budd-Chiari", "dural sinus thrombosis", "neuro-Behcet", "intestinal Behcet", "colchicine", "apremilast"],
related: ["vasculitis-adult", "uveitis", "crohns-adult", "uc-adult", "sle-adult", "reactive-arthritis", "vte-adult", "sti-adult", "ms-adult", "headache-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2024",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Young adult with recurrent painful mouth ulcers (2–10 mm, yellow base, 1–2 weeks) plus genital ulcers, uveitis, skin lesions (acne-like, erythema nodosum) or arthritis ${r(1)}.</p></div>
<div><h4>Criteria</h4><p>Oral ulcers ≥ 3 times in 1 year + 2 of: recurrent genital ulcers, eye lesions, skin lesions, positive pathergy test ${r(1)}.</p></div>
<div><h4>Danger</h4><p>Panuveitis and retinal vasculitis (blindness), venous thrombosis (incl. Budd-Chiari, dural sinus), arterial/pulmonary aneurysm, CNS and gut disease ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Mucosal: topical steroid, ${dr("colchicine")}, apremilast, dapsone. Eye: ${dr("azathioprine")}, ${dr("methotrexate")}, ciclosporin, anti-TNF. Severe: ${dr("cyclophosphamide")} or anti-TNF ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on Behçet disease ${r(3)}. Bhutan lies near the eastern end of the high-prevalence "silk route" belt, but local frequency is unknown ${LB.exp("BEHCET FREQUENCY SOUTH ASIA")}. NEML 2025 lists ${dr("prednisolone")}, ${dr("methotrexate")}, cyclosporin, dapsone and ${dr("cyclophosphamide")}; colchicine and azathioprine were not found ${r(4)}. Any red painful eye with mouth ulcers needs same-week ophthalmology ${LB.loc()} ${P("uveitis", "Uveitis")}. Before calling recurrent genital ulcers Behçet, exclude herpes and other STIs ${r(1)} ${P("sti-adult", "STI")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["Nature", "Relapsing, chronic multisystem vasculitis of arteries and veins of any size, with mucosal inflammation and thrombosis " + r(1)],
["Who", "Usually onset in the 20s (20s–30s); equal sex but more severe in men; occasionally children " + r(1) + " " + r(2)],
["Where", "Commonest along the silk route from the Mediterranean to China; uncommon in the USA " + r(1)],
["Genetics", "HLA-B51 is the major risk factor " + r(1)],
["Course", "Waxing and waning; many eventually remit " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Cause unknown; immunological (including autoimmune) and viral or bacterial triggers are suggested on an HLA-B51 background. Biopsies of oral ulcers, erythema nodosum and pathergy lesions show neutrophil infiltration but nothing pathognomonic. Perivascular and endovascular inflammation leads to in-situ thrombosis, aneurysm and pseudoaneurysm more often than stenosis or occlusion ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Anticoagulation for venous thrombosis", "Immunosuppressants prevent recurrence; benefit of anticoagulation unclear; <b>contraindicated with pulmonary artery aneurysm</b> " + r(1) + " " + P("vte-adult", "VTE")],
["Corticosteroids", "Relieve oral/eye lesions but do not reduce relapse frequency " + r(1)],
["Evidence base", "Limited, mostly cross-sectional data " + r(1)],
["Eye involvement rate", "25–75% depending on population " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["System", "Features"], [
["Mouth (almost all)", "Recurrent painful round/oval ulcers 2–10 mm, yellow necrotic centre, often clustered, heal in 1–2 weeks; usually the first sign " + r(1)],
["Genitals (~75%)", "Scrotum, penis, vulva (painful); vaginal ulcers may be painless " + r(1) + " " + r(2)],
["Skin", "Acneiform pustules, nodules, erythema nodosum, superficial thrombophlebitis, pyoderma gangrenosum-like, palpable purpura; pathergy " + r(1)],
["Eye (25–75%)", "Relapsing uveitis/iridocyclitis — pain, photophobia, red eye; hypopyon; bilateral episodic panuveitis; retinal vasculitis, vascular occlusion, optic neuritis → blindness " + r(1) + " " + P("uveitis", "Uveitis")],
["Joints (50%)", "Mild non-destructive arthralgia/arthritis of knees and large joints, often one at a time; sacroiliitis " + r(1) + " " + r(2)],
["Veins", "Superficial and deep thrombosis; IVC, SVC, hepatic veins (Budd-Chiari), dural sinuses " + r(1)],
["Arteries", "Thrombosis, aneurysm, pseudoaneurysm, haemorrhage; aortic and pulmonary aneurysms can rupture; haemoptysis from pulmonary artery–bronchus fistula " + r(1)],
["Nervous system", "Pyramidal signs, MS-like lesions, aseptic meningitis/meningoencephalitis, dural sinus thrombosis; later personality change, dementia; neuropathy uncommon " + r(1)],
["Gut", "Ileal and colonic ulcers mimicking Crohn disease; perforation " + r(1) + " " + r(2)],
["General", "Fever, malaise " + r(1)]
])}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Simple recurrent aphthous stomatitis", "Mouth only, no other system " + LB.exp("RAS VS BEHCET")],
["Herpes simplex", "Grouped vesicles, PCR/swab positive " + r(1) + " " + P("sti-adult", "STI")],
["Reactive arthritis", "Preceding GI/GU infection, conjunctivitis, urethritis " + r(1) + " " + P("reactive-arthritis", "Reactive arthritis")],
["SLE", "ANA, cytopenias, renal disease " + r(1) + " " + P("sle-adult", "SLE")],
["Crohn disease / ulcerative colitis", "Bowel ulcers; Behçet adds genital ulcers, uveitis, pathergy " + r(1) + " " + P("crohns-adult", "Crohn disease") + " " + P("uc-adult", "UC")],
["Periodic fever syndromes", "Stereotyped febrile episodes " + r(1)],
["Multiple sclerosis (for neuro-Behçet)", "No orogenital ulcers " + r(1) + " " + P("ms-adult", "MS")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Diagnosis is <b>clinical</b> — use the international criteria ${r(1)}.</li>
<li><b>Pathergy test:</b> sterile needle prick into forearm skin; positive if an erythematous induration with a sterile pustule appears at 24–48 hours ${r(1)}.</li>
<li>FBC, ESR/CRP, albumin, total protein — nonspecific inflammation (raised ESR, CRP, α2- and γ-globulins, mild leukocytosis) ${r(1)}.</li>
<li>Slit-lamp and fundus examination for uveitis and retinal vasculitis ${r(1)}.</li>
<li>Targeted imaging: Doppler for DVT; CT/MR angiography for aneurysm; MRI/MR venography for CNS disease; colonoscopy for GI symptoms ${r(1)} ${LB.exp("BEHCET IMAGING CHOICES")}.</li>
<li>Herpes swab/PCR of genital ulcers; G6PD before dapsone ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Behçet criteria and treatment helper", html: `<div class="calc" data-calc="behcetcrit"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Mucocutaneous disease</h4>
<ul>
<li>Topical corticosteroids, local anaesthetics, sucralfate ${r(1)}.</li>
<li>${dr("colchicine")} 0.6 mg twice daily — fewer/milder oral and genital ulcers; erythema nodosum, arthralgia ${r(1)}.</li>
<li>Apremilast — fewer and less painful oral ulcers ${r(1)}.</li>
<li>Dapsone 50–100 mg daily (check G6PD first) ${r(1)}.</li>
<li>${dr("azathioprine")} 2.5 mg/kg daily ${r(1)}.</li>
<li>TNF inhibitors if colchicine fails; thalidomide rarely; interferon alfa-2a ${r(1)}.</li>
</ul>
<h4>Eye disease — with an ophthalmologist</h4>
<ul>
<li>Sight-threatening posterior uveitis: high-dose corticosteroid (e.g. ${dr("prednisolone")} 60–80 mg daily) plus an immunosuppressant ${r(1)}.</li>
<li>Azathioprine 2.5 mg/kg daily (preserves vision, prevents new lesions); ${dr("methotrexate")} 15–25 mg weekly; ${dr("ciclosporin")} 5–10 mg/kg daily for severe/refractory; infliximab or adalimumab; interferon alfa-2a ${r(1)}.</li>
</ul>
<h4>Vascular, CNS, GI or life-threatening disease</h4>
<ul>
<li>${dr("cyclophosphamide")} (IV) or TNF inhibitors; infliximab acts fast; anti-TNF + azathioprine for severe GI/eye attacks ${r(1)}.</li>
<li>Venous thrombosis: immunosuppression prevents recurrence; anticoagulation of uncertain value and <b>never with pulmonary artery aneurysm</b> ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("colchicine"), "Mucocutaneous ulcers, erythema nodosum, arthralgia (not on NEML) " + r(1)],
["Dapsone", "Oral/genital lesions; G6PD test first " + r(1)],
[dr("azathioprine"), "Mucocutaneous and eye disease " + r(1)],
[dr("methotrexate"), "Eye inflammation " + r(1)],
[dr("ciclosporin"), "Severe/refractory uveitis " + r(1)],
[dr("prednisolone"), "Severe uveitis/CNS (high dose) " + r(1)],
[dr("cyclophosphamide"), "CNS, pulmonary aneurysm, refractory disease " + r(1)],
["Apremilast; anti-TNF (infliximab, adalimumab, etanercept); interferon alfa-2a; thalidomide", "Specialist options " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Young men:</b> more severe disease, higher mortality ${r(1)}.</li>
<li><b>Children:</b> occasional; same principles ${r(1)} ${LB.exp("PAEDIATRIC BEHCET DOSING")}.</li>
<li><b>Pregnancy:</b> drug choice limited (methotrexate, thalidomide contraindicated) ${LB.exp("BEHCET PREGNANCY DRUGS")}.</li>
<li><b>Haemoptysis in a known patient:</b> pulmonary artery aneurysm until proven otherwise — no anticoagulation ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Young man with mouth ulcers, scrotal ulcer and blurred vision", "Urgent ophthalmology; azathioprine ± high-dose steroid; anti-TNF if severe " + r(1)],
["Known Behçet with haemoptysis", "CT angiography for pulmonary aneurysm; no anticoagulation; cyclophosphamide/anti-TNF " + r(1)],
["DVT in Behçet", "Immunosuppress; anticoagulation uncertain — exclude pulmonary aneurysm first " + r(1)],
["Headache, fever, neck stiffness, sterile CSF", "Neuro-Behçet (aseptic meningitis) or dural sinus thrombosis — MRI/MRV " + r(1)],
["Recurrent genital ulcers only", "Exclude herpes/STI before labelling " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Blindness; venous and arterial thrombosis; ruptured aortic/pulmonary aneurysm; CNS damage and dementia; bowel perforation ${r(1)} ${r(2)}.</li>
<li>Mucocutaneous, eye and joint disease worst early; CNS and large-vessel disease later ${r(1)}.</li>
<li>Death mostly from neurological, vascular or GI disease; risk highest in young men, arterial disease, frequent flares ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Regular eye examination with ophthalmology ${r(1)} ${LB.exp("BEHCET EYE REVIEW INTERVAL")}.</li>
<li>Drug monitoring: FBC/LFT on azathioprine, methotrexate; renal function and BP on ciclosporin ${LB.exp("IMMUNOSUPPRESSANT MONITORING")}.</li>
<li>Ask at each visit about new eye, neurological, vascular or GI symptoms ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Recurrent oral ulcers (≥ 3 in a year)", [F.s("Look for genital ulcers, eye, skin lesions; pathergy test; exclude herpes"), F.a, F.d("≥ 2 additional criteria?"), F.a, F.b([["Yes", F.s("Behçet disease: grade organ involvement")], ["No", F.s("Recurrent aphthous ulcers — review if new features")]]), F.a, F.s("Mucosal → colchicine/apremilast/dapsone; Eye → azathioprine ± steroid, anti-TNF"), F.a, F.e("CNS, aneurysm, GI or major vessel → cyclophosphamide or anti-TNF; no anticoagulation with pulmonary aneurysm")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating red eye as conjunctivitis", "Panuveitis → blindness", "Slit-lamp for any red painful eye " + r(1)],
["Anticoagulating with haemoptysis", "Fatal aneurysm bleed", "Image pulmonary arteries first " + r(1)],
["Dapsone without G6PD test", "Haemolysis", "Test first " + r(1)],
["Relying on steroids alone", "Relapses continue", "Add steroid-sparing therapy " + r(1)],
["Missing herpes", "Wrong diagnosis", "Swab genital ulcers " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Core criterion?", "Recurrent oral ulcers at least 3 times in a year.")}
${qa("Intern/MO", "How is the pathergy test read?", "Red induration with a sterile pustule 24–48 h after a sterile needle prick.")}
${qa("Registrar", "HLA type linked to Behçet?", "HLA-B51.")}
${qa("Registrar", "First-line drug for oral and genital ulcers?", "Colchicine (also apremilast, dapsone, topical steroids).")}
${qa("Specialist", "When is anticoagulation contraindicated?", "With pulmonary artery aneurysm.")}
${qa("Specialist", "Drugs for severe neuro-Behçet?", "IV cyclophosphamide or TNF inhibitors.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Behçet Disease. Villa-Forte A. Dec 2024. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/beh%C3%A7et-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">MedlinePlus Genetics. Behçet disease. <a href="https://medlineplus.gov/genetics/condition/behcet-disease/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no Behçet section.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck Behçet disease", "<span class='pass'>Read</span>", "Dec 2024"],
["MedlinePlus Genetics", "<span class='pass'>Read</span>", ""],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section"],
["Imaging choices, monitoring, pregnancy, local frequency", "<span class='warn'>Open</span>", "Not in sources; marked for review"]
])}` }
]
});
})();
