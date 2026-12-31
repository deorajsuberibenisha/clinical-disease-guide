/* Ocular surface squamous neoplasia (OSSN) — NEW (batch N-396, 22 Dec 2026). Related: pterygium, hiv-adult, skin-cancer, dry-eye, keratitis, photokeratitis, eye-injury, eyelid-disorders, hiv-test-interpretation, corneal-transplant-care. Sources (search summaries): 2026 systematic review of OSSN treatment in people with HIV in LMICs (ASCO Global Oncology GO-26-23000 — 5-FU after excision RCT 11% vs 36%); Gichuhi/HIV review (tandfonline HIV.S120517 — surgery mainly in Africa, HIV testing in young); Eye 2021 review (s41433-021-01422-3 — IFN, MMC, 5-FU similar; excision ≤ 4 clock hours or ≤ 15 mm; double cryotherapy; recurrence 5% vs 53% by margins); PMC8169825, PMC4209293. Spectrum, risk factors, appearance, red flags, surgical technique and advanced disease recalled, marked. Calculator: ossncalc. */
registerPage({
id: "ocular-surface-squamous-neoplasia",
title: "Ocular surface squamous neoplasia (OSSN)",
subtitle: "Reviews and 2026 systematic review (via search summary): in people with HIV in low- and middle-income countries (8 studies, 1,576 patients, mostly sub-Saharan Africa and South Asia), topical 5-fluorouracil 1% for 4 weeks after excision is the only intervention with randomised support — 1-year recurrence 11% vs 36% with placebo; treatment in Africa mainly surgical; OSSN in younger patients in sub-Saharan Africa should prompt HIV testing; interferon-α2b, mitomycin C and 5-FU have similar resolution and recurrence but differ in cost and side effects; excision is standard for tumours up to 4 clock hours of limbus or 15 mm base; double freeze–thaw cryotherapy to conjunctival margins; recurrence 5% with clear margins vs 53% with involved margins. Recalled: spectrum from conjunctival intraepithelial neoplasia to invasive squamous cell carcinoma; risk factors — UV light, HIV, HPV, smoking, older age, xeroderma pigmentosum; appearance — gelatinous, leukoplakic or papilliform limbal mass in the interpalpebral zone with feeder vessels, often mistaken for pterygium; red flags — rapid growth, nasal-to-temporal spread, keratin, intrinsic vessels, unilateral in young; \"no-touch\" excision with 2–4 mm margins, alcohol epitheliectomy of corneal part, histology; advanced — orbital invasion (exenteration), lymph node spread rare; follow-up years.",
age: "Adults (older people with sun exposure; younger adults with HIV)", specs: ["eye","onc","id"],
keywords: ["ocular surface squamous neoplasia","ossn","conjunctival squamous cell carcinoma","conjunctival intraepithelial neoplasia","cin eye","conjunctival growth hiv","eye surface cancer","limbal mass","white growth on eye"],
related: ["pterygium","hiv-adult","skin-cancer","dry-eye","keratitis","photokeratitis","eye-injury","eyelid-disorders","hiv-test-interpretation","corneal-transplant-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A fleshy, jelly-like or white growth at the edge of the cornea with prominent feeding vessels — especially if it is growing quickly, is in one eye, or is in a younger adult — may be ocular surface squamous neoplasia (from pre-cancer to squamous cell carcinoma), not a simple pterygium; offer an HIV test, refer for excision with clear margins and freezing of the edges (with histology), and use topical chemotherapy drops (5-fluorouracil, mitomycin C or interferon), which reduce recurrence after surgery.${r(1,2)}</p>
<div class="glance">
<div><h4>Look</h4><p>Gelatinous limbal mass.</p></div>
<div><h4>Mimic</h4><p>Pterygium.</p></div>
<div><h4>Risk</h4><p>Sun, HIV, HPV.</p></div>
<div><h4>Do</h4><p>HIV test.</p></div>
<div><h4>Treat</h4><p>Excision + cryo.</p></div>
<div><h4>Add</h4><p>5-FU drops.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, high-altitude UV exposure increases ocular surface disease; any atypical "pterygium" (rapidly growing, gelatinous, white, very vascular or in a young person) should be excised by the eye team at JDWNRH with histology rather than simply removed; offer HIV testing through the national HIV programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most common in sunny equatorial regions; very common in sub-Saharan Africa where HIV prevalence is high (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>UV-B damages limbal stem cells (p53 mutations); HIV-related immunosuppression and HPV increase risk; dysplasia progresses from intraepithelial neoplasia to invasive carcinoma through the basement membrane.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Topical chemotherapy as sole treatment versus surgery plus adjuvant drops varies by setting; in HIV-endemic LMICs only adjuvant 5-FU after excision has randomised support.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Limbal, interpalpebral lesion: gelatinous, papilliform or leukoplakic (white keratin), with feeder vessels.</li><li>Redness, irritation, foreign-body sensation; may spread over cornea.</li><li>Red flags: rapid growth, unilateral in young, nodularity, fixation to globe, recurrence after "pterygium" surgery.</li><li>Advanced: eye invasion, orbital spread.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pterygium", "Wing-shaped, nasal, slow, flat"],["Pinguecula", "Yellowish, does not cross onto cornea"],["Conjunctival papilloma", "Pedunculated, younger"],["Conjunctival melanoma", "Pigmented"],["Pyogenic granuloma", "After surgery/trauma, bleeds"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Slit lamp, photographs, measure clock hours and base size; gonioscopy/ultrasound biomicroscopy for depth if invasive.</li><li>Excision biopsy histology (or impression cytology); HIV test.</li><li>Orbital imaging if fixed or extensive.</li></ul>
` },

{ id: "staging", title: "OSSN tool", html: `
<p>Enter lesion size and findings: the tool suggests treatment route.</p>
<div class="calc" data-calc="ossncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Excision with 2–4 mm clear margins ("no-touch"), double freeze–thaw cryotherapy to conjunctival margins, alcohol for corneal part; histology.${r(1,2)}</li><li>Adjuvant topical 5-FU 1% (for example 4 weeks) — reduces recurrence; alternatives mitomycin C or interferon-α2b.</li><li>Topical chemotherapy alone for diffuse or recurrent intraepithelial disease (specialist).</li><li>Advanced disease: enucleation or exenteration; oncology.</li><li>HIV-positive: start or optimise antiretroviral therapy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>5-FU and mitomycin C cause pain, redness and epithelial toxicity; interferon is better tolerated but costly; punctal plugs can reduce toxicity.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>People with HIV: more aggressive and recurrent disease — close follow-up.</li><li>Xeroderma pigmentosum: early, multiple lesions.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Pterygium' recurring quickly after excision", "Histology — OSSN"],["Young adult with white limbal mass", "HIV test, excision biopsy"],["Large lesion beyond 4 clock hours", "Topical chemotherapy first to shrink, then surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, limbal stem cell deficiency, symblepharon, intraocular or orbital invasion, loss of the eye.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 3–6 months for at least 2 years, then yearly; photographs to detect recurrence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Limbal conjunctival growth", [F.s("Red flags? HIV test"), F.a, F.d("Atypical/suspicious?"), F.b([["Yes", F.e("No-touch excision + cryo + histology, adjuvant 5-FU")], ["No", F.e("Pterygium care, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discarding 'pterygium' tissue", "Missed cancer", "Send for histology"],["No HIV test in young patient", "Missed HIV", "Offer HIV testing"],["Involved margins left", "Recurrence 53%", "Clear margins + cryo + adjuvant"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main environmental risk factor?", "Ultraviolet light.")}
${qa("Intern/MO", "Which infection should be tested for?", "HIV.")}
${qa("Specialist", "Adjuvant with randomised support in HIV-endemic settings?", "Topical 5-fluorouracil 1% after excision.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Treatment of OSSN in people with HIV in LMICs: systematic review, 2026 (via search summary). <a href="https://ascopubs.org/doi/10.1200/GO-26-23000" target="_blank" rel="noopener">ASCO</a></li>
<li id="ref-2">Ocular surface squamous neoplasia review, Eye 2021 (via search summary). <a href="https://www.nature.com/articles/s41433-021-01422-3" target="_blank" rel="noopener">Nature</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["5-FU RCT, HIV testing, agents, surgical margins", "<span class='warn'>Search summary</span>", "Systematic review/Eye"],["Appearance, red flags, technique", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ossncalc"]], "qc")}
` }
]
});
