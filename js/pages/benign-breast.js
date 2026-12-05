/* Benign breast problems — breast lumps (fibroadenoma, cysts, fibrocystic change), breast pain, nipple discharge, mastitis/abscess — triage. NEW page (batch N-26, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Breast masses' (last updated Aug 2026: masses painless or painful, ± nipple discharge or skin
   change; commonest — fibrocystic changes (cysts, nondescript upper-outer masses, burning pain; more with early menarche, first birth >30, nulliparity; no
   increased cancer risk) and fibroadenomas (smooth, round, mobile, painless; simple — no added risk; complex — slight increase; juvenile variant grows in
   adolescents); mastitis/abscess; galactocele up to 6–10 months after lactation; red flags — fixed to skin/chest wall, stony hard irregular, skin dimpling or
   nipple retraction, thickened red skin, bloody or spontaneous nipple discharge, matted/fixed axillary nodes; features overlap so assess all; history —
   duration, size change, pain; testing — ultrasound to tell cystic from solid; symptomatic cyst aspiration; cytology if fluid turbid/bloody, little fluid
   or mass remains → mammography + image-guided core biopsy; recheck 4–8 weeks; recurrent cyst re-aspirate with cytology; third recurrence or persisting mass
   → biopsy; solid mass → mammography + core biopsy; surgical biopsy if needle not possible; ASBrS/SBI 2025 guideline on fibroepithelial lesions cited).
   Bhutan: no benign-breast STG section found; cancer pathway — see breast-cancer-adult. NICE NG12 breast referral thresholds (e.g. ≥30 unexplained lump)
   not re-read this session — marked LB.exp. Mastalgia treatment specifics not read — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "benign-breast",
title: "Breast Lumps, Pain and Discharge — Benign Breast Problems",
subtitle: "Most breast lumps are fibrocystic change, cysts or fibroadenomas — but every lump needs examination and imaging; hard, fixed, skin-tethered lumps or bloody discharge go on the cancer pathway",
age: "Adolescent, Adult", specs: ["surg", "obg", "onc"],
keywords: ["breast lump", "breast mass", "fibroadenoma", "breast cyst", "fibrocystic breast", "fibrocystic change", "mastalgia", "breast pain", "nipple discharge", "galactocele", "breast abscess", "mastitis", "juvenile fibroadenoma", "triple assessment", "breast ultrasound", "core biopsy"],
related: ["breast-cancer-adult", "mastitis-preg", "breastfeeding", "lumps-lipoma-cyst", "cancer-warning-adult", "lymphnode-adult", "pituitary-disorders", "menopause-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fibrocystic changes and fibroadenomas cause most breast lumps and do not (or only slightly) raise cancer risk. Because benign and malignant features overlap, every new lump is examined and imaged ${r(1)}.</p>
<div class="glance">
<div><h4>Benign clues</h4><p>Young woman, smooth mobile rubbery lump (fibroadenoma); tender lumpy breasts varying with cycle (fibrocystic) ${r(1)}.</p></div>
<div><h4>Red flags</h4><p>Hard irregular, fixed, skin dimpling, nipple retraction, red thick skin, bloody discharge, fixed axillary nodes ${r(1)}.</p></div>
<div><h4>Test</h4><p>Ultrasound first; cyst → aspirate if symptomatic; solid → mammography + core biopsy ${r(1)}.</p></div>
<div><h4>Infection</h4><p>Red painful breast ± abscess — usually in breastfeeding ${r(1)} ${P("mastitis-preg", "Mastitis")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Breast ultrasound is available at district hospitals; mammography and core biopsy at JDWNRH and some referral hospitals ${LB.loc()}. Use the ${P("breast-cancer-adult", "Breast cancer")} page for suspected cancer.</p>`)}
` },

{ id: "overview", title: "Common causes", html: `
${tbl(["Cause", "Features " + r(1)], [
["Fibrocystic changes", "Lumpy, tender (often upper outer), burning pain, cysts; no added cancer risk"],
["Simple cyst", "Smooth, may be tender; fluid on aspiration"],
["Fibroadenoma", "Smooth, round, mobile, painless; young women; simple = no added risk"],
["Juvenile fibroadenoma", "Adolescents; keeps growing"],
["Galactocele", "Milk cyst up to 6–10 months after stopping breastfeeding"],
["Mastitis / abscess", "Pain, redness, swelling; abscess = discrete tender mass"],
["Cancer", "Red-flag features " + P("breast-cancer-adult", "Breast cancer")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Hormone-sensitive tissue", [F.s("Cyclical oestrogen/progesterone stimulation"), F.a, F.b([["Fibrocystic change", F.s("Cysts, fibrosis, cyclical pain")], ["Fibroadenoma", F.s("Benign fibroepithelial growth")]]), F.a, F.e("Usually regress after menopause")])} <p>${r(1)} ${LB.exp("MENOPAUSE REGRESSION")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["First imaging", "Ultrasound to separate cyst from solid " + r(1) + "; mammography also for older women " + LB.exp("AGE CUT-OFF NOT READ")],
["Fibroadenoma follow-up vs excision", "Per ASBrS/SBI 2025 fibroepithelial guideline (cited by Merck) " + r(1) + " " + LB.exp("DETAIL NOT READ")],
["Urgent referral age", "NICE NG12 breast thresholds " + LB.exp("NOT RE-READ")]
])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>How long, changing size, relation to cycle, pain, nipple discharge (bloody? spontaneous?), skin change ${r(1)}.</li>
<li>Examine both breasts and axillae: size, shape, consistency, mobility, fixation to skin/chest wall, nodes ${r(1)}.</li>
<li>Risk factors: family history, previous breast disease ${LB.exp("RISK LIST")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 22-year-old has a 2 cm smooth, rubbery, very mobile, painless lump. → Probable fibroadenoma: ultrasound; core biopsy if imaging not classic or the lump grows ${r(1)}.</p>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Red flag " + r(1), "Action"], [
["Mass fixed to skin or chest wall", "Suspected cancer pathway"],
["Stony hard, irregular", "Suspected cancer pathway"],
["Skin dimpling, nipple retraction", "Suspected cancer pathway"],
["Thickened red skin (peau d'orange)", "Exclude inflammatory cancer"],
["Bloody or spontaneous nipple discharge", "Imaging ± duct assessment"],
["Matted/fixed axillary nodes", "Suspected cancer pathway " + P("lymphnode-adult", "Lymph nodes")]
])}
` },

{ id: "invest", title: "Work-up", html: `
<ul>
<li>Ultrasound: cystic vs solid ${r(1)}.</li>
<li>Cyst aspiration if symptomatic: send fluid for cytology if bloody/turbid, little fluid, or a mass remains → mammography + image-guided core biopsy ${r(1)}.</li>
<li>Re-examine in 4–8 weeks: gone = benign; recurs → re-aspirate with cytology; 3rd recurrence or persistent mass → biopsy ${r(1)}.</li>
<li>Solid mass: mammography + image-guided core biopsy (surgical biopsy if needle not possible) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Breast lump triage", html: `<div class="calc" data-calc="breastcheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Fibrocystic change: reassure after assessment; supportive bra and simple analgesia for pain ${LB.exp("MASTALGIA TREATMENT NOT READ")}.</li>
<li>Cysts: aspirate if symptomatic; follow-up as above ${r(1)}.</li>
<li>Fibroadenoma: confirm by imaging ± core biopsy; observe or excise per size/growth/patient preference ${r(1)} ${LB.exp("CRITERIA")}.</li>
<li>Juvenile fibroadenoma: grows — surgical review ${r(1)}.</li>
<li>Mastitis/abscess: antibiotics; drain abscess; continue breastfeeding ${P("mastitis-preg", "Mastitis")}.</li>
<li>Any red flag: cancer pathway ${P("breast-cancer-adult", "Breast cancer")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Simple analgesia (${dr("paracetamol")}, ${dr("ibuprofen")}) for breast pain ${LB.exp("NOT IN SOURCE")}; antibiotics for mastitis per ${P("mastitis-preg", "Mastitis")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Adolescents:</b> fibroadenomas and juvenile fibroadenomas ${r(1)}.</li>
<li><b>Breastfeeding:</b> mastitis, abscess, galactocele ${r(1)} ${P("breastfeeding", "Breastfeeding")}.</li>
<li><b>Men:</b> gynaecomastia vs cancer ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>Post-menopausal women:</b> new lump — lower threshold for cancer work-up ${LB.exp("NOT IN SOURCE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Cyst aspirated, fluid bloody", "Cytology + mammography + core biopsy " + r(1)],
["Lump persists after aspiration", "Biopsy " + r(1)],
["Woman refuses biopsy of a red-flag lump", "Explain risk; document; offer surgical opinion " + LB.exp("NOT IN SOURCE")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Missed cancer (overlapping features), recurrent cysts, abscess, anxiety ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Cysts: recheck 4–8 weeks after aspiration ${r(1)}.</li><li>Teach breast awareness; return with any change ${LB.exp("NOT IN SOURCE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Breast lump", [F.d("Red flags?"), F.a, F.b([["Yes", F.s("Cancer pathway: mammography + core biopsy")], ["No", F.s("Ultrasound")]]), F.a, F.d("Cyst or solid?"), F.a, F.b([["Cyst", F.s("Aspirate if symptomatic; cytology if bloody/residual mass; recheck 4–8 wk")], ["Solid", F.s("Mammography + core biopsy")]]), F.a, F.e("Benign → reassure/follow-up")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["'Young so benign' without imaging", "Missed cancer", "Image every new lump " + r(1)],
["Not rechecking after aspiration", "Residual mass missed", "Recheck 4–8 weeks " + r(1)],
["Antibiotics for months for a 'mastitis' lump", "Inflammatory cancer missed", "Image if not resolving " + LB.exp("NOT IN SOURCE")]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Typical fibroadenoma?", "Smooth, round, mobile, painless lump in a young woman.")}
${qa("Intern/MO", "First imaging test for a breast lump?", "Ultrasound (cystic vs solid).")}
${qa("Registrar", "When is aspirated cyst fluid sent for cytology?", "Bloody/turbid fluid, minimal fluid, or a mass remains.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Breast masses. Last updated Aug 2026. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/breast-disorders/breast-masses" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck breast masses", "<span class='pass'>Read</span>", "Aug 2026"], ["NICE NG12 breast, mastalgia treatment", "<span class='unv'>Not read</span>", "Marked"], ["Bhutan STG", "<span class='unv'>No section</span>", "—"]], "qc")}` }
]
});
})();
