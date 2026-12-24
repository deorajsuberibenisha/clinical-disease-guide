/* Sebaceous hyperplasia — NEW (batch N-339, 22 Dec 2026). Related: benign-skin-growths, skin-cancer, kidney-transplant-adult, liver-transplant-recipient, lynch-syndrome, acne-rosacea, dermatosis-papulosa-nigra, actinic-keratosis, pearly-penile-papules, halo-naevus. Sources (search summaries): Treatment of sebaceous gland hyperplasia: literature review (PubMed 32011918 — electrodessication, surgery, cryotherapy, isotretinoin, lasers, PDT; isotretinoin 1 mg/kg 24→2 lesions in 2 months); PMC2805836 (< 5 mm; differential sebaceous adenoma; MMR deficits not usually in SH; multiple/before 50 → MTS); ciclosporin in transplant recipients (PMC5157115, PMC7754860, tacrolimus case); SciELO review. BCC mimic, dermoscopy recalled, marked. Calculator: sebhypcalc. */
registerPage({
id: "sebaceous-hyperplasia",
title: "Sebaceous hyperplasia",
subtitle: "Benign enlarged sebaceous lobules: small (under 5 mm) yellowish umbilicated papules on the face in middle-aged and older adults (via search summary). Via search summary: Linked to ciclosporin/tacrolimus in transplant recipients; Multiple sebaceous tumours (adenoma/sebaceoma) before age 50 should prompt suspicion of Muir-Torre syndrome; simple hyperplasia usually lacks mismatch-repair defects; No treatment needed; Cosmetic options: electrodesiccation, cryotherapy, laser, PDT, excision, oral isotretinoin (lesions fell from 24 to 2 after 2 months in one series); Recalled: Main mimic: basal cell carcinoma (pearly, telangiectasia, ulceration); Dermoscopy shows a \"bunch of white-yellow globules\" with crown vessels;",
age: "Middle-aged and older adults; transplant recipients", specs: ["derm"],
keywords: ["sebaceous hyperplasia","yellow umbilicated papules face","enlarged oil glands","basal cell carcinoma mimic","ciclosporin skin side effect","transplant skin lesions","Muir-Torre syndrome","sebaceous adenoma","crown vessels dermoscopy","isotretinoin low dose","electrodesiccation","photodynamic therapy"],
related: ["benign-skin-growths","skin-cancer","kidney-transplant-adult","liver-transplant-recipient","lynch-syndrome","acne-rosacea","dermatosis-papulosa-nigra","actinic-keratosis","pearly-penile-papules","halo-naevus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Small soft yellowish bumps with a central dimple on the forehead and cheeks of an older adult or transplant recipient are sebaceous hyperplasia: reassure (benign), use dermoscopy to tell them from basal cell carcinoma, and offer electrodesiccation, laser or low-dose isotretinoin for cosmetic concern; multiple sebaceous tumours before age 50 need a Muir-Torre (Lynch) assessment.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Yellow dimpled papule.</p></div>
<div><h4>Site</h4><p>Forehead, cheeks.</p></div>
<div><h4>Who</h4><p>Older, transplant.</p></div>
<div><h4>Mimic</h4><p>BCC.</p></div>
<div><h4>Treat</h4><p>Optional.</p></div>
<div><h4>Red flag</h4><p>Muir-Torre.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, transplant recipients on ciclosporin returning from India often develop these — reassure; refer pearly or ulcerated lesions for BCC assessment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1% of adults; up to 30% of ciclosporin-treated transplant patients (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lower androgen-driven sebocyte turnover with age → enlarged lobules.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best removal method.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>2–5 mm yellow papules with central pore.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>BCC, sebaceous adenoma, molluscum, xanthoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dermoscopy; biopsy if atypical.</li></ul>
` },

{ id: "staging", title: "Sebaceous hyperplasia tool", html: `
<p>Enter details: the tool flags mimics.</p>
<div class="calc" data-calc="sebhypcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; cosmetic removal.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Low-dose oral isotretinoin (specialist; contraception in women); ${dr("ciclosporin")} is a cause.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Transplant recipients: annual skin cancer checks anyway.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pearly, ulcerated", "Biopsy for BCC"],["Several sebaceous adenomas age 40", "Muir-Torre — colonoscopy, genetics"],["Many lesions on ciclosporin", "Reassure; isotretinoin if distressing"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Scarring after treatment; recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Not needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Yellow facial papules", [F.s("Dermoscopy"), F.a, F.d("Typical?"), F.b([["Yes", F.e("Reassure")], ["No", F.e("Biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing BCC", "Delay", "Dermoscopy"],["Missing Muir-Torre", "Missed cancer", "Ask age/number"],["Deep cautery", "Scars", "Gentle"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key feature?", "Central umbilication.")}
${qa("Intern/MO", "Drug cause?", "Ciclosporin.")}
${qa("Specialist", "Syndrome?", "Muir-Torre.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sebaceous hyperplasia treatment review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32011918/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Sebaceous lesions review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2805836/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Ciclosporin sebaceous hyperplasia (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5157115/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, MTS", "<span class='warn'>Search summary</span>", "Reviews"],["BCC mimic", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sebhypcalc"]], "qc")}
` }
]
});
