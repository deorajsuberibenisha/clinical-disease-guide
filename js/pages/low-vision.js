/* Low vision and blindness — visual impairment approach and rehabilitation. NEW page (batch N-137, 22 Dec 2026, scheduled run).
   Sources read directly: WHO fact sheet Blindness and vision impairment (2.2 billion; causes refractive error, cataract, DR, glaucoma, AMD;
   2 of 3 needing glasses in low-income countries lack them; 1 in 2 needing cataract surgery lack access; impact on children, adults, older
   adults — falls, isolation, depression); GBD 2020 Vision Loss Expert Group (Lancet Glob Health 2021) abstract; Das 2018 RAAB analysis of South
   East Asia (Bhutan RAAB: cataract principal cause of blindness, severe AND moderate impairment) abstract; Bhutan STG 2024 (no low-vision
   section; cataract/refraction chapters cross-referenced from existing pages). WHO ICD-11 acuity categories as used in calcs-n137 (16 Dec claim,
   via WHO summaries). Marked LB.exp: low-vision aid specifics, rehabilitation services in Bhutan, legal/disability benefits. */
registerPage({
id: "low-vision",
title: "Low Vision and Blindness",
subtitle: "Most visual impairment is preventable or treatable — glasses and cataract surgery are among the most cost-effective treatments in medicine. Measure acuity with a pinhole, treat the cause, and when sight cannot be restored, give low-vision rehabilitation so the person can still read, move and work",
age: "All ages", specs: ["eye", "rehab"],
keywords: ["low vision", "blindness", "visual impairment", "vision impairment", "poor eyesight", "pinhole", "visual acuity", "Snellen", "magnifier", "low vision aids", "vision rehabilitation", "presbyopia", "near vision impairment", "avoidable blindness", "RAAB", "visual disability"],
related: ["cataract","refractive-error","glaucoma","diabetic-retinopathy","macular-degeneration","sudden-vision-loss","albinism","retinitis-pigmentosa","older-people-health"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">At least <b>2.2 billion people</b> have a near or distance vision impairment; in at least 1 billion it could have been prevented or is still unaddressed. The leading causes are <b>refractive error and cataract</b>, then diabetic retinopathy, glaucoma and age-related macular degeneration (WHO).${r(1)}</p>
<div class="glance">
<div><h4>Measure</h4><p>Distance acuity each eye, with own glasses, then pinhole.</p></div>
<div><h4>Pinhole better</h4><p>Refractive error — glasses fix it.</p></div>
<div><h4>White pupil</h4><p>Cataract — surgery restores sight.</p></div>
<div><h4>Low vision</h4><p>Better eye worse than 6/18 to 3/60 (WHO).</p></div>
<div><h4>Blindness</h4><p>Better eye worse than 3/60 (WHO).</p></div>
<div><h4>Rehabilitate</h4><p>Magnifiers, light, contrast, mobility, phone features.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan RAAB found <b>cataract the principal cause of blindness, severe and moderate visual impairment</b> in people aged 50+ (Das 2018).${r(3)} Bhutan STG 2024 has no low-vision section. Refraction, cataract surgery and eye camps run through JDWNRH and regional referral hospitals ${LB.loc()}. Low-vision devices and formal rehabilitation are limited; the Muenselling Institute in Khaling teaches blind and low-vision students (braille, mobility) ${LB.loc()} ${LB.exp("services not confirmed for 2026")}. Presbyopia is common and cheap reading glasses are widely sold — check near vision in every adult over 40 ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "WHO categories (better eye, presenting acuity)", html: `
${tbl(["Category", "Distance acuity in the better eye", "Note"], [
["No impairment", "6/12 or better", "—"],
["Mild", "Worse than 6/12 to 6/18", "Driving and reading difficulties"],
["Moderate", "Worse than 6/18 to 6/60", "<b>Low vision</b>"],
["Severe", "Worse than 6/60 to 3/60", "<b>Low vision</b>"],
["Blindness", "Worse than 3/60 (or visual field &lt; 10° around fixation)", "Counts fingers at 3 m or less"],
["Near vision impairment", "Worse than N6 / M0.8 at 40 cm with existing correction", "Presbyopia — 826 million (WHO)"]])}
<p>"Presenting" acuity means with whatever glasses the person already uses; this shows unmet need. Best-corrected acuity shows what remains after refraction ${LB.exp()}.${r(1)}</p>
` },

{ id: "patho", title: "Main causes", html: `
${tbl(["Cause", "Global burden (WHO, distance impairment in the unaddressed 1 billion)", "Treatable?"], [
["Cataract", "94 million", "Yes — surgery (see cataract)"],
["Refractive error", "88.4 million", "Yes — glasses (see refractive-error)"],
["Age-related macular degeneration", "8 million", "Slow with anti-VEGF (wet); rehabilitation (see macular-degeneration)"],
["Glaucoma", "7.7 million", "Loss is permanent; treatment prevents more (see glaucoma)"],
["Diabetic retinopathy", "3.9 million", "Prevent by screening and laser/injections (see diabetic-retinopathy)"],
["Presbyopia (near)", "826 million", "Yes — reading glasses"],
["Children", "Refractive error; congenital cataract (low-income); retinopathy of prematurity (middle-income)", "Mostly"],
["Others", "Corneal scars (trauma, infection, vitamin A deficiency, unsafe traditional remedies), albinism, retinitis pigmentosa, optic atrophy", "Prevent / rehabilitate"]])}
<p>Low- and middle-income regions have about 4 times the distance-impairment prevalence of high-income regions (WHO).${r(1)} ${r(2)}</p>
` },

{ id: "conflicts", title: "Where approaches differ", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Which acuity defines impairment", "Presenting (WHO surveys, unmet need)", "Best-corrected (disability certification) " + LB.exp(), "Record both"],
["Who refers for rehabilitation", "Ophthalmologist only", "Any clinician once treatable causes are dealt with " + LB.exp(), "Any clinician — do not wait"],
["Glasses in the elderly with cataract", "Refract first", "Operate first", "Pinhole decides: if pinhole improves, refract now"]])}
` },

{ id: "presentation", title: "How it presents", html: `
<ul>
<li>Older adult: "cannot see faces", stopped reading, falls, does not go out, depression and isolation (WHO).${r(1)}</li>
<li>Child: holds books close, squints, poor school performance, white pupil or wandering eye.</li>
<li>Working adult: loses job or cannot drive; near-vision loss after 40 (presbyopia).</li>
<li>Diabetic or glaucoma patient who never had eye checks.</li>
</ul>
<h3>The typical patient</h3>
<p>Aum Dema, 70, from Mongar, has stopped weaving and fell on the stairs last month. Presenting acuity: right 3/60, left 6/36; pinhole does not improve; both lenses are white-grey. <b>Moderate visual impairment (low vision) from bilateral cataract</b>. She is referred for surgery at the regional referral hospital; meanwhile, the family improves lighting, marks steps with white paint and she gets reading glasses for near tasks after surgery. Post-operatively she sees 6/9.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Feature", "Think", "Urgency"], [
["Sudden loss, painful red eye, flashes/curtain", "Retinal detachment, acute glaucoma, CRAO, endophthalmitis", "Same day (see sudden-vision-loss)"],
["Headache, jaw pain, age &gt; 50", "Giant cell arteritis", "Same day — ESR/CRP, steroids"],
["White pupil in a child", "Congenital cataract, retinoblastoma", "Urgent referral"],
["Progressive field loss, cupped discs", "Glaucoma", "Soon"],
["Diabetes, no eye exam for years", "Diabetic retinopathy/macular oedema", "Soon"],
["Night blindness, dry eyes, child", "Vitamin A deficiency", "Treat now (see vitamin-a-eye) " + LB.exp()]])}
` },

{ id: "invest", title: "Assessment", html: `
${tbl(["Step", "How"], [
["Distance acuity", "Snellen/E chart at 6 m (or 3 m chart), each eye, with own glasses"],
["Pinhole", "If acuity improves → refractive error"],
["Near acuity", "Reading card at 40 cm"],
["Torch and red reflex", "Cataract (dull/white reflex), corneal scar"],
["Fields to confrontation", "Glaucoma, stroke, pituitary " + LB.exp()],
["Fundus / intraocular pressure", "At eye unit: disc, macula, retina"],
["Function", "What can't they do? Reading, cooking, walking outside, recognising faces"],
["Mood and falls", "Depression and falls often co-exist (WHO)"]])}
` },

{ id: "staging", title: "Visual impairment tool", html: `
<p>Choose the better-eye acuity and pinhole result, and tick features: the tool gives the WHO category, likely cause and next steps.</p>
<div class="calc" data-calc="lowvision"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Treat the cause</h3>
<ul>
<li>Glasses for refractive error and presbyopia — among the most cost-effective health interventions (WHO).${r(1)}</li>
<li>Cataract surgery (WHO).${r(1)}</li>
<li>Diabetic retinopathy: early detection and timely treatment avoid irreversible loss (WHO).${r(1)}</li>
<li>Glaucoma drops/surgery; anti-VEGF for wet AMD (see the specific pages).</li>
</ul>
<h3>2. Low-vision rehabilitation when sight cannot be restored ${LB.exp()}</h3>
${tbl(["Need", "Help"], [
["Reading", "Hand or stand magnifiers, strong reading glasses (+4 to +10 D), large print, reading slit, phone camera zoom"],
["Lighting and contrast", "Bright task lamp from the side, dark cup for light tea, coloured tape on steps and switches"],
["Mobility", "White cane, orientation and mobility training, remove hazards, rails"],
["Technology", "Phone text-to-speech, screen magnifier, voice assistants, audio books"],
["Daily living", "Tactile marks on stove and medicines, talking watch, organise the home"],
["Work/school", "Seat at front, large print exams, braille for blind students"],
["Emotional", "Screen for depression; peer support; family training"]])}
<h3>3. Prevent further loss</h3>
<ul><li>Control diabetes and BP; eye protection at work; treat corneal infections early; avoid unsafe traditional eye remedies (WHO).${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Low vision is treated by optical devices and rehabilitation, not drugs. Drug treatments belong to the cause: glaucoma drops (timolol, latanoprost), anti-VEGF injections for wet AMD and diabetic macular oedema, vitamin A for xerophthalmia — see those pages.</p>
${tbl(["Medicine", "Point", "Source"], [
["Vitamin A", "Prevents xerophthalmia blindness in deficient children", "See vitamin-a-eye"],
["Corticosteroid eye drops", "Never unsupervised — cause cataract and glaucoma " + LB.exp(), "Expert"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Delayed motor, language, social and cognitive development; lower school achievement (WHO) — early referral, school support"],
["Older adults", "Falls, fractures, isolation, early entry to care (WHO) — home safety"],
["Diabetes", "Annual retinal check (see diabetic-retinopathy)"],
["Dementia", "Poor vision worsens confusion — glasses and cataract surgery still help " + LB.exp()],
["Albinism", "Low vision from birth; tinted glasses, magnifiers, sun protection (see albinism)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Elder refuses cataract surgery", "Explain safety and benefit; involve family; show a neighbour who had surgery " + LB.loc()],
["Cannot travel for eye camp", "Coordinate with district health and outreach schedules " + LB.loc()],
["Blind from glaucoma, depressed", "Rehabilitation and mood care — life can still be full"],
["Child failing at school", "Check acuity first before labelling as slow learner"],
["Wants to keep driving with 6/24", "Unsafe — advise against; refract and treat"]])}
` },

{ id: "complications", title: "Consequences", html: `${tbl(["Outcome", "Note"], [
["Falls and fractures", "WHO"],
["Depression, anxiety, isolation", "WHO"],
["Lower employment and income", "WHO; global productivity loss ~US$ 411 billion"],
["Child development and education delays", "WHO"],
["Early entry into care", "WHO"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>After cataract surgery, refract at about 4–6 weeks ${LB.exp()}. Glaucoma and diabetic retinopathy need lifelong review. Rehabilitation needs change — review devices and home safety yearly ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Poor vision", [F.d("Sudden or painful?"), F.a, F.b([["Yes", F.e("Same-day eye care")], ["No", F.s("Acuity each eye + pinhole")]]), F.a, F.d("Pinhole improves?"), F.a, F.b([["Yes", F.e("Glasses")], ["No", F.s("Torch, red reflex, refer eye unit: cataract, glaucoma, retina")]]), F.a, F.e("Still worse than 6/18 after treatment → low-vision rehabilitation")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not doing pinhole", "Missed simple glasses fix", "Pinhole every time"],
["'Nothing more can be done'", "Patient loses function", "Refer for rehabilitation"],
["Ignoring near vision", "Presbyopia untreated", "Near card after 40"],
["Missing fall risk", "Fractures", "Home safety advice"],
["Steroid drops for red eye", "Cataract, glaucoma, herpes worsens", "Avoid without eye review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Leading causes of visual impairment worldwide?", "Refractive error and cataract, then diabetic retinopathy, glaucoma, AMD (WHO).")}
${qa("Student", "What does pinhole improvement mean?", "Refractive error — correctable with glasses.")}
${qa("Intern/MO", "Better eye 6/60, worse eye 2/60 — WHO category?", "Moderate impairment (worse than 6/18 to 6/60) = low vision.")}
${qa("Intern/MO", "Main cause of blindness in the Bhutan RAAB?", "Cataract — also the main cause of moderate impairment (Das 2018).")}
${qa("Specialist", "What does low-vision rehabilitation offer?", "Magnification, lighting/contrast, mobility training, assistive technology, daily-living and emotional support.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">World Health Organization. Blindness and vision impairment — fact sheet. <a href="https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">GBD 2019 Blindness and Vision Impairment Collaborators; Vision Loss Expert Group. Trends in prevalence of blindness and distance and near vision impairment over 30 years. Lancet Glob Health 2021;9:e130–e143. doi:<a href="https://doi.org/10.1016/S2214-109X(20)30425-3" target="_blank" rel="noopener">10.1016/S2214-109X(20)30425-3</a></li>
<li id="ref-3">Das T. Blindness and visual impairment profile and rapid assessment of avoidable blindness in South East Asia: analysis of new data. Asia Pac J Ophthalmol 2018;7. doi:<a href="https://doi.org/10.22608/APO.2017425" target="_blank" rel="noopener">10.22608/APO.2017425</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["WHO fact sheet", "<span class='pass'>Read directly</span>", "Causes, burden, impact"],
["Das 2018 RAAB SE Asia", "<span class='pass'>Abstract read</span>", "Bhutan: cataract main cause"],
["GBD 2020", "<span class='pass'>Record verified</span>", "DOI"],
["WHO ICD-11 categories", "<span class='warn'>Via WHO summaries</span>", "Standard thresholds"],
["Low-vision aids, Bhutan services", "<span class='warn'>Not read</span>", "Marked expert/local"],
["Calculator", "<span class='pass'>Tested</span>", "lowvision"]], "qc")}` }
]
});
