/* Patellar dislocation — NEW (batch N-109, 14 Dec 2026).
   Related: knee-pain-adult, sprain-adult, fracture-adult, fracture-rehab, hypermobility via marfan-ehlers-danlos, procedural-sedation.
   Sources read: Bhutan STG 2024 13.2 Fractures and dislocations (general). Merck Manual Professional, Patellar dislocations (common, almost
   always lateral; usually clinically obvious unless spontaneously reduced — then haemarthrosis and peripatellar tenderness; AP, lateral and
   patellar radiographs even if reduced; associated osteochondral fracture of patella or lateral femoral condyle; osteoarthritis and
   recurrence; reduction method; knee immobiliser; refer if osteochondral injury or recurrent instability). Marked: risk factors (young
   females, hypermobility), immobilisation duration, VMO physiotherapy, apprehension test, Bhutan context (expert/local). No image used. */
registerPage({
id: "patellar-dislocation",
title: "Patellar (kneecap) dislocation",
subtitle: "The kneecap slips out sideways — almost always laterally — during a twist on a bent knee, often in teenagers playing football or dancing. It usually reduces easily by straightening the knee. An X-ray afterwards looks for a chip of cartilage and bone that may need surgery; physiotherapy prevents recurrence.",
age: "Adolescents and young adults", specs: ["emerg", "ortho", "rehab"],
keywords: ["patellar dislocation", "dislocated kneecap", "kneecap dislocation", "patella dislocation", "lateral patellar dislocation", "patellar instability", "recurrent patellar dislocation", "osteochondral fracture knee", "apprehension test", "VMO strengthening"],
related: ["knee-pain-adult", "sprain-adult", "fracture-adult", "fracture-rehab", "marfan-ehlers-danlos", "procedural-sedation"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Patellar dislocations are <b>almost always lateral</b> (Merck).${r(1)} Reduce by extending the knee while pushing the patella medially; <b>X-ray even if it has already reduced</b> to look for an osteochondral fracture (Merck).${r(1)} Refer for osteochondral injury or recurrent instability (Merck).</p>
<div class="glance">
<div><h4>Direction</h4><p>Lateral.</p></div>
<div><h4>Reduce</h4><p>Extend knee.</p></div>
<div><h4>X-ray</h4><p>Always.</p></div>
<div><h4>Fragment</h4><p>Refer.</p></div>
<div><h4>Recurrent</h4><p>Refer.</p></div>
<div><h4>Rehab</h4><p>Quadriceps.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 (13.2) covers dislocations generally: reduce and refer as needed ${r(2)}. Reduction can be done safely at health centres with oral/IM analgesia; arrange X-ray at the district hospital afterwards ${LB.loc()}. Football, basketball and traditional dance are common triggers ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Who gets it", html: `
${tbl(["Factor", "Source"], [
["Teenagers and young adults, sport/dance", LB.exp()],
["Female sex, ligamentous laxity/hypermobility", LB.exp()],
["Patellofemoral abnormalities (shallow trochlea, high patella)", "Merck (recurrence)"],
["Previous dislocation", "Merck"]])}
` },

{ id: "patho", title: "Mechanism", html: `
${F.chart("Twist on a flexed knee (expert)", [F.e("Foot planted, femur rotates internally, quadriceps contracts"), F.a, F.e("Patella dislocates laterally; medial patellofemoral ligament tears"), F.a, F.e("On reduction patella strikes lateral femoral condyle → osteochondral fracture (Merck)")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["First-time dislocation", "Surgery", "Non-operative rehab", "Non-operative unless fragment (Merck)"],
["Immobilisation", "Cylinder cast 4–6 weeks", "Short brace, early movement", "Short brace " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Knee held bent, patella visible on the lateral side (Merck) ${r(1)}.</li>
<li>If spontaneously reduced: haemarthrosis, tenderness along medial patellar border, positive apprehension test ${LB.exp()}.</li>
<li>Check straight-leg raise (extensor mechanism).</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["ACL tear", "Pop, haemarthrosis, instability (see knee-pain-adult)"],
["Patellar fracture", "Direct blow, X-ray"],
["Quadriceps/patellar tendon rupture", "Cannot straight-leg raise"],
["Knee (tibiofemoral) dislocation", "Gross deformity — vascular emergency " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["X-ray AP, lateral, skyline", "Osteochondral fracture — even after reduction (Merck)"],
["MRI", "Haemarthrosis, suspected loose body " + LB.exp()]])}
` },

{ id: "staging", title: "Patellar dislocation tool", html: `
<p>Select the current state and tick findings: the tool gives reduction, imaging and referral advice (Merck).</p>
<div class="calc" data-calc="patelladx"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Analgesia (${dr("paracetamol")}, ${dr("ibuprofen")}; ${dr("morphine")} or ${dr("ketamine")} sedation rarely needed).</li>
<li>Reduce: flex hip, gently extend knee while pushing patella medially (Merck) ${r(1)}.</li>
<li>Knee immobiliser/brace for comfort 1–3 weeks, weight-bear as able, then physiotherapy: quadriceps (VMO), hip abductor strengthening ${LB.exp()}.</li>
<li>Orthopaedics: osteochondral fragment, loose body, recurrence (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("paracetamol"), "1 g (15 mg/kg) four times daily", ""],
[dr("ibuprofen"), "400 mg (10 mg/kg) three times daily", ""],
[dr("morphine"), "0.1 mg/kg IV titrated", "If needed for reduction"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Highest recurrence " + LB.exp()],
["Hypermobility syndromes", "Recurrent; see marfan-ehlers-danlos"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Girl, 15, knee stuck bent after dance spin", "Reduce by extension, X-ray, brace"],
["Knee 'went out and back', large tense swelling", "X-ray, refer — possible osteochondral fracture"],
["Third dislocation this year", "Orthopaedic stabilisation"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Osteochondral fracture, loose body", "Merck"],
["Recurrent instability", "Merck"],
["Osteoarthritis", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Physiotherapy review at 1–2 weeks; return to sport after strength restored (~6–12 weeks) ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Kneecap out", [F.s("Analgesia"), F.a, F.e("Reduce: extend knee, push medially"), F.a, F.e("X-ray (always)"), F.a, F.d("Fragment or recurrent?"), F.a, F.b([["Yes", F.e("Orthopaedics")], ["No", F.e("Brace, physio")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No X-ray after spontaneous reduction", "Missed fragment", "Always X-ray"],
["Long cast", "Stiffness, wasting", "Short brace, early rehab"],
["Calling it a 'sprain'", "No rehab, recurrence", "Ask about the kneecap"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Direction of most patellar dislocations?", "Lateral (Merck).")}
${qa("Intern/MO", "Why X-ray after reduction?", "Osteochondral fracture (Merck).")}
${qa("Specialist", "Referral indications?", "Osteochondral injury or recurrent instability (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Patellar dislocations. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/dislocations/patellar-dislocations" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 13.2; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 13.2", "<span class='pass'>Read</span>", "General"],
["Merck patellar dislocations", "<span class='pass'>Read directly</span>", "Lateral, X-ray, refer"],
["Risk factors, rehab, durations", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "patelladx"]], "qc")}` }
]
});
