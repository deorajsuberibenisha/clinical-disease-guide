/* Retroperitoneal fibrosis — NEW (batch N-175, 22 Dec 2026). Related: aki-adult, ckd-adult, aortic-aneurysm-dissection, stones-adult, vasculitis-adult, long-term-steroid-therapy, pmr-gca-adult, haematuria-adult. Sources (search summaries): StatPearls NBK482409: medical therapy, mainly steroids; surgery in some cases. PMC5149574 / PMC4553983 (2016 reviews): idiopathic RPF a diagnosis of exclusion after drugs, infection, malignancy; biopsy usually needed for definitive diagnosis (especially atypical location); IgG4-related 35–60% of idiopathic (IgG4/IgG &gt; 40% plus storiform fibrosis, eosinophils, obliterative phlebitis); rituximab emerging for refractory cases; limited RCT evidence. Dovepress IJNRD 2021: periaortic lesions the commonest cause of renal insufficiency. Ureteric obstruction, hydronephrosis, aneurysms often need surgery. Prednisone ~1 mg/kg tapered over 6–12 months, tamoxifen and mycophenolate as alternatives (Vaglio RCT 2011), PET/CT activity, medial ureteric deviation, ureterolysis recalled, marked. Calculator: rpfcheck. */
registerPage({
id: "retroperitoneal-fibrosis",
title: "Retroperitoneal fibrosis",
subtitle: "Retroperitoneal fibrosis is inflammatory fibrous tissue around the infrarenal aorta and iliac arteries that encases the ureters. It causes back or flank pain, raised inflammatory markers, obstructive uropathy and AKI. Most cases are idiopathic, and 35–60% of these are IgG4-related. Secondary causes include drugs (ergot derivatives, methysergide), malignancy, infection and radiotherapy. Treat with glucocorticoids, relieve obstruction with ureteric stents or nephrostomy, and use steroid-sparing agents to prevent relapse.",
age: "Adults 40–60 years, men more often", specs: ["neph","uro","rheum"],
keywords: ["retroperitoneal fibrosis","Ormond disease","periaortitis","IgG4-related retroperitoneal fibrosis","chronic periaortitis","ureteric obstruction fibrosis","medial deviation of ureters","obstructive uropathy","inflammatory aortic aneurysm"],
related: ["aki-adult","ckd-adult","aortic-aneurysm-dissection","stones-adult","vasculitis-adult","long-term-steroid-therapy","pmr-gca-adult","haematuria-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Diagnosis of exclusion after drugs, infection and malignancy;${r(2)} 35–60% of idiopathic cases are IgG4-related;${r(3)} steroids plus relief of obstruction.${r(1)}</p>
<div class="glance">
<div><h4>Site</h4><p>Periaortic.</p></div>
<div><h4>Pain</h4><p>Back/flank.</p></div>
<div><h4>Kidney</h4><p>Hydronephrosis, AKI.</p></div>
<div><h4>Bloods</h4><p>ESR/CRP up.</p></div>
<div><h4>Exclude</h4><p>Lymphoma, cancer.</p></div>
<div><h4>Treat</h4><p>Steroids, stents.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bilateral hydronephrosis with back pain and high ESR in a middle-aged man: arrange CT at JDWNRH and urgent urology for stents or nephrostomy ${LB.loc()}. Exclude TB and lymphoma before steroids ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~1 per 100 000/year; part of the chronic periaortitis spectrum (with inflammatory aneurysms) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Causes", html: `
<ul><li>Idiopathic (most): IgG4-related or not.${r(3)}</li><li>Drugs: ergot alkaloids, methysergide, bromocriptine, pergolide, beta-blockers, hydralazine ${LB.exp()}.</li><li>Malignancy (lymphoma, sarcoma, metastatic), infection (TB, histoplasmosis), radiotherapy, surgery, trauma.${r(2)}</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Biopsy for typical periaortic cases is debated; drug choice for maintenance lacks large trials.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dull back, flank or abdominal pain; malaise, weight loss, fever; oliguria, AKI; leg oedema, varicocele/hydrocele (venous compression); hypertension.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Retroperitoneal lymphoma, metastases, sarcoma, Erdheim–Chester disease, inflammatory AAA, TB.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Creatinine, ESR/CRP, FBC, IgG4, ANA; urinalysis.</li><li>Ultrasound (hydronephrosis); contrast CT/MRI — periaortic mass, ureters pulled medially ${LB.exp()}.</li><li>PET/CT for activity; biopsy if atypical site, mass effect on aorta/lymph nodes, or poor steroid response.${r(2)}</li></ul>
` },

{ id: "staging", title: "RPF checker", html: `
<p>Enter values and tick features: the tool suggests next steps.</p>
<div class="calc" data-calc="rpfcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Relieve obstruction: ureteric stents or percutaneous nephrostomy; ureterolysis if refractory.${r(4)}</li><li>Prednisolone ~1 mg/kg (max 60 mg) tapering over 6–12 months ${LB.exp()}.</li><li>Steroid-sparing: mycophenolate, methotrexate, azathioprine, tamoxifen; rituximab for IgG4-related or refractory.${r(2)}</li><li>Stop causative drugs; treat secondary cause.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("prednisolone")}; ${dr("azathioprine")}; mycophenolate, tamoxifen, rituximab (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: steroid complications — bone protection, glucose monitoring.</li><li>Solitary kidney: urgent decompression.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Back pain, creatinine 400, bilateral hydronephrosis", "Urgent stents/nephrostomy, CT, start steroids after excluding malignancy"],["Mass extends above renal arteries, nodes", "Biopsy — lymphoma likely"],["Relapse on steroid taper", "Add mycophenolate or rituximab"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CKD, ureteric stent problems, venous thrombosis, aortic aneurysm, steroid adverse effects; relapse in up to half ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Creatinine, ESR/CRP, imaging at 3–6 months and with symptoms; long-term (relapse).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hydronephrosis + periaortic mass", [F.s("Decompress if obstructed/AKI"), F.a, F.d("Typical site, no malignancy signs?"), F.b([["Yes", F.e("Steroids + taper; steroid-sparing if relapse")], ["No", F.e("Biopsy before treatment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids before excluding lymphoma", "Masks diagnosis", "Biopsy atypical"],["Forgetting stent exchange", "Encrustation, sepsis", "Stent register"],["Stopping follow-up", "Silent relapse", "Long-term review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic ureter finding?", "Medial deviation of ureters.")}
${qa("Intern/MO", "First step with AKI from RPF?", "Relieve obstruction (stents/nephrostomy).")}
${qa("Specialist", "Proportion IgG4-related?", "About 35–60% of idiopathic cases.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Retroperitoneal fibrosis (NBK482409) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK482409/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Retroperitoneal fibrosis review 2016 (PMC5149574) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5149574" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">IgG4-related disease and isolated RPF (PMC4553983) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4553983" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Renal involvement in retroperitoneal fibrosis. IJNRD 2021 (via search summary). <a href="https://www.dovepress.com/renal-involvement-in-retroperitoneal-fibrosis-prevalence-impact-and-ma-peer-reviewed-fulltext-article-IJNRD" target="_blank" rel="noopener">Dovepress</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Exclusion diagnosis, IgG4 share, steroids, rituximab", "<span class='warn'>Search summary</span>", "StatPearls/PMC"],["Dose, drug causes, imaging signs", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "rpfcheck"]], "qc")}
` }
]
});
