/* Leg pain in children — growing pains and Osgood-Schlatter disease. NEW disease (batch N-37, 5 Dec 2026).
   Sources read directly: Evans, J Foot Ankle Res 2008 (full text: growing pains a clinical diagnosis by inclusion/exclusion criteria
   Table 1 — intermittent with pain-free days, bilateral, in muscles of anterior thigh/calf/back of knee, late afternoon or evening,
   normal examination and tests, no limitation of activity; exclusion — persistent, increasing, unilateral, joint pain, still present
   next morning, swelling/erythema/tenderness, trauma or infection, reduced range, limping, abnormal tests, reduced activity; no lab
   tests needed if criteria met; prevalence 37% at 4–6 years; one small RCT — parents taught quadriceps, hamstring and calf stretches
   twice daily for 10 minutes; stretching first-line); Uziel & Hashkes, Pediatr Rheumatol 2007 (full text: ages 3–12, peak ~6 years,
   benign, resolves by late childhood; explain benign course; massage, analgesics during episodes; occasional night-time long-acting
   analgesic e.g. naproxen; hypermobility, flat feet, restless legs links); Corbi et al., Healthcare 2022 (full text: Osgood-Schlatter =
   traction apophysitis of tibial tuberosity; girls symptoms 8–12, boys 12–15; bilateral 20–30%; jumping/kicking sports; pain on pressure
   and kneeling, limp, thickened tendon insertion; diagnosis clinical, X-ray/ultrasound/MRI to exclude fracture, tumour, infection;
   ~90% recover with conservative care in about a year; resolves with skeletal maturity; NSAIDs ease symptoms but do not shorten course;
   steroid injection discouraged — tendon rupture, fat atrophy). Bhutan: STG 2024 no section; NEML 2025 paracetamol, ibuprofen. */
