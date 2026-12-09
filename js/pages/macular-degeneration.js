/* Age-related macular degeneration. NEW disease (batch N-56, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no AMD section); NEML 2025 (no anti-VEGF listed in the extract searched).
   Merck Manual Professional, Age-related macular degeneration (Jun 2026: leading cause of permanent, irreversible vision loss in
   older adults; risk — age, complement factor H variants, family history, smoking, cardiovascular disease, hypertension, obesity,
   sun exposure, diet low in omega-3 and dark green leafy vegetables; ~85% dry only, ~15% wet; 80–90% of severe vision loss from wet;
   all AMD starts dry; dry — painless loss of central vision over years, bilateral; wet — rapid loss over days–weeks, metamorphopsia
   or central scotoma first, usually one eye at a time, may become legally blind (< 20/200); Amsler grid at 31–38 cm, one eye
   covered, look for bent/wavy lines, keep where seen every day; fundus exam, photography, fluorescein angiography, OCT; supplement
   for extensive drusen/pigment change/GA reduces risk of advanced AMD by 25%: zinc oxide 80 mg, copper 2 mg, vitamin C 500 mg,
   vitamin E 400 IU, lutein 10 mg/zeaxanthin 2 mg (or beta-carotene 15 mg / vitamin A 28,000 units only in never-smokers —
   beta-carotene raises lung cancer risk in smokers); zinc raises genitourinary disorders; omega-3 supplements did not slow
   progression; complement inhibitors pegcetacoplan, avacincaptad pegol every 1–2 months slow geographic atrophy; anti-VEGF
   ranibizumab, bevacizumab, aflibercept preserve useful vision in 20% over lifetime and reading vision in ≥ 1 eye in 15%; faricimab,
   high-dose aflibercept, brolucizumab (more inflammation/occlusive vasculitis); low-vision aids and counselling).
   NHS AMD (reviewed Jan 2025: usually first affects people in their 50s; does not cause total blindness; urgent review if vision
   suddenly worse). WHO Blindness and vision impairment (Feb 2026: AMD 8 million of the preventable/unaddressed distance vision
   impairment; more common in high-income countries; rehabilitation very effective). */
