/* Positional plagiocephaly and congenital muscular torticollis in infants. NEW disease (batch N-38, 5 Dec 2026).
   Sources read directly: Jung & Yun, Arch Craniofac Surg 2020 (full text: positional plagiocephaly = asymmetric skull deformation without
   craniosynostosis; risk factors first birth, assisted delivery, multiple pregnancy, prematurity, boys, congenital muscular torticollis,
   head position; increased after 1992 supine-sleep campaign; flattening worsens over first 5–6 months; parallelogram skull, ear and face
   shift; natural correction once infant moves, sits, stands, but full correction rare and residual shape persists; X-ray/US/CT if
   craniosynostosis suspected; cranial vault asymmetry 9–12 mm mild–moderate, > 12 mm severe; CVAI > 3.5 severe; early CMT physiotherapy
   before 2 months very effective; ~85% of cranial growth in first 12 months; helmet most effective before 12 months, weak after 12 and
   poor after 18 months; helmet 6–12 months duration, combined with repositioning and physiotherapy); Merck — Craniosynostosis (2026:
   positional plagiocephaly from torticollis or positioning — flattened occiput one side, frontal bossing same side, ear pushed forward,
   orbits symmetric — vs coronal synostosis); APTA CMT clinical practice guideline 2018 (Kaplan et al., full text in PMC: assess all
   newborns for neck/face/cranial asymmetry within first 2 days; refer to physician and physiotherapist as soon as asymmetry noted;
   screen for non-muscular causes; classify severity by age, SCM mass and rotation difference; first-choice intervention — neck PROM,
   neck and trunk AROM, symmetrical movement, environmental adaptations, parent education; discharge when PROM within 5° of other side,
   symmetrical movement, normal development, no head tilt, parents know what to watch; reassess 3–12 months after discharge).
   Bhutan: STG 2024 no section; physiotherapy at district hospitals. Safe sleep: supine (Jung & Yun cite AAP campaign). */
