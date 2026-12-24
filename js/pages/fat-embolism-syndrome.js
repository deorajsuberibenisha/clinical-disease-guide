/* Fat embolism syndrome — NEW (batch N-148, 22 Dec 2026, session fac334e4). Sources (search summaries): BJA Education PMC8377378 (multiple long-bone fractures highest risk; respiratory, neurological, dermatological signs; critical care review; early fixation reduces risk; steroid role unclear; fat globules in 98% after femoral fracture); Malaysian Orthop J 2021 PMC8043637 (incidence 0.9–2.2% of long-bone fractures; no validated drug treatment); StatPearls NBK499885 (Gurd and Wilson criteria; risk — closed, multiple fractures, prolonged conservative care); Shaikh JETS 2009 PMC2700578 (triad of skin, brain, lung); PMC6543189 (hypoxia earliest feature, then CNS; may occur after fixation); PubMed 8196970 (diagnosis clinical; supportive care); Wikipedia (about 10% mortality). Bhutan STG: no section found. Marked: steroid prophylaxis (unclear), oxygen targets (expert). */
registerPage({
id: "fat-embolism-syndrome",
title: "Fat Embolism Syndrome",
subtitle: "Breathlessness, confusion and a petechial rash 1–3 days after a long-bone or pelvic fracture. Fat in the blood is almost universal after a femur fracture; the syndrome is uncommon, has no specific drug treatment, and is best prevented by early fracture fixation.",
age: "Mostly young adults after fractures", specs: ["ortho","emerg","resp"],
keywords: ["fat embolism","fat embolism syndrome","FES","Gurd criteria","petechiae after fracture","hypoxia after femur fracture","long bone fracture complication","confusion after fracture"],
related: ["fracture-adult","trauma-adult","ards-adult","vte-adult","compartment-adult","oxygen-therapy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fat emboli occur in nearly all femoral fractures, but the <b>syndrome</b> (lung + brain + skin) occurs in only about 1–2% of long-bone fractures.${r(1,2)} Hypoxia comes first, then confusion, then petechiae, usually 24–72 h after injury.${r(3)} Treatment is supportive; <b>early fixation</b> prevents it.${r(1)}</p>
<div class="glance">
<div><h4>When</h4><p>12–72 h after fracture.</p></div>
<div><h4>First sign</h4><p>Falling SpO₂.</p></div>
<div><h4>Brain</h4><p>Confusion, drowsiness.</p></div>
<div><h4>Skin</h4><p>Petechiae: axilla, chest, conjunctiva.</p></div>
<div><h4>Treat</h4><p>Oxygen, ICU, fix fracture.</p></div>
<div><h4>Prevent</h4><p>Splint, early fixation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Young men with femur and tibia fractures from road crashes and falls, often transferred over long distances in traction or splints, are the group at risk; check SpO₂ regularly during the first 3 days ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Who is at risk", html: `
<ul><li>Multiple long-bone or pelvic fractures; closed femoral shaft fracture.${r(1,4)}</li><li>Delayed or conservative fracture management, moving an unstable fracture.${r(4)}</li><li>Intramedullary reaming, joint replacement; rarely burns, liver injury, pancreatitis.${r(4)}</li></ul>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Marrow fat enters torn veins, lodges in lung capillaries and passes to the brain and skin; free fatty acids then cause inflammatory lung injury.${r(1,5)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Steroids", "Some trials of prophylaxis; role unclear (BJA)", "Not routine " + LB.exp()],["Heparin", "Trialled; no validated benefit", "Only for VTE prophylaxis"],["Diagnostic criteria", "Gurd, Wilson, Schonfeld scores", "Gurd for bedside use"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Breathlessness, tachypnoea, hypoxia (earliest).${r(3)}</li><li>Confusion, agitation, seizures, focal signs.${r(5)}</li><li>Petechial rash over axillae, upper chest, conjunctivae, palate (appears last, fades in days).</li><li>Fever, tachycardia, retinal changes, fat in urine.</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Pulmonary embolism", "Usually later; no petechiae; CTPA"],["Head injury bleed", "CT head"],["Pneumonia/aspiration", "Fever, focal X-ray"],["Hypovolaemia, sepsis", "Shock, lactate"],["Meningococcal rash", "Purpura spreading, sepsis"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Finding"], [["SpO₂, ABG", "Hypoxaemia"],["Chest X-ray", "Bilateral 'snowstorm' infiltrates or normal early"],["CBC", "Anaemia, low platelets"],["CT head / MRI", "Exclude bleed; MRI 'starfield' lesions"],["CTPA", "Exclude PE"]])}
` },

{ id: "staging", title: "Gurd criteria tool", html: `
<p>Tick the major and minor criteria: the tool applies Gurd's rule (≥ 1 major + ≥ 4 minor) and lists actions.</p>
<div class="calc" data-calc="gurdfes"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Oxygen to SpO₂ 94–98%; non-invasive or mechanical ventilation for respiratory failure (lung-protective, see ards-adult).${r(6)}</li><li>Fluids to maintain perfusion without overload; albumin has been used ${LB.exp()}.</li><li>Early ICU/critical care review.${r(1,3)}</li><li>Stabilise and fix the fracture early when the patient is fit.${r(1)}</li><li>VTE prophylaxis; seizure control; supportive neuro care.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
<p>No specific drug. Oxygen is the main treatment. Corticosteroids are not routine (unproven).${r(1,2)} ${dr("enoxaparin")} for VTE prophylaxis when bleeding risk allows.</p>
` },

{ id: "populations", title: "Special groups", html: `
<p>Children: rare. Elderly hip fracture/arthroplasty: think FES with post-operative confusion and hypoxia ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Day 2 after femur fracture: confused, SpO₂ 86%, chest petechiae", "FES likely — oxygen, ABG, CT head, ICU, early fixation"],["Long transfer in skin traction", "Good splintage, SpO₂ checks, avoid repeated manipulation"],["Hypoxia but no rash", "Still consider FES; exclude PE"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ARDS, persistent neurological deficit (usually recovers), death about 10%.${r(7)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Most recover fully; neurology review if deficit persists ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fat embolism", [F.s("Long-bone fracture + new hypoxia/confusion"), F.a, F.s("Exclude PE, head injury, pneumonia"), F.a, F.e("Oxygen, ICU, early fixation")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blaming confusion on alcohol/drugs", "Missed FES", "Check SpO₂ and rash"],["Waiting for petechiae", "Late sign", "Hypoxia first"],["Delayed fixation", "Higher FES risk", "Early fixation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Hypoxia, confusion, petechial rash.")}
${qa("Intern/MO", "Earliest feature?", "Hypoxia.")}
${qa("Specialist", "Best prevention?", "Early stabilisation and fixation of long-bone fractures.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BJA Education. Fat embolism syndrome (PMC8377378) — summary.</li>
<li id="ref-2">Malaysian Orthop J 2021;15(1):1–11 (PMC8043637) — summary.</li>
<li id="ref-3">Retrospective FES series (PMC6543189) — summary.</li>
<li id="ref-4">StatPearls NBK499885; PMC5949181 case report — summaries.</li>
<li id="ref-5">Shaikh N. J Emerg Trauma Shock 2009 (PMC2700578) — summary.</li>
<li id="ref-6">PubMed 8196970 (treatment: pulmonary support) — abstract.</li>
<li id="ref-7">Wikipedia: Fat embolism syndrome (prognosis) — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "Reviews"],["Bhutan STG", "<span class='warn'>No section</span>", "—"],["Steroids", "<span class='warn'>Unproven</span>", "Not routine"],["Calculator", "<span class='pass'>Tested</span>", "gurdfes"]], "qc")}
` }
]
});
