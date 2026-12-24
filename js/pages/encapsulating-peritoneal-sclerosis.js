/* Encapsulating peritoneal sclerosis (EPS) — NEW (batch N-329, 22 Dec 2026). Related: dialysis-adult, kidney-transplant-adult, bowel-obstruction-adult, sclerosing-mesenteritis, retroperitoneal-fibrosis, parenteral-nutrition, malnutrition-older, ckd-adult, sbp-adult, short-bowel-syndrome. Sources (search summaries): EPS reviews (PMC6064970, PMC4164402, PMC3797668 — time on PD dominant risk; younger age, peritonitis, transplantation; diagnosis by obstruction symptoms + CT; definite diagnosis sometimes surgical; steroids early; tamoxifen reported effective, side effects; total enterolysis/PEEL for advanced); ISPD 2017 position paper on length of time on PD and EPS (Perit Dial Int 37:362 — not retrieved in detail); paediatric conservative case (PMC11815527). Stopping PD, nutrition, mortality recalled, marked. Calculator: epscalc. */
registerPage({
id: "encapsulating-peritoneal-sclerosis",
title: "Encapsulating peritoneal sclerosis (EPS)",
subtitle: "A rare, serious complication of long-term peritoneal dialysis in which a fibrous membrane encases the small bowel (via search summary). Risk factors (via search summary): time on PD (dominant), bioincompatible fluids, younger age, frequent peritonitis, and transplantation or PD stop (often presents after stopping PD). Diagnosis (via search summary): bowel obstruction symptoms plus CT showing peritoneal thickening, calcification and tethered or cocooned bowel; sometimes needs surgery to confirm. Treatment (via search summary): Steroids in the early inflammatory phase; Tamoxifen has been reported as effective (no prospective trials; DVT and endometrial risk); Advanced disease: enterolysis and peritonectomy at specialist centres; Recalled: Stop PD and transfer to haemodialysis; Nutrition support (often parenteral); High mortality;",
age: "Adults on long-term PD (> 5 years) or after stopping PD", specs: ["neph","surg"],
keywords: ["encapsulating peritoneal sclerosis","abdominal cocoon","peritoneal dialysis complication","long term PD bowel obstruction","peritoneal calcification CT","after kidney transplant PD","tamoxifen EPS","steroids peritoneal fibrosis","enterolysis peritonectomy","ultrafiltration failure","parenteral nutrition obstruction","recurrent peritonitis PD"],
related: ["dialysis-adult","kidney-transplant-adult","bowel-obstruction-adult","sclerosing-mesenteritis","retroperitoneal-fibrosis","parenteral-nutrition","malnutrition-older","ckd-adult","sbp-adult","short-bowel-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent bowel obstruction, weight loss and ultrafiltration failure in someone on peritoneal dialysis for many years — or after stopping PD or a kidney transplant — suggests encapsulating peritoneal sclerosis: confirm on CT (thickened, calcified peritoneum, cocooned bowel), stop PD, support nutrition, try steroids and/or tamoxifen early, and refer advanced disease for enterolysis at a specialist centre.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Long-term PD.</p></div>
<div><h4>Symptom</h4><p>Obstruction.</p></div>
<div><h4>CT</h4><p>Cocoon.</p></div>
<div><h4>Early</h4><p>Steroid/tamoxifen.</p></div>
<div><h4>Late</h4><p>Enterolysis.</p></div>
<div><h4>Support</h4><p>Nutrition.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, PD is used at JDWNRH; patients on PD for many years with abdominal symptoms need CT; specialist surgery requires referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~0.5–3% of PD patients, rising with years on PD (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic peritoneal injury → inflammation → fibrosis encasing bowel.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Elective PD stop after a set duration.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, vomiting, distension, weight loss, bloody effluent, mass.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Adhesions, malignancy, SBP, sclerosing mesenteritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT abdomen, CRP, albumin, effluent studies.</li></ul>
` },

{ id: "staging", title: "EPS tool", html: `
<p>Enter details: the tool estimates suspicion.</p>
<div class="calc" data-calc="epscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop PD; nutrition; drugs; surgery.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; tamoxifen (specialist); parenteral nutrition.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-transplant: EPS may appear after PD stopped.</li><li>Children: rare; conservative success reported.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["8 years PD, recurrent subacute obstruction", "CT; stop PD"],["Malnourished, cannot eat", "Parenteral nutrition"],["Complete obstruction, cocoon", "Specialist enterolysis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition, perforation, sepsis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Nephrology, dietetics, surgical review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Obstruction in long-term PD", [F.s("CT abdomen"), F.a, F.d("Encapsulation?"), F.b([["Yes", F.e("Stop PD; steroid/tamoxifen; nutrition")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring UF failure", "Missed early EPS", "Monitor"],["Early laparotomy outside centre", "High mortality", "Specialist"],["No nutrition plan", "Wasting", "PN"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main risk factor?", "Years on PD.")}
${qa("Intern/MO", "Imaging?", "CT abdomen.")}
${qa("Specialist", "Drugs tried?", "Steroids, tamoxifen.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EPS review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6064970/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">EPS diagnosis and treatment (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4164402/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">EPS review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3797668/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk, diagnosis, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Stop PD, mortality", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "epscalc"]], "qc")}
` }
]
});
