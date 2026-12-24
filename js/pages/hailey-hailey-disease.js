/* Hailey-Hailey disease (familial benign chronic pemphigus) — NEW (batch N-316, 22 Dec 2026). Related: ichthyosis, intertrigo, bullous-skin, eczema, psoriasis, hidradenitis-suppurativa, fungal-skin, genetic-counselling, linear-iga-disease, epidermolysis-bullosa. Sources (search summaries): HHD updated review with focus on therapeutic mechanisms (2025, PMC12257355 — ATP2C1 Golgi calcium pump); Dove Press 2016 review (infection worsens acantholysis; cultures; topical, systemic, laser, surgical incl dermabrasion); dupilumab systematic review (MDPI 2025); IJDVL narrative review (cytokine-targeting, JAK inhibitors); StatPearls NBK585136 (long-term evidence limited). Clinical picture, general measures, botulinum, naltrexone, HSV recalled, marked. Calculator: hhdcalc. */
registerPage({
id: "hailey-hailey-disease",
title: "Hailey-Hailey disease (familial benign chronic pemphigus)",
subtitle: "An autosomal dominant acantholytic genodermatosis caused by ATP2C1 variants, which encode a Golgi calcium pump (via search summary). Presentation (recalled): onset in the 20s–30s with painful, malodorous, macerated erosions and fissures (\"dilapidated brick wall\" on histology) in flexures: groin, axillae, neck, inframammary, perianal. Worse with heat, sweat, friction and infection. Management (via search summary): Infection worsens acantholysis; culture to guide antimicrobials; Options span topical, systemic, laser and surgical treatments (dermabrasion, laser); Emerging: dupilumab and JAK inhibitors; Long-term evidence is limited; Recalled: keep cool and dry; loose clothing; weight loss; topical steroid ± calcineurin inhibitor for flares; antiseptic washes; oral tetracyclines; botulinum toxin to reduce sweating; low-dose naltrexone (case series); treat HSV superinfection (Kaposi varicelliform) urgently.",
age: "Young adults (onset 20s–30s)", specs: ["derm"],
keywords: ["Hailey-Hailey disease","familial benign chronic pemphigus","ATP2C1 calcium pump","flexural erosions groin axilla","malodorous macerated fissures","acantholysis dilapidated brick wall","worse in summer heat sweat","botulinum toxin flexural","low-dose naltrexone Hailey","laser dermabrasion","secondary infection HSV","autosomal dominant blistering"],
related: ["ichthyosis","intertrigo","bullous-skin","eczema","psoriasis","hidradenitis-suppurativa","fungal-skin","genetic-counselling","linear-iga-disease","epidermolysis-bullosa"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent painful, smelly erosions and fissures in the groin, armpits and neck of a young adult with a family history — worse in summer — suggests Hailey-Hailey disease: confirm by biopsy, treat infection (swab; consider HSV), use topical steroids for flares, reduce sweat and friction (botulinum toxin, weight loss, loose clothing), and consider laser/dermabrasion or newer systemic options for refractory disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gene</h4><p>ATP2C1.</p></div>
<div><h4>Sites</h4><p>Flexures.</p></div>
<div><h4>Worse</h4><p>Heat, sweat.</p></div>
<div><h4>Infection</h4><p>Swab, HSV.</p></div>
<div><h4>Flares</h4><p>Topical steroid.</p></div>
<div><h4>Refractory</h4><p>Botox, laser.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, flares are worse in the humid summer; topical steroids, antiseptics and doxycycline are available; botulinum toxin and laser require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Chronic relapsing; major quality-of-life impact ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Golgi calcium dysregulation → impaired desmosome assembly → acantholysis under friction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best maintenance therapy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Flaccid vesicles, erosions, crusts, fissures, odour, pain; nail white lines.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Intertrigo, candida, tinea, inverse psoriasis, Darier, pemphigus vegetans.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy (± DIF negative), swabs (bacterial, candida, HSV PCR).</li></ul>
` },

{ id: "staging", title: "HHD tool", html: `
<p>Enter features: the tool suggests a plan.</p>
<div class="calc" data-calc="hhdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stepwise; treat infection.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("doxycycline")}; topical steroid; ${dr("aciclovir")} for HSV.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid tetracyclines.</li><li>Obesity: weight loss helps.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sudden painful punched-out erosions", "HSV — aciclovir"],["Constant groin maceration", "Botulinum toxin"],["Failed everything", "Laser/dermabrasion or systemic"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection, HSV, pain, rarely SCC in chronic lesions.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Flare plan; genetic counselling.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Flexural erosions + family history", [F.s("Biopsy; swabs"), F.a, F.d("Infected?"), F.b([["Yes", F.e("Treat infection (incl. HSV)")], ["No", F.e("Topical steroid; reduce sweat/friction")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as tinea only", "Persistence", "Biopsy"],["Missing HSV", "Widespread infection", "PCR"],["Occlusive clothing", "Flares", "Advise loose cotton"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "Autosomal dominant.")}
${qa("Intern/MO", "Sites?", "Flexures.")}
${qa("Specialist", "Gene?", "ATP2C1.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">HHD updated review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12257355/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls HHD (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK585136/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Therapeutic agents for HHD (IJDVL) (via search summary). <a href="https://ijdvl.com/therapeutic-agents-for-hailey-hailey-disease-a-narrative-review/" target="_blank" rel="noopener">IJDVL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, options", "<span class='warn'>Search summary</span>", "Reviews"],["General measures, botox", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hhdcalc"]], "qc")}
` }
]
});
