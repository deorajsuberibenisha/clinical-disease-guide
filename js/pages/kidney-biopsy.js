/* Kidney biopsy: indications and safety — NEW (batch N-257, 22 Dec 2026). Related: glomerular-adult, aki-adult, iga-nephropathy, lupus-nephritis, anti-gbm-disease, anca-associated-vasculitis, diabetic-kidney-disease, kidney-transplant-adult, periprocedural-anticoagulation, urinalysis-interpretation. Sources: no search run for this topic this batch — content recalled from KDIGO 2021 glomerular diseases guideline (biopsy indications, PLA2R exceptions), Renal Association/UK Kidney Association renal biopsy standards (2017), Poggio 2020 meta-analysis of biopsy complications, Manno 2004 (desmopressin RCT), marked. Calculator: kbxcalc. */
registerPage({
id: "kidney-biopsy",
title: "Kidney biopsy: indications and safety",
subtitle: "Percutaneous native kidney biopsy, usually ultrasound-guided with a 16–18G needle, is the gold standard for diagnosing parenchymal kidney disease. Indications: Nephrotic syndrome in adults (except a typical diabetic picture, or PLA2R-positive membranous with preserved function, where biopsy may be avoided per KDIGO 2021); Unexplained AKI or RPGN; Glomerular haematuria with proteinuria over 0.5–1 g/day, or declining eGFR; Systemic disease with kidney involvement (SLE, vasculitis, myeloma, amyloid, sarcoid); Unexplained CKD with normal-sized kidneys; Transplant dysfunction; Contraindications: Uncontrolled bleeding diathesis or uncontrolled hypertension (over 160/100 or so); Small shrunken kidneys (under 9 cm: chronic, low yield); Solitary native kidney (relative; consider open or transjugular); Multiple cysts, hydronephrosis, active infection; Uncooperative patient; Pre-procedure: FBC, coagulation, group and save; BP control; Stop antiplatelets (aspirin about 5–7 days, clopidogrel 7 days, depending on indication) and anticoagulants per protocol; Desmopressin 0.3 µg/kg IV for uraemia (urea over 20 mmol/L) or bleeding risk; Consent: bleeding; Complications: Macroscopic haematuria 3–5%; Perinephric haematoma (often minor); Transfusion about 1–2%; intervention (embolisation) about 0.3–1%; AV fistula; nephrectomy or death very rare (about 0.1% or less); Risk factors: female, low Hb, high creatinine, AKI, high BP. Post-procedure: bed rest 4–6 hours (often 6–24 hours), BP, pulse and urine colour observation, Hb check; most bleeding occurs within 8–12 hours. Day-case is possible in low-risk patients.",
age: "Adults and children", specs: ["neph"],
keywords: ["kidney biopsy","renal biopsy indications","percutaneous renal biopsy","biopsy bleeding risk","desmopressin before biopsy","stopping aspirin before kidney biopsy","small kidneys contraindication","transjugular renal biopsy","post biopsy haematuria","perinephric haematoma","PLA2R membranous no biopsy","nephrotic syndrome biopsy"],
related: ["glomerular-adult","aki-adult","iga-nephropathy","lupus-nephritis","anti-gbm-disease","anca-associated-vasculitis","diabetic-kidney-disease","kidney-transplant-adult","periprocedural-anticoagulation","urinalysis-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Biopsy unexplained AKI/RPGN, adult nephrotic syndrome, glomerular haematuria with proteinuria or falling eGFR, and kidney involvement in systemic disease; avoid in small kidneys, uncontrolled BP or bleeding; stop antithrombotics, consider desmopressin in uraemia; watch BP, pulse, urine and Hb for 6–24 h — bleeding needing transfusion occurs in ~1–2%.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Why</h4><p>Diagnosis changes Rx.</p></div>
<div><h4>Avoid</h4><p>Small kidneys.</p></div>
<div><h4>BP</h4><p>Control first.</p></div>
<div><h4>Uraemia</h4><p>Desmopressin.</p></div>
<div><h4>Bleed</h4><p>~1–2% transfused.</p></div>
<div><h4>Observe</h4><p>6–24 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Kidney biopsy is done at JDWNRH with histology limited for immunofluorescence/electron microscopy — samples may be sent abroad; plan the biopsy so results change management ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Key diagnostic procedure in nephrology ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cortical sampling; bleeding from interlobar/arcuate vessels.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Observation duration; day-case biopsy.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Post-biopsy pain, haematuria, hypotension if bleeding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable — procedure page.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>US kidney size, FBC, coagulation, G&amp;S, BP.</li></ul>
` },

{ id: "staging", title: "Biopsy risk tool", html: `
<p>Enter values: the tool checks readiness and bleeding risk.</p>
<div class="calc" data-calc="kbxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Preparation, observation, complication management.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("desmopressin")}; hold ${dr("aspirin")}, ${dr("clopidogrel")}, anticoagulants per protocol.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: only if result changes management before 32 weeks.</li><li>Solitary kidney: consider transjugular.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Kidneys 8 cm, eGFR 15", "Biopsy unlikely to help"],["Urea 35, needs biopsy", "Desmopressin pre-procedure"],["Hb falls 20 g/L, flank pain post-biopsy", "CT angiography, transfuse, embolisation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haematuria, haematoma, AV fistula, rarely nephrectomy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb at 6 h; review result in MDT.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Biopsy considered", [F.s("Will result change management?"), F.a, F.d("Contraindications?"), F.b([["Yes", F.e("Correct or alternative route")], ["No", F.e("US-guided biopsy + observation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Biopsy of small kidneys", "Risk, no benefit", "Check size"],["Uncontrolled BP", "Bleeding", "Control first"],["Early discharge high risk", "Missed bleed", "Observe"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gold standard for GN diagnosis?", "Kidney biopsy.")}
${qa("Intern/MO", "Uraemic bleeding prevention?", "Desmopressin.")}
${qa("Specialist", "Transfusion rate?", "~1–2%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">KDIGO 2021 glomerular diseases guideline (recalled, not searched). <a href="https://kdigo.org/guidelines/gd/" target="_blank" rel="noopener">KDIGO</a></li>
<li id="ref-2">UK Kidney Association. Renal biopsy standards (recalled). <a href="https://ukkidney.org/" target="_blank" rel="noopener">UKKA</a></li>
<li id="ref-3">Poggio ED, et al. Complications of kidney biopsy meta-analysis (2020) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/32461342/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, risks, protocol", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "kbxcalc"]], "qc")}
` }
]
});
