/* Motion sickness (car, bus, boat, air and screen sickness). NEW disease (batch N-38, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Motion sickness (2026: nausea, vomiting, pallor, sweating, yawning, salivation,
   drowsiness; conflict of vestibular, visual, proprioceptive input; commoner in women and children 2–12, rare < 2 years; less after 50;
   risk factors — poor ventilation/fumes, anxiety, migraine, vestibular disease, pregnancy/hormones; adaptation over days; diagnosis
   clinical; consider stroke/haemorrhage in older adults or new symptoms with neurological signs; prevention better than treatment;
   scopolamine patch behind ear 4 h before, lasts 72 h; oral 1 h before then 8-hourly; not ≤ 12 years; anticholinergic effects,
   confusion in elderly, angle-closure glaucoma; sedating antihistamines (dimenhydrinate, meclizine, cyclizine, diphenhydramine)
   1 h before; nonsedating ones ineffective; promethazine 1 h before then twice daily — not < 2 years; metoclopramide less effective;
   ondansetron not shown to prevent but reasonable for severe vomiting; non-drug — front seat, look at horizon, avoid reading and
   rear-facing seats, recline, ventilation, avoid alcohol and big meals, small bland snacks, adaptation; acupressure bands and ginger
   unproven); Leung & Hon, Drugs Context 2019 (full text: scopolamine 1 mg transdermal patch behind ear; pregnant women susceptible;
   ginger 940 mg vs dimenhydrinate 100 mg study). Bhutan: STG 2024 no section. NEML 2025: promethazine 10 mg tablet and 25 mg/mL
   injection (not for children < 2 years per NEML note), cinnarizine 15 mg tablet, metoclopramide, ondansetron. Scopolamine patch,
   dimenhydrinate, meclizine not on NEML. */
