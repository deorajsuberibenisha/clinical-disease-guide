/* Eye pain: an approach — NEW (batch N-128, 16 Dec 2026).
   Related: redeye-adult, glaucoma, uveitis, scleritis, orbital-cellulitis, optic-neuritis, eye-injury, anisocoria.
   Sources read: Merck Manual Professional, Eye pain (causes corneal, other ocular, referred; red eye suggests ocular cause; ciliary flush →
   intraocular inflammation; deep aching → glaucoma, uveitis, scleritis, endophthalmitis, orbital cellulitis, pseudotumour; fever → infection;
   red flags — vomiting, halos, corneal oedema, systemic infection, decreased acuity, proptosis, impaired eye movement; topical anaesthetic
   relieves corneal pain; consensual photophobia → cornea or uveitis; slit lamp, fluorescein, tonometry; lid eversion for foreign body; CT/MRI
   for orbital disease; hygiene for epidemic keratoconjunctivitis). Marked: drug choices, contact-lens and shingles advice (expert). No image used. */
registerPage({
id: "eye-pain-approach",
title: "Eye pain (approach)",
subtitle: "A scratchy, gritty eye is usually a surface problem — abrasion, foreign body or conjunctivitis. A deep aching or throbbing eye, reduced vision, halos with vomiting, a bulging eye or fever point to glaucoma, uveitis, scleritis or orbital infection, which can blind within hours.",
age: "All ages", specs: ["eye", "emerg"],
keywords: ["eye pain", "painful eye", "ocular pain", "orbital pain", "photophobia", "acute glaucoma pain", "foreign body sensation eye"],
related: ["redeye-adult", "glaucoma", "uveitis", "scleritis", "orbital-cellulitis", "optic-neuritis", "eye-injury", "anisocoria"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Red flags: vomiting/halos/corneal oedema, fever, <b>reduced vision</b>, proptosis, limited eye movements (Merck).${r(1)} Anaesthetic drops relieve corneal pain; consensual photophobia → cornea or uveitis; deep aching → glaucoma, uveitis, scleritis, orbital cellulitis (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Check</h4><p>Acuity first.</p></div>
<div><h4>Gritty</h4><p>Cornea.</p></div>
<div><h4>Deep</h4><p>Danger.</p></div>
<div><h4>Halos</h4><p>Glaucoma.</p></div>
<div><h4>Proptosis</h4><p>Orbit.</p></div>
<div><h4>Never</h4><p>Home anaesthetic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ophthalmologists are at JDWNRH and regional referral hospitals; district hospitals have ophthalmic technicians ${LB.loc()}. Welding flash, chilli and plant injuries, and snow blindness at altitude are common causes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (Merck)", html: `${tbl(["Group", "Examples"], [["Corneal", "Abrasion, foreign body, ulcer, keratitis, UV injury"],["Other ocular", "Glaucoma, uveitis, scleritis, endophthalmitis"],["Orbital", "Cellulitis, pseudotumour"],["Referred", "Sinusitis, migraine, cluster headache"]])}` },

{ id: "patho", title: "Ciliary spasm", html: `<p>Corneal and anterior chamber disease cause pain via ciliary spasm; light worsens it (Merck).</p>` },

{ id: "conflicts", title: "Note", html: `<p>Without slit lamp, fluorescein with Wood light and magnification works (Merck).</p>` },

{ id: "presentation", title: "Examination (Merck)", html: `<ul><li>Acuity, lids (evert), conjunctiva, cornea (fluorescein), pupil, pressure, eye movements, proptosis.</li></ul>` },

{ id: "ddx", title: "Red flags (Merck)", html: `${tbl(["Flag", "Think"], [["Halos, vomiting, hazy cornea", "Angle-closure glaucoma"],["Reduced vision", "Serious ocular disease"],["Proptosis, ophthalmoplegia, fever", "Orbital cellulitis"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [["Fluorescein", "Corneal"],["Tonometry", "Glaucoma"],["CT/MRI orbit", "Orbital disease (Merck)"]])}` },

{ id: "staging", title: "Eye pain tool", html: `
<p>Choose pain type and tick findings: the tool flags dangerous causes (Merck).</p>
<div class="calc" data-calc="eyepainwork"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Abrasion: ${dr("chloramphenicol_eye")} ${LB.exp()}.</li><li>Glaucoma: ${dr("acetazolamide")}, ${dr("timolol")}, ${dr("pilocarpine")} and urgent referral ${LB.exp()}.</li><li>Orbital cellulitis: IV antibiotics (see orbital-cellulitis).</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("chloramphenicol_eye"), "Abrasion"],[dr("acetazolamide"), "Glaucoma"],["Topical anaesthetic", "Diagnostic only " + LB.exp()]])}` },

{ id: "populations", title: "Contact lens wearers", html: `<p>Red painful eye = corneal ulcer until proven otherwise ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Welder, both eyes painful next morning", "UV keratitis — analgesia, lubricant"],["Older woman, halos, vomiting", "Angle closure"],["Child, swollen lid, fever, painful movements", "Orbital cellulitis"]])}` },

{ id: "complications", title: "Complications", html: `<p>Blindness from delayed glaucoma, ulcer, endophthalmitis ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Abrasions: review at 24–48 h if not healing ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Eye pain", [F.s("Acuity, red flags"), F.a, F.b([["Surface", F.e("Fluorescein")], ["Deep", F.e("Pressure, uveitis, orbit")], ["Normal eye", F.e("Referred")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroid drops without slit lamp", "Herpes, ulcer worsen", "Refer"],["Calling glaucoma 'migraine'", "Blindness", "Check eye"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Anaesthetic drops relieve pain — what source?", "Cornea (Merck).")}
${qa("Intern/MO", "Halos + vomiting?", "Angle-closure glaucoma.")}
${qa("Specialist", "Consensual photophobia?", "Cornea or uveitis (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Eye pain. <a href="https://www.merckmanuals.com/professional/eye-disorders/symptoms-of-ophthalmologic-disorders/eye-pain" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "Core"],["Drug details", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "eyepainwork"]], "qc")}` }
]
});