registerPage({
id: "plagiocephaly-torticollis",
title: "Flat Head (Positional Plagiocephaly) and Infant Torticollis",
subtitle: "A baby's head flattened on one side from lying in the same position, often with a tight neck muscle (congenital muscular torticollis). Keep babies on their back to sleep, but vary head position, give supervised tummy time when awake, and start neck physiotherapy early. Refer if the eyes and forehead are asymmetric (possible craniosynostosis) or if it does not improve",
age: "Infants 0–18 months", specs: ["paeds", "neo", "rehab", "nsurg"],
keywords: ["plagiocephaly", "positional plagiocephaly", "flat head syndrome", "deformational plagiocephaly", "brachycephaly", "congenital muscular torticollis", "CMT", "infant torticollis", "wry neck baby", "sternocleidomastoid tumour", "fibromatosis colli", "head tilt baby", "helmet therapy", "cranial orthosis", "tummy time", "craniosynostosis"],
related: ["breastfeeding", "devdelay-child", "growth-monitoring", "hip-child", "child-abuse", "clubfoot-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Positional plagiocephaly</b> is an asymmetric flattening of the skull without fused sutures. It became more common after back-sleeping was promoted to prevent sudden infant death — back-sleeping is still right; the answer is to vary position when awake.${r(1)}</p>
<div class="glance">
<div><h4>Look</h4><p>Flat on one side at the back, same-side forehead forward, same-side ear forward; <b>eyes level</b> (Merck).</p></div>
<div><h4>Torticollis</h4><p>Tight sternocleidomastoid: head tilts to one side, chin turns to the other; sometimes a neck lump.</p></div>
<div><h4>Check every newborn</h4><p>Look for neck, face and head asymmetry in the first 2 days (APTA 2018).</p></div>
<div><h4>Treat early</h4><p>Repositioning, tummy time when awake, neck stretching and strengthening. Physio before 2 months works best.</p></div>
<div><h4>Helmet</h4><p>For severe cases, most effective before 12 months; little effect after 18 months.</p></div>
<div><h4>Refer</h4><p>Orbits or forehead asymmetric, ridge over a suture, worsening despite care → craniosynostosis work-up.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section on plagiocephaly or torticollis. Physiotherapy services exist at district and referral hospitals; teach parents the stretches and positioning at the first visit. Helmet (cranial orthosis) therapy is not available in Bhutan — prevention and early physiotherapy matter even more. Keep the <b>back-to-sleep</b> message: never advise front or side sleeping to correct head shape. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "What it is", html: `
${tbl(["Condition", "Key points"], [
["Positional (deformational) plagiocephaly", "Skull moulded by external pressure; sutures open; skull growth normal (Jung & Yun)"],
["Brachycephaly", "Symmetric flattening of the whole back of the head (lying straight on the back)"],
["Congenital muscular torticollis (CMT)", "Shortened or tight sternocleidomastoid; head tilt to the affected side, chin rotated to the other; may have an SCM mass"],
["Craniosynostosis", "Premature fusion of a suture — skull cannot grow normally; usually surgical (Merck)"]])}
${tbl(["Risk factors for positional plagiocephaly (Jung & Yun 2020)", ""], [
["Birth", "First birth, assisted delivery, birth injury"],
["Baby", "Prematurity, multiple pregnancy, male sex, congenital anomalies"],
["Position", "Congenital muscular torticollis; always lying with the head turned the same way"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Positional plagiocephaly", [F.s("Soft, fast-growing skull + preferred head position (often due to tight SCM)"), F.a, F.e("Constant pressure on one side of the back of the head"), F.a, F.e("Flattening worsens over the first 5–6 months"), F.a, F.e("Parallelogram skull: ear and forehead shift forward on the flat side"), F.a, F.e("Improves once the baby rolls, sits and stands — but full correction is rare")])}
<p>About 85% of skull growth happens in the first 12 months, which is why early correction works and late correction does not (Jung & Yun).${r(1)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Jung & Yun 2020", "APTA 2018 CMT guideline", "This guide"], [
["Main treatment", "Repositioning, physiotherapy, helmet for severe", "Physiotherapy: 5 first-choice components", "Repositioning + physiotherapy for all; helmet referral abroad only if severe and < 12 months"],
["Timing", "Physio before 2 months very effective", "Refer as soon as asymmetry is noted", "Start at diagnosis"],
["Severity grading", "Cranial vault asymmetry (mm) or CVAI", "Age + SCM mass + rotation difference", "Use both where measurable"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Positional plagiocephaly", "Lambdoid/coronal craniosynostosis"], [
["View from above", "Parallelogram: flat back on one side, same-side forehead and ear forward", "Trapezoid (lambdoid) or forehead flattening with raised orbit (coronal)"],
["Eyes", "Symmetric (Merck)", "Asymmetric orbits in coronal synostosis"],
["Suture", "No ridge", "Palpable ridge over the fused suture"],
["Course", "Improves with repositioning", "Progresses"]])}
<p><b>Torticollis examination</b>: head tilt, reduced rotation to one side, SCM lump; examine hips (hip dysplasia is associated), feet, spine and eyes (ocular torticollis); development and symmetry of movement.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Craniosynostosis", "Suture ridge, asymmetric orbits, progressive — imaging and surgical referral"],
["Hip dysplasia", "Associated with CMT — examine hips (see hip page)"],
["Ocular torticollis", "Squint, head tilt to improve vision — eye examination"],
["Cervical spine anomaly (Klippel–Feil)", "Stiff neck, no SCM tightness — X-ray"],
["Neurological cause (posterior fossa tumour)", "Older infant, acute onset, vomiting, abnormal neurology — urgent"],
["Brachial plexus injury, clavicle fracture", "Birth trauma, arm weakness"]])}
<p>APTA 2018: screen every infant for non-muscular causes and refer to the physician when found.${r(3)}</p>
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Situation", "Test"], [
["Typical positional plagiocephaly", "None — clinical diagnosis; measure head (cranial diagonals) to monitor"],
["Possible craniosynostosis", "Skull X-ray; CT with 3D reconstruction; ultrasound of sutures in young infants (Jung & Yun)"],
["SCM mass", "Ultrasound of the neck"],
["Hip asymmetry", "Hip ultrasound (under 6 months) or X-ray"]])}
${tbl(["Measure (Jung & Yun 2020)", "Meaning"], [
["Cranial vault asymmetry (difference between the two diagonals)", "9–12 mm mild–moderate; > 12 mm severe"],
["CVAI = (diagonal difference ÷ shorter diagonal) × 100", "Jung & Yun: > 3.5 = severe — a stricter cut-off than the mm grading; use the mm grade and follow CVAI over time"]])}
` },

{ id: "staging", title: "Severity and plan tool", html: `
<p>Enter the two cranial diagonals (callipers or tape) and the baby's age, and tick the findings.</p>
<div class="calc" data-calc="plagioplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Positional plagiocephaly</h4>
<ol>
<li><b>Back to sleep always</b>; turn the head to alternate sides at each sleep and place toys and light on the non-preferred side.${r(1)}</li>
<li><b>Tummy time</b> while awake and supervised, several times a day; carry the baby in different positions; limit time in car seats and bouncers.</li>
<li><b>Treat torticollis</b> with physiotherapy at the same time — the plagiocephaly will not correct while the neck stays tight.</li>
<li><b>Helmet (cranial orthosis)</b> for severe asymmetry: best started before 12 months, worn for months, with repositioning and physiotherapy (Jung & Yun).</li>
<li>Surgery only for craniosynostosis.</li>
</ol>
<h4>Congenital muscular torticollis (APTA 2018 first-choice intervention)</h4>
<ol>
<li><b>Neck passive range of motion</b> (gentle stretches into rotation and side-bending), taught to parents.${r(3)}</li>
<li><b>Neck and trunk active range of motion</b> — encourage the baby to turn towards the tight side (toys, feeding, voice).</li>
<li><b>Symmetrical movement and development</b> (rolling both ways, reaching with both hands).</li>
<li><b>Environmental adaptations</b> — position of cot, car seat, feeding side.</li>
<li><b>Parent education</b>.</li>
<li>Consult the physician if not progressing as expected (APTA Action Statement 15); surgical release is rare and late.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `<p>No medicines are needed. Treatment is positioning, physiotherapy and, for severe cases, a helmet. Do not use pillows or positioners in the cot — they are a suffocation risk.</p>
${tbl(["Item", "Use"], [
["Physiotherapy", "Stretching, active movement, positioning — first choice for CMT"],
["Cranial orthosis (helmet)", "Severe plagiocephaly before 12 months (not available in Bhutan)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Preterm babies", "Higher risk; plan positioning in the neonatal unit"],
["Twins", "Higher risk (multiple pregnancy)"],
["Babies with developmental delay", "Less movement — persistent flattening; refer early"],
["Babies with CMT", "Examine hips; watch for plagiocephaly and facial asymmetry"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Parents want the baby to sleep on the tummy to round the head", "Explain sudden infant death risk; back to sleep, tummy time when awake"],
["4-month-old with flat right occiput and head always turned right", "Check for right CMT; physiotherapy + repositioning; measure head"],
["Forehead flat on one side with raised eye socket", "Possible coronal synostosis — imaging and neurosurgical referral"],
["10-month-old with severe asymmetry still worsening", "Severe — refer for specialist assessment; helmet only abroad"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Persistent head and facial asymmetry into adulthood (full correction rare)</li><li>Torticollis: persistent head tilt, facial asymmetry, reduced neck movement</li><li>Parental anxiety</li><li>Helmet: skin irritation, cost</li><li>Missed craniosynostosis if not examined carefully</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Re-measure the head and neck movement regularly during the first year. APTA: stop direct physiotherapy when neck range is within 5° of the other side, movement is symmetric, development is normal, there is no head tilt and parents know what to watch for; reassess 3–12 months later.${r(3)}</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Positional plagiocephaly from above", src: "images/plagiocephaly-vertex.jpg", mod: "Clinical photograph", ctx: "Infant, view from above", loc: "Skull", find: "Asymmetric flattening of the back of the head", interp: "Typical deformational plagiocephaly — check ear and forehead position and that the eyes are level", by: "Medical advises (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BB%D0%B0%D0%B3%D0%B8%D0%BE%D1%86%D0%B5%D1%84%D0%B0%D0%BB%D0%B8%D1%8F.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Baby with flat head or head tilt", [F.s("Examine: view from above, ears, forehead, eyes, sutures, neck rotation, hips"), F.a, F.d("Ridge over suture or asymmetric orbits?"), F.a, F.b([["Yes", F.e("Imaging; refer for craniosynostosis")], ["No", F.ok("Positional: back to sleep, alternate sides, tummy time")]]), F.a, F.d("Tight neck / reduced rotation?"), F.a, F.b([["Yes", F.e("Physiotherapy now (APTA 5 components)")], ["No", F.ok("Repositioning; re-measure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Telling parents to put the baby on the tummy to sleep", "Sudden infant death risk", "Back to sleep; tummy time awake"],
["Treating the head and ignoring the neck", "Asymmetry persists", "Examine and treat CMT"],
["Waiting until after 12 months", "Skull growth slows — little correction", "Act early"],
["Missing craniosynostosis", "Delayed surgery", "Check orbits and sutures"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Shape of the skull in positional plagiocephaly from above?", "Parallelogram — flat occiput and forward ear and forehead on the same side.")}
${qa("Intern/MO", "Feature that suggests craniosynostosis instead?", "Asymmetric orbits or a palpable suture ridge; progressive deformity.")}
${qa("Intern/MO", "Joint to examine in every baby with torticollis?", "The hips (hip dysplasia).")}
${qa("Specialist", "Cranial vault asymmetry (diagonal difference) defining severe plagiocephaly?", "More than 12 mm (9–12 mm mild–moderate).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Jung BK, Yun IS. Diagnosis and treatment of positional plagiocephaly. Arch Craniofac Surg 2020;21(2):80–86. <a href="https://doi.org/10.7181/acfs.2020.00059" target="_blank" rel="noopener">doi:10.7181/acfs.2020.00059</a></li>
<li id="ref-2">Craniosynostosis. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-craniofacial-anomalies/craniosynostosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Kaplan SL, Coulter C, Sargent B. Physical therapy management of congenital muscular torticollis: a 2018 evidence-based clinical practice guideline from the APTA Academy of Pediatric Physical Therapy. Pediatr Phys Ther 2018;30(4):240–290. <a href="https://doi.org/10.1097/PEP.0000000000000544" target="_blank" rel="noopener">doi:10.1097/PEP.0000000000000544</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Jung & Yun 2020", "<span class='pass'>Read directly</span>", "Full text (PMC7206465)"],
["Merck craniosynostosis", "<span class='pass'>Read directly</span>", "Positional vs coronal features"],
["APTA CMT guideline 2018", "<span class='pass'>Read directly</span>", "Full text (PMC8568067): action statements"],
["Tummy time, car-seat limits, cot positioners advice", "<span class='unv'>Not read</span>", "Standard safe-sleep practice; not in sources read"],
["Hip dysplasia association, ocular torticollis", "<span class='unv'>Not read</span>", "APTA screens for associated conditions; specifics not extracted"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "plagioplan"]], "qc")}` }
]
});
