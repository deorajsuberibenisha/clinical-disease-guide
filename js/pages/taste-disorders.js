/* Taste disorders (dysgeusia, hypogeusia, ageusia) — NEW (batch N-270, 22 Dec 2026). Related: smell-loss, burning-mouth-syndrome, xerostomia, oral-candidiasis, bells-palsy-adult, zinc-deficiency, covid-19, chemo-symptoms, tongue-disorders, vestibular-schwannoma. Sources: no search run for this topic this batch — content recalled from Hummel T, et al. Position paper on olfactory and gustatory dysfunction (Rhinology/EAACI reviews), Doty RL. Drug-induced taste disorders (Drug Saf 2008), AAO-HNS clinical consensus on smell and taste disorders, Cochrane review of interventions for taste disturbance (Kumbargere Nagraj 2017: zinc evidence low quality), marked. Calculator: tastecalc. */
registerPage({
id: "taste-disorders",
title: "Taste disorders (dysgeusia, hypogeusia, ageusia)",
subtitle: "Most \"taste loss\" is actually smell loss: flavour depends mainly on smell. True taste disorders affect sweet, salty, sour, bitter and umami perception via cranial nerves VII (anterior two-thirds of the tongue, chorda tympani), IX (posterior third) and X. Terms: ageusia (absent), hypogeusia (reduced), dysgeusia or parageusia (distorted: metallic, bitter, salty), phantogeusia (taste without a stimulus). Causes: Drugs (commonest reversible cause): metronidazole, clarithromycin, terbinafine, ACE inhibitors (captopril), lithium, metformin, allopurinol, chemotherapy, penicillamine, carbimazole, antithyroid drugs, zopiclone (bitter), acetazolamide (carbonated drinks); Oral causes: poor hygiene, periodontitis, candidiasis, xerostomia (Sjögren, radiotherapy, anticholinergics), dentures, smoking, burning mouth syndrome; Infection: viral URTI and COVID-19 (often with smell loss); Nerve injury: Bell's palsy (chorda tympani), middle ear surgery, tonsillectomy, dental procedures, head injury; Systemic: zinc deficiency, B12 deficiency, hypothyroidism, diabetes, CKD (uraemic metallic taste), liver disease, pregnancy (dysgeusia), cancer, ageing; Central: stroke, MS, tumours, epilepsy (gustatory aura), psychiatric (depression, psychosis); Assessment: history (onset, medicines, URTI, procedures, smell), examine mouth, ears, cranial nerves; test smell separately; bloods (FBC, glucose, U&E, LFT, TFT, B12, zinc if suspected); taste testing (whole-mouth solutions or taste strips) in specialist clinics; MRI if there are neurological signs or the cause is unexplained and persistent. Management: Treat the cause: stop or switch the offending drug; oral hygiene and dental care; treat candidiasis; saliva substitutes for dry mouth; correct deficiencies (zinc supplementation only helps if deficient); Post-viral and Bell's palsy cases often recover over weeks to months; Practical advice: flavour enhancement (herbs, spices, citrus), food temperature and texture variety, avoid excess salt or sugar to compensate (risk in hypertension or diabetes), plastic cutlery for metallic taste (chemotherapy), and nutritional monitoring (weight loss in older adults); Red flags: unilateral persistent taste loss with other cranial nerve signs, hearing loss, or facial numbness (acoustic neuroma, skull base lesion).",
age: "All ages (more common with age)", specs: ["ent","medicine"],
keywords: ["taste disorder","dysgeusia metallic taste","ageusia hypogeusia","taste versus smell loss flavour","drug induced taste disturbance metronidazole","chorda tympani taste Bell's palsy","zinc deficiency taste","COVID taste loss","chemotherapy taste changes","taste testing strips","phantogeusia","burning mouth taste"],
related: ["smell-loss","burning-mouth-syndrome","xerostomia","oral-candidiasis","bells-palsy-adult","zinc-deficiency","covid-19","chemo-symptoms","tongue-disorders","vestibular-schwannoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">"Taste loss" is usually smell loss — test both; true taste disorders are commonly caused by drugs (metronidazole, clarithromycin, terbinafine, ACEi, chemotherapy), oral disease, dry mouth, viral infection, chorda tympani injury (Bell's palsy) and zinc/B12 deficiency; treat the cause, give practical food advice, and image if neurological red flags.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Smell loss.</p></div>
<div><h4>Drugs</h4><p>Check list.</p></div>
<div><h4>Mouth</h4><p>Hygiene, candida.</p></div>
<div><h4>Nerve</h4><p>Chorda tympani.</p></div>
<div><h4>Bloods</h4><p>Zinc, B12, TFT.</p></div>
<div><h4>Red flag</h4><p>Cranial nerves.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, taste complaints often follow metronidazole courses or dental problems; older people who lose taste may eat less or add more salt and chilli (ema) — monitor weight and BP ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects nutrition and quality of life ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Taste bud turnover (~10 days), cranial nerve pathways, saliva as solvent.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of zinc in non-deficient patients.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Loss, reduction, distortion, phantom tastes.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Smell loss, oral pathology, psychiatric.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Smell test, bloods, taste strips, MRI if red flags.</li></ul>
` },

{ id: "staging", title: "Taste disorder tool", html: `
<p>Tick features: the tool suggests likely causes and steps.</p>
<div class="calc" data-calc="tastecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-directed; dietary strategies.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Review culprits (${dr("metronidazole")}, ${dr("metformin")}, ${dr("allopurinol")}); ${dr("zinc")} only if deficient; saliva substitutes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Chemotherapy: metallic taste — plastic cutlery, cold foods.</li><li>Pregnancy: dysgeusia usually resolves.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Metallic taste on metronidazole", "Reassure; resolves after stopping"],["Taste loss after cold, smell also gone", "Post-viral olfactory loss — smell training"],["Unilateral taste loss + hearing loss", "MRI — vestibular schwannoma"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Weight loss, malnutrition, excess salt/sugar intake, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after drug change or treatment; weight monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Taste complaint", [F.s("Test smell separately"), F.a, F.d("Smell normal?"), F.b([["Yes", F.e("True taste disorder — drugs, mouth, nerves, bloods")], ["No", F.e("Smell loss pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not testing smell", "Wrong diagnosis", "Test both"],["Missing drug cause", "Persisting symptom", "Medication review"],["Zinc for everyone", "No benefit", "Only if deficient"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Nerve for anterior tongue taste?", "Chorda tympani (CN VII).")}
${qa("Intern/MO", "Commonest reversible cause?", "Medicines.")}
${qa("Specialist", "Red flags?", "Unilateral loss with cranial nerve signs.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hummel T, et al. Position paper on olfactory dysfunction (2017) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/29528615/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Doty RL, et al. Influences of drugs on taste and smell (Drug Saf 2008) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/18366245/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Kumbargere Nagraj S, et al. Interventions for managing taste disturbances, Cochrane (2017) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/29200058/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, assessment, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "tastecalc"]], "qc")}
` }
]
});
