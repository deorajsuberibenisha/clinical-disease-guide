/* Rare inherited coagulation factor deficiencies — NEW (batch N-295, 22 Dec 2026). Related: haemophilia-vwd, coagulation-tests, bleeding-adult, vitamin-k-deficiency-bleeding, heavy-menstrual-bleeding-adolescent, transfusion-adult, inherited-thrombophilia, epistaxis-adult, inherited-platelet-disorders, pph-preg. Sources: no search run this batch — recalled from UKHCDO guideline on rare coagulation disorders (Mumford AD et al. 2014), World Federation of Hemophilia Guidelines (2020) rare bleeding disorder sections, EN-RBD registry (Peyvandi F), marked. Calculator: rbdcalc. */
registerPage({
id: "rare-bleeding-disorders",
title: "Rare inherited coagulation factor deficiencies",
subtitle: "Autosomal recessive deficiencies of fibrinogen, prothrombin and factors V, VII, X, XI and XIII, and combined V+VIII deficiency. Each is rare (factor VII deficiency about 1 in 500,000), but they are more common with consanguinity. Factor XI deficiency is common in Ashkenazi Jews (recalled; UKHCDO and WFH guidance). Laboratory clues: Isolated prolonged PT: factor VII; Isolated prolonged APTT without a haemophilia history: factor XI (or VIII/IX, contact factors); Both prolonged: X, V, II or fibrinogen; NORMAL PT and APTT with delayed bleeding, umbilical stump bleeding and intracranial haemorrhage: factor XIII. Needs a specific FXIII assay; Fibrinogen disorders: afibrinogenaemia, hypofibrinogenaemia, dysfibrinogenaemia (low Clauss activity versus antigen; bleeding OR thrombosis); Bleeding phenotype correlates poorly with levels in FVII and FXI deficiency. Management: Local measures and tranexamic acid; Specific concentrates where available: fibrinogen concentrate; rFVIIa for FVII deficiency; FXI concentrate (thrombotic risk); FXIII concentrate as monthly prophylaxis for severe deficiency; prothrombin complex concentrate for FII and FX; Fresh frozen plasma for factor V and when concentrates are unavailable; cryoprecipitate for fibrinogen or FXIII when concentrates are unavailable; Prophylaxis for severe FXIII deficiency and afibrinogenaemia (risk of intracranial haemorrhage and miscarriage); Plan obstetric care: miscarriage risk in FXIII and fibrinogen deficiency; Carrier and family testing; register with a haemophilia centre;",
age: "All ages (often neonatal or childhood presentation)", specs: ["medicine","paeds"],
keywords: ["rare bleeding disorders","factor VII deficiency isolated prolonged PT","factor XI deficiency prolonged APTT","factor XIII deficiency umbilical stump bleeding","normal PT APTT bleeding factor XIII","afibrinogenaemia dysfibrinogenaemia","factor X deficiency","factor V deficiency fresh frozen plasma","combined factor V VIII","consanguinity bleeding disorder","fibrinogen concentrate cryoprecipitate","recombinant factor VIIa FVII deficiency"],
related: ["haemophilia-vwd","coagulation-tests","bleeding-adult","vitamin-k-deficiency-bleeding","heavy-menstrual-bleeding-adolescent","transfusion-adult","inherited-thrombophilia","epistaxis-adult","inherited-platelet-disorders","pph-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Unexplained bleeding with an isolated prolonged PT (factor VII), isolated prolonged APTT (factor XI) or both (X, V, II, fibrinogen) — or umbilical stump or intracranial bleeding with NORMAL tests (factor XIII) — suggests a rare factor deficiency; measure specific factors, use tranexamic acid and specific concentrates (or FFP/cryoprecipitate where unavailable), give prophylaxis for severe FXIII or fibrinogen deficiency, and plan surgery and pregnancy with a haemophilia centre.${r(1,2,3)}</p>
<div class="glance">
<div><h4>PT only</h4><p>FVII.</p></div>
<div><h4>APTT only</h4><p>FXI.</p></div>
<div><h4>Both</h4><p>X, V, II, Fbg.</p></div>
<div><h4>Normal</h4><p>FXIII.</p></div>
<div><h4>Treat</h4><p>Concentrate/FFP.</p></div>
<div><h4>Prophylaxis</h4><p>FXIII, afibrinogen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Specific factor concentrates are generally unavailable in Bhutan — FFP and cryoprecipitate from the national blood bank are the practical options; consider factor XIII deficiency in newborns with umbilical stump bleeding and normal clotting tests ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but relevant in consanguineous communities ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Recessive mutations reduce factor activity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prophylaxis thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Mucosal bleeding, haemarthrosis (severe), umbilical bleeding, ICH, menorrhagia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Vitamin K deficiency, liver disease, DIC, anticoagulants, acquired inhibitors.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>PT, APTT, Clauss fibrinogen, factor assays, FXIII assay, mixing studies.</li></ul>
` },

{ id: "staging", title: "Rare factor deficiency tool", html: `
<p>Enter test results: the tool suggests the likely factor.</p>
<div class="calc" data-calc="rbdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>TXA, concentrates, FFP/cryo, prophylaxis.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")}; rFVIIa; fibrinogen concentrate; FXIII concentrate; FFP; cryoprecipitate.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: umbilical bleeding, ICH.</li><li>Pregnancy: miscarriage risk (FXIII, fibrinogen).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Umbilical stump bleeding, normal PT/APTT", "FXIII assay; cryo/FFP"],["Isolated PT 25 s, no warfarin", "FVII assay; vitamin K first"],["Afibrinogenaemia, surgery", "Fibrinogen concentrate/cryo"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ICH, haemarthrosis, miscarriage, thrombosis (dysfibrinogenaemia, FXI concentrate).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Haemophilia centre; family testing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bleeding disorder suspected", [F.s("PT, APTT, fibrinogen"), F.a, F.d("All normal?"), F.b([["Yes", F.e("FXIII, platelet function, VWD")], ["No", F.e("Pattern → specific factor assays")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal tests = no disorder", "Missed FXIII", "FXIII assay"],["Isolated PT assumed liver", "Missed FVII", "Factor assay"],["No prophylaxis severe FXIII", "ICH", "Monthly concentrate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Isolated prolonged PT factor?", "Factor VII.")}
${qa("Intern/MO", "Normal PT/APTT with umbilical bleeding?", "Factor XIII deficiency.")}
${qa("Specialist", "Factor V deficiency treatment?", "FFP (no concentrate).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mumford AD et al. UKHCDO rare coagulation disorders (2014) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">World Federation of Hemophilia. Guidelines (2020) (recalled). <a href="https://www.wfh.org/" target="_blank" rel="noopener">WFH</a></li>
<li id="ref-3">Peyvandi F. EN-RBD (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "rbdcalc"]], "qc")}
` }
]
});
