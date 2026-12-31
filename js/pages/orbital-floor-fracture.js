/* Orbital floor (blowout) fracture — NEW (batch N-392, 22 Dec 2026). Related: maxillofacial-fractures, eye-injury, traumatic-optic-neuropathy, diplopia-approach, ocular-motor-palsies, headinjury-adult, headinjury-child, nasal-fracture, orbital-cellulitis, trauma-adult. Sources (search summaries): StatPearls Orbital floor fracture (NBK534825 — relative indications); EyeWiki White-eyed blowout fracture; AAO EyeNet "Orbital floor fracture repair: when less is more" (operate within hours for entrapment/oculocardiac reflex; 24–48 h; no hard data for 2-week window); Cleveland Clinic paediatric trapdoor; PMC reviews. Mechanism, clinical signs, CT findings, globe exam, advice, antibiotic/steroid use and delayed repair thresholds recalled, marked. Calculator: ofxcalc. */
registerPage({
id: "orbital-floor-fracture",
title: "Orbital floor (blowout) fracture",
subtitle: "StatPearls NBK534825, EyeWiki white-eyed blowout, AAO EyeNet and reviews (via search summary): relative indications for early surgery — entrapment without vital-sign instability, persistent diplopia, enophthalmos, hypoglobus, more than 50% of floor disrupted; clear indications for immediate surgery — entrapment and large fractures with impending enophthalmos; muscle entrapment or oculocardiac reflex → operate within hours; best motility outcomes with surgery within 24–48 h for entrapment; no hard data for a 2-week window otherwise; children's flexible bone forms a trapdoor that traps tissue — white-eyed blowout with minimal external signs, diplopia, restricted upgaze. Recalled: blow from fist/ball to orbit raises pressure, thin floor (and medial wall) breaks; features — periorbital bruising, diplopia (especially upgaze), infraorbital numbness (cheek, upper lip, teeth), enophthalmos, subcutaneous emphysema after nose-blowing; oculocardiac reflex — bradycardia, nausea, vomiting, syncope; CT orbits (coronal) — \"teardrop sign\", muscle in fracture; examine globe for injury (rupture, hyphaema, retinal detachment, traumatic optic neuropathy) — ophthalmology review in all; advice — no nose blowing, ice, head elevation; antibiotics often given (sinus communication) though evidence limited; short oral steroid to reduce swelling used by some; non-urgent repair at 1–2 weeks if enophthalmos over 2 mm or persistent diplopia after swelling settles.",
age: "All ages (young men from assault/sport; children have trapdoor fractures)", specs: ["eye","surg","emerg","ent"],
keywords: ["orbital floor fracture","blowout fracture","blow out fracture","orbital fracture","trapdoor fracture","white eyed blowout","double vision after punch","eye socket fracture","infraorbital numbness","entrapment inferior rectus"],
related: ["maxillofacial-fractures","eye-injury","traumatic-optic-neuropathy","diplopia-approach","ocular-motor-palsies","headinjury-adult","headinjury-child","nasal-fracture","orbital-cellulitis","trauma-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Double vision (especially looking up), numbness of the cheek and upper lip, and a sunken eye after a punch or ball to the eye suggest an orbital floor (blowout) fracture; check the eye itself for serious injury, get a CT of the orbits, and tell the patient not to blow the nose; a child with a white, quiet-looking eye who vomits, has a slow pulse or cannot look up has a trapped muscle and needs surgery within hours, while most adults are reviewed after the swelling settles and repaired at 1–2 weeks only if double vision or a sunken eye persists.${r(1,2)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Diplopia, cheek numb.</p></div>
<div><h4>Image</h4><p>CT orbit.</p></div>
<div><h4>Advice</h4><p>No nose blowing.</p></div>
<div><h4>Emergency</h4><p>Trapped muscle (child).</p></div>
<div><h4>Reflex</h4><p>Slow pulse, vomiting.</p></div>
<div><h4>Later</h4><p>Repair if sunken.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, orbital fractures follow falls, road accidents, assaults and archery or sport injuries; check pupils and vision, give "no nose blowing" advice, and refer to JDWNRH (CT, ophthalmology, maxillofacial surgery); a child with a white eye, vomiting or bradycardia after an eye injury needs urgent same-day transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Orbital floor fractures are among the commonest facial fractures; the medial wall often breaks too (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A blow raises pressure in the orbit (hydraulic theory) or buckles the rim, breaking the thin floor above the maxillary sinus; fat and the inferior rectus can herniate or be trapped, and the infraorbital nerve in the floor is bruised. In children the elastic bone snaps back like a trapdoor, strangling trapped muscle.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of non-urgent repair: many surgeons operate within 2 weeks, but there are no hard data that a 2-week window improves outcomes.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Periorbital swelling and bruising, subconjunctival haemorrhage.</li><li>Diplopia, restricted upgaze (or downgaze), pain on eye movement.</li><li>Infraorbital numbness (cheek, side of nose, upper lip, upper teeth).</li><li>Enophthalmos, hypoglobus (may be hidden by swelling at first); surgical emphysema after nose-blowing.</li><li>Oculocardiac reflex: bradycardia, nausea, vomiting, faintness — especially children.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Orbital haematoma / retrobulbar haemorrhage", "Proptosis, tense orbit, falling vision — emergency"],["Globe rupture", "Very poor vision, irregular pupil, soft eye"],["Nerve palsy (III, IV, VI)", "Diplopia pattern by nerve, no restriction on forced duction"],["Zygomatic complex fracture", "Flat cheek, step at rim, trismus"],["Head injury vomiting", "Vomiting from brain injury — CT head"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Visual acuity, pupils (RAPD), eye movements, Hess/diplopia charting, sensation, exophthalmometry.</li><li>CT orbits with coronal views (teardrop sign, muscle position, floor defect size); CT head if indicated.</li><li>Ophthalmology review for globe injury (hyphaema, retinal tear, optic neuropathy).</li></ul>
` },

{ id: "staging", title: "Orbital fracture tool", html: `
<p>Enter findings: the tool sets the urgency of surgical review.</p>
<div class="calc" data-calc="ofxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Advice: no nose blowing for 2–3 weeks, ice packs, sleep head up; nasal decongestant.${r(1,2)}</li><li>Antibiotic (e.g. ${dr("coamoxiclav")}) often given when the fracture opens into the sinus; evidence limited.</li><li>Immediate surgery (within hours): trapped muscle with oculocardiac reflex or white-eyed trapdoor fracture in a child.</li><li>Early surgery (days): large floor defect (over 50%) with early enophthalmos or hypoglobus.</li><li>Review at 1–2 weeks: repair if enophthalmos over 2 mm or persistent diplopia in primary or reading gaze.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia (${dr("paracetamol")}, ${dr("ibuprofen")}); ${dr("ondansetron")} for oculocardiac nausea while arranging surgery; a short course of oral ${dr("prednisolone")} is used by some surgeons to reduce swelling.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: trapdoor fractures may look minor — vomiting and restricted upgaze are surgical emergencies.</li><li>Older adults: falls; check anticoagulation and other injuries.</li><li>Divers and pilots: avoid pressure changes until healed.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child vomiting after ball to eye, eye looks white", "White-eyed blowout — urgent CT and surgery"],["Severe swelling, diplopia hard to assess", "Re-examine at 7–10 days"],["Sneezed, sudden eyelid swelling and crackling", "Surgical emphysema — reassure, antibiotics, avoid blowing"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent diplopia, enophthalmos, infraorbital numbness, orbital infection, retrobulbar haemorrhage, implant problems after repair.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmology/maxillofacial review at 1–2 weeks; orthoptic follow-up for diplopia.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blow to orbit with diplopia", [F.s("Globe exam, CT orbits"), F.a, F.d("Trapped muscle, oculocardiac reflex?"), F.b([["Yes", F.e("Surgery within hours")], ["No", F.e("No nose blowing; review 1–2 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating child's vomiting as concussion only", "Muscle ischaemia", "Check upgaze, CT orbit"],["Missing globe injury", "Blindness", "Ophthalmology in all"],["Early repair decision under heavy swelling", "Over-/under-treatment", "Reassess after swelling settles"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which nerve causes cheek numbness?", "Infraorbital nerve.")}
${qa("Intern/MO", "Immediate surgical indication?", "Entrapment with oculocardiac reflex, especially white-eyed blowout in children.")}
${qa("Specialist", "Indications for delayed repair?", "Enophthalmos > 2 mm or persistent diplopia after swelling settles.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Orbital floor fracture (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK534825/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">AAO EyeNet. Orbital floor fracture repair: when less is more (via search summary). <a href="https://aao.org/eyenet/article/orbital-floor-fracture-repair-when-less-is-more" target="_blank" rel="noopener">AAO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgical indications, timing, trapdoor", "<span class='warn'>Search summary</span>", "StatPearls/AAO/EyeWiki"],["Signs, CT, advice, 2 mm threshold", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ofxcalc"]], "qc")}
` }
]
});
