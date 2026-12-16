/* Periodic fever in children (PFAPA and hereditary periodic fevers) — NEW (batch N-131, 16 Dec 2026). Related: tonsillopharyngitis, recurrent-aphthous-stomatitis, fever-approach, neutropenia-child, behcet-disease, amyloidosis. Sources read: Merck Manual Professional, PFAPA syndrome (Nov 2025 — commonest periodic fever in children; onset 2–5 years, more in boys; fevers 3–6 days every 21–28 days; pharyngitis, aphthous ulcers, adenopathy; healthy between with normal growth; diagnosis clinical — ≥ 3 regular febrile episodes up to 5 days, pharyngitis plus adenopathy or ulcers; CRP/ESR raised only during episodes; no neutropenia or other symptoms — rule out cyclic neutropenia; treatment single-dose prednisone/betamethasone aborts attacks; cimetidine, colchicine prophylaxis; rarely tonsillectomy) and Introduction to hereditary periodic fever syndromes (FMF, HIDS, TRAPS, cryopyrinopathies, PAPA; < 10% start after 18). Marked: prednisolone dose, diary, cyclic neutropenia schedule (expert). No image used. */
registerPage({
id: "periodic-fever-child",
title: "Periodic fever in children (PFAPA)",
subtitle: "A toddler with high fever, sore throat, mouth ulcers and swollen neck glands every 3–4 weeks — healthy in between and growing well — usually has PFAPA, not repeated tonsillitis. It needs a fever diary, not repeated antibiotics; a single steroid dose stops the attack, and it fades with age.",
age: "Children 1–10 years", specs: ["paeds"],
keywords: ["PFAPA","periodic fever","recurrent fever child","periodic fever aphthous stomatitis pharyngitis adenitis","cyclic neutropenia","autoinflammatory","familial Mediterranean fever"],
related: ["tonsillopharyngitis","recurrent-aphthous-stomatitis","fever-approach","behcet-disease","amyloidosis"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">PFAPA: onset 2–5 years; fevers 3–6 days every 21–28 days with pharyngitis, aphthous ulcers, adenopathy; well between (Merck).${r(1)} Exclude cyclic neutropenia; a <b>single dose of steroid</b> aborts attacks; colchicine or cimetidine prevent; tonsillectomy rarely (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Every</h4><p>3–4 weeks.</p></div>
<div><h4>Lasts</h4><p>3–6 days.</p></div>
<div><h4>Signs</h4><p>Throat, ulcers, nodes.</p></div>
<div><h4>Between</h4><p>Well.</p></div>
<div><h4>Exclude</h4><p>Neutropenia.</p></div>
<div><h4>Treat</h4><p>1 steroid dose.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Children with PFAPA often receive many courses of antibiotics for 'tonsillitis' at BHUs ${LB.loc()}. A simple fever calendar kept by the parents makes the diagnosis ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Criteria (Merck)", html: `
<ul><li>≥ 3 regular febrile episodes up to 5 days.</li><li>Pharyngitis plus adenopathy or aphthous ulcers.</li><li>Well between episodes, normal growth.</li><li>No neutropenia or other system involvement.</li></ul>
` },

{ id: "patho", title: "Mechanism (Merck)", html: `
<p>Innate immune dysregulation (NLRP3 inflammasome, IL-1β); polygenic.</p>
` },

{ id: "conflicts", title: "Tonsillectomy", html: `
<p>Effective for some, but rarely needed (Merck).</p>
` },

{ id: "presentation", title: "Features (Merck)", html: `
<ul><li>Fever, sore throat, ulcers, tender nodes, fatigue, chills, sometimes abdominal pain, headache.</li></ul>
` },

{ id: "ddx", title: "Differential (Merck)", html: `
${tbl(["Condition", "Clue"], [["Cyclic neutropenia", "Neutropenia every 21 days"],["Hereditary periodic fevers", "Family history, serositis, rash"],["Recurrent infections", "Irregular, positive cultures"],["JIA, IBD, lymphoma", "Symptoms between"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [["CRP in and between attacks", "Raised only in attacks (Merck)"],["FBC serial", "Cyclic neutropenia"],["Throat swab", "Negative " + LB.exp()]])}
` },

{ id: "staging", title: "PFAPA tool", html: `
<p>Enter onset, length, interval and episodes, tick features: the tool checks PFAPA criteria (Merck).</p>
<div class="calc" data-calc="pfapachk"></div>
` },

{ id: "manage", title: "Management (Merck)", html: `
<ul><li>${dr("prednisolone")} single dose at onset of attack (dose expert).</li><li>${dr("colchicine")} or cimetidine prophylaxis.</li><li>Tonsillectomy rarely.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("prednisolone"), "1–2 mg/kg once " + LB.exp()],[dr("colchicine"), "Prophylaxis (Merck)"],["Antibiotics", "Not needed " + LB.exp()]])}
` },

{ id: "populations", title: "Adults", html: `
<p>PFAPA is recognised in adults too (Merck).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["3-year-old, fever every 4 weeks, ulcers, nodes", "PFAPA — diary, steroid"],
["Neutrophils 0.3 in each fever", "Cyclic neutropenia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Benign; steroids may shorten intervals (expert).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review every 3–6 months; usually resolves later in childhood ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent fevers", [F.s("Fever diary"), F.a, F.d("Regular + throat/ulcers/nodes + well between?"), F.a, F.b([["Yes", F.e("PFAPA")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Repeated antibiotics", "No benefit", "Diary"],
["Missing cyclic neutropenia", "Infection risk", "FBC"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical interval?", "21–28 days (Merck).")}
${qa("Intern/MO", "Abortive treatment?", "Single-dose steroid (Merck).")}
${qa("Specialist", "Condition to exclude?", "Cyclic neutropenia (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. PFAPA syndrome; Introduction to hereditary periodic fever syndromes. <a href="https://www.merckmanuals.com/professional/pediatrics/hereditary-periodic-fever-syndromes/pfapa-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],
["Steroid dose", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "pfapachk"]], "qc")}
` }
]
});
