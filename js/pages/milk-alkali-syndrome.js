/* Milk-alkali (calcium-alkali) syndrome — NEW (batch N-314, 22 Dec 2026). Related: hypercalcaemia, hyperparathyroidism, aki-adult, acidbase-adult, osteoporosis-adult, ckd-mineral-bone-disorder, ugib-adult, hyperemesis-preg, kidney-transplant-adult, hypoparathyroidism. Sources (search summaries): Cureus 2021 MAS review (PMC7955894 — triad; resurgence with OTC calcium for osteoporosis; phosphate binder → low/normal phosphate; hypovolaemia maintains alkalosis; rapid calcium correction); case reports (PMC7925052, PMC12357776 — antacids; alfacalcidol and ACE inhibitors increase risk; fluids + stopping drugs; favourable prognosis); third commonest cause claim (secondary). Diagnosis, saline/furosemide/bisphosphonate caveats, dialysis recalled, marked. Calculator: mlkalkcalc. */
registerPage({
id: "milk-alkali-syndrome",
title: "Milk-alkali (calcium-alkali) syndrome",
subtitle: "The triad of hypercalcaemia, metabolic alkalosis and acute kidney injury from excess calcium plus absorbable alkali, now usually over-the-counter calcium carbonate for osteoporosis or antacid use (via search summary). It is a leading cause of hypercalcaemia after hyperparathyroidism and malignancy. Mechanism (via search summary): phosphate is often low or normal because calcium carbonate binds phosphate. Hypovolaemia maintains the alkalosis. Vitamin D, alfacalcidol, thiazides and ACE inhibitors worsen it. Diagnosis (recalled): history of calcium/antacid intake (often over 4 g/day elemental calcium) with suppressed PTH, after excluding malignancy and hyperparathyroidism. Management (via search summary): stop calcium, vitamin D and interacting drugs; IV fluids to correct calcium promptly. Prognosis is usually favourable. Recalled: IV 0.9% saline; furosemide only after rehydration; avoid or use bisphosphonates cautiously (rebound hypocalcaemia); dialysis if severe AKI.",
age: "Older women (calcium supplements); pregnancy; dialysis/transplant", specs: ["medicine","neph","endo"],
keywords: ["milk-alkali syndrome","calcium-alkali syndrome","hypercalcaemia metabolic alkalosis AKI","calcium carbonate supplements","antacid overuse hypercalcaemia","suppressed PTH hypercalcaemia","osteoporosis calcium supplement toxicity","thiazide calcium supplement","IV saline hypercalcaemia","rebound hypocalcaemia bisphosphonate","nephrocalcinosis band keratopathy","pregnancy hyperemesis calcium"],
related: ["hypercalcaemia","hyperparathyroidism","aki-adult","acidbase-adult","osteoporosis-adult","ckd-mineral-bone-disorder","ugib-adult","hyperemesis-preg","kidney-transplant-adult","hypoparathyroidism"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hypercalcaemia with metabolic alkalosis and AKI in someone taking calcium carbonate (osteoporosis supplements or antacids) is milk-alkali syndrome — PTH is suppressed; stop calcium, vitamin D and thiazides, rehydrate with IV saline, and beware rebound hypocalcaemia if bisphosphonates are used.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Triad</h4><p>↑Ca, alkalosis, AKI.</p></div>
<div><h4>Cause</h4><p>Calcium carbonate.</p></div>
<div><h4>PTH</h4><p>Suppressed.</p></div>
<div><h4>Phosphate</h4><p>Low/normal.</p></div>
<div><h4>Rx</h4><p>Stop + IV saline.</p></div>
<div><h4>Caution</h4><p>Rebound ↓Ca.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, calcium tablets and antacids are widely available without prescription — ask specifically about them in any hypercalcaemia; calcium, PTH and blood gas at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rising again with supplement use ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Calcium load → hypercalcaemia → natriuresis/hypovolaemia + reduced GFR → alkali retention → more calcium reabsorption (vicious circle).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Bisphosphonate use.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Confusion, nausea, polyuria, weakness, AKI.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hyperparathyroidism, malignancy, vitamin D toxicity, thiazide, FHH, sarcoidosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Adjusted calcium, PTH, phosphate, VBG/bicarbonate, U&E, vitamin D, myeloma screen.</li></ul>
` },

{ id: "staging", title: "MAS tool", html: `
<p>Enter labs: the tool interprets.</p>
<div class="calc" data-calc="mlkalkcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop causes; IV fluids.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")} after rehydration (selected).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy/hyperemesis: antacid use; alkalosis.</li><li>Transplant/CKD: calcium-based binders.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ca 3.4, HCO₃ 34, Cr raised, PTH low", "MAS — stop calcium, saline"],["Ca drops to 1.9 after zoledronate", "Rebound — replace cautiously"],["Recurrent", "Educate; review supplements"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arrhythmia, nephrocalcinosis, CKD, band keratopathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Calcium and creatinine at 1–2 weeks; bone protection without excess calcium.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypercalcaemia", [F.s("PTH, bicarbonate, drug history"), F.a, F.d("PTH low + alkalosis + calcium intake?"), F.b([["Yes", F.e("MAS — stop, saline")], ["No", F.e("Malignancy/other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about antacids", "Missed cause", "Specific history"],["Early bisphosphonate", "Rebound hypocalcaemia", "Fluids first"],["Furosemide before fluids", "Worse AKI", "Rehydrate first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Triad?", "Hypercalcaemia, alkalosis, AKI.")}
${qa("Intern/MO", "PTH?", "Suppressed.")}
${qa("Specialist", "Why phosphate low?", "Calcium carbonate binds phosphate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Milk-alkali syndrome review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7955894/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MAS with AKI and antacids (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7925052/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MAS rising cause (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12357776/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, mechanism, Rx", "<span class='warn'>Search summary</span>", "Reviews"],["Dose threshold, caveats", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mlkalkcalc"]], "qc")}
` }
]
});
