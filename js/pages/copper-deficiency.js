/* Copper deficiency (myeloneuropathy and cytopenias) — NEW (batch N-406, 22 Dec 2026). Related: subacute-combined-degeneration, vitamin-b12-deficiency, bariatric-surgery-aftercare, sideroblastic-anaemia, myelodysplastic-syndromes, menkes-disease, zinc-deficiency, parenteral-nutrition, neuropathy-adult, coeliac-malabsorption. Sources (search summaries): Copper deficiency review (PubMed 31209935 — causes, manifestations, treatment, no consensus dose); PMC3691478 (bariatric bypass, frequent severe deficiency); PMC8967068, PMC2712481, PMC9205276, PMC10564007 (zinc excess, stopping zinc, cytopenias, myeloneuropathy resembling B12); University of Washington thesis (no repletion consensus). Other causes, ceruloplasmin caveat, marrow mimicking MDS, MRI, specific oral/IV doses and recovery pattern recalled, marked. Calculator: cucalc. */
registerPage({
id: "copper-deficiency",
title: "Copper deficiency (myeloneuropathy and cytopenias)",
subtitle: "Reviews and case reports (via search summary): severe copper deficiency is increasingly frequent after bariatric (Roux-en-Y) bypass because the duodenum is bypassed; zinc excess competes for absorption and causes copper deficiency — stopping zinc may suffice; common features anaemia, neutropenia, leukopenia and a myeloneuropathy resembling B12 deficiency (subacute combined degeneration); no consensus on repletion regimen (2019 review PubMed 31209935). Recalled: other causes — malabsorption (coeliac, IBD), long-term PN without copper, zinc-containing denture creams, excess zinc supplements, Menkes disease (infants); low serum copper and ceruloplasmin (ceruloplasmin is an acute-phase reactant — may be falsely normal); high serum/urine zinc if zinc excess; anaemia may be micro-, normo- or macrocytic, marrow shows vacuolated precursors and ring sideroblasts (can mimic MDS); MRI — dorsal column T2 hyperintensity; treatment — oral copper 2–8 mg/day elemental (e.g. 8 mg for 1 week, 6 mg week 2, 4 mg week 3, then 2 mg) or IV copper 2–4 mg/day for 6 days in severe cases; haematological recovery in weeks, neurological deficits often only stabilise; check B12 too.",
age: "Adults (post-bariatric, zinc users); infants (Menkes)", specs: ["medicine","neuro","gi"],
keywords: ["copper deficiency","copper deficiency myelopathy","myeloneuropathy","hypocupraemia","zinc induced copper deficiency","denture cream zinc","anaemia neutropenia after bariatric surgery","low ceruloplasmin","b12 like myelopathy normal b12"],
related: ["subacute-combined-degeneration","vitamin-b12-deficiency","bariatric-surgery-aftercare","sideroblastic-anaemia","myelodysplastic-syndromes","menkes-disease","zinc-deficiency","parenteral-nutrition","neuropathy-adult","coeliac-malabsorption"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A person after gastric bypass or using large amounts of zinc (supplements, denture cream) who develops anaemia, low neutrophils and a B12-like spinal cord and nerve disorder (sensory ataxia, spastic gait) with normal B12 likely has copper deficiency; check serum copper, ceruloplasmin and zinc, stop excess zinc, and replace copper — blood counts recover within weeks but nerve damage often only stops progressing, so diagnose early.${r(1,2)}</p>
<div class="glance">
<div><h4>Causes</h4><p>Bypass, zinc.</p></div>
<div><h4>Blood</h4><p>Anaemia, neutropenia.</p></div>
<div><h4>Nerves</h4><p>B12-like myelopathy.</p></div>
<div><h4>Test</h4><p>Cu, ceruloplasmin, Zn.</p></div>
<div><h4>Treat</h4><p>Copper.</p></div>
<div><h4>Prognosis</h4><p>Nerves slow.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, consider copper deficiency in malnourished or post-surgical patients with unexplained cytopenias and myelopathy after B12 deficiency is excluded; also avoid long-term high-dose ${dr("zinc")} beyond diarrhoea treatment courses; copper assays may need sending to referral labs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Underrecognised; rising with bariatric surgery (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Copper is needed for cytochrome oxidase, superoxide dismutase and myelin maintenance; zinc induces enterocyte metallothionein which traps copper.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No agreed repletion regimen.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Fatigue, pallor, infections (neutropenia).</li><li>Sensory ataxia, paraesthesia, spastic gait, positive Romberg.</li><li>Optic neuropathy occasionally.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["B12 deficiency", "Low B12/high MMA"],["Myelodysplastic syndrome", "Clonal markers, older age"],["Multiple sclerosis", "Relapsing, brain lesions"],["Cervical myelopathy", "MRI compression"],["Nitrous oxide misuse", "Functional B12 deficiency"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film; serum copper, ceruloplasmin, zinc; B12, folate.</li><li>MRI spine (dorsal columns), nerve conduction; marrow if diagnosis unclear.</li></ul>
` },

{ id: "staging", title: "Copper tool", html: `
<p>Enter values: the tool suggests diagnosis and replacement.</p>
<div class="calc" data-calc="cucalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop excess zinc.${r(1,2)}</li><li>Oral elemental copper 2–8 mg/day (taper from 8 mg); IV copper 2–4 mg/day for 6 days if severe or malabsorption.</li><li>Lifelong maintenance after bariatric surgery; treat B12 deficiency too (${dr("vitamin_b12")}).</li><li>Physiotherapy for gait.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Monitor copper, zinc and FBC every 1–3 months during replacement.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants with kinky hair and seizures: Menkes disease.</li><li>PN patients: ensure trace element additives.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["MDS suspected after bypass", "Check copper before marrow diagnosis"],["Myelopathy with normal B12", "Copper and zinc"],["Large denture cream use", "Zinc excess — change product"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent gait disability, infections, transfusion dependence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Copper/zinc/FBC monitoring; neurology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cytopenia ± myelopathy, normal B12", [F.s("Copper, ceruloplasmin, zinc"), F.a, F.d("Copper low?"), F.b([["Yes", F.e("Stop zinc, replace copper")], ["No", F.e("Marrow/other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing MDS", "Wrong treatment", "Check copper"],["Long zinc courses", "Copper deficiency", "Limit duration"],["Late diagnosis", "Irreversible neurology", "Think early after bypass"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mineral causing copper deficiency in excess?", "Zinc.")}
${qa("Intern/MO", "Neurological syndrome?", "Myeloneuropathy resembling B12 deficiency.")}
${qa("Specialist", "What recovers fully with treatment?", "Haematological indices; neurology often only stabilises.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Copper deficiency: causes, manifestations, and treatment (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31209935/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Copper deficiency after bariatric surgery (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3691478" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Bariatric/zinc causes, cytopenias, myeloneuropathy", "<span class='warn'>Search summary</span>", "Reviews"],["Doses, marrow features, MRI", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cucalc"]], "qc")}
` }
]
});
