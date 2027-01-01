/* Piebaldism — NEW (batch N-439, 22 Dec 2026). Related: vitiligo, waardenburg-syndrome, hypomelanosis-of-ito, hearing-loss, incontinentia-pigmenti, photodermatoses, nystagmus-approach, depression-adult, naevus-sebaceus, genetic-counselling. Sources (search summaries): MedlinePlus Genetics piebaldism (autosomal dominant melanocyte development disorder, KIT commonest with severity by mutation position, SNAI2 less common, incomplete penetrance); StatPearls article 27207 (white forelock in 80–90%, central forehead and trunk and limb patches, biopsy showing absent melanocytes, genetic confirmation, need to exclude Waardenburg syndrome at birth, differential of vitiligo, naevus depigmentosus, naevus anaemicus and tuberous sclerosis, camouflage, hair dye, dermabrasion with split-skin grafting or autologous melanocyte transplantation, phototherapy afterwards, sun protection, benign stable course); DermNet piebaldism; NIH Rare Diseases; KIT mutation series (21 of 28, 75%). The characteristic distribution with sparing and islands of pigment, the hearing test as the single most important action, lifelong stability as reassurance, KIT-related conditions that worry families, and the practical management list recalled, marked. Calculator: piebcalc. */
registerPage({
id: "piebaldism",
title: "Piebaldism",
subtitle: "Reference summaries (via search summary): an autosomal dominant disorder of melanocyte development, with KIT mutations the most common cause and severity tracking with where the mutation sits in the gene, SNAI2 mutations a less common cause, pathogenic KIT mutations identified in 21 of 28 unrelated patients with typical disease (75%), and incomplete penetrance with variable expression; the white forelock is the hallmark and appears in roughly 80–90% of patients, patches of depigmented skin usually appear on the central forehead and the trunk and limbs can also be affected; skin biopsy of the leukoderma shows an absence of melanocytes and genetic testing on a blood sample can confirm the diagnosis, and because it can resemble other disorders clinicians need to rule out Waardenburg syndrome at birth, with a differential including vitiligo, naevus depigmentosus, naevus anaemicus and tuberous sclerosis; management focuses on cosmetic improvement, with camouflage makeup, hair dye for the poliosis, and skin grafting or cell transplantation, depigmented areas treated with dermabrasion followed by split-skin grafting or autologous melanocyte transplantation, and phototherapy used after dermabrasion or cell transplantation to speed pigment recovery, with results not guaranteed; patients need sun protection because they lack protective melanin; the condition is benign and stable though it can cause psychosocial distress, and families are usually reassured that it is unlikely to progress. Recalled: the clinical picture is distinctive and present at birth — a triangular or diamond-shaped white patch on the central forehead with a white forelock above it, and symmetrical white patches on the anterior trunk, mid-arms and mid-legs, sparing the back, hands and feet, with islands of normally or hyperpigmented skin sitting inside the white patches, which is a useful distinguishing sign because vitiligo does not do this; the key distinction at birth is from Waardenburg syndrome, which adds sensorineural deafness, dystopia canthorum with widely spaced inner canthi, heterochromia iridis and a broad nasal root — so every infant with a white forelock needs a hearing test, which is the single most important action; the lesions do not change much through life, unlike vitiligo which spreads, and this stability is the strongest reassurance to give; very rarely, large KIT deletions extend to neighbouring genes and produce additional features, and the same gene's activating mutations cause mastocytosis and gastrointestinal stromal tumour, which sometimes worries families and can be addressed directly; management in practice is hearing assessment, sun protection with high-factor sunscreen and clothing over the white patches, camouflage cosmetics, hair dye, psychological support especially in adolescence, and referral for melanocyte transplantation only in selected, stable, cosmetically important sites.",
age: "Newborns, children and adults", specs: ["derm","paeds"],
keywords: ["piebaldism","white forelock","kit gene","congenital white patch forehead","poliosis","islands of pigment within white patch","waardenburg differential","leucoderma from birth"],
related: ["vitiligo","waardenburg-syndrome","hypomelanosis-of-ito","hearing-loss","incontinentia-pigmenti","photodermatoses","nystagmus-approach","depression-adult","naevus-sebaceus","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A triangular white patch on the central forehead with a white forelock, present at birth, plus symmetrical white patches on the front of the trunk and the mid-limbs containing islands of normal or darker pigment, is piebaldism; the one essential action is a hearing test to exclude Waardenburg syndrome, the condition is stable lifelong — which is the strongest reassurance to give — and treatment is sun protection, camouflage and, in selected sites, melanocyte transplantation.${r(1,2)}</p>
<div class="glance">
<div><h4>Birth</h4><p>Already there.</p></div>
<div><h4>Hair</h4><p>White forelock.</p></div>
<div><h4>Patches</h4><p>Islands inside.</p></div>
<div><h4>Do</h4><p>Hearing test.</p></div>
<div><h4>Course</h4><p>Stable.</p></div>
<div><h4>Care</h4><p>Sun, cosmetics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the one thing that must not be missed in an infant with a white forelock is deafness — arrange a hearing assessment even if everything else looks like simple piebaldism. Families often fear vitiligo and social stigma, so explain clearly that the patches will not spread. High-factor sunscreen and clothing over the white areas prevent burns at altitude ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal dominant disorder; KIT variants in about 75% (search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>KIT signalling is needed for melanoblast migration from the neural crest, so melanocytes never reach the affected areas.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which surgical option gives the best result.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>White forelock in 80–90%; central forehead white patch present at birth.</li><li>Symmetrical depigmented patches on anterior trunk and mid-limbs; back, hands and feet spared.</li><li>Islands of normal or hyperpigmented skin within the patches.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Waardenburg syndrome", "Deafness, dystopia canthorum, heterochromia, broad nasal root"],["Vitiligo", "Acquired, progressive, no pigment islands"],["Naevus depigmentosus", "Single stable patch, no forelock"],["Naevus anaemicus", "Pale from vasoconstriction; does not redden on rubbing"],["Tuberous sclerosis", "Ash-leaf macules with other criteria"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Hearing assessment in every infant with a white forelock.</li><li>Ophthalmic examination for heterochromia and canthal position.</li><li>KIT and SNAI2 testing where confirmation is needed; biopsy shows absent melanocytes.</li></ul>
` },

{ id: "staging", title: "Piebaldism tool", html: `
<p>Enter age and note features: the tool separates it from Waardenburg syndrome and guides care.</p>
<div class="calc" data-calc="piebcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sun protection with high-factor sunscreen and clothing over white patches.${r(1,2)}</li><li>Camouflage cosmetics and hair dye for the poliosis.</li><li>Dermabrasion with split-skin grafting or autologous melanocyte transplantation in selected sites, with phototherapy afterwards.</li><li>Psychological support, especially in adolescence.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No medical treatment restores pigment; results of surgery are not guaranteed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: hearing test is mandatory.</li><li>Large KIT deletions: rare additional features from neighbouring genes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["White forelock with hearing loss", "Waardenburg syndrome — full assessment and audiology"],["Patch appears to spread", "Reconsider vitiligo; piebaldism is stable"],["Distress in adolescence", "Camouflage, peer support, psychological referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sunburn and photodamage of white skin, psychosocial distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual in childhood, then as needed; no routine investigations once deafness is excluded.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with a white forelock", [F.s("Hearing test; eye examination; examine the patches"), F.a, F.d("Hearing normal and no dystopia canthorum?"), F.b([["Yes", F.e("Piebaldism: reassure about stability; sun protection and cosmetics")], ["No", F.e("Waardenburg syndrome: audiology and full assessment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not testing hearing", "Deafness missed", "Audiology for every white forelock"],["Calling it vitiligo", "Wrong prognosis and treatment", "Present at birth, with pigment islands"],["Neglecting sun protection", "Burns and photodamage", "Sunscreen and clothing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hallmark sign?", "A white forelock.")}
${qa("Intern/MO", "Which condition must be excluded at birth?", "Waardenburg syndrome.")}
${qa("Specialist", "Which feature distinguishes it from vitiligo on examination?", "Islands of normal or hyperpigmented skin within the white patches.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Piebaldism (via search summary). <a href="https://medlineplus.gov/genetics/condition/piebaldism" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">StatPearls. Piebaldism (via search summary). <a href="https://statpearls.com/point-of-care/27207" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics and mutation frequency, forelock frequency, diagnosis, treatment options", "<span class='warn'>Search summary</span>", "MedlinePlus/StatPearls"],["Distribution with sparing and pigment islands, hearing test priority, stability", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "piebcalc"]], "qc")}
` }
]
});
