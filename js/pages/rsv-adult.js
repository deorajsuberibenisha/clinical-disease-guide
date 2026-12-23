/* Respiratory syncytial virus (RSV) in adults — NEW (batch N-218, 22 Dec 2026). Related: influenza, covid-19, pneumonia-adult, copd-adult, hf-adult, adult-immunisation, bronchiolitis-child, isolation-precautions, older-people-health, asthma-adult. Sources (search summaries): CDC MMWR 73(32) 2024 ACIP updated RSV vaccine recommendations; MMWR 72(29) 2023; ACIP evidence-to-recommendations for protein subunit, mRNA (mResvia) and Pfizer bivalent RSVpreF (Abrysvo) vaccines; PMC10360650: June 2024 — all adults ≥ 75 and adults 60–74 at increased risk should receive a single dose; 2023 shared clinical decision-making for ≥ 60 replaced due to SCDM challenges; adults ≥ 75 &lt; 10% of population but nearly half of RSV hospitalisations and most deaths; 90,000–140,000 annual hospitalisations in adults ≥ 65 (2016–2020); Arexvy and Abrysvo single-dose protein subunit, Abrysvo approved 31 May 2023; mResvia single-dose mRNA; protein subunit reduces LRTD in ≥ 75. Clinical features, diagnosis, supportive care, ribavirin, maternal vaccine, GBS signal recalled, marked. Calculator: rsvcalc. */
registerPage({
id: "rsv-adult",
title: "Respiratory syncytial virus (RSV) in adults",
subtitle: "RSV, best known for infant bronchiolitis, also causes substantial disease in older adults and in adults with chronic heart or lung disease, diabetes, CKD, immunocompromise or frailty, and in care home residents. It causes upper respiratory infection, acute bronchitis, pneumonia, and exacerbations of COPD, asthma and heart failure. In the US, RSV causes 90,000–140,000 hospitalisations a year in adults ≥ 65. Adults ≥ 75 make up < 10% of adults but nearly half of adult RSV hospitalisations and most deaths. It is seasonal (winter in temperate and northern regions; in Bhutan, typically the cold season). Clinically it is indistinguishable from influenza or COVID-19, though wheeze is more common. Diagnosis: multiplex PCR on a nasopharyngeal swab when it will change management or infection control. Treatment is supportive: oxygen to target, bronchodilators, steroids for COPD or asthma exacerbation, heart failure management, and antibiotics only for bacterial co-infection. No routine antiviral is recommended for immunocompetent adults; ribavirin is used selectively in severely immunocompromised patients such as transplant recipients. Infection control: droplet and contact precautions, hand hygiene, cohorting. Prevention (ACIP June 2024): a single dose of RSV vaccine for all adults ≥ 75, and for adults 60–74 at increased risk (chronic disease, care home residence). Options are the protein subunit vaccines Arexvy (GSK) and Abrysvo (Pfizer) and the mRNA vaccine mResvia (Moderna). Abrysvo is also given at 32–36 weeks of pregnancy to protect infants; nirsevimab is for infants. Ideally give before the RSV season; it is not currently repeated annually. Rare Guillain–Barré signal with protein subunit vaccines.",
age: "Adults (older and high-risk)", specs: ["id","resp","medicine"],
keywords: ["RSV adult","respiratory syncytial virus older adults","RSV vaccine","Arexvy","Abrysvo","mResvia","ACIP RSV 2024","RSV pneumonia","COPD exacerbation viral","multiplex PCR respiratory","RSV hospitalisation elderly","maternal RSV vaccine"],
related: ["influenza","covid-19","pneumonia-adult","copd-adult","hf-adult","adult-immunisation","bronchiolitis-child","older-people-health","asthma-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ACIP 2024: single RSV vaccine dose for all adults ≥ 75 and 60–74 at increased risk; ≥ 75s account for ~half of adult RSV hospitalisations; treatment is supportive.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Older, chronic disease.</p></div>
<div><h4>Causes</h4><p>Pneumonia, COPD flare.</p></div>
<div><h4>Test</h4><p>Multiplex PCR.</p></div>
<div><h4>Treat</h4><p>Supportive.</p></div>
<div><h4>Vaccine</h4><p>≥ 75; 60–74 risk.</p></div>
<div><h4>Doses</h4><p>Single.</p></div>
</div>
${box("bt", "Bhutan note", `<p>RSV vaccines for adults are not yet in the national programme — focus on supportive care, infection control in wards and winter preparedness for older people with COPD and heart failure ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>RSV burden in older adults rivals influenza ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Airway epithelial infection, inflammation, mucus plugging; waning immunity with age.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age thresholds and revaccination.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Cough, rhinorrhoea, wheeze, breathlessness, fever (often low-grade).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Influenza, COVID-19, hMPV, bacterial pneumonia, HF.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Multiplex PCR; CXR; SpO₂.</li><li>Bloods for severity.</li></ul>
` },

{ id: "staging", title: "RSV tool", html: `
<p>Enter details: the tool checks vaccine eligibility.</p>
<div class="calc" data-calc="rsvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive: oxygen, bronchodilators, treat exacerbations.</li><li>Antibiotics only for bacterial infection.</li><li>Isolation precautions.</li><li>Vaccinate eligible adults.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("prednisolone")}; ${dr("furosemide")}; RSV vaccines (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Transplant/haematology: severe disease, ribavirin considered.</li><li>Pregnancy: maternal vaccine for infant protection.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["COPD flare, RSV PCR positive", "Standard exacerbation care, no antivirals"],["Ward outbreak", "Cohort, contact/droplet precautions"],["68-year-old with HF asks about vaccine", "Eligible (60–74 at risk)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pneumonia, respiratory failure, HF decompensation, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Recovery of baseline; vaccination record.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Older adult with respiratory illness", [F.s("Assess severity, PCR if useful"), F.a, F.d("RSV positive?"), F.b([["Yes", F.e("Supportive, isolate")], ["No", F.e("Treat other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming RSV is only paediatric", "Missed diagnosis", "Test adults"],["Routine antibiotics", "Resistance", "Bacterial evidence"],["No isolation", "Outbreaks", "Precautions"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "RSV in adults typically affects?", "Older adults and chronic disease.")}
${qa("Intern/MO", "ACIP 2024 group?", "All ≥ 75; 60–74 at increased risk.")}
${qa("Specialist", "Antiviral role?", "Ribavirin only in selected severely immunocompromised.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC MMWR. Updated ACIP RSV vaccine recommendations 2024 (via search summary). <a href="https://www.cdc.gov/mmwr/volumes/73/wr/mm7332e1.htm" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">CDC ACIP. Evidence to recommendations — protein subunit RSV vaccines (via search summary). <a href="https://www.cdc.gov/acip/evidence-to-recommendations/protein-subunit-rsv-vaccines-older-adults-etr.html" target="_blank" rel="noopener">CDC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["2024 recommendation, burden, products", "<span class='warn'>Search summary</span>", "CDC/ACIP"],["Clinical care, ribavirin, maternal vaccine", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "rsvcalc"]], "qc")}
` }
]
});
