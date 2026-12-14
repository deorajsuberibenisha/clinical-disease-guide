/* Safe referral and inter-hospital transfer of sick patients — NEW (batch N-110, 14 Dec 2026).
   Related: trauma-adult, shock-adult, sepsis-adult, headinjury-adult, mass-casualty-triage, arrest-adult, trauma-child.
   Sources read: Welsh Adult Critical Care Transfer Service, Guidelines for the transfer of the critically ill adult 2024 (v4, Jan 2025)
   (consultant-level decision; written policy for stabilisation and transfer; vehicle, equipment, team) — main page; University Hospital
   Wishaw inter-hospital transfer guideline (standardise process, communication, pre- and post-transfer checklists, phone receiving hospital
   before departure) and NICE NG94 draft (transfer not standardised) — via search summaries. Bhutan STG referral statements (refer to higher
   centre). Marked: oxygen calculation, observation intervals, mountain-road specifics, helicopter (expert/local). No image used. */
registerPage({
id: "safe-transfer",
title: "Safe referral and transfer of sick patients",
subtitle: "In Bhutan many sick patients must travel hours by road — or by helicopter — from a BHU or district hospital to a regional or national referral hospital. Most deaths in transit are predictable: an unsecured airway, uncontrolled bleeding, low glucose or running out of oxygen. Stabilise first, communicate clearly, and send the right escort.",
age: "All ages", specs: ["emerg", "picu", "surg", "medicine"],
keywords: ["patient transfer", "inter-hospital transfer", "referral", "ambulance transfer", "critical care transfer", "transport of critically ill", "helicopter evacuation", "medevac", "SBAR", "transfer checklist", "retrieval"],
related: ["trauma-adult", "shock-adult", "sepsis-adult", "headinjury-adult", "mass-casualty-triage", "arrest-adult", "trauma-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The decision to transfer a critically ill patient should be made at <b>senior/consultant level</b> (Wales 2024).${r(1)} Use <b>pre-transfer checklists</b> and phone the receiving hospital before departure (Wishaw).${r(2)} Secure the airway before leaving; take enough oxygen; check glucose ${LB.exp()}.</p>
<div class="glance">
<div><h4>Decide</h4><p>Senior.</p></div>
<div><h4>Accept</h4><p>Receiving team.</p></div>
<div><h4>Stabilise</h4><p>ABCDE first.</p></div>
<div><h4>Checklist</h4><p>Before leaving.</p></div>
<div><h4>Escort</h4><p>Right skills.</p></div>
<div><h4>Handover</h4><p>SBAR.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Referral flows BHU → district hospital → regional referral hospital (Mongar, Gelephu) → JDWNRH Thimphu ${LB.loc()}. Ambulance and helicopter (emergency medical services) are coordinated through the 112 Health Help Centre ${LB.loc()}. Long winding roads mean vomiting, aspiration, hypothermia and oxygen running out are real risks; plan the journey time realistically ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Who needs transfer", html: `
${tbl(["Reason", "Example"], [
["Needs specialist care not available", "Neurosurgery, ICU, dialysis, cardiac"],
["Needs investigation", "CT for head injury"],
["Capacity", "Mass casualty"],
["Not for transfer", "Dying patient whose wish is to stay; unstable patient who can be stabilised locally first " + LB.exp()]])}
` },

{ id: "patho", title: "Why transfers go wrong", html: `
${F.chart("Transport physiology (expert)", [F.e("Vibration, acceleration, cold, motion sickness"), F.a, F.e("Limited monitoring and hands in a moving vehicle"), F.a, F.e("Small problems (airway, bleeding, glucose) become crises")])}
` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Unstable bleeding patient", "Stabilise first", "'Scoop and run' to surgery", "Go if only definitive surgery will stop it " + LB.exp()],
["Escort", "Nurse", "Doctor", "Match to patient's needs " + LB.exp()]])}
` },

{ id: "presentation", title: "Before transfer (ABCDE)", html: `
<ul>
<li>A: secure airway if GCS ≤ 8 or at risk; suction; NG tube if vomiting/ventilated ${LB.exp()}.</li>
<li>B: SpO₂ target; chest drain for pneumothorax before flying/long road ${LB.exp()}.</li>
<li>C: 2 IV cannulae, bleeding control, fluids/blood; splint fractures.</li>
<li>D: glucose; seizure control; spine immobilisation.</li>
<li>E: keep warm; urinary catheter if long journey.</li>
</ul>
` },

{ id: "ddx", title: "Communication (SBAR)", html: `
${tbl(["Part", "Content"], [
["Situation", "Who, what, why transfer"],
["Background", "History, treatment given"],
["Assessment", "Vital signs, trends"],
["Recommendation", "What is needed; ETA"]])}
` },

{ id: "invest", title: "Documents and kit", html: `
${tbl(["Item", "Note"], [
["Referral letter, observation chart, drug chart", "Copy of imaging/results"],
["Monitor, suction, bag-mask, airway kit, defibrillator", LB.exp()],
["Oxygen: flow × minutes × 1.5", LB.exp()],
["Drugs: sedation, analgesia, glucose, emergency drugs", LB.exp()]])}
` },

{ id: "staging", title: "Transfer readiness checklist", html: `
<p>Tick each item: the tool tells you if the patient is ready to leave (Wales; Wishaw; expert).</p>
<div class="calc" data-calc="transferchk"></div>
` },

{ id: "manage", title: "During and after transfer", html: `
<ul>
<li>Observations every 15 min, recorded; escort sits where they can reach the airway ${LB.exp()}.</li>
<li>Stop the vehicle for procedures if needed.</li>
<li>Phone ahead if condition changes; structured handover on arrival (Wishaw) ${r(2)}.</li>
<li>Audit transfers and adverse events ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines for the journey", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("ondansetron"), "4 mg IV", "Motion sickness/vomiting"],
[dr("diazepam"), "10 mg IV/rectal", "Seizure"],
[dr("dextrose"), "10% 2–5 mL/kg (children) / 50% 50 mL adults", "Hypoglycaemia " + LB.exp()],
[dr("morphine"), "Titrated", "Pain"],
[dr("midazolam"), "Titrated", "Sedation of ventilated patient"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Neonates", "Warmth, glucose, oxygen; incubator/kangaroo care " + LB.exp()],
["Pregnant women", "Left lateral tilt; midwife escort"],
["Head injury", "Avoid hypoxia, hypotension"],
["Helicopter", "Pneumothorax must be drained; altitude lowers SpO₂ " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["GCS 7 head injury, 5 h by road to CT", "Intubate before leaving if skilled; else lateral position, suction, oxygen, escort with airway skills"],
["Postpartum haemorrhage, BP 70", "Uterotonics, bimanual compression, blood, call ahead; go with fluids running"],
["Weather grounds helicopter", "Road transfer with stabilisation; telephone advice"]])}
` },

{ id: "complications", title: "Transfer adverse events", html: `${tbl(["Event", "Prevention"], [
["Airway loss, aspiration", "Secure airway, NG tube"],
["Hypoxia (oxygen runs out)", "Calculate × 1.5"],
["Hypothermia", "Blankets, warm fluids"],
["Hypoglycaemia", "Check glucose"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Receiving team gives feedback; referral log reviewed monthly ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Transfer", [F.s("Senior decision; receiving team accepts"), F.a, F.e("ABCDE stabilisation"), F.a, F.d("Checklist complete?"), F.a, F.b([["No", F.e("Fix gaps")], ["Yes", F.e("Depart; phone ahead; monitor")]]), F.a, F.e("SBAR handover")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Sending the most junior staff alone", "Cannot manage crises", "Match escort"],
["Oxygen cylinder half-empty", "Hypoxia en route", "Calculate"],
["No call to receiving hospital", "No bed, delays", "Phone ahead"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does SBAR stand for?", "Situation, Background, Assessment, Recommendation.")}
${qa("Intern/MO", "Oxygen needed for 3 h at 10 L/min?", "10 × 180 × 1.5 = 2 700 L.")}
${qa("Specialist", "Who should decide on critical care transfer?", "A consultant/senior (Wales 2024).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Adult Critical Care Transfer Service (Wales). Guidelines for the transfer of the critically ill adult 2024. <a href="https://performanceandimprovement.nhs.wales/functions/networks-and-planning/ccemt/cctem-docs/guidelines-for-the-transfer-of-the-critically-ill-adult-2024/" target="_blank" rel="noopener">nhs.wales</a></li>
<li id="ref-2">University Hospital Wishaw. Inter-hospital transfer of critically ill patients (via search summary). <a href="https://rightdecisions.scot.nhs.uk/media/2174/inter-hospital-transfer-of-critically-ill-patients-from-university-hospital-wishaw.pdf" target="_blank" rel="noopener">rightdecisions.scot.nhs.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (referral statements); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Wales 2024 guideline page", "<span class='warn'>Summary</span>", "Consultant decision"],
["Wishaw guideline", "<span class='warn'>Summary</span>", "Checklists, phone ahead"],
["Checklist items, Bhutan context", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "transferchk"]], "qc")}` }
]
});
