/* Diabetes insipidus (AVP deficiency and AVP resistance) — NEW (batch N-140, 22 Dec 2026). Related: polyuria-thirst, pituitary-disorders, craniopharyngioma, sodium-adult, lithium-toxicity, headinjury-adult, langerhans-cell-histiocytosis. Sources (search summaries): Refardt J, Atila C, Christ-Crain M. Rev Endocr Metab Disord 2023 (doi 10.1007/s11154-023-09862-w) — differentiate AVP-D, AVP-R, primary polydipsia; hypertonic saline-stimulated copeptin most accurate; arginine-/glucagon-stimulated copeptin alternatives; desmopressin oral best tolerated; Atila &amp; Refardt Nat Rev Endocrinol 2024 (hypertonic saline + copeptin replaces water deprivation as gold standard; desmopressin hyponatraemia; escape method); 2022 renaming. Marked: polyuria &gt; 3 L (adult) / 2 L/m², osmolality cut-offs, doses (expert). Calculator: diwork. */
registerPage({
id: "diabetes-insipidus",
title: "Diabetes insipidus (AVP deficiency and AVP resistance)",
subtitle: "Passing large volumes of dilute urine (> 3 L/day in adults). Now called arginine vasopressin (AVP) deficiency (central) or AVP resistance (nephrogenic); separate both from primary polydipsia. Desmopressin treats AVP deficiency but can cause dangerous hyponatraemia.",
age: "Adults and children", specs: ["endo","neph"],
keywords: ["diabetes insipidus","AVP deficiency","AVP resistance","nephrogenic diabetes insipidus","polyuria dilute urine","copeptin","water deprivation test","desmopressin"],
related:["polyuria-thirst","pituitary-disorders","craniopharyngioma","sodium-adult","lithium-toxicity","headinjury-adult","langerhans-cell-histiocytosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Confirm polyuria (&gt; 3 L/day adults), exclude diabetes mellitus, hypercalcaemia, hypokalaemia, then distinguish AVP deficiency, AVP resistance and <b>primary polydipsia</b> — management depends on it.${r(1)}</p>
<div class="glance">
<div><h4>&gt; 3 L/day</h4><p>Polyuria.</p></div>
<div><h4>Dilute</h4><p>Urine osm &lt; 300.</p></div>
<div><h4>Exclude</h4><p>Glucose, Ca, K.</p></div>
<div><h4>Copeptin</h4><p>Stimulated test.</p></div>
<div><h4>Desmopressin</h4><p>AVP-D.</p></div>
<div><h4>Na</h4><p>Watch low.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Plasma/urine osmolality is available at the national referral hospital; copeptin tests are not available locally — the water deprivation test remains the practical option ${LB.loc()}. Desmopressin availability: check NEML ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Causes"], [["AVP deficiency (central)", "Idiopathic/autoimmune, pituitary surgery, head injury, craniopharyngioma, LCH, sarcoid, TB"],["AVP resistance (nephrogenic)", "Lithium, hypercalcaemia, hypokalaemia, genetic, CKD"],["Primary polydipsia", "Psychiatric, habitual water drinking"],["Gestational", "Placental vasopressinase"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Without AVP action the collecting duct cannot concentrate urine; thirst protects sodium unless the patient cannot drink.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Hypertonic saline-stimulated copeptin has replaced the water deprivation test as gold standard in specialist centres;${r(2)} where unavailable, water deprivation with desmopressin is still used, with interpretative pitfalls.${r(3)}</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Sudden onset (central) vs gradual; nocturia; preference for cold water.</li><li>Headache, visual field defects, recent head injury or pituitary surgery.</li><li>Lithium use; psychiatric history.</li><li>Hydration, BP, fields.</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Sudden onset after surgery/trauma", "AVP deficiency"],["Lithium for years", "AVP resistance"],["Low-normal sodium, psychiatric illness", "Primary polydipsia"],["High sodium, cannot drink", "DI with impaired access to water"],["High glucose", "Diabetes mellitus (osmotic)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>24 h urine volume; serum sodium, osmolality; urine osmolality.</li><li>Glucose, calcium, potassium, creatinine.</li><li>Stimulated copeptin (hypertonic saline/arginine) or water deprivation + desmopressin.${r(1,2)}</li><li>Pituitary MRI if AVP deficiency.</li></ul>
` },

{ id: "staging", title: "Work-up tool", html: `
<p>Enter volumes and osmolalities: the tool interprets (reviews; cut-offs expert).</p>
<div class="calc" data-calc="diwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>AVP deficiency: desmopressin (oral/nasal), lowest effective dose; one daily dose omission ("escape") lowers hyponatraemia risk.${r(2)}</li><li>AVP resistance: stop lithium if possible; low-salt diet, thiazide, correct Ca/K ${LB.exp()}.</li><li>Primary polydipsia: reduce intake; treat psychiatric cause; no desmopressin.</li><li>Ensure free access to water.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("desmopressin")} — check sodium within 1 week and regularly ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: polyuria &gt; 2 L/m²/day ${LB.exp()}; refer.</li><li>Pregnancy: gestational DI responds to desmopressin.</li><li>Unconscious/post-op patients: monitor fluid balance and sodium hourly-4 hourly.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["After pituitary surgery, 6 L urine, Na 150", "AVP deficiency — desmopressin, fluids"],["Bipolar patient on lithium, 5 L/day", "AVP resistance — review lithium"],["Woman drinking 8 L/day, Na 134", "Primary polydipsia — no desmopressin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypernatraemia and dehydration (no water access); hyponatraemia and seizures from desmopressin or polydipsia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Sodium and symptoms regularly; MRI follow-up if idiopathic central DI (may reveal tumour) ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Polyuria &gt; 3 L/day", [F.s("Glucose, Ca, K, creatinine"), F.a, F.d("Urine osm &lt; 300?"), F.b([["Yes", F.e("Copeptin test / water deprivation + desmopressin")], ["No", F.e("Solute diuresis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Desmopressin for primary polydipsia", "Severe hyponatraemia", "Confirm diagnosis"],["Restricting water in DI", "Hypernatraemia", "Free access"],["Missing lithium", "Wrong treatment", "Drug history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "New name for central DI?", "AVP deficiency.")}
${qa("Intern/MO", "Main risk of desmopressin?", "Hyponatraemia.")}
${qa("Specialist", "Most accurate test?", "Hypertonic saline-stimulated copeptin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Refardt J, Atila C, Christ-Crain M. Rev Endocr Metab Disord 2023 (via search summary). <a href="https://doi.org/10.1007/s11154-023-09862-w" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">Atila C, Refardt J. Nat Rev Endocrinol 2024 (via search summary). <a href="https://www.nature.com/articles/s41574-024-00985-x" target="_blank" rel="noopener">nature.com</a></li>
<li id="ref-3">Diagnosis and management of central diabetes insipidus in adults. Clin Endocrinol 2019 (PubMed 30269342) (via search summary).</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Reviews 2023/2024", "<span class='warn'>Search summary</span>", "Diagnosis, treatment"],["Cut-offs, doses", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "diwork"]], "qc")}
` }
]
});
