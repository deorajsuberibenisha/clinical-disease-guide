/* Lumps and bumps — lipoma, epidermoid (sebaceous) and pilar cysts, milia, and when a lump may be sarcoma. NEW page (batch N-19, 4 Dec 2026, scheduled run).
   Sources read directly 4 Dec 2026: Merck Manual Professional, 'Lipomas' (full review Aug 2025, last updated May 2026: soft, movable subcutaneous nodules
   of adipocytes, normal overlying skin; very common, benign, usually solitary, may be multiple — familial/syndromes; proximal extremities, trunk, neck;
   malignant transformation exceedingly rare; main concern = distinguish from liposarcoma; variants angiolipoma, pleomorphic, spindle cell, adenolipoma;
   usually asymptomatic but can be tender; diagnosis clinical; rapidly growing lesion → biopsy or excision; treatment not usually required; complete
   excision for symptomatic/bothersome — curative, low recurrence). 'Cutaneous cysts' (last updated Aug 2025: epithelium-lined sac with keratin, fluid,
   sebum; benign; nodular/dome-shaped, mobile, painless unless inflamed; epidermal inclusion (epidermoid) cysts — most common, visible punctum, white cheesy
   malodorous contents; internal rupture → painful foreign-body reaction resembling abscess; milia; pilar (trichilemmal) cysts ~80% on scalp, autosomal
   dominant family history, very rare malignant change; bothersome cysts excised with whole wall to prevent recurrence; ruptured cysts may be incised and
   drained but recur; doxycycline sometimes as anti-inflammatory adjunct; intralesional triamcinolone for inflamed/ruptured cyst without infection;
   milia evacuated with #11 blade + comedone extractor).
   NICE NG12 (read 4 Dec 2026) §1.11.4–1.11.6: urgent direct-access ultrasound for adults with an unexplained lump that is increasing in size; suspected
   cancer pathway referral if US suggests sarcoma or is uncertain with persisting concern; very urgent US for children/young people with an unexplained lump increasing in size; §1.11.7 very urgent referral (48 h) if US suggestive.
   Bhutan STG 2024: no lipoma/cyst section (grep). NEML 2025: lignocaine 2% (± adrenaline), doxycycline 100 mg, triamcinolone acetonide 40 mg/mL (DH with
   surgeon), cloxacillin listed. Sarcoma 'size >5 cm / deep to fascia' criteria are common surgical teaching — NOT in the sources read, marked LB.exp. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "lumps-lipoma-cyst",
title: "Lumps and Bumps — Lipoma and Skin Cysts",
subtitle: "Soft, mobile fat lump or a domed cyst with a punctum: usually harmless — but a lump that is growing needs an ultrasound to exclude sarcoma",
age: "All ages", specs: ["surg", "derm", "onc"],
keywords: ["lipoma", "fatty lump", "sebaceous cyst", "epidermoid cyst", "epidermal inclusion cyst", "pilar cyst", "trichilemmal cyst", "wen", "milia", "skin lump", "subcutaneous lump", "soft tissue lump", "liposarcoma", "soft tissue sarcoma", "lump increasing in size", "infected sebaceous cyst", "punctum"],
related: ["lymphnode-adult", "ssti-adult", "ssti-child", "bone-tumours", "breast-cancer-adult", "cancer-warning-adult", "thyroid-adult", "hernia-adult", "rash-approach", "achilles-ganglion", "wounds"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most skin and subcutaneous lumps are lipomas or cysts and are harmless. The task is to spot the rare lump that is a sarcoma or another cancer — mainly by asking whether it is growing ${r(1)} ${r(3)}.</p>
<div class="glance">
<div><h4>Lipoma</h4><p>Soft, rubbery, mobile, normal skin over it; trunk, neck, upper limbs ${r(1)}.</p></div>
<div><h4>Epidermoid cyst</h4><p>Domed, mobile, central punctum, cheesy smelly contents ${r(2)}.</p></div>
<div><h4>Worry if</h4><p>Unexplained lump increasing in size → urgent ultrasound (NICE) ${r(3)}.</p></div>
<div><h4>Treat</h4><p>Reassure; excise if bothersome — whole cyst wall to stop recurrence ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No lipoma or cyst section in the STG 2024. Excision under local anaesthetic (lignocaine 2%, NEML) is a district-hospital procedure; send excised tissue for histology when the lump was atypical ${LB.loc()}. Ultrasound is available at most district hospitals; refer growing, deep or hard lumps to a general surgeon at a referral hospital ${LB.loc()} ${r(4)}.</p>`)}
` },

{ id: "overview", title: "Common lumps", html: `
${tbl(["Lump", "Features"], [
["Lipoma", "Soft, lobulated, mobile, painless (angiolipoma tender); single or multiple (familial) " + r(1)],
["Epidermoid (epidermal inclusion) cyst", "Commonest cyst; punctum; white cheesy malodorous keratin; can rupture and look like an abscess " + r(2)],
["Pilar (trichilemmal) cyst", "~80% on scalp; smooth, firm; runs in families " + r(2)],
["Milia", "Tiny white keratin cysts on face (common in newborns) " + r(2)],
["Ganglion", "Firm cyst near wrist/finger joints; transilluminates " + P("achilles-ganglion", "Ganglion")],
["Lymph node", "Neck, axilla, groin; may be infection, TB, lymphoma " + P("lymphnode-adult", "Lymph nodes")],
["Hernia", "Groin/umbilicus, cough impulse, reducible " + P("hernia-adult", "Hernia")],
["Soft-tissue sarcoma", "Growing, often painless, deep or large " + r(3) + " " + LB.exp("SIZE/DEPTH CRITERIA NOT IN SOURCES")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Where lumps come from", [F.s("Fat cells → lipoma (benign; malignant change exceedingly rare)"), F.a, F.s("Epidermis trapped under skin → keratin-filled epidermoid cyst"), F.a, F.s("Hair follicle sheath → pilar cyst"), F.a, F.e("Liposarcoma/sarcoma arise de novo — not from lipomas")])} <p>${r(1)} ${r(2)} ${LB.exp("'DE NOVO' NOT STATED IN SOURCE")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["When to image", "NICE: urgent US for an unexplained lump increasing in size (adults); very urgent for children/young people with a growing lump " + r(3) + ". Merck: biopsy/excise a rapidly growing lipoma " + r(1)],
["Inflamed cyst", "Merck: incise and drain if ruptured; intralesional triamcinolone if not infected; doxycycline as anti-inflammatory adjunct " + r(2)],
["Routine histology of every lipoma", "Practice varies " + LB.exp("NOT IN SOURCE")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Ask: how long, growing?, pain, change after injury, other lumps, family history ${r(1)} ${r(3)}.</li>
<li>Examine: site, size (measure), consistency, mobility, attachment to skin (cyst) or deep tissues, punctum, transillumination, regional nodes ${r(1)} ${r(2)}.</li>
<li>Inflamed epidermoid cyst: rapid painful swelling, red — like an abscess ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 45-year-old woman has a soft, painless, 4 cm mobile lump on her upper back for 5 years, unchanged; skin normal. → Lipoma: reassure, measure and record; excise only if bothersome. If it starts growing, ultrasound ${r(1)} ${r(3)}.</p>
` },

{ id: "ddx", title: "Red flags — think beyond lipoma/cyst", html: `
${tbl(["Feature", "Action"], [
["Lump increasing in size (adult)", "Urgent ultrasound; refer if suggestive of sarcoma or uncertain " + r(3)],
["Child/young person with an unexplained growing lump", "Very urgent ultrasound; very urgent referral (48 h) if suggestive " + r(3)],
["Hard, fixed, deep to muscle, &gt;5 cm, painful growth", "Ultrasound/MRI, specialist before any biopsy " + LB.exp("NOT IN SOURCES")],
["Lump + weight loss, night sweats, nodes", P("cancer-warning-adult", "Cancer warning signs") + ", " + P("leukaemia-lymphoma", "Lymphoma")],
["Breast, thyroid or testis lump", P("breast-cancer-adult", "Breast") + ", " + P("thyroid-adult", "Thyroid") + " pages"]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Typical lipoma or cyst: diagnosis is clinical — no test needed ${r(1)} ${r(2)}.</li>
<li>Growing or atypical lump: ultrasound first ${r(3)}; MRI and core biopsy at a sarcoma/surgical centre if suspicious ${LB.exp("NOT IN SOURCE")}.</li>
<li>Do not "shell out" a suspicious deep lump without imaging — an unplanned excision of a sarcoma harms outcome ${LB.exp("NOT IN SOURCE")}.</li>
<li>Send excised atypical tissue for histology ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
` },

{ id: "staging", title: "Lump triage", html: `<div class="calc" data-calc="lumpcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Lipoma ${r(1)}</h3>
<ul><li>Usually no treatment. Complete surgical excision if symptomatic or bothersome — curative, low recurrence.</li></ul>
<h3>Epidermoid / pilar cyst ${r(2)}</h3>
<ul>
<li>Excise bothersome cysts (tender, conspicuous, disfiguring) with the whole wall to prevent recurrence.</li>
<li>Ruptured/inflamed: incise and drain (will recur unless the wall is later removed); intralesional triamcinolone acetonide if inflamed without infection; ${dr("doxycycline")} sometimes as anti-inflammatory adjunct.</li>
<li>True infection with cellulitis: drainage ± antibiotics (e.g. ${dr("cloxacillin")}) ${LB.exp("NOT IN SOURCE")}; plan excision once settled ${P("ssti-adult", "SSTI")}.</li>
<li>Milia: nick with a #11 blade and express with a comedone extractor.</li>
</ul>
<h3>Suspected sarcoma ${r(3)}</h3>
<ul><li>Urgent ultrasound → suspected-cancer referral if suggestive or uncertain; no incisional biopsy at the first facility ${LB.exp("NOT IN SOURCE")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025 " + r(4)], [
["Lignocaine", "Local anaesthetic for excision", "Lignocaine 2% ± adrenaline listed"],
["Triamcinolone acetonide", "Intralesional for inflamed, non-infected cyst " + r(2) + "; dose " + LB.exp("NOT IN SOURCE"), "40 mg/mL listed (DH with surgeon)"],
[dr("doxycycline"), "Anti-inflammatory adjunct for inflamed cysts " + r(2), "Listed"],
[dr("cloxacillin"), "If secondary cellulitis " + LB.exp("NOT IN SOURCE"), "Listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children and young people:</b> unexplained lump increasing in size → very urgent ultrasound (NICE) ${r(3)}; newborn milia resolve ${r(2)} ${LB.exp("RESOLUTION NOT IN SOURCE")}; midline neck/scalp lumps may connect deeper (dermoid) — image first ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>Multiple lipomas:</b> may be familial or part of a syndrome ${r(1)}.</li>
<li><b>Pregnancy:</b> defer elective excision ${LB.exp("NOT IN SOURCE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["'Lipoma' on the thigh, 8 cm, grew over 6 months", "Do not excise locally — ultrasound/MRI and sarcoma referral " + r(3) + " " + LB.exp("SIZE NOT IN SOURCE")],
["Sebaceous cyst keeps flaring", "Excise the whole cyst when quiet " + r(2)],
["Patient wants a cosmetic lipoma removed at a BHU", "Refer to district hospital for excision under local anaesthetic " + LB.loc()]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Cyst rupture/inflammation, infection, recurrence if wall left; scarring/keloid after excision; missed sarcoma ${r(1)} ${r(2)} ${r(3)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Untreated lipoma/cyst: return if it grows, hardens or becomes painful ${r(1)} ${r(3)}.</li><li>Check histology results after excision ${LB.exp("NOT IN SOURCE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Skin or subcutaneous lump", [F.d("Growing (any age), hard, fixed or deep?"), F.a, F.b([["Yes", F.s("Urgent ultrasound → sarcoma pathway if suggestive/uncertain")], ["No", F.s("Clinical diagnosis: lipoma / cyst")]]), F.a, F.d("Bothersome or inflamed?"), F.a, F.b([["Yes", F.s("Excise (whole cyst wall); drain if ruptured")], ["No", F.s("Reassure, measure, safety-net")]]), F.a, F.e("Histology if atypical")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Excising a 'lipoma' that is growing", "Unplanned sarcoma excision", "Ultrasound first " + r(3)],
["Draining a cyst and calling it cured", "Recurs", "Remove the whole wall later " + r(2)],
["Antibiotics for every red cyst", "Most are sterile inflammation", "Drain; steroid if not infected " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Feature that distinguishes an epidermoid cyst from a lipoma?", "Central punctum and attachment to skin; cheesy keratin contents.")}
${qa("Intern/MO", "NICE action for an adult with an unexplained lump increasing in size?", "Consider urgent direct-access ultrasound to assess for soft-tissue sarcoma.")}
${qa("Registrar", "Why do cysts recur after incision and drainage?", "The epithelial wall is left behind.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Lipomas. Last updated May 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/lipomas" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Cutaneous cysts. Last updated Aug 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/cutaneous-cysts" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">NICE NG12. Suspected cancer: recognition and referral, §1.11 Sarcomas (2015). <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck lipomas, cutaneous cysts", "<span class='pass'>Read</span>", "2025–2026"], ["NICE NG12 sarcoma", "<span class='pass'>Read</span>", "§1.11.4–1.11.6"], ["Bhutan STG", "<span class='unv'>No section</span>", "NEML checked"], ["Sarcoma size/depth criteria, steroid dose", "<span class='unv'>Not in source</span>", "Marked"]], "qc")}` }
]
});
})();
