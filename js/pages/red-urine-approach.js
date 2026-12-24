/* Red or dark urine: approach — NEW (batch N-354, 22 Dec 2026). Related: haematuria-adult, haematuria-child, rhabdomyolysis, haemolytic-anaemia, pnh, acute-porphyria, urinalysis-interpretation, abnormal-lfts, agn-child, stones-adult. Sources (search summaries): Patient.info Urine dipstick analysis (haemoglobinuria dipstick-positive no RBC; free Hb/myoglobin diffuse vs intact RBC dots; haemolysis features; myoglobin with rhabdomyolysis; beetroot, rifampicin, nitrofurantoin, senna; porphyria darkens on standing; bilirubin); BAUS urinalysis teaching (TJW); bpac NZ Haematuria on dipstick (exclude UTI, exercise, menstruation, myoglobinuria); LITFL urinalysis; Patient.info haematuria (dysmorphic RBC renal origin). Centrifugation, CK/haemolysis/bilirubin, GN clue recalled, marked. Calculator: redurinecalc. */
registerPage({
id: "red-urine-approach",
title: "Red or dark urine: approach",
subtitle: "Discoloured urine may be haematuria (red cells on microscopy), haemoglobinuria (intravascular haemolysis) or myoglobinuria (rhabdomyolysis). In the last two, the dipstick is blood-positive with no red cells and a uniform colour change. It may also be bilirubin (dark, tea-coloured), porphyria (darkens on standing), or food and drugs (beetroot, rifampicin, nitrofurantoin, senna) (via search summary). Via search summary: exclude transient causes such as UTI, exercise and menstruation. Recalled: Centrifuge the sample: a red sediment means red cells; a red supernatant means pigment; Check CK, haemolysis screen, bilirubin; Cola urine plus oedema and hypertension suggests glomerulonephritis;",
age: "All ages", specs: ["neph","uro","medicine"],
keywords: ["red urine","dark urine","haematuria","haemoglobinuria","myoglobinuria","dipstick blood no red cells","beetroot urine","rifampicin urine","porphyria urine","bilirubinuria","cola-coloured urine","rhabdomyolysis"],
related: ["haematuria-adult","haematuria-child","rhabdomyolysis","haemolytic-anaemia","pnh","acute-porphyria","urinalysis-interpretation","abnormal-lfts","agn-child","stones-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For red, brown or dark urine, dipstick and microscopy split the causes: blood-positive with red cells on microscopy is haematuria; blood-positive with no red cells is haemoglobin (haemolysis) or myoglobin (rhabdomyolysis — check CK urgently); blood-negative means bilirubin, porphyria, food (beetroot) or drugs (rifampicin, nitrofurantoin, senna) — and always exclude UTI, menstruation and recent strenuous exercise before investigating haematuria.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Step 1</h4><p>Dipstick blood.</p></div>
<div><h4>RBC +</h4><p>Haematuria.</p></div>
<div><h4>RBC −</h4><p>Hb or myoglobin.</p></div>
<div><h4>Check</h4><p>CK, haemolysis.</p></div>
<div><h4>Blood −</h4><p>Food, drugs, bili.</p></div>
<div><h4>Exclude</h4><p>UTI, menses.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, rifampicin for TB commonly turns urine orange-red — warn patients at the start of treatment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Colour alone cannot identify the cause (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Haem pigments, bilirubin, porphyrins, dyes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>When to do microscopy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Muscle pain (rhabdo), pallor/jaundice (haemolysis), oedema (GN), loin pain (stones).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>See tool.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dipstick, microscopy, culture, CK, LDH, haptoglobin, bilirubin, renal function, urine porphobilinogen.</li></ul>
` },

{ id: "staging", title: "Red urine tool", html: `
<p>Enter findings: the tool suggests the cause.</p>
<div class="calc" data-calc="redurinecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-specific; fluids in rhabdomyolysis.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Stop or explain discolouring drugs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>G6PD deficiency: haemoglobinuria after triggers.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CK > 5× after exertion", "Rhabdomyolysis — IV fluids"],["Dark urine, abdominal pain, neuropathy", "Acute porphyria"],["Cola urine + hypertension", "Glomerulonephritis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI (pigment nephropathy).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat dipstick after cause treated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red/dark urine", [F.s("Dipstick blood"), F.a, F.d("RBC on microscopy?"), F.b([["Yes", F.e("Haematuria work-up")], ["No", F.e("CK, haemolysis screen")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming haematuria", "Missed rhabdo", "Microscopy"],["Missing drug cause", "Over-investigation", "Drug history"],["Testing during menses", "False positive", "Repeat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Dipstick + no RBC?", "Haemoglobin or myoglobin.")}
${qa("Intern/MO", "Urine darkens on standing?", "Porphyria.")}
${qa("Specialist", "Myoglobinuria test?", "CK.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Urine dipstick analysis (via search summary). <a href="https://patient.info/doctor/urine-dipstick-analysis" target="_blank" rel="noopener">Patient.info</a></li>
<li id="ref-2">Haematuria on dipstick (via search summary). <a href="https://bpac.org.nz/BT/2013/June/urine-tests.aspx" target="_blank" rel="noopener">bpac NZ</a></li>
<li id="ref-3">LITFL urinalysis (via search summary). <a href="https://litfl.com/urinalysis/" target="_blank" rel="noopener">LITFL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Differential", "<span class='warn'>Search summary</span>", "Guides"],["Centrifugation, clues", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "redurinecalc"]], "qc")}
` }
]
});
