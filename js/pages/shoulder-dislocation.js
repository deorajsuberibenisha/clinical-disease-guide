/* Shoulder dislocation (anterior and posterior glenohumeral) — NEW (batch N-108, 14 Dec 2026).
   Related: shoulder-adult, fracture-adult, trauma-adult, epilepsy-adult, electrical-injury, fracture-rehab, procedural-sedation.
   Sources read: Bhutan STG 2024 13.2 Fractures and dislocations (definition; falls, road accidents, contact sports; reduce; refer) — text
   partly scrambled. Merck Manual Professional, Shoulder dislocations (≥ 95% anterior — abduction/external rotation; posterior from
   seizures, electric shock, ECT; associated rotator cuff tears in older adults, greater tuberosity fracture, axillary nerve neuropraxia,
   brachial plexus injury, recurrence; posterior cannot be excluded without Y view; reduction methods — external rotation (Hennepin),
   FARES, Davos, Stimson (~30 min), traction–countertraction; sling and swathe after). Marked: pre-reduction X-ray exceptions, sling
   duration, recurrence counselling by age, sedation choice (expert). No image used. */
registerPage({
id: "shoulder-dislocation",
title: "Shoulder dislocation",
subtitle: "The shoulder is the joint that dislocates most often — usually forwards after a fall or tackle with the arm raised. Prompt, gentle reduction with good analgesia relieves pain; checking the axillary nerve, excluding fractures and recognising the easily missed posterior dislocation after a seizure are the key safety steps.",
age: "Adolescents and adults", specs: ["emerg", "ortho"],
keywords: ["shoulder dislocation", "dislocated shoulder", "anterior shoulder dislocation", "posterior shoulder dislocation", "glenohumeral dislocation", "shoulder reduction", "Hennepin", "FARES", "Stimson", "Kocher", "axillary nerve", "Hill-Sachs", "Bankart", "recurrent dislocation"],
related: ["shoulder-adult", "fracture-adult", "trauma-adult", "epilepsy-adult", "electrical-injury", "fracture-rehab", "procedural-sedation"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">≥ 95% are <b>anterior</b> (Merck).${r(1)} Check the <b>axillary nerve</b> (deltoid sensation) and pulses, X-ray (AP + Y view) to exclude fracture, reduce gently (external rotation, FARES, Stimson), sling, X-ray again (Merck).${r(1)} After a <b>seizure or electric shock</b> think <b>posterior</b> — missed on a single AP film (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Anterior</h4><p>≥ 95%.</p></div>
<div><h4>Posterior</h4><p>Seizure, shock.</p></div>
<div><h4>Nerve</h4><p>Deltoid patch.</p></div>
<div><h4>X-ray</h4><p>AP + Y view.</p></div>
<div><h4>Reduce</h4><p>Gentle techniques.</p></div>
<div><h4>Sling</h4><p>Then physio.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 (13.2) covers dislocations: reduce and refer as needed ${r(2)}. Archery, football, falls on steep paths and road accidents are common causes ${LB.loc()}. Many health centres can reduce shoulders using gravity-assisted methods (Stimson) with oral/IM analgesia while arranging X-ray at the hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features (Merck)"], [
["Anterior", "Arm abducted, externally rotated; squared-off shoulder, humeral head palpable in front"],
["Posterior", "Arm held adducted, internally rotated; cannot externally rotate; seizures/electric shock"],
["Inferior (luxatio erecta)", "Arm held up above head — rare " + LB.exp()],
["Fracture-dislocation", "Greater tuberosity or humeral neck fracture"]])}
` },

{ id: "patho", title: "Injury", html: `
${F.chart("Anterior dislocation (Merck)", [F.e("Abduction + external rotation force"), F.a, F.e("Capsule tears; labrum (Bankart) and humeral head (Hill–Sachs) damage " + LB.exp()), F.a, F.e("Recurrence, especially in young people")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Practice", "Merck/expert", "This guide"], [
["Pre-reduction X-ray", "Always", "Can skip in recurrent atraumatic young", "X-ray unless clearly recurrent " + LB.exp()],
["Kocher method", "Traditional", "More fractures; gentler methods preferred", "Use external rotation/FARES/Stimson " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Severe pain, arm supported by other hand, loss of rounded shoulder contour (Merck) ${r(1)}.</li>
<li>Test: deltoid sensation (axillary nerve), radial pulse, hand sensation and movement.</li>
<li>Posterior: arm locked in internal rotation; may look nearly normal from the front.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Proximal humerus fracture", "Older, bruising, X-ray"],
["Acromioclavicular dislocation", "Step at AC joint"],
["Clavicle fracture", "Mid-clavicle deformity"],
["Rotator cuff tear", "Weak abduction after reduction (older)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["View", "Use"], [
["AP + scapular Y (or axillary)", "Confirm direction, exclude fracture (Merck)"],
["Post-reduction X-ray", "Confirm reduction, fractures (Merck)"],
["Ultrasound", "Confirmation where X-ray unavailable " + LB.exp()]])}
` },

{ id: "staging", title: "Shoulder dislocation tool", html: `
<p>Enter age, mechanism and findings: the tool gives the likely type, checks and reduction plan (Merck).</p>
<div class="calc" data-calc="shoulderdx"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Analgesia/sedation</h4>
<ul><li>IV ${dr("morphine")} or intra-articular lidocaine (volume in the medicines table). If ${dr("bupivacaine")} is used instead: never above 2 mg/kg or 150 mg; procedural sedation with ${dr("ketamine")} or ${dr("midazolam")} where trained (see procedural-sedation) ${LB.exp()}.</li></ul>
<h4>Reduction techniques (Merck)</h4>
<ul>
<li>External rotation (Hennepin): elbow at side flexed 90°, slowly rotate outward.</li>
<li>FARES: gentle traction with vertical oscillation while abducting.</li>
<li>Stimson: prone with arm hanging and 2–5 kg weight for ~30 minutes.</li>
<li>Traction–countertraction with a sheet around the chest.</li>
</ul>
<h4>After (Merck)</h4>
<ul><li>Sling and swathe; recheck nerve and pulses; X-ray; physiotherapy; orthopaedic follow-up for young/recurrent or fracture.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("morphine"), "0.1 mg/kg IV titrated", "Analgesia"],
["Lidocaine 1%, plain", "10–20 mL intra-articular; never above 3 mg/kg or 200 mg. 50 kg: 150 mg = 15 mL", "Intra-articular block " + LB.exp() + ". Limit: <a href='#/d/local-anaesthetic-toxicity'>Local anaesthetic toxicity</a>"],
[dr("ketamine"), "1–1.5 mg/kg IV", "Sedation (trained staff) " + LB.exp()],
[dr("midazolam"), "0.05 mg/kg IV", "Sedation; respiratory depression " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Under 30", "High recurrence; consider stabilisation (Merck)"],
["Over 40", "Rotator cuff tears more common (Merck)"],
["Epilepsy", "Posterior, bilateral possible"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Footballer, arm held out, squared shoulder", "Anterior — reduce, sling"],
["After a fit, cannot turn arm out, AP X-ray 'normal'", "Posterior — Y view"],
["Elderly woman with fracture-dislocation", "No closed reduction — orthopaedics"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Axillary nerve injury", "Merck"],
["Recurrence, instability", "Merck"],
["Rotator cuff tear, greater tuberosity fracture", "Merck"],
["Stiffness (older adults)", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>1–2 weeks: check nerve, cuff strength; start physiotherapy ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Shoulder injury", [F.s("Neurovascular check; analgesia"), F.a, F.e("X-ray AP + Y"), F.a, F.d("Fracture-dislocation?"), F.a, F.b([["No", F.e("Gentle reduction; sling; recheck; X-ray")], ["Yes", F.e("Orthopaedic referral")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Missing posterior dislocation", "Chronic locked shoulder", "Y view after seizures"],
["No nerve check before reduction", "Blame and missed injury", "Document"],
["Forceful leverage", "Fracture", "Gentle methods"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest direction of shoulder dislocation?", "Anterior, ≥ 95% (Merck).")}
${qa("Intern/MO", "Which nerve to test?", "Axillary — deltoid sensation (Merck).")}
${qa("Specialist", "Causes of posterior dislocation?", "Seizures, electric shock, ECT without relaxants (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Shoulder dislocations. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/dislocations/shoulder-dislocations" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 13.2 Fractures and dislocations; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 13.2", "<span class='pass'>Read</span>", "General"],
["Merck shoulder dislocations", "<span class='pass'>Read directly</span>", "Types, nerve, reduction"],
["Doses, sling duration, X-ray exceptions", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "shoulderdx"]], "qc")}` }
]
});
