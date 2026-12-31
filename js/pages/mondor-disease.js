/* Mondor disease — NEW (batch N-388, 22 Dec 2026). Related: superficial-thrombophlebitis, breast-pain-approach, breast-cysts, benign-breast, breast-cancer-adult, breast-imaging-interpretation, chest-wall-pain, vte-adult, antiphospholipid-syndrome, upper-extremity-dvt. Sources (search summaries): StatPearls Mondor disease (NBK538282 — idiopathic 45%, causes, course 2–8 weeks); CCJM 2022 Mondor disease of the breast (age-appropriate imaging, NSAIDs); case series (PMC8019160 — analgesic/anti-inflammatory); PMC4072864, PMC8934013, PMC7673048, PMC7806296 (cancer association 5–12%, mammographic and US findings, MRI not needed); Amboss. Clinical cord signs, penile Mondor, axillary web syndrome, anticoagulation stance, thrombophilia, persistent cord recalled, marked. Calculator: mondcalc. */
registerPage({
id: "mondor-disease",
title: "Mondor disease",
subtitle: "StatPearls, CCJM and case series (via search summary): superficial thrombophlebitis of veins of the anterolateral chest wall/breast, mostly women aged 30–50, first described by Mondor 1939; idiopathic in about 45%; secondary — trauma (tight bra, strenuous exercise), iatrogenic (breast surgery, biopsy, radiation); association with breast cancer reported in about 5–12% — perform age-appropriate breast imaging in all; mammogram often normal or shows superficial beaded tubular structure; ultrasound with Doppler confirms; MRI not generally needed; self-limited over 2–8 weeks; symptomatic treatment with NSAIDs (topical/oral), warm compresses, reassurance. Recalled: painful tender cord under the skin, often lateral breast/towards axilla, skin retraction groove when arm raised; penile Mondor (dorsal vein) and axillary web syndrome after node surgery are related entities; anticoagulation not usually needed; check for hypercoagulability if recurrent; reassess if cord persists > 8 weeks;",
age: "Adults (mostly women 30–50)", specs: ["surg","derm"],
keywords: ["Mondor disease","Mondor's disease","cord in breast","superficial thrombophlebitis breast","chest wall vein inflammation","painful cord under breast","thoracoepigastric vein thrombosis","penile Mondor"],
related: ["superficial-thrombophlebitis","breast-pain-approach","breast-cysts","benign-breast","breast-cancer-adult","breast-imaging-interpretation","chest-wall-pain","vte-adult","antiphospholipid-syndrome","upper-extremity-dvt"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A painful, tender, rope-like cord under the skin of the breast or chest wall — sometimes making a groove when the arm is raised — is usually Mondor disease, inflammation and clotting in a superficial vein after tight bras, exercise, surgery or for no reason; it settles over 2–8 weeks with anti-inflammatories and warm compresses, but because a small proportion are linked to breast cancer, every patient should have age-appropriate breast imaging.${r(1,2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Painful cord.</p></div>
<div><h4>Cause</h4><p>Bra, surgery, idiopathic.</p></div>
<div><h4>Confirm</h4><p>Ultrasound Doppler.</p></div>
<div><h4>Must</h4><p>Breast imaging.</p></div>
<div><h4>Treat</h4><p>NSAIDs, warmth.</p></div>
<div><h4>Course</h4><p>2–8 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, reassure women that Mondor disease is benign and self-limiting, but arrange breast ultrasound (and mammography if 40 or over) at JDWNRH or a regional referral hospital to exclude an underlying cancer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon but probably under-recognised (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Thrombophlebitis of thoracoepigastric, lateral thoracic or superior epigastric veins from local trauma, compression or hypercoagulability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Frequency of associated breast cancer (5–12%).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sudden painful subcutaneous cord, 2–3 mm wide, several cm long.</li><li>Skin tethering/groove on arm elevation.</li><li>No systemic illness.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Breast cancer with skin retraction, lymphangitis, axillary web syndrome, costochondritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound with Doppler (non-compressible vein).</li><li>Mammogram if ≥ 40 years (age-appropriate imaging).</li></ul>
` },

{ id: "staging", title: "Mondor tool", html: `
<p>Enter features: the tool suggests work-up.</p>
<div class="calc" data-calc="mondcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance; NSAIDs (topical or oral), warm compresses.${r(1,2)}</li><li>Avoid tight bras; rest from strenuous upper-body exercise.</li><li>Breast imaging; refer if mass.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")}; ${dr("diclofenac")} gel; ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>After breast surgery: common, benign.</li><li>Men: penile Mondor (dorsal vein) — similar care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cord after exercise, age 32", "Ultrasound, NSAIDs"],["Cord plus breast lump", "Triple assessment"],["Recurrent episodes", "Thrombophilia screen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rarely persistent cord; missed cancer if not imaged.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 6–8 weeks; refer if persists.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful breast cord", [F.s("Ultrasound ± mammogram"), F.a, F.d("Mass or suspicious?"), F.b([["Yes", F.e("Triple assessment")], ["No", F.e("NSAIDs, review 6–8 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No imaging", "Missed cancer", "Age-appropriate imaging"],["Anticoagulating routinely", "Bleeding risk", "Symptomatic care"],["Antibiotics for 'infection'", "Unneeded", "Recognise cord"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is it?", "Superficial thrombophlebitis of chest wall veins.")}
${qa("Intern/MO", "Essential investigation?", "Age-appropriate breast imaging.")}
${qa("Specialist", "Usual course?", "Self-limiting over 2–8 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls — Mondor disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK538282/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">CCJM — Mondor disease of the breast (via search summary). <a href="https://www.ccjm.org/content/89/7/371" target="_blank" rel="noopener">CCJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, cancer link, imaging, course", "<span class='warn'>Search summary</span>", "StatPearls, CCJM"],["Clinical signs, variants", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mondcalc"]], "qc")}
` }
]
});
