/* Central venous catheter: indications, insertion and care — NEW (batch N-171, 22 Dec 2026). Related: central-line-infection, shock-adult, sepsis-adult, pocus-basics, pneumothorax-adult, vte-adult, dialysis-adult, nutrition-adult, procedural-sedation, local-anaesthetic-toxicity. Sources (search summaries): NICE TA49: 2D ultrasound preferred for elective IJV CVC insertion in adults and children; audio Doppler not recommended; training needed. Review (PMC5572160/PMC7223734): immediate complications 8–15% (pneumothorax, arterial puncture, bleeding, arrhythmia, malposition); ultrasound reduces them ~3-fold at jugular/femoral sites; infection benefit debated. CLABSI document: subclavian preferred in ICU for infection; Merck: IJ or PICC preferred over subclavian for bleeding/pneumothorax. Remove as soon as not needed (thrombosis, CLABSI). FICM New2ICU CVC guide. Bundle (hand hygiene, maximal barrier, 2% chlorhexidine-alcohol, avoid femoral, daily review), tip at cavoatrial junction, guidewire count, air embolism recalled, marked. Calculator: cvccheck. */
registerPage({
id: "central-venous-catheter",
title: "Central venous catheter: indications, insertion and care",
subtitle: "Central venous catheters are used for vasopressors, irritant drugs, parenteral nutrition, haemodialysis and access when peripheral routes fail. Use real-time 2D ultrasound for internal jugular insertion, full aseptic technique with a bundle, and confirm tip position. Watch for pneumothorax, arterial puncture, infection (CLABSI) and thrombosis. Remove the line as soon as it is no longer needed.",
age: "Adults and children", specs: ["emerg","medicine","picu","surg"],
keywords: ["central line","central venous catheter","CVC","internal jugular line","subclavian line","femoral line","PICC","ultrasound guided central line","CLABSI bundle","line insertion","catheter tip position","Seldinger"],
related: ["central-line-infection","shock-adult","sepsis-adult","pocus-basics","pneumothorax-adult","vte-adult","dialysis-adult","nutrition-adult","procedural-sedation","local-anaesthetic-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">2D ultrasound for internal jugular insertion;${r(1)} immediate complications 8–15%, reduced threefold by ultrasound;${r(2)} remove when no longer needed.${r(3)}</p>
<div class="glance">
<div><h4>Guide</h4><p>Real-time US.</p></div>
<div><h4>Bundle</h4><p>Asepsis, CHG.</p></div>
<div><h4>Confirm</h4><p>Venous, tip, no PTX.</p></div>
<div><h4>Wire</h4><p>Always retrieve.</p></div>
<div><h4>Care</h4><p>Daily review.</p></div>
<div><h4>Remove</h4><p>When not needed.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CVCs are inserted mainly in ICUs at JDWNRH and regional referral hospitals; peripheral vasopressors through a large proximal cannula can be used briefly while arranging central access ${LB.loc()}. Track CLABSI rates as part of infection control ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Consider whether a peripheral line, midline or intraosseous access would do; every CVC carries risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Indications", html: `
<ul><li>Vasopressors/inotropes; irritant drugs (concentrated potassium, chemotherapy, amiodarone).</li><li>Parenteral nutrition; haemodialysis/plasmapheresis.</li><li>Poor peripheral access; CVP/ScvO2 monitoring.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Preferred site differs: subclavian has lowest infection rates, internal jugular/PICC lower mechanical risk.${r(2,3)}</p>
` },

{ id: "presentation", title: "Site choice", html: `
${tbl(["Site", "Pros", "Cons"], [["Internal jugular", "Ultrasound easy, compressible", "Patient comfort, infection moderate"],["Subclavian", "Lowest infection, comfortable", "Pneumothorax, non-compressible"],["Femoral", "Fast in arrest, no PTX", "Higher infection/thrombosis"],["PICC", "Long-term, safer insertion", "Thrombosis, not for rapid infusion"]])}
` },

{ id: "ddx", title: "Contraindications and cautions", html: `
<p>Infection or thrombosis at site, coagulopathy (prefer compressible site), contralateral pneumothorax risk, uncooperative patient.</p>
` },

{ id: "invest", title: "Insertion steps", html: `
<ol><li>Consent, check coagulation/platelets, ultrasound pre-scan.</li><li>Hand hygiene, full barrier (cap, mask, gown, gloves, large drape), 2% chlorhexidine in alcohol ${LB.exp()}.</li><li>Trendelenburg for neck lines; real-time ultrasound needle guidance.${r(1)}</li><li>Seldinger technique; confirm venous wire in vein on ultrasound before dilating; never let go of the wire.</li><li>Aspirate/flush all lumens, secure, sterile dressing; retrieve and count guidewire.</li><li>Confirm tip (CXR or ultrasound) and exclude pneumothorax before use ${LB.exp()}.</li></ol>
` },

{ id: "staging", title: "CVC safety checklist", html: `
<p>Tick: the tool gives a safety checklist and complication alerts.</p>
<div class="calc" data-calc="cvccheck"></div>
` },

{ id: "manage", title: "Care and removal", html: `
<ul><li>Daily review of need; chlorhexidine dressings; scrub hubs.</li><li>Removal: supine/head-down, ask patient to exhale/Valsalva, occlusive dressing (air embolism prevention).</li><li>Remove as soon as not needed.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("lidocaine_iv")} for local anaesthesia (see LAST safe doses); ${dr("heparin_ufh")} lock only if local policy; ${dr("noradrenaline")} via CVC.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: ultrasound essential; smaller catheters.</li><li>Coagulopathy: IJ/femoral with ultrasound; avoid subclavian.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pulsatile bright blood, large dilator in artery", "Leave in place, vascular surgery"],["Breathless after subclavian line", "Pneumothorax — CXR/US, drain"],["Lost guidewire", "Urgent CXR, interventional radiology retrieval"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pneumothorax, arterial puncture, haematoma, arrhythmia, malposition, air embolism, lost guidewire, CLABSI, thrombosis.${r(2)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Document site, depth, tip, date; audit complications and CLABSI.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Central access needed?", [F.s("Could peripheral/IO/midline suffice?"), F.a, F.d("CVC still required?"), F.b([["Yes", F.e("US-guided, full asepsis, confirm tip, daily review")], ["No", F.e("Peripheral option")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Landmark technique when US available", "More complications", "US guidance"],["Dilating before confirming vein", "Arterial injury", "Confirm wire in vein"],["Leaving lines 'just in case'", "CLABSI, thrombosis", "Daily review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Preferred method for IJ insertion?", "Real-time 2D ultrasound.")}
${qa("Intern/MO", "How to prevent air embolism on removal?", "Head-down, exhale/Valsalva, occlusive dressing.")}
${qa("Specialist", "Site with lowest infection?", "Subclavian.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE TA49. Ultrasound locating devices for placing central venous catheters (via search summary). <a href="https://www.nice.org.uk/guidance/ta49/chapter/1-Guidance" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Ultrasound-guided central venous access review (PMC7223734) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7223734" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MSD Manual. How to do internal jugular vein cannulation, ultrasound-guided (via search summary). <a href="https://www.merckmanuals.com/professional/critical-care-medicine/how-to-do-central-vascular-procedures/how-to-do-internal-jugular-vein-cannulation-ultrasound-guided" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-4">FICM. New2ICU central venous catheter guide 2024 (via search summary). <a href="https://ficm.ac.uk/sites/ficm/files/documents/2024-08/New2ICU_Central_venous_catheter_guide.pdf" target="_blank" rel="noopener">FICM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["US guidance, complications, removal", "<span class='warn'>Search summary</span>", "NICE/PMC/MSD"],["Bundle details, tip confirmation", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cvccheck"]], "qc")}
` }
]
});
