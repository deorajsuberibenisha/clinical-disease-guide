/* Glaucoma — primary open-angle (chronic) and acute angle-closure — adults. NEW page (batch N-26, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Overview of glaucoma', 'Primary open-angle glaucoma', 'Angle-closure glaucoma' (all last updated
   Mar 2025: progressive optic neuropathy with relative IOP rise; normal IOP 11–21 mmHg; ocular hypertension → ~1–2%/year develop glaucoma (~10% in 5 y);
   ~one-third have normal-tension glaucoma, commoner in Asians; thinner cornea → higher measured IOP; diagnosis = optic disc damage
   (cupping, rim notching, disc haemorrhage, RNFL loss) ± field defects — history, disc exam, visual fields, tonometry, central corneal thickness, OCT,
   gonioscopy; screening by optic nerve exam + FDT perimetry; POAG risks older age, family history, Black race, thin cornea, hypertension, diabetes,
   myopia; asymptomatic until late; treat by lowering IOP 20–40% (or below level where damage occurred) with prostaglandin analogue (latanoprost,
   tafluprost) or beta-blocker (timolol) or laser trabeculoplasty; filtration surgery; lost vision not recovered; follow-up weeks–months.
   Acute angle closure: severe eye pain, redness, reduced vision, coloured halos, headache, nausea/vomiting; hazy cornea, fixed mid-dilated pupil;
   emergency — timolol 0.5% 1 drop q30 min ×2, pilocarpine 2–4% q15 min ×2, brimonidine 0.2% q15 min ×2, acetazolamide 500 mg (IV if vomiting) then
   250 mg 6-hourly, consider osmotic agent (oral glycerol 1 mL/kg, mannitol); miotics ineffective if IOP >40–50; then laser peripheral iridotomy both eyes
   (80% fellow-eye risk); check anterior chamber depth before mydriatics; mydriasis can precipitate attacks).
   Bhutan STG 2024 §15.7 Glaucoma (acute: blurred vision, severe pain/redness, headache, N/V, halos; stony-hard globe; refer) — read. NEML 2025: timolol
   0.5%, latanoprost 0.005%, pilocarpine 2%, acetazolamide 250 mg (ophthalmologist level) listed; brimonidine, mannitol not checked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "glaucoma",
title: "Glaucoma — Open-Angle and Acute Angle-Closure",
subtitle: "Open-angle glaucoma silently steals side vision — find it by looking at the optic disc and measuring pressure; acute angle closure (painful red eye, halos, vomiting, mid-dilated pupil) is an emergency",
age: "Adult", specs: ["eye"],
keywords: ["glaucoma", "open-angle glaucoma", "POAG", "angle-closure glaucoma", "acute angle closure", "intraocular pressure", "IOP", "ocular hypertension", "normal-tension glaucoma", "optic disc cupping", "cup-to-disc ratio", "visual field loss", "timolol", "latanoprost", "pilocarpine", "acetazolamide", "laser iridotomy", "halos around lights", "kala motia", "raised eye pressure"],
related: ["redeye-adult", "sudden-vision-loss", "cataract", "diabetic-retinopathy", "uveitis", "headache-adult", "refractive-error", "older-people-health", "eye-injury"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Glaucoma damages the optic nerve, usually with raised eye pressure, and causes permanent vision loss. Open-angle glaucoma has no symptoms until late; acute angle closure is a painful emergency ${r(1)} ${r(2)} ${r(3)}.</p>
<div class="glance">
<div><h4>Chronic (POAG)</h4><p>Older age, family history, myopia, diabetes, hypertension; optic disc cupping, field loss ${r(2)}.</p></div>
<div><h4>Treat POAG</h4><p>Lower IOP 20–40%: latanoprost or timolol drops, laser ${r(2)}.</p></div>
<div><h4>Acute closure</h4><p>Severe eye pain, red eye, halos, headache, vomiting, hazy cornea, fixed mid-dilated pupil ${r(3)} ${r(4)}.</p></div>
<div><h4>Emergency</h4><p>Timolol, pilocarpine, acetazolamide now; urgent ophthalmology; laser both eyes ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG: acute glaucoma — blurred vision, severe pain and redness, halos, vomiting, stony-hard eye — refer ${r(4)}. Timolol 0.5%, latanoprost 0.005%, pilocarpine 2% and acetazolamide are on the NEML 2025 at ophthalmologist level ${r(5)}. Start drops and acetazolamide before the journey if available ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features"], [
["Primary open-angle", "Commonest; painless, gradual peripheral field loss; IOP high or normal " + r(2)],
["Normal-tension", "~One-third of open-angle; commoner in Asians " + r(1) + " " + r(2)],
["Ocular hypertension", "IOP &gt;21 without damage; ~1–2%/year progress " + r(1)],
["Acute angle closure", "Iris blocks drainage angle; pain, halos, vomiting " + r(3)],
["Secondary", "Steroids, uveitis, trauma, neovascular (diabetes) " + r(1) + " " + LB.exp("LIST")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Glaucoma", [F.s("Aqueous outflow reduced (not over-production)"), F.a, F.b([["Open angle", F.s("Trabecular meshwork drains poorly")], ["Closed angle", F.s("Iris pushed into angle (pupil block, dilation)")]]), F.a, F.s("Raised/relatively raised IOP + poor nerve blood flow"), F.a, F.e("Ganglion cell axon loss → cupping → field loss → blindness")])} <p>${r(1)} ${r(3)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["First-line POAG treatment", "Prostaglandin analogue or beta-blocker, or laser trabeculoplasty " + r(2)],
["Screening", "Optic nerve exam + FDT perimetry by eye clinicians " + r(1) + "; population screening policy " + LB.exp("NOT READ")],
["Pilocarpine in acute attack", "Ineffective when IOP &gt;40–50 (ischaemic sphincter) — still part of regimen after IOP falls " + r(3)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>POAG: no pain or redness; slowly lost side vision noticed late; disc cupping, rim notching, disc haemorrhage ${r(2)}.</li>
<li>Acute angle closure: severe pain, red eye, blurred vision, coloured halos, headache, nausea/vomiting; hazy cornea, fixed mid-dilated pupil; eye hard to touch ${r(3)} ${r(4)}.</li>
<li>Attacks may follow pupil dilation (dark room, dilating drops, anticholinergic drugs) ${r(3)} ${LB.exp("DRUG EXAMPLES")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 62-year-old woman wakes with a painful red right eye, halos and vomiting; her pupil is mid-dilated and unreactive and the eye feels stony hard. → Acute angle closure: timolol, pilocarpine, acetazolamide 500 mg, analgesia and antiemetic, urgent ophthalmology for laser iridotomy (both eyes) ${r(3)} ${r(4)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Conjunctivitis", "Discharge, normal vision and pupil " + P("redeye-adult", "Red eye")],
["Uveitis", "Small pupil, photophobia " + P("uveitis", "Uveitis")],
["Migraine", "Normal eye exam — but always examine eyes with headache + vomiting " + r(3) + " " + P("headache-adult", "Headache")],
["Cataract", "Gradual blur, no field loss pattern " + P("cataract", "Cataract")]
])}
` },

{ id: "invest", title: "Assessment", html: `
<ul>
<li>Optic disc examination (cup:disc, rim), visual acuity, visual fields ${r(1)}.</li>
<li>Tonometry (IOP), central corneal thickness, OCT of nerve fibre layer, gonioscopy (angle) ${r(1)}.</li>
<li>Before dilating pupils: assess anterior chamber depth ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "Acute glaucoma regimen and IOP target", html: `<div class="calc" data-calc="glaucomacheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Acute angle closure — immediately ${r(3)}</h3>
<ul>
<li>${dr("timolol")} 0.5% 1 drop every 30 min × 2.</li>
<li>Pilocarpine 2–4% 1 drop every 15 min × 2 (after IOP starts to fall).</li>
<li>Brimonidine 0.2% 1 drop every 15 min × 2 (if available).</li>
<li>${dr("acetazolamide")} 500 mg orally (IV if vomiting), then 250 mg every 6 h.</li>
<li>Consider osmotic agent: oral glycerol 1 mL/kg in cold water or IV mannitol.</li>
<li>Analgesia, antiemetic; urgent ophthalmology → laser peripheral iridotomy both eyes.</li>
</ul>
<h3>Open-angle glaucoma ${r(2)}</h3>
<ul>
<li>Target IOP 20–40% below baseline (lower if more damage).</li>
<li>Latanoprost 0.005% once daily at night or timolol 0.5% ${LB.exp("FREQUENCY NOT IN EXTRACT")}; laser trabeculoplasty; filtration surgery if needed.</li>
<li>Follow-up every weeks–months with IOP, disc and fields; adherence and drop technique.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025 " + r(5)], [
["Latanoprost 0.005%", "First-line POAG " + r(2), "Listed (ophthalmologist)"],
[dr("timolol") + " 0.5%", "POAG; acute attack " + r(2) + " " + r(3) + " — caution asthma/COPD, bradycardia " + LB.exp("CAUTION"), "Listed (ophthalmologist)"],
["Pilocarpine 2%", "Acute angle closure " + r(3), "Listed"],
[dr("acetazolamide"), "Acute: 500 mg then 250 mg 6-hourly " + r(3), "250 mg listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Family history of glaucoma:</b> regular eye checks ${r(2)}.</li>
<li><b>Diabetes, high myopia, hypertension:</b> higher risk ${r(2)} ${P("diabetic-retinopathy", "Diabetic eye disease")}.</li>
<li><b>Long-term steroid drops/creams near eye:</b> steroid glaucoma ${LB.exp("NOT IN EXTRACT")}.</li>
<li><b>Asian patients:</b> normal-tension glaucoma more common — pressure alone misses it ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Headache and vomiting in ED, CT normal", "Examine the eyes — red eye, mid-dilated pupil? " + r(3)],
["Patient on timolol drops with asthma", "Systemic beta-blockade — switch to prostaglandin analogue " + LB.exp("NOT IN SOURCE")],
["Need to dilate pupils in an older patient", "Check anterior chamber depth first " + r(3)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Irreversible field loss and blindness; after acute attack — fellow-eye attack (80% without laser), corneal damage ${r(2)} ${r(3)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Lifelong IOP, disc and field monitoring; interval weeks to months by severity and response ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Eye problem", [F.d("Painful red eye + halos/vomiting + mid-dilated pupil?"), F.a, F.b([["Yes", F.s("Acute angle closure: drops + acetazolamide, urgent eye referral")], ["No", F.s("Routine: disc exam, IOP, fields if risk factors")]]), F.a, F.d("Glaucomatous disc/fields?"), F.a, F.e("POAG: lower IOP 20–40%, lifelong follow-up")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling headache + vomiting as migraine", "Missed acute glaucoma", "Look at the eyes " + r(3)],
["Normal IOP = no glaucoma", "Normal-tension glaucoma missed", "Examine the disc " + r(1)],
["Dilating drops without checking the angle", "Precipitates attack", "Assess AC depth " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Normal IOP range?", "11–21 mmHg.")}
${qa("Intern/MO", "Pupil in acute angle closure?", "Fixed, mid-dilated.")}
${qa("Registrar", "IOP reduction target in POAG?", "20–40% below baseline.")}
${qa("Specialist", "Why laser both eyes after an acute attack?", "~80% risk of an attack in the fellow eye.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Overview of glaucoma. Last updated Mar 2025. <a href="https://www.merckmanuals.com/professional/eye-disorders/glaucoma/overview-of-glaucoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Primary open-angle glaucoma. Last updated Mar 2025.</li>
<li id="ref-3">Merck Manual Professional. Angle-closure glaucoma. Last updated Mar 2025.</li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §15.7 Glaucoma.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck glaucoma ×3", "<span class='pass'>Read</span>", "Mar 2025"], ["Bhutan STG §15.7", "<span class='pass'>Read</span>", "Acute"], ["NICE NG81 / drop frequencies", "<span class='unv'>Not read</span>", "Marked"], ["Calculator cautions (asthma, sulfonamide)", "<span class='unv'>Not in source</span>", "Standard pharmacology"]], "qc")}` }
]
});
})();
