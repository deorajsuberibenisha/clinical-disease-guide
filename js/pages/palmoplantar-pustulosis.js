/* Palmoplantar pustulosis (PPP) — NEW (batch N-316, 22 Dec 2026). Related: psoriasis, psoriatic-arthritis, hand-foot-dermatitis, eczema, thyroid-adult, fungal-skin, tobacco-dependence, pityriasis-rosea, asteatotic-eczema, biologic-therapy-screening. Sources (search summaries): PPP reviews (PMC7439281, PMC8361749, CCID 2020 — smoking 42–100%; withdrawal improves; potent topical steroids, phototherapy, acitretin; acitretin + PUVA best for moderate–severe; no standardised treatment); 2023 systematic review (PTT.S400402 — TNF-α inhibitors efficient; better with IL-17/IL-23 and apremilast); UK cross-sectional (PMC7495329 — PPPASI higher in smokers); StatPearls NBK448142. Demographics, associations, MTX/ciclosporin, patch test recalled, marked. Calculator: pppcalc. */
registerPage({
id: "palmoplantar-pustulosis",
title: "Palmoplantar pustulosis (PPP)",
subtitle: "A chronic, relapsing eruption of sterile yellow pustules that turn brown on the palms and soles, mostly in middle-aged women (recalled). Thyroid disease, psoriasis and SAPHO (osteitis) are associated (recalled). Smoking (via search summary): 42–100% are current or former smokers; current smokers have worse PPPASI, and stopping seems to help. Treatment (via search summary; no standardised regimen): Mild–moderate: potent topical corticosteroids (often under occlusion), phototherapy (hand/foot PUVA or NB-UVB); Moderate–severe: acitretin (best with PUVA); Newer: apremilast and IL-17/IL-23 biologics are promising; TNF inhibitors less so; spesolimab under study; Recalled: methotrexate and ciclosporin; emollients; treat thyroid disease; patch test to exclude contact allergy; exclude tinea;",
age: "Adults (40–60), women more", specs: ["derm"],
keywords: ["palmoplantar pustulosis","sterile pustules palms soles","smoking palmoplantar pustulosis","brown macules soles","PPPASI","potent topical steroid occlusion","hand foot PUVA","acitretin pustulosis","apremilast palmoplantar","SAPHO syndrome","palmoplantar psoriasis","IL-17 IL-23 biologics pustular"],
related: ["psoriasis","psoriatic-arthritis","hand-foot-dermatitis","eczema","thyroid-adult","fungal-skin","tobacco-dependence","pityriasis-rosea","asteatotic-eczema","biologic-therapy-screening"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent crops of sterile yellow-brown pustules on the palms and soles, especially in a middle-aged woman who smokes, are palmoplantar pustulosis — urge smoking cessation, exclude tinea and contact allergy, treat with potent topical steroids under occlusion and hand/foot phototherapy, and step up to acitretin (± PUVA), apremilast or biologics for severe disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sites</h4><p>Palms, soles.</p></div>
<div><h4>Pustules</h4><p>Sterile.</p></div>
<div><h4>Trigger</h4><p>Smoking.</p></div>
<div><h4>First</h4><p>Potent steroid.</p></div>
<div><h4>Next</h4><p>PUVA, acitretin.</p></div>
<div><h4>New</h4><p>Apremilast, IL-17/23.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, potent topical steroids are available; phototherapy and systemic retinoids require JDWNRH dermatology — smoking and doma/tobacco cessation support is a key intervention ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Painful, disabling, often refractory ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IL-36/IL-17 driven neutrophilic inflammation in acrosyringium; nicotine receptors in sweat ducts.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Relationship with psoriasis; biologic efficacy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pustules, erythema, scaling, fissures, pain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tinea, pompholyx, contact dermatitis, scabies, pustular psoriasis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin scrapings for fungus, TFT, patch testing, swab if infection.</li></ul>
` },

{ id: "staging", title: "PPP tool", html: `
<p>Enter severity: the tool suggests treatment.</p>
<div class="calc" data-calc="pppcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stepwise; smoking cessation.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Potent topical steroid; acitretin, apremilast (specialist); ${dr("methotrexate")}; ${dr("ciclosporin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women of childbearing age: acitretin teratogenic for 3 years.</li><li>Bone pain: SAPHO — imaging.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Smoker refusing to quit", "Explain impact; continue treatment"],["Failed topical + phototherapy", "Acitretin/apremilast"],["Sternal pain + PPP", "SAPHO — MRI/bone scan"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pain, disability, fissures, secondary infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>PPPASI/photos; side effects of systemic drugs.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Palmoplantar pustules", [F.s("Exclude tinea/contact; stop smoking"), F.a, F.d("Response to potent steroid?"), F.b([["Yes", F.e("Maintain, taper")], ["No", F.e("Phototherapy → acitretin/apremilast/biologic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as infection", "No response", "Sterile pustules"],["Missing tinea", "Wrong treatment", "Scrapings"],["Ignoring smoking", "Persistence", "Cessation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key risk factor?", "Smoking.")}
${qa("Intern/MO", "First-line?", "Potent topical corticosteroid.")}
${qa("Specialist", "Best classical systemic combo?", "Acitretin + PUVA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PPP review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7439281/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">PPP treatment systematic review 2023 (via search summary). <a href="https://informahealthcare.com/doi/full/10.2147/PTT.S400402" target="_blank" rel="noopener">PTT</a></li>
<li id="ref-3">PPP severity and smoking (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7495329/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Smoking, treatments", "<span class='warn'>Search summary</span>", "Reviews"],["Associations, MTX", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pppcalc"]], "qc")}
` }
]
});
