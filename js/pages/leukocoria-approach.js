/* White pupil (leukocoria) in a child — approach — NEW (batch N-391, 22 Dec 2026). Related: retinoblastoma, cataract, coats-disease, rop-child, toxocariasis, squint-amblyopia, congenital-glaucoma, newborn-examination, childhood-solid-tumours, low-vision. Sources (search summaries): AAFP 2006 (red reflex technique, referral criteria, birth–3 years); EyeWiki Leukocoria (differential, colours, age, B-scan, MRI not CT); AAO EyeNet stepwise approach; Moran CORE leukocoria (urgent referral, 60% cataract); NCBI Bookshelf NBK560794. Flash-photo presentation, retinoblastoma features, sibling screening and cataract timing recalled, marked. Calculator: leucalc. */
registerPage({
id: "leukocoria-approach",
title: "White pupil (leukocoria) in a child — approach",
subtitle: "AAP/AAFP, EyeWiki, AAO EyeNet and Moran CORE (via search summary): any abnormal red reflex needs prompt ophthalmology review (one source — within 1 week; retinoblastoma urgent because untreated it is fatal); red reflex test in a dark room from about 18 inches (45 cm) with both eyes lit together (Brückner); refer for dark spots, dim, white or asymmetric reflex; check at every visit from birth to 3 years; causes — congenital cataract (over 60% of leukocoria in one series: 42% bilateral, 18% unilateral), retinoblastoma, Coats disease, retinopathy of prematurity, toxocariasis, persistent fetal vasculature, Norrie disease; squint can make reflex asymmetric; white reflex typical of retinoblastoma, yellow (xanthocoria) of Coats; mean age retinoblastoma 18 months vs Coats 5 years; family photos show when reflex changed; B-scan shows calcification in retinoblastoma; MRI not CT. Recalled: parent-noticed white glow in flash photos; retinoblastoma also presents with squint, red painful eye, poor vision; family history; never dilate-and-wait; heritable retinoblastoma — screen siblings; congenital cataract — surgery within weeks for visual development.",
age: "Infants and young children (mostly under 5 years)", specs: ["eye","paeds","onc"],
keywords: ["leukocoria","white pupil","white reflex in photo","cat's eye reflex","abnormal red reflex","red reflex test","white glow in eye photo","xanthocoria","white spot in baby's eye"],
related: ["retinoblastoma","cataract","coats-disease","rop-child","toxocariasis","squint-amblyopia","congenital-glaucoma","newborn-examination","childhood-solid-tumours","low-vision"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A white, yellow, dim or unequal pupil reflex in a child — often first seen by parents in flash photos — must be examined by an eye specialist promptly because it may be retinoblastoma, a deadly but curable eye cancer; check the red reflex in a dark room with both eyes lit together, look for squint, and refer the same week (urgently if a white mass, red painful eye or family history); the commonest cause is congenital cataract, which also needs early surgery to save vision.${r(1,2)}</p>
<div class="glance">
<div><h4>Seen</h4><p>Flash photos.</p></div>
<div><h4>Test</h4><p>Red reflex, dark room.</p></div>
<div><h4>Fear</h4><p>Retinoblastoma.</p></div>
<div><h4>Common</h4><p>Cataract.</p></div>
<div><h4>Refer</h4><p>Within 1 week.</p></div>
<div><h4>Image</h4><p>Ultrasound, MRI.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, red reflex testing should be part of newborn and immunisation checks at BHUs and hospitals; take every parent's report of a white glow in a mobile photo seriously and refer to the paediatric ophthalmology service at JDWNRH within a week (same day if a white mass or red painful eye); retinoblastoma treatment usually needs referral abroad through the government referral system ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Retinoblastoma affects about 1 in 15,000–20,000 live births; survival exceeds 95% with early treatment in high-income countries but is much lower where diagnosis is late (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Light reflected from a white structure behind the pupil — lens opacity, tumour, retinal detachment, exudate or fibrous tissue — replaces the normal red-orange choroidal reflex.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Referral timing ranges from "promptly" to "within 1 week"; suspected retinoblastoma is always urgent.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>White (retinoblastoma, cataract) or yellow (Coats) pupil; dim or asymmetric reflex.</li><li>Squint, poor fixation, nystagmus (bilateral visual loss).</li><li>Red painful eye, proptosis, raised pressure (advanced retinoblastoma).</li><li>Prematurity (ROP), puppy contact (toxocara), small eye (PFV).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Cause", "Clue"], [["Congenital cataract", "Lens opacity, often bilateral, from birth"],["Retinoblastoma", "Around 18 months, white mass, calcification, family history"],["Coats disease", "Boy around 5 years, one eye, yellow exudates"],["Retinopathy of prematurity", "Preterm, low birth weight, bilateral"],["Toxocariasis", "Older child, puppy contact, granuloma"],["Persistent fetal vasculature", "Small eye, one side, from birth"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Red reflex (Brückner) test; visual behaviour; squint check.</li><li>Specialist: dilated fundus examination (often under anaesthesia), B-scan ultrasound (calcification).</li><li>MRI orbits and brain (avoid CT — radiation risk in heritable retinoblastoma).</li><li>Review family photos for when the reflex changed; family history.</li></ul>
` },

{ id: "staging", title: "Leukocoria tool", html: `
<p>Enter age and features: the tool sets referral urgency and likely causes.</p>
<div class="calc" data-calc="leucalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Refer: urgent (days) for suspected retinoblastoma; within 1 week for any abnormal reflex.${r(1,2)}</li><li>Retinoblastoma: specialist centre — chemotherapy (systemic, intra-arterial, intravitreal), focal laser/cryotherapy, enucleation; genetic testing; sibling screening.</li><li>Congenital cataract: surgery within the first weeks (unilateral by about 6 weeks, bilateral by about 10 weeks), then glasses/contacts and patching.</li><li>Coats, ROP, toxocariasis: treat per cause.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Do not give steroids or "eye drops and review" for an unexplained white reflex; dilating drops only by the examiner.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Family history of retinoblastoma: screen from birth.</li><li>Preterm infants: ROP screening programme.</li><li>Children with Down syndrome or metabolic disease: cataract more common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Parent's photo shows white glow, clinic reflex looks normal", "Still refer — intermittent findings occur"],["Red, painful, large eye in a toddler", "Advanced retinoblastoma possible — urgent"],["Family cannot travel for treatment", "Social support, government referral, explain cure is likely if early"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death (untreated retinoblastoma), spread to brain and bone, loss of eye, amblyopia and blindness (cataract, ROP), second cancers in heritable retinoblastoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Specialist schedule per diagnosis; lifelong for heritable retinoblastoma.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("White or abnormal pupil reflex", [F.s("Red reflex, squint, history"), F.a, F.d("White mass, red painful eye or family history?"), F.b([["Yes", F.e("Urgent ophthalmology (days)")], ["No", F.e("Ophthalmology within 1 week")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing a parent's flash photo", "Late retinoblastoma", "Refer"],["Treating as conjunctivitis", "Delay", "Check red reflex"],["CT for suspected retinoblastoma", "Radiation in heritable cases", "Ultrasound and MRI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most feared cause of leukocoria?", "Retinoblastoma.")}
${qa("Intern/MO", "Most common cause?", "Congenital cataract.")}
${qa("Specialist", "Why avoid CT?", "Radiation increases second cancers in heritable retinoblastoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EyeWiki. Leukocoria (via search summary). <a href="https://eyewiki.aao.org/Leukocoria" target="_blank" rel="noopener">AAO</a></li>
<li id="ref-2">AAFP 2006. Red reflex and leukocoria (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2006/0315/p1039.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Red reflex, referral, differential", "<span class='warn'>Search summary</span>", "AAFP/EyeWiki"],["Cataract surgery timing, retinoblastoma care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "leucalc"]], "qc")}
` }
]
});
