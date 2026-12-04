/* Trachoma — all ages. NEW page (batch N-12b, 4 Dec 2026, session f75a768b).
   Sources read directly: WHO fact sheet — Trachoma (updated 2 Dec 2026, read 4 Dec 2026: Chlamydia trachomatis; public health problem in at least
   part of 28 countries; ~1.9 million blind or visually impaired; 92 million at risk (March 2026 data); spread by hands, clothes, bedding, flies;
   active disease in preschool children up to 90% in endemic areas; repeated infection → conjunctival scarring → trichiasis → corneal opacity,
   typical onset of impairment age 30–40; women blinded up to 4× more; risk factors poor hygiene, crowding, poor water and sanitation; SAFE strategy
   (Surgery, Antibiotics — azithromycin MDA donated via ITI, Facial cleanliness, Environmental improvement); 35 countries validated as eliminated as
   of 2 Dec 2026, including India, Nepal, Myanmar, China, Lao PDR, Pakistan — Bhutan NOT in that list; its current status was not found in the
   sources read). NEML 2025 §20 and anti-infectives (tetracycline 1% eye ointment; azithromycin only 500 mg IV — no oral) — from N-12 notes.
   WHO simplified grading (TF, TI, TS, TT, CO) and individual-treatment doses are standard WHO practice not re-read today — marked.
   Covers remaining-list item 'Trachoma'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "trachoma",
title: "Trachoma",
subtitle: "Repeated chlamydial eye infection in children, spread in crowded homes with little water, scars the eyelid until the lashes turn in and blind adults years later: recognise it, treat with azithromycin or tetracycline ointment, refer in-turned lashes for surgery, and promote face washing and latrines",
age: "All ages", specs: ["eye", "id", "ph", "paeds"],
keywords: ["trachoma", "Chlamydia trachomatis eye", "follicular conjunctivitis", "trichiasis", "entropion", "TF", "TT", "SAFE strategy", "azithromycin mass drug administration", "tetracycline eye ointment", "corneal opacity blindness", "face washing", "infectious blindness"],
related: ["redeye-child", "redeye-adult", "vitamin-a-eye", "cataract", "eyelid-disorders", "sti-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Trachoma is the world's leading <b>infectious cause of blindness</b>. Children carry the active infection; adults, especially women, go blind decades later from scarring and in-turned lashes ${r(1)}.</p>
<div class="glance">
<div><h4>Children</h4><p>Chronic red sticky eyes with follicles (white dots) on the upper eyelid lining ${r(1)} ${LB.exp("GRADING STANDARD")}.</p></div>
<div><h4>Adults</h4><p>Painful eyes, lashes rubbing the eye (trichiasis), white scarred cornea ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Azithromycin single oral dose (or tetracycline 1% eye ointment); refer trichiasis for surgery ${r(1)} ${LB.exp("DOSES STANDARD")}.</p></div>
<div><h4>Prevent</h4><p>SAFE: Surgery, Antibiotics, Facial cleanliness, Environmental improvement (water, latrines) ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>As of 2 December 2026 WHO lists 35 countries validated as having eliminated trachoma as a public-health problem — including India, Nepal and Myanmar — but <b>not Bhutan</b>; Bhutan's current status was not found in the sources read, so check with the national eye programme ${r(1)} ${LB.loc()}. Tetracycline 1% eye ointment is on the NEML; <b>oral azithromycin is not</b> (only 500 mg IV) ${r(2)}. Report suspected cases.</p>`)}
` },

{ id: "overview", title: "WHO simplified grading", html: `
${tbl(["Sign", "Meaning"], [
["TF — follicular", "≥5 follicles (≥0.5 mm) on the central upper tarsal conjunctiva — active " + LB.exp("WHO SIMPLIFIED GRADING — STANDARD")],
["TI — intense", "Thickening obscuring more than half the deep tarsal vessels — active " + LB.exp("STANDARD")],
["TS — scarring", "White lines/bands on the tarsal conjunctiva " + LB.exp("STANDARD")],
["TT — trichiasis", "At least one lash rubs the eyeball (or evidence of removal) " + LB.exp("STANDARD")],
["CO — corneal opacity", "Opacity over the pupil blurring part of the pupil margin " + LB.exp("STANDARD")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Trachoma", [F.s("C. trachomatis in children's eye/nose discharge; spread by hands, cloth, flies"), F.a, F.s("Repeated infections → chronic inflammation"), F.a, F.s("Conjunctival scarring → lid turns in (entropion), lashes rub (trichiasis)"), F.a, F.e("Corneal scarring, blindness (often age 30–40)")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "WHO", "Local reality", "This guide"], [
["Antibiotic", "Azithromycin (MDA in endemic districts)", "Oral azithromycin not on NEML", "Azithromycin if obtainable; tetracycline ointment otherwise " + r(1) + " " + r(2)],
["Status", "35 countries validated", "Bhutan not listed", "Report and refer cases " + r(1) + " " + LB.loc()]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Children: chronic conjunctivitis — redness, discharge, flies on the face, follicles on everting the upper lid ${r(1)} ${LB.exp("STANDARD")}.</li>
<li>Adults: gritty painful eyes, photophobia, in-turned lashes, plucking lashes, corneal haze ${r(1)}.</li>
<li>Clustering in families; women more affected ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 48-year-old woman from a remote village has had painful watery eyes for years and pulls out her eyelashes; several lashes touch the cornea, which is hazy. Her grandchildren have sticky eyes. <b>Trachomatous trichiasis</b>: refer for lid surgery; treat the children; teach face washing ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Bacterial/viral conjunctivitis", "Acute, no scarring " + P("redeye-child", "Red eye (child)")],
["Allergic conjunctivitis", "Itch, papillae, seasonal " + P("redeye-adult", "Red eye")],
["Adult inclusion conjunctivitis", "Genital chlamydia, sexually active " + P("sti-adult", "STI")],
["Vitamin A deficiency", "Night blindness, Bitot spots " + P("vitamin-a-eye", "Vitamin A eye")],
["Other trichiasis/entropion", "Age, burns, Stevens–Johnson " + P("eyelid-disorders", "Eyelid disorders")]
])}
` },

{ id: "invest", title: "Investigations", html: `<ul><li>Diagnosis is clinical: evert the upper lid and grade ${LB.exp("STANDARD")}.</li><li>Population surveys (TF in 1–9-year-olds, TT in adults) guide mass treatment ${LB.exp("STANDARD")}.</li><li>PCR for chlamydia is used in programmes, not routinely ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "staging", title: "Trachoma helper", html: `<div class="calc" data-calc="trachomagrade"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Active trachoma (TF/TI)</b>: azithromycin single oral dose 20 mg/kg (max 1 g), or tetracycline 1% eye ointment twice daily for 6 weeks ${LB.exp("DOSES STANDARD")} ${r(2)}; treat the whole household ${LB.exp("STANDARD")}.</li>
<li><b>Trichiasis (TT)</b>: refer for eyelid surgery; epilation only as a temporary measure if surgery is refused ${r(1)} ${LB.exp("EPILATION STANDARD")}.</li>
<li><b>Corneal opacity</b>: ophthalmology; low-vision support ${LB.exp("STANDARD")}.</li>
<li><b>F and E</b>: daily face washing with soap and water, latrines, fly control, clean water access ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Azithromycin (oral)", "20 mg/kg single dose, max 1 g " + LB.exp("STANDARD"), "Not listed orally (500 mg IV only) " + r(2)],
["Tetracycline 1% eye ointment", "Twice daily for 6 weeks " + LB.exp("STANDARD"), "Listed " + r(2)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Pregnancy and infants:</b> azithromycin preferred over tetracycline ${LB.exp("STANDARD")}.</li><li><b>Women:</b> highest blindness risk — prioritise for trichiasis surgery ${r(1)}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Many children in one village with sticky eyes and follicles", "Inform the district/national programme; treat; survey " + LB.loc()],
["Patient refuses lid surgery", "Epilation and counselling; offer surgery again"],
["No azithromycin", "Tetracycline ointment for 6 weeks " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Entropion, trichiasis, corneal ulcer and opacity, blindness ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Recheck trichiasis after surgery for recurrence ${LB.exp("STANDARD")}.</li><li>Community: hygiene and water/sanitation follow-through ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Chronic red eyes in a child / in-turned lashes in an adult", [F.s("Evert lid; grade TF/TI/TS/TT/CO"), F.a, F.b([["TF/TI", F.s("Azithromycin or tetracycline ointment; treat household")], ["TT", F.e("Refer for lid surgery")]]), F.a, F.s("Face washing, water, latrines; notify programme")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not everting the upper lid", "Follicles missed", "Evert in chronic conjunctivitis"],
["Treating one child only", "Reinfection from household", "Treat contacts"],
["Ignoring lash-plucking adults", "Corneal blindness", "Ask and look for trichiasis"]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "What does SAFE stand for?", "Surgery, Antibiotics, Facial cleanliness, Environmental improvement.")}
${qa("Intern/MO", "Who carries active trachoma?", "Mainly preschool children.")}
${qa("Registrar", "Why are women blinded more often?", "Closer contact with infected children and more frequent reinfection.")}
${qa("Specialist", "Which grade needs surgery?", "Trachomatous trichiasis (TT).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">World Health Organization. Trachoma — fact sheet (updated 2 December 2026). <a href="https://www.who.int/news-room/fact-sheets/detail/trachoma" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["WHO trachoma fact sheet", "<span class='pass'>Read</span>", "4 Dec 2026"], ["Bhutan elimination status", "<span class='unv'>Not confirmed</span>", "Not in WHO validated list"], ["Grading, doses", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
