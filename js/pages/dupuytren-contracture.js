/* Dupuytren contracture (Dupuytren disease). NEW disease (batch N-57, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (Dupuytren listed only as a sign of chronic liver disease); NEML 2025 (triamcinolone acetonide
   40 mg/mL injection; lignocaine 2%; no collagenase). Merck Manual Professional, Dupuytren Contracture (Apr 2025: commoner in men,
   after 45; autosomal dominant variable penetrance; diabetes, alcohol use disorder, epilepsy; tender palm nodule near ring/little
   finger → cord → MCP and PIP flexion; Garrod pads, Peyronie 7–10%, plantar fibromatosis; mimics; clinical diagnosis, imaging not
   needed; steroid injection into nodule before contracture; surgery if hand cannot be placed flat or significant PIP contracture;
   needle fasciotomy, external fixator, open fasciectomy; collagenase best at MCP, faster recovery; collagenase highest and surgery
   lowest recurrence at 2–5 years; recurrence risk factors). Topic page in this guide: hand-elbow-tendinopathy (Dupuytren in ddx).
   Second sources attempted: AAOS OrthoInfo Dupuytren page (404), NICE TA459/IPG (blocked 403) — NOT read. Every recommendation
   here therefore rests on Merck only and is marked 1 source in the qc table. */
