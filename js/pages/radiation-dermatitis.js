/* Radiation dermatitis — NEW (batch N-134, 16 Dec 2026). Related: breast-cancer-adult, chemo-symptoms, cancer-survivorship, ssti-adult, head-neck-cancer. Sources (search summaries): MASCC clinical practice guidelines for prevention and management of acute radiation dermatitis 2023 — Part 1 systematic review (eClinicalMedicine, PMC10166790) and Part 2 Delphi consensus (Lancet Oncology; 42 experts; prevention — photobiomodulation, Mepitel film and Hydrofilm (breast), mometasone, betamethasone, olive oil; management — Mepilex Lite dressings); Alberta Health Services 2025 guideline. Marked: skin care advice, grading, infection, Bhutan context (expert/local). No image used. */
registerPage({
id: "radiation-dermatitis",
title: "Radiation skin reactions",
subtitle: "Radiotherapy reddens and peels the skin in the treated area, worst in skin folds and 1–2 weeks after treatment ends. Gentle washing, moisturiser, a mild steroid cream and non-stick dressings for moist areas help most patients through.",
age: "Adults on radiotherapy", specs: ["onc","derm"],
keywords: ["radiation dermatitis","radiotherapy skin reaction","moist desquamation","radiation burn","skin care radiotherapy"],
related: ["breast-cancer-adult","chemo-symptoms","cancer-survivorship","ssti-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Consensus prevention options: barrier films (breast), <b>mometasone or betamethasone</b>, olive oil, photobiomodulation; manage moist reactions with silicone foam dressings (Mepilex Lite) (MASCC 2023).${r(1)}</p>
<div class="glance">
<div><h4>Wash</h4><p>Gently.</p></div>
<div><h4>Moisturise</h4><p>Daily.</p></div>
<div><h4>Itch</h4><p>Steroid cream.</p></div>
<div><h4>Moist</h4><p>Foam dressing.</p></div>
<div><h4>Peak</h4><p>1–2 weeks after.</p></div>
<div><h4>Ulcer</h4><p>Oncologist.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Radiotherapy started in Bhutan only recently; many patients still receive it in India and return home with skin reactions ${LB.loc()}. Topical steroids and dressings are available at district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Grades", html: `
${tbl(["Grade", "Appearance"], [["1", "Faint redness, dry peeling"],["2", "Bright redness, patchy moist peeling in folds"],["3", "Confluent moist peeling"],["4", "Ulceration, necrosis"]])}<p>RTOG-style ${LB.exp()}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Radiation damages basal cells; inflammation ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Evidence", html: `
<p>Evidence base limited; Delphi consensus (MASCC).</p>
` },

{ id: "presentation", title: "Timing", html: `
<ul><li>Starts 2–3 weeks into treatment, peaks after the end ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Infection", "Pus, spreading"],["Allergic contact dermatitis", "Products"],["Recall reaction", "Chemotherapy"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Swab if infection ${LB.exp()}.</p>
` },

{ id: "staging", title: "Radiation skin tool", html: `
<p>Choose grade and site: the tool gives care advice (MASCC; expert).</p>
<div class="calc" data-calc="raddermplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prevention: mild steroid cream, films (MASCC).</li><li>Moist: Mepilex Lite-type dressings (MASCC).</li><li>Infection: ${dr("cloxacillin")} ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Agent", "Note"], [["Mometasone / betamethasone cream", "Prevention (MASCC)"],["Olive oil", "Prevention (MASCC)"],[dr("paracetamol"), "Pain"]])}
` },

{ id: "populations", title: "Head and neck", html: `
<p>Mucositis and nutrition issues alongside ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Breast RT week 4, red and itchy", "Moisturiser, steroid cream"],
["Moist peeling under breast fold", "Foam dressing"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection, ulceration, late fibrosis ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review weekly during treatment ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Radiation skin", [F.s("Grade"), F.a, F.b([["Dry", F.e("Moisturiser, steroid")], ["Moist", F.e("Foam dressing")], ["Ulcer", F.e("Oncologist")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Adhesive tapes on skin", "Tears skin", "Avoid"],
["Stopping washing", "Infection", "Gentle washing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When does it peak?", "1–2 weeks after RT ends.")}
${qa("Intern/MO", "Prevention cream?", "Mometasone/betamethasone (MASCC).")}
${qa("Specialist", "Moist desquamation dressing?", "Silicone foam (Mepilex Lite) (MASCC).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MASCC clinical practice guidelines for acute radiation dermatitis 2023 — systematic review (PMC10166790) and Delphi consensus (PubMed 36990615); Alberta Health Services 2025 — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["MASCC", "<span class='warn'>Search summary</span>", "Core"],
["Skin care, grades", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "raddermplan"]], "qc")}
` }
]
});
