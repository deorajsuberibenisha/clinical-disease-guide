/* Amyloidosis (AL, ATTR variant and wild-type, AA, localised) — adults (AA also in children with chronic inflammation).
   NEW page (batch N-46, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Amyloidosis (Berk, Sanchorawala; Full Review Mar 2025, updated Apr 2026):
   extracellular deposition of insoluble misfolded protein fibrils; ~10 nm congophilic beta-pleated sheets with serum amyloid P and
   glycosaminoglycans; apple-green birefringence with Congo red under polarised light; deposits inert but prefibrillar oligomers toxic;
   systemic types — AL (clonal light chains; skin, nerves, heart, GI incl. tongue, kidney, liver, spleen, vessels; low-grade marrow
   plasmacytosis; 10–20% of myeloma patients develop AL), ATTRv hereditary (> 130 TTR mutations; V30M Portugal, Sweden, Brazil, Japan;
   V122I ~4% of American/Caribbean Black people; sensorimotor + autonomic neuropathy, CKD, cardiomyopathy; carpal tunnel precedes;
   vitreous and leptomeningeal deposits), ATTRwt (older men; heart; ~16% of TAVR aortic stenosis, 13% of HFpEF admissions; carpal tunnel,
   biceps tendon rupture, rotator cuff tear, spinal stenosis precede by years; type accurately so ATTRwt is not given chemotherapy), AA
   (serum amyloid A; TB, bronchiectasis, osteomyelitis, leprosy, RA, JIA, Crohn, FMF and periodic fevers, Castleman; kidney, spleen,
   liver, adrenal, nodes; heart/nerves late), beta-2-microglobulin in long-term haemodialysis; localised (CNS amyloid beta, skin, airway,
   lung, bladder, eye, breast). Features — nonspecific, think of it in progressive multisystem disease; glomerular proteinuria → nephrotic
   syndrome (15% tubular: azotaemia with little proteinuria); painless hepatomegaly with cholestatic ALP rise, jaundice rare, sometimes
   portal hypertension; airway — hoarseness, wheeze, haemoptysis; restrictive cardiomyopathy with diastolic failure, heart block,
   arrhythmia, hypotension common; peripheral neuropathy; autonomic — orthostatic hypotension, erectile dysfunction, sweating change,
   urinary retention, GI dysmotility; cerebral amyloid angiopathy → lobar haemorrhage; macroglossia common in AL; gastric atony,
   malabsorption, bleeding, pseudo-obstruction; firm goitre; pulmonary nodules/effusions; scalloped pupils, vitreous opacities;
   periorbital bruising (raccoon eyes). Diagnosis — biopsy (abdominal fat aspirate ~80% sensitive in AL, < 25% in ATTRwt; kidney/heart
   biopsy ~100% if involved); Congo red; EM; bone-avid tracer scintigraphy diagnoses ATTR cardiomyopathy without biopsy if AL excluded;
   typing by mass spectrometry (most sensitive/specific), immunohistochemistry (false positives), gene sequencing; AL work-up — serum free
   light chains, serum + urine immunofixation (SPEP/UPEP insensitive), marrow biopsy; > 10% clonal plasma cells → myeloma criteria
   (lytic lesions, anaemia, renal failure, hypercalcaemia); organ screen — urinalysis, BUN, creatinine, albumin, eGFR, 24-h urine; liver
   tests; CXR/CT/PFT; ECG, BNP or NT-proBNP, troponin; low voltage ECG; echo (diastolic relaxation, strain, biventricular hypertrophy);
   cardiac MRI subendocardial late gadolinium; technetium pyrophosphate scan. Treatment — supportive: nephrotic → salt/fluid restriction,
   loop diuretic, do not restrict protein, kidney transplant when disease controlled; heart → salt/fluid restriction + loop diuretic;
   digoxin, ACE inhibitors/ARBs, calcium-channel blockers and beta-blockers poorly tolerated and contraindicated; heart transplant in
   selected; diarrhoea loperamide; early satiety metoclopramide; neuropathic pain gabapentin, pregabalin, duloxetine; orthostatic
   hypotension midodrine, stockings, fludrocortisone (not if oedema/anasarca/heart failure), droxidopa; AL — prompt anti-plasma-cell
   therapy; Dara-CyBorD (daratumumab + cyclophosphamide + bortezomib + dexamethasone; ANDROMEDA excluded NYHA III–IV, NT-proBNP > 8500
   pg/mL and severe renal impairment); high-dose melphalan + autologous stem cell transplant in selected; lenalidomide for relapse;
   localised AL — low-dose radiotherapy; ATTRv — liver transplant early (early neuropathy, no heart); stabilisers diflunisal, tafamidis,
   acoramidis; silencers patisiran, vutrisiran, eplontersen; ATTRwt — tafamidis/acoramidis cut mortality and admissions; vutrisiran; liver
   transplant not effective; AA — colchicine for FMF; treat underlying disease; anti-IL1/IL6/TNF; prognosis — AL with severe cardiac
   involvement worst; AA depends on control of the cause.
   Bhutan STG 2024: amyloidosis mentioned only in passing; no section (grep 6 Dec 2026). NEML 2025: furosemide, metoclopramide,
   gabapentin, amitriptyline, cyclophosphamide, dexamethasone listed; loperamide, colchicine, pregabalin, fludrocortisone not found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "amyloidosis",
title: "Amyloidosis",
subtitle: "Unexplained nephrotic syndrome, thick-walled stiff heart, neuropathy with carpal tunnel, big tongue or raccoon eyes — prove it on biopsy, then type it (AL, ATTR, AA) because treatment is completely different",
age: "Adult (AA also in children)", specs: ["medicine", "cardio", "neph", "onc", "neuro"],
keywords: ["amyloidosis", "AL amyloidosis", "light chain amyloidosis", "ATTR", "transthyretin amyloid", "ATTR cardiomyopathy", "ATTRwt", "senile cardiac amyloid", "hereditary amyloidosis", "familial amyloid polyneuropathy", "AA amyloidosis", "secondary amyloidosis", "serum amyloid A", "Congo red", "apple-green birefringence", "fat pad aspirate", "macroglossia", "raccoon eyes", "periorbital purpura", "restrictive cardiomyopathy", "low voltage ECG", "free light chains", "tafamidis", "Dara-CyBorD", "nephrotic syndrome adult"],
related: ["myeloma-adult", "cardiomyopathy-adult", "hf-adult", "glomerular-adult", "ckd-adult", "carpal-tunnel-adult", "neuropathy-adult", "syncope-adult", "tb-adult", "bronchiectasis-adult", "ra-adult", "crohns-adult", "leprosy", "dementia-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Apr 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Progressive disease in several organs: proteinuria/nephrotic syndrome, heart failure with a thick stiff heart and low-voltage ECG, neuropathy (often after carpal tunnel), big liver, macroglossia, periorbital bruising ${r(1)}.</p></div>
<div><h4>Prove</h4><p>Biopsy with Congo red (apple-green birefringence): fat aspirate first (~80% positive in AL, &lt; 25% in ATTRwt), else the involved organ ${r(1)}.</p></div>
<div><h4>Type</h4><p>Free light chains + serum/urine immunofixation for AL; mass spectrometry of the deposit; TTR gene test; bone-tracer scan for ATTR heart ${r(1)}.</p></div>
<div><h4>Treat</h4><p>AL → urgent anti-plasma-cell therapy; ATTR → stabiliser or gene silencer; AA → control the inflammation/infection. Supportive care for every organ ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on amyloidosis ${r(2)}. The commonest form expected locally is AA amyloidosis from long-standing <b>TB, bronchiectasis, osteomyelitis, leprosy or rheumatoid arthritis</b> — so the first "treatment" is treating these well ${r(1)} ${LB.loc()} ${P("tb-adult", "TB")} ${P("bronchiectasis-adult", "Bronchiectasis")} ${P("leprosy", "Leprosy")}. Congo red histology, free light chains, mass spectrometry, scintigraphy and all disease-specific drugs (tafamidis, daratumumab, bortezomib, gene silencers) need referral abroad ${LB.exp("AMYLOID TESTING AND DRUG ACCESS BHUTAN REFERRAL")}. NEML 2025 has ${dr("furosemide")}, ${dr("metoclopramide")}, ${dr("gabapentin")}, ${dr("cyclophosphamide")} and ${dr("dexamethasone")}; loperamide, colchicine, pregabalin and fludrocortisone were not found ${r(3)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Protein", "Typical setting and organs"], [
["AL (primary)", "Clonal immunoglobulin light chain", "Plasma cell/B-cell clone; skin, nerves, heart, gut incl. tongue, kidney, liver, spleen, vessels; 10–20% of myeloma patients develop AL " + r(1)],
["ATTRv (hereditary)", "Mutant transthyretin (TTR)", "> 130 mutations; V30M (Portugal, Sweden, Brazil, Japan), V122I (~4% of American/Caribbean Black people); neuropathy, autonomic failure, CKD, cardiomyopathy, vitreous deposits " + r(1)],
["ATTRwt (wild-type)", "Normal TTR", "Older men; heart; ~13% of HFpEF admissions and ~16% of aortic stenosis patients having TAVR; carpal tunnel, biceps tendon rupture, rotator cuff tears, spinal stenosis years earlier " + r(1)],
["AA (secondary)", "Serum amyloid A (acute-phase protein)", "Chronic infection or inflammation; kidney, spleen, liver, adrenals, nodes; heart and nerves late " + r(1)],
["Beta-2-microglobulin", "β2-microglobulin", "Long-term haemodialysis (less with high-flux membranes) " + r(1) + " " + P("ckd-adult", "CKD")],
["Localised", "Usually local light chains; amyloid β in brain", "Airway, lung, bladder, skin, eye, breast; Alzheimer disease and cerebral amyloid angiopathy " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Normally soluble proteins misfold, aggregate into oligomers and then insoluble ~10 nm fibrils arranged as beta-pleated sheets, with serum amyloid P component and glycosaminoglycans. Deposits are inert but physically distort organs; prefibrillar oligomers are also directly toxic. Disease needs both an amyloidogenic protein and failed clearance of misfolded protein. In AA, IL-1, TNF and IL-6 from the underlying disease drive liver production of serum amyloid A ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Heart failure drugs", "Digoxin, ACE inhibitors/ARBs, calcium-channel blockers and beta-blockers are poorly tolerated and contraindicated in amyloid cardiomyopathy — unlike ordinary heart failure " + r(1) + " " + P("hf-adult", "Heart failure")],
["Biopsy vs scan for ATTR heart", "Bone-tracer scintigraphy can replace heart biopsy, but only once blood tests have excluded AL " + r(1)],
["Typing method", "Immunohistochemistry can give false-positive typing; mass spectrometry is most sensitive and specific " + r(1)],
["Liver transplant", "Helps ATTRv only if done early (early neuropathy, no heart disease); useless in ATTRwt " + r(1)],
["Protein restriction in nephrotic syndrome", "Not restricted because of ongoing protein loss " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["System", "Features"], [
["Kidney", "Proteinuria → nephrotic syndrome (oedema, low albumin, anasarca) → ESKD; ~15% tubular — azotaemia with little proteinuria " + r(1) + " " + P("glomerular-adult", "Glomerular disease")],
["Heart", "Restrictive cardiomyopathy: diastolic failure, heart block, arrhythmia; hypotension common " + r(1) + " " + P("cardiomyopathy-adult", "Cardiomyopathy")],
["Nerves", "Painful toe/finger paraesthesia (AL, ATTRv); carpal tunnel often first " + r(1) + " " + P("carpal-tunnel-adult", "Carpal tunnel")],
["Autonomic", "Orthostatic hypotension, erectile dysfunction, sweating change, urinary retention, gut dysmotility " + r(1) + " " + P("syncope-adult", "Syncope")],
["Liver / gut", "Painless (sometimes massive) hepatomegaly with high ALP, jaundice rare; portal hypertension; gastric atony, malabsorption, bleeding, pseudo-obstruction; <b>macroglossia</b> in AL " + r(1)],
["Airway / lung", "Hoarseness, wheeze, haemoptysis, obstruction; nodules, cysts, effusions, interstitial deposits " + r(1)],
["Soft tissue", "Carpal tunnel, trigger finger, biceps tendon rupture, spinal stenosis (ATTRwt) " + r(1)],
["Skin / vessels", "Periorbital bruising (raccoon eyes) after coughing or sneezing " + r(1)],
["Other", "Firm non-tender goitre; scalloped pupils and vitreous opacities (hereditary); lobar brain haemorrhage (amyloid angiopathy) " + r(1)]
])}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Hypertensive or hypertrophic cardiomyopathy", "Thick walls with normal/high ECG voltage; amyloid has thick walls with <b>low</b> voltage " + r(1) + " " + LB.exp("VOLTAGE MASS MISMATCH CLUE") + " " + P("cardiomyopathy-adult", "Cardiomyopathy")],
["Multiple myeloma", "Lytic lesions, hypercalcaemia, anaemia, cast nephropathy; check if marrow plasma cells > 10% " + r(1) + " " + P("myeloma-adult", "Myeloma")],
["Other nephrotic syndrome (membranous, diabetic, FSGS)", "Biopsy with Congo red settles it " + r(1) + " " + P("glomerular-adult", "Glomerular disease")],
["Diabetic or other neuropathy", "Look for carpal tunnel, autonomic failure, family history, heart involvement " + r(1) + " " + P("neuropathy-adult", "Neuropathy")],
["Essential/idiopathic carpal tunnel", "Bilateral, older man, later heart failure → think ATTRwt " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<h4>1. Prove amyloid</h4>
<ul>
<li>Abdominal <b>fat pad aspirate</b>: ~80% sensitive in AL, &lt; 25% in ATTRwt. If negative, biopsy a clinically involved organ — kidney or heart biopsy ~100% sensitive when involved ${r(1)}.</li>
<li>Congo red stain under polarised light (apple-green birefringence); electron microscopy shows non-branching 10 nm fibrils ${r(1)}.</li>
</ul>
<h4>2. Type it</h4>
<ul>
<li><b>Serum free light chains</b> + <b>serum and urine immunofixation</b> (SPEP/UPEP alone are insensitive) + bone marrow biopsy for clonality ${r(1)}.</li>
<li>Mass spectrometry of the deposit (best); immunohistochemistry; <i>TTR</i> gene sequencing ${r(1)}.</li>
<li>Bone-avid tracer (technetium pyrophosphate) scan: diagnoses ATTR cardiomyopathy without biopsy once AL is excluded ${r(1)}.</li>
<li>Marrow clonal plasma cells &gt; 10% → screen for myeloma (lytic lesions, anaemia, renal failure, hypercalcaemia) ${r(1)}.</li>
</ul>
<h4>3. Stage the organs</h4>
${tbl(["Organ", "Tests"], [
["Kidney", "Urinalysis, urea, creatinine, albumin, eGFR, 24-h urine protein + electrophoresis " + r(1)],
["Liver", "Liver tests (ALP rise) " + r(1)],
["Lung", "CXR, CT chest, pulmonary function " + r(1)],
["Heart", "ECG (low voltage, arrhythmia), BNP/NT-proBNP, troponin; echo (diastolic relaxation, global longitudinal strain, biventricular thickening); cardiac MRI (subendocardial late gadolinium) if unclear " + r(1)]
])}
` },

{ id: "staging", title: "Amyloid type and work-up helper", html: `<div class="calc" data-calc="amytype"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Supportive care (all types)</h4>
<ul>
<li><b>Nephrotic syndrome:</b> salt and fluid restriction + loop diuretic (${dr("furosemide")}); do <b>not</b> restrict protein; kidney transplant once the underlying process is controlled ${r(1)}.</li>
<li><b>Cardiomyopathy:</b> salt and fluid restriction + loop diuretic. Avoid digoxin, ACE inhibitors/ARBs, calcium-channel blockers and beta-blockers (poorly tolerated, contraindicated). Heart transplant in carefully selected patients, with type-specific therapy to prevent recurrence ${r(1)}.</li>
<li><b>Diarrhoea:</b> loperamide; <b>early satiety / gastric retention:</b> ${dr("metoclopramide")} ${r(1)}.</li>
<li><b>Neuropathic pain:</b> ${dr("gabapentin")}, pregabalin or duloxetine ${r(1)} ${P("neuropathy-adult", "Neuropathy")}.</li>
<li><b>Orthostatic hypotension:</b> support stockings; midodrine; fludrocortisone only without oedema, anasarca or heart failure; droxidopa if refractory ${r(1)}.</li>
</ul>
<h4>AL amyloidosis</h4>
<ul>
<li>Start anti-plasma-cell therapy <b>promptly</b> — organ function and survival depend on it ${r(1)}.</li>
<li>Usual first line: <b>Dara-CyBorD</b> (daratumumab + ${dr("cyclophosphamide")} + bortezomib + ${dr("dexamethasone")}); ANDROMEDA trial showed higher haematological response, better progression-free and overall survival ${r(1)}.</li>
<li>High-dose melphalan with autologous stem-cell transplant in selected patients; lenalidomide for relapse ${r(1)}.</li>
<li>Response tracked by free light chains, κ/λ ratio and immunofixation ${r(1)}.</li>
<li>Localised AL: low-dose radiotherapy ${r(1)}.</li>
</ul>
<h4>ATTR amyloidosis</h4>
<ul>
<li><b>Stabilisers:</b> diflunisal (polyneuropathy), tafamidis, acoramidis — tafamidis/acoramidis reduce death and cardiovascular admissions in ATTR cardiomyopathy (variant or wild-type) ${r(1)}.</li>
<li><b>Gene silencers:</b> patisiran, vutrisiran, eplontersen for ATTRv polyneuropathy; vutrisiran also for ATTR cardiomyopathy ${r(1)}.</li>
<li>Liver transplant: ATTRv only, early (early neuropathy, no heart disease); not for ATTRwt ${r(1)}.</li>
</ul>
<h4>AA amyloidosis</h4>
<ul>
<li>Treat the cause: TB, bronchiectasis, osteomyelitis, leprosy, RA, JIA, Crohn disease ${r(1)} ${P("ra-adult", "RA")} ${P("crohns-adult", "Crohn disease")}.</li>
<li>Familial Mediterranean fever: oral ${dr("colchicine")} ${r(1)}.</li>
<li>Colchicine or anti-IL-1, anti-IL-6 or anti-TNF drugs to cut serum amyloid A production ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("furosemide"), "Oedema, nephrotic syndrome, cardiac congestion " + r(1)],
[dr("metoclopramide"), "Early satiety, gastric retention " + r(1)],
[dr("loperamide"), "Diarrhoea (not on NEML 2025) " + r(1)],
[dr("gabapentin"), "Neuropathic pain " + r(1)],
["Midodrine / fludrocortisone", "Orthostatic hypotension (fludrocortisone not with oedema/heart failure) " + r(1)],
[dr("cyclophosphamide") + " + " + dr("dexamethasone") + " + bortezomib ± daratumumab", "AL amyloidosis — specialist only " + r(1)],
["Tafamidis / acoramidis / diflunisal", "ATTR stabilisers " + r(1)],
["Patisiran / vutrisiran / eplontersen", "ATTR gene silencers " + r(1)],
[dr("colchicine"), "AA from familial Mediterranean fever " + r(1)],
["Avoid: digoxin, ACE inhibitors/ARBs, CCBs, beta-blockers", "Poorly tolerated in amyloid heart " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older men with HFpEF, aortic stenosis or bilateral carpal tunnel:</b> think ATTRwt ${r(1)}.</li>
<li><b>People of African-Caribbean ancestry:</b> V122I TTR variant in ~4% ${r(1)}.</li>
<li><b>Children:</b> AA amyloidosis can follow JIA or periodic fever syndromes ${r(1)} ${P("jia-child", "JIA")}.</li>
<li><b>Long-term dialysis:</b> β2-microglobulin amyloid (carpal tunnel, joint disease) ${r(1)} ${LB.exp("DIALYSIS AMYLOID FEATURES")}.</li>
<li><b>Patients over 55 with a monoclonal protein and ATTR heart disease:</b> type accurately — an incidental MGUS must not lead to chemotherapy for ATTRwt ${r(1)}.</li>
<li><b>Family members of ATTRv:</b> genetic counselling; penetrance and onset vary but are consistent within families ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Adult with nephrotic syndrome and long-standing bronchiectasis or treated TB", "Suspect AA: urine protein, fat aspirate or renal biopsy with Congo red; treat the infection hard " + r(1)],
["Elderly man, HFpEF, low-voltage ECG, history of bilateral carpal tunnel release", "Free light chains + immunofixation; if no monoclonal protein → bone-tracer scan for ATTRwt; avoid beta-blocker/ACE inhibitor " + r(1)],
["Heart failure patient worsening on beta-blocker and ACE inhibitor, hypotensive, thick walls", "Consider amyloid; stop poorly tolerated drugs; loop diuretic + salt/fluid restriction " + r(1)],
["Macroglossia and periorbital purpura", "AL until proven otherwise: urgent haematology " + r(1)],
["Negative fat aspirate but strong suspicion", "Biopsy the involved organ (kidney/heart) " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Heart failure, heart block, arrhythmia, sudden death; end-stage kidney disease; GI bleeding, malabsorption; falls from orthostatic hypotension; intracerebral haemorrhage ${r(1)}.</li>
<li>AL with severe cardiac involvement has the worst prognosis ${r(1)}.</li>
<li>AA prognosis depends on how well the underlying disease is controlled ${r(1)}.</li>
<li>With type-specific and supportive treatment, many patients now have an excellent life expectancy ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>AL: free light chains, κ/λ ratio, immunofixation for haematological response; organ markers (proteinuria, creatinine, NT-proBNP, troponin) ${r(1)} ${LB.exp("AMYLOID FOLLOW-UP INTERVAL")}.</li>
<li>ATTR: neuropathy and heart failure status, echo ${LB.exp("ATTR FOLLOW-UP SCHEDULE")}.</li>
<li>AA: inflammatory markers and disease activity of the cause; proteinuria and renal function ${LB.exp("AA MONITORING SAA CRP")}.</li>
<li>Review volume status and orthostatic BP at each visit ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Unexplained multisystem disease (nephrotic syndrome, stiff heart, neuropathy, hepatomegaly)", [F.s("Fat pad aspirate with Congo red"), F.a, F.d("Amyloid found?"), F.a, F.b([["Yes", F.s("Type it: free light chains + immunofixation, mass spectrometry, TTR gene")], ["No but strong suspicion", F.s("Biopsy involved organ (kidney/heart ~100%)")]]), F.a, F.s("Stage organs: urine protein, eGFR, LFT, ECG, NT-proBNP, troponin, echo"), F.a, F.e("AL → urgent haematology; ATTR → stabiliser/silencer; AA → treat cause; supportive care for all")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Standard HF drugs (beta-blocker, ACE inhibitor, digoxin) in amyloid heart", "Hypotension, decompensation", "Loop diuretic + salt/fluid restriction " + r(1)],
["Relying on SPEP/UPEP alone", "Misses AL", "Free light chains + immunofixation " + r(1)],
["Labelling ATTRwt as AL because of an incidental monoclonal protein", "Needless chemotherapy", "Type the deposit (mass spectrometry) " + r(1)],
["Stopping at a negative fat aspirate", "ATTRwt often negative", "Biopsy the involved organ or scan " + r(1)],
["Restricting protein in nephrotic amyloid", "Worsens malnutrition", "No protein restriction " + r(1)],
["Ignoring bilateral carpal tunnel in an older man", "ATTRwt missed for years", "Ask about heart symptoms " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Classic stain finding?", "Apple-green birefringence with Congo red under polarised light.")}
${qa("Intern/MO", "Name four chronic diseases causing AA amyloidosis.", "TB, bronchiectasis, osteomyelitis, leprosy, rheumatoid arthritis, JIA, Crohn disease, familial Mediterranean fever.")}
${qa("Registrar", "Why not use beta-blockers or ACE inhibitors in amyloid cardiomyopathy?", "Poorly tolerated and contraindicated — hypotension and low output with a restrictive heart.")}
${qa("Registrar", "Best tests to detect the AL clone?", "Serum free light chains and serum/urine immunofixation, plus marrow biopsy.")}
${qa("Specialist", "When can ATTR cardiomyopathy be diagnosed without heart biopsy?", "Positive bone-avid tracer scan once AL is excluded by blood tests.")}
${qa("Specialist", "First-line regimen for AL and its supporting trial?", "Daratumumab + cyclophosphamide + bortezomib + dexamethasone (Dara-CyBorD); ANDROMEDA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Amyloidosis. Berk JL, Sanchorawala V. Full review Mar 2025, updated Apr 2026. <a href="https://www.merckmanuals.com/professional/hematology/amyloidosis/amyloidosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no amyloidosis section.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck amyloidosis", "<span class='pass'>Read</span>", "Mar 2025 / Apr 2026"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; furosemide, metoclopramide, gabapentin listed"],
["Voltage–mass mismatch, follow-up intervals, Bhutan access", "<span class='warn'>Open</span>", "Not in source; marked for review"]
])}` }
]
});
})();
