/* Insulinoma — NEW (batch N-325, 22 Dec 2026). Related: hypoglycaemia-adult, hypo-adult, neuroendocrine-tumours, multiple-endocrine-neoplasia, pancreatic-cystic-lesions, hypoglycaemic-agent-overdose, weight-gain-approach, first-seizure-adult, pancreatic-cancer, parathyroid-carcinoma. Sources (search summaries): MSD Manual professional Insulinoma (supervised 48–72 h fast; Whipple triad; C-peptide ≥ 0.6 ng/mL [0.2 nmol/L], proinsulin ≥ 5 pmol/L; C-peptide suppression test; EUS > 90%; PET; CT not useful; enucleation; distal subtotal pancreatectomy; cure ~90%; diazoxide + natriuretic; octreotide variably effective); Endotext NBK278981 (GLP-1R PET/CT for benign insulinomas; secretagogue screen); AMBOSS. Malignancy/MEN1 proportions, presentation, dietary measures, everolimus recalled, marked. Calculator: insulinomacalc. */
registerPage({
id: "insulinoma",
title: "Insulinoma",
subtitle: "The commonest functioning pancreatic neuroendocrine tumour, usually small, single and benign (recalled; about 10% malignant, about 10% multiple or with MEN1). Recalled presentation: fasting or exercise-induced neuroglycopenia (confusion, odd behaviour, seizures) with weight gain from eating to avoid symptoms; often misdiagnosed as epilepsy or psychiatric illness. Diagnosis (via search summary): Whipple triad; Supervised 72-hour fast; At glucose < 3.0 mmol/L: inappropriately raised insulin, C-peptide ≥ 0.2 nmol/L and proinsulin ≥ 5 pmol/L, with a negative sulfonylurea screen to exclude factitious causes; Localisation (via search summary): EUS (> 90% sensitive), GLP-1 receptor PET/CT; CT alone often misses it. Treatment (via search summary): Enucleation of small superficial tumours, or distal pancreatectomy; cure about 90%; Diazoxide with a diuretic for persistent hypoglycaemia; octreotide if refractory; Recalled: frequent carbohydrate meals; MEN1 screening (calcium, PTH, prolactin); everolimus for malignant disease.",
age: "Adults (40–60)", specs: ["endo","surg","onc"],
keywords: ["insulinoma","fasting hypoglycaemia adult","Whipple triad","72-hour fast","insulin C-peptide proinsulin","sulfonylurea screen factitious","endoscopic ultrasound pancreas","GLP-1 receptor PET","enucleation pancreatic tumour","diazoxide hypoglycaemia","MEN1 insulinoma","neuroglycopenia misdiagnosed epilepsy"],
related: ["hypoglycaemia-adult","hypo-adult","neuroendocrine-tumours","multiple-endocrine-neoplasia","pancreatic-cystic-lesions","hypoglycaemic-agent-overdose","weight-gain-approach","first-seizure-adult","pancreatic-cancer","parathyroid-carcinoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent fasting or exertional confusion, odd behaviour or seizures that resolve with sugar — in a non-diabetic adult — may be an insulinoma: document the Whipple triad, do a supervised 72-hour fast measuring glucose, insulin, C-peptide, proinsulin and a sulfonylurea screen, localise with EUS or GLP-1 receptor PET, and refer for enucleation or pancreatectomy; use frequent meals, diazoxide or octreotide meanwhile.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Fasting hypo.</p></div>
<div><h4>Prove</h4><p>Whipple triad.</p></div>
<div><h4>Test</h4><p>72-h fast.</p></div>
<div><h4>Exclude</h4><p>Sulfonylurea.</p></div>
<div><h4>Locate</h4><p>EUS, GLP-1R PET.</p></div>
<div><h4>Cure</h4><p>Surgery ~90%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, insulin/C-peptide assays may need sending out; a supervised fast can be done at JDWNRH; EUS and pancreatic surgery may need referral to India ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1–4 per million per year (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Autonomous insulin secretion despite low glucose.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>48 vs 72-hour fast; imaging order.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Neuroglycopenia, adrenergic symptoms, weight gain, amnesia for episodes.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Factitious insulin/sulfonylurea, post-bariatric hypoglycaemia, insulin autoimmune, adrenal insufficiency, non-islet tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>72-h fast bloods, beta-hydroxybutyrate, sulfonylurea screen, insulin antibodies, EUS, MRI, GLP-1R PET.</li></ul>
` },

{ id: "staging", title: "Insulinoma tool", html: `
<p>Enter values at hypoglycaemia: the tool interprets.</p>
<div class="calc" data-calc="insulinomacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery; medical bridging.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dextrose")}; ${dr("glucagon")}; diazoxide; ${dr("octreotide")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>MEN1: multiple tumours, more recurrence.</li><li>Pregnancy: symptoms may change; specialist.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Epilepsy' not responding to drugs", "Check glucose during attack"],["High insulin, low C-peptide", "Exogenous insulin"],["High C-peptide, sulfonylurea positive", "Factitious/accidental secretagogue"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Brain injury from hypoglycaemia, accidents, pancreatic fistula after surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-op glucose; MEN1 surveillance where relevant.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fasting hypoglycaemia, non-diabetic", [F.s("72-h fast; insulin, C-peptide, SU screen"), F.a, F.d("Endogenous hyperinsulinism?"), F.b([["Yes", F.e("EUS/GLP-1R PET → surgery")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled epilepsy/psychiatric", "Delay", "Glucose in attacks"],["No SU screen", "Unneeded surgery", "Always test"],["CT negative = no tumour", "Missed", "EUS/PET"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnostic triad?", "Whipple.")}
${qa("Intern/MO", "Gold standard test?", "72-hour fast.")}
${qa("Specialist", "Best localisation?", "EUS / GLP-1R PET.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual insulinoma (via search summary). <a href="https://www.msdmanuals.com/professional/oncology/gastrointestinal-and-pancreatic-neuroendocrine-tumors-nets/insulinoma" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Endotext insulinoma (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK278981" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">AMBOSS insulinoma (via search summary). <a href="https://www.amboss.com/us/knowledge/insulinoma" target="_blank" rel="noopener">AMBOSS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, localisation, treatment", "<span class='warn'>Search summary</span>", "MSD/Endotext"],["Epidemiology, MEN1", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "insulinomacalc"]], "qc")}
` }
]
});
