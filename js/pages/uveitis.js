/* Uveitis (iritis) — adults and children. NEW page (batch N-12b, 4 Dec 2026, session f75a768b).
   Sources read directly (see _work/research/n12/notes.md): Merck Manual Professional — Overview of uveitis (May 2024, updated Jan 2025: SUN
   anatomical classes; causes by site; drug causes; ciliary flush, keratic precipitates, cells/flare, posterior synechiae, hypopyon; complications
   cataract, cystoid macular oedema (commonest cause of vision loss), glaucoma, RD, band keratopathy, hypotony; DDx acute angle-closure (IOP high,
   hazy cornea, shallow AC) vs uveitis (IOP often low); masqueraders retinoblastoma/leukaemia in the young, lymphoma in the old; ophthalmologist
   treatment: prednisolone acetate 1% up to hourly while awake, homatropine 2–5% or cyclopentolate 0.5–1% 2–4×/day, prednisone 1 mg/kg/day for
   severe disease, methotrexate 15–25 mg weekly, mycophenolate, adalimumab, infliximab); Kelly E, et al. Uveitis in children. BJGP 2023;73:475–7,
   PMC10544533 (incidence ≥1/100,000, peaks 2–5 y and adolescence, insidious; JIA screening every 3–4 months; red flags; pen-torch test at 15 cm
   for 2 s — pain especially in the other eye, PPV 80%; no treatment in primary care; methotrexate/mycophenolate then adalimumab; amblyopia risk
   under 8); Bhutan STG §15.6 iritis (refer urgently; all painful red eye or visual loss referred immediately); NEML 2025 §20 (prednisolone acetate
   1% at DH with ophthalmologist, cyclopentolate 1%, homatropine 2%, atropine 1% ointment, timolol, acetazolamide). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "uveitis",
title: "Uveitis (Iritis)",
subtitle: "A painful red eye with light sensitivity and blurred vision, redness around the cornea and a small pupil: refer the same day to an eye specialist — never start steroid drops without a slit-lamp examination",
age: "All ages", specs: ["eye", "rheum", "paeds", "emerg"],
keywords: ["uveitis", "iritis", "anterior uveitis", "iridocyclitis", "posterior uveitis", "panuveitis", "ciliary flush", "photophobia", "hypopyon", "keratic precipitates", "HLA-B27", "ankylosing spondylitis eye", "JIA uveitis", "toxoplasmosis eye", "TB uveitis", "painful red eye"],
related: ["redeye-adult", "redeye-child", "ra-adult", "tb-adult", "hiv-adult", "eye-injury", "cataract", "diabetic-retinopathy"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Uveitis is inflammation inside the eye. Anterior uveitis (iritis) is the commonest form. It threatens sight through cataract, glaucoma and macular swelling, so <b>every painful red eye with reduced vision or photophobia goes to an eye specialist the same day</b> ${r(1)} ${r(3)}.</p>
<div class="glance">
<div><h4>Spot it</h4><p>Pain, photophobia, blurred vision, redness around the cornea (ciliary flush), small or irregular pupil; usually one eye ${r(1)}.</p></div>
<div><h4>Pen-torch test</h4><p>Shine a light in the <b>other</b> eye from 15 cm for 2 s: pain in the affected eye suggests true intraocular inflammation ${r(2)}.</p></div>
<div><h4>Refer</h4><p>Bhutan STG: refer urgently; all painful red eye or vision loss is referred immediately ${r(3)}.</p></div>
<div><h4>Do not</h4><p>Start steroid drops without slit-lamp examination — herpes keratitis and infections worsen ${LB.exp("STANDARD")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Prednisolone acetate 1%, cyclopentolate 1%, homatropine 2% and atropine 1% ointment are on the NEML at hospitals with an ophthalmologist ${r(4)}. Look for <b>TB, syphilis, HIV and toxoplasmosis</b> as causes before systemic steroids ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type (SUN)", "Site", "Common causes"], [
["Anterior (iritis)", "Iris, ciliary body", "Idiopathic, after surgery or trauma, HLA-B27 / spondyloarthritis, JIA, herpes simplex/zoster, CMV, TINU " + r(1)],
["Intermediate", "Vitreous", "MS, sarcoidosis, TB, syphilis " + r(1)],
["Posterior", "Retina, choroid", "Toxoplasmosis, CMV, herpes, sarcoidosis, syphilis, TB " + r(1)],
["Panuveitis", "All", "Sarcoidosis, TB, Vogt–Koyanagi–Harada, syphilis " + r(1)]
])}
<p>Drugs can cause uveitis: sulfonamides, bisphosphonates, rifabutin, cidofovir, anti-VEGF injections, immune-checkpoint inhibitors ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Uveitis", [F.s("Immune or infectious inflammation of iris, ciliary body, choroid"), F.a, F.s("Cells and protein leak into the eye; iris sticks to lens"), F.a, F.e("Cataract, glaucoma, macular oedema, retinal detachment")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Merck / BJGP", "Bhutan STG", "This guide"], [
["Who treats", "Ophthalmologist; not primary care", "Refer urgently", "Same-day referral " + r(1) + " " + r(2) + " " + r(3)],
["Child screening", "JIA children every 3–4 months", "—", "Screen JIA children " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Anterior: pain, photophobia, redness concentrated around the cornea (sparing the lid lining), blurred vision, tearing; keratic precipitates, hypopyon in severe cases ${r(1)} ${r(2)}.</li>
<li>Intermediate/posterior: floaters and blurred vision, often painless and white ${r(1)}.</li>
<li>Children: often <b>painless and silent</b> (JIA) — found on screening or with a squint or poor vision ${r(2)}.</li>
</ul>
${fig({ title: "Anterior uveitis", src: "images/anterior-uveitis.jpg", mod: "Clinical photograph", ctx: "Acute anterior uveitis", loc: "Right eye", find: "Ring of redness around the cornea (ciliary flush) with a small pupil", interp: "Pattern of intraocular inflammation — needs same-day slit-lamp examination", by: "Jonathan Trobe, MD", page: "https://commons.wikimedia.org/wiki/File:Anterior-uveitis.jpg", lic: "CC BY 3.0" })}
<h3>The typical patient</h3>
<p>A 29-year-old man from Paro with long-standing low back stiffness has a painful red left eye for 2 days, cannot bear light, and vision is blurred. Redness is around the cornea, pupil small. <b>Likely HLA-B27-associated anterior uveitis</b>: same-day ophthalmology; ask about back pain, bowel and skin disease ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Acute angle-closure glaucoma", "Very high pressure, hazy cornea, mid-dilated pupil, shallow anterior chamber, vomiting " + r(1)],
["Conjunctivitis", "Discharge, redness of lid lining, normal vision, no photophobia " + P("redeye-adult", "Red eye")],
["Keratitis / corneal ulcer", "Staining defect, contact lens, trauma " + P("eye-injury", "Eye injury")],
["Scleritis", "Severe boring pain, tender globe " + LB.exp("STANDARD")],
["Masqueraders", "Retinoblastoma/leukaemia in children, lymphoma in older adults " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Slit-lamp examination, intraocular pressure, dilated fundus exam (ophthalmologist) ${r(1)}.</li>
<li>Guided by type: HLA-B27, chest X-ray (TB, sarcoid), syphilis serology, HIV, toxoplasma serology, ACE; TB tests before steroids ${r(1)} ${LB.exp("WORK-UP STANDARD")}.</li>
<li>Children: ANA and JIA assessment; FBC, creatinine, liver tests every 3–4 months on systemic treatment ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Red-eye triage helper", html: `<div class="calc" data-calc="uveitisrefer"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Primary care / district</h3>
<ul><li>Recognise and refer the same day; do not start topical steroid without slit lamp; treat pain ${r(2)} ${r(3)}.</li></ul>
<h3>Ophthalmologist ${r(1)}</h3>
<ul>
<li>Anterior: prednisolone acetate 1% drops (up to hourly while awake in severe disease, then tapered) + cycloplegic (cyclopentolate 0.5–1% or homatropine 2–5%) 2–4 times daily to relieve pain and prevent synechiae.</li>
<li>Severe / posterior non-infectious: oral prednisone about 1 mg/kg/day; steroid-sparing methotrexate 15–25 mg weekly, mycophenolate; biologics (adalimumab, infliximab).</li>
<li>Infectious causes: treat the organism (TB, syphilis, toxoplasma, herpes, CMV) before or with steroids.</li>
<li>Raised pressure: timolol or ${dr("acetazolamide")} ${r(4)} ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Prednisolone acetate 1% eye drops", "Anterior uveitis (specialist) " + r(1), "DH with ophthalmologist " + r(4)],
["Cyclopentolate 1% / homatropine 2%", "Cycloplegia, pain, synechiae " + r(1), "Listed " + r(4)],
["Atropine 1% eye ointment", "Long-acting cycloplegia " + LB.exp("STANDARD"), "Listed " + r(4)],
[dr("prednisolone"), "Severe/posterior disease " + r(1), "5 mg, 20 mg"],
[dr("methotrexate"), "Steroid-sparing (child and adult) " + r(1) + " " + r(2), "2.5 mg"],
["Adalimumab", "Refractory " + r(1), "Not listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Children with JIA:</b> eye screening every 3–4 months; amblyopia risk under 8 years ${r(2)} ${P("squint-amblyopia", "Squint & amblyopia")}.</li><li><b>HIV:</b> CMV retinitis, syphilis, toxoplasmosis ${P("hiv-adult", "HIV")}.</li><li><b>Pregnancy:</b> topical treatment preferred; specialist ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["No ophthalmologist today", "Same-day referral by phone; do not start steroid drops blindly " + r(3)],
["Uveitis in a TB contact", "Exclude TB before systemic steroids " + r(1)],
["Child with JIA, white quiet eye", "Still needs screening — silent uveitis " + r(2)],
["Recurrent iritis with back pain", "Rheumatology for spondyloarthritis " + P("ra-adult", "Arthritis")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Cataract, glaucoma, cystoid macular oedema (commonest cause of vision loss), retinal detachment, band keratopathy, hypotony; amblyopia in young children ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Ophthalmology review while tapering steroids; check pressure (steroid response) ${LB.exp("STANDARD")}.</li><li>Teach: return at once with recurrence of pain, light sensitivity or blur ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>See the clinical photograph in Clinical features (ciliary flush).</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Red eye", [F.d("Pain, photophobia, reduced vision, ciliary flush or abnormal pupil?"), F.a, F.b([["Yes", F.e("Same-day ophthalmology; no blind steroid drops")], ["No (discharge, normal vision)", F.s("Conjunctivitis pathway")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it conjunctivitis", "Delayed treatment, synechiae", "Check vision, photophobia, flush"],
["Steroid drops without slit lamp", "Worsens herpes keratitis, fungal ulcer", "Specialist start only"],
["Missing silent childhood uveitis", "Blindness", "Screen JIA children " + r(2)],
["Systemic steroids before excluding TB", "TB spreads", "Screen first " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Where is the redness in anterior uveitis?", "Around the cornea (ciliary flush), sparing the lid lining.")}
${qa("Intern/MO", "What is the pen-torch test?", "Light in the unaffected eye at 15 cm for 2 s causes pain in the affected eye — suggests intraocular inflammation.")}
${qa("Registrar", "Key difference from acute angle-closure?", "Angle-closure has high pressure, hazy cornea and shallow chamber; uveitis pressure is often low.")}
${qa("Specialist", "Commonest cause of vision loss in uveitis?", "Cystoid macular oedema.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Edition. Overview of uveitis (May 2024, updated Jan 2025).</li>
<li id="ref-2">Kelly E, et al. Uveitis in children. Br J Gen Pract 2023;73(735):475–7. doi:10.3399/bjgp23X735225. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10544533/" target="_blank" rel="noopener">PMC10544533</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines, §15.6 Iritis and glaucoma.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025, §20 Ophthalmological preparations.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck uveitis", "<span class='pass'>Read</span>", "N-12 notes"], ["BJGP 2023 child uveitis", "<span class='pass'>Read</span>", "PMC10544533"], ["Bhutan STG + NEML", "<span class='pass'>Read</span>", ""], ["Work-up list", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
