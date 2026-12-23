/* Casts, splints and slings: application, care and complications — NEW (batch N-213, 22 Dec 2026). Related: fracture-adult, fractures-child, compartment-adult, vte-prophylaxis, complex-regional-pain-syndrome, pressure-ulcer, wrist-fractures, ankle-fractures, foot-fractures, fracture-rehab. Sources (search summaries): Patient cast-care leaflets (Alberta MyHealth; Mayo Clinic child cast; UW ortho cast handout; UHN hand program; UCSF Benioff children's; Michigan Medicine; Johns Hopkins cast care; Leeds THT; CUH advice for patients with a cast; HealthLinkBC; Asante; CHOC; NNUH instructions following application of a cast; Kaiser; WCHC; Merck Manual; SCHN NSW): pain under cast is a warning sign; tight cast — swelling, cold, pale/bluish digits; burning, persistent pins and needles; cast too loose/tight, soft, cracked, rubbing; inspect skin daily; infection signs — redness, fever, discharge, odour, staining, localised heat; keep dry, elevate, exercise free joints; notify if elevation and movement do not help. Application principles, compartment syndrome action, VTE (NG89), complications recalled, marked. Calculator: castcalc. */
registerPage({
id: "cast-splint-care",
title: "Casts, splints and slings: application, care and complications",
subtitle: "Casts (plaster of Paris or fibreglass), backslabs, splints and slings are the basic immobilisation tools in fracture care. Acute fractures with expected swelling get a backslab or split cast for the first days, completed later. Pad bony prominences and mould without indentations. Immobilise the joint above and below for long-bone fractures, in a functional position (e.g. hand in the \"safe position\", metacarpophalangeal joints flexed and interphalangeal joints extended). Check and document neurovascular status before and after application, and give written advice. Warning signs, return immediately: increasing pain not relieved by elevation and analgesia; pain on passive stretch of the fingers or toes; numbness, persistent pins and needles or burning; pale, blue, cold or swollen digits; inability to move the digits; a tight cast; and fever, foul smell, discharge or staining (pressure sore or infection). A compartment syndrome suspicion means split the cast and padding down to skin, elevate to heart level, and arrange urgent orthopaedic review for fasciotomy. Other complications are pressure sores (especially with neuropathy or in children unable to report), skin maceration, joint stiffness, disuse atrophy, CRPS, cast burns (plaster setting heat) and VTE. Assess VTE risk for every patient with lower-limb immobilisation, and give LMWH where risk outweighs bleeding risk (NICE NG89). Advice: elevate, keep the cast dry, move the free joints, no objects inside the cast, no weight bearing on plaster until set (48 hours for POP).",
age: "All ages", specs: ["ortho","emerg","paeds"],
keywords: ["cast care","plaster of Paris","backslab","splint","sling","tight cast","cast complications","compartment syndrome cast","pressure sore under cast","VTE lower limb immobilisation","fibreglass cast","cast advice leaflet"],
related: ["fracture-adult","fractures-child","compartment-adult","complex-regional-pain-syndrome","pressure-ulcer","wrist-fractures","ankle-fractures","foot-fractures","fracture-rehab"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain under the cast, burning, persistent pins and needles, pale/cold digits or a tight cast are warning signs; odour, discharge, staining or localised heat suggest infection or pressure sore.${r(1,2)} Split to skin if compartment syndrome suspected.</p>
<div class="glance">
<div><h4>Before</h4><p>Neurovascular check.</p></div>
<div><h4>Acute</h4><p>Backslab.</p></div>
<div><h4>Advice</h4><p>Elevate, dry.</p></div>
<div><h4>Red flag</h4><p>Pain on stretch.</p></div>
<div><h4>Action</h4><p>Split to skin.</p></div>
<div><h4>Legs</h4><p>VTE risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Patients may live hours from the facility — give clear verbal and written warning signs (in Dzongkha where possible) and a backslab rather than a full cast for fresh fractures ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Good cast technique prevents many complications ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Swelling inside rigid cast raises pressure; bony prominences ulcerate under pressure.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thromboprophylaxis thresholds in lower-limb casts.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>See warning signs.${r(1)}</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Fracture pain, DVT, CRPS, infection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; X-ray after reduction/cast change.</li><li>Compartment pressure if unclear.</li></ul>
` },

{ id: "staging", title: "Cast tool", html: `
<p>Tick symptoms: the tool triages urgency.</p>
<div class="calc" data-calc="castcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Elevate, analgesia; review within hours if symptoms.</li><li>Split cast and padding to skin for neurovascular compromise.</li><li>Window/replace cast for pressure areas.</li><li>LMWH for high VTE risk lower-limb immobilisation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("enoxaparin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: cannot always report pain — check frequently.</li><li>Diabetic neuropathy: pressure sores — padding, early review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child crying all night after cast", "Remove/split, examine"],["Foul smell from cast", "Remove, inspect skin"],["Leg cast, previous DVT", "LMWH prophylaxis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Compartment syndrome, pressure sore, burns, stiffness, CRPS, VTE.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Fracture clinic as planned; cast check 24–48 h if fresh.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Problem with cast", [F.s("Assess neurovascular"), F.a, F.d("Compromise?"), F.b([["Yes", F.e("Split to skin, urgent ortho")], ["No", F.e("Elevate, adjust cast")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Full cast on fresh swelling", "Compartment syndrome", "Backslab"],["Splitting plaster but not padding", "Pressure persists", "Split to skin"],["No VTE assessment", "DVT/PE", "Assess"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Earliest compartment syndrome sign?", "Pain out of proportion / on passive stretch.")}
${qa("Intern/MO", "First action for tight cast?", "Split cast and padding to skin, elevate.")}
${qa("Specialist", "POP weight-bearing time?", "~48 hours.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CUH. Advice for patients with a cast (via search summary). <a href="https://cuh.nhs.uk/patient-information/advice-for-patients-with-a-cast" target="_blank" rel="noopener">CUH</a></li>
<li id="ref-2">HealthLinkBC. Cast care tips (via search summary). <a href="https://www.healthlinkbc.ca/healthwise/cast-care-tips" target="_blank" rel="noopener">HealthLinkBC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Warning signs, care advice", "<span class='warn'>Search summary</span>", "Patient leaflets"],["Application principles, VTE, compartment action", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "castcalc"]], "qc")}
` }
]
});
