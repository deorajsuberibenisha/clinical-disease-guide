/* Ankle fractures (malleolar fractures, Ottawa ankle rules, stability) — NEW (batch N-108, 14 Dec 2026).
   Related: sprain-adult, fracture-adult, fracture-rehab, achilles-tendon-rupture, trauma-adult, vte-adult, fractures-child.
   Sources read: Bhutan STG 2024 13.2 Fractures and dislocations (figure: fracture of ankle; splint/cast; crutches; refer if instability).
   Merck Manual Professional, Ankle fractures (medial/posterior malleolus of tibia, lateral malleolus of fibula; stable vs unstable — ankle
   ring; ≥ 2 disrupted stabilising structures = unstable; both malleoli probably unstable; Ottawa ankle rules (age > 55, inability to
   bear weight, malleolar tenderness); stable → walking boot or cast; unstable → ORIF; Maisonneuve requires ORIF). Marked: immediate
   realignment of fracture-dislocation, cast duration, VTE prophylaxis, Bhutan context (expert/local). No image used. */
registerPage({
id: "ankle-fractures",
title: "Ankle fractures",
subtitle: "Twisting ankle injuries are very common on Bhutan's uneven ground. The Ottawa ankle rules tell you who needs an X-ray. Isolated stable fractures heal in a boot or cast; fractures that break the ankle ring in two places are unstable and need fixation. A dislocated ankle with tented skin must be realigned at once.",
age: "Adolescents and adults", specs: ["emerg", "ortho"],
keywords: ["ankle fracture", "malleolar fracture", "lateral malleolus fracture", "bimalleolar fracture", "trimalleolar fracture", "Weber", "Ottawa ankle rules", "syndesmosis", "Maisonneuve", "ankle fracture-dislocation", "broken ankle"],
related: ["sprain-adult", "fracture-adult", "fracture-rehab", "achilles-tendon-rupture", "trauma-adult", "vte-adult", "fractures-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Use the <b>Ottawa ankle rules</b> to decide on X-ray (Merck).${r(1)} An ankle is <b>unstable</b> when ≥ 2 stabilising structures of the ring are disrupted (e.g. both malleoli) → backslab and ORIF; isolated stable fractures → boot or cast (Merck).${r(1)} Tender proximal fibula = possible Maisonneuve injury (Merck).</p>
<div class="glance">
<div><h4>Ottawa</h4><p>Who needs X-ray.</p></div>
<div><h4>Stable</h4><p>Boot/cast.</p></div>
<div><h4>Unstable</h4><p>ORIF.</p></div>
<div><h4>Dislocated</h4><p>Realign now.</p></div>
<div><h4>Fibula</h4><p>Check high up.</p></div>
<div><h4>Elevate</h4><p>Swelling.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 (13.2) advises splint or cast, crutches, and referral if instability or persistent pain ${r(2)}. Plaster backslabs are applied at district hospitals; fixation is done at regional and national referral hospitals ${LB.loc()}. Patients walking long distances home should be given crutches and clear elevation advice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Ottawa ankle rules", html: `
${tbl(["X-ray ankle if pain in the malleolar zone and any of", "Source"], [
["Bone tenderness at posterior edge or tip of lateral malleolus (lower 6 cm)", "Ottawa " + LB.exp()],
["Bone tenderness at posterior edge or tip of medial malleolus (lower 6 cm)", "Ottawa " + LB.exp()],
["Unable to bear weight (4 steps) immediately and in the department", "Merck"],
["Age > 55 (as listed by Merck)", "Merck"]])}
<p>Foot X-ray if tender at navicular or base of 5th metatarsal ${LB.exp()}.</p>
` },

{ id: "patho", title: "The ankle ring", html: `
${F.chart("Stability (Merck)", [F.e("Ring: tibia, fibula, talus, medial (deltoid) and lateral ligaments, syndesmosis"), F.a, F.d("≥ 2 structures broken?"), F.a, F.b([["No", F.e("Stable — boot/cast")], ["Yes", F.e("Unstable — ORIF")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Stable lateral malleolus", "Cast 6 weeks", "Walking boot, early weight-bearing", "Boot if available " + LB.exp()],
["VTE prophylaxis in cast", "Routine", "Risk-based", "Risk-based " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Twisting injury, pain, swelling, inability to walk, bruising.</li>
<li>Palpate both malleoli, proximal fibula, base of 5th metatarsal, navicular, Achilles (Merck) ${r(1)}.</li>
<li>Check skin (tenting), pulses (dorsalis pedis, posterior tibial), sensation.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Ankle sprain", "Ottawa negative (see sprain-adult)"],
["Achilles rupture", "Positive Thompson test (see achilles-tendon-rupture)"],
["5th metatarsal fracture", "Lateral foot tenderness"],
["Talar dome/calcaneal fracture", "Fall from height " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["Ankle X-ray (AP, mortise, lateral)", "Ottawa positive (Merck)"],
["Full-length tibia/fibula", "Proximal fibular tenderness (Maisonneuve)"],
["CT", "Complex/posterior malleolus " + LB.exp()]])}
` },

{ id: "staging", title: "Ankle fracture tool", html: `
<p>Tick findings: the tool applies the Ottawa rules and grades stability (Merck).</p>
<div class="calc" data-calc="anklefx"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Fracture-dislocation threatening skin or circulation: realign under analgesia immediately, splint, recheck pulses ${LB.exp()}.</li>
<li>Stable: walking boot or below-knee cast ~6 weeks, weight-bear as tolerated (Merck; duration expert).</li>
<li>Unstable (bi/trimalleolar, talar shift, syndesmosis): backslab, elevate, ORIF (Merck) ${r(1)}.</li>
<li>Analgesia: ${dr("paracetamol")}, ${dr("ibuprofen")}, ${dr("morphine")} if severe.</li>
<li>VTE prophylaxis if high risk (see vte-adult) ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("paracetamol"), "1 g four times daily", ""],
[dr("ibuprofen"), "400 mg three times daily", ""],
[dr("morphine"), "Titrated", "Severe pain/reduction"],
[dr("enoxaparin"), "40 mg daily", "High VTE risk " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Diabetes, neuropathy", "Poor healing — longer immobilisation, specialist " + LB.exp()],
["Older osteoporotic", "Fixation challenges"],
["Children", "Physeal injuries (see fractures-child)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Twisted ankle, walks 4 steps, no bony tenderness", "No X-ray — sprain"],
["Ankle deformed, skin white over medial malleolus", "Immediate realignment, splint, refer"],
["Medial malleolus tender, high fibula tender", "Maisonneuve — ORIF"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Malunion, post-traumatic arthritis", LB.exp()],
["Skin necrosis, compartment syndrome", "Merck"],
["DVT", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>X-ray at 1–2 weeks for stable fractures to confirm no displacement ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ankle injury", [F.s("Skin/neurovascular threat?"), F.a, F.b([["Yes", F.e("Realign, splint, refer")], ["No", F.d("Ottawa positive?")]]), F.a, F.b([["No", F.e("Sprain care")], ["Yes", F.d("X-ray: stable?")]]), F.a, F.b([["Stable", F.e("Boot/cast")], ["Unstable", F.e("Backslab, ORIF")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["X-raying every sprain", "Cost, delay", "Ottawa rules"],
["Not palpating proximal fibula", "Missed Maisonneuve", "Palpate"],
["Delaying reduction of dislocation", "Skin necrosis", "Realign at once"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When is an ankle fracture unstable?", "When ≥ 2 stabilising structures of the ring are disrupted (Merck).")}
${qa("Intern/MO", "List the Ottawa ankle criteria.", "Malleolar posterior edge/tip tenderness or inability to bear weight (Merck).")}
${qa("Specialist", "What is a Maisonneuve injury?", "Syndesmotic injury with proximal fibular fracture, needs ORIF (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Ankle fractures. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/fractures/ankle-fractures" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 13.2 Fractures and dislocations; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 13.2", "<span class='pass'>Read</span>", "Splint, refer"],
["Merck ankle fractures", "<span class='pass'>Read directly</span>", "Ottawa, stability"],
["Ottawa detail, durations, VTE", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "anklefx"]], "qc")}` }
]
});
