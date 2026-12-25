/* Heparin-induced thrombocytopenia (HIT). NEW disease (batch N-89, 9 Dec 2026). Related: vte-adult, itp.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: apixaban 2.5 mg tablet only (NRH/RRH); heparin and enoxaparin; no argatroban/fondaparinux.
   Merck Manual Professional, Heparin-induced thrombocytopenia (Jun 2026, read this session: immune — antibodies to heparin–platelet
   factor 4 complex activate platelets → thrombocytopenia and paradoxical thrombosis (venous and arterial); occurs in up to ~2.4% with
   unfractionated heparin, less with LMWH; suspect if platelet count falls > 50%, usually 5–10 days after starting heparin; 4Ts score —
   0–3 low, 4–5 intermediate, 6–8 high probability; stop ALL heparin (including flushes, LMWH); start a non-heparin anticoagulant —
   argatroban, bivalirudin, fondaparinux, apixaban or rivaroxaban; do not give platelet transfusion routinely; warfarin only after
   platelet recovery; test for PF4–heparin antibodies). Image: PharmGKB HIT pathway. Second source not obtained — 1 source. */
registerPage({
id: "heparin-induced-thrombocytopenia",
title: "Heparin-Induced Thrombocytopenia (HIT)",
subtitle: "A dangerous immune reaction to heparin. About 5–10 days after starting heparin, antibodies activate the platelets: the platelet count falls by half, and — paradoxically — new clots form in veins and arteries. Every form of heparin must be stopped at once and a different, non-heparin blood thinner started. Platelet transfusion is not routinely given.",
age: "Adults (hospital patients on heparin)", specs: ["medicine", "surg", "cardio"],
keywords: ["heparin-induced thrombocytopenia", "HIT", "4Ts score", "platelet fall heparin", "PF4 antibodies", "argatroban", "fondaparinux", "heparin allergy", "thrombosis low platelets"],
related: ["vte-adult", "itp", "bleeding-adult", "ttp-hus"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Platelets fall &gt; 50% about 5–10 days after starting heparin, with or without a new clot → calculate the 4Ts. Intermediate or high score: <b>stop all heparin</b> (including flushes and LMWH) and start a non-heparin anticoagulant (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Timing</h4><p>5–10 days after heparin (Merck).</p></div>
<div><h4>Platelets</h4><p>Fall &gt; 50% (Merck).</p></div>
<div><h4>Danger</h4><p>Thrombosis, not bleeding (Merck).</p></div>
<div><h4>Score</h4><p>4Ts: 0–3 low, 4–5 mid, 6–8 high.</p></div>
<div><h4>Do</h4><p>Stop all heparin; non-heparin anticoagulant.</p></div>
<div><h4>Don't</h4><p>Warfarin before platelets recover.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML 2025 has apixaban as a 2.5 mg tablet (national and regional referral hospitals; 5 mg = 2 tablets, 10 mg = 4 tablets), which Merck lists as an option; argatroban, bivalirudin and fondaparinux are not on NEML. PF4–heparin antibody testing is unlikely to be available locally — use the 4Ts score and act clinically. Check the platelet count before and during heparin therapy so a fall is noticed.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Mechanism", "Antibodies to heparin–PF4 complex activate platelets"],
["Frequency", "Up to ~2.4% with unfractionated heparin; less with LMWH"],
["Main risk", "Venous and arterial thrombosis"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("HIT", [F.s("Heparin binds PF4"), F.a, F.e("IgG antibodies form (5–10 days)"), F.a, F.e("Platelets activated and consumed"), F.a, F.e("Thrombocytopenia + thrombosis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "This guide"], [
["Choice of anticoagulant", "Argatroban, bivalirudin, fondaparinux, apixaban, rivaroxaban", "Apixaban where available locally"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Note"], [
["Platelet fall &gt; 50%", "Merck"],
["New DVT, PE, limb ischaemia, stroke", "Paradoxical thrombosis (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Sepsis, DIC", "Abnormal clotting, unwell"],
["Dilution after surgery/transfusion", "Early fall, recovers"],
["Other drugs", "Drug-induced thrombocytopenia"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Serial platelet counts", "Detect fall"],
["4Ts score", "Pre-test probability (Merck)"],
["PF4–heparin antibody", "Confirm (Merck)"],
["Doppler / imaging", "Thrombosis"]])}
` },

{ id: "staging", title: "4Ts score", html: `
<p>Score each item 0–2; the tool gives the probability band and action (Merck).</p>
<div class="calc" data-calc="fourts"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Stop all heparin</b> — including LMWH and line flushes (Merck).${r(1)}</li>
<li>Start a non-heparin anticoagulant: argatroban, bivalirudin, fondaparinux, apixaban or rivaroxaban (Merck).</li>
<li>No routine platelet transfusion (Merck).</li>
<li>Warfarin only after platelet recovery (Merck).</li>
<li>Record 'heparin-induced thrombocytopenia' as an allergy.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use (Merck)", "Notes"], [
["Apixaban", "Non-heparin anticoagulant", "NEML: 2.5 mg tablet (NRH, RRH)"],
["Argatroban, bivalirudin", "IV options", "Not on NEML"],
["Fondaparinux, rivaroxaban", "Options", "Not on NEML"],
["Warfarin", "Only after platelet recovery", ""],
["LMWH", "Do NOT use", ""]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Cardiac surgery, orthopaedic patients", "Heparin exposure"],
["Kidney impairment", "Choice of non-heparin anticoagulant — specialist"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Day 7 of heparin, platelets 250 → 90, new leg DVT", "4Ts high — stop heparin, start apixaban/argatroban"],
["Platelets fall on day 1 after surgery", "Low 4Ts — other cause"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["DVT, PE, arterial thrombosis, limb loss", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Daily platelets until recovery; anticoagulation duration per thrombosis; heparin allergy label.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "HIT immune pathway", src: "images/hit-pathway.png", mod: "Pathway diagram", ctx: "Heparin-induced thrombocytopenia", loc: "Platelets, B cells, endothelium", find: "Heparin–PF4 complexes trigger anti-PF4/heparin IgG, which activates platelets, monocytes and endothelium", interp: "Platelet activation explains both the low count and the clots (Merck)", by: "PharmGKB", page: "https://commons.wikimedia.org/wiki/File:Heparin-induced_Thrombocytopenia.png", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Platelets falling on heparin", [F.e("4Ts score"), F.a, F.d("4 or more?"), F.a, F.b([["Yes", F.e("Stop all heparin; non-heparin anticoagulant; PF4 test")], ["0–3", F.ok("Look for other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Switching to LMWH", "Merck: do not use", "Non-heparin drug (Merck)"],
["Starting warfarin early", "Merck: only after recovery", "Wait for platelet recovery"],
["Giving platelets", "Merck: not routine", "Avoid unless bleeding"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main danger of HIT?", "Thrombosis (Merck).")}
${qa("Intern/MO", "Typical timing?", "5–10 days after starting heparin (Merck).")}
${qa("Specialist", "4Ts high band?", "6–8 (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Heparin-induced thrombocytopenia. Jun 2026. <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/thrombocytopenia-and-platelet-dysfunction" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; apixaban 2.5 mg on NEML"],
["Merck", "<span class='pass'>Read directly</span>", "Jun 2026"],
["Second source", "<span class='unv'>1 source</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "fourts"]], "qc")}` }
]
});
