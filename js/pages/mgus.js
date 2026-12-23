/* Monoclonal gammopathy of undetermined significance (MGUS) — NEW (batch N-184, 22 Dec 2026). Related: myeloma-adult, amyloidosis, neuropathy-adult, ckd-adult, non-hodgkin-lymphoma, chronic-lymphocytic-leukaemia, osteoporosis-adult, fbc-interpretation. Sources (search summaries): Kyle RA, et al. Mayo MGUS risk model and long-term cohort (PMC2947967, PMC3894492, PMC7020664, PMC1895159; JAMA table PMC6646992; Cleveland Clinic ConsultQD 2019; ASH 2016 MGUS Pocket Guide; PMC12552681): risk factors M-protein &gt; 15 g/L, non-IgG (IgA/IgM), FLC ratio &lt; 0.26 or &gt; 1.65; 0–1 low, 2 intermediate, 3 high; progression ~1%/year average, 20-year 58% with 3 factors vs 37% (2) vs 21% (1); low-risk stable M-protein follow-up every 2–3 years; suspect progression if M-protein rises ≥ 50% (absolute ≥ 5 g/L); early rise in first year major risk; immunoparesis and hypoalbuminaemia refinements. IMWG definitions (M &lt; 30 g/L, PC &lt; 10%, no CRAB), SMM (M ≥ 30 or PC 10–59%), SLiM-CRAB, first review at 6 months, low-risk may not need marrow, IgM — CT for lymphoma, MGRS kidney biopsy, osteoporosis/fracture risk, AL amyloid red flags recalled, marked. Calculator: mguscalc. */
registerPage({
id: "mgus",
title: "Monoclonal gammopathy of undetermined significance (MGUS)",
subtitle: "MGUS is a common, symptomless premalignant plasma-cell (or B-cell) disorder: a serum M-protein below 30 g/L, fewer than 10% clonal plasma cells in the marrow, and no myeloma-defining events (CRAB: hypercalcaemia, renal failure, anaemia, bone lesions). It affects about 3% of people over 50 and progresses to myeloma, Waldenström macroglobulinaemia, AL amyloidosis or lymphoma at about 1% a year. Mayo risk factors are M-protein ≥ 15 g/L, non-IgG type and an abnormal free light chain ratio. Low-risk patients need only infrequent follow-up. Watch for monoclonal gammopathy of renal significance and neuropathy.",
age: "Adults over 50 (rising with age)", specs: ["onc","medicine"],
keywords: ["MGUS","monoclonal gammopathy","M-protein","paraprotein","serum protein electrophoresis","free light chain ratio","Mayo risk stratification","smouldering myeloma","monoclonal gammopathy of renal significance","MGRS","IgM MGUS","paraproteinaemic neuropathy"],
related: ["myeloma-adult","amyloidosis","neuropathy-adult","ckd-adult","non-hodgkin-lymphoma","chronic-lymphocytic-leukaemia","osteoporosis-adult","fbc-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mayo risk: M-protein ≥ 15 g/L, non-IgG, abnormal FLC ratio;${r(1)} average progression ~1%/year;${r(1)} low-risk stable patients can be seen every 2–3 years.${r(2)}</p>
<div class="glance">
<div><h4>Common</h4><p>~3% over 50.</p></div>
<div><h4>Define</h4><p>M &lt; 30 g/L, no CRAB.</p></div>
<div><h4>Tests</h4><p>SPEP, FLC, Ca, Cr, FBC.</p></div>
<div><h4>Risk</h4><p>Mayo 0–3.</p></div>
<div><h4>Low</h4><p>Infrequent review.</p></div>
<div><h4>Watch</h4><p>Kidney, nerves.</p></div>
</div>
${box("bt", "Bhutan note", `<p>An incidental paraprotein (or high globulin gap) needs FBC, calcium, creatinine, free light chains and urine protein; refer to haematology if CRAB features, M-protein ≥ 15 g/L or non-IgG ${LB.loc()}. Explain that most people with MGUS never develop myeloma ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~3% over 50, ~5% over 70; most people never progress ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Clonal plasma cells (non-IgM) or lymphoplasmacytic cells (IgM) secreting monoclonal immunoglobulin; acquire further genetic hits to progress.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Follow-up intervals are largely expert opinion; refinements (immunoparesis, albumin) not universally used.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic; consider MGRS (proteinuria, CKD), neuropathy (IgM anti-MAG), AL amyloid (nephrotic syndrome, HF, macroglossia, neuropathy), skin disorders.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Smouldering myeloma, myeloma, Waldenström, AL amyloidosis, CLL, reactive polyclonal hypergammaglobulinaemia (liver disease, infection, autoimmune).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SPEP with immunofixation, serum FLC, FBC, calcium, creatinine, urine protein.${r(1)}</li><li>Marrow and imaging if intermediate/high risk, unexplained anaemia, renal failure, hypercalcaemia or bone pain.</li><li>IgM: CT for lymphadenopathy/splenomegaly.</li></ul>
` },

{ id: "staging", title: "MGUS risk tool", html: `
<p>Enter values: the tool gives Mayo risk and follow-up.</p>
<div class="calc" data-calc="mguscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>No treatment for MGUS itself.</li><li>Repeat tests at 6 months, then low risk every 2–3 years (or only if symptoms); intermediate/high risk yearly.${r(2)}</li><li>Re-evaluate if M-protein rises ≥ 50% (≥ 5 g/L), new CRAB, or symptoms.${r(1)}</li><li>MGRS/neuropathy/amyloid: clone-directed therapy by haematology.</li><li>Bone health: MGUS raises fracture risk.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None specific; ${dr("calcium_carbonate")} and vitamin D for bone health when indicated.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young patients: higher lifetime risk.</li><li>CKD: interpret FLC ratio with renal reference range.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["IgG 8 g/L, normal FLC ratio, normal bloods", "Low-risk MGUS — reassure, repeat 6 months"],["IgA 20 g/L with anaemia", "Exclude myeloma — marrow, imaging"],["MGUS with nephrotic proteinuria", "Suspect AL amyloid/MGRS — kidney biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progression to myeloma/Waldenström/amyloid/lymphoma, fractures, VTE, infections.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per risk group; lifelong (risk does not disappear).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Incidental M-protein", [F.s("FBC, Ca, Cr, FLC, urine protein"), F.a, F.d("CRAB or ≥ 30 g/L?"), F.b([["Yes", F.e("Myeloma work-up")], ["No", F.e("Mayo risk → follow-up schedule")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring proteinuria", "Missed amyloid/MGRS", "Urine protein"],["Marrow in every low-risk case", "Unnecessary", "Risk-based"],["Discharging from follow-up", "Missed progression", "Lifelong plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Annual progression risk?", "~1% per year.")}
${qa("Intern/MO", "Mayo risk factors?", "M-protein ≥ 15 g/L, non-IgG, abnormal FLC ratio.")}
${qa("Specialist", "Kidney-damaging MGUS?", "MGRS — treat the clone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kyle RA, et al. MGUS risk stratification and long-term outcome (PMC2947967) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2947967" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ASH. MGUS pocket guide 2016 (via search summary). <a href="https://www.hematology.org/-/media/Hematology/Files/Education/Clinicians/Guidelines-Quality/Documents/2016-MGUS-PocketGuide.pdf" target="_blank" rel="noopener">ASH</a></li>
<li id="ref-3">Cleveland Clinic. Risk-stratifying patients with MGUS (via search summary). <a href="https://consultqd.clevelandclinic.org/risk-stratifying-patients-with-monoclonal-gammopathy-of-undetermined-significance" target="_blank" rel="noopener">Cleveland Clinic</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mayo factors, progression, follow-up", "<span class='warn'>Search summary</span>", "Mayo/ASH"],["IMWG definitions, MGRS, IgM", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mguscalc"]], "qc")}
` }
]
});
