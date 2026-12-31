/* Gunshot wounds — NEW (batch N-385, 22 Dec 2026). Related: trauma-adult, trauma-child, abdominal-trauma, thoracic-trauma, penetrating-neck-injury, peripheral-vascular-injury, hollow-viscus-injury, major-haemorrhage, tetanus-adult, lead-poisoning. Sources (search summaries): Selective non-operative management of abdominal gunshot wounds — 1,856-patient series and low-volume centre study (Creighton research works; JAMA Surgery abstract); penetrating abdominal injury review (PMC2674409, Scand J Trauma 17:19); gunshot wound management review (PMC1422030 — ballistics, shotgun, tissue excision); UCT thesis; PMC9462949. ATLS, haemorrhage control, chest drain thresholds, CT trajectory, extremity care, antibiotics, tetanus, retained bullets, forensic duties recalled, marked. Calculator: gswcalc. */
registerPage({
id: "gunshot-wounds",
title: "Gunshot wounds",
subtitle: "Reviews and series (via search summary): selective non-operative management (SNOM) of abdominal gunshot wounds is safe in haemodynamically stable patients without peritonitis in trauma centres (1,856-patient series; also feasible in low-volume centres), though routine laparotomy is still common worldwide and the topic remains controversial; SNOM requires serial examination — failure signs are new or spreading abdominal tenderness and unexplained fall in haematocrit or blood pressure; wound ballistics — tissue damage depends on energy transfer, a close-range shotgun can behave like a high-velocity wound, and viable tissue should not be excised just because the weapon was high-velocity. Recalled: ATLS, haemorrhage control (direct pressure, tourniquet, wound packing), permissive hypotension until control, massive transfusion and tranexamic acid; count holes and trajectory, log-roll; unstable with abdominal wound → laparotomy; chest → chest drain, thoracotomy if > 1500 mL or ongoing; CT trajectory in stable; low-velocity extremity wounds without fracture/vascular injury — local wound care, outpatient; vascular hard signs → surgery; antibiotics for fractures/bowel injury (cefazolin; add metronidazole for bowel), tetanus; retained bullets usually left (except intra-articular, lead toxicity); document and preserve forensic evidence, police reporting per law;",
age: "All ages", specs: ["emerg","surg","ortho"],
keywords: ["gunshot wound","bullet wound","firearm injury","shotgun injury","ballistic injury","air gun pellet","penetrating trauma gun","retained bullet","hunting accident","GSW"],
related: ["trauma-adult","trauma-child","abdominal-trauma","thoracic-trauma","penetrating-neck-injury","peripheral-vascular-injury","hollow-viscus-injury","major-haemorrhage","tetanus-adult","lead-poisoning"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Gunshot wounds range from a minor pellet in the skin to fatal torso bleeding — the injury depends on the energy and path, not the size of the hole: control bleeding (pressure, packing, tourniquet), follow ATLS, count wounds and imagine the trajectory, send unstable torso wounds straight to theatre, use CT and serial examination for stable patients (some abdominal wounds can be managed without surgery), check limbs for vascular injury and fractures, give tetanus and antibiotics where needed, and preserve forensic evidence.${r(1,2)}</p>
<div class="glance">
<div><h4>First</h4><p>Stop bleeding.</p></div>
<div><h4>Look</h4><p>Count holes, path.</p></div>
<div><h4>Unstable</h4><p>Theatre.</p></div>
<div><h4>Stable</h4><p>CT, serial exam.</p></div>
<div><h4>Limbs</h4><p>Pulses, X-ray.</p></div>
<div><h4>Legal</h4><p>Document.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, gunshot injuries are uncommon and mostly from hunting or air guns; stabilise and refer torso or vascular wounds to JDWNRH or a regional referral hospital with surgical capacity, give tetanus prophylaxis, and follow Royal Bhutan Police reporting requirements ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Torso gunshot wounds have high mortality from haemorrhage; extremity wounds are commonest (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Permanent cavity (crush), temporary cavity (stretch, worse with high energy), fragmentation and secondary missiles; contamination with clothing.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine laparotomy vs selective non-operative management.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Entry/exit wounds (not reliable to distinguish).</li><li>Shock, peritonitis, haemothorax, vascular hard signs (pulsatile bleeding, expanding haematoma, absent pulses, bruit/thrill).</li><li>Neurological deficit (spine, nerve).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stab wounds, blast fragments, nail-gun injuries.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FAST, CXR, pelvic X-ray; CT trajectory in stable patients.</li><li>X-rays to locate projectiles (mark wounds with clips).</li><li>ABI for limbs; CT angiography; Hb, crossmatch, lactate.</li></ul>
` },

{ id: "staging", title: "GSW tool", html: `
<p>Enter findings: the tool suggests disposition.</p>
<div class="calc" data-calc="gswcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Haemorrhage control; permissive hypotension; massive transfusion; TXA.${r(1,2)}</li><li>Abdomen: unstable/peritonitis/evisceration → laparotomy; stable → CT and serial exams in capable centre.</li><li>Chest: drain; thoracotomy for large/ongoing bleeding.</li><li>Limbs: vascular repair for hard signs; fracture care with antibiotics; simple soft-tissue wounds — irrigate, leave open.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")}; ${dr("cefazolin")} (fractures), add ${dr("metronidazole")} for bowel injury; ${dr("tetanus_ig")}; ${dr("morphine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: smaller volumes, early senior input.</li><li>Pregnancy: fetal assessment; uterine injury.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Air-gun pellet in thigh, pulses normal", "X-ray, wound care, leave pellet"],["Stable abdominal GSW, mild tenderness", "CT, serial exams in trauma centre"],["Hypotensive chest GSW", "Chest drain, theatre"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, infection, compartment syndrome, lead toxicity (retained in joints), PTSD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Wound review, rehabilitation, mental health.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Gunshot wound", [F.s("Haemorrhage control, ATLS"), F.a, F.d("Unstable or peritonitis?"), F.b([["Yes", F.e("Theatre")], ["No", F.e("CT, serial exams")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling entry/exit wounds", "Legal errors", "Describe, don't label"],["Missing second wound", "Missed injury", "Log-roll, full exposure"],["Closing contaminated wounds", "Infection", "Leave open"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main determinant of tissue damage?", "Energy transferred.")}
${qa("Intern/MO", "Hard signs of vascular injury?", "Pulsatile bleeding, expanding haematoma, absent pulse, bruit/thrill.")}
${qa("Specialist", "SNOM failure signs?", "New/spreading tenderness, falling Hb or BP.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Selective non-operative management of abdominal gunshot wounds (via search summary). <a href="https://researchworks.creighton.edu/esploro/outputs/journalArticle/Selective-nonoperative-management-in-1856-patients/991005928588202656" target="_blank" rel="noopener">Creighton</a></li>
<li id="ref-2">Gunshot wound management review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1422030/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SNOM, ballistics", "<span class='warn'>Search summary</span>", "Series, reviews"],["ATLS steps, antibiotics, forensic", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gswcalc"]], "qc")}
` }
]
});
