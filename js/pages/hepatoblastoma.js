/* Hepatoblastoma — NEW (batch N-195, 22 Dec 2026). Related: childhood-solid-tumours, wilms-tumour, neuroblastoma, hcc-adult, preterm-child, hepatomegaly-approach, tumour-markers, cancer-survivorship, hearing-loss. Sources (search summaries): CHIC risk stratification (PMC4728840 — Children's Hepatic tumors International Collaboration, 1605 patients from 8 trials, central review; four risk groups very low/low/intermediate/high; inputs PRETEXT, metastasis, AFP, age bands &lt; 3, 3–7, ≥ 8; AFP cut-offs 100 and 1000 ng/mL); NCI PDQ Childhood liver cancer treatment; PMC5650231; PMC4408767; PMC4204244; NBK65790; PMC8837914 table; eScholarship: SIOPEL uses PRETEXT, metastasis, low AFP for standard vs high risk; risk-adapted therapy; cisplatin backbone for &gt; 30 years; small cell undifferentiated histology and AFP &lt; 100 associated with worse survival; PRETEXT matched pathology only 51% (overstaged 37%, understaged 12%); transplant a surgical option. SIOPEL-3 cisplatin monotherapy for standard risk, SIOPEL-6 sodium thiosulfate otoprotection, PHITT trial, PRETEXT IV/POST-TEXT transplant referral early, survival ~80%, AFP surveillance, audiology for cisplatin ototoxicity recalled, marked. Calculator: hbcalc. */
registerPage({
id: "hepatoblastoma",
title: "Hepatoblastoma",
subtitle: "Hepatoblastoma is the commonest primary liver cancer in children, usually under 3 years. Risk is higher with extreme prematurity or very low birth weight, Beckwith-Wiedemann syndrome and familial adenomatous polyposis. It presents as an asymptomatic abdominal mass or distension, sometimes with anorexia, weight loss or precocious puberty (β-hCG). Serum AFP is markedly raised in most cases, and a low AFP (< 100 ng/mL) carries a poor prognosis. Stage with PRETEXT (liver sections involved) and annotation factors on CT/MRI, plus chest CT for lung metastases. CHIC risk groups (very low to high) combine PRETEXT, metastases, AFP and age. Treatment is cisplatin-based neoadjuvant chemotherapy and complete surgical resection, with liver transplantation for unresectable tumours confined to the liver. Overall survival is ~80%, and AFP is used to monitor relapse.",
age: "Usually 6 months–3 years", specs: ["paeds","onc","surg","gi"],
keywords: ["hepatoblastoma","childhood liver cancer","abdominal mass infant","alpha-fetoprotein AFP","PRETEXT staging","CHIC risk stratification","SIOPEL","cisplatin hepatoblastoma","liver transplant child tumour","Beckwith-Wiedemann","prematurity hepatoblastoma","hepatomegaly toddler"],
related: ["childhood-solid-tumours","wilms-tumour","neuroblastoma","hcc-adult","preterm-child","hepatomegaly-approach","tumour-markers","cancer-survivorship","hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">CHIC risk groups combine PRETEXT, metastases, AFP and age;${r(1)} cisplatin is the chemotherapy backbone;${r(2)} AFP &lt; 100 ng/mL and small-cell undifferentiated histology predict worse survival.${r(2,3)}</p>
<div class="glance">
<div><h4>Age</h4><p>&lt; 3 years.</p></div>
<div><h4>Sign</h4><p>Abdominal mass.</p></div>
<div><h4>Marker</h4><p>AFP high.</p></div>
<div><h4>Stage</h4><p>PRETEXT.</p></div>
<div><h4>Treat</h4><p>Cisplatin + surgery.</p></div>
<div><h4>Unresectable</h4><p>Transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A toddler with a firm right upper quadrant mass needs ultrasound and AFP, then urgent referral to a paediatric oncology and liver surgery centre abroad ${LB.loc()}. Interpret AFP with age-specific ranges — infants normally have high AFP ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~1.5 per million children; rising with survival of extremely preterm infants ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Embryonal liver tumour with Wnt/β-catenin (CTNNB1) activation; histology fetal, embryonal, mixed, small cell undifferentiated.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Cisplatin monotherapy vs combination for standard risk; transplant timing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless abdominal distension/mass, hepatomegaly, anorexia, weight loss; rupture with haemoperitoneum rare; virilisation (β-hCG).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hepatocellular carcinoma (older children), mesenchymal hamartoma, infantile haemangioma, neuroblastoma or Wilms with liver mets, undifferentiated embryonal sarcoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound, then contrast MRI/CT liver for PRETEXT and annotation factors; CT chest.${r(1)}</li><li>AFP (age-adjusted), β-hCG, FBC, LFTs, coagulation.</li><li>Biopsy per protocol (often in infants/atypical cases).</li><li>Baseline audiology and renal function before cisplatin.</li></ul>
` },

{ id: "staging", title: "Hepatoblastoma tool", html: `
<p>Enter values: the tool estimates a simplified CHIC-style risk group.</p>
<div class="calc" data-calc="hbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Paediatric oncology MDT with liver transplant centre.</li><li>Neoadjuvant cisplatin-based chemotherapy; risk-adapted intensity.${r(2)}</li><li>Complete resection; early transplant referral for PRETEXT IV/central tumours.${r(2)}</li><li>Metastatic: intensified chemo, resection of lung mets.</li><li>Otoprotection (sodium thiosulfate) where available.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Cisplatin, doxorubicin, carboplatin, sodium thiosulfate (plain text); ${dr("ondansetron")}; ${dr("cotrimoxazole")} prophylaxis per protocol.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Beckwith-Wiedemann: AFP and ultrasound surveillance to age 4.</li><li>Ex-preterm infants: higher risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["18-month-old, liver mass, AFP 250 000", "Hepatoblastoma likely: staging, referral"],["Mass with AFP &lt; 100", "Poor prognostic/alternative diagnosis — biopsy"],["Rising AFP after resection", "Relapse work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cisplatin ototoxicity, nephrotoxicity, cardiotoxicity (doxorubicin), post-transplant immunosuppression complications, relapse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>AFP monthly then less often; imaging; audiology; growth.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Toddler with abdominal mass", [F.s("Ultrasound, AFP"), F.a, F.d("Liver mass + high AFP?"), F.b([["Yes", F.e("PRETEXT MRI/CT, chest CT → MDT")], ["No", F.e("Other tumour work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring age-normal AFP in infants", "Misinterpretation", "Age ranges"],["Late transplant referral", "Lost window", "Refer early"],["No hearing tests", "Missed ototoxicity", "Audiology"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key tumour marker?", "AFP.")}
${qa("Intern/MO", "Staging system?", "PRETEXT.")}
${qa("Specialist", "Option for unresectable liver-confined tumour?", "Liver transplantation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CHIC risk stratification of hepatoblastoma (PMC4728840) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4728840" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NCI PDQ. Childhood liver cancer treatment (via search summary). <a href="https://www.cancer.gov/types/liver/hp/child-liver-treatment-pdq" target="_blank" rel="noopener">NCI</a></li>
<li id="ref-3">Hepatoblastoma review (PMC5650231) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5650231" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CHIC inputs, cisplatin backbone, prognostic factors", "<span class='warn'>Search summary</span>", "CHIC/NCI/reviews"],["Protocol details, transplant timing, otoprotection", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hbcalc"]], "qc")}
` }
]
});
