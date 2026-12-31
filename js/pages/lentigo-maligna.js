/* Lentigo maligna and lentigo maligna melanoma — NEW (batch N-415, 22 Dec 2026). Related: skin-cancer, melanocytic-naevi, uveal-melanoma, cutaneous-scc, actinic-keratosis, benign-skin-growths, photodermatoses, melasma, porokeratosis. Sources (search summaries): Kanitakis review (PMC4453766/4453766 — definition, 4–15%, staging); Drugs Context/CCID 2020 (CCID.S224738 — dermoscopy, RCM, margin-controlled surgery); JCM 2024 (mdpi 13/9/2527, PMC11084749 — Mohs margins 9 mm 98.7% vs 6 mm 86%); Springer chapters (radiotherapy, imiquimod off-label); Am J Clin Dermatol 2005; Hendrickx Radiat Oncol 2020 (radiotherapy systematic review); de Vries Br J Dermatol 2016 (staged excision recurrence). Demographics, appearance, invasion signs, dermoscopic features, biopsy technique, invasive pathway, subclinical extension, differential recalled, marked. Calculator: lmcalc. */
registerPage({
id: "lentigo-maligna",
title: "Lentigo maligna and lentigo maligna melanoma",
subtitle: "Reviews (via search summary): lentigo maligna (LM) — melanoma in situ on chronically sun-damaged skin, 4–15% of melanomas; in situ phase of lentigo maligna melanoma (LMM), which is staged like other melanomas; dermoscopy helps but accuracy experience-dependent; reflectance confocal microscopy adjunct; margin-controlled surgery (Mohs, staged excision) highest cure rates with tissue preservation; Mohs series — 9 mm margins ~98.7% clear vs 86% at 6 mm; radiotherapy (since 1950s, good control and cosmesis in elderly) and imiquimod are off-label alternatives for non-surgical candidates; recurrence/persistence common after cryosurgery, imiquimod, radiotherapy, PDT. Recalled: elderly (60–80), face (cheek, nose), fair skin; slowly enlarging (years–decades) irregular tan-brown-black macule/patch with variable pigmentation; invasion signalled by raised nodule/papule, colour change (blue-black), bleeding; dermoscopy — asymmetric pigmented follicular openings, annular-granular pattern, rhomboidal structures, obliterated follicles; biopsy — broad shave/incisional of darkest or raised area (sampling error); invasive LMM — Breslow thickness, sentinel node consideration, standard melanoma pathway; wide subclinical extension → recurrence after standard 5 mm margins; follow-up skin checks, sun protection; differential — solar lentigo, pigmented actinic keratosis, seborrhoeic keratosis, lichen planus-like keratosis.",
age: "Older adults (60–80 years)", specs: ["derm","onc","surg"],
keywords: ["lentigo maligna","lentigo maligna melanoma","hutchinson melanotic freckle","melanoma in situ face","pigmented patch face elderly","sun damaged skin melanoma","mohs surgery melanoma in situ","staged excision lentigo"],
related: ["skin-cancer","melanocytic-naevi","uveal-melanoma","cutaneous-scc","actinic-keratosis","benign-skin-growths","photodermatoses","melasma","porokeratosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A slowly enlarging, irregular, unevenly pigmented brown-black patch on the sun-damaged face of an older person is lentigo maligna (melanoma in situ) until proven otherwise; any raised area or dark nodule means invasive lentigo maligna melanoma; take a broad biopsy of the darkest/raised part, then treat with margin-controlled excision (Mohs or staged) — radiotherapy or imiquimod for those unfit for surgery — and follow up for recurrence.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Elderly.</p></div>
<div><h4>Where</h4><p>Face.</p></div>
<div><h4>Look</h4><p>Irregular patch.</p></div>
<div><h4>Invasion</h4><p>Nodule.</p></div>
<div><h4>Treat</h4><p>Staged excision.</p></div>
<div><h4>Unfit</h4><p>RT/imiquimod.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, high-altitude UV exposure makes facial sun damage common; changing pigmented facial patches in older farmers should be biopsied by dermatology/surgery at JDWNRH; Mohs surgery and radiotherapy need referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Lifetime progression of LM to invasive melanoma estimated 5–50% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Atypical melanocytes proliferate along the dermo-epidermal junction and down hair follicles in chronically UV-damaged skin; radial growth may last years before vertical invasion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Margins and role of non-surgical treatments vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Flat, irregular, multi-shaded brown patch, enlarging slowly.</li><li>Invasion: papule/nodule, blue-black, bleeding.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Solar lentigo", "Uniform colour, stable"],["Pigmented actinic keratosis", "Scaly, rough"],["Seborrhoeic keratosis", "Stuck-on, milia cysts"],["Lichen planus-like keratosis", "Regressing, grey dots"],["Melasma", "Symmetrical, younger women"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dermoscopy; Wood's lamp for extent.</li><li>Broad shave/incisional biopsy of darkest/raised areas.</li><li>Invasive: Breslow depth, staging, sentinel node discussion.</li></ul>
` },

{ id: "staging", title: "Lentigo maligna tool", html: `
<p>Enter lesion size and Breslow: the tool suggests treatment.</p>
<div class="calc" data-calc="lmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>LM: staged excision/Mohs (5–10 mm, margin-controlled).${r(1,2)}</li><li>Non-surgical: radiotherapy, imiquimod (off-label) with close follow-up.</li><li>LMM: wide excision by Breslow, melanoma pathway.</li><li>Sun protection.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Imiquimod: local inflammation expected; incomplete clearance possible.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Very elderly/frail: radiotherapy or observation with consent.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Large lesion on nose/eyelid", "Mohs/staged excision, reconstruction"],["Recurrence after excision", "Re-excise with margin control"],["Patient unfit for surgery", "Radiotherapy/imiquimod"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Invasion and metastasis, recurrence, disfigurement.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Skin review every 6–12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Changing pigmented facial patch", [F.s("Dermoscopy, broad biopsy"), F.a, F.d("In situ or invasive?"), F.b([["In situ", F.e("Margin-controlled excision / RT")], ["Invasive", F.e("Melanoma pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Small punch biopsy", "Sampling error", "Broad/multiple biopsies"],["Cryotherapy as 'age spot'", "Delayed melanoma", "Biopsy first"],["5 mm margins without margin control", "Recurrence", "Staged excision"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical site?", "Sun-damaged face.")}
${qa("Intern/MO", "What is LM?", "Melanoma in situ.")}
${qa("Specialist", "Preferred surgery?", "Margin-controlled (Mohs/staged) excision.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lentigo maligna review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/4453766/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Lentigo maligna diagnosis and treatment (via search summary). <a href="https://doi.org/10.2147/CCID.S224738" target="_blank" rel="noopener">CCID</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, dermoscopy, margins, RT/imiquimod", "<span class='warn'>Search summary</span>", "Reviews"],["Appearance, biopsy technique, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lmcalc"]], "qc")}
` }
]
});
