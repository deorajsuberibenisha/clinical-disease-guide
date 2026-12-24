/* Becker naevus — NEW (batch N-338, 22 Dec 2026). Related: melanocytic-naevi, birthmarks, hyperpigmentation-approach, naevus-of-ota, hirsutism, scoliosis, pectus-excavatum, neurocutaneous-syndromes, acne-rosacea, progressive-macular-hypomelanosis. Sources (search summaries): Patient.info Becker's naevus (hyperpigmented patch upper trunk/shoulders ± hypertrichosis; syndrome with ipsilateral breast hypoplasia, muscle/skin/skeletal defects; laser may worsen; electrolysis); BAD patient leaflet 2025 (androgen sensitivity; laser better for hair); PMC4040207 (prominent after puberty; hypertrichosis 17% of 47); Thieme review (vertebral hypoplasia, scoliosis, pectus); Medscape (Er:YAG superior to QS Nd:YAG, 54% clearance at 2 years). Benign nature, differentials, spironolactone recalled, marked. Calculator: beckercalc. */
registerPage({
id: "becker-naevus",
title: "Becker naevus",
subtitle: "An androgen-sensitive hamartoma that appears as a unilateral brown patch on the shoulder or upper trunk, becoming more prominent and hairy after puberty, especially in males (via search summary). Becker naevus syndrome (via search summary): the naevus plus ipsilateral breast hypoplasia, muscle or skeletal defects (scoliosis, pectus, vertebral hypoplasia). Laser (via search summary): Results are variable; Er:YAG did better than Q-switched Nd:YAG (54% cleared at 2 years in one study); Laser hair removal works better than pigment removal; Laser can sometimes worsen the lesion; Recalled: No malignant potential; Differentials: café-au-lait macule, congenital melanocytic naevus, smooth muscle hamartoma; Spironolactone for breast hypoplasia (case reports);",
age: "Adolescents/young men (onset childhood or puberty)", specs: ["derm"],
keywords: ["Becker naevus","Becker nevus","hairy brown patch shoulder","androgen sensitive hamartoma","hypertrichosis pigmented patch","Becker naevus syndrome","ipsilateral breast hypoplasia","smooth muscle hamartoma","cafe-au-lait differential","Er:YAG laser pigment","laser hair removal patch","adolescent male birthmark"],
related: ["melanocytic-naevi","birthmarks","hyperpigmentation-approach","naevus-of-ota","hirsutism","scoliosis","pectus-excavatum","neurocutaneous-syndromes","acne-rosacea","progressive-macular-hypomelanosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A large, irregular, light-brown patch on one shoulder or upper chest that darkens and grows hair around puberty in a boy is a Becker naevus: reassure (no cancer risk), examine for breast underdevelopment, chest wall or spine changes on the same side (Becker naevus syndrome), and offer camouflage or laser hair removal for cosmetic concern — pigment laser results are unpredictable.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Brown hairy patch.</p></div>
<div><h4>Site</h4><p>Shoulder/chest.</p></div>
<div><h4>When</h4><p>Puberty.</p></div>
<div><h4>Check</h4><p>Breast, spine.</p></div>
<div><h4>Risk</h4><p>None malignant.</p></div>
<div><h4>Option</h4><p>Laser hair.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, Becker naevus is a common cosmetic concern in young men; reassurance is the main management; laser needs referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~0.5% of young men (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Postzygotic mosaic (ACTB) hamartoma with increased androgen receptors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best laser.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Unilateral patch with geographic border, hair, acne within patch.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Café-au-lait macule, congenital naevus, smooth muscle hamartoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; examine breast, chest wall, spine.</li></ul>
` },

{ id: "staging", title: "Becker naevus tool", html: `
<p>Enter details: the tool checks for syndrome features.</p>
<div class="calc" data-calc="beckercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; camouflage; laser.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("spironolactone")} for breast hypoplasia (case reports, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Girls: look for breast hypoplasia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Small breast same side", "Syndrome — specialist"],["Scoliosis", "Orthopaedic review"],["Wants removal", "Laser hair; warn about pigment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cosmetic, psychological.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Not needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Brown hairy shoulder patch", [F.s("Examine breast, chest, spine"), F.a, F.d("Abnormal?"), F.b([["Yes", F.e("Becker naevus syndrome — refer")], ["No", F.e("Reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Excision", "Scar", "Reassure"],["Missing syndrome", "Missed defect", "Examine"],["Promising laser clearance", "Disappointment", "Counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hormone link?", "Androgens.")}
${qa("Intern/MO", "Syndrome feature?", "Breast hypoplasia.")}
${qa("Specialist", "Laser best evidence?", "Er:YAG.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Patient.info Becker's naevus (via search summary). <a href="https://patient.info/doctor/becker's-naevus.htm" target="_blank" rel="noopener">Patient</a></li>
<li id="ref-2">BAD Becker naevus leaflet (via search summary). <a href="https://www.skinhealthinfo.org.uk/wp-content/uploads/2018/11/Becker-naevus-PIL-Feb-2025.pdf" target="_blank" rel="noopener">BAD</a></li>
<li id="ref-3">Becker naevus study (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4040207/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Syndrome, laser", "<span class='warn'>Search summary</span>", "Reviews"],["Differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "beckercalc"]], "qc")}
` }
]
});
