/* Corneal abrasion — NEW (batch N-389, 22 Dec 2026). Related: eye-injury, keratitis, redeye-adult, redeye-child, chemical-eye-injury, photokeratitis, contact-lens-complications, eye-pain-approach, dry-eye, eyelid-disorders. Sources (search summaries): Wipperman & Dorsch, Evaluation and management of corneal abrasions, Am Fam Physician 2013 (no patching, antipseudomonal for lens wearers, NSAIDs, no cycloplegics); MSD Manual Professional, Corneal abrasions and corneal foreign bodies (ciprofloxacin 0.3%, no lens wear until healed); PMC2866569/PMC2379937 (daily review of lens wearers). History, fluorescein exam, lid eversion, red flags, antibiotic choice for non-lens wearers, healing time and recurrent erosion recalled, marked. Calculator: cabrcalc. */
registerPage({
id: "corneal-abrasion",
title: "Corneal abrasion",
subtitle: "AAFP 2013 review and MSD Manual (via search summary): do not patch (no pain benefit, may delay healing); contact lens–related abrasions need antipseudomonal topical antibiotic (e.g. ciprofloxacin 0.3%) and daily review; no lens wear until healed; topical NSAIDs relieve pain and allow earlier return to work; cycloplegics not recommended for uncomplicated abrasions; antibiotic evidence weak, based on consensus. Recalled: history of scratch (fingernail, paper, branch), foreign body sensation, tearing, photophobia; fluorescein stain under blue light shows green defect; evert upper lid for retained foreign body; vertical linear scratches = subtarsal foreign body; check visual acuity first; red flags — penetrating injury (irregular pupil, Seidel positive, hyphaema), chemical injury, infiltrate/ulcer (white opacity), reduced vision, high-velocity injury (hammering — X-ray orbit), welding; topical anaesthetic for exam only, never prescribe; chloramphenicol or erythromycin ointment for non-lens wearers; small abrasions heal in 24–48 h; recurrent erosion syndrome.",
age: "All ages (common in children and workers)", specs: ["eye","emerg"],
keywords: ["corneal abrasion","scratched eye","scratch on the eye","fingernail in eye","eye scratch","corneal scratch","fluorescein stain","foreign body sensation eye","contact lens abrasion","eye injury scratch"],
related: ["eye-injury","keratitis","redeye-adult","redeye-child","chemical-eye-injury","photokeratitis","contact-lens-complications","eye-pain-approach","dry-eye","eyelid-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A painful, watering, light-sensitive eye after a scratch is usually a corneal abrasion: check vision first, stain with fluorescein and look under blue light, evert the upper lid for a hidden foreign body, and exclude penetrating injury, chemical burn and ulcer; then give antibiotic ointment (antipseudomonal drops for contact lens wearers), oral or topical pain relief, no patch, and review if not much better in 24–48 hours.${r(1,2)}</p>
<div class="glance">
<div><h4>First</h4><p>Visual acuity.</p></div>
<div><h4>Stain</h4><p>Fluorescein.</p></div>
<div><h4>Evert</h4><p>Upper lid.</p></div>
<div><h4>Treat</h4><p>Antibiotic ointment.</p></div>
<div><h4>Lens wearer</h4><p>Antipseudomonal.</p></div>
<div><h4>No</h4><p>Patch.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, abrasions from branches, grass and paddy husk during farm work are common; these carry a high risk of fungal keratitis — give antibiotic ointment, review in 24 hours at the BHU or district hospital, and refer the same day to the ophthalmologist (JDWNRH, regional referral hospitals) for any white spot, worsening pain or reduced vision ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>One of the commonest eye presentations in primary and emergency care (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of corneal epithelium exposes dense sensory nerve endings (severe pain, reflex tearing, ciliary spasm); epithelium regenerates from limbal stem cells within 1–3 days; an open epithelium allows bacteria or fungi to invade.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antibiotics for small, clean abrasions in non-lens wearers are recommended by consensus rather than trial evidence.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>History of scratch or something in the eye; sudden pain, foreign body sensation, tearing, photophobia, blurred vision.</li><li>Fluorescein: green epithelial defect under cobalt blue light.</li><li>Multiple vertical linear scratches: retained subtarsal foreign body.</li><li>Clear cornea without white infiltrate; anterior chamber quiet.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Corneal foreign body", "Visible particle, rust ring"],["Penetrating injury", "Irregular pupil, shallow chamber, Seidel positive"],["Bacterial/fungal keratitis", "White infiltrate, worsening pain, lens wear or vegetable trauma"],["Herpes simplex keratitis", "Branching dendrite on staining"],["Photokeratitis", "Bilateral punctate staining after welding/snow"],["Acute angle-closure glaucoma", "Hazy cornea, fixed mid-dilated pupil, headache"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Visual acuity each eye (topical anaesthetic first if needed).</li><li>Fluorescein and blue light; slit lamp if available; evert upper lid.</li><li>Orbital X-ray or CT if high-velocity injury (hammering metal, grinding).</li><li>Seidel test if penetration suspected.</li></ul>
` },

{ id: "staging", title: "Corneal abrasion tool", html: `
<p>Enter findings: the tool flags red flags and suggests treatment.</p>
<div class="calc" data-calc="cabrcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove superficial foreign body (irrigation, cotton bud or needle at slit lamp).${r(1,2)}</li><li>Antibiotic: chloramphenicol or erythromycin ointment four times daily for 3–5 days in non-lens wearers; ${dr("ciprofloxacin")} 0.3% drops/ointment (antipseudomonal) for contact lens wearers.</li><li>Pain: oral ${dr("paracetamol")} or ${dr("ibuprofen")}; topical NSAID drops where available.</li><li>Do not patch; no contact lens until healed and antibiotics finished.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Never send the patient home with topical anaesthetic drops (toxic to epithelium, delay healing, mask ulcer); avoid steroid drops (worsen infection, especially fungal or herpes).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: may need sedation or wrapping to examine; consider non-accidental injury if unexplained.</li><li>Contact lens wearers: daily review until healed.</li><li>Farm/vegetable injury: higher fungal risk — earlier review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Grinding metal, no visible injury", "X-ray orbit for intraocular foreign body"],["White spot at 24-hour review", "Keratitis — same-day ophthalmology, culture"],["Recurrent morning pain months after scratch", "Recurrent erosion — lubricating ointment at night; refer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bacterial or fungal keratitis, corneal ulcer and scar, recurrent corneal erosion syndrome, traumatic iritis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 24–48 hours if large (over a quarter of cornea), central, lens-related, vegetable matter, or not improving; daily for lens wearers.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful eye after scratch", [F.s("Acuity, fluorescein, evert lid"), F.a, F.d("Penetration, chemical, infiltrate or vision loss?"), F.b([["Yes", F.e("Same-day ophthalmology")], ["No", F.e("Antibiotic ointment, analgesia, no patch, review if not better 48 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prescribing topical anaesthetic", "Corneal melt, missed ulcer", "Use only for examination"],["Patching the eye", "No benefit, slower healing", "Do not patch"],["Not everting the lid", "Retained foreign body", "Always evert"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What stain shows an abrasion?", "Fluorescein under blue light.")}
${qa("Intern/MO", "Antibiotic for a contact lens wearer?", "Antipseudomonal, e.g. ciprofloxacin 0.3%.")}
${qa("Specialist", "Vertical linear abrasions suggest?", "Subtarsal foreign body.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Wipperman JL, Dorsch JN. Evaluation and management of corneal abrasions. Am Fam Physician 2013 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2013/0115/p114.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">MSD Manual Professional. Corneal abrasions and corneal foreign bodies (via search summary). <a href="https://www.msdmanuals.com/professional/injuries-poisoning/eye-trauma/corneal-abrasions-and-corneal-foreign-bodies" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["No patching, antipseudomonal, NSAIDs", "<span class='warn'>Search summary</span>", "AAFP/MSD"],["Exam, red flags, ointment choice", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cabrcalc"]], "qc")}
` }
]
});
