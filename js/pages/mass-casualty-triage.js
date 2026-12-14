/* Mass casualty incidents and triage (road crashes, landslides, earthquakes, fires) — NEW (batch N-110, 14 Dec 2026).
   Related: trauma-adult, trauma-child, burns-adult, headinjury-adult, safe-transfer, shock-adult, ptsd-adult, drowning.
   Sources read: WHO Interagency Integrated Triage Tool page (WHO/ICRC/MSF; three colours red/yellow/green; MC-IITT for facility triage when
   an MCI generates more patients than usual resources can manage). START adult triage (US HHS CHEMM, via search summary: green walking,
   black not breathing after airway opening, red by respiration > 30, perfusion (radial pulse/capillary refill > 2 s) or mental status,
   yellow others; SALT and START agree on green/black; no system proven superior). Bhutan STG — no MCI section. Marked: incident command
   structure, re-triage intervals, JumpSTART details, Bhutan disaster context (expert/local). No image used. */
registerPage({
id: "mass-casualty-triage",
title: "Mass casualty incidents and triage",
subtitle: "A bus off a mountain road, a landslide on a highway or an earthquake can bring more injured people to a district hospital in one hour than it normally sees in a week. Triage — sorting by urgency, not arrival order — and a pre-practised hospital plan save the most lives.",
age: "All ages", specs: ["emerg", "surg", "ph"],
keywords: ["mass casualty", "mass casualty incident", "MCI", "triage", "START triage", "SALT triage", "JumpSTART", "disaster", "major incident", "landslide", "earthquake", "bus accident", "hospital disaster plan", "MC-IITT"],
related: ["trauma-adult", "trauma-child", "burns-adult", "headinjury-adult", "safe-transfer", "shock-adult", "ptsd-adult", "drowning"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Declare the incident early and activate the hospital plan ${LB.exp()}. Sieve casualties into <b>red</b> (immediate), <b>yellow</b> (delayed), <b>green</b> (minor) and <b>black</b> (dead/expectant) — START uses walking, breathing, respiratory rate, perfusion and commands (START).${r(2)} WHO's MC-IITT uses red/yellow/green at the facility door (WHO).${r(1)} Re-triage repeatedly.</p>
<div class="glance">
<div><h4>Declare</h4><p>Early.</p></div>
<div><h4>Command</h4><p>One leader.</p></div>
<div><h4>Sieve</h4><p>Colours.</p></div>
<div><h4>Red</h4><p>Treat first.</p></div>
<div><h4>Re-triage</h4><p>Often.</p></div>
<div><h4>Record</h4><p>Tags, logs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan faces road crashes on mountain highways, landslides and floods in the monsoon, glacial lake outburst floods, fires and earthquake risk ${LB.loc()}. District hospitals should have a written MCI plan, drill it yearly, and coordinate with the Health Help Centre (112) and the national emergency operations system for helicopter and ambulance transfer ${LB.loc()}. The Bhutan STG has no MCI section ${r(3)}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Triage categories", html: `
${tbl(["Colour", "Meaning", "Example"], [
["Red — immediate", "Life threat, salvageable", "Airway obstruction, shock, tension pneumothorax"],
["Yellow — delayed", "Serious, can wait", "Stable fractures, abdominal pain with normal vitals"],
["Green — minor", "Walking wounded", "Lacerations, sprains"],
["Black — dead/expectant", "Not breathing after airway opened / unsurvivable with resources", "Massive head injury in arrest"]])}
` },

{ id: "patho", title: "Why triage matters", html: `
${F.chart("Overwhelmed system (expert)", [F.e("Patients exceed staff, beds, blood, theatres"), F.a, F.e("First-come-first-served wastes resources on unsalvageable or minor cases"), F.a, F.e("Triage: greatest good for greatest number")])}
` },

{ id: "conflicts", title: "Where systems differ", html: `
${tbl(["System", "Feature", "Note"], [
["START", "Walk, breathe, RR > 30, perfusion, commands", "Most widely used in US (search summary)"],
["SALT", "Sort, Assess, Lifesaving interventions, Treat", "Adults and children; similar green/black"],
["WHO MC-IITT", "Facility-based, three colours", "Designed for hospitals in LMICs (WHO)"],
["Evidence", "No system proven superior on outcomes", "Search summary"]])}
` },

{ id: "presentation", title: "Hospital response", html: `
<ul>
<li>Declare; call-in staff by cascade; one incident commander ${LB.exp()}.</li>
<li>Triage officer at the door — an experienced clinician.</li>
<li>Clear ED: discharge/transfer stable patients; open extra treatment areas.</li>
<li>Assign teams to red, yellow, green zones; morgue area.</li>
<li>Communications log, patient tracking, family information point, media officer.</li>
</ul>
` },

{ id: "ddx", title: "Special incident types", html: `
${tbl(["Incident", "Points"], [
["Landslide/earthquake", "Crush syndrome, compartment syndrome, hyperkalaemia " + LB.exp()],
["Fire", "Burns, inhalation, carbon monoxide (see burns-adult)"],
["Flood", "Drowning, hypothermia (see drowning)"],
["Chemical", "Decontaminate before entry " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations in MCI", html: `
${tbl(["Approach", "Point"], [
["Minimise", "Only tests that change immediate management " + LB.exp()],
["eFAST", "Rapid triage of chest/abdomen bleeding"],
["Blood bank", "Activate; O-negative/O-positive stock"]])}
` },

{ id: "staging", title: "Triage sieve tool", html: `
<p>Tick findings for each casualty: the tool gives the START colour (START; WHO).</p>
<div class="calc" data-calc="mctriage"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Life-saving interventions during triage only: open airway, tourniquet/pressure, recovery position (START).</li>
<li>Red: ABCDE, damage-control resuscitation, theatre (see trauma-adult).</li>
<li>Yellow: analgesia, splints, regular re-triage.</li>
<li>Green: separate area; first aid; tetanus.</li>
<li>Transfer: by priority and destination capability (see safe-transfer).</li>
<li>Staff welfare; debrief; psychological first aid (see ptsd-adult) ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("tranexamic_acid"), "1 g IV over 10 min within 3 h of injury, then 1 g over 8 h", "Bleeding trauma " + LB.exp()],
[dr("morphine"), "Titrated IV", "Analgesia"],
[dr("ketamine"), "0.1–0.3 mg/kg IV analgesia", "Haemodynamically safe " + LB.exp()],
[dr("td_vaccine"), "0.5 mL IM", "Wounds"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "JumpSTART: RR < 15 or > 45; 5 rescue breaths if apnoeic with pulse " + LB.exp()],
["Pregnant women", "Upgrade category " + LB.exp()],
["Older adults", "Under-triaged — low reserve"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Bus crash: 40 casualties arrive at a 40-bed district hospital", "Declare MCI, triage at door, call staff, request helicopter/regional support"],
["Child not breathing, has pulse", "5 rescue breaths; if breathes → red"],
["Relatives crowd the ED", "Family information point, security"]])}
` },

{ id: "complications", title: "Pitfalls", html: `${tbl(["Pitfall", "Note"], [
["Over-triage", "Floods red zone " + LB.exp()],
["Under-triage", "Preventable deaths " + LB.exp()],
["No re-triage", "Deterioration missed"]])}` },

{ id: "followup", title: "After the incident", html: `<ul><li>Stand-down, debrief, audit, update plan; staff psychological support ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("START sieve", [F.s("Can walk?"), F.a, F.b([["Yes", F.e("GREEN")], ["No", F.d("Breathing after airway opened?")]]), F.a, F.b([["No", F.e("BLACK")], ["Yes", F.d("RR > 30, no radial pulse/CRT > 2 s, or no commands?")]]), F.a, F.b([["Yes", F.e("RED")], ["No", F.e("YELLOW")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating during triage", "Delays sorting", "Only life-saving actions"],
["Senior doctors all in red zone", "No leadership", "Commander stays free"],
["No patient tracking", "Lost patients, distressed families", "Tags and log"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "A casualty walking — category?", "Green (START).")}
${qa("Intern/MO", "Three START red criteria?", "RR > 30, poor perfusion, cannot follow commands (START).")}
${qa("Specialist", "What does WHO MC-IITT provide?", "Facility-based three-colour mass casualty triage (WHO).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">World Health Organization. Triage tools — Interagency Integrated Triage Tool and Mass Casualty IITT. <a href="https://www.who.int/tools/triage" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">US HHS CHEMM. START adult triage algorithm (via search summary). <a href="https://chemm.hhs.gov/startalgotext.htm" target="_blank" rel="noopener">chemm.hhs.gov</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no MCI section); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["WHO triage page", "<span class='pass'>Read directly</span>", "MC-IITT colours"],
["START algorithm", "<span class='warn'>Search summary</span>", "CHEMM page 404 on fetch"],
["Hospital plan, Bhutan context", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "mctriage"]], "qc")}` }
]
});
