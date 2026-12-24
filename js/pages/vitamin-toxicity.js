/* Vitamin toxicity (hypervitaminosis A, D, B6 and others) — NEW (batch N-286, 22 Dec 2026). Related: vitamin-d-deficiency, hypercalcaemia, calcium-adult, idiopathic-intracranial-hypertension, neuropathy-adult, vitamin-a-eye, iron-poisoning, herbal-traditional-medicine, lipids-adult, abnormal-lfts. Sources: no search run for this topic this batch — content recalled from NIH Office of Dietary Supplements fact sheets (vitamin A, D, B6 upper limits), Endocrine Society vitamin D guidance (2024; toxicity thresholds), EFSA vitamin B6 tolerable upper intake (2023), WHO vitamin A supplementation guidance, marked. Calculator: vittoxcalc. */
registerPage({
id: "vitamin-toxicity",
title: "Vitamin toxicity (hypervitaminosis A, D, B6 and others)",
subtitle: "Usually caused by supplement overuse, high-dose prescriptions, fortified products or medication errors. Fat-soluble vitamins (A, D, E, K) accumulate. Vitamin A, acute (a large single dose, e.g. polar bear liver or a megadose in a child): headache, vomiting, raised intracranial pressure (bulging fontanelle in infants), desquamation; Vitamin A, chronic (over about 25,000–30,000 IU/day for months): headache, idiopathic intracranial hypertension, dry skin, alopecia, bone pain, hypercalcaemia, hepatotoxicity; Vitamin A in pregnancy: teratogenic (avoid over 10,000 IU/day and retinoids such as isotretinoin; avoid liver products). Note that public health vitamin A supplementation for children (100,000–200,000 IU every 6 months) is safe when the schedule is followed; Vitamin D: hypercalcaemia (thirst, polyuria, nausea, confusion, constipation, renal stones, AKI) with very high 25(OH)D (usually over 375 nmol/L or 150 ng/mL). Causes include prolonged high-dose supplements, formulation errors and granulomatous disease (endogenous calcitriol: sarcoidosis, TB); Vitamin B6 (pyridoxine), chronic high doses (often over 100–200 mg/day for months; sometimes lower): sensory peripheral neuropathy and ataxia, usually reversible after stopping; Niacin (high-dose lipid therapy): flushing, hepatotoxicity, hyperglycaemia, gout; Vitamin C (high dose): oxalate kidney stones and haemolysis in G6PD deficiency; Vitamin E (high dose): bleeding risk with anticoagulants; Iron (not a vitamin, but common in paediatric poisoning): see its own chapter; Management (recalled): stop the supplement; take a dietary and supplement history (including multivitamins and herbal products). For vitamin D hypercalcaemia: IV saline, then bisphosphonate; glucocorticoids reduce absorption; avoid sun and calcium; long half-life, so monitor for months. For vitamin A: supportive care, and manage raised intracranial pressure (lumbar puncture, acetazolamide). For B6: stop, and recovery takes months.",
age: "All ages (children and supplement users)", specs: ["medicine","endo","paeds","neuro"],
keywords: ["vitamin toxicity","hypervitaminosis A","vitamin A intracranial hypertension","vitamin A teratogenic pregnancy","vitamin D toxicity hypercalcaemia","25-hydroxyvitamin D very high","pyridoxine B6 toxicity neuropathy","niacin toxicity flushing liver","vitamin C oxalate stones","vitamin E bleeding","supplement overuse","megadose vitamin child"],
related: ["vitamin-d-deficiency","hypercalcaemia","calcium-adult","idiopathic-intracranial-hypertension","neuropathy-adult","vitamin-a-eye","iron-poisoning","herbal-traditional-medicine","lipids-adult","abnormal-lfts"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect vitamin toxicity in supplement users — vitamin D (hypercalcaemia with very high 25(OH)D: saline, bisphosphonate, steroids, months of monitoring), vitamin A (headache/raised ICP, liver and bone toxicity, teratogenic in pregnancy), B6 (reversible sensory neuropathy at chronic high doses), niacin (flushing, liver), vitamin C (oxalate stones); stop the supplement and ask about every product taken.${r(1,2,3)}</p>
<div class="glance">
<div><h4>D</h4><p>Hypercalcaemia.</p></div>
<div><h4>A</h4><p>Raised ICP.</p></div>
<div><h4>A in pregnancy</h4><p>Teratogenic.</p></div>
<div><h4>B6</h4><p>Neuropathy.</p></div>
<div><h4>Niacin</h4><p>Liver.</p></div>
<div><h4>First step</h4><p>Stop supplement.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Imported supplements and injectable vitamin products are increasingly used in Bhutan — ask about them in unexplained hypercalcaemia, headache or neuropathy; Bhutan's child vitamin A supplementation schedule is safe when doses are not duplicated ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Iatrogenic and self-inflicted toxicity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fat-soluble storage; vitamin D → calcium absorption; B6 → dorsal root ganglion toxicity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>B6 threshold for neuropathy; vitamin D toxic level.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>As listed by vitamin.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary hyperparathyroidism, malignancy, sarcoidosis, other neuropathies.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Calcium, 25(OH)D, PTH, creatinine; LFTs; retinol level; B6 level; nerve conduction.</li></ul>
` },

{ id: "staging", title: "Vitamin toxicity checker", html: `
<p>Enter levels and features: the tool flags likely toxicity.</p>
<div class="calc" data-calc="vittoxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop, supportive, treat hypercalcaemia/raised ICP.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>IV saline; zoledronic acid; ${dr("prednisolone")}; ${dr("acetazolamide")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: vitamin A and retinoids.</li><li>Infants: formulation errors in vitamin D drops.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ca 3.4, 25(OH)D 600 nmol/L on 50,000 IU daily", "Saline, bisphosphonate, stop D"],["Numb feet on B6 300 mg/day", "Stop B6 — recovery over months"],["Child given repeated vitamin A doses, vomiting", "Raised ICP — supportive, review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI, nephrocalcinosis, vision loss (IIH), birth defects, neuropathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Calcium and 25(OH)D monthly until normal.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Supplement user with symptoms", [F.s("Which vitamin, dose, duration"), F.a, F.d("Hypercalcaemia?"), F.b([["Yes", F.e("Vitamin D toxicity — saline, bisphosphonate")], ["No", F.e("A/B6/other — stop, supportive")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about supplements", "Missed cause", "Full history"],["Stopping monitoring early (D)", "Prolonged hypercalcaemia", "Months of follow-up"],["Retinoids in pregnancy", "Birth defects", "Pregnancy test, contraception"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Toxicity of vitamin D?", "Hypercalcaemia.")}
${qa("Intern/MO", "B6 toxicity?", "Sensory neuropathy.")}
${qa("Specialist", "Chronic vitamin A toxicity CNS effect?", "Idiopathic intracranial hypertension.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NIH ODS. Vitamin fact sheets (recalled, not searched). <a href="https://ods.od.nih.gov/" target="_blank" rel="noopener">NIH ODS</a></li>
<li id="ref-2">Endocrine Society. Vitamin D guideline (2024) (recalled). <a href="https://www.endocrine.org/" target="_blank" rel="noopener">Endocrine Society</a></li>
<li id="ref-3">EFSA. Vitamin B6 tolerable upper intake (2023) (recalled). <a href="https://www.efsa.europa.eu/" target="_blank" rel="noopener">EFSA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "vittoxcalc"]], "qc")}
` }
]
});
