/* Retinoblastoma — NEW (batch N-180, 22 Dec 2026). Related: squint-amblyopia, redeye-child, childhood-solid-tumours, cataract, newborn-examination, cancer-survivorship, palliative-child, low-vision. Sources (search summaries): Global Retinoblastoma Study Group. Lancet Glob Health (nihms-1830257; research.unipd.it): 3-year survival ~99.5% high-income, ~80% lower-middle income, ~57% low-income; extraocular disease at diagnosis 19.7% in LMIC vs ~43% low-income; early diagnosis key; enucleation and IV chemotherapy widely available so access alone not explanatory. Pakistan cohort (leukocoria presentation 80% lower death; delayed presentation main driver), Philippines series (leukocoria 62%; extraocular involvement drives mortality) (PMC6328585, PMC9718609, PMC6943119); Nature Reviews Disease Primers 2015 (nrdp.2015.21): heritable 30–40%, germline RB1 + somatic hit, bilateral almost always germline, genetic testing, second cancers lifelong. Vilnius 2025 review (intra-arterial chemotherapy keyword). Red reflex screening, ICRB grouping, enucleation for group E, sibling screening, osteosarcoma risk, avoid RT in heritable recalled, marked. Calculator: rbcheck. */
registerPage({
id: "retinoblastoma",
title: "Retinoblastoma",
subtitle: "Retinoblastoma is the commonest eye cancer of childhood, usually seen before age 5. It presents with leukocoria (a white pupil, often first seen in a flash photo) or a new squint. About 40% are heritable (germline RB1), including nearly all bilateral cases. Survival is above 95% in high-income countries but far lower in low-income settings because of late, extraocular presentation. Early recognition, urgent referral, and avoiding treatment abandonment save lives and eyes. Treatment ranges from focal therapy and chemotherapy (intravenous or intra-arterial) to enucleation.",
age: "Children under 5 (bilateral earlier, ~12 months)", specs: ["eye","paeds","onc"],
keywords: ["retinoblastoma","leukocoria","white pupil","white reflex","red reflex test","squint child","RB1 gene","heritable retinoblastoma","enucleation","intra-arterial chemotherapy","extraocular retinoblastoma","trilateral retinoblastoma"],
related: ["squint-amblyopia","redeye-child","childhood-solid-tumours","cataract","cancer-survivorship","palliative-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Survival 99.5% in high-income vs ~57% in low-income countries;${r(1)} late extraocular disease drives deaths;${r(1)} heritable 30–40%, bilateral ≈ germline.${r(3)}</p>
<div class="glance">
<div><h4>Sign</h4><p>White pupil.</p></div>
<div><h4>Also</h4><p>New squint.</p></div>
<div><h4>Screen</h4><p>Red reflex.</p></div>
<div><h4>Refer</h4><p>Same week.</p></div>
<div><h4>Gene</h4><p>RB1.</p></div>
<div><h4>Family</h4><p>Screen siblings.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Check the red reflex at every newborn and well-child visit; any parent report of a white eye in photos needs same-week ophthalmology review at JDWNRH ${LB.loc()}. Support families to complete treatment abroad if needed — abandonment is a major cause of death in LMICs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1 in 15,000–20,000 live births; ~8000 new cases/year worldwide, most in LMICs.${r(1)}</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Biallelic RB1 inactivation in developing retina (two-hit); germline carriers develop bilateral/multifocal tumours and later sarcomas.${r(3)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Intra-arterial vs intravenous chemotherapy for eye salvage; availability shapes choice.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Leukocoria, strabismus, red painful eye (glaucoma), poor vision, proptosis/orbital mass (extraocular), heterochromia, hyphaema.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Coats disease, congenital cataract, persistent fetal vasculature, ROP, toxocariasis, coloboma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dilated fundus exam under anaesthesia, ocular ultrasound (calcification), MRI orbits/brain (optic nerve, pineal).</li><li>Avoid CT (radiation in heritable cases).</li><li>RB1 genetic testing of child and family.${r(3)}</li></ul>
` },

{ id: "staging", title: "Retinoblastoma tool", html: `
<p>Tick findings: the tool gives urgency and plan.</p>
<div class="calc" data-calc="rbcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Small tumours: laser, cryotherapy, plaque brachytherapy.</li><li>Intermediate: IV chemotherapy (carboplatin, etoposide, vincristine) or intra-arterial/intravitreal chemotherapy + focal therapy.</li><li>Advanced unilateral (group D/E): enucleation with adequate optic nerve; adjuvant chemo if high-risk pathology.</li><li>Extraocular/metastatic: intensive chemotherapy, RT; palliative care where cure impossible.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; chemotherapy (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Siblings/offspring of carriers: fundus exams from birth (or genetic testing).</li><li>Heritable survivors: avoid radiation; sarcoma/melanoma surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Parent shows photo with one white pupil", "Same-week ophthalmology"],["Family refuses enucleation", "Counsel: life-saving; involve survivors/support groups"],["Proptosis and orbital mass", "Extraocular — urgent oncology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Vision loss, extraocular spread, CNS metastasis, trilateral (pineal) tumour, second cancers.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Examinations under anaesthesia; prosthesis care; lifelong cancer surveillance in heritable cases.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Leukocoria or new squint in a child", [F.s("Red reflex test"), F.a, F.d("Abnormal?"), F.b([["Yes", F.e("Urgent ophthalmology — EUA, ultrasound, MRI")], ["No", F.e("Squint review; repeat if concern")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing photo white reflex", "Delay to extraocular stage", "Urgent referral"],["Treating squint without fundus exam", "Missed tumour", "Dilated exam"],["No sibling screening", "Missed tumours", "Genetics"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest sign?", "Leukocoria.")}
${qa("Intern/MO", "Bilateral retinoblastoma implies?", "Germline RB1 mutation (heritable).")}
${qa("Specialist", "Main driver of LMIC mortality?", "Delayed presentation with extraocular disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Global Retinoblastoma Study Group. Global outcomes (nihms-1830257) (via search summary). <a href="https://www.research.unipd.it/retrieve/4ca0aa81-95bb-4e41-adab-ed6fa99eef3c/nihms-1830257.pdf" target="_blank" rel="noopener">UniPD</a></li>
<li id="ref-2">Retinoblastoma presentation and survival cohort (PMC6328585) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6328585" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Dimaras H, et al. Retinoblastoma. Nat Rev Dis Primers 2015 (via search summary). <a href="https://link.springer.com/article/10.1038/nrdp.2015.21" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Survival by income, heritability, delay", "<span class='warn'>Search summary</span>", "Lancet GH/NRDP"],["Treatment modalities, screening", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "rbcheck"]], "qc")}
` }
]
});
