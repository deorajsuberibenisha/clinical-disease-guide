/* Myeloma cast nephropathy (myeloma kidney) — NEW (batch N-257, 22 Dec 2026). Related: myeloma-adult, mgus, amyloidosis, aki-adult, hypercalcaemia, kidney-biopsy, urinalysis-interpretation, acidbase-adult, bone-metastases, anaemia-adult. Sources: no search run for this topic this batch — content recalled from IMWG recommendations on renal impairment in myeloma (Dimopoulos et al., JCO 2016), International Kidney and Monoclonal Gammopathy Research Group (MGRS) consensus, EuLITE (Hutchison, Lancet Haematol 2019) and MYRE (Bridoux, JAMA 2017) trials, marked. Calculator: flccastcalc. */
registerPage({
id: "myeloma-cast-nephropathy",
title: "Myeloma cast nephropathy (myeloma kidney)",
subtitle: "Kidney involvement occurs in up to 50% of people with multiple myeloma. Cast nephropathy is the commonest cause of AKI: filtered free light chains (FLC) bind uromodulin and form obstructing casts. Other monoclonal kidney diseases: AL amyloidosis (nephrotic), light chain deposition disease, Fanconi syndrome, MGRS (monoclonal gammopathy of renal significance). Precipitants: dehydration, hypercalcaemia, NSAIDs, contrast, infection, loop diuretics. Suspect it in unexplained AKI, especially in older adults, with anaemia, hypercalcaemia, bone pain, or a urine dipstick negative for protein but high urine protein (light chains are not detected by dipstick). A disproportionately low anion gap is a clue. Investigations (urgent): Serum free light chains (κ/λ ratio; involved FLC often over 500 mg/L in cast nephropathy); Serum protein electrophoresis and immunofixation; urine for Bence Jones protein; Calcium, FBC, imaging (low-dose whole-body CT); Bone marrow; Kidney biopsy if the diagnosis is uncertain (FLC under 500 mg/L); Management (IMWG 2016, haematology/nephrology joint): EMERGENCY: rapid reduction of FLC; kidney recovery depends on early FLC reduction; Start dexamethasone immediately (40 mg daily for 4 days) as soon as myeloma is suspected; Bortezomib-based chemotherapy (bortezomib is not renally cleared) ± daratumumab promptly; IV fluids (aim urine output over 3 L/day if not overloaded); correct hypercalcaemia (fluids, bisphosphonate dose-adjusted or denosumab, steroids); stop nephrotoxins; avoid contrast; treat infection; Extended high-cutoff haemodialysis or plasma exchange is not routinely recommended (EuLITE and MYRE trials: no clear benefit); Dialysis as needed; recovery of kidney function improves survival;",
age: "Older adults", specs: ["neph","onc"],
keywords: ["myeloma cast nephropathy","myeloma kidney","light chain cast nephropathy","serum free light chains","kappa lambda ratio","Bence Jones protein","AKI myeloma","bortezomib dexamethasone renal","MGRS","low anion gap myeloma","high cutoff haemodialysis EuLITE MYRE","hypercalcaemia AKI myeloma"],
related: ["myeloma-adult","mgus","amyloidosis","aki-adult","hypercalcaemia","kidney-biopsy","urinalysis-interpretation","acidbase-adult","bone-metastases","anaemia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Older patient with unexplained AKI, anaemia, hypercalcaemia or bone pain — check serum free light chains urgently; involved FLC &gt; 500 mg/L with AKI suggests cast nephropathy; start dexamethasone at once, bortezomib-based therapy quickly, IV fluids, correct calcium, stop NSAIDs/contrast; dialysis if needed — speed of FLC reduction determines kidney recovery.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>AKI + CRAB.</p></div>
<div><h4>Test</h4><p>Serum FLC.</p></div>
<div><h4>&gt; 500</h4><p>Cast likely.</p></div>
<div><h4>Now</h4><p>Dexamethasone.</p></div>
<div><h4>Chemo</h4><p>Bortezomib.</p></div>
<div><h4>Avoid</h4><p>NSAIDs, contrast.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Serum free light chain assays may require sending samples to referral labs; SPEP and urine Bence Jones can be done at JDWNRH — start dexamethasone and hydration early while awaiting confirmation and haematology referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Kidney failure is a myeloma emergency ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Light chains + uromodulin → tubular casts, obstruction, inflammation; direct proximal tubular toxicity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Extracorporeal FLC removal.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>AKI, anaemia, bone pain, hypercalcaemia, infections.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>AL amyloid, LCDD, ATN, hypercalcaemic AKI, other AKI causes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum FLC, SPEP/IFE, urine BJP, calcium, imaging, marrow, biopsy.</li></ul>
` },

{ id: "staging", title: "Cast nephropathy tool", html: `
<p>Enter FLC and kidney values: the tool estimates likelihood and urgency.</p>
<div class="calc" data-calc="flccastcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Dexamethasone, bortezomib, fluids.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dexamethasone")}; bortezomib (haematology); zoledronic acid (dose-adjusted) or denosumab; IV fluids.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dialysis-dependent: still treat — recovery possible.</li><li>Elderly frail: adapted regimens.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["AKI, Ca 3.1, Hb 85, back pain", "FLC urgently; dexamethasone; fluids"],["Lambda FLC 2400 mg/L, creatinine 450", "Cast nephropathy — bortezomib-based therapy"],["FLC 200, nephrotic", "Biopsy — likely AL amyloid"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ESKD, infection, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FLC response; kidney function.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained AKI, older", [F.s("Serum FLC, SPEP, Ca"), F.a, F.d("Involved FLC > 500 mg/L?"), F.b([["Yes", F.e("Cast nephropathy: dex + bortezomib")], ["No", F.e("Biopsy / other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on dipstick protein", "Missed light chains", "uPCR/FLC"],["Delay in steroids", "Irreversible kidney loss", "Start early"],["NSAIDs for bone pain", "AKI worse", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Dipstick detects light chains?", "No.")}
${qa("Intern/MO", "Key test?", "Serum free light chains.")}
${qa("Specialist", "Preferred chemo backbone?", "Bortezomib-based.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Dimopoulos MA, et al. IMWG renal impairment in myeloma (JCO 2016) (recalled, not searched). <a href="https://ascopubs.org/doi/10.1200/JCO.2016.66.9673" target="_blank" rel="noopener">JCO</a></li>
<li id="ref-2">Leung N, et al. MGRS consensus (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/30872775/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Bridoux F, et al. MYRE trial (JAMA 2017) (recalled). <a href="https://jamanetwork.com/journals/jama/fullarticle/2664452" target="_blank" rel="noopener">JAMA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, treatment, trials", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "flccastcalc"]], "qc")}
` }
]
});
