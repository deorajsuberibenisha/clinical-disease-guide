/* Nasal fracture — NEW (batch N-282, 22 Dec 2026). Related: maxillofacial-fractures, epistaxis-adult, epistaxis-child, nasal-septum-disorders, headinjury-adult, trauma-adult, eye-injury, nasal-obstruction, dental-trauma, sports-concussion. Sources: no search run for this topic this batch — content recalled from ENT UK/BAO-HNS guidance on nasal fracture management, Kelley BP, et al. Nasal fractures review (2017), NICE CKS-style primary care guidance, Royal College of Emergency Medicine teaching resources, marked. Calculator: nasalfxcalc. */
registerPage({
id: "nasal-fracture",
title: "Nasal fracture",
subtitle: "The commonest facial fracture, from assault, sport, falls or road traffic collisions. The diagnosis is clinical: X-rays are not needed for isolated nasal injury. Assess (recalled, ENT UK/BAO guidance): Exclude more serious injury: head injury and cervical spine (if mechanism suggests), other facial fractures (orbit: diplopia, restricted eye movement, infraorbital numbness; zygoma; maxilla: malocclusion, mobile midface; naso-orbito-ethmoid: telecanthus, CSF rhinorrhoea), and eye injury; Epistaxis: usually stops; manage with pressure and packing if persistent; Septal haematoma: must be looked for in every case (a boggy, fluctuant, bluish septal swelling with nasal obstruction). Needs same-day incision and drainage to prevent septal cartilage necrosis, abscess and saddle-nose deformity. More important in children; Open fractures (lacerations over the fracture): clean, close and consider antibiotics; Swelling masks deformity, so review in 5–7 days once swelling settles. Assess deformity, nasal obstruction and patient concern; compare with old photos. Management: No deformity or obstruction: analgesia, ice, head elevation, avoid contact sport for about 2–6 weeks; Cosmetic deformity: closed manipulation under local or general anaesthesia within about 2–3 weeks of injury (ideally 7–14 days in adults; earlier, within about 1 week, in children, since bones unite faster); Late presentation, septal deviation or failed manipulation: septorhinoplasty after 6 months or more; Children: low threshold for ENT review (septal haematoma, growth effects); consider safeguarding with injuries in young children;",
age: "All ages", specs: ["ent","emerg","surg"],
keywords: ["nasal fracture","broken nose","nasal bone fracture clinical diagnosis no x-ray","septal haematoma drainage","saddle nose deformity","closed manipulation reduction nasal fracture timing","review at 5-7 days swelling","naso-orbito-ethmoid fracture","CSF rhinorrhoea facial trauma","epistaxis after nasal trauma","septorhinoplasty","nasal injury children"],
related: ["maxillofacial-fractures","epistaxis-adult","epistaxis-child","nasal-septum-disorders","headinjury-adult","trauma-adult","eye-injury","nasal-obstruction","dental-trauma","sports-concussion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Nasal fracture is a clinical diagnosis (no X-ray) — exclude head, neck, eye and other facial injuries, control bleeding, always inspect for a septal haematoma (same-day drainage), then review at 5–7 days when swelling settles and refer for closed manipulation within ~2 weeks (sooner in children) if there is deformity; late or septal problems need septorhinoplasty after 6 months.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Diagnosis</h4><p>Clinical.</p></div>
<div><h4>X-ray</h4><p>Not needed.</p></div>
<div><h4>Must check</h4><p>Septal haematoma.</p></div>
<div><h4>Review</h4><p>5–7 days.</p></div>
<div><h4>Reduce</h4><p>≤ 2–3 weeks.</p></div>
<div><h4>Children</h4><p>Earlier.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Nasal fractures from falls, archery-ground fights and road crashes in Bhutan can be assessed at district hospitals; refer septal haematoma the same day and deformity within a week to ENT at JDWNRH or regional hospitals for manipulation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common facial injury ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Thin nasal bones and septum fracture with lateral or frontal force.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reduction timing; anaesthesia type.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, swelling, epistaxis, deformity, crepitus, obstruction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Soft-tissue injury only, NOE or orbital fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>None for isolated injury; CT if other facial fractures or head injury suspected.</li></ul>
` },

{ id: "staging", title: "Nasal injury triage", html: `
<p>Tick findings: the tool suggests urgency.</p>
<div class="calc" data-calc="nasalfxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exclude serious injury, drain haematoma, timed manipulation.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")} (if no bleeding concern); ${dr("coamoxiclav")} for open fractures/drained haematoma.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: septal haematoma risk, earlier reduction, safeguarding.</li><li>Anticoagulated: epistaxis control.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Boggy septal swelling, blocked nose", "Same-day ENT drainage"],["Deviated nose day 2, swollen", "Review at 5–7 days"],["Clear nasal drip after injury", "Suspect CSF leak — CT, ENT/neurosurgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Septal abscess, saddle nose, deformity, obstruction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ENT clinic 5–7 days.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nasal injury", [F.s("Exclude head/eye/facial injury"), F.a, F.d("Septal haematoma?"), F.b([["Yes", F.e("Same-day drainage")], ["No", F.e("Review 5–7 d; manipulate if deformed")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ordering nasal X-ray", "No value", "Clinical diagnosis"],["Not checking septum", "Saddle nose", "Always inspect"],["Referring after 3 weeks", "Missed window", "Early review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Need X-ray?", "No.")}
${qa("Intern/MO", "Must-exclude complication?", "Septal haematoma.")}
${qa("Specialist", "Manipulation window?", "Within about 2–3 weeks (earlier in children).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ENT UK. Nasal fracture guidance (recalled, not searched). <a href="https://www.entuk.org/" target="_blank" rel="noopener">ENT UK</a></li>
<li id="ref-2">Kelley BP, et al. Nasal fractures review (2017) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">RCEM Learning. Nasal injuries (recalled). <a href="https://www.rcemlearning.co.uk/" target="_blank" rel="noopener">RCEM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Assessment, timing, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "nasalfxcalc"]], "qc")}
` }
]
});
