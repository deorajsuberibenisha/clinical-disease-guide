/* Steroid-responsive encephalopathy with autoimmune thyroiditis (Hashimoto encephalopathy) — NEW (batch N-296, 22 Dec 2026). Related: thyroid-adult, autoimmune-encephalitis, delirium-adult, epilepsy-adult, coma-adult, dementia-adult, prion-disease, subclinical-hypothyroidism, viral-encephalitis, psychosis-adult. Sources: no search run this batch — recalled from Graus F et al. A clinical approach to diagnosis of autoimmune encephalitis (Lancet Neurol 2016; Hashimoto encephalopathy criteria), Laurent C et al. SREAT systematic review (2016), Mayo Clinic SREAT series, marked. Calculator: sreatcalc. */
registerPage({
id: "sreat-hashimoto-encephalopathy",
title: "Steroid-responsive encephalopathy with autoimmune thyroiditis (Hashimoto encephalopathy)",
subtitle: "A rare encephalopathy associated with high anti-thyroid peroxidase (TPO) antibodies and a response to corticosteroids. The antibodies are a marker, not the cause (recalled; Graus 2016 autoimmune encephalitis criteria). Presentations: Vasculitic type: relapsing stroke-like episodes; Diffuse progressive type: confusion, cognitive decline, psychosis, seizures, myoclonus, tremor, ataxia, reduced consciousness; Thyroid function is often normal or only mildly abnormal. More common in women. Diagnosis (Graus criteria for Hashimoto encephalopathy, recalled), all required: Encephalopathy with seizures, myoclonus, hallucinations or stroke-like episodes; Subclinical or mild overt thyroid disease; Normal or nonspecific MRI; Serum thyroid antibodies present; No well-characterised neuronal antibodies in serum or CSF; Reasonable exclusion of alternatives; Investigations: CSF (raised protein, sometimes pleocytosis), EEG (diffuse slowing), MRI, a full autoimmune encephalitis antibody panel (NMDA, LGI1 and others), and exclusion of infection, metabolic and toxic causes and prion disease. Anti-TPO antibodies are present in 10–15% of healthy people, so this is a diagnosis of exclusion. Treatment: high-dose corticosteroids (IV methylprednisolone 1 g daily for 3–5 days, then an oral prednisolone taper); IVIG or plasma exchange if steroid-refractory; steroid-sparing agents for relapses (azathioprine, mycophenolate, rituximab); anticonvulsants; correct thyroid dysfunction. Most patients respond well (recalled).",
age: "Adults (any age, female predominance)", specs: ["neuro","endo"],
keywords: ["Hashimoto encephalopathy","SREAT steroid-responsive encephalopathy","anti-TPO antibodies encephalopathy","autoimmune thyroiditis confusion seizures myoclonus","Graus criteria Hashimoto encephalopathy","stroke-like episodes thyroid antibodies","rapidly progressive dementia treatable","methylprednisolone encephalopathy","autoimmune encephalitis antibody panel","euthyroid encephalopathy","diagnosis of exclusion TPO","IVIG plasma exchange steroid refractory"],
related: ["thyroid-adult","autoimmune-encephalitis","delirium-adult","epilepsy-adult","coma-adult","dementia-adult","prion-disease","subclinical-hypothyroidism","viral-encephalitis","psychosis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Unexplained encephalopathy — confusion, seizures, myoclonus, psychosis or stroke-like episodes — with high anti-TPO antibodies, after excluding infection, metabolic causes, prion disease and neuronal-antibody encephalitis, may be SREAT (Hashimoto encephalopathy); it responds to high-dose corticosteroids (IVIG/PLEX if refractory), so consider it in any rapidly progressive, treatable-looking cognitive decline.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Marker</h4><p>Anti-TPO.</p></div>
<div><h4>Thyroid</h4><p>Often normal.</p></div>
<div><h4>Signs</h4><p>Confusion, myoclonus.</p></div>
<div><h4>Exclude</h4><p>Everything else.</p></div>
<div><h4>Treat</h4><p>Steroids.</p></div>
<div><h4>Outcome</h4><p>Usually good.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, thyroid antibody testing is available at JDWNRH, but neuronal antibody panels require referral abroad — exclude infection (including TB and Japanese encephalitis) before a steroid trial, which should be supervised by neurology/medicine ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, treatable encephalopathy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Presumed autoimmune (possibly vasculitic) — antibodies are markers.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether a distinct entity.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Confusion, seizures, myoclonus, tremor, psychosis, stroke-like episodes.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Viral encephalitis, autoimmune encephalitis, CJD, metabolic, toxic, vasculitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Anti-TPO/Tg, TFTs, MRI, EEG, CSF, neuronal antibody panel, infection screen.</li></ul>
` },

{ id: "staging", title: "SREAT criteria tool", html: `
<p>Tick features: the tool checks criteria.</p>
<div class="calc" data-calc="sreatcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Steroids, IVIG/PLEX, maintenance immunosuppression.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("ivig")}; ${dr("levetiracetam")}; azathioprine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: reported; similar treatment.</li><li>Elderly: mimics dementia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rapid cognitive decline, myoclonus, TPO 900", "Exclude CJD/infection; steroid trial"],["Relapse on taper", "Steroid-sparing agent"],["TPO positive, chronic slow dementia", "Probably incidental"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Status epilepticus, relapse, steroid side effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology; cognitive monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained encephalopathy", [F.s("Infection/metabolic/neuronal Ab screen"), F.a, F.d("Alternatives excluded + anti-TPO high?"), F.b([["Yes", F.e("SREAT — IV methylprednisolone")], ["No", F.e("Continue work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing on TPO alone", "Missed other cause", "Exclusion"],["Steroids before excluding infection", "Harm", "Screen first"],["Missing treatable dementia", "Disability", "Consider SREAT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Marker antibody?", "Anti-TPO.")}
${qa("Intern/MO", "Treatment?", "High-dose corticosteroids.")}
${qa("Specialist", "Why diagnosis of exclusion?", "TPO common in healthy population.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Graus F et al. Autoimmune encephalitis criteria (Lancet Neurol 2016) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/26906964/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Laurent C et al. SREAT systematic review (2016) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Mayo Clinic SREAT series (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "sreatcalc"]], "qc")}
` }
]
});
