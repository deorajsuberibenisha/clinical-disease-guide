/* Penetrating neck injury — NEW (batch N-380, 22 Dec 2026). Related: tracheobronchial-injury, oesophageal-perforation, cervical-artery-dissection, difficult-airway, trauma-adult, shock-adult, stroke-adult, vocal-fold-paralysis, peripheral-vascular-injury, upper-airway-obstruction-adult. Sources (search summaries): Penetrating neck injury reviews (PMC5849205, PMC7397367, PMC3678816 — platysma, hard/soft signs, CTA); NHS Scotland South-East major trauma guideline (CTA when platysma breach uncertain, zones for context, zone I proximal control); FACS no-zone case review; AAST WTA 2022 podium (hard signs, CT use). Airway approach, balloon tamponade, air embolism, NG caution, oesophageal work-up, collar recalled, marked. Calculator: pnicalc. */
registerPage({
id: "penetrating-neck-injury",
title: "Penetrating neck injury",
subtitle: "Reviews and guidelines (via search summary): a wound that breaches platysma is a penetrating neck injury; the \"no zone\" approach — immediate operation for unstable patients or hard signs, CT angiography screening in stable patients — has replaced zone-based mandatory exploration; hard signs — active haemorrhage, expanding/pulsatile haematoma, bruit/thrill, shock, pulse deficit, air bubbling through wound, stridor, extensive surgical emphysema; soft signs — dysphagia, dysphonia, non-expanding haematoma; CTA highly sensitive and specific for vessels and aerodigestive tract; zones still give anatomical context (zone I may need thoracotomy for proximal control); WTA data — CT allowed endovascular or non-operative management in some hard-sign patients; do not probe wounds; visual inspection of platysma is unreliable. Recalled: airway first (early intubation if expanding haematoma; surgical airway ready; avoid paralysis if difficult), direct pressure or Foley catheter balloon tamponade for bleeding; supine/Trendelenburg for venous injury (air embolism); avoid NG tube and coughing; oesophageal injury — contrast swallow/endoscopy; antibiotics and tetanus; spinal cord injury rare in stab wounds — no routine collar;",
age: "Adults and adolescents", specs: ["surg","emerg","ent"],
keywords: ["penetrating neck injury","neck stab wound","neck laceration platysma","zones of neck","no zone approach","expanding neck haematoma","carotid injury","neck wound bleeding","Foley balloon tamponade neck","hard signs neck"],
related: ["tracheobronchial-injury","oesophageal-perforation","cervical-artery-dissection","difficult-airway","trauma-adult","shock-adult","stroke-adult","vocal-fold-paralysis","peripheral-vascular-injury","upper-airway-obstruction-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A neck wound that goes through the thin platysma muscle can injure major vessels, airway or oesophagus — secure the airway early if there is an expanding haematoma or stridor, control bleeding with direct pressure (or a Foley balloon in the wound), keep the patient flat to avoid air embolism, take unstable patients or those with hard signs straight to theatre, and image stable patients with CT angiography; never probe the wound or pass an NG tube blindly.${r(1,2)}</p>
<div class="glance">
<div><h4>Define</h4><p>Breaches platysma.</p></div>
<div><h4>Airway</h4><p>Early if haematoma.</p></div>
<div><h4>Bleeding</h4><p>Pressure, balloon.</p></div>
<div><h4>Hard signs</h4><p>Theatre.</p></div>
<div><h4>Stable</h4><p>CT angiography.</p></div>
<div><h4>Don't</h4><p>Probe wound.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, knife and sickle injuries cause most cases; at district level control bleeding with direct pressure or a Foley balloon, secure the airway if threatened, and refer immediately — do not explore the wound in the emergency room ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Vascular injury in about 20–25%, aerodigestive in about 10% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dense concentration of vessels, airway, oesophagus and nerves in a small space; haematoma can compress the airway.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether all hard-sign patients need immediate exploration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hard: haemorrhage, expanding haematoma, bruit, shock, air bubbling, stridor.</li><li>Soft: dysphagia, hoarseness, haemoptysis, small haematoma, emphysema.</li><li>Neurological deficit (stroke, nerve injury).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Superficial laceration, blunt cerebrovascular injury, laryngeal fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT angiography neck ± chest.</li><li>Contrast swallow/endoscopy for oesophagus; laryngoscopy/bronchoscopy for airway.</li></ul>
` },

{ id: "staging", title: "Neck tool", html: `
<p>Enter findings: the tool suggests the pathway.</p>
<div class="calc" data-calc="pnicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Airway: early intubation by expert; surgical airway ready.${r(1,2)}</li><li>Pressure/Foley balloon tamponade; permissive hypotension until control.</li><li>Unstable/hard signs: theatre.</li><li>Stable: CTA; endovascular or observation per findings.</li><li>Antibiotics, tetanus; repair oesophagus early.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cefazolin")}; ${dr("tranexamic_acid")}; tetanus prophylaxis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: smaller airway; early senior help.</li><li>Gunshot wounds: higher injury rate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Expanding haematoma, voice change", "Intubate now (expert), theatre"],["Stable, platysma breached", "CT angiography"],["Bleeding uncontrolled by pressure", "Foley balloon, theatre"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway loss, exsanguination, stroke, air embolism, mediastinitis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurological and swallowing review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neck wound", [F.s("Airway, bleeding control"), F.a, F.d("Hard signs or unstable?"), F.b([["Yes", F.e("Theatre")], ["No", F.e("CTA if platysma breached")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Probing the wound", "Dislodges clot", "Don't probe"],["Delayed airway", "Obstruction", "Early intubation"],["Head-up with venous injury", "Air embolism", "Keep flat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Defines penetrating neck injury?", "Breach of platysma.")}
${qa("Intern/MO", "Stable patient imaging?", "CT angiography.")}
${qa("Specialist", "Modern approach?", "No-zone, sign-driven management.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Penetrating neck injury review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5849205/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NHS Scotland — Penetrating neck injuries (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/south-east-scotland-major-trauma-guidelines/generalvascularurology/penetrating-neck-injuries-blunt-cerebrovascular-injuries-bcvi/" target="_blank" rel="noopener">NHS Scotland</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["No-zone, hard/soft signs, CTA", "<span class='warn'>Search summary</span>", "Reviews, NHS"],["Airway, balloon, air embolism", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pnicalc"]], "qc")}
` }
]
});