registerPage({
id: "motion-sickness",
title: "Motion Sickness — Travel Sickness",
subtitle: "Nausea, vomiting, pallor and sweating on winding roads, boats, planes or screens, caused by conflicting signals from the inner ear and eyes. Prevention works better than treatment: sit in front, look at the horizon, do not read, keep air fresh, eat lightly, and take a sedating antihistamine (promethazine or cinnarizine) about an hour before travel. New vertigo with neurological signs is not motion sickness",
age: "Children over 2 and adults", specs: ["medicine", "ent", "paeds", "emerg"],
keywords: ["motion sickness", "travel sickness", "car sickness", "bus sickness", "sea sickness", "seasickness", "air sickness", "kinetosis", "vomiting on journey", "winding road nausea", "promethazine travel", "cinnarizine", "scopolamine patch", "hyoscine travel", "virtual reality sickness", "screen sickness"],
related: ["vertigo-adult", "hyperemesis-preg", "altitude-adult", "gastroparesis", "otitis-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Motion sickness is a <b>normal response</b> to certain kinds of motion — almost everyone gets it in rough enough conditions. It happens when the inner ear senses movement that the eyes do not see, or the reverse (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Yawning, salivation, drowsiness, then nausea, pallor, cold sweat, vomiting, dizziness, headache.</p></div>
<div><h4>Who</h4><p>Children 2–12 and women most; rare under 2; less common after 50; worse with migraine, anxiety, pregnancy.</p></div>
<div><h4>Prevent</h4><p>Front seat, look far ahead, no reading or phones, fresh air, light bland food, no alcohol.</p></div>
<div><h4>Medicine</h4><p>Sedating antihistamine <b>1 hour before</b> travel: promethazine or cinnarizine (NEML). Scopolamine patch abroad.</p></div>
<div><h4>Once vomiting</h4><p>Drugs work less well; antiemetic injection or suppository; fluids if prolonged.</p></div>
<div><h4>Red flag</h4><p>Older person, first-ever episode, headache, weakness, speech or vision change → think stroke or bleed.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's long winding mountain roads make car and bus sickness very common, especially in children and pregnant women on long journeys (e.g. Thimphu–Trashigang). Bhutan STG 2024 has no section. NEML 2025 has <b>promethazine</b> (10 mg tablet; 25 mg/mL injection) and <b>cinnarizine 15 mg</b> tablets; the NEML note says promethazine is not recommended for children under 2 years. Drivers must not take sedating drugs. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Causes and risk factors", html: `
${tbl(["Trigger", "Examples (Merck)"], [
["Physical motion", "Car, bus, boat, train, plane, fairground rides"],
["Visual motion without movement", "Video games, virtual reality, films — visually induced motion sickness"],
["Space travel", "Space adaptation syndrome"]])}
${tbl(["Risk factor", "Notes"], [
["Age 2–12, female sex", "Highest susceptibility"],
["Migraine, vestibular disease", "Link with vestibular migraine"],
["Pregnancy, hormonal contraceptives", "Hormonal factors; pregnant women especially susceptible (Leung & Hon)"],
["Anxiety, fear of being sick", "Worsens symptoms"],
["Poor ventilation, fumes, smoke", "Avoid"],
["Alcohol, large meals", "Increase risk"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Sensory conflict", [F.s("Inner ear (semicircular canals, otoliths) senses motion"), F.a, F.e("Eyes or body sense something different"), F.a, F.e("Brain mismatch signal → brainstem, cerebellum, hypothalamus"), F.a, F.e("Vomiting centre: nausea, pallor, sweating, vomiting"), F.a, F.ok("Repeated exposure → adaptation over days")])}
<p>People without working inner ears do not get motion sickness (Merck).${r(1)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "Leung & Hon 2019", "This guide"], [
["Best prevention drug", "Scopolamine (prevention), sedating antihistamines, promethazine", "Scopolamine patch most studied", "In Bhutan: promethazine or cinnarizine (NEML)"],
["Ondansetron", "Not shown to prevent; reasonable for severe vomiting", "—", "Treatment of vomiting only"],
["Ginger, wristbands", "Unproven but harmless", "Ginger compared with dimenhydrinate in small study", "Optional"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Early: yawning, sighing, salivation, drowsiness, stomach awareness. Then: nausea, pallor, cold sweat, vomiting; dizziness, headache, fatigue, poor concentration (Merck).${r(1)}</p>
<p>There is <b>no pain, breathlessness, focal weakness, speech or vision disturbance</b> in motion sickness — these point elsewhere. Symptoms settle soon after motion stops; prolonged vomiting can rarely cause dehydration.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Stroke or brain haemorrhage", "Older person, first episode, severe headache, focal signs (Merck)"],
["Vestibular migraine", "Headache, recurrent vertigo also without travel"],
["Benign paroxysmal positional vertigo, labyrinthitis", "Vertigo with head movement or after viral illness, not travel-bound"],
["Pregnancy nausea", "Morning sickness worsened by travel"],
["Carbon monoxide exposure", "Fumes in vehicle, headache in several travellers"],
["Altitude sickness", "Headache and nausea at altitude even when not moving"],
["Scopolamine toxicity", "Confusion and a fixed dilated pupil after a patch (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>None — the diagnosis is clinical (Merck). Investigate only atypical features: neurological examination and urgent brain imaging if focal signs or severe headache; glucose and electrolytes if prolonged vomiting.${r(1)}</p>` },

{ id: "staging", title: "Travel plan tool", html: `
<p>Choose the traveller and journey; the tool gives a prevention plan.</p>
<div class="calc" data-calc="travelsick"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Before and during travel (Merck)</h4>
<ol>
<li><b>Position</b>: front passenger seat (or drive); middle of a boat near water level; over the wings in a plane; recline with head supported; avoid rear-facing seats.${r(1)}</li>
<li><b>Eyes</b>: look at the horizon or road ahead; no reading, phones or screens.</li>
<li><b>Air</b>: open windows, avoid smoke and fumes.</li>
<li><b>Food</b>: light, bland snacks and small sips; no alcohol or heavy meals; on short trips avoid food altogether.</li>
<li><b>Breaks</b>: stop the vehicle and get fresh air at the first sign of nausea.</li>
<li><b>Adaptation</b>: repeated exposure reduces symptoms (specific to that kind of motion).</li>
<li><b>Medicine</b> for susceptible people: take it <b>before</b> symptoms start — about 1 hour before departure.</li>
</ol>
<h4>When vomiting has started</h4>
<p>Antiemetic by injection or suppository (e.g. promethazine IM, ondansetron); oral fluids in small sips; IV fluids if prolonged (Merck).</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use (Merck)", "Notes"], [
[dr("promethazine") + " (NEML)", "1 h before departure, then twice daily for prevention and treatment", "Sedating; not under 2 years (respiratory depression); weight-based 2–12 years; not for drivers"],
["Cinnarizine 15 mg (NEML)", "Sedating antihistamine before travel", "Drowsiness; dose by drug card"],
["Scopolamine (hyoscine) patch (not NEML)", "1 mg patch behind the ear 4 h before; lasts 72 h (Merck; Leung & Hon)", "Not ≤ 12 years; dry mouth, blurred vision, confusion in elderly; avoid in angle-closure glaucoma; wash hands (pupil dilation)"],
["Dimenhydrinate, meclizine, cyclizine (not NEML)", "1 h before departure", "Sedating antihistamines; non-sedating ones do not work"],
[dr("ondansetron"), "Severe vomiting (does not prevent)", "Treatment only"],
[dr("metoclopramide"), "May help; less effective than promethazine", "Extrapyramidal effects"]])}
<p>Exact doses: see each drug card. Ginger and acupressure bands are unproven but safe.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children 2–12", "Most susceptible; non-drug measures; promethazine weight-based; no scopolamine ≤ 12 years (Merck)"],
["Under 2 years", "Rare; no promethazine"],
["Pregnancy", "Treat as nausea and vomiting of early pregnancy (Merck); non-drug measures first"],
["Older adults", "Anticholinergic confusion, urinary retention; new symptoms — exclude stroke"],
["Drivers, pilots, machine operators", "No sedating drugs"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["8-year-old vomits on every bus trip to Thimphu", "Front seat, look ahead, light snack, breaks; promethazine (weight-based) 1 h before"],
["Pregnant woman travelling 2 days by road", "Non-drug measures; manage as pregnancy nausea; check drug card for safety"],
["70-year-old with first-ever 'car sickness', headache and slurred speech", "Stroke until proven otherwise — urgent assessment"],
["Elderly tourist confused with dilated pupil after a patch", "Scopolamine toxicity — remove patch (also exclude intracranial bleed)"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Dehydration from prolonged vomiting (rare)</li><li>Sedation from medicines — falls, accidents if driving</li><li>Anticholinergic toxicity (confusion, retention, glaucoma)</li><li>Avoidance of travel</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>None usually. Review susceptible travellers before long journeys and adjust the medicine if too sedating. Investigate if symptoms occur without motion.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Neural mismatch model of motion sickness", src: "images/motion-mismatch.png", mod: "Diagram", ctx: "Oman 1982 sensory conflict model", loc: "Brain, inner ear, eyes", find: "Expected sensory signals compared with actual signals", interp: "A mismatch drives nausea; adaptation updates the brain's expectation", by: "ThetaXVIII", page: "https://commons.wikimedia.org/wiki/File:Neural_mismatch_model_of_motion_sickness.png", lic: "CC0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nausea while travelling", [F.d("Neurological signs, severe headache, older first episode?"), F.a, F.b([["Yes", F.e("Not motion sickness — urgent assessment (stroke, bleed)")], ["No", F.s("Motion sickness")]]), F.a, F.d("Already vomiting?"), F.a, F.b([["No", F.ok("Non-drug measures + promethazine/cinnarizine 1 h before next trip")], ["Yes", F.e("Stop, fresh air; antiemetic injection; fluids")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Taking the tablet after vomiting starts", "Poorly absorbed, less effective", "Take 1 h before"],
["Sedating the driver", "Accidents", "Non-drug measures only"],
["Promethazine in a baby under 2", "Respiratory depression", "Avoid"],
["Labelling stroke as motion sickness", "Missed emergency", "Check neurology in older or atypical cases"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Basic mechanism of motion sickness?", "Conflict between vestibular, visual and body-position signals.")}
${qa("Intern/MO", "When should anti-motion-sickness medicine be taken?", "Before symptoms — about 1 hour before departure.")}
${qa("Intern/MO", "Age group most susceptible?", "Children 2–12 years.")}
${qa("Specialist", "Elderly traveller with confusion and fixed dilated pupil?", "Scopolamine toxicity (also exclude intracranial haematoma).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Motion sickness. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/motion-sickness/motion-sickness" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Leung AK, Hon KL. Motion sickness: an overview. Drugs Context 2019;8:2019-9-4. <a href="https://doi.org/10.7573/dic.2019-9-4" target="_blank" rel="noopener">doi:10.7573/dic.2019-9-4</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Full chapter: causes, drugs, non-drug measures"],
["Leung & Hon 2019", "<span class='pass'>Read directly</span>", "Full text (PMC7048153)"],
["Scopolamine patch 1 mg / 72 h", "<span class='pass'>2 sources</span>", "Merck + Leung & Hon"],
["Promethazine and cinnarizine doses", "<span class='unv'>Not read</span>", "Timing from Merck; mg dose from drug cards"],
["Bhutan road examples", "<span class='unv'>Not read</span>", "Local context"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "travelsick"]], "qc")}` }
]
});
