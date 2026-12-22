/* Cerebrospinal fluid (CSF) interpretation — NEW (batch N-158, 22 Dec 2026). Related: meningitis-adult, meningitis-child, tb-adult, sah-adult, gbs-adult, ms-adult, autoimmune-encephalitis, japanese-encephalitis, post-dural-puncture-headache, febinfant-child. Sources (search summaries): Merck/MSD Manual table CSF findings in meningitis: bacterial &gt; 1000/µL, high protein, glucose low (&lt; half serum), opening pressure raised; viral — modest lymphocytes, protein normal–mildly raised, glucose normal; TB — protein markedly raised, glucose low, cells usually &lt; 500 lymphocytes; normal opening pressure 10–20 cm. PMC tables (PMC7123921, PMC6707491): glucose cut-offs vary (&lt; 30–50% of blood). AAFP CSF analysis 2021. Traumatic-tap correction, xanthochromia timing, neonatal norms recalled, marked. Calculator: csfcalc. */
registerPage({
id: "csf-interpretation",
title: "Cerebrospinal fluid (CSF) interpretation",
subtitle: "After a lumbar puncture, read opening pressure, appearance, cell count and type, protein, glucose (with a paired blood glucose), Gram stain and culture together. Bacterial meningitis gives many neutrophils, high protein and low glucose; viral gives lymphocytes with normal glucose; TB and fungal give lymphocytes, very high protein and low glucose.",
age: "Adults and children", specs: ["neuro","id","emerg","paeds"],
keywords: ["CSF","cerebrospinal fluid","lumbar puncture results","CSF glucose","CSF protein","CSF white cells","meningitis CSF","traumatic tap","xanthochromia","opening pressure"],
related: ["meningitis-adult","meningitis-child","tb-adult","sah-adult","gbs-adult","ms-adult","autoimmune-encephalitis","japanese-encephalitis","post-dural-puncture-headache","febinfant-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bacterial: neutrophils &gt; 1000/µL, high protein, glucose &lt; half of serum; viral: lymphocytes, normal glucose; TB: lymphocytes (&lt; 500), very high protein, low glucose.${r(1,2)}</p>
<div class="glance">
<div><h4>Pressure</h4><p>10–20 cm normal.</p></div>
<div><h4>Cells</h4><p>&lt; 5/µL adult.</p></div>
<div><h4>Protein</h4><p>&lt; 0.45 g/L.</p></div>
<div><h4>Glucose</h4><p>&gt; 60% blood.</p></div>
<div><h4>Pair</h4><p>Blood glucose.</p></div>
<div><h4>Gram</h4><p>+ culture, PCR.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CSF cell count, protein, glucose and Gram stain are available at district hospitals with laboratories; GeneXpert on CSF (TB meningitis) and culture are at regional and referral laboratories ${LB.loc()}. Japanese encephalitis and TB meningitis are important local causes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Normal values", html: `
${tbl(["Test", "Adult normal"], [["Opening pressure", "10–20 cm H₂O (up to 25 in obese)"],["White cells", "&lt; 5/µL, lymphocytes"],["Red cells", "0"],["Protein", "0.15–0.45 g/L"],["Glucose", "&gt; 60% of blood glucose (2.5–4.5 mmol/L)"]])}
<p>Values ${LB.exp("STANDARD")}; neonates have higher cells (up to ~20/µL) and protein (up to ~1.0 g/L) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Bacteria consume glucose and inflame the meninges (neutrophils, protein leak); viruses provoke a lymphocytic response with preserved glucose; TB/fungi cause chronic granulomatous inflammation and blockage (very high protein).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Glucose ratio cut-offs vary (&lt; 30%, &lt; 40% or &lt; 50% of blood);${r(2)} early bacterial meningitis or prior antibiotics may show lymphocytes, and early viral may show neutrophils ${LB.exp()}.</p>
` },

{ id: "presentation", title: "When to do an LP", html: `
<ul><li>Suspected meningitis/encephalitis, SAH with normal CT after 6 h, Guillain-Barré, MS, idiopathic intracranial hypertension.</li><li>CT first if focal deficit, GCS &lt; 13, papilloedema, new seizure, immunosuppression; delay if platelets &lt; 50 or INR &gt; 1.5 ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Patterns", html: `
${tbl(["Cause", "Cells", "Protein", "Glucose"], [["Bacterial", "100–&gt;1000, neutrophils", "High (&gt; 1 g/L)", "Low (&lt; 40–50% blood)"],["Viral", "10–500, lymphocytes", "Normal–mildly high", "Normal"],["TB", "50–500, lymphocytes", "Very high (1–5 g/L)", "Low (&lt; 30–50%)"],["Fungal (cryptococcal)", "0–500, lymphocytes", "High", "Low; India ink/CrAg positive"],["Subarachnoid haemorrhage", "Many red cells, not clearing", "High", "Normal; xanthochromia ≥ 12 h"],["Guillain-Barré", "&lt; 10", "High", "Normal (albuminocytological dissociation)"]])}
<p>Patterns from Merck/PMC tables;${r(1,2)} SAH/GBS ${LB.exp()}.</p>
` },

{ id: "invest", title: "Investigations to send", html: `
<ul><li>Cell count (tubes 1 and 4 if traumatic tap suspected), protein, glucose with paired blood glucose.</li><li>Gram stain, culture, viral PCR (HSV, enterovirus, VZV), TB GeneXpert/culture, cryptococcal antigen (HIV), oligoclonal bands (MS).</li></ul>
` },

{ id: "staging", title: "CSF tool", html: `
<p>Enter results: the tool corrects for a traumatic tap and suggests the pattern (cut-offs vary — use with clinical picture).</p>
<div class="calc" data-calc="csfcalc"></div>
` },

{ id: "manage", title: "Management link", html: `
<ul><li>Start antibiotics (and dexamethasone where indicated) before LP if delay or contraindication — do not wait for CSF.</li><li>Lymphocytic CSF with low glucose: think TB, fungal, partially treated bacterial — start TB treatment if suspicion high.</li><li>HSV encephalitis suspected: IV aciclovir immediately.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("ceftriaxone")} for bacterial; ${dr("aciclovir")} for HSV; ${dr("dexamethasone")} adjunct (bacterial, TB).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: higher normal cells/protein; any pleocytosis needs treatment.</li><li>HIV: cryptococcal antigen; CSF may be bland despite infection.</li><li>Raised ICP signs/focal deficit: CT before LP.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["WBC 300 (lymph), protein 2.5, glucose ratio 0.25", "TB meningitis likely — GeneXpert, start ATT"],["Bloody CSF, red cells fall tube 1→4", "Traumatic tap"],["Neutrophilic CSF after oral antibiotics", "Treat as bacterial"]])}
` },

{ id: "complications", title: "Pitfalls", html: `
<p>Not taking a paired blood glucose; interpreting cells in a traumatic tap without correction; delaying antibiotics for LP.</p>
` },

{ id: "followup", title: "Traumatic tap correction", html: `
<p>Subtract about 1 white cell for every 500–1000 red cells/µL (or use the blood WBC:RBC ratio) ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("CSF results", [F.s("Pressure, appearance"), F.a, F.d("Neutrophils + low glucose?"), F.b([["Yes", F.e("Bacterial — antibiotics, dexamethasone")], ["No", F.e("Lymphocytes: normal glucose → viral; low glucose/high protein → TB/fungal")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No paired blood glucose", "Can't interpret CSF glucose", "Take blood glucose at LP"],["Waiting for LP to give antibiotics", "Death, deafness", "Treat first"],["Calling lymphocytic low-glucose CSF viral", "Missed TB", "Check glucose ratio"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal CSF glucose ratio?", "&gt; 0.6 of blood glucose.")}
${qa("Intern/MO", "Classic TB meningitis CSF?", "Lymphocytes, very high protein, low glucose.")}
${qa("Specialist", "Albuminocytological dissociation?", "High protein, normal cells — Guillain-Barré.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cerebrospinal fluid findings in meningitis. Merck Manual Professional (via search summary). <a href="https://www.merckmanuals.com/professional/multimedia/table/cerebrospinal-fluid-findings-in-meningitis" target="_blank" rel="noopener">Merck</a></li>
<li id="ref-2">CSF findings tables (PMC7123921; PMC6707491) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7123921/table/Tab5" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Cerebrospinal fluid analysis. Am Fam Physician 2021 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2021/0401/p422.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CSF patterns", "<span class='warn'>Search summary</span>", "Merck/PMC"],["Normals, correction, neonatal", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "csfcalc"]], "qc")}
` }
]
});
