/* Systemic lupus erythematosus (SLE) — adults (child/pregnancy notes). NEW page (batch N-13, 4 Dec 2026, session f75a768b).
   Sources read directly: EULAR recommendations for the management of SLE: 2023 update (Fanouriakis A, et al. Ann Rheum Dis 2024;83:15–29,
   doi:10.1136/ard-2023-224762 — abstract read: 5 principles, 13 recommendations; hydroxychloroquine for ALL at target 5 mg/kg real body weight/day;
   glucocorticoids as bridging, maintenance ≤5 mg/day prednisone equivalent and withdraw when possible; prompt methotrexate, azathioprine,
   mycophenolate and/or belimumab/anifrolumab to allow tapering; cyclophosphamide for organ-threatening, rituximab for refractory; lupus nephritis:
   GC + mycophenolate or low-dose IV cyclophosphamide, add belimumab or calcineurin inhibitor; prevention of infection, osteoporosis, CVD);
   Merck Manual Professional — SLE (Yaseen, Nov 2024, updated Feb 2025: joints ~90%, nonerosive; malar rash sparing nasolabial folds, oral/palatal
   ulcers, alopecia; tests ANA, ENA incl. anti-dsDNA/Sm/Ro/La, C3/C4, CBC, urinalysis with sediment, renal/liver; ANA >95% sensitive but non-specific;
   2019 EULAR/ACR classification table (entry ANA ≥1:80, weights 2–10, ≥10 with ≥1 clinical criterion); mild-moderate vs severe; HCQ 5 mg/kg max 400 mg
   with baseline and yearly eye checks, caution G6PD; NSAIDs short-term). NEML 2025: hydroxychloroquine 200 mg, prednisolone, methylprednisolone,
   methotrexate, mycophenolate (RRH/NRH), cyclophosphamide; no azathioprine, no belimumab/anifrolumab. Covers remaining-list item 'Systemic lupus
   erythematosus'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "sle-adult",
title: "Systemic Lupus Erythematosus (SLE)",
subtitle: "A young woman with joint pains, rash, mouth ulcers, fever or protein in the urine: check ANA, anti-dsDNA, complements, blood count and urine, start hydroxychloroquine for everyone, use steroids briefly, and watch the kidneys",
age: "Adult (child & pregnancy notes)", specs: ["rheum", "medicine", "neph", "derm"],
keywords: ["SLE", "systemic lupus erythematosus", "lupus", "malar rash", "butterfly rash", "ANA", "anti-dsDNA", "anti-Smith", "low complement", "lupus nephritis", "hydroxychloroquine", "antiphospholipid syndrome", "EULAR ACR 2019 criteria", "photosensitivity", "oral ulcers", "Jaccoud arthropathy"],
related: ["ra-adult", "glomerular-adult", "pericarditis-adult", "itp", "vte-adult", "preeclampsia-preg", "uveitis", "aki-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">SLE is a multisystem autoimmune disease, mostly in young women, that runs in flares. <b>Hydroxychloroquine for every patient</b> reduces flares and deaths; steroids are a bridge, not a maintenance plan ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Joint pain (~90%), malar rash sparing the nasolabial folds, oral/palatal ulcers, hair loss, fever, serositis, cytopenias, proteinuria ${r(2)}.</p></div>
<div><h4>Test</h4><p>ANA (≥1:80 needed for classification), anti-dsDNA, anti-Sm, C3/C4, FBC, urinalysis with sediment, creatinine ${r(2)}.</p></div>
<div><h4>Treat</h4><p>${dr("hydroxychloroquine")} 5 mg/kg/day (max 400 mg); bridging steroid, then ≤5 mg/day or stop; add steroid-sparing drugs early ${r(1)} ${r(2)}.</p></div>
<div><h4>Danger</h4><p>Nephritis, CNS lupus, severe cytopenia, vasculitis — urgent specialist; infection is the big mimic ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hydroxychloroquine, prednisolone, methotrexate, cyclophosphamide and (at referral hospitals) mycophenolate are on the NEML; azathioprine and biologics are not ${r(3)}. ANA/anti-dsDNA testing and renal biopsy are at JDWNRH ${LB.loc()}. Always exclude TB and other infections before high-dose steroids ${LB.exp("STANDARD")}.</p>`)}
` },

{ id: "overview", title: "Classification (EULAR/ACR 2019)", html: `
<p>Entry criterion: ANA ≥1:80. Within each domain count only the highest weight. Classified as SLE if total ≥10 with at least one clinical criterion ${r(2)}.</p>
${tbl(["Domain", "Criterion (weight)"], [
["Constitutional", "Fever &gt;38 °C (2)"],
["Haematologic", "Leucopenia &lt;4000 (3); thrombocytopenia &lt;100,000 (4); autoimmune haemolysis (4)"],
["Neuropsychiatric", "Delirium (2); psychosis (3); seizure (5)"],
["Mucocutaneous", "Non-scarring alopecia (2); oral ulcers (2); subacute cutaneous or discoid lupus (4); acute cutaneous lupus (6)"],
["Serosal", "Pleural or pericardial effusion (5); acute pericarditis (6)"],
["Musculoskeletal", "Joint involvement (6)"],
["Renal", "Proteinuria &gt;0.5 g/24 h (4); biopsy class II or V (8); class III or IV (10)"],
["Antiphospholipid", "Anticardiolipin, anti-β2GP1 or lupus anticoagulant (2)"],
["Complement", "Low C3 or C4 (3); low C3 and C4 (4)"],
["SLE-specific antibodies", "Anti-dsDNA or anti-Smith (6)"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("SLE", [F.s("Genetic + hormonal + environmental (UV, drugs) triggers"), F.a, F.s("Autoantibodies and immune complexes; complement consumed"), F.a, F.e("Inflammation of skin, joints, kidneys, serosa, blood, brain")])} <p>${LB.exp("STANDARD")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "EULAR 2023", "Local reality", "This guide"], [
["Steroid-sparing", "Methotrexate, azathioprine, mycophenolate, belimumab, anifrolumab", "Methotrexate, mycophenolate (referral), cyclophosphamide only", "Use what is available early " + r(1) + " " + r(3)],
["Maintenance steroid", "≤5 mg/day, withdraw if possible", "Often left high", "Taper actively " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Joints: arthralgia to non-erosive polyarthritis; Jaccoud deformities in long-standing disease ${r(2)}.</li>
<li>Skin: malar rash sparing nasolabial folds, photosensitive rashes, discoid lesions, palatal ulcers, alopecia, vasculitic lesions ${r(2)}.</li>
<li>Serosa: pleurisy, pericarditis; kidney: proteinuria, haematuria, hypertension, oedema ${r(2)}.</li>
<li>Blood: anaemia, leucopenia, thrombocytopenia; nervous system: seizures, psychosis ${r(2)}.</li>
<li>Fever, fatigue, weight loss; flares ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 24-year-old woman from Trashiyangtse has painful swollen fingers, a red rash over her cheeks after farm work in the sun, and mouth ulcers. Urine shows 2+ protein. ANA 1:320, anti-dsDNA positive, low C3. <b>SLE with possible nephritis</b> (score ≥10): hydroxychloroquine, urine protein quantification and creatinine, urgent rheumatology/nephrology ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Rheumatoid arthritis", "Erosive, RF/anti-CCP " + P("ra-adult", "RA")],
["Infections (TB, endocarditis, HIV)", "Mimic SLE; cultures, TB tests " + r(2)],
["Drug-induced lupus", "Hydralazine, isoniazid, procainamide; anti-histone " + LB.exp("STANDARD")],
["Rosacea", "Papules/pustules, no atrophy " + r(2) + " " + P("acne-rosacea", "Rosacea")],
["Fibromyalgia with positive ANA", "Low-titre ANA alone is rarely significant " + r(2)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>ANA (immunofluorescence); if positive: anti-dsDNA, anti-Sm, anti-U1RNP, anti-Ro, anti-La ${r(2)}.</li>
<li>C3, C4; FBC; urinalysis with sediment; urine protein:creatinine; creatinine; liver tests ${r(2)}.</li>
<li>Antiphospholipid antibodies; renal biopsy for proteinuria &gt;0.5 g/day or active sediment ${r(1)} ${r(2)}.</li>
<li>Baseline eye examination before hydroxychloroquine; G6PD where relevant ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "SLE classification helper", html: `<div class="calc" data-calc="sleclass"></div>` },

{ id: "manage", title: "Management", html: `
<h3>All patients ${r(1)} ${r(2)}</h3>
<ul>
<li>${dr("hydroxychloroquine")} 5 mg/kg real body weight/day (max 400 mg); eye check at baseline and yearly.</li>
<li>Sun protection; vaccinations; bone and cardiovascular protection; treat hypertension and proteinuria ${r(1)}.</li>
</ul>
<h3>Mild–moderate (arthritis, rash, serositis) ${r(2)}</h3>
<ul><li>Short NSAID courses; topical steroid for skin; low-dose ${dr("prednisolone")} as a bridge; ${dr("methotrexate")} for joints/skin ${r(1)}.</li></ul>
<h3>Severe / organ-threatening ${r(1)}</h3>
<ul>
<li>IV ${dr("methylprednisolone")} pulses then oral steroid; ${dr("cyclophosphamide")} (low-dose IV) or mycophenolate for nephritis; rituximab for refractory disease.</li>
<li>Maintenance: taper steroid to ≤5 mg/day; continue steroid-sparing agent.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("hydroxychloroquine"), "All patients, 5 mg/kg/day (max 400 mg) " + r(1) + " " + r(2), "200 mg"],
[dr("prednisolone"), "Bridging; maintenance ≤5 mg/day " + r(1), "5, 20 mg"],
[dr("methylprednisolone"), "Severe flares IV " + r(1), "500 mg injection"],
[dr("methotrexate"), "Joints, skin " + r(1), "2.5 mg"],
["Mycophenolate", "Nephritis, steroid-sparing " + r(1), "RRH/NRH " + r(3)],
[dr("cyclophosphamide"), "Organ-threatening, nephritis " + r(1), "Injection, tablet"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Pregnancy:</b> plan when quiescent ≥6 months; continue hydroxychloroquine; stop mycophenolate/methotrexate beforehand; anti-Ro → fetal heart block monitoring; antiphospholipid → aspirin/heparin; pre-eclampsia risk ${LB.exp("PREGNANCY STANDARD")} ${P("preeclampsia-preg", "Pre-eclampsia")}.</li><li><b>Children:</b> more severe, more nephritis — paediatric rheumatology ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Fever in SLE on steroids", "Infection first — cultures, TB; then flare " + r(2)],
["Positive ANA, fatigue only", "Rarely significant; do not label lupus " + r(2)],
["Rising creatinine, active urine", "Urgent nephrology, biopsy " + r(1)],
["Unable to afford HCQ eye checks", "Still give HCQ; refer for yearly retinal exam"]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Lupus nephritis and kidney failure, thrombosis (antiphospholipid), infections, premature cardiovascular disease, osteoporosis, steroid toxicity, pregnancy loss ${r(1)} ${LB.exp("STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Every visit: BP, urinalysis, FBC, creatinine; anti-dsDNA and C3/C4 to track activity ${r(2)} ${LB.exp("INTERVAL STANDARD")}.</li><li>Yearly eye exam on hydroxychloroquine ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected SLE", [F.s("ANA → if ≥1:80, ENA, C3/C4, FBC, urine"), F.a, F.d("Score ≥10 with a clinical criterion?"), F.a, F.b([["Yes", F.e("Hydroxychloroquine; grade severity; specialist")], ["No", F.s("Consider other diagnoses; review")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Long-term moderate-dose steroids", "Damage, infection, bone loss", "≤5 mg/day; steroid-sparing " + r(1)],
["No urine check", "Silent nephritis", "Urinalysis every visit"],
["Stopping HCQ when well", "More flares and deaths", "Continue " + r(1) + " " + r(2)],
["Labelling every positive ANA as lupus", "Wrong treatment", "Use criteria " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Hydroxychloroquine target dose (EULAR 2023)?", "5 mg/kg real body weight per day (max 400 mg).")}
${qa("Intern/MO", "Entry criterion for EULAR/ACR 2019 classification?", "ANA ≥1:80.")}
${qa("Registrar", "Maximum maintenance steroid dose?", "≤5 mg/day prednisone equivalent, withdraw if possible.")}
${qa("Specialist", "Anchor drugs for active lupus nephritis?", "Glucocorticoids plus mycophenolate or low-dose IV cyclophosphamide; add belimumab or a calcineurin inhibitor.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fanouriakis A, et al. EULAR recommendations for the management of systemic lupus erythematosus: 2023 update. Ann Rheum Dis 2024;83(1):15–29. doi:10.1136/ard-2023-224762</li>
<li id="ref-2">Merck Manual Professional Edition. Systemic lupus erythematosus (Yaseen K, Nov 2024, updated Feb 2025), including the 2019 EULAR/ACR classification criteria (Aringer M, et al. Arthritis Rheumatol 2019;71:1400–12).</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["EULAR 2023", "<span class='pass'>Abstract read</span>", "Full text not open"], ["Merck SLE + criteria table", "<span class='pass'>Read</span>", "4 Dec 2026"], ["Pregnancy, follow-up intervals", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
