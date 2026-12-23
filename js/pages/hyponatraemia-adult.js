/* Hyponatraemia in adults — NEW (batch N-190, 22 Dec 2026). Related: sodium-adult, hyponatraemia-child, adrenal-insufficiency, thyroid-adult, hf-adult, cirrhosis-adult, alcohol-adult, delirium-adult, lung-cancer-adult, stimulant-toxicity. Sources (search summaries): Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia (ESE/ESICM/ERBP; Eur J Endocrinol 2014;170:G1; PubMed 24569496): severe symptoms — 150 mL 3% NaCl over 20 min, repeated (×2–3), to raise Na by 5 mmol/L in first hour (low-level evidence); moderate — single bolus. Real-life studies (PMC8052513; PMC9175607; PMC5314809; PMC4744950; White Rose 2025; Weismann Endocr Connect 2016): overcorrection up to 38% at 24 h with boluses; European practice heterogeneity. UK guideline limit ≤ 6 mmol/L in 6 h and ≤ 10 mmol/L in 24 h. Local SESLHD protocol fluid restriction 500–800 mL/day. Diagnostic algorithm (serum osm → urine osm &gt; 100 → urine Na &gt; 30), SIADH criteria, ODS risk factors (Na &lt; 120, alcohol, malnutrition, hypokalaemia, liver disease) limit 8 mmol/L, relowering with dextrose/desmopressin, urea 15–60 g/day, tolvaptan caution in liver disease, stop thiazides/SSRIs recalled, marked. Calculator: hyponacalc. */
registerPage({
id: "hyponatraemia-adult",
title: "Hyponatraemia in adults",
subtitle: "Hyponatraemia (Na < 135 mmol/L) is the commonest electrolyte disorder in hospital and is linked to falls, fractures, confusion and death. Classify it by symptoms (severe: vomiting, seizures, drowsiness, coma), by onset (acute < 48 h or chronic), then by serum osmolality, urine osmolality, urine sodium and volume status. Causes include SIADH, diuretics, hypovolaemia, heart failure, cirrhosis, hypothyroidism, adrenal insufficiency and low solute intake. The 2014 European (ESE/ESICM/ERBP) guideline advises 150 mL of 3% saline over 20 minutes, repeated, for severe symptoms (aim +5 mmol/L in the first hour). Limit correction to ≤ 10 mmol/L in 24 h (lower if risk of osmotic demyelination). Treat the cause; for SIADH use fluid restriction, then urea or tolvaptan.",
age: "Adults, especially older people", specs: ["medicine","emerg","endo","neph"],
keywords: ["hyponatraemia","low sodium","SIADH","hypertonic saline 3%","osmotic demyelination","serum osmolality","urine sodium","fluid restriction","thiazide hyponatraemia","beer potomania","tolvaptan","urea for SIADH"],
related: ["sodium-adult","adrenal-insufficiency","thyroid-adult","hf-adult","cirrhosis-adult","alcohol-adult","delirium-adult","lung-cancer-adult","stimulant-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe symptoms: 150 mL 3% saline over 20 min, repeat, aim +5 mmol/L in 1 h;${r(1)} overcorrection common — monitor closely;${r(2)} limit rise ≤ 10 mmol/L in 24 h.${r(3)}</p>
<div class="glance">
<div><h4>Severe?</h4><p>Seizure, coma.</p></div>
<div><h4>Bolus</h4><p>150 mL 3%.</p></div>
<div><h4>Limit</h4><p>≤ 10/24 h.</p></div>
<div><h4>Tests</h4><p>Osm, urine Na.</p></div>
<div><h4>SIADH</h4><p>Fluid restrict.</p></div>
<div><h4>Exclude</h4><p>Cortisol, TSH.</p></div>
</div>
${box("bt", "Bhutan note", `<p>If 3% saline is unavailable, it can be prepared by pharmacy; never give hypotonic fluids to hyponatraemic patients ${LB.loc()}. Check sodium every 2–4 hours during active correction; chronic hyponatraemia in drinkers and malnourished patients is at high risk of osmotic demyelination ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Present in ~15–30% of hospital admissions; even mild chronic hyponatraemia causes gait instability and falls ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Water excess relative to sodium, usually from non-osmotic ADH release (SIADH, hypovolaemia, heart failure, cirrhosis) or excessive water/low solute intake.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Bolus vs infusion of hypertonic saline; correction limits (8 vs 10 mmol/L).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Mild: nausea, headache, unsteadiness, falls, confusion. Severe: vomiting, seizures, drowsiness, coma, respiratory arrest.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pseudohyponatraemia (lipids/protein), hyperglycaemia (translocational), post-TURP/glycine.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum osmolality, glucose, lipids; urine osmolality and sodium (before treatment).</li><li>Volume assessment; creatinine, K⁺, TSH, 9 am cortisol.</li><li>Look for SIADH causes (CXR/CT, drugs, CNS disease, pain/nausea).</li></ul>
` },

{ id: "staging", title: "Hyponatraemia tool", html: `
<p>Enter values: the tool classifies and gives correction limits.</p>
<div class="calc" data-calc="hyponacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Severe symptoms: 150 mL 3% NaCl over 20 min, check Na, repeat up to 2–3 times until +5 mmol/L.${r(1)}</li><li>Limit rise ≤ 10 mmol/L in first 24 h and ≤ 8/24 h thereafter (≤ 8 if high ODS risk).${r(3)}</li><li>Hypovolaemic: 0.9% saline; watch for aquaresis and overcorrection.</li><li>SIADH: fluid restriction (500–1000 mL/day), treat cause; urea or tolvaptan if refractory.</li><li>Hypervolaemic: fluid restriction, loop diuretic, treat HF/cirrhosis.</li><li>Overcorrection: give water/5% dextrose ± desmopressin to relower.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hypertonic_saline")}; ${dr("furosemide")}; ${dr("desmopressin")}; ${dr("hydrocortisone_iv")}; tolvaptan, oral urea (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Marathon runners/ecstasy: acute — treat promptly.</li><li>Post-op: avoid hypotonic maintenance fluids.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Na 112, seizing", "3% saline bolus now, repeat; ICU"],["Na 118, alcoholic, asymptomatic", "Slow correction ≤ 8/24 h, thiamine"],["Na rose 14 in 12 h", "Relower with D5W ± desmopressin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cerebral oedema, seizures, death; osmotic demyelination with rapid correction; falls/fractures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Na 2–4-hourly during correction; review drugs; recurrence prevention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Na &lt; 135", [F.s("Symptoms severe?"), F.a, F.d("Severe?"), F.b([["Yes", F.e("3% saline bolus, ICU")], ["No", F.e("Osmolality, urine Osm/Na, volume → cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["0.9% saline in SIADH", "Sodium may fall", "Check urine osm"],["Over-rapid correction", "ODS", "Limits + monitoring"],["Missing adrenal insufficiency", "Crisis", "Cortisol"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Serum sodium &lt; 135 mmol/L.")}
${qa("Intern/MO", "Severe symptomatic treatment?", "150 mL 3% saline over 20 min, repeat.")}
${qa("Specialist", "Max correction in 24 h?", "10 mmol/L (8 if high ODS risk).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Spasovski G, et al. Clinical practice guideline on hyponatraemia (ESE/ESICM/ERBP) (via search summary). <a href="https://academic.oup.com/ejendo/article/170/3/G1/6668028" target="_blank" rel="noopener">EJE</a></li>
<li id="ref-2">Hypertonic saline for symptomatic hyponatraemia: real-life study (PMC8052513) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8052513/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Hyponatraemia management review (PMC9175607) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9175607" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Bolus regimen, overcorrection data, limits", "<span class='warn'>Search summary</span>", "ESE 2014 + studies"],["Diagnostic algorithm, SIADH therapy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hyponacalc"]], "qc")}
` }
]
});
