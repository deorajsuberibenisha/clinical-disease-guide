/* Stargardt disease (ABCA4 macular dystrophy) — NEW (batch N-306, 22 Dec 2026). Related: retinitis-pigmentosa, low-vision, macular-degeneration, genetic-counselling, colour-vision-deficiency, refractive-error, visual-field-defects, learning-disorders, uveitis, sudden-vision-loss. Sources (search summaries): Stargardt macular dystrophy and therapeutic approaches (BJO 2023, PubMed 37940365 — AR ABCA4, > 2,000 variants; macular atrophy with flecks at RPE level; multimodal imaging; therapies in development); reviews PMC10958310 / PMC6886536 (dietary vitamin A reduction evidence mixed; monitoring modalities). Prevalence, FAF/ERG detail, UV advice, counselling recalled, marked. Calculator: stgdcalc. */
registerPage({
id: "stargardt-disease",
title: "Stargardt disease (ABCA4 macular dystrophy)",
subtitle: "The commonest inherited macular dystrophy (recalled about 1 in 8,000–10,000). Autosomal recessive, from biallelic ABCA4 variants; more than 2,000 variants are known (via search summary). Presentation (recalled; partly via search summary): Bilateral central vision loss, usually in childhood or young adulthood, sometimes later; Macular atrophy with yellow-white pisciform flecks at the RPE level; Dark choroid on angiography; Fundus autofluorescence (flecks hyperautofluorescent, atrophy dark) and OCT; ERG for prognosis (recalled); Diagnosis: multimodal imaging plus ABCA4 genetic testing. Management (recalled): No approved disease-modifying treatment; trials include visual cycle modulators, deuterated vitamin A and gene therapy (via search summary); Avoid vitamin A supplements above dietary needs (theoretical lipofuscin build-up; evidence for dietary restriction is mixed, via search summary); UV-protective sunglasses; no smoking; Low-vision aids and educational support (eccentric viewing training); driving advice; genetic counselling (25% sibling risk);",
age: "Children, adolescents, young adults", specs: ["eye"],
keywords: ["Stargardt disease","ABCA4 macular dystrophy","yellow flecks macula child","inherited macular dystrophy","fundus autofluorescence flecks","dark choroid","central vision loss teenager","avoid vitamin A supplements","eccentric viewing low vision","autosomal recessive retinal dystrophy","electroretinogram prognosis","gene therapy trials retina"],
related: ["retinitis-pigmentosa","low-vision","macular-degeneration","genetic-counselling","colour-vision-deficiency","refractive-error","visual-field-defects","learning-disorders","uveitis","sudden-vision-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child or young adult with gradually worsening central vision in both eyes and yellow flecks around the macula likely has Stargardt disease — confirm with autofluorescence, OCT and ABCA4 testing, advise avoiding vitamin A supplements, UV protection and no smoking, and arrange low-vision, educational support and genetic counselling while trials of new therapies progress.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gene</h4><p>ABCA4 (AR).</p></div>
<div><h4>Sign</h4><p>Yellow flecks.</p></div>
<div><h4>Imaging</h4><p>FAF + OCT.</p></div>
<div><h4>Avoid</h4><p>Vit A supplements.</p></div>
<div><h4>Support</h4><p>Low vision.</p></div>
<div><h4>Treatment</h4><p>Trials only.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, school children with unexplained poor vision not corrected by glasses should be referred to JDWNRH ophthalmology; genetic testing requires referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Leading inherited cause of central vision loss in young people ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>ABCA4 dysfunction → bisretinoid/lipofuscin accumulation in RPE → photoreceptor loss.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Vitamin A restriction value.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Reduced acuity, central scotoma, colour vision change, photophobia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cone-rod dystrophy, AMD (older), drug toxicity (hydroxychloroquine), functional vision loss.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FAF, OCT, ERG, genetic testing.</li></ul>
` },

{ id: "staging", title: "Stargardt tool", html: `
<p>Enter details: the tool lists advice.</p>
<div class="calc" data-calc="stgdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; avoid vitamin A excess; trials.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None approved; avoid vitamin A supplements.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Students: exam adjustments, magnifiers.</li><li>Late-onset: slower course.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen with 6/36 vision, normal-looking eyes early", "OCT/FAF — early Stargardt"],["Wants driving licence", "Check legal standard"],["Taking multivitamin with high vitamin A", "Advise stop"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Legal blindness, choroidal neovascularisation (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual eye review; low-vision services.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young person, bilateral central vision loss", [F.s("Refraction, fundus, OCT/FAF"), F.a, F.d("Flecks/macular atrophy?"), F.b([["Yes", F.e("ABCA4 testing; supportive care")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it functional loss", "Missed diagnosis", "OCT/FAF"],["Recommending vitamin A", "Possible harm", "Avoid"],["No genetic counselling", "Family uninformed", "Refer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "ABCA4.")}
${qa("Intern/MO", "Fundus sign?", "Yellow-white flecks.")}
${qa("Specialist", "Supplement to avoid?", "Vitamin A.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Stargardt macular dystrophy and therapeutic approaches (BJO 2023) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37940365/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Stargardt review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10958310/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">STGD1 monitoring review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6886536/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, features, therapies", "<span class='warn'>Search summary</span>", "Reviews"],["Prevalence, advice", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "stgdcalc"]], "qc")}
` }
]
});
