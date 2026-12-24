/* Primary CNS lymphoma (PCNSL) — NEW (batch N-330, 22 Dec 2026). Related: brain-tumour-adult, hiv-adult, non-hodgkin-lymphoma, uveitis, first-seizure-adult, delirium-adult, headache-adult, mild-cognitive-impairment, tumour-lysis-syndrome, stroke-adult. Sources (search summaries): PCNSL reviews (PMC6656340, PMC6142465, PMC6056710 — avoid corticosteroids before stereotactic biopsy; withhold 7–10 days if possible; HD-MTX backbone 1–8 g/m²); ASCO Educational Book (elderly with CrCl ≥ 50 should receive HD-MTX); German review (PMC8287145 — consolidation or HD-AST for < 70); elderly review (PMC9065338); MATRix-based transplant review. Imaging, staging, WBRT neurotoxicity, epidemiology recalled, marked. Calculator: pcnslcalc. */
registerPage({
id: "primary-cns-lymphoma",
title: "Primary CNS lymphoma (PCNSL)",
subtitle: "An aggressive B-cell lymphoma confined to brain, eyes, CSF or spinal cord (recalled). It is commoner in older adults and the immunosuppressed (HIV, EBV). Diagnosis (via search summary): avoid steroids before biopsy (lymphotoxic and may make the biopsy non-diagnostic; if unavoidable, ideally stop 7–10 days before); stereotactic biopsy. Treatment (via search summary): High-dose methotrexate-based induction is the backbone, including fit elderly patients with CrCl ≥ 50; Consolidation: chemotherapy or high-dose chemotherapy with ASCT (MATRix-type, thiotepa) in fit patients under ~70; Recalled: MRI shows a homogeneously enhancing periventricular mass; Staging: slit-lamp eye exam, CSF, HIV, CT or PET body, testicular US in men; Whole-brain radiotherapy has neurotoxicity in the elderly;",
age: "Adults (median ~65); immunosuppressed", specs: ["onc","neuro"],
keywords: ["primary CNS lymphoma","PCNSL","avoid steroids before biopsy","stereotactic brain biopsy","high dose methotrexate","periventricular enhancing lesion","vitreoretinal lymphoma","HIV EBV brain lymphoma","MATRix regimen","thiotepa autologous transplant","whole brain radiotherapy neurotoxicity","ring enhancing lesion HIV toxoplasma"],
related: ["brain-tumour-adult","hiv-adult","non-hodgkin-lymphoma","uveitis","first-seizure-adult","delirium-adult","headache-adult","mild-cognitive-impairment","tumour-lysis-syndrome","stroke-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A homogeneously enhancing deep or periventricular brain lesion with cognitive change, focal signs or eye floaters may be primary CNS lymphoma — do not give steroids before biopsy if the patient is stable, obtain a stereotactic biopsy, stage eyes, CSF, HIV and body, and treat with high-dose methotrexate-based induction followed by consolidation (ASCT in fit patients).${r(1,2,3)}</p>
<div class="glance">
<div><h4>MRI</h4><p>Periventricular.</p></div>
<div><h4>Rule</h4><p>No steroids pre-biopsy.</p></div>
<div><h4>Biopsy</h4><p>Stereotactic.</p></div>
<div><h4>Stage</h4><p>Eye, CSF, HIV.</p></div>
<div><h4>Induction</h4><p>HD-MTX.</p></div>
<div><h4>Consolidate</h4><p>ASCT if fit.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, MRI is at JDWNRH; stereotactic biopsy and HD-MTX with levels need referral abroad; avoid empirical dexamethasone unless herniating ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~3–4% of primary brain tumours (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mostly DLBCL of activated B-cell type; MYD88/CD79B mutations.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Consolidation choice; elderly approach.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Cognitive/behavioural change, focal deficits, raised ICP, seizures (less), visual floaters.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Glioma, metastasis, toxoplasmosis (HIV), demyelination, abscess.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI, stereotactic biopsy, slit lamp, LP (if safe), HIV, LDH, PET/CT, renal function.</li></ul>
` },

{ id: "staging", title: "PCNSL tool", html: `
<p>Enter details: the tool suggests next steps.</p>
<div class="calc" data-calc="pcnslcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Tissue first; HD-MTX; consolidation.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methotrexate")} high-dose (specialist, with folinic acid rescue, hydration, urine alkalinisation); ${dr("dexamethasone")} only if herniation; ${dr("levetiracetam")} for seizures.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: ART restoration; distinguish from toxoplasma.</li><li>Elderly: HD-MTX if CrCl ≥ 50; avoid WBRT.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Steroids already started", "Stop if safe; biopsy later"],["Herniation", "Dexamethasone despite biopsy issue"],["HIV, ring lesion", "Toxoplasma treatment trial, then biopsy if no response"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Relapse, neurotoxicity, MTX renal toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI every 3 months initially; cognitive assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Enhancing deep brain lesion", [F.s("Withhold steroids if stable"), F.a, F.d("Biopsy: lymphoma?"), F.b([["Yes", F.e("Stage; HD-MTX; consolidate")], ["No", F.e("Treat other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine dexamethasone", "Non-diagnostic biopsy", "Withhold"],["No eye exam", "Missed ocular disease", "Slit lamp"],["WBRT in elderly first", "Dementia", "HD-MTX"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Avoid before biopsy?", "Steroids.")}
${qa("Intern/MO", "Backbone drug?", "High-dose methotrexate.")}
${qa("Specialist", "Staging must include?", "Eye exam, CSF, HIV.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PCNSL review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6656340/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">PCNSL treatment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8287145/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">PCNSL in elderly (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9065338/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Steroids, HD-MTX, ASCT", "<span class='warn'>Search summary</span>", "Reviews"],["Imaging, staging", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pcnslcalc"]], "qc")}
` }
]
});
