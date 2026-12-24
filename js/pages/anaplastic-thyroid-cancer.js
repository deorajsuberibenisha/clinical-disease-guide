/* Anaplastic thyroid cancer (ATC) — NEW (batch N-322, 22 Dec 2026). Related: thyroid-cancer, thyroid-nodule, neck-lump-adult, upper-airway-obstruction-adult, tracheostomy-care, palliative-care, difficult-airway, goitre, hoarseness-laryngeal, head-neck-paraganglioma. Sources (search summaries): Bible KC et al. 2021 ATA guidelines for management of anaplastic thyroid cancer (Thyroid 2021;31:337–386; PMC8349723 — key step rapid definitive diagnosis; dabrafenib + trametinib recommended for BRAFV600E IVC/unresectable IVB); ROAR basket trial updated analysis (36 patients — substantial benefit; PubMed 29072975); NHS England evidence review/commissioning policy for dabrafenib + trametinib (neoadjuvant case series low-level); historical survival < 12 months; mutation-based approaches (PubMed 35067961). Presentation, airway strategy, surgery/chemoradiation, immunotherapy, palliative care recalled, marked. Calculator: atccalc. */
registerPage({
id: "anaplastic-thyroid-cancer",
title: "Anaplastic thyroid cancer (ATC)",
subtitle: "The most aggressive thyroid cancer, with historical survival under 12 months (via search summary). Recalled: a rapidly enlarging hard neck mass in an older adult, with dysphagia, hoarseness and stridor; often arises from long-standing goitre or differentiated cancer; always stage IV. Management (via search summary; ATA 2021): Establish the diagnosis rapidly and definitively, including BRAF V600E testing; BRAF V600E-mutated IVC or unresectable IVB: dabrafenib plus trametinib over other systemic therapy (ROAR trial); Neoadjuvant BRAF/MEK before surgery is low-level evidence; Recalled: Urgent airway assessment by an expert team; avoid emergency tracheostomy through tumour where possible; Resect if R0/R1 is possible, then chemoradiation; Immunotherapy for other cases; early palliative care and goals-of-care discussion;",
age: "Older adults (60+)", specs: ["onc","endo","ent"],
keywords: ["anaplastic thyroid cancer","rapidly enlarging neck mass elderly","thyroid cancer stridor dysphagia","BRAF V600E thyroid","dabrafenib trametinib","undifferentiated thyroid carcinoma","airway compromise thyroid tumour","core biopsy thyroid mass rapid","stage IVC thyroid","chemoradiation neck","goals of care aggressive cancer","ATA 2021 anaplastic guideline"],
related: ["thyroid-cancer","thyroid-nodule","neck-lump-adult","upper-airway-obstruction-adult","tracheostomy-care","palliative-care","difficult-airway","goitre","hoarseness-laryngeal","head-neck-paraganglioma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A rapidly growing hard neck mass in an older person with hoarseness, dysphagia or stridor may be anaplastic thyroid cancer — secure an expert airway assessment, obtain a core biopsy with urgent BRAF V600E testing, stage within days, start dabrafenib plus trametinib for BRAF-mutant disease, consider resection then chemoradiation when feasible, and involve palliative care early.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Fast neck mass.</p></div>
<div><h4>Airway</h4><p>Expert first.</p></div>
<div><h4>Test</h4><p>Core + BRAF.</p></div>
<div><h4>BRAF+</h4><p>Dabrafenib/trametinib.</p></div>
<div><h4>Local</h4><p>Surgery + CRT.</p></div>
<div><h4>Early</h4><p>Palliative care.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, long-standing goitres are common (historic iodine deficiency); a goitre that suddenly enlarges needs urgent JDWNRH referral; targeted therapy and radiotherapy require referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1–2% of thyroid cancers but most thyroid cancer deaths (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dedifferentiation with TP53, TERT, BRAF/RAS mutations.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Neoadjuvant targeted therapy; surgery extent.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rapid mass, pain, hoarseness, dysphagia, stridor, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Thyroid lymphoma, poorly differentiated cancer, haemorrhage into nodule, thyroiditis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>US, core biopsy, BRAF IHC/NGS, CT/PET staging, laryngoscopy.</li></ul>
` },

{ id: "staging", title: "ATC tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="atccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rapid, mutation-directed, palliative focus.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Dabrafenib + trametinib (specialist); ${dr("dexamethasone")} for airway oedema.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frail elderly: best supportive care option.</li><li>Lymphoma mimic: biopsy distinguishes (very treatable).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stridor at rest", "Airway team; consider awake intubation/stent"],["BRAF-mutant IVC", "Dabrafenib + trametinib"],["Patient declines treatment", "Palliative care; airway plan"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway obstruction, haemorrhage, metastases.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent imaging on therapy; symptom care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rapid neck mass, older adult", [F.s("Airway check; core biopsy + BRAF"), F.a, F.d("ATC + BRAF V600E?"), F.b([["Yes", F.e("Dabrafenib + trametinib")], ["No", F.e("Surgery/CRT or immunotherapy; palliative care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["FNA only", "Inadequate", "Core biopsy"],["Waiting weeks for results", "Rapid progression", "Fast-track"],["Emergency tracheostomy through tumour", "Bleeding", "Expert airway team"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical patient?", "Older adult with rapid neck mass.")}
${qa("Intern/MO", "Key mutation?", "BRAF V600E.")}
${qa("Specialist", "Targeted regimen?", "Dabrafenib + trametinib.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2021 ATA anaplastic thyroid cancer guidelines (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8349723/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ROAR trial dabrafenib + trametinib ATC (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29072975/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NHS England dabrafenib/trametinib evidence review (via search summary). <a href="https://www.england.nhs.uk/wp-content/uploads/2022/10/evidence-review-dabrafenib-trametinib.pdf" target="_blank" rel="noopener">NHS England</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, BRAF therapy", "<span class='warn'>Search summary</span>", "ATA 2021"],["Airway, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "atccalc"]], "qc")}
` }
]
});
