/* Chronic lymphocytic leukaemia (CLL) — NEW (batch N-178, 22 Dec 2026). Related: leukaemia-lymphoma, lymphnode-adult, leukocytosis-approach, haemolytic-anaemia, itp, primary-immunodeficiency, immunisation-schedule, splenomegaly-approach, skin-cancer, febrile-neutropenia. Sources (search summaries): Hallek M, et al. iwCLL 2018 guidelines (Blood 2018;131:2745; chip.dk PDF; PMC6170426): diagnosis regardless of... MBL progresses at 1–2%/year; treatment when any one criterion met — progressive marrow failure (Hb &lt; 100 g/L or platelets &lt; 100), massive/progressive/symptomatic splenomegaly, massive/progressive/symptomatic nodes, progressive lymphocytosis (≥ 50% in 2 months or doubling &lt; 6 months), steroid-refractory autoimmune cytopenias, symptomatic extranodal disease, constitutional symptoms; early asymptomatic → watch and wait; CLL-IPI at diagnosis (PMC9708674); choice depends on comorbidities; venetoclax transformative. 5 × 10⁹/L B-cell threshold, Rai/Binet details, TP53/IGHV testing before treatment, ibrutinib/acalabrutinib/zanubrutinib, venetoclax-obinutuzumab fixed duration, TLS with venetoclax, IVIG for infections, skin cancer risk, Richter recalled, marked. Calculator: cllcalc. */
registerPage({
id: "chronic-lymphocytic-leukaemia",
title: "Chronic lymphocytic leukaemia (CLL)",
subtitle: "Chronic lymphocytic leukaemia is the commonest leukaemia of older adults. It is often found by chance as lymphocytosis, with smudge cells on the film and clonal CD5+/CD23+ B cells of at least 5 × 10⁹/L. Stage with Rai or Binet, and assess risk with CLL-IPI. Most patients are watched until an iwCLL 2018 treatment indication appears: marrow failure, bulky or symptomatic nodes or spleen, B symptoms, rapid lymphocyte doubling, or steroid-refractory autoimmune cytopenia. Treatment uses BTK inhibitors or venetoclax-based regimens. Hypogammaglobulinaemia and infections are common.",
age: "Older adults (median ~70 years)", specs: ["onc","medicine"],
keywords: ["chronic lymphocytic leukaemia","CLL","small lymphocytic lymphoma","SLL","lymphocytosis older adult","smudge cells","monoclonal B-cell lymphocytosis","MBL","Binet Rai staging","iwCLL 2018","ibrutinib","venetoclax","Richter transformation"],
related: ["leukaemia-lymphoma","lymphnode-adult","leukocytosis-approach","haemolytic-anaemia","itp","primary-immunodeficiency","immunisation-schedule","splenomegaly-approach","skin-cancer","febrile-neutropenia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Watch and wait for early asymptomatic CLL;${r(1,2)} treat when an iwCLL criterion is met;${r(1)} CLL-IPI risk at diagnosis.${r(3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Lymphocytosis.</p></div>
<div><h4>Film</h4><p>Smudge cells.</p></div>
<div><h4>Flow</h4><p>CD5/CD23 B cells.</p></div>
<div><h4>Stage</h4><p>Binet/Rai.</p></div>
<div><h4>Most</h4><p>Watch and wait.</p></div>
<div><h4>Treat</h4><p>BTKi / venetoclax.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many older patients with stable lymphocytosis can be followed with FBC at district level after diagnosis; flow cytometry needs referral ${LB.loc()}. Vaccinate (influenza, pneumococcal; no live vaccines) and treat infections early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Indolent B-cell neoplasm; SLL is the same disease presenting mainly in nodes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Accumulation of mature-appearing clonal B cells; IGHV unmutated and TP53 disruption predict aggressive course.${r(3)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>First-line choice (continuous BTKi vs fixed-duration venetoclax) depends on comorbidity and access.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic; lymphadenopathy, splenomegaly, fatigue, B symptoms, recurrent infections, autoimmune haemolysis/ITP.</p>
` },

{ id: "ddx", title: "Staging", html: `
${tbl(["Binet", "Definition"], [["A", "&lt; 3 lymphoid areas, Hb ≥ 100, plt ≥ 100"],["B", "≥ 3 areas, Hb ≥ 100, plt ≥ 100"],["C", "Hb &lt; 100 or platelets &lt; 100"]])}
<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film; flow cytometry (CD5, CD19, CD20 dim, CD23; light-chain restriction).</li><li>Before treatment: TP53/del(17p), IGHV status, DAT, immunoglobulins, hepatitis B serology.${r(1)}</li></ul>
` },

{ id: "staging", title: "CLL tool", html: `
<p>Enter counts and tick features: the tool gives Binet stage and treatment indication.</p>
<div class="calc" data-calc="cllcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Watch and wait: FBC every 3–12 months.${r(2)}</li><li>Treatment (iwCLL indication): BTK inhibitor (continuous) or venetoclax + obinutuzumab (fixed 12 months); TP53-aberrant — avoid chemoimmunotherapy ${LB.exp()}.</li><li>Autoimmune cytopenia: steroids first.</li><li>Infections: vaccines, prophylactic antibiotics, IVIG if hypogammaglobulinaemia with recurrent infection.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("ivig")}; ${dr("allopurinol")}; ibrutinib, venetoclax (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frail older adults: goals-focused therapy.</li><li>Second cancers (skin): annual skin checks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lymphocytes 25, no symptoms, normal Hb/plt", "Binet A — watch and wait"],["Falling Hb with positive DAT", "Autoimmune haemolysis — steroids"],["Sudden enlarging node, high LDH", "Richter transformation — biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infections, autoimmune cytopenias, Richter transformation, second cancers, BTKi bleeding/AF.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Haematology; FBC; infection and skin surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lymphocytosis in older adult", [F.s("Film, flow cytometry"), F.a, F.d("Clonal B cells ≥ 5 × 10⁹/L?"), F.b([["Yes", F.e("CLL — stage; treat only if iwCLL criterion")], ["No", F.e("MBL or reactive")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating asymptomatic early CLL", "Toxicity, no benefit", "iwCLL criteria"],["Live vaccines", "Infection", "Inactivated only"],["Missing Richter", "Delay", "Biopsy rapid node"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Film clue?", "Smudge cells.")}
${qa("Intern/MO", "Most patients at diagnosis?", "Watch and wait.")}
${qa("Specialist", "Test before treatment?", "TP53/del(17p) and IGHV status.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hallek M, et al. iwCLL guidelines 2018 (via search summary). <a href="https://www.chip.dk/media/vqwfefz2/iwcll-guideline-hallek-et-al-2018.pdf" target="_blank" rel="noopener">iwCLL</a></li>
<li id="ref-2">CLL treatment indications table (PMC6170426) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6170426" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">CLL risk stratification and CLL-IPI (PMC9708674) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9708674" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment indications, watch and wait, CLL-IPI", "<span class='warn'>Search summary</span>", "iwCLL 2018"],["Thresholds, staging, drug choices", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cllcalc"]], "qc")}
` }
]
});
