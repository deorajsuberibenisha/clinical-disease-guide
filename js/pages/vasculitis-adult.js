/* Systemic vasculitis — adults (ANCA-associated vasculitis/GPA, Takayasu, polyarteritis, cutaneous small-vessel). NEW page (batch N-17, 4 Dec 2026, session f75a768b).
   Sources read directly 4 Dec 2026: Merck Manual Professional — Overview of vasculitis (Dec 2024, updated Sept 2025: primary vs secondary (infection, drugs,
   toxins, SLE, cancer); classify by vessel size (Chapel Hill 2012); systemic symptoms; organ-threatening — alveolar haemorrhage, RPGN, mesenteric ischaemia,
   vision loss in GCA; skin — palpable purpura, urticaria, ulcers, livedo, nodules; suspect with ischaemia out of proportion to atherosclerotic risk or
   unexplained multi-organ illness; tests CBC, ESR/CRP, albumin, LFT, creatinine, fresh urine for RBC casts/protein; leukopenia/thrombocytopenia argue
   against primary vasculitis; ANCA only with moderate-high pretest probability, false positive in endocarditis; HBV/HCV, cryoglobulins, ANA/ENA,
   complements, blood cultures; biopsy; treatment — induction steroids + another immunosuppressant (rituximab or cyclophosphamide), severe AAV
   methylprednisolone 1 g IV ×3 days then prednisone 1 mg/kg tapered; non-organ-threatening AAV methotrexate weekly; maintenance; screen TB/HBV/HCV,
   consider PJP prophylaxis; prednisone ≥7.5 mg/day → calcium, vitamin D, bisphosphonate; stress-dose steroids); GPA (May 2025: incidence ~11.8/million
   UK, mean onset 40; upper/lower airway + kidney; saddle nose, crusting, septal perforation, subglottic stenosis, ear/eye involvement; induction
   rituximab preferred over cyclophosphamide; cyclophosphamide → methotrexate/azathioprine at 3–6 months; plasma exchange no mortality/ESKD benefit;
   rituximab maintenance fewer relapses than azathioprine); Takayasu arteritis (Sept 2025: most common in Asia, F:M 8:1, onset 15–30 y; arch branches,
   renal arteries, pulmonary arteries in half; absent/asymmetric pulses, BP difference, bruits, claudication, TIA/stroke, hypertension; MRA/angiography;
   steroids + immunosuppressants, bypass for organ-threatening ischaemia). EULAR 2022 AAV update NOT read (Europe PMC 503 at time of writing).
   PAN–hepatitis B link and the GCA details: see pmr-gca-adult page; PAN features marked standard. Covers remaining-list item 'Vasculitis'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "vasculitis-adult",
title: "Systemic Vasculitis — Adults",
subtitle: "Fever, weight loss and multi-organ trouble with purpura, haematuria, haemoptysis, mononeuritis or missing pulses: think vessel size, exclude infection and endocarditis, check fresh urine, act fast for lung haemorrhage and rapidly failing kidneys",
age: "Adult", specs: ["rheum", "medicine", "neph"],
keywords: ["vasculitis", "ANCA", "ANCA-associated vasculitis", "granulomatosis with polyangiitis", "GPA", "Wegener", "microscopic polyangiitis", "EGPA", "Churg-Strauss", "Takayasu arteritis", "pulseless disease", "polyarteritis nodosa", "PAN", "palpable purpura", "leukocytoclastic vasculitis", "pulmonary renal syndrome", "rapidly progressive glomerulonephritis", "mononeuritis multiplex", "rituximab", "cyclophosphamide"],
related: ["pmr-gca-adult", "sle-adult", "glomerular-adult", "aki-adult", "haemoptysis-adult", "hsp-child", "kawasaki-child", "endocarditis-adult", "hepatitis-adult", "uveitis"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Vasculitis is inflammation of blood vessel walls causing ischaemia and organ damage. It may be primary or secondary to infection, drugs, SLE or cancer. Presentation depends on the size of vessel involved ${r(1)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Unexplained multi-organ illness with fever/weight loss; palpable purpura; ischaemia out of proportion to atherosclerotic risk ${r(1)}.</p></div>
<div><h4>Emergencies</h4><p>Alveolar haemorrhage, rapidly progressive glomerulonephritis, mesenteric ischaemia, vision loss in GCA ${r(1)}.</p></div>
<div><h4>First tests</h4><p>FBC, ESR/CRP, creatinine, <b>fresh urine for blood/casts/protein</b>, LFT, albumin; then ANCA, HBV/HCV, ANA, blood cultures, biopsy ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Induction: steroids + rituximab or cyclophosphamide (severe); maintenance with a steroid-sparing drug ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Takayasu arteritis is most common in Asia, mainly young women ${r(3)}. Hepatitis B is common in the region, so test HBsAg in suspected polyarteritis ${r(1)} ${LB.loc()}. ANCA testing, biopsy and rituximab need referral; cyclophosphamide and methotrexate availability should be checked locally ${LB.loc()}. Always exclude TB and endocarditis before heavy immunosuppression.</p>`)}
` },

{ id: "overview", title: "Classification (by vessel size)", html: `
${tbl(["Vessel size", "Examples", "Typical features"], [
["Large", "Giant cell arteritis, Takayasu arteritis", "Headache/jaw claudication (GCA); absent pulses, BP difference, bruits, claudication (Takayasu) " + r(1) + " " + r(3) + " " + P("pmr-gca-adult", "GCA")],
["Medium", "Polyarteritis nodosa, Kawasaki", "Nodules, livedo, mononeuritis, renal infarcts, hypertension, gut ischaemia " + LB.exp("PAN FEATURES STANDARD") + " " + P("kawasaki-child", "Kawasaki")],
["Small — ANCA", "GPA, microscopic polyangiitis, EGPA", "Sinus/ear/lung/kidney (GPA); asthma + eosinophilia (EGPA) " + r(2)],
["Small — immune complex", "IgA vasculitis (HSP), cryoglobulinaemic, hypersensitivity", "Palpable purpura, arthritis, nephritis " + r(1) + " " + P("hsp-child", "IgA vasculitis")]
])}
<p>Takayasu: F:M 8:1, onset 15–30 years ${r(3)}. GPA: mean onset 40 years, incidence ~12/million/year (UK) ${r(2)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Vasculitis", [F.s("Immune attack on vessel wall (ANCA, immune complexes, T cells/granulomas)"), F.a, F.s("Wall necrosis, thickening, thrombosis"), F.a, F.s("Narrowing/occlusion or aneurysm"), F.a, F.e("Ischaemia: kidney, lung, nerve, gut, skin, brain")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position", "This guide"], [
["Induction in severe AAV", "Rituximab preferred over cyclophosphamide (fewer adverse effects, similar efficacy) " + r(2), "Use what is available; cyclophosphamide where rituximab is not"],
["Plasma exchange", "No reduction in death/ESKD " + r(2), "Specialist decision"],
["ANCA testing", "Only with moderate–high pretest probability; false positives in endocarditis " + r(1), "Don't screen with ANCA"],
["EULAR 2022 AAV update", "Not read", LB.exp("NOT VERIFIED")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Systemic: fever, night sweats, fatigue, weight loss, arthralgia/arthritis ${r(1)}.</li>
<li>Skin: palpable purpura, urticaria, ulcers, livedo reticularis, nodules ${r(1)}.</li>
<li>GPA: chronic sinusitis, crusting, epistaxis, saddle nose, subglottic stenosis, otitis/hearing loss, red eye, lung nodules/cavities, haemoptysis, glomerulonephritis, mononeuritis multiplex ${r(2)}.</li>
<li>Takayasu: arm claudication, absent/unequal pulses, BP difference between arms, bruits, hypertension (renal artery), TIA/stroke ${r(3)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 42-year-old man has 3 months of blocked, crusting nose and bloody discharge despite several antibiotic courses, now cough with haemoptysis, ankle oedema and BP 160/100. Urine: blood 3+, protein 2+; creatinine rising. → Suspect GPA with pulmonary–renal syndrome: <b>emergency admission</b>, ANCA, chest imaging, renal referral, high-dose steroids after excluding infection ${r(2)} ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Infective endocarditis", "Murmur, blood cultures; can give positive ANCA " + P("endocarditis-adult", "Endocarditis")],
["Tuberculosis", "Cavities, sputum " + P("tb-adult", "TB")],
["SLE", "ANA, low complement " + P("sle-adult", "SLE")],
["Thrombocytopenic purpura", "Low platelets (not typical of vasculitis) " + P("itp", "ITP")],
["Atherosclerosis / emboli", "Older, risk factors " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>FBC, ESR/CRP, creatinine, LFT, albumin; <b>fresh urine dipstick and microscopy</b> (RBC casts, protein) at every visit ${r(1)}.</li>
<li>ANCA (immunofluorescence + PR3/MPO ELISA) when probability is moderate–high ${r(1)}.</li>
<li>HBsAg/anti-HBc, HCV antibody, cryoglobulins, ANA/ENA, complements, blood cultures, protein electrophoresis ${r(1)}.</li>
<li>Chest X-ray/CT (nodules, cavities, haemorrhage); MR angiography or arteriography for Takayasu ${r(2)} ${r(3)}.</li>
<li>Biopsy of affected tissue (skin, kidney, nasal) whenever possible ${r(1)}.</li>
<li>Before immunosuppression: TB, HBV, HCV screening ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Vasculitis pattern and urgency helper", html: `<div class="calc" data-calc="vascpath"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Secondary vasculitis ${r(1)}</h3>
<ul><li>Treat the cause (e.g. hepatitis C, infection) or stop the drug.</li></ul>
<h3>Primary — induction ${r(1)} ${r(2)}</h3>
<ul>
<li><b>Organ- or life-threatening</b> (alveolar haemorrhage, RPGN, mesenteric ischaemia, motor mononeuritis): admit; methylprednisolone 1 g IV daily ×3, then prednisolone 1 mg/kg/day tapered, plus rituximab or ${dr("cyclophosphamide")}.</li>
<li><b>Non-organ-threatening AAV:</b> steroids + weekly ${dr("methotrexate")} (with folic acid) or rituximab.</li>
<li>Takayasu: steroids + immunosuppressant; bypass/vascular intervention for organ-threatening ischaemia ${r(3)}.</li>
</ul>
<h3>Maintenance ${r(2)}</h3>
<ul><li>Taper steroids to lowest dose/stop; rituximab, methotrexate, ${dr("azathioprine")} or mycophenolate for 1 year to several years; cyclophosphamide switched to methotrexate/azathioprine after 3–6 months.</li></ul>
<h3>Protect the patient ${r(1)}</h3>
<ul>
<li>Consider Pneumocystis prophylaxis (${dr("cotrimoxazole")}) with potent/prolonged immunosuppression.</li>
<li>Prednisolone ≥7.5 mg/day: calcium, vitamin D and a bisphosphonate (${dr("alendronate")}); stress-dose steroids for surgery/illness ${P("adrenal-insufficiency", "Adrenal insufficiency")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use"], [
[dr("prednisolone"), "Induction (1 mg/kg/day) and taper " + r(1)],
[dr("methylprednisolone"), "Pulse 1 g IV ×3 days, severe disease " + r(1)],
[dr("cyclophosphamide"), "Severe induction (specialist); cystitis, infertility, bladder cancer risk " + r(2)],
[dr("methotrexate"), "Non-severe induction, maintenance " + r(1) + " " + r(2)],
[dr("azathioprine"), "Maintenance " + r(2)],
["Rituximab", "Induction and maintenance (specialist) " + r(2)],
[dr("cotrimoxazole"), "PJP prophylaxis " + r(1)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Young women:</b> Takayasu — check both arm BPs and pulses ${r(3)}.</li><li><b>Children:</b> IgA vasculitis (HSP) and Kawasaki ${P("hsp-child", "IgA vasculitis")} ${P("kawasaki-child", "Kawasaki")}.</li><li><b>Pregnancy:</b> cyclophosphamide and methotrexate are teratogenic — specialist ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Haemoptysis + haematuria + rising creatinine", "Pulmonary–renal syndrome — emergency admission " + r(1)],
["Positive ANCA in a febrile patient with a murmur", "Exclude endocarditis first " + r(1)],
["Young woman, no radial pulse, BP 150/90 one arm, 100/60 other", "Suspect Takayasu — MRA, refer " + r(3)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Kidney failure, lung haemorrhage, stroke, blindness, gut infarction, aneurysm; treatment-related infection, osteoporosis, diabetes, bladder toxicity ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Regular BP, creatinine, urine dipstick, FBC and drug monitoring; watch for relapse (common in GPA) ${r(2)} ${LB.exp("INTERVALS STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected vasculitis", [F.d("Organ-threatening (lung bleed, RPGN, gut, vision)?"), F.a, F.b([["Yes", F.s("Admit, pulse steroids, specialist")], ["No", F.s("Work-up: urine, bloods, ANCA, HBV/HCV, cultures, biopsy")]]), F.a, F.s("Exclude infection/TB/endocarditis/drugs"), F.a, F.e("Induction → maintenance; bone and infection protection")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Skipping urine dipstick", "Silent glomerulonephritis missed", "Fresh urine every time " + r(1)],
["Steroids before excluding infection", "Endocarditis/TB worsened", "Cultures, TB screen " + r(1)],
["Repeated antibiotics for crusting sinusitis", "GPA missed", "Think GPA " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Bedside test that must not be missed?", "Urine dipstick/microscopy for blood and protein.")}
${qa("Intern/MO", "Which vasculitis is common in young Asian women?", "Takayasu arteritis.")}
${qa("Registrar", "Induction for severe ANCA vasculitis?", "High-dose steroids plus rituximab or cyclophosphamide.")}
${qa("Specialist", "Infection that can mimic AAV with positive ANCA?", "Infective endocarditis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Overview of vasculitis. Dec 2024, updated Sept 2025. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/overview-of-vasculitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Granulomatosis with polyangiitis. Updated May 2025. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/granulomatosis-with-polyangiitis-gpa" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Takayasu arteritis. Updated Sept 2025. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/takayasu-arteritis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck overview, GPA, Takayasu", "<span class='pass'>Read</span>", "2024–2025"], ["EULAR 2022 AAV", "<span class='unv'>Not read</span>", "Europe PMC unavailable"], ["PAN features", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
