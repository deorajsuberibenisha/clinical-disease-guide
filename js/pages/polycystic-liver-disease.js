/* Polycystic liver disease (PLD) — NEW (batch N-317, 22 Dec 2026). Related: focal-liver-lesions, hepatomegaly-approach, pkd-adult, liver-transplant-recipient, liverabscess-adult, ckd-adult, renal-cyst-incidental, genetic-counselling, ascites-approach, choledochal-cyst. Sources (search summaries): EASL Clinical Practice Guidelines on the management of cystic liver diseases (J Hepatol 2022;77:1083–1108; PubMed 35728731); ERN RARE-LIVER position statement on medical management of PLD (2025, PMC12670357 — decision aid; aspiration sclerotherapy; fenestration; transplantation; somatostatin analogues in EASL and KDIGO ADPKD guidelines; 3–7% volume reduction; young women benefit most; everolimus/UDCA no benefit); surgical decision-making review (PubMed 41671922). Cyst-count definition, pregnancy/oestrogen, cyst infection treatment recalled, marked. Calculator: pldcalc. */
registerPage({
id: "polycystic-liver-disease",
title: "Polycystic liver disease (PLD)",
subtitle: "Multiple liver cysts (commonly more than 10, recalled), either isolated (ADPLD) or with autosomal dominant polycystic kidney disease (ADPKD). Liver function is usually preserved. Women predominate in severe disease, linked to oestrogen (via search summary); recalled: pregnancy and oestrogen therapy accelerate growth. Management (via search summary; EASL 2022 guideline decision aid by cyst number, location and size): Asymptomatic: no treatment; Dominant large cyst: aspiration sclerotherapy (aspiration alone recurs); Localised cysts: fenestration; Diffuse symptomatic disease: somatostatin analogues (3–7% volume reduction; best in young women); Partial hepatectomy: large reduction but high morbidity; Transplantation: only cure for severe disease with sarcopenia; Everolimus and ursodeoxycholic acid were not beneficial (via search summary). Recalled: avoid oestrogen; cyst infection needs prolonged fluoroquinolone and FDG-PET to localise; check kidneys (ADPKD) and family.",
age: "Adults (women 40+)", specs: ["gi","neph"],
keywords: ["polycystic liver disease","multiple liver cysts","ADPKD liver cysts","autosomal dominant polycystic liver","massive hepatomegaly cysts","oestrogen cyst growth women","somatostatin analogue lanreotide octreotide","aspiration sclerotherapy cyst","laparoscopic fenestration","liver transplant polycystic","cyst infection ciprofloxacin","EASL cystic liver guideline"],
related: ["focal-liver-lesions","hepatomegaly-approach","pkd-adult","liver-transplant-recipient","liverabscess-adult","ckd-adult","renal-cyst-incidental","genetic-counselling","ascites-approach","choledochal-cyst"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A massively enlarged liver full of cysts in a middle-aged woman — often with polycystic kidneys — is polycystic liver disease: reassure if asymptomatic, avoid oestrogen, use aspiration sclerotherapy for one dominant cyst, fenestration or resection for localised disease, somatostatin analogues for diffuse symptomatic disease, and refer for transplantation when there is malnutrition or severe symptoms.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Women, ADPKD.</p></div>
<div><h4>LFT</h4><p>Normal.</p></div>
<div><h4>Avoid</h4><p>Oestrogen.</p></div>
<div><h4>One cyst</h4><p>Sclerotherapy.</p></div>
<div><h4>Diffuse</h4><p>Somatostatin analogue.</p></div>
<div><h4>Severe</h4><p>Transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ultrasound diagnosis is available; somatostatin analogues and fenestration/transplant need referral — screen family members and kidneys ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most are asymptomatic ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ciliopathy (PKD1/2, PRKCSH, SEC63) → cholangiocyte proliferation and fluid secretion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds for surgery.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fullness, early satiety, pain, dyspnoea, malnutrition, hernias.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Simple cysts, hydatid, cystadenoma, Caroli, metastases.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>US/CT/MRI (liver volume), renal imaging, LFT, CA19-9 not useful, hydatid serology if relevant.</li></ul>
` },

{ id: "staging", title: "PLD tool", html: `
<p>Enter details: the tool suggests management.</p>
<div class="calc" data-calc="pldcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Symptom-based, volume-reducing.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("octreotide")} (or lanreotide); ${dr("ciprofloxacin")} for cyst infection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: cyst growth possible.</li><li>ADPKD: combined liver-kidney transplant if ESKD.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever + painful cyst", "Infection — PET, ciprofloxacin, drain"],["Huge liver, weight loss", "Transplant referral"],["Postmenopausal HRT request", "Avoid oestrogen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection, haemorrhage, compression (IVC, bile ducts), malnutrition.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptoms, weight, volume; renal function.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Polycystic liver", [F.s("Symptoms?"), F.a, F.d("Dominant cyst or diffuse?"), F.b([["Dominant", F.e("Aspiration sclerotherapy/fenestration")], ["Diffuse", F.e("Somatostatin analogue → transplant")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Aspiration alone", "Recurrence", "Add sclerotherapy"],["Oestrogen use", "Growth", "Avoid"],["Ignoring malnutrition", "Late transplant", "Assess sarcopenia"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Associated kidney disease?", "ADPKD.")}
${qa("Intern/MO", "Hormone to avoid?", "Oestrogen.")}
${qa("Specialist", "Medical therapy?", "Somatostatin analogues.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EASL CPG cystic liver diseases (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35728731/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ERN position statement on PLD (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12670357/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">PLD surgical decision-making review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/41671922/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment ladder", "<span class='warn'>Search summary</span>", "EASL/ERN"],["Cyst infection, pregnancy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pldcalc"]], "qc")}
` }
]
});
