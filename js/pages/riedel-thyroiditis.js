/* Riedel thyroiditis (IgG4-related sclerosing thyroiditis) — NEW (batch N-408, 22 Dec 2026). Related: igg4-related-disease, goitre, primary-thyroid-lymphoma, anaplastic-thyroid-cancer, retroperitoneal-fibrosis, thyroid-adult, hypoparathyroidism, subacute-thyroiditis, hoarseness-laryngeal, thyroid-nodule. Sources (search summaries): IgG4-related sclerosing thyroiditis review (PMC10412505 / Virchows Arch 2023 s00428-023-03561-2 — classification, glucocorticoids, tamoxifen, MMF); Biomedicines 2023 (PMC10295784 — IgG4 thyroid spectrum, normal IgG4 does not exclude); PMC5216195, PMC6942777 (presentation, biopsy mandatory, immunomodulators for relapse); case study PMC12386525. Demographics, extension, associated fibrosclerosis, ultrasound/FNA, doses, surgery, differential recalled, marked. Calculator: riedcalc. */
registerPage({
id: "riedel-thyroiditis",
title: "Riedel thyroiditis (IgG4-related sclerosing thyroiditis)",
subtitle: "Reviews (via search summary): now regarded as IgG4-related disease (IgG4-related sclerosing thyroiditis), within an IgG4-related thyroid disease spectrum (with IgG4 Hashimoto and IgG4 Graves); gland firm (\"woody\", \"stony\", \"iron-hard\") and enlarged, with local pain, compressive symptoms (dyspnoea, dysphagia, hoarseness, respiratory insufficiency) and hypothyroidism; biopsy and histology mandatory; normal serum IgG4 does not exclude; glucocorticoids mainstay; tamoxifen and mycophenolate alternatives; azathioprine, methotrexate, rituximab for relapse; historical thyroidectomy. Recalled: very rare, women 30–50; fibrosis extends beyond capsule into neck muscles, trachea, oesophagus, recurrent laryngeal nerves, carotid sheath; may cause hypoparathyroidism; associated multifocal fibrosclerosis — retroperitoneal fibrosis, sclerosing cholangitis, orbital pseudotumour, mediastinal fibrosis; ultrasound — hypoechoic, avascular, poorly defined; FNA often acellular; open/core biopsy; prednisolone ~ 0.5–1 mg/kg/day tapered; tamoxifen 10–20 mg twice daily (TGF-β effect); limited surgery (isthmusectomy) for tracheal compression; levothyroxine for hypothyroidism; differential — anaplastic carcinoma, lymphoma.",
age: "Adults (30–50), women more than men", specs: ["endo","ent","rheum"],
keywords: ["riedel thyroiditis","riedel struma","igg4 thyroiditis","woody thyroid","stony hard goitre","fibrosing thyroiditis","invasive fibrous thyroiditis","igg4 related sclerosing thyroiditis"],
related: ["igg4-related-disease","goitre","primary-thyroid-lymphoma","anaplastic-thyroid-cancer","retroperitoneal-fibrosis","thyroid-adult","hypoparathyroidism","subacute-thyroiditis","hoarseness-laryngeal","thyroid-nodule"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A stone-hard, fixed goitre that slowly causes breathing or swallowing difficulty, hoarseness and hypothyroidism, sometimes with other fibrosing disease (retroperitoneal fibrosis, sclerosing cholangitis), suggests Riedel thyroiditis — part of IgG4-related disease; open or core biopsy is essential to exclude anaplastic cancer and lymphoma, and treatment is glucocorticoids (with tamoxifen, mycophenolate or rituximab for relapse), levothyroxine and limited surgery only for airway compression.${r(1,2)}</p>
<div class="glance">
<div><h4>Gland</h4><p>Woody hard.</p></div>
<div><h4>Disease</h4><p>IgG4-RD.</p></div>
<div><h4>Biopsy</h4><p>Mandatory.</p></div>
<div><h4>First</h4><p>Steroids.</p></div>
<div><h4>Alt</h4><p>Tamoxifen, RTX.</p></div>
<div><h4>Surgery</h4><p>Airway only.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a hard fixed goitre should be biopsied at JDWNRH to exclude malignancy; ${dr("prednisolone")} and ${dr("thyroxine")} are available; check for TB before long-term steroids ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Extremely rare (about 1 in 100,000 surgical series per year) (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IgG4-positive plasma cell infiltration, storiform fibrosis and obliterative phlebitis replace thyroid tissue and invade surrounding structures.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Not all Riedel cases show IgG4 features; relationship debated.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hard, painless or mildly painful, fixed goitre.</li><li>Dyspnoea, stridor, dysphagia, hoarseness.</li><li>Hypothyroidism, hypoparathyroidism.</li><li>Extra-thyroid fibrosis features.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Anaplastic carcinoma", "Rapid, older, histology"],["Thyroid lymphoma", "Hashimoto, rapid growth"],["Fibrous Hashimoto", "Confined to gland"],["Subacute thyroiditis", "Painful, high ESR, transient"],["Metastatic cancer", "Known primary"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TFT, calcium, serum IgG4, ESR/CRP.</li><li>Ultrasound/CT/MRI neck; core/open biopsy.</li><li>Screen for other IgG4-RD sites (CT chest/abdomen).</li></ul>
` },

{ id: "staging", title: "Riedel tool", html: `
<p>Tick features: the tool suggests diagnosis and therapy.</p>
<div class="calc" data-calc="riedcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>${dr("prednisolone")} 0.5–1 mg/kg/day, taper over months.${r(1,2)}</li><li>Tamoxifen or mycophenolate as steroid-sparing; ${dr("azathioprine")}, ${dr("methotrexate")} or rituximab for relapse.</li><li>${dr("thyroxine")} for hypothyroidism; calcium/calcitriol for hypoparathyroidism.</li><li>Isthmusectomy/tracheostomy for airway compression.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Long-term steroids: bone protection, glucose monitoring, TB/hepatitis screening.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: tamoxifen contraindicated.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stridor with hard goitre", "Airway team, steroids, limited surgery"],["FNA acellular", "Core/open biopsy"],["Relapse on taper", "Rituximab"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway obstruction, recurrent laryngeal nerve palsy, hypoparathyroidism, carotid encasement.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical, imaging and TFT follow-up; screen other IgG4 sites.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hard fixed goitre", [F.s("Imaging, biopsy"), F.a, F.d("Fibrosis, IgG4 plasma cells, no malignancy?"), F.b([["Yes", F.e("Steroids ± tamoxifen/RTX")], ["No", F.e("Cancer/lymphoma pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Radical thyroidectomy", "Nerve/parathyroid injury", "Limited surgery"],["Relying on IgG4 level", "Missed diagnosis", "Biopsy"],["Missing other fibrosis", "Undertreatment", "Systemic screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Texture of gland?", "Woody/stony hard.")}
${qa("Intern/MO", "Disease group?", "IgG4-related disease.")}
${qa("Specialist", "First-line therapy?", "Glucocorticoids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">IgG4-related sclerosing thyroiditis (Riedel struma) review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10412505/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Riedel's thyroiditis within IgG4-related disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10295784/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["IgG4 classification, presentation, biopsy, treatments", "<span class='warn'>Search summary</span>", "Reviews"],["Extension, associated fibrosis, doses", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "riedcalc"]], "qc")}
` }
]
});
