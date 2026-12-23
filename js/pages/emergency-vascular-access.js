/* Emergency vascular access: difficult IV, intraosseous and ultrasound-guided cannulation — NEW (batch N-219, 22 Dec 2026). Related: arrest-adult, postarrest-child, shock-child, sepsis-adult, sepsis-child, trauma-adult, trauma-child, central-venous-catheter, major-haemorrhage, local-anaesthetic-toxicity. Sources (search summaries): Intraosseous access reviews (Int J Emerg Med 2009 s12245-009-0116-9 / PMC2760700; PMC3602272; CMAJ 2013 185(5):E238 review; StatPearls; AMBOSS intraosseous access): adult preferred sites proximal tibia, humeral head, sternum (others iliac crest, distal femur); proximal tibia most common; tibial flow 204.6 mL/min with pressure bag vs 68.2 without, humeral 148.1 vs 81.8; 10 mL saline flush and pressure bag; contraindications — fracture, vascular injury, cellulitis, previous orthopaedic procedure or IO within 24 h at site, adequate venous access established; relative — landmarks not located, oedema, excess tissue; IO indicated when resuscitation delayed by unsuccessful IV; cardiac arrest — after 2–3 failed attempts or &gt; 90 s. Ultrasound-guided IV, lidocaine dosing, complications, central/EJ access, paediatric rule recalled, marked. Calculator: accesscalc. */
registerPage({
id: "emergency-vascular-access",
title: "Emergency vascular access: difficult IV, intraosseous and ultrasound-guided cannulation",
subtitle: "Rapid vascular access is essential in resuscitation, shock and cardiac arrest. Peripheral IV cannula: flow depends on gauge and length (Poiseuille), so short large-bore cannulas (14–16G) are best for fluid resuscitation. Ultrasound-guided peripheral IV improves success in difficult access (obesity, IV drug use, chronic illness, oedema); use a long catheter for deep veins. Intraosseous (IO) access is indicated when IV access fails or is delayed: in cardiac arrest, after 2–3 failed attempts or > 90 seconds. It is first line in many paediatric emergencies. Sites: proximal tibia (most common), proximal humerus (faster flow, nearer the heart), distal tibia, distal femur (children), sternum (specific devices); Flow: tibial about 200 mL/min with a pressure bag versus about 70 without; humeral about 150 versus 80. Flush with 10 mL saline first, use a pressure bag, and give lidocaine 2% (20–40 mg IO) for pain in conscious patients; Any resuscitation drug, fluid or blood can be given IO. Samples can be used for blood gas, glucose and crossmatch (alert the lab); Contraindications at the site: fracture, vascular injury, infection, prosthesis, or IO in the same bone within 24–48 h; Complications: extravasation and compartment syndrome, osteomyelitis (rare), dislodgement. Remove within 24 h; Central venous access (internal jugular or femoral, ultrasound-guided) is used for vasopressors and when other routes fail. External jugular vein and venous cutdown are fallbacks. In children: two attempts at IV, then IO.",
age: "All ages", specs: ["emerg","picu","paeds"],
keywords: ["intraosseous access","IO access","difficult IV access","ultrasound-guided peripheral IV","humeral IO","tibial IO","emergency vascular access","resuscitation access","large-bore cannula","EZ-IO","vascular access cardiac arrest","external jugular cannulation"],
related: ["arrest-adult","postarrest-child","shock-child","sepsis-adult","sepsis-child","trauma-adult","trauma-child","central-venous-catheter","major-haemorrhage","local-anaesthetic-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">IO when IV fails (2–3 attempts or &gt; 90 s in arrest); proximal tibia most common, humerus faster; pressure bag roughly triples tibial flow; flush 10 mL first.${r(1,2,3)}</p>
<div class="glance">
<div><h4>IV</h4><p>Short, large-bore.</p></div>
<div><h4>Difficult</h4><p>Ultrasound.</p></div>
<div><h4>IO when</h4><p>&gt; 90 s / 2–3 fails.</p></div>
<div><h4>Sites</h4><p>Tibia, humerus.</p></div>
<div><h4>Flow</h4><p>Pressure bag.</p></div>
<div><h4>Remove</h4><p>Within 24 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ensure every emergency department and ambulance has IO needles (manual if powered drivers unavailable) and staff trained to use them, especially for children in shock ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Delays in vascular access delay resuscitation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Non-collapsible intramedullary venous plexus drains to central circulation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Preferred adult site (tibia vs humerus).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Shock, arrest, burns, obesity, collapsed veins.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable — access decision.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>IO aspirate for glucose, gas, crossmatch.</li><li>Ultrasound vein mapping.</li></ul>
` },

{ id: "staging", title: "Access tool", html: `
<p>Enter details: the tool suggests access route and flow.</p>
<div class="calc" data-calc="accesscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Escalate: peripheral → ultrasound IV → IO → central.${r(3)}</li><li>Secure, flush, pressure bag.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("lidocaine_iv")} (IO analgesia); ${dr("adrenaline_arrest")}; ${dr("noradrenaline")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: IO early (2 IV attempts).</li><li>Obese adults: humeral IO needs longer needle.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Arrest, no IV after 90 s", "IO humerus/tibia"],["Tibial fracture", "Use other limb/humerus"],["Burns over limbs", "IO through burned skin acceptable if needed"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Extravasation, compartment syndrome, osteomyelitis, dislodgement.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Replace IO with IV/central within 24 h.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Need urgent access", [F.s("Peripheral IV attempt"), F.a, F.d("Success within 90 s?"), F.b([["Yes", F.e("Large-bore IV")], ["No", F.e("IO now; central later")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated IV attempts in arrest", "Delayed drugs", "IO early"],["No flush", "Poor flow", "10 mL flush"],["Long thin cannula for fluids", "Slow flow", "Short large-bore"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common IO site?", "Proximal tibia.")}
${qa("Intern/MO", "When IO in arrest?", "After 2–3 failed IV attempts or &gt; 90 s.")}
${qa("Specialist", "Max IO dwell?", "About 24 h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CMAJ. Intraosseous vascular access review (via search summary). <a href="https://www.cmaj.ca/content/185/5/e238.full.pdf" target="_blank" rel="noopener">CMAJ</a></li>
<li id="ref-2">Adult IO flow rates study (PMC2760700) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2760700" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">AMBOSS. Intraosseous access (via search summary). <a href="https://amboss.com/us/knowledge/intraosseous-access" target="_blank" rel="noopener">AMBOSS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sites, flows, contraindications, timing", "<span class='warn'>Search summary</span>", "CMAJ/IJEM/AMBOSS"],["US-guided IV, lidocaine, paediatric rule", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "accesscalc"]], "qc")}
` }
]
});
