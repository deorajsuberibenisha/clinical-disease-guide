/* Primary thyroid lymphoma — NEW (batch N-408, 22 Dec 2026). Related: thyroid-cancer, anaplastic-thyroid-cancer, goitre, thyroid-nodule, non-hodgkin-lymphoma, marginal-zone-lymphoma, thyroid-adult, stridor-approach-child, hoarseness-laryngeal, sreat-hashimoto-encephalopathy. Sources (search summaries): Reviews PMC3780647, PMC3791833 (Hashimoto association, presentation, rapid diagnosis); PMC10244227, PMC7364891 (40–80× risk, DLBCL > 50%, MALT 20–30%); BTA guidelines via review (prognosis subtype dependent, 5-year survival as low as 45%); small series (MALT 100%, DLBCL 87.5%); Medscape (combined modality, MALT radiotherapy alone, R-CHOP); Frontiers Oncol 2023; Discover Oncol 2025. Demographics, clinical/US features, biopsy method, staging, role of surgery/steroids, anaplastic differential recalled, marked. Calculator: ptlcalc. */
registerPage({
id: "primary-thyroid-lymphoma",
title: "Primary thyroid lymphoma",
subtitle: "Reviews and BTA guidance (via search summary): rare thyroid malignancy closely linked to Hashimoto thyroiditis (40–80-fold higher risk); presents with rapidly enlarging goitre and pressure symptoms — rapid accurate diagnosis needed; DLBCL > 50%, MALT lymphoma 20–30%; DLBCL worse prognosis than MALT; prognosis generally excellent but 5-year survival as low as 45% depending on subtype; DLBCL — combined modality (R-CHOP plus radiotherapy consolidation); MALT — radiotherapy alone probably adequate; limited trials. Recalled: typically women aged 60–70; painless, rapidly growing (weeks) firm neck mass, dysphagia, hoarseness, stridor, B symptoms in a minority; most patients hypothyroid; ultrasound — markedly hypoechoic, pseudocystic mass; FNA may suggest lymphoma but core or open biopsy with flow cytometry needed for subtype; staging PET-CT, bone marrow; surgery limited to diagnosis or airway relief (not primary treatment); steroids may rapidly shrink airway-threatening mass but compromise diagnosis — biopsy first if safe; differential — anaplastic thyroid cancer (very poor prognosis; distinguish urgently).",
age: "Older adults (60–70), mostly women", specs: ["onc","endo","ent"],
keywords: ["thyroid lymphoma","primary thyroid lymphoma","rapidly enlarging goitre","hashimoto lymphoma","thyroid malt lymphoma","thyroid dlbcl","neck mass hoarseness elderly woman","rapid thyroid swelling"],
related: ["thyroid-cancer","anaplastic-thyroid-cancer","goitre","thyroid-nodule","non-hodgkin-lymphoma","marginal-zone-lymphoma","thyroid-adult","stridor-approach-child","hoarseness-laryngeal","sreat-hashimoto-encephalopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older woman with known Hashimoto thyroiditis whose goitre grows quickly over weeks with pressure symptoms (dysphagia, hoarseness, breathlessness) may have primary thyroid lymphoma; urgent ultrasound and core biopsy with flow cytometry distinguish it from anaplastic thyroid cancer; diffuse large B-cell lymphoma is treated with R-CHOP and radiotherapy, MALT lymphoma with radiotherapy alone — surgery is for diagnosis or airway rescue, not cure.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Hashimoto, older women.</p></div>
<div><h4>Sign</h4><p>Rapid goitre.</p></div>
<div><h4>Biopsy</h4><p>Core + flow.</p></div>
<div><h4>DLBCL</h4><p>R-CHOP + RT.</p></div>
<div><h4>MALT</h4><p>RT alone.</p></div>
<div><h4>Exclude</h4><p>Anaplastic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a rapidly enlarging goitre in a patient with hypothyroidism needs urgent ultrasound and biopsy at JDWNRH; airway threat requires ENT/anaesthesia; lymphoma subtyping and chemotherapy may need referral; continue ${dr("thyroxine")} ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 2–5% of thyroid cancers and 1–2% of extranodal lymphomas (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic autoimmune lymphocytic infiltration of the thyroid provides lymphoid tissue in which B-cell clones arise (MALT), which may transform to DLBCL.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of surgery is debated; most favour chemotherapy/radiotherapy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Rapidly enlarging, firm, painless goitre.</li><li>Dysphagia, hoarseness, stridor, SVC obstruction.</li><li>Hypothyroidism; B symptoms (fever, sweats, weight loss) in some.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Anaplastic thyroid cancer", "Very rapid, hard, invasive, histology"],["Hashimoto goitre", "Slow growth"],["Haemorrhage into nodule", "Sudden painful swelling"],["Riedel thyroiditis", "Woody fibrosis, IgG4"],["Subacute thyroiditis", "Painful, high ESR"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Thyroid function, antibodies, LDH, FBC.</li><li>Ultrasound (hypoechoic); core/open biopsy with flow cytometry and immunohistochemistry.</li><li>PET-CT staging; airway imaging.</li></ul>
` },

{ id: "staging", title: "Thyroid lymphoma tool", html: `
<p>Tick features: the tool suggests urgency and treatment pathway.</p>
<div class="calc" data-calc="ptlcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>DLBCL: R-CHOP (3–6 cycles) ± involved-site radiotherapy.${r(1,2)}</li><li>MALT (localised): radiotherapy alone.</li><li>Airway compromise: urgent ENT/oncology; steroids after biopsy if possible; tracheostomy/surgery rarely.</li><li>${dr("thyroxine")} replacement.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>R-CHOP: infection, cardiotoxicity (doxorubicin), hepatitis B reactivation — screen HBV.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly frail: reduced-intensity chemotherapy.</li><li>HBV carriers: antiviral prophylaxis with rituximab.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stridor before biopsy", "Secure airway; biopsy then steroids"],["FNA says 'lymphocytes'", "Core biopsy with flow"],["Unable to tell lymphoma from anaplastic", "Urgent expert histology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway obstruction, SVC syndrome, relapse, treatment toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Oncology follow-up, thyroid function, PET after treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rapidly enlarging goitre", [F.s("Ultrasound, airway check"), F.a, F.d("Core biopsy: lymphoma?"), F.b([["Yes", F.e("Subtype → R-CHOP ± RT or RT alone")], ["No", F.e("Anaplastic/other thyroid cancer pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Total thyroidectomy as first step", "Unnecessary morbidity", "Biopsy first"],["Steroids before biopsy", "Non-diagnostic tissue", "Biopsy when safe"],["Dismissing growth in Hashimoto", "Delay", "Urgent ultrasound"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main risk factor?", "Hashimoto thyroiditis.")}
${qa("Intern/MO", "Commonest subtype?", "Diffuse large B-cell lymphoma.")}
${qa("Specialist", "Treatment of localised MALT?", "Radiotherapy alone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Primary thyroid lymphoma review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3780647" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Primary thyroid lymphoma: subtypes and outcomes (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10244227" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Hashimoto risk, subtypes, prognosis, treatment", "<span class='warn'>Search summary</span>", "Reviews/BTA"],["Demographics, biopsy method, airway care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ptlcalc"]], "qc")}
` }
]
});
