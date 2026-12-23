/* Amiodarone-associated thyroid dysfunction — NEW (batch N-210, 22 Dec 2026). Related: thyroid-adult, thyroid-function-tests, thyroid-storm, af-adult, ventricular-tachycardia, arrhythmia-adult, goitre, iodine-deficiency-disorders, subacute-thyroiditis, hf-adult. Sources (search summaries): Bartalena L, et al. 2018 European Thyroid Association guidelines for the management of amiodarone-associated thyroid dysfunction (Eur Thyroid J 2018;7:55–66; PMC5869486; PubMed/QxMD 29594056; Pisa and Insubria repositories; Medical Dialogues summary): two main AIT types plus mixed forms; type 1 thionamides ± sodium perchlorate for a few weeks; type 2 oral glucocorticoids; mixed/indefinite thionamides with glucocorticoids added from start if uncertain or after weeks if poor response; type 2 followed without treatment after euthyroidism; type 1 definitive thyroidectomy or radioiodine; emergency thyroidectomy when cardiac status rapidly deteriorates; continue/stop amiodarone individualised by cardiologists and endocrinologists; AIH — withdrawal not required, overt treated with levothyroxine, subclinical may be followed. Comparison table (PMC7798414 table 2): type 1 underlying thyroid abnormality and increased vascularity on colour-flow Doppler; type 2 usually normal gland, no hypervascularity. PMC6113588 review. Iodine content, incidence, prednisolone dose, TFT monitoring schedule recalled, marked. Calculator: amiothy. */
registerPage({
id: "amiodarone-thyroid-dysfunction",
title: "Amiodarone-associated thyroid dysfunction",
subtitle: "Amiodarone is iodine-rich (about 37% iodine by weight) with a very long half-life, and causes thyroid dysfunction in about 15–20% of users. Amiodarone-induced hypothyroidism (AIH) is commoner in iodine-sufficient areas and in people with Hashimoto's thyroiditis (TPO antibodies). Amiodarone does not need to be stopped: treat overt AIH with levothyroxine, and subclinical AIH may be monitored (2018 European Thyroid Association guideline). Amiodarone-induced thyrotoxicosis (AIT) can occur during treatment or months after stopping, and may present as worsening arrhythmia, heart failure or weight loss. Type 1 AIT is iodine-induced hyperthyroidism in an abnormal gland (nodular goitre, latent Graves'), with increased vascularity on colour-flow Doppler. Treat it with thionamides (carbimazole/methimazole), sometimes with perchlorate for a few weeks, then definitive radioiodine or thyroidectomy. Type 2 AIT is destructive thyroiditis in a normal gland, with no hypervascularity; treat it with oral glucocorticoids (e.g. prednisolone 30–40 mg/day tapered over about 3 months). Mixed or uncertain forms get thionamides, with steroids added early or if the response is poor. Deciding whether to continue amiodarone is a joint cardiology–endocrinology decision. Emergency thyroidectomy is needed if cardiac status deteriorates. Check TFTs at baseline and every 6 months during treatment and for 1–2 years after stopping.",
age: "Adults on amiodarone", specs: ["endo","cardio"],
keywords: ["amiodarone thyroid","amiodarone-induced thyrotoxicosis","AIT type 1","AIT type 2","amiodarone-induced hypothyroidism","destructive thyroiditis","iodine-induced hyperthyroidism","colour flow Doppler thyroid","thyroid function on amiodarone","carbimazole amiodarone","prednisolone thyroiditis","ETA 2018 amiodarone"],
related: ["thyroid-adult","thyroid-function-tests","thyroid-storm","af-adult","ventricular-tachycardia","arrhythmia-adult","goitre","iodine-deficiency-disorders","subacute-thyroiditis","hf-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">AIH: no need to stop amiodarone; levothyroxine for overt.${r(1)} AIT type 1 (abnormal gland, Doppler hypervascular) → thionamide ± perchlorate; type 2 (destructive, no hypervascularity) → glucocorticoids; mixed → thionamide ± steroid;${r(1,2)} continue amiodarone by joint decision.${r(1)}</p>
<div class="glance">
<div><h4>Iodine</h4><p>37% by weight.</p></div>
<div><h4>AIH</h4><p>Levothyroxine.</p></div>
<div><h4>AIT 1</h4><p>Thionamide.</p></div>
<div><h4>AIT 2</h4><p>Steroid.</p></div>
<div><h4>Tell apart</h4><p>Doppler.</p></div>
<div><h4>Monitor</h4><p>TFT 6-monthly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan was historically iodine-deficient with endemic goitre — nodular glands raise the risk of type 1 AIT; check TFTs before and during amiodarone; thyroid ultrasound is available at JDWNRH and regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>AIT is more dangerous because of underlying heart disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Iodine load (Jod-Basedow in abnormal gland; Wolff–Chaikoff failure → hypothyroidism) and direct cytotoxic thyroiditis; amiodarone also inhibits T4→T3 conversion (raised fT4, normal TSH initially is expected).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Use of perchlorate (limited availability).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>AIT: weight loss, tremor, new/worsening AF, heart failure; AIH: fatigue, cold intolerance, weight gain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Expected amiodarone TFT changes (mild fT4 rise, normal TSH), Graves', subacute thyroiditis, non-thyroidal illness.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TSH, fT4, fT3 at baseline, then 6-monthly.</li><li>TPO/TRAb antibodies; thyroid ultrasound with colour-flow Doppler.${r(2)}</li></ul>
` },

{ id: "staging", title: "Amiodarone thyroid tool", html: `
<p>Enter results: the tool classifies and suggests management.</p>
<div class="calc" data-calc="amiothy"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>AIH: levothyroxine; continue amiodarone.${r(1)}</li><li>AIT type 1: carbimazole (high dose) ± perchlorate; then definitive therapy.${r(1)}</li><li>AIT type 2: prednisolone, taper over ~3 months.${r(1)}</li><li>Mixed: thionamide ± steroids.${r(1)}</li><li>Beta-blocker for symptoms; thyroidectomy if refractory/cardiac deterioration.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("thyroxine")}; ${dr("carbimazole")}; ${dr("ptu")}; ${dr("prednisolone")}; ${dr("propranolol")}; ${dr("amiodarone_iv")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid amiodarone where possible (fetal thyroid).</li><li>Elderly with heart failure: low threshold for thyroidectomy in AIT.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["AIT with worsening VT", "Urgent endocrine/cardiology; consider thyroidectomy"],["TSH low 6 months after stopping amiodarone", "AIT still possible"],["Raised fT4, normal TSH on amiodarone", "Expected effect; repeat"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arrhythmia, heart failure, thyroid storm, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>TFTs every 6 months on treatment and for 1–2 years after stopping.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal TFT on amiodarone", [F.s("TSH low or high?"), F.a, F.d("Thyrotoxic?"), F.b([["Yes", F.e("Doppler: type 1 → thionamide; type 2 → steroid")], ["No (high TSH)", F.e("Levothyroxine, continue amiodarone")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping amiodarone for AIH", "Arrhythmia risk", "Levothyroxine"],["Treating type 2 with thionamide only", "Slow recovery", "Steroids"],["No TFT after stopping", "Missed late AIT", "Monitor 1–2 years"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why does amiodarone affect thyroid?", "High iodine content and direct toxicity.")}
${qa("Intern/MO", "AIH management?", "Levothyroxine; continue amiodarone.")}
${qa("Specialist", "Type 2 AIT treatment?", "Oral glucocorticoids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Bartalena L, et al. 2018 ETA guidelines for amiodarone-associated thyroid dysfunction (PMC5869486) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5869486" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">AIT type 1 vs type 2 comparison table (PMC7798414) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7798414/table/T2" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AIT types, treatments, AIH, definitive therapy, joint decision", "<span class='warn'>Search summary</span>", "ETA 2018"],["Iodine %, incidence, doses, monitoring", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "amiothy"]], "qc")}
` }
]
});
