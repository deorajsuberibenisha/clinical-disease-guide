/* Achilles tendon rupture — NEW (batch N-108, 14 Dec 2026).
   Related: achilles-ganglion, ankle-fractures, sprain-adult, fracture-rehab, vte-adult, hamstring-strain.
   Sources read: Bhutan STG 2024 — no section (searched 'Achilles'). Merck Manual Professional, Achilles tendon tears (Thompson test 96%
   sensitive, 93% specific; Thompson + Matles + gap palpation 100% sensitive; spontaneous tears with fluoroquinolones or
   glucocorticoids; splint in plantar flexion and immediate orthopaedic referral; non-operative (posterior splint in plantar flexion then
   progressive to neutral with ROM rehabilitation) vs surgery — slightly higher re-rupture non-operatively, similar long-term outcome;
   cites AAOS practice guideline). Marked: boot protocol timeline, VTE prophylaxis, ultrasound use, Bhutan context (expert/local). No image used. */
registerPage({
id: "achilles-tendon-rupture",
title: "Achilles tendon rupture",
subtitle: "A sudden 'kick' in the back of the heel while running, jumping or climbing — often in a middle-aged person returning to sport — is an Achilles rupture until proved otherwise. It is missed in about one in five cases because patients can still walk. The Thompson calf-squeeze test makes the diagnosis.",
age: "Adults 30–60 (also older on fluoroquinolones/steroids)", specs: ["emerg", "ortho", "rehab"],
keywords: ["Achilles tendon rupture", "Achilles tear", "ruptured Achilles", "Thompson test", "calf squeeze test", "Matles test", "equinus cast", "fluoroquinolone tendon rupture", "heel cord"],
related: ["achilles-ganglion", "ankle-fractures", "sprain-adult", "fracture-rehab", "vte-adult", "hamstring-strain"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Do the <b>Thompson test</b> (prone, squeeze calf — no plantar flexion = rupture; 96% sensitive) plus Matles test and gap palpation (Merck).${r(1)} Splint in <b>plantar flexion</b>, non-weight-bearing, refer to orthopaedics; non-operative functional treatment and surgery give similar long-term results (Merck).${r(1)} Avoid fluoroquinolones and steroids in at-risk people.</p>
<div class="glance">
<div><h4>History</h4><p>Pop/kick in heel.</p></div>
<div><h4>Test</h4><p>Thompson.</p></div>
<div><h4>Splint</h4><p>Plantar flexion.</p></div>
<div><h4>Refer</h4><p>Orthopaedics.</p></div>
<div><h4>Options</h4><p>Boot or surgery.</p></div>
<div><h4>Drugs</h4><p>Quinolones, steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers Achilles rupture ${r(2)}. Archery, football, basketball and climbing are common triggers ${LB.loc()}. Ciprofloxacin is widely used — counsel older patients and those on steroids about tendon pain ${LB.loc()}. If a functional boot is unavailable, serial equinus casts are used ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Risk factors", html: `
${tbl(["Factor", "Source"], [
["Middle-aged 'weekend' athletes", LB.exp()],
["Fluoroquinolones (ciprofloxacin, levofloxacin)", "Merck"],
["Glucocorticoids (oral or injected near tendon)", "Merck"],
["Previous tendinopathy", LB.exp()]])}
` },

{ id: "patho", title: "Mechanism", html: `
${F.chart("Rupture (expert)", [F.e("Degenerate tendon 2–6 cm above insertion"), F.a, F.e("Sudden eccentric load (push-off, landing)"), F.a, F.e("Complete tear — calf cannot plantar-flex the foot effectively")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Surgery", "Non-operative", "This guide"], [
["Re-rupture", "Lower", "Slightly higher (Merck)", "Discuss both"],
["Complications", "Wound infection, nerve injury", "Fewer", "Functional boot often preferred " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Sudden pain/pop; feeling of being kicked; weak push-off; can often still walk (flat-footed) ${LB.exp()}.</li>
<li>Thompson test, Matles test, palpable gap (Merck) ${r(1)}.</li>
<li>Cannot stand on tiptoe on the injured side.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Calf (gastrocnemius) tear", "Tender mid-calf, Thompson normal"],
["Achilles tendinopathy", "Gradual pain, thickened tendon (see achilles-ganglion)"],
["Ankle fracture", "Bony tenderness"],
["DVT", "Swollen calf, no injury"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["None needed when tests positive", "Clinical diagnosis (Merck)"],
["Ultrasound", "Uncertain cases, gap size " + LB.exp()],
["X-ray", "Only if bony injury suspected"]])}
` },

{ id: "staging", title: "Achilles tool", html: `
<p>Tick findings: the tool interprets the clinical tests and gives the next steps (Merck).</p>
<div class="calc" data-calc="achilltest"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Initial: below-knee backslab in full plantar flexion, crutches, non-weight-bearing; orthopaedic referral (Merck) ${r(1)}.</li>
<li>Non-operative: equinus cast/boot with heel wedges, progressively to neutral over ~8–10 weeks, early protected weight-bearing and rehabilitation ${LB.exp("timeline")}.</li>
<li>Surgery: younger athletes, late presentation, large gap ${LB.exp()}.</li>
<li>Analgesia; VTE prophylaxis if risk factors ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("paracetamol"), "1 g four times daily", ""],
[dr("ibuprofen"), "400 mg three times daily", "Short course"],
[dr("enoxaparin"), "40 mg daily", "If VTE risk " + LB.exp()],
[dr("ciprofloxacin"), "Avoid where alternatives exist", "Tendon rupture risk (Merck)"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults on steroids/quinolones", "Spontaneous rupture (Merck)"],
["Athletes", "Surgery often chosen " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["'Sprained ankle' but walks flat-footed, positive Thompson", "Rupture — equinus splint, refer"],
["70-year-old on ciprofloxacin with heel pain", "Stop drug; examine tendon"],
["Presents 4 weeks late", "Orthopaedic reconstruction likely"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Re-rupture", "Merck"],
["Weak push-off, lengthened tendon", LB.exp()],
["DVT", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Orthopaedic/physio every 2 weeks during boot progression ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Heel 'kick' injury", [F.s("Thompson, Matles, gap"), F.a, F.d("Positive?"), F.a, F.b([["Yes", F.e("Equinus splint, NWB, orthopaedics")], ["No", F.e("Consider calf tear/sprain; ultrasound if doubt")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it a sprain because the patient walks", "Missed rupture", "Thompson test"],
["Splinting at neutral", "Tendon ends apart", "Plantar flexion"],
["Ignoring quinolone history", "Bilateral ruptures", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the Thompson test?", "Calf squeeze prone — absent plantar flexion indicates rupture (Merck).")}
${qa("Intern/MO", "Initial splint position?", "Plantar flexion (Merck).")}
${qa("Specialist", "Drugs linked to rupture?", "Fluoroquinolones, glucocorticoids (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Achilles tendon tears. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/sprains-and-other-soft-tissue-injuries/achilles-tendon-tears" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Searched</span>", "No section"],
["Merck Achilles tendon tears", "<span class='pass'>Read directly</span>", "Tests, splint, options"],
["Boot timeline, VTE, Bhutan context", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "achilltest"]], "qc")}` }
]
});
