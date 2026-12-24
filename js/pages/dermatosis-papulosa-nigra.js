/* Dermatosis papulosa nigra — NEW (batch N-338, 22 Dec 2026). Related: benign-skin-growths, hyperpigmentation-approach, melanocytic-naevi, viral-skin, skin-cancer, acne-rosacea, lichen-planus-pigmentosus, becker-naevus, naevus-of-ota, actinic-keratosis. Sources (search summaries): DermNet NZ (1–5 mm smooth firm black/brown papules face/neck; identical to small seborrhoeic keratoses; superficial treatment); AAFP 2013 (benign, no treatment needed; snip excision, light curettage, electrodesiccation; caution — PIH in darker skin); AAFP 2023 skin of colour review; JDD systematic review (electrodesiccation standard; 92.5% vs laser 88%, NS; KTP, PDL, Nd:YAG, CO2); StatPearls NBK534205. Age, familial, differentials, Leser-Trélat recalled, marked. Calculator: dpnigracalc. */
registerPage({
id: "dermatosis-papulosa-nigra",
title: "Dermatosis papulosa nigra",
subtitle: "Multiple 1–5 mm dark papules on the face and neck in darker skin (via search summary). Histologically identical to seborrhoeic keratosis. Via search summary: Benign; no treatment needed; Cosmetic removal: light electrodesiccation (about 93% resolved), curettage, snip excision or laser (KTP, Nd:YAG), kept superficial; Pigment change is a risk in dark skin; Recalled: Increases with age; familial; Differentials: acrochordons, melanocytic naevi, flat warts, syringoma; Sudden eruption of many seborrhoeic keratoses (Leser-Trélat) warrants screening for malignancy;",
age: "Adolescents onward, increasing with age; darker skin", specs: ["derm"],
keywords: ["dermatosis papulosa nigra","DPN","black papules face","seborrhoeic keratosis variant","skin of colour papules","electrodesiccation","curettage snip excision","laser removal papules","postinflammatory pigmentation risk","Leser-Trelat sign","skin tags differential","cosmetic face papules"],
related: ["benign-skin-growths","hyperpigmentation-approach","melanocytic-naevi","viral-skin","skin-cancer","acne-rosacea","lichen-planus-pigmentosus","becker-naevus","naevus-of-ota","actinic-keratosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Many small, smooth, dark brown-black papules on the cheeks, forehead and neck of a person with brown or black skin are dermatosis papulosa nigra: reassure that they are harmless; if removal is wanted, use very light electrodesiccation, curettage, snip excision or laser, warning about light or dark marks afterwards; a sudden explosion of many such lesions in an older adult needs a check for internal cancer.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>1–5 mm dark papules.</p></div>
<div><h4>Site</h4><p>Face, neck.</p></div>
<div><h4>Nature</h4><p>Benign SK variant.</p></div>
<div><h4>Treat</h4><p>Optional.</p></div>
<div><h4>Method</h4><p>Light cautery.</p></div>
<div><h4>Risk</h4><p>Pigment change.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, DPN is common in adults; removal is cosmetic — avoid deep cautery that scars ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very common in African and Asian skin (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Benign epidermal proliferation (seborrhoeic keratosis).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best removal method.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic papules, gradually more numerous.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Skin tags, naevi, flat warts, syringoma, BCC (pigmented).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; dermoscopy; biopsy only if atypical.</li></ul>
` },

{ id: "staging", title: "DPN tool", html: `
<p>Enter details: the tool advises removal options.</p>
<div class="calc" data-calc="dpnigracalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; superficial removal if wanted.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical anaesthetic cream before procedure.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Keloid-prone: very conservative treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sudden many lesions, weight loss", "Leser-Trélat — screen"],["One growing, bleeding", "Biopsy"],["Keloid history", "Avoid or minimal treatment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PIH, hypopigmentation, scarring after treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Not needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dark facial papules", [F.s("Typical DPN?"), F.a, F.d("Wants removal?"), F.b([["Yes", F.e("Light electrodesiccation/laser")], ["No", F.e("Reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Deep cautery", "Scars", "Superficial"],["Cryotherapy in dark skin", "Hypopigmentation", "Caution"],["Missing atypical lesion", "Missed cancer", "Dermoscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Variant of?", "Seborrhoeic keratosis.")}
${qa("Intern/MO", "Treatment needed?", "No (cosmetic).")}
${qa("Specialist", "Sudden eruption sign?", "Leser-Trélat.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">DermNet DPN (via search summary). <a href="https://dermnetnz.org/lesions/dermatosis-papulosa-nigra.html" target="_blank" rel="noopener">DermNet</a></li>
<li id="ref-2">AAFP skin of colour 2023 (via search summary). <a href="https://aafp.org/pubs/afp/issues/2023/0100/dermatologic-conditions-skin-of-color.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">StatPearls DPN (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK534205/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Nature, removal", "<span class='warn'>Search summary</span>", "AAFP/JDD"],["Differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dpnigracalc"]], "qc")}
` }
]
});
