/* Post-tonsillectomy haemorrhage — NEW (batch N-142, 22 Dec 2026). Related: tonsillopharyngitis, adenoid-snoring-child, peritonsillar-abscess, shock-child, transfusion-adult, epistaxis-child. Sources (search summaries): RCEMLearning post-tonsillectomy bleed module (senior/ENT early; IV tranexamic acid 15 mg/kg child or 1 g adult; nebulised TXA temporising; suction under direct vision; herald bleeds observed/admitted per ENT UK pathway); Perth Children's Hospital and Royal Victorian Eye and Ear guidelines (no direct TXA evidence but general surgical benefit); Children's Minnesota (avoid ibuprofen in bleeding patient). Marked: hydrogen peroxide gargle, positioning (expert). Calculator: ptbleed. */
registerPage({
id: "post-tonsillectomy-haemorrhage",
title: "Post-tonsillectomy haemorrhage",
subtitle: "Bleeding within 24 hours (primary) or days 5–10 (secondary, often with infection). Every bleed, including a small \"herald\" bleed, needs ENT review; children can lose a dangerous volume quietly by swallowing blood.",
age: "Children and adults", specs: ["ent","emerg","paeds"],
keywords: ["post-tonsillectomy bleed","tonsillectomy haemorrhage","secondary haemorrhage tonsil","herald bleed","tonsil bed bleeding"],
related:["tonsillopharyngitis","adenoid-snoring-child","peritonsillar-abscess","shock-child","transfusion-adult","epistaxis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Call senior help and ENT <b>early</b>; give tranexamic acid (IV 15 mg/kg child, 1 g adult; nebulised as a bridge); admit even small herald bleeds.${r(1)}</p>
<div class="glance">
<div><h4>Primary</h4><p>&lt; 24 h.</p></div>
<div><h4>Secondary</h4><p>Day 5–10.</p></div>
<div><h4>Herald</h4><p>Admit.</p></div>
<div><h4>TXA</h4><p>IV / neb.</p></div>
<div><h4>Sit up</h4><p>Lean forward.</p></div>
<div><h4>Theatre</h4><p>If continuing.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Tonsillectomy is done at JDWNRH and regional referral hospitals; patients from distant districts should be told to come to the nearest hospital immediately for any bleeding and may need transfer for theatre ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Timing", "Cause"], [["Primary", "&lt; 24 h", "Surgical — vessel"],["Secondary", "Day 5–10 (up to 2 weeks)", "Slough separation, infection"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>The fibrinous slough over the tonsil bed separates around day 5–10, exposing vessels; infection increases risk.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>TXA has no direct trial evidence in post-tonsillectomy bleeding but strong evidence in surgical bleeding generally.${r(2)} Hydrogen peroxide gargles and adrenaline-soaked swabs are local practices ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Fresh blood from mouth, haematemesis of swallowed blood, frequent swallowing in a child.</li><li>Tachycardia, pallor; hypotension is late in children.</li><li>Clots in the tonsillar fossa.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Blood from nose", "Adenoidectomy bed / epistaxis"],["Coagulopathy history", "VWD, haemophilia"],["Vomiting dark blood", "Swallowed blood"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, group and crossmatch, coagulation.</li><li>Do not delay treatment for tests in active bleeding.</li></ul>
` },

{ id: "staging", title: "Severity tool", html: `
<p>Enter features: the tool grades the bleed and gives the TXA dose (RCEM; grading expert).</p>
<div class="calc" data-calc="ptbleed"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sit up, lean forward, spit not swallow; suction under direct vision.${r(1)}</li><li>IV access ×2, fluids/blood as needed.</li><li>Tranexamic acid IV; nebulised TXA as temporising measure.${r(1)}</li><li>Remove clot if safe and experienced; pressure with swab ± adrenaline (ENT) ${LB.exp()}.</li><li>Continuing bleeding → theatre (anaesthetist experienced with bleeding airway).</li><li>Secondary bleed: IV antibiotics ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("tranexamic_acid")} 15 mg/kg IV (max 1 g); ${dr("amoxicillin")}/co-amoxiclav for secondary bleed ${LB.exp()}; avoid ${dr("ibuprofen")} in active bleeding.${r(3)}</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: small blood volume (~80 mL/kg) — 200 mL is significant in a 15 kg child ${LB.exp()}.</li><li>Bleeding disorders: haematology input.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child day 7, spat out a teaspoon of blood, now stopped", "Herald bleed — admit, observe, antibiotics"],["Adult day 1, continuous bleeding, HR 130", "Resuscitate, TXA, theatre"],["Child vomited dark blood, pale, tachycardic", "Swallowed blood — significant bleed"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypovolaemic shock, aspiration, airway obstruction, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Observe at least 24 h after a herald bleed ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bleeding after tonsillectomy", [F.s("Sit up, suction, IV access, ENT call"), F.a, F.e("TXA IV ± nebulised"), F.a, F.d("Stopped?"), F.b([["Yes", F.e("Admit, observe, antibiotics if secondary")], ["No", F.e("Theatre")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Sending herald bleed home", "Major bleed follows", "Admit"],["Waiting for hypotension in child", "Late sign", "Tachycardia, swallowing"],["Lying patient flat", "Aspiration", "Sit up, lean forward"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Secondary bleed timing?", "Day 5–10.")}
${qa("Intern/MO", "TXA IV dose child?", "15 mg/kg (max 1 g).")}
${qa("Specialist", "Herald bleed management?", "Admit and observe under ENT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCEMLearning. Post-tonsillectomy bleed — management (via search summary). <a href="https://www.rcemlearning.co.uk/modules/post-tonsillectomy-bleed/lessons/management-general-and-specific-6/" target="_blank" rel="noopener">rcemlearning.co.uk</a></li>
<li id="ref-2">Royal Victorian Eye and Ear Hospital. Post-tonsillectomy bleeding guideline (via search summary). <a href="https://eyeandear.org.au/wp-content/uploads/2021/11/Post-Tonsillectomy-Bleeding-Clinical-Practice-Guideline.pdf" target="_blank" rel="noopener">eyeandear.org.au</a></li>
<li id="ref-3">Children's Minnesota. Post-tonsillectomy hemorrhage (via search summary). <a href="https://www.childrensmn.org/references/cds/post-tonsillectomy-hemorrhage.pdf" target="_blank" rel="noopener">childrensmn.org</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["RCEM/hospital guidelines", "<span class='warn'>Search summary</span>", "Management"],["Grading, local measures", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ptbleed"]], "qc")}
` }
]
});
