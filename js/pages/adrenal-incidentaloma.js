/* Adrenal incidentaloma — NEW (batch N-140, 22 Dec 2026). Related: cushing-syndrome, endocrine-htn, adrenal-insufficiency, htn-adult, potassium-adult. Sources (search summaries): Fassnacht M et al. ESE/ENSAT 2023 guideline on adrenal incidentalomas, Eur J Endocrinol 2023;189(1):G1–G42 (PubMed 37318239): all patients — metanephrines + 1 mg DST (cortisol ≤ 50 nmol/L normal; continuous variable); frail may skip; homogeneous ≤ 10 HU benign regardless of size (no further imaging, ~70%); &gt; 4 cm inhomogeneous or &gt; 20 HU → surgery usual; others MDT. Marked: aldosterone screen, follow-up (expert). Calculator: adrinc. */
registerPage({
id: "adrenal-incidentaloma",
title: "Adrenal incidentaloma",
subtitle: "An adrenal mass found on imaging done for another reason. Every patient needs a 1 mg overnight dexamethasone test and metanephrines (plus aldosterone/renin if hypertensive or low potassium). A homogeneous mass ≤ 10 HU on unenhanced CT is benign and needs no more imaging.",
age: "Adults", specs: ["endo","medicine"],
keywords: ["adrenal incidentaloma","adrenal mass","adrenal adenoma","dexamethasone suppression test","Hounsfield units","autonomous cortisol secretion"],
related:["cushing-syndrome","endocrine-htn","adrenal-insufficiency","htn-adult","potassium-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Two questions: is it <b>hormonally active</b> and is it <b>malignant</b>? 1 mg DST and metanephrines answer the first; unenhanced CT density answers the second.${r(1)}</p>
<div class="glance">
<div><h4>DST</h4><p>≤ 50 nmol/L normal.</p></div>
<div><h4>Metanephrines</h4><p>Plasma/urine.</p></div>
<div><h4>≤ 10 HU</h4><p>Benign.</p></div>
<div><h4>&gt; 4 cm + &gt; 20 HU</h4><p>Surgery.</p></div>
<div><h4>Hypertension</h4><p>Aldo/renin.</p></div>
<div><h4>MDT</h4><p>Others.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Dexamethasone and serum cortisol are available at the national referral hospital; metanephrines and aldosterone/renin often need sending to India ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Type", "Note"], [["Non-functioning adenoma", "Most"],["Mild autonomous cortisol secretion", "DST cortisol &gt; 50 nmol/L without overt Cushing"],["Phaeochromocytoma", "Can be silent"],["Aldosteronoma", "Hypertension, low K"],["Adrenocortical carcinoma", "Large, heterogeneous"],["Metastasis, myelolipoma, cyst, TB/haemorrhage", "Bilateral: TB, metastases"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Lipid-rich adenomas have low attenuation (≤ 10 HU) on unenhanced CT; carcinomas and phaeochromocytomas are dense and heterogeneous.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ESE 2023 removed the &lt; 4 cm limit for benign ≤ 10 HU lesions.${r(1)} DST results are read as a continuous variable, not yes/no.${r(1)}</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Cushingoid features, diabetes, osteoporosis, hypertension.</li><li>Episodic headache, sweating, palpitations (phaeo).</li><li>Weakness, hypokalaemia (aldosteronism).</li><li>Known cancer (metastasis); TB history (bilateral adrenal TB).</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["≤ 10 HU, homogeneous", "Benign adenoma"],["&gt; 4 cm, &gt; 20 HU, heterogeneous", "Carcinoma"],["Paroxysms, high metanephrines", "Phaeochromocytoma"],["Bilateral, TB history, low cortisol", "Adrenal TB — Addison's"],["Macroscopic fat", "Myelolipoma"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>1 mg overnight DST (11 pm dexamethasone, 8–9 am cortisol).${r(1)}</li><li>Plasma free or urine metanephrines.</li><li>Aldosterone/renin ratio if hypertension or hypokalaemia ${LB.exp()}.</li><li>Unenhanced CT (or MRI chemical shift).</li></ul>
` },

{ id: "staging", title: "Decision tool", html: `
<p>Enter size, HU and hormone results: the tool sorts the pathway (ESE 2023).</p>
<div class="calc" data-calc="adrinc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Benign, non-functioning: no further imaging or routine follow-up.${r(1)}</li><li>Mild autonomous cortisol: screen and treat diabetes, hypertension, osteoporosis; surgery case by case.</li><li>Phaeo, aldosteronoma, overt Cushing, suspected carcinoma: refer for surgery (alpha-blockade before phaeo surgery).</li><li>Indeterminate: MDT, repeat imaging.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("dexamethasone")} 1 mg for the suppression test. Never biopsy before excluding phaeochromocytoma ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frail with limited life expectancy: hormone testing may not be needed.${r(1)}</li><li>Young patients (&lt; 40): higher chance of significant lesion — MRI preferred.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CT for kidney stone: 2 cm adrenal mass, 5 HU", "Benign — DST and metanephrines only"],["5 cm, 35 HU, heterogeneous", "Possible carcinoma — surgery"],["Bilateral masses, low BP, TB history", "Short Synacthen — Addison's"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypertensive crisis (phaeo, biopsy/surgery), adrenal crisis after cortisol-secreting adenoma removal.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Mild autonomous cortisol secretion: yearly review of comorbidities ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adrenal incidentaloma", [F.s("DST + metanephrines (± aldo/renin)"), F.a, F.e("Unenhanced CT HU"), F.a, F.d("≤ 10 HU homogeneous?"), F.b([["Yes", F.e("Benign — stop imaging")], ["No", F.e("MDT; surgery if &gt; 4 cm + &gt; 20 HU")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No hormone tests", "Missed phaeo/Cushing", "Test all"],["Biopsy before metanephrines", "Crisis", "Exclude phaeo"],["Repeated scans of benign lesions", "Radiation, cost", "Stop if ≤ 10 HU"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Screening test for cortisol excess?", "1 mg overnight dexamethasone suppression test.")}
${qa("Intern/MO", "Normal post-DST cortisol?", "≤ 50 nmol/L (1.8 µg/dL).")}
${qa("Specialist", "When no further imaging?", "Homogeneous ≤ 10 HU on unenhanced CT, any size (ESE 2023).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fassnacht M et al. European Society of Endocrinology clinical practice guidelines on the management of adrenal incidentalomas (with ENSAT). Eur J Endocrinol 2023;189(1):G1–G42 (PubMed 37318239) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37318239/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ESE 2023", "<span class='warn'>Search summary</span>", "DST, HU, surgery"],["Aldo screen, follow-up", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "adrinc"]], "qc")}
` }
]
});