registerPage({
id: "dupuytren-contracture",
title: "Dupuytren Contracture",
subtitle: "A slowly progressive thickening of the tissue under the skin of the palm. It starts as a lump or pit near the ring or little finger, forms a cord, and gradually pulls fingers into a bent position. It is painless in most people. When the hand can no longer lie flat on a table, a hand surgeon can release the cord.",
age: "Adults, mostly men over 45", specs: ["ortho", "surg", "rheum"],
keywords: ["Dupuytren contracture", "Dupuytren disease", "palmar fibromatosis", "bent finger", "ring finger contracture", "little finger cannot straighten", "palm nodule", "table-top test", "needle fasciotomy", "fasciectomy", "collagenase", "Garrod pads", "Peyronie"],
related: ["hand-elbow-tendinopathy", "carpal-tunnel-adult", "alcohol-adult", "cirrhosis-adult", "ra-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Dupuytren contracture is progressive contracture of the palmar fascia that flexes the fingers (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Men, after 45; family history; diabetes, alcohol, epilepsy (Merck).</p></div>
<div><h4>First sign</h4><p>Nodule or skin pit in the palm near the ring or little finger.</p></div>
<div><h4>Diagnosis</h4><p>Clinical. No imaging needed.</p></div>
<div><h4>Table-top test</h4><p>Cannot lay the hand flat → refer for surgery.</p></div>
<div><h4>Options</h4><p>Needle fasciotomy, open fasciectomy; collagenase where available.</p></div>
<div><h4>Recurrence</h4><p>Common, especially with young onset or family history.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG mentions Dupuytren contracture only as a sign of chronic liver disease — look for alcohol-related liver disease. triamcinolone 40 mg/mL and lignocaine 2% are on the NEML; collagenase is not. Release procedures are done by orthopaedic or plastic surgeons at referral hospitals.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Frequency", "One of the more common hand deformities"],
["Sex / age", "More common in men; rises after 45"],
["Inheritance", "Autosomal dominant with variable penetrance"],
["Associations", "Diabetes, alcohol use disorder, epilepsy"],
["Fingers", "Ring and little fingers most often"],
["Other sites", "Garrod knuckle pads, Peyronie disease (7–10%), plantar fibromatosis"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Dupuytren disease", [F.s("Genetic tendency ± diabetes, alcohol"), F.a, F.e("Palmar fascia thickens — nodule"), F.a, F.e("Cord forms along the finger"), F.a, F.e("Cord contracts — MCP then PIP joints flex"), F.a, F.e("Fixed bent finger; hand cannot lie flat")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["First procedure", "Needle fasciotomy / collagenase: faster recovery, fewer early complications", "Open fasciectomy: lowest recurrence at 2–5 years", "Fasciectomy for severe multi-finger disease; needle for single MCP cords (Merck)"],
["Steroid injection", "Helps tender nodule before contracture", "Tenderness often settles anyway", "Offer only for persistent tender nodules"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Stage", "Finding (Merck)"], [
["Early", "Skin puckering or pit just proximal to the palmar crease; tender nodule that becomes painless"],
["Cord", "Firm band from palm into finger"],
["Contracture", "Fixed flexion of MCP and then PIP joints; hand becomes arched"],
["Ectopic disease", "Garrod pads on PIP joint backs, penile curvature (Peyronie), sole nodules"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Locked trigger finger", "Painful click/lock at the A1 pulley; no cord"],
["Ulnar claw hand", "Weakness and numbness in ulnar distribution"],
["Diabetic stiff hand (cheiroarthropathy)", "Prayer sign; thick skin; no discrete cord"],
["Systemic sclerosis", "Skin thickening, Raynaud"],
["Complex regional pain syndrome", "Pain, swelling, colour change after injury"],
["Camptodactyly", "Congenital PIP flexion from childhood"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>Diagnosis is clinical; imaging is generally not needed (Merck).${r(2)}</p>
${tbl(["Test", "When"], [
["Measure angles with a goniometer", "Baseline and follow-up of MCP/PIP contracture"],
["Blood glucose / HbA1c", "Associated diabetes"],
["Liver tests", "Alcohol use, signs of liver disease (STG context)"],
["Nerve conduction", "Only if a neuropathy is suspected"]])}
` },

{ id: "staging", title: "Stage and options helper", html: `
<p>Choose what is present; the tool gives the sourced next step.</p>
<div class="calc" data-calc="dupplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Early disease (Merck)</h4>
<ul><li>Explain the natural history; teach the table-top test.</li>
<li>Tender nodule: usually settles; corticosteroid injection into the nodule (triamcinolone) may relieve tenderness before contractures develop.</li>
<li>Splinting or stretching alone does not reverse a cord — <span class="unv">not stated in source</span>.</li></ul>
<h4>Contracture (Merck)</h4>
<ul><li>Refer when the hand cannot be placed flat on a table, or especially when the PIP joint is significantly bent.</li>
<li><b>Percutaneous needle fasciotomy</b> — office procedure, quick recovery, higher recurrence.</li>
<li><b>Collagenase injection</b> — best for MCP contractures; more recurrence at 2–5 years; not available in Bhutan.</li>
<li><b>Open palmar/digital fasciectomy</b> — best for severe multi-finger disease; meticulous excision around nerves and vessels; lowest recurrence.</li>
<li>Dynamic external fixator for severe PIP contracture.</li>
<li>After surgery: hand therapy and night splinting per surgeon.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Triamcinolone acetonide", "Tender nodule injection", "NEML 40 mg/mL; before contracture"],
["Lidocaine (lignocaine) 2%", "Local anaesthetic for procedures", "NEML lignocaine 2%"],
["Collagenase clostridium histolyticum", "MCP cords", "Not available in Bhutan"],
[dr("paracetamol"), "Post-procedure pain", "Standard"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Young onset, family history, Garrod pads, Peyronie, plantar disease", "'Diathesis' — higher recurrence (Merck)"],
["Diabetes", "More common; check glucose"],
["Heavy alcohol use / liver disease", "Associated; screen"],
["Manual workers", "Plan time off work after fasciectomy"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Painless palm nodule, finger straight", "Reassure; table-top test; review"],
["Little finger PIP bent 50°", "Refer — PIP contracture recovers less well if delayed"],
["Recurrence 2 years after collagenase", "Surgical fasciectomy (lowest recurrence)"],
["Bent fingers in a man with jaundice and spider naevi", "Dupuytren plus chronic liver disease — assess liver (STG)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Recurrence", "Higher after needle and collagenase; diathesis features (Merck)"],
["Digital nerve or artery injury", "Surgery — tissue surrounds neurovascular bundles (Merck)"],
["Skin tear, flexor tendon rupture", "Collagenase / needle procedures"],
["Stiffness, CRPS", "After surgery"],
["Loss of function", "Untreated severe contracture"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review early disease every 6–12 months or sooner if the table-top test becomes positive. After treatment, follow hand therapy and watch for recurrence.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Dupuytren contracture", src: "images/dupuytren-hand.jpg", mod: "Clinical photograph", ctx: "Adult with Dupuytren disease", loc: "Palm and fingers", find: "Palmar cord with fixed flexion of the ring/little finger", interp: "Contracture of the palmar fascia flexing the MCP and PIP joints (Merck)", by: "Markbenecke", page: "https://commons.wikimedia.org/wiki/File:Hand_of_Morbus_Dupuytren_Patient.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Palm nodule or bent finger", [F.d("Mimic? (trigger, claw, CRPS)"), F.a, F.d("Hand flat on table?"), F.a, F.b([["Yes", F.e("Observe; steroid only for tender nodule")], ["No / PIP bent", F.ok("Refer: needle fasciotomy or fasciectomy")]]), F.a, F.e("Check glucose, alcohol, liver")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting too long with PIP contracture", "Poorer correction", "Refer when table-top test fails or PIP bends"],
["Calling it a trigger finger", "Wrong treatment", "Look for a cord; no locking"],
["Missing liver disease", "Untreated cirrhosis", "Ask about alcohol; check liver signs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which fingers are usually affected?", "Ring and little fingers.")}
${qa("Student", "Bedside test for referral?", "Table-top test — inability to lay the hand flat.")}
${qa("Intern/MO", "Three associated conditions?", "Diabetes, alcohol use disorder, epilepsy.")}
${qa("Specialist", "Which treatment has the lowest recurrence at 2–5 years?", "Open surgical fasciectomy (Merck).")}
${qa("Specialist", "Name two ectopic manifestations.", "Garrod knuckle pads; Peyronie disease; plantar fibromatosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (chronic liver disease signs); National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Dupuytren Contracture. Apr 2025. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/dupuytren-contracture" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "Sign of liver disease only"],
["Merck Dupuytren", "<span class='pass'>Read directly</span>", "Apr 2025"],
["Treatment indications and options", "<span class='unv'>1 source</span>", "Merck; AAOS page 404, NICE blocked"],
["Calculator", "<span class='pass'>Tested</span>", "dupplan"]], "qc")}` }
]
});
