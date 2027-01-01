/* Glomuvenous malformation — NEW (batch N-439, 22 Dec 2026). Related: vascular-malformations, klippel-trenaunay-syndrome, infantile-haemangioma, kasabach-merritt-phenomenon, sturge-weber-syndrome, piebaldism, pik3ca-related-overgrowth, phace-syndrome, depression-adult, genetic-counselling. Sources (search summaries): StatPearls article 22292 (heterozygous germline GLMN mutations with a somatic second hit, penetrance about 80% by age 20 and near 100% by 30, childhood onset as bluish-purple cobblestone lesions, often painful, not worsening with puberty, menstruation or pregnancy, excision as treatment of choice for symptomatic solitary lesions, alternatives of sclerotherapy and ablative or pulsed dye laser, sclerotherapy more effective in venous malformations, pulsed dye laser to flatten and relieve pain); Dermatology Online Journal review (escholarship 7xm7h2cc — findings distinct from familial cutaneous and mucosal venous malformations, histology showing dilated channels surrounded by layers of glomus cells, misdiagnosis as haemangioma or venous malformation, subungual sparing unlike solitary glomus tumour); PMC12391566; Boston Children's Hospital condition page. The bedside discriminators against venous malformation, the paradominant inheritance and value of examining relatives, typical distribution and slow enlargement, and the practical management list including avoiding repeated sclerotherapy recalled, marked. Calculator: gvmcalc. */
registerPage({
id: "glomuvenous-malformation",
title: "Glomuvenous malformation",
subtitle: "Reviews and case reports (via search summary): these lesions are linked to heterozygous germline GLMN mutations, with a two-hit hypothesis in which a somatic second-hit mutation triggers lesion formation, and penetrance of GLMN mutations is estimated at about 80% by age 20 and approaching 100% by age 30, while some lesions are not inherited and may be either acquired or congenital; they typically present in childhood as bluish-purple lesions arranged in a cobblestone-like pattern, are often painful, and tend not to worsen during puberty, menstrual cycles or pregnancy; the condition presents with clinical findings distinct from those of familial multiple cutaneous and mucosal venous malformations, and histology is the key distinction, showing irregular dilated vascular channels surrounded by one or more layers of glomus cells, with warnings that some cases may be misdiagnosed as haemangioma or venous malformation, while glomus tumours are another differential and usually spare the subungual region here unlike solitary glomus tumours; excision is the main option for solitary painful lesions and is the treatment of choice for symptomatic solitary lesions, though this is not always feasible for multiple lesions, with alternatives including sclerotherapy and ablative or pulsed dye laser, sclerotherapy shown to be more effective in venous malformations than in these lesions, and pulsed dye laser possibly helping to flatten lesions and provide pain relief. Recalled: the practical importance is that this is the lesion most often mistaken for a venous malformation, and the mistake matters because the treatments differ — venous malformations are soft, compressible, swell when dependent or with Valsalva, are usually solitary and deep, and respond well to sclerotherapy, whereas glomuvenous malformations are firmer and more nodular, only partly compressible, tender or painful on pressure rather than aching on dependency, often multiple and plaque-like in a cobblestone pattern, usually confined to skin and subcutis, and respond poorly to sclerotherapy; pressing the lesion reproduces pain, which is a simple bedside discriminator; the inheritance is autosomal dominant with the paradominant mechanism, so a parent may have only a tiny lesion and be unaware, making examination of relatives worthwhile; the distribution is often on the limbs, and lesions enlarge slowly through childhood with new lesions appearing over time; management — reassurance and analgesia for small asymptomatic lesions, compression garments for limb disease, excision for painful solitary lesions, laser for superficial plaques, and avoidance of the repeated sclerotherapy that is often offered on the assumption that the lesion is a venous malformation.",
age: "Children and adults", specs: ["derm","surg"],
keywords: ["glomuvenous malformation","glomangioma","glmn glomulin","painful blue nodules","cobblestone vascular lesion","tender on pressure vascular malformation","venous malformation differential","glomus cells histology"],
related: ["vascular-malformations","klippel-trenaunay-syndrome","infantile-haemangioma","kasabach-merritt-phenomenon","sturge-weber-syndrome","piebaldism","pik3ca-related-overgrowth","phace-syndrome","depression-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Firm, partly compressible bluish-purple nodules in a cobblestone pattern that hurt when pressed are glomuvenous malformations, not venous malformations — the distinction matters because these respond poorly to sclerotherapy, which is often offered on the wrong assumption; they are inherited through GLMN with a second somatic hit, so examining relatives is worthwhile, and treatment is excision for painful solitary lesions, laser for superficial plaques, and compression for limb disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Feel</h4><p>Firm, nodular.</p></div>
<div><h4>Press</h4><p>It hurts.</p></div>
<div><h4>Pattern</h4><p>Cobblestone.</p></div>
<div><h4>Not</h4><p>A venous malformation.</p></div>
<div><h4>Gene</h4><p>GLMN.</p></div>
<div><h4>Avoid</h4><p>Sclerotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, press the lesion: pain on pressure with firm, only partly compressible nodules points to this rather than a venous malformation, which aches when dependent and empties on compression. That single bedside test can prevent repeated and ineffective sclerotherapy. Examine parents and siblings, who may have small lesions they have never mentioned ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; autosomal dominant with high penetrance by age 30 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A germline GLMN variant plus a somatic second hit produces vascular channels surrounded by layers of incompletely differentiated glomus cells.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of laser versus excision for multiple lesions.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bluish-purple nodules and plaques in a cobblestone pattern, usually from childhood.</li><li>Firm, only partly compressible, painful on pressure.</li><li>Often multiple, on the limbs; new lesions appear over time.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Venous malformation", "Soft, compressible, swells when dependent; responds to sclerotherapy"],["Solitary glomus tumour", "Single, often subungual; exquisite cold sensitivity"],["Infantile haemangioma", "Proliferates then involutes in infancy"],["Blue rubber bleb naevus syndrome", "Gastrointestinal bleeding with skin lesions"],["Angiokeratoma", "Hyperkeratotic surface; Fabry disease if widespread"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical examination including compressibility and pain on pressure.</li><li>Ultrasound or MRI where depth matters; biopsy for histology.</li><li>GLMN testing and examination of relatives in familial cases.</li></ul>
` },

{ id: "staging", title: "Glomuvenous malformation tool", html: `
<p>Enter lesion size and pain score: the tool separates it from venous malformation and guides treatment.</p>
<div class="calc" data-calc="gvmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance and analgesia for small asymptomatic lesions.${r(1,2)}</li><li>Excision for painful solitary lesions — the treatment of choice.</li><li>Pulsed dye or ablative laser to flatten superficial plaques and relieve pain.</li><li>Compression garments for limb disease; avoid repeated sclerotherapy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific drug; analgesia and, where pain is neuropathic in character, adjuvant agents.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: lesions enlarge slowly and new ones appear.</li><li>Pregnancy: lesions do not characteristically worsen.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Repeated failed sclerotherapy", "Reconsider the diagnosis — this lesion responds poorly"],["Extensive plaque disease", "Laser and compression; excision is impractical"],["Parent with a tiny similar lesion", "Familial disease — offer examination and counselling"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, cosmetic distress, occasional ulceration after treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual or as symptoms require; no routine imaging once the diagnosis is settled.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blue nodular vascular lesions", [F.s("Test compressibility and pain on pressure; consider biopsy"), F.a, F.d("Firm, partly compressible and tender on pressure?"), F.b([["Yes", F.e("Glomuvenous malformation: excision, laser, compression; avoid sclerotherapy")], ["No", F.e("Venous malformation: sclerotherapy pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming venous malformation", "Ineffective sclerotherapy", "Press the lesion"],["Not examining relatives", "Familial disease missed", "Offer family examination"],["Excising extensive plaques", "Poor cosmetic result", "Use laser and compression instead"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "GLMN.")}
${qa("Intern/MO", "Which bedside sign separates it from a venous malformation?", "Pain on pressure with firm, only partly compressible nodules.")}
${qa("Specialist", "What does histology show?", "Dilated vascular channels surrounded by layers of glomus cells.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Glomuvenous malformation (via search summary). <a href="https://www.statpearls.com/point-of-care/22292?medium=organic" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">Glomuvenous malformations, Dermatology Online Journal (via search summary). <a href="https://escholarship.org/uc/item/7xm7h2cc" target="_blank" rel="noopener">eScholarship</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["GLMN genetics and penetrance, clinical appearance, histology, treatment options", "<span class='warn'>Search summary</span>", "StatPearls/DOJ"],["Bedside discriminators, family examination, distribution and course, sclerotherapy caution", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gvmcalc"]], "qc")}
` }
]
});
