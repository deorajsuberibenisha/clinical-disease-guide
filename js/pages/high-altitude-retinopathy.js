/* High-altitude retinopathy — NEW (batch N-396, 22 Dec 2026). Related: altitude-adult, retinal-vein-occlusion, vitreous-haemorrhage, diabetic-retinopathy, headache-adult, cortical-blindness, dry-eye, photokeratitis, travel-medicine, sudden-vision-loss. Sources (search summaries): EyeWiki High altitude retinopathy; Retina Today 2023 "High-altitude retinopathy: a review" (incidence 56% McFadden, 79% Barthelmes; risk factors; autoregulation); Barthelmes et al. (PMC3040733 — delayed appearance after return to base camp; not warning signs); Eye 2000 (2 of 8 Himalayan climbers); PubMed 21379571, 11116693. Other fundus signs, course, prevention schedule, acetazolamide, differentials and refractive-surgery note recalled, marked. Calculator: harcalc. */
registerPage({
id: "high-altitude-retinopathy",
title: "High-altitude retinopathy",
subtitle: "EyeWiki, Retina Today 2023 review, Barthelmes et al. and other expedition studies (via search summary): retinal haemorrhages in 56% of 39 people after a stay at 5,360 m and up to 79% of 28 climbers on an expedition; haemorrhages appear after a delay — most found after return to base camp; usually nerve fibre layer, peripapillary; visual symptoms mainly when haemorrhages involve the macula (often preretinal); retinal haemorrhages are not reliable warning signs of severe altitude illness (HACE) because they appear late; risk factors — rapid ascent, high altitude reached, high baseline eye pressure, genetic susceptibility, NSAIDs; mechanism — poor autoregulation of retinal circulation in hypoxia. Recalled: also retinal venous dilatation and tortuosity, disc hyperaemia/swelling, cotton wool spots; usually asymptomatic and resolve within weeks of descent; macular haemorrhage can leave permanent scotoma; papilloedema with headache suggests HACE — descend; prevention — gradual ascent (300–500 m/day above 3,000 m sleeping altitude), acetazolamide prophylaxis; descend if vision affected; avoid return to extreme altitude until resolved; differentials — diabetic/hypertensive retinopathy, retinal vein occlusion, Valsalva retinopathy, anaemia/leukaemia; refractive surgery (radial keratotomy) shifts at altitude.",
age: "Adults and older children at high altitude (trekkers, climbers, soldiers, highlanders)", specs: ["eye","emerg","medicine"],
keywords: ["high altitude retinopathy","altitude retinal haemorrhage","har","blurred vision at altitude","mountain eye bleeding","retinal haemorrhage trekking","everest eye","hypoxic retinopathy altitude","blind spot after climbing"],
related: ["altitude-adult","retinal-vein-occlusion","vitreous-haemorrhage","diabetic-retinopathy","headache-adult","cortical-blindness","dry-eye","photokeratitis","travel-medicine","sudden-vision-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Retinal bleeding is common at very high altitude (over half of climbers above about 5,000 m in studies), usually without symptoms and clearing within weeks after descent; blurred or patchy central vision means the macula is involved and the person should descend and be examined, and headache with disc swelling or confusion means high-altitude cerebral oedema — descend at once; retinal bleeds appear late, so a clear retina does not mean it is safe to keep climbing.${r(1,2)}</p>
<div class="glance">
<div><h4>Common</h4><p>Above ~5,000 m.</p></div>
<div><h4>Most</h4><p>Silent.</p></div>
<div><h4>Blur</h4><p>Macula — descend.</p></div>
<div><h4>Headache</h4><p>Think HACE.</p></div>
<div><h4>Prevent</h4><p>Slow ascent.</p></div>
<div><h4>Course</h4><p>Clears in weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, high-altitude treks (Snowman, Jomolhari, Lunana), highland communities and border postings bring people above 4,500–5,000 m; health workers at highland BHUs should ask about blurred vision in returning trekkers, advise descent if vision is affected, and refer to the eye unit at JDWNRH; use ${dr("acetazolamide")} for prevention per altitude guidance ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence rises with altitude reached and speed of ascent (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hypobaric hypoxia increases retinal blood flow and vessel dilatation; poor autoregulation, raised venous pressure and exertion (Valsalva) cause capillary leakage and haemorrhage.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether retinopathy is linked to brain oedema (HACE) is debated; studies agree it is not a useful early warning sign.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Usually no symptoms; found on examination.</li><li>Blurred vision or central blind spot if macular haemorrhage.</li><li>Fundus: venous dilatation and tortuosity, flame and blot haemorrhages near the disc, cotton wool spots, disc hyperaemia or swelling.</li><li>Headache, ataxia, confusion: HACE (emergency).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["High-altitude cerebral oedema", "Ataxia, confusion, papilloedema"],["Retinal vein occlusion", "One eye, sectoral, risk factors"],["Valsalva retinopathy", "Straining, preretinal haemorrhage"],["Hypertensive/diabetic retinopathy", "Present at sea level, history"],["Anaemia/leukaemia retinopathy", "Blood count abnormal"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Visual acuity, Amsler grid, dilated fundoscopy (or retinal photo).</li><li>Neurological examination for HACE; oxygen saturation.</li><li>After descent: OCT if macular involvement; blood pressure, glucose, blood count if atypical.</li></ul>
` },

{ id: "staging", title: "Altitude retinopathy tool", html: `
<p>Enter altitude and symptoms: the tool advises descent and referral.</p>
<div class="calc" data-calc="harcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Asymptomatic haemorrhages: no treatment; avoid going higher until reviewed if extensive.${r(1,2)}</li><li>Visual symptoms (macular involvement): descend, oxygen if available, ophthalmology review.</li><li>Signs of HACE: immediate descent, oxygen, ${dr("dexamethasone")}, portable hyperbaric bag.</li><li>Prevention: gradual ascent, rest days, ${dr("acetazolamide")}; avoid NSAIDs and heavy straining at extreme altitude where possible.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Acetazolamide: tingling, frequent urination, taste change; avoid in sulfonamide allergy with caution.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>People with previous refractive surgery (radial keratotomy): vision shifts at altitude.</li><li>Diabetics and those on anticoagulants: greater bleeding risk.</li><li>Highlanders: chronic mountain sickness with polycythaemia may show retinal changes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Trekker at 5,000 m with central blur, no headache", "Descend, eye review"],["Blur plus headache and stumbling", "HACE — descend now, dexamethasone, oxygen"],["Climber wants to return next season after macular bleed", "Ophthalmology review; slower ascent plan"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent central scotoma (rare), vitreous haemorrhage; association with severe altitude illness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Eye review 4–6 weeks after descent if any visual symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Visual symptoms at altitude", [F.s("Acuity, fundus, neuro exam"), F.a, F.d("Headache/ataxia/confusion?"), F.b([["Yes", F.e("HACE: descend, O₂, dexamethasone")], ["No", F.e("Macular bleed: descend, eye review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using a normal retina to clear ascent", "Bleeds appear late", "Judge by symptoms"],["Ignoring blur at altitude", "Missed HACE or macular bleed", "Descend and examine"],["Rapid ascent schedules", "More retinopathy and illness", "Gradual ascent"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common fundus finding?", "Retinal haemorrhages near the disc with venous dilatation.")}
${qa("Intern/MO", "When do symptoms occur?", "When the macula is involved.")}
${qa("Specialist", "Are retinal haemorrhages a warning sign of HACE?", "No — they appear late and are not predictive.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Retina Today. High-altitude retinopathy: a review, 2023 (via search summary). <a href="https://retinatoday.com/articles/2023-sept/high-altitude-retinopathy-a-review" target="_blank" rel="noopener">Retina Today</a></li>
<li id="ref-2">Barthelmes D et al. Delayed appearance of high altitude retinal hemorrhages (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3040733/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Incidence, timing, macula, HACE link, risk factors", "<span class='warn'>Search summary</span>", "Reviews/expedition studies"],["Fundus signs, prevention, management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "harcalc"]], "qc")}
` }
]
});