registerPage({
id: "leg-pain-child",
title: "Leg Pain in Children — Growing Pains and Osgood-Schlatter",
subtitle: "Growing pains: night-time aching in both legs in a well child aged about 3–12 with a normal examination — reassure, massage, stretches. Osgood-Schlatter: painful lump below the kneecap in a sporty pre-teen or teen — activity changes, ice, stretching; it settles with growth. Pain in one leg, in a joint, in the morning, with limp, swelling, fever or weight loss is NOT growing pains",
age: "Children 3–15 years", specs: ["paeds", "ortho", "rheum"],
keywords: ["growing pains", "leg pain child", "night leg pain child", "limb pain child", "benign nocturnal limb pain", "Osgood-Schlatter", "Osgood Schlatter disease", "tibial tuberosity apophysitis", "knee pain teenager", "knee bump", "traction apophysitis", "leg cramps child", "red flags limb pain"],
related: ["hip-child", "jia-child", "bonejoint-child", "bone-tumours", "leukaemia-lymphoma", "restless-legs", "knee-pain-adult", "anaemia-child", "clubfoot-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Leg pain is common in children and usually benign. The two commonest benign causes are <b>growing pains</b> in younger children and <b>Osgood-Schlatter disease</b> in sporty pre-teens and teenagers. The job is to recognise them confidently — and to spot the child who has something else.${r(1)}${r(3)}</p>
<div class="glance">
<div><h4>Growing pains</h4><p>Ages 3–12 (peak about 6). Both legs, thighs/calves/back of knees, late afternoon or night, gone by morning (Evans; Uziel).</p></div>
<div><h4>Normal child</h4><p>Normal examination, no limp, full activity next day. No tests needed if criteria are met (Evans).</p></div>
<div><h4>Treat growing pains</h4><p>Explain they are harmless; massage and simple analgesia during episodes; daily leg stretches.</p></div>
<div><h4>Osgood-Schlatter</h4><p>Painful bony lump at the tibial tuberosity; girls 8–12, boys 12–15; jumping and kicking sports (Corbi).</p></div>
<div><h4>Treat Osgood</h4><p>Reduce painful activity, ice, quadriceps and hamstring stretching; resolves with skeletal maturity. No steroid injection.</p></div>
<div><h4>Red flags</h4><p>One leg, joint pain, morning pain, limp, swelling, redness, fever, weight loss, night sweats, bruising, reduced activity.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section on growing pains or Osgood-Schlatter. NEML 2025 has <b>paracetamol</b> and <b>ibuprofen</b>. Before calling leg pain 'growing pains' in Bhutan, check the red flags and think of bone and joint infection, TB of bone, rickets and leukaemia — do an FBC if any red flag is present. Osgood-Schlatter is seen in children who play football and other jumping or kicking sports. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Definitions", html: `
${tbl(["Feature", "Growing pains — include", "Growing pains — exclude (think again)"], [
["Nature", "Intermittent; some pain-free days and nights", "Persistent; increasing intensity"],
["Side", "Bilateral", "Unilateral"],
["Site", "Muscles: front of thigh, calf, back of knee", "Joint pain"],
["Timing", "Late afternoon or evening", "Still present next morning"],
["Examination", "Normal", "Swelling, redness, tenderness; trauma or infection; reduced joint movement; limping"],
["Tests", "Normal (if done)", "Abnormal ESR, X-ray, bone scan"],
["Activity", "No limitation", "Reduced physical activity"]])}
<p>Criteria from Evans 2008, Table 1.${r(1)} Growing pains affected 37% of Australian children aged 4–6 in a large community study.${r(1)}</p>
${tbl(["Osgood-Schlatter disease (Corbi 2022)", "Details"], [
["What", "Traction apophysitis: repeated pull of the patellar tendon on the growing tibial tuberosity"],
["Who", "Symptoms usually start 8–12 years in girls, 12–15 in boys; jumping, sprinting, kicking sports"],
["Side", "Bilateral in 20–30%"],
["Course", "About 90% recover with conservative care in about a year; resolves with skeletal maturity; a bony lump may remain"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Growing pains", [F.s("Cause unknown — not linked to growth spurts (peak age ~6 is not a fast-growth phase; Uziel)"), F.a, F.e("Possible: lower pain threshold, muscle fatigue, hypermobility, flat feet"), F.a, F.e("Evening/night muscle ache → resolves by morning")])}
${F.chart("Osgood-Schlatter", [F.s("Growth spurt + strong quadriceps + jumping/kicking"), F.a, F.e("Repeated pull on tibial tuberosity apophysis"), F.a, F.e("Micro-avulsion, inflammation, new bone → painful lump"), F.a, F.e("Apophysis fuses at maturity → pain settles")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Evans 2008", "Uziel 2007 / Corbi 2022", "This guide"], [
["First-line for growing pains", "Muscle stretching (only RCT evidence)", "Explain benign course; massage; analgesics", "Explain + stretches + massage; analgesic for bad nights"],
["Tests for growing pains", "Not needed if criteria met", "Same", "Only if any exclusion feature"],
["Imaging in Osgood", "—", "Clinical diagnosis; X-ray to exclude other causes if severe or atypical", "X-ray if unilateral severe pain, night pain, swelling or trauma"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["", "Growing pains", "Osgood-Schlatter"], [
["Age", "3–12", "Pre-teen and teenage"],
["Pain", "Deep ache in muscles of both legs at night; may wake child; settles with rubbing", "Pain at the tibial tuberosity with running, jumping, kneeling and stairs"],
["Examination", "Completely normal; normal gait", "Tender, sometimes swollen bony lump below the kneecap; pain on resisted knee extension (Corbi)"],
["Next day", "Well and active", "Pain returns with sport"]])}
<p>Always examine both legs, all joints, the hips (referred knee pain), spine and gait; check growth, temperature, pallor, bruising and lymph nodes.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Bone or joint infection", "Fever, one limb, refuses to bear weight, hot swollen joint — urgent"],
["Leukaemia", "Pallor, bruising, bone pain, night pain, lymph nodes, abnormal FBC"],
["Bone tumour (osteoid osteoma, osteosarcoma, Ewing)", "Unilateral, persistent, night pain, swelling (Evans: tumours are unlikely to be bilateral)"],
["Juvenile idiopathic arthritis", "Morning stiffness, joint swelling, limp"],
["Slipped upper femoral epiphysis, Perthes", "Hip or knee pain with limp — examine the hip"],
["Rickets, vitamin D deficiency", "Bowed legs, wide wrists, poor diet or little sunlight"],
["Restless legs syndrome", "Urge to move legs; family history (Uziel)"],
["Hypermobility", "Pain after activity; Beighton score"],
["Sinding-Larsen-Johansson, patellar tendinopathy", "Pain at the lower pole of the kneecap rather than the tibial tuberosity"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Situation", "Tests"], [
["Typical growing pains", "None (Evans)"],
["Any exclusion feature or red flag", "FBC and film, ESR/CRP; X-ray of the painful area; consider vitamin D, calcium, alkaline phosphatase"],
["Typical Osgood-Schlatter", "Clinical diagnosis"],
["Atypical or severe Osgood (one side, night pain, swelling, trauma)", "Knee X-ray (lateral) — excludes fracture, tumour, infection; ultrasound or MRI if needed (Corbi)"]])}
` },

{ id: "staging", title: "Leg pain checker", html: `
<p>Choose the pattern and tick any red flags.</p>
<div class="calc" data-calc="legpainkid"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Growing pains</h4>
<ol>
<li><b>Explain</b> the benign course clearly — this is the most important step and reduces fear (Uziel).${r(2)}</li>
<li><b>Massage</b> and comfort during episodes; warmth.</li>
<li><b>Stretches</b>: in the only RCT, parents did quadriceps, hamstring and calf stretches with the child twice daily (morning and evening) for 10 minutes; Evans recommends this as first-line.${r(1)}</li>
<li><b>Analgesia</b> on bad nights: paracetamol or ibuprofen; on predictably bad nights a long-acting NSAID at bedtime may prevent episodes (Uziel).</li>
<li>Review if the pattern changes or any red flag appears.</li>
</ol>
<h4>Osgood-Schlatter</h4>
<ol>
<li><b>Explain</b> that it settles as the bone matures; the bump may stay (Corbi).${r(3)}</li>
<li><b>Modify activity</b>: reduce jumping and kneeling that hurt; keep active within comfort; a short rest from sport in bad flares.</li>
<li><b>Ice</b> after activity; knee pads for kneeling.</li>
<li><b>Stretching and strengthening</b>: quadriceps, hamstrings and calves.</li>
<li><b>NSAIDs</b> ease pain but do not shorten the course (Corbi).</li>
<li><b>No steroid injection</b> — risks fat atrophy, skin changes and tendon rupture (Corbi).</li>
<li>Surgery only for a painful separate ossicle after growth has finished.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Use", "Notes"], [
[dr("paracetamol"), "Pain on bad nights; Osgood flares", "Dose by weight — see drug card"],
[dr("ibuprofen"), "Pain; bedtime dose on predictably bad nights", "With food; avoid if dehydrated or asthma worsened by NSAIDs"]])}
<p>Doses by weight are on each drug card. Uziel mentions naproxen (not NEML) as a long-acting option.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Under 3 years", "Growing pains are unusual — look harder for another cause"],
["Hypermobile children", "Pain after activity; supportive footwear, strengthening (Uziel)"],
["Young athletes", "Osgood-Schlatter, Sever (heel) apophysitis; manage training load"],
["Family history of restless legs", "Consider restless legs syndrome (Uziel)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["6-year-old wakes crying with both calves aching twice a week, normal by morning", "Growing pains — explain, massage, stretches; no tests"],
["8-year-old with right shin pain at night for 3 weeks, limping", "Not growing pains — X-ray and FBC (tumour, infection)"],
["13-year-old footballer with painful bumps below both knees", "Osgood-Schlatter — activity change, ice, stretches; no injection"],
["5-year-old with leg pain, pallor and bruises", "Urgent FBC — leukaemia"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Growing pains: none physical; sleep disruption and family worry</li><li>Osgood-Schlatter: persistent bony lump, pain on kneeling into adulthood, separate ossicle; rare tibial tuberosity avulsion</li><li>Missed serious disease if red flags are ignored</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Growing pains: review if frequency increases, pain becomes one-sided, or morning pain, limp or systemic symptoms appear. Osgood-Schlatter: review if pain stops sport for long periods or does not improve with care; most settle within about a year (Corbi).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Osgood-Schlatter disease", src: "images/osgood-xray.jpg", mod: "X-ray (lateral knee)", ctx: "Adolescent with anterior knee pain", loc: "Tibial tuberosity", find: "Irregular, fragmented tibial tuberosity with soft-tissue swelling", interp: "Traction apophysitis; X-ray mainly excludes fracture, tumour or infection", by: "Lucien Monfils", page: "https://commons.wikimedia.org/wiki/File:Osgood.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Leg pain in a child", [F.d("Any red flag? (one side, joint, morning, limp, swelling, fever, weight loss, bruising, reduced activity)"), F.a, F.b([["Yes", F.e("FBC, ESR/CRP, X-ray; urgent if fever or not bearing weight")], ["No", F.d("Where is the pain?")]]), F.a, F.b([["Both legs, muscles, evenings", F.ok("Growing pains: explain, massage, stretches")], ["Tibial tuberosity, sport", F.ok("Osgood-Schlatter: activity change, ice, stretches")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling one-sided leg pain 'growing pains'", "Missed tumour or infection", "Use Evans exclusion criteria"],
["Ordering tests for typical growing pains", "Worry, cost", "Criteria met → no tests"],
["Not examining the hip in knee pain", "Missed SUFE or Perthes", "Examine the hip"],
["Steroid injection for Osgood", "Tendon rupture", "Avoid (Corbi)"],
["Stopping all sport", "Deconditioning", "Modify, don't ban"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical time of growing pains?", "Late afternoon or evening/night, gone by morning.")}
${qa("Intern/MO", "Three features that exclude growing pains?", "Unilateral pain, joint pain, pain still present in the morning (also limp, swelling, abnormal tests).")}
${qa("Intern/MO", "Where is the pain in Osgood-Schlatter?", "At the tibial tuberosity, below the kneecap.")}
${qa("Specialist", "Why avoid steroid injection in Osgood-Schlatter?", "Risk of subcutaneous fat atrophy, skin striae and patellar tendon rupture.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Evans AM. Growing pains: contemporary knowledge and recommended practice. J Foot Ankle Res 2008;1:4. <a href="https://doi.org/10.1186/1757-1146-1-4" target="_blank" rel="noopener">doi:10.1186/1757-1146-1-4</a></li>
<li id="ref-2">Uziel Y, Hashkes PJ. Growing pains in children. Pediatr Rheumatol Online J 2007;5:5. <a href="https://doi.org/10.1186/1546-0096-5-5" target="_blank" rel="noopener">doi:10.1186/1546-0096-5-5</a></li>
<li id="ref-3">Corbi F, Matas S, Álvarez-Herms J, et al. Osgood-Schlatter disease: appearance, diagnosis and treatment: a narrative review. Healthcare (Basel) 2022;10(6):1011. <a href="https://doi.org/10.3390/healthcare10061011" target="_blank" rel="noopener">doi:10.3390/healthcare10061011</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Evans 2008", "<span class='pass'>Read directly</span>", "Full text: criteria table, stretching RCT"],
["Uziel 2007", "<span class='pass'>Read directly</span>", "Full text: age, treatment, associations"],
["Corbi 2022", "<span class='pass'>Read directly</span>", "Full text: Osgood epidemiology, diagnosis, treatment"],
["Ice, knee pads, surgery for ossicle", "<span class='unv'>Not read</span>", "Common practice; not specified in sources read"],
["Bhutan differential list", "<span class='unv'>Not read</span>", "Local judgement"],
["Drug doses", "<span class='pass'>None given</span>", "Drug cards"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "legpainkid"]], "qc")}` }
]
});
