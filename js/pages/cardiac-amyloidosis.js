/* Cardiac amyloidosis (ATTR and AL cardiomyopathy) — NEW (batch N-207, 22 Dec 2026). Related: amyloidosis, hf-adult, cardiomyopathy-adult, myeloma-adult, aortic-stenosis, af-adult, carpal-tunnel-adult, bradycardia-heart-block, echocardiogram-interpretation, neuropathy-adult. Sources (search summaries): Cardiac amyloidosis diagnostic reviews (PMC8113330; Cleveland Clin J Med 84 suppl 3; PMC12450123 table; PMC10290871; UCL ehad139; JAHA PMC8200718 table; PMC10607607 figure; PMC7148180; ESC 365 Tc-99m bone scintigraphy; PMC8301515): bone-seeking tracers enable non-invasive ATTR diagnosis; reliable only after AL excluded by serum FLC, SPEP with immunofixation and urine immunofixation; Perugini grade 2–3 uptake with negative monoclonal work-up establishes ATTR-CM; AL typically grade 0–1; grade 0 nearly excludes ATTR-CM; grade 1 without monoclonal protein needs histology; FLC κ/λ reference range widens with falling GFR (eGFR-adjusted cut-offs); SPEP/UPEP low sensitivity — use FLC + immunofixation. ESC 2021 position statement red flags, wall thickness ≥ 12 mm, tafamidis (ATTR-ACT), drugs to avoid, AF anticoagulation, AL chemotherapy recalled, marked. Calculator: amylcalc. */
registerPage({
id: "cardiac-amyloidosis",
title: "Cardiac amyloidosis (ATTR and AL cardiomyopathy)",
subtitle: "Cardiac amyloidosis is infiltration of the myocardium by misfolded protein fibrils, causing restrictive cardiomyopathy and heart failure, usually with preserved ejection fraction. The main types are transthyretin amyloidosis (ATTR) and light-chain amyloidosis (AL). ATTR is either wild-type, typically in older men (a common, under-recognised cause of HFpEF and aortic stenosis in the elderly), or hereditary, with variant TTR and neuropathy. AL arises from a plasma cell dyscrasia; it is rapidly progressive and a haematological emergency. Red flags: HFpEF with increased wall thickness (12 mm or more) but low or normal ECG voltage, intolerance of antihypertensives, bilateral carpal tunnel syndrome, lumbar spinal stenosis, biceps tendon rupture, persistent troponin rise, AV block, low-flow aortic stenosis and apical sparing on strain. Diagnosis: first exclude AL with serum free light chains and serum and urine immunofixation. If no monoclonal protein is present, Perugini grade 2–3 cardiac uptake on 99mTc-PYP/DPD/HMDP bone scintigraphy confirms ATTR-CM without biopsy; otherwise use CMR or biopsy. Treatment: diuretics for congestion; avoid digoxin, non-dihydropyridine calcium channel blockers and high-dose beta-blockers; anticoagulate AF regardless of CHA2DS2-VASc; give tafamidis (or other TTR stabilisers or silencers) for ATTR and urgent chemotherapy for AL.",
age: "Older adults (ATTR); adults (AL)", specs: ["cardio","onc","medicine"],
keywords: ["cardiac amyloidosis","ATTR cardiomyopathy","transthyretin amyloid","AL amyloidosis heart","bone scintigraphy PYP DPD","Perugini grade","free light chains","tafamidis","HFpEF amyloid","low voltage ECG thick wall","carpal tunnel amyloid","restrictive cardiomyopathy"],
related: ["amyloidosis","hf-adult","cardiomyopathy-adult","myeloma-adult","aortic-stenosis","af-adult","carpal-tunnel-adult","bradycardia-heart-block","echocardiogram-interpretation","neuropathy-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Exclude AL first (serum FLC + serum/urine immunofixation);${r(1,2)} Perugini grade 2–3 uptake with no monoclonal protein = ATTR-CM without biopsy;${r(2)} grade 1 needs histology.${r(2)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>Thick wall, low voltage.</p></div>
<div><h4>Clue</h4><p>Bilateral carpal tunnel.</p></div>
<div><h4>Step 1</h4><p>FLC + IFE.</p></div>
<div><h4>Step 2</h4><p>Bone scan.</p></div>
<div><h4>ATTR</h4><p>Tafamidis.</p></div>
<div><h4>AL</h4><p>Urgent haematology.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Echo is available at JDWNRH; bone scintigraphy and free light chain assays require referral abroad — suspect amyloid in older patients with HFpEF, thick ventricles and low ECG voltage, and avoid digoxin and verapamil ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Wild-type ATTR found in a significant proportion of older HFpEF and TAVI patients ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Amyloid fibrils deposit in extracellular myocardium → stiffness, diastolic dysfunction, conduction disease; AL light chains also directly toxic.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Renal-adjusted FLC ratios; role of grade 1 scans.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>HF symptoms, hypotension, syncope, AF, neuropathy, macroglossia/periorbital purpura (AL), proteinuria (AL).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypertensive heart disease, HCM, Fabry, sarcoidosis, aortic stenosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG (low voltage, pseudo-infarct), echo (thick walls, apical sparing), NT-proBNP, troponin.</li><li>Serum FLC, serum + urine immunofixation.${r(2)}</li><li>Tc bone scintigraphy; CMR; biopsy; TTR genotyping.</li></ul>
` },

{ id: "staging", title: "Amyloid tool", html: `
<p>Enter findings: the tool follows the non-biopsy pathway.</p>
<div class="calc" data-calc="amylcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Loop diuretics + MRA for congestion; cautious beta-blockers.</li><li>Avoid digoxin, verapamil/diltiazem; ACEi poorly tolerated.</li><li>AF: anticoagulate regardless of score.</li><li>ATTR: tafamidis (TTR stabiliser); genetic counselling for hereditary.</li><li>AL: urgent haematology (daratumumab-based chemo).</li><li>Pacemaker for conduction disease.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")}; ${dr("spironolactone")}; ${dr("apixaban")}; ${dr("dapagliflozin")}; tafamidis (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Hereditary ATTR (V122I in African ancestry): family screening.</li><li>Elderly AS: consider dual pathology.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bone scan grade 3 + monoclonal protein", "Biopsy to type"],["Hypotension on ACEi", "Stop; amyloid likely"],["Rapid HF with proteinuria", "AL — urgent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure, arrhythmia, thromboembolism, sudden death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cardio-amyloid clinic; NT-proBNP, echo.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected cardiac amyloid", [F.s("FLC + serum/urine IFE"), F.a, F.d("Monoclonal protein?"), F.b([["No", F.e("Bone scan: grade 2–3 = ATTR")], ["Yes", F.e("Haematology, biopsy (AL?)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it LVH from hypertension", "Missed diagnosis", "Check ECG voltage"],["Bone scan without FLC", "Misclassify AL", "Exclude AL first"],["Digoxin", "Toxicity", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Echo-ECG mismatch?", "Thick walls with low voltage.")}
${qa("Intern/MO", "First test to exclude AL?", "Serum free light chains + immunofixation.")}
${qa("Specialist", "Non-biopsy ATTR criteria?", "Perugini 2–3 and no monoclonal protein.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cardiac amyloidosis diagnosis review (PMC8113330) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8113330" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Cardiac amyloidosis non-biopsy pathway review (PMC10290871) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10290871" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Tc-99m bone scintigraphy in suspected cardiac amyloidosis (ESC 365) (via search summary). <a href="https://esc365.escardio.org/journal/73466" target="_blank" rel="noopener">ESC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AL exclusion, Perugini grading, FLC in CKD", "<span class='warn'>Search summary</span>", "Reviews"],["Red flags, tafamidis, drugs to avoid", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "amylcalc"]], "qc")}
` }
]
});