registerPage({
id: "macular-degeneration",
title: "Age-related Macular Degeneration (AMD)",
subtitle: "A wearing-out of the macula — the small central part of the retina used for reading and recognising faces. The dry form slowly blurs central vision over years; the wet form, caused by leaking new blood vessels, can take central vision within weeks but can be held back by eye injections. Side vision is kept, so AMD alone does not cause total blindness.",
age: "Usually over 50 years", specs: ["eye"],
keywords: ["age-related macular degeneration", "AMD", "ARMD", "macular degeneration", "dry AMD", "wet AMD", "neovascular AMD", "geographic atrophy", "drusen", "metamorphopsia", "central scotoma", "Amsler grid", "anti-VEGF injection", "bevacizumab eye", "AREDS supplement"],
related: ["cataract", "glaucoma", "diabetic-retinopathy", "sudden-vision-loss", "retinal-detachment"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">New wavy or bent straight lines, or a new blank spot in the centre of vision, in an older person is wet AMD until shown otherwise — refer the same week, because injections work best early (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Usually starts in the 50s (NHS); leading cause of irreversible vision loss in older adults (Merck).</p></div>
<div><h4>Dry</h4><p>~85%: slow, painless, both eyes (Merck).</p></div>
<div><h4>Wet</h4><p>~15%, but 80–90% of severe vision loss (Merck).</p></div>
<div><h4>Check</h4><p>Amsler grid, one eye at a time (Merck).</p></div>
<div><h4>Treat wet</h4><p>Anti-VEGF eye injections (Merck).</p></div>
<div><h4>Prevent</h4><p>Stop smoking; supplement for intermediate disease (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Fundus examination and OCT are done by ophthalmologists at the national and regional referral hospitals; anti-VEGF injections are given by retina specialists. In primary care the key jobs are: hand out or show the Amsler grid, ask about smoking, and refer sudden central distortion urgently. Low-vision aids and counselling help people keep reading and living independently (Merck; WHO).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Burden", "AMD causes distance vision impairment or blindness in ~8 million people worldwide among those whose impairment is preventable or unaddressed (WHO)"],
["Risks", "Age, family history, complement gene variants, smoking, cardiovascular disease, hypertension, obesity, sun, poor diet (Merck)"],
["Dry", "Drusen, pigment change → geographic atrophy (Merck)"],
["Wet", "Choroidal new vessels leak under the retina (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("AMD", [F.s("Ageing macula + risk factors"), F.a, F.e("Drusen, pigment change (early/intermediate dry)"), F.a, F.b([["Slow", F.e("Geographic atrophy — gradual central loss")], ["Sudden", F.e("New vessels leak — wet AMD, rapid loss")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "NHS", "This guide"], [
["Total blindness", "Legal blindness (&lt; 20/200) possible in the eye", "Does not cause total blindness", "Both true — side vision kept"],
["Supplement beta-carotene", "Only never-smokers", "—", "Lutein/zeaxanthin for smokers"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Type", "Features (Merck)"], [
["Dry", "Gradual, painless blurring of central vision; needs more light to read; usually both eyes"],
["Wet", "Distortion (metamorphopsia), central blank spot, rapid loss over days–weeks; one eye at a time"],
["Signs", "Drusen (yellow spots), pigment clumps, atrophy; in wet — fluid, blood, exudate at macula"],
["Not AMD", "Painful red eye — think other causes (NHS)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Cataract", "Glare, whole-field haze; red reflex dull"],
["Diabetic maculopathy", "Diabetes, exudates"],
["Glaucoma", "Peripheral field loss first"],
["Retinal detachment", "Flashes, floaters, curtain"],
["Any sudden loss", "See sudden vision loss page"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use (Merck)"], [
["Visual acuity each eye", "Baseline"],
["Amsler grid", "Distortion; home monitoring"],
["Dilated fundus exam / photograph", "Drusen, atrophy, haemorrhage"],
["OCT", "Fluid in or under retina; response to treatment"],
["Fluorescein angiography", "Shows new vessel membranes"]])}
` },

{ id: "staging", title: "AMD triage and supplement helper", html: `
<p>Tick the findings; the tool gives urgency of referral and whether the Merck supplement regimen applies (and which version, by smoking status).</p>
<div class="calc" data-calc="amdplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Everyone</b>: stop smoking; manage blood pressure and weight; diet with leafy green vegetables (Merck).${r(2)}</li>
<li><b>Intermediate dry AMD</b> (extensive drusen, pigment change, or GA): daily zinc 80 mg, copper 2 mg, vitamin C 500 mg, vitamin E 400 IU, lutein 10 mg + zeaxanthin 2 mg — lowers risk of advanced AMD by 25% (Merck).</li>
<li><b>Geographic atrophy</b>: specialist complement-inhibitor injections every 1–2 months can slow growth (Merck).</li>
<li><b>Wet AMD</b>: intravitreal anti-VEGF — ranibizumab, bevacizumab or aflibercept; faricimab and high-dose aflibercept are newer options (Merck).</li>
<li><b>Low-vision care</b>: magnifiers, strong reading glasses, large screens, read-aloud software, counselling (Merck; WHO).</li>
<li>Home Amsler grid check for the second eye (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
["Supplement (Merck formula)", "Zinc 80 mg, copper 2 mg, vitamin C 500 mg, vitamin E 400 IU, lutein 10 mg / zeaxanthin 2 mg daily", "Intermediate dry AMD only; zinc can cause urinary-tract problems"],
["Beta-carotene version", "Beta-carotene 15 mg instead of lutein/zeaxanthin", "Never-smokers only — lung cancer risk in smokers"],
["Anti-VEGF (bevacizumab, ranibizumab, aflibercept)", "Intravitreal by specialist", "Wet AMD"],
["Pegcetacoplan / avacincaptad pegol", "Intravitreal every 1–2 months", "Geographic atrophy"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Smokers", "Highest modifiable risk; no beta-carotene (Merck)"],
["One eye already wet", "Teach Amsler grid for the other eye"],
["Older people living alone", "Falls, reading, medicine labels — low-vision support"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["72-year-old: door frames look wavy in right eye since last week", "Suspect wet AMD — urgent ophthalmology"],
["Drusen found at diabetic screening, vision normal", "Stop smoking; supplement if intermediate; Amsler grid"],
["Smoker asks for 'eye vitamins'", "Lutein/zeaxanthin formula, not beta-carotene (Merck)"],
["Advanced bilateral GA", "Low-vision aids, counselling (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Legal blindness in an eye", "Untreated wet AMD (Merck)"],
["Visual hallucinations", "Can occur (NHS)"],
["Falls, depression, loss of independence", "Address with rehabilitation (WHO)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Wet AMD needs repeated injections and OCT checks by the specialist. All patients: daily Amsler grid; return at once for new distortion or sudden worsening (NHS).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Intermediate age-related macular degeneration", src: "images/amd-drusen.jpg", mod: "Colour fundus photograph", ctx: "Dry AMD", loc: "Left fundus, macula", find: "Many pale yellow spots (drusen) scattered around the macula; optic disc on the left", interp: "Extensive drusen = intermediate dry AMD — the stage where the Merck supplement regimen reduces progression", by: "National Eye Institute, NIH (EDA22)", page: "https://commons.wikimedia.org/wiki/File:Intermediate_age_related_macular_degeneration.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Older adult with central blur", [F.d("Sudden distortion or blank spot?"), F.a, F.b([["Yes", F.e("Urgent ophthalmology — wet AMD?")], ["No", F.e("Routine eye exam: drusen?")]]), F.a, F.d("Intermediate dry AMD?"), F.a, F.b([["Yes", F.e("Supplement + Amsler + stop smoking")], ["No", F.ok("Risk-factor advice, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling new distortion 'just age'", "Wet AMD window lost", "Urgent referral"],
["Beta-carotene for smokers", "Lung cancer risk (Merck)", "Lutein/zeaxanthin"],
["Omega-3 capsules to slow AMD", "Did not slow progression (Merck)", "Use the Merck formula when indicated"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which AMD causes most severe vision loss?", "Wet (neovascular), 80–90% (Merck).")}
${qa("Intern/MO", "Home test for distortion?", "Amsler grid, one eye at a time, 31–38 cm away (Merck).")}
${qa("Specialist", "Benefit of supplement in intermediate AMD?", "25% lower risk of advanced AMD (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">World Health Organization. Blindness and vision impairment — fact sheet. Feb 2026. <a href="https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">Merck Manual Professional. Age-related macular degeneration. Jun 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/retinal-disorders/age-related-macular-degeneration-amd-or-armd" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">NHS. Age-related macular degeneration (AMD). Reviewed Jan 2025. <a href="https://www.nhs.uk/conditions/age-related-macular-degeneration-amd/" target="_blank" rel="noopener">nhs.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "Jun 2026"],
["NHS, WHO", "<span class='pass'>Read directly</span>", ""],
["Supplement doses", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "amdplan"]], "qc")}` }
]
});
