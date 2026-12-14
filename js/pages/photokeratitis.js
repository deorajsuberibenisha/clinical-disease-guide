/* Photokeratitis (ultraviolet keratitis: snow blindness, welder's flash) — NEW (batch N-103, 14 Dec 2026).
   Related: redeye-adult, eye-injury, altitude-adult, hypothermia-frostbite, dry-eye, pterygium, cataract, occupational-health.
   Sources read: Bhutan STG 2024 — no photokeratitis section (searched 'snow', 'UV', 'welding'); eye chapter covers red eye and injuries.
   Merck Manual Professional, Superficial punctate keratitis (UV keratitis section: UVB < 300 nm burns cornea; welding arc — even a brief
   glance; sun lamps, sunlight reflected off snow at altitude; symptoms 8–12 h after exposure lasting 24–48 h; UV rises 4–6% per 1,000 ft,
   snow reflects 85% of UVB; cornea regenerates in 24–48 h; antibiotic ointment every 8 h, short-acting cycloplegic, paracetamol;
   recheck in 24 h). Marked: no take-home anaesthetic drops, patching, contact lens advice, Bhutan context (expert/local). No image used. */
registerPage({
id: "photokeratitis",
title: "Photokeratitis (snow blindness and welder's flash)",
subtitle: "A sunburn of the cornea from ultraviolet light — reflected off snow at altitude, from welding arcs, or from UV lamps. Hours after exposure, both eyes become intensely painful, watery, red and light-sensitive. It heals in one to two days with simple treatment, and is prevented by UV-blocking sunglasses and welding masks.",
age: "Adolescents and adults (herders, trekkers, welders)", specs: ["eye", "emerg"],
keywords: ["photokeratitis", "snow blindness", "welder's flash", "arc eye", "ultraviolet keratitis", "UV keratitis", "flash burn", "superficial punctate keratitis", "painful eyes after welding", "snow glare", "high altitude eye", "sun lamp", "UV-C lamp"],
related: ["redeye-adult", "eye-injury", "altitude-adult", "hypothermia-frostbite", "dry-eye", "pterygium", "cataract", "occupational-health"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe gritty pain, watering and light sensitivity in <b>both eyes 8–12 hours</b> after snow glare, welding or a UV lamp; fluorescein shows fine punctate staining (Merck).${r(1)} Treat with antibiotic ointment, a cycloplegic drop and oral analgesia; it heals in 24–48 h — recheck at 24 h (Merck).${r(1)} <b>Never send home anaesthetic drops</b> ${LB.exp()}.</p>
<div class="glance">
<div><h4>Onset</h4><p>8–12 h after exposure.</p></div>
<div><h4>Eyes</h4><p>Usually both.</p></div>
<div><h4>Sign</h4><p>Punctate fluorescein staining.</p></div>
<div><h4>Heals</h4><p>24–48 h.</p></div>
<div><h4>Avoid</h4><p>Take-home anaesthetic.</p></div>
<div><h4>Prevent</h4><p>UV sunglasses, masks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers photokeratitis ${r(2)}. Yak herders, trekkers, soldiers at high passes and people crossing snow in spring are exposed; UV rises with altitude and snow reflects most UVB (Merck) ${r(1)}. Welders in workshops and construction sites often work without masks ${LB.loc()}. ${dr("chloramphenicol_eye")} and tetracycline eye ointment are on the NEML ${r(3)}. Long-term UV also causes pterygium and cataract — advise sunglasses (see pterygium, cataract).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Source", "Setting (Merck)"], [
["Sunlight reflected from snow/ice", "High altitude, spring snow, glaciers ('snow blindness')"],
["Welding arc", "Even a brief unprotected glance ('arc eye', 'welder's flash')"],
["Sun lamps, tanning beds", "Cosmetic use"],
["UV germicidal lamps", "Hospitals, labs " + LB.exp()],
["High-voltage sparks", "Electrical work"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("UV keratitis (Merck)", [F.e("UVB < 300 nm absorbed by corneal epithelium"), F.a, F.e("Delayed epithelial cell death (8–12 h)"), F.a, F.e("Punctate erosions → pain, spasm, watering"), F.a, F.e("Epithelium regenerates in 24–48 h")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Other practice", "This guide"], [
["Eye patch", "Not mentioned", "Patching once common", "Not needed " + LB.exp()],
["Topical anaesthetic", "For examination", "Sometimes given to take home", "Examination only " + LB.exp()],
["Ointment", "Bacitracin/erythromycin every 8 h", "Chloramphenicol", "Chloramphenicol or tetracycline ointment (NEML)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Pain, foreign-body sensation, tearing, photophobia, blepharospasm, blurred vision — starting 8–12 h after exposure, often at night (Merck) ${r(1)}.</li>
<li>Red eyes, lid swelling; vision improves with an anaesthetic drop.</li>
<li>Fluorescein with blue light: diffuse fine punctate staining in the open-eye zone.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Corneal foreign body / abrasion", "One eye, grinding/hammering, visible particle (see eye-injury)"],
["Chemical injury", "Splash history — irrigate first"],
["Viral conjunctivitis", "Discharge, contact, no exposure"],
["Acute angle-closure glaucoma", "One eye, halo, fixed mid-dilated pupil, headache"],
["Bacterial keratitis/ulcer", "Contact lens, white infiltrate"],
["Uveitis", "Photophobia, ciliary flush, no staining"]])}
` },

{ id: "invest", title: "Examination", html: `
<ul>
<li>Visual acuity (after anaesthetic drop if needed).</li>
<li>Fluorescein staining with blue light; evert lids for foreign body.</li>
<li>Pupils and pressure if one-sided or atypical.</li>
</ul>
` },

{ id: "staging", title: "UV keratitis tool", html: `
<p>Choose the exposure and tick findings: the tool confirms the pattern, warns about other diagnoses and gives treatment (Merck).</p>
<div class="calc" data-calc="uvkplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Antibiotic eye ointment: ${dr("chloramphenicol_eye")} or tetracycline 1% eye ointment three times daily for 3–5 days ${r(1)}.</li>
<li>Cycloplegic drop for spasm pain (e.g. cyclopentolate 1%) (Merck).</li>
<li>Oral ${dr("paracetamol")} and/or ${dr("ibuprofen")}; cold compresses; rest with eyes closed in a dark room.</li>
<li>No take-home topical anaesthetic ${LB.exp()}.</li>
<li>Recheck in 24 h; refer if vision not improving or staining persists after 48 h (Merck; referral threshold expert).</li>
<li>Prevention: sunglasses or goggles blocking UV with side shields on snow and at altitude; welding mask; UV lamp shielding.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("chloramphenicol_eye"), "Ointment 3 times daily, 3–5 days", "NEML"],
["Tetracycline 1% eye ointment", "3 times daily", "NEML"],
["Cyclopentolate 1%", "1 drop, may repeat", "Blurs near vision for a day"],
[dr("paracetamol"), "1 g every 6 h", "Merck: 500 mg every 4 h for 24 h"],
[dr("ibuprofen"), "400 mg every 8 h", "With food"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Herders, trekkers, mountaineers", "Repeated snow blindness; also pterygium and cataract"],
["Welders and helpers", "Bystanders also affected"],
["Children", "Rare; consider non-accidental chemical exposure if atypical " + LB.exp()],
["Contact lens wearers", "Remove lenses; higher infection risk"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Herder from a high pass, both eyes agonising at night", "Snow blindness — ointment, cycloplegic, analgesia, dark room"],
["Welder's helper, both eyes watering, no foreign body", "Arc eye — same treatment; masks for all"],
["One eye painful after grinding", "Look for metal foreign body/rust ring"],
["Patient requests anaesthetic drops to take home", "Explain corneal damage risk; oral analgesia instead"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Secondary bacterial keratitis", LB.exp()],
["Corneal damage from anaesthetic misuse", LB.exp()],
["Long-term UV: pterygium, cataract", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Recheck in 24 h (Merck).</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Both eyes painful after snow/welding", [F.s("Acuity; fluorescein"), F.a, F.d("Diffuse punctate staining, no foreign body?"), F.a, F.b([["Yes", F.e("Ointment + cycloplegic + analgesia; review 24 h")], ["No", F.e("Look for foreign body, ulcer, glaucoma")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Giving anaesthetic drops home", "Corneal melt", "Oral analgesia"],
["Missing a metal foreign body", "Rust ring, infection", "Evert lids"],
["No prevention advice", "Recurrence", "UV glasses/masks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When do symptoms start after UV exposure?", "About 8–12 hours later; they last 24–48 hours (Merck).")}
${qa("Student", "Typical fluorescein finding?", "Fine punctate staining in both eyes.")}
${qa("Intern/MO", "Treatment?", "Antibiotic ointment, short-acting cycloplegic, oral analgesia; recheck in 24 h (Merck).")}
${qa("Specialist", "Why is snow blindness worse at altitude?", "UV rises 4–6% per 1,000 ft and snow reflects about 85% of UVB (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Superficial punctate keratitis (ultraviolet keratitis). <a href="https://www.merckmanuals.com/professional/eye-disorders/corneal-disorders/superficial-punctate-keratitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no photokeratitis section).</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "No section; ointments listed"],
["Merck UV keratitis", "<span class='pass'>Read directly</span>", "Timing, treatment, altitude"],
["Anaesthetic, patching, referral thresholds, Bhutan context", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "uvkplan"]], "qc")}` }
]
});
