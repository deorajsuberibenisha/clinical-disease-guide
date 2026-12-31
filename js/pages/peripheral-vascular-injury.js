/* Extremity (peripheral) vascular injury — NEW (batch N-381, 22 Dec 2026). Related: acute-limb-ischaemia, compartment-adult, fracture-adult, tibial-plateau-fracture, shoulder-dislocation, fractures-child, trauma-adult, shock-adult, rhabdomyolysis, penetrating-neck-injury. Sources (search summaries): EAST practice management guideline — Evaluation and management of penetrating lower extremity arterial trauma (J Trauma 2012;73:S315 — hard signs, ABI ≤ 0.9, CTA, tourniquet, shunt); pooled ABI analysis (PMC8689162); Johns Hopkins All Children's extremity vascular injury pathway; atypical presentation case (PMC12404584). Causes, soft signs, ischaemia time, order of repair, fasciotomy, reperfusion recalled, marked. Calculator: pvicalc. */
registerPage({
id: "peripheral-vascular-injury",
title: "Extremity (peripheral) vascular injury",
subtitle: "EAST 2012 penetrating lower extremity arterial trauma guideline (via search summary): hard signs — pulse deficit, pulsatile bleeding, bruit, thrill, expanding haematoma — need surgical exploration; without hard signs, abnormal examination and/or ankle–brachial index (ABI/API) ≤ 0.9 need further evaluation; CT angiography may be the primary imaging test when imaging is required; tourniquets are a temporary adjunct when manual compression fails; intravascular shunts as adjunct to repair; pooled analysis — normal ABI alone does not exclude injury; CTA may be overused when pulses are normal. Recalled: causes — penetrating wounds, knee dislocation (popliteal artery), supracondylar humerus fracture in children (brachial), crush, iatrogenic (femoral puncture); soft signs — small stable haematoma, adjacent nerve injury, proximity, history of bleeding; warm ischaemia — repair within about 6 hours to save limb; order with fractures — shunt, stabilise bone, then definitive vascular repair (vein graft); four-compartment fasciotomy after prolonged ischaemia/reperfusion; tourniquet time recorded, junctional bleeding — packing/pressure; check ABI after all knee dislocations; rhabdomyolysis and hyperkalaemia on reperfusion;",
age: "Adults and children", specs: ["surg","emerg","ortho"],
keywords: ["vascular injury limb","extremity vascular trauma","arterial injury leg","hard signs vascular","ankle brachial index trauma","popliteal artery injury","brachial artery injury","tourniquet bleeding","vascular shunt","knee dislocation artery"],
related: ["acute-limb-ischaemia","compartment-adult","fracture-adult","tibial-plateau-fracture","shoulder-dislocation","fractures-child","trauma-adult","shock-adult","rhabdomyolysis","penetrating-neck-injury"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">After a limb wound, fracture or dislocation, pulsatile bleeding, an expanding haematoma, a missing pulse, a thrill or a bruit are hard signs of arterial injury that need surgery now (tourniquet if pressure fails); without hard signs, measure the ankle–brachial index — 0.9 or less, or any abnormal examination, means CT angiography; restore blood flow within about 6 hours (shunt first if a fracture needs fixing) and consider fasciotomy after reperfusion.${r(1,2)}</p>
<div class="glance">
<div><h4>Hard signs</h4><p>Theatre.</p></div>
<div><h4>Bleeding</h4><p>Pressure, tourniquet.</p></div>
<div><h4>Screen</h4><p>ABI ≤ 0.9.</p></div>
<div><h4>Image</h4><p>CT angiography.</p></div>
<div><h4>Time</h4><p>&lt; 6 h ischaemia.</p></div>
<div><h4>After</h4><p>Fasciotomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, vascular surgery is limited to the national referral hospital; at district level control bleeding with pressure or a tourniquet (note the time), splint fractures, and refer immediately — limb salvage depends on time to repair ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Limb vascular injuries are a major preventable cause of amputation and death (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Laceration, transection, intimal flap or thrombosis interrupts flow; muscle tolerates about 4–6 h warm ischaemia; reperfusion causes swelling.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for CTA when pulses are normal.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hard: pulsatile bleeding, expanding haematoma, absent pulse, thrill, bruit.</li><li>Ischaemia: pain, pallor, paraesthesia, paralysis, cold.</li><li>Soft: small haematoma, nerve deficit, proximity.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Arterial spasm, compartment syndrome, nerve injury, hypovolaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABI/API in injured limb.</li><li>CT angiography; on-table angiography.</li><li>CK, K, lactate (reperfusion).</li></ul>
` },

{ id: "staging", title: "Vascular tool", html: `
<p>Enter findings: the tool suggests the pathway.</p>
<div class="calc" data-calc="pvicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Direct pressure; tourniquet if fails (record time).${r(1,2)}</li><li>Hard signs: exploration and repair (vein graft), shunt if fracture/damage control.</li><li>ABI ≤ 0.9: CTA.</li><li>Fasciotomy for prolonged ischaemia or compartment syndrome.</li><li>Heparin if no contraindication; monitor reperfusion.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")}; ${dr("heparin_ufh")} per surgeon; tetanus, antibiotics for open wounds (${dr("cefazolin")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: supracondylar fracture with pink pulseless hand — reduce, observe/explore.</li><li>Knee dislocation: ABI in all.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stab thigh, pulsatile bleeding", "Pressure/tourniquet, theatre"],["Knee dislocation, ABI 0.8", "CTA, vascular surgery"],["Open tibial fracture with ischaemic foot", "Shunt, fix, repair, fasciotomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Amputation, compartment syndrome, rhabdomyolysis, false aneurysm, AV fistula.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pulse/ABI checks; graft surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Limb trauma", [F.s("Hard signs?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Theatre")], ["No", F.e("ABI; CTA if ≤ 0.9")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing absent pulse to spasm", "Limb loss", "Investigate"],["No ABI after knee dislocation", "Missed popliteal injury", "Routine ABI"],["Forgetting fasciotomy", "Compartment syndrome", "Plan after reperfusion"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hard signs?", "Pulsatile bleeding, expanding haematoma, absent pulse, thrill, bruit.")}
${qa("Intern/MO", "ABI threshold for imaging?", "≤ 0.9.")}
${qa("Specialist", "Fracture plus ischaemia — order?", "Shunt, stabilise, definitive repair.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAST — Penetrating lower extremity arterial trauma (via search summary). <a href="https://www.east.org/education-resources/practice-management-guidelines/details/penetrating-lower-extremity-arterial-trauma%2c-evaluation-and-management-of" target="_blank" rel="noopener">EAST</a></li>
<li id="ref-2">ABI in extremity trauma, pooled analysis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8689162/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Hard signs, ABI, CTA, tourniquet", "<span class='warn'>Search summary</span>", "EAST"],["Ischaemia time, fasciotomy, order", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pvicalc"]], "qc")}
` }
]
});
