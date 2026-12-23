/* Lymphangioleiomyomatosis (LAM) — NEW (batch N-172, 22 Dec 2026). Related: neurocutaneous-syndromes, pneumothorax-adult, pleural-effusion-adult, ild-adult, bladder-kidney-cancer, copd-adult, pulmonary-rehab. Sources (search summaries): McCormack FX, et al. ATS/JRS clinical practice guideline: LAM diagnosis and management 2016 (Am J Respir Crit Care Med; PMC5803656): sirolimus recommended over observation for abnormal/declining lung function (strong, moderate); VEGF-D testing before invasive diagnosis in women with typical CT cysts without other confirmatory features; confirmatory features — TSC, angiomyolipoma, chylous effusion, lymphangioleiomyomas; doxycycline not recommended. MSD/Merck Manual: women; young women with dyspnoea, pneumothorax, chylous effusion. VEGF-D &gt; 800 pg/mL highly specific; normal does not exclude. MILES trial: decline resumes after stopping. Pleurodesis after first pneumothorax, avoid oestrogen, air travel caution, pregnancy risks recalled, marked. Calculator: lamcheck. */
registerPage({
id: "lymphangioleiomyomatosis",
title: "Lymphangioleiomyomatosis (LAM)",
subtitle: "Lymphangioleiomyomatosis is a rare, slowly progressive cystic lung disease that almost only affects women. It occurs on its own or with tuberous sclerosis complex. It presents with breathlessness, recurrent pneumothorax, chylous effusions and renal angiomyolipomas. Diagnosis is by typical thin-walled cysts on CT plus a confirmatory feature, including serum VEGF-D above 800 pg/mL. Sirolimus slows the loss of lung function.",
age: "Women (reproductive age mainly)", specs: ["resp","medicine"],
keywords: ["lymphangioleiomyomatosis","LAM","cystic lung disease","VEGF-D","sirolimus LAM","tuberous sclerosis lung","angiomyolipoma","recurrent pneumothorax women","chylothorax"],
related: ["neurocutaneous-syndromes","pneumothorax-adult","pleural-effusion-adult","ild-adult","bladder-kidney-cancer","copd-adult","pulmonary-rehab"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Typical CT cysts + confirmatory feature (TSC, angiomyolipoma, chylous effusion, VEGF-D) = LAM;${r(1)} VEGF-D &gt; 800 pg/mL is highly specific;${r(1,2)} sirolimus for abnormal/declining lung function.${r(1)}</p>
<div class="glance">
<div><h4>Who</h4><p>Women.</p></div>
<div><h4>CT</h4><p>Thin-walled cysts.</p></div>
<div><h4>VEGF-D</h4><p>&gt; 800 pg/mL.</p></div>
<div><h4>Pneumothorax</h4><p>Recurrent.</p></div>
<div><h4>Kidney</h4><p>Angiomyolipoma.</p></div>
<div><h4>Treat</h4><p>Sirolimus.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Think of LAM in a young woman with recurrent pneumothorax or chylothorax; CT at JDWNRH, VEGF-D and sirolimus via referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Caused by TSC1/TSC2-related mTOR activation in smooth-muscle-like LAM cells; occurs in about 30% of women with TSC ${LB.exp()}.</p>
` },

{ id: "patho", title: "Clinical features", html: `
<ul><li>Progressive breathlessness, often misdiagnosed as asthma/COPD.</li><li>Spontaneous pneumothorax (frequently recurrent).</li><li>Chylous pleural effusion/ascites; renal angiomyolipoma (bleeding).${r(2)}</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of sirolimus in mild stable disease varies.${r(1)}</p>
` },

{ id: "presentation", title: "Diagnosis", html: `
<p>Characteristic HRCT plus one: TSC, angiomyolipoma, chylous effusion, lymphangioleiomyoma, or VEGF-D ≥ 800 pg/mL; otherwise biopsy (transbronchial or surgical).${r(1)}</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Langerhans cell histiocytosis (smokers, upper-zone nodules + cysts), Birt–Hogg–Dubé, lymphocytic interstitial pneumonia, emphysema.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HRCT chest; abdominal imaging (angiomyolipomas, lymphangioleiomyomas).</li><li>Serum VEGF-D; spirometry/DLCO; TSC assessment (skin, brain).</li></ul>
` },

{ id: "staging", title: "LAM assessment", html: `
<p>Tick features: the tool suggests diagnostic status and management.</p>
<div class="calc" data-calc="lamcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sirolimus if FEV1 &lt; 70% predicted or declining (MILES).${r(1)}</li><li>Pneumothorax: pleurodesis after first episode (high recurrence) ${LB.exp()}.</li><li>Avoid oestrogen-containing contraception; bronchodilators if reversible; oxygen; pulmonary rehab; transplant for end-stage.</li><li>Angiomyolipoma &gt; 4 cm: mTOR inhibitor/embolisation.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Sirolimus (specialist, plain text); ${dr("salbutamol")}; avoid oestrogens.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: higher pneumothorax and decline risk — counsel.</li><li>Air travel: caution with large cysts/recent pneumothorax.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman 32, second pneumothorax, cysts", "LAM work-up, pleurodesis"],["Typical cysts, VEGF-D 1200", "Diagnosis confirmed — no biopsy"],["FEV1 falling 100 mL/year", "Start sirolimus"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, pneumothorax, chylothorax, angiomyolipoma haemorrhage.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Spirometry every 3–6 months initially; renal imaging.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Woman with diffuse thin-walled cysts", [F.s("TSC? AML? chylous effusion?"), F.a, F.d("Any present or VEGF-D ≥ 800?"), F.b([["Yes", F.e("Definite LAM — sirolimus if declining")], ["No", F.e("Consider biopsy; other cystic diseases")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing as asthma", "Delay", "CT in atypical cases"],["Surgical biopsy before VEGF-D", "Unnecessary surgery", "VEGF-D first"],["Oestrogen pill", "May worsen", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Who gets LAM?", "Women (sporadic or with TSC).")}
${qa("Intern/MO", "Serum marker?", "VEGF-D ≥ 800 pg/mL.")}
${qa("Specialist", "Drug proven to stabilise FEV1?", "Sirolimus.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">McCormack FX, et al. ATS/JRS guideline: LAM diagnosis and management. Am J Respir Crit Care Med 2016 (PMC5803656) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5803656" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MSD Manual Professional. Lymphangioleiomyomatosis (via search summary). <a href="https://www.msdmanuals.com/professional/pulmonary-disorders/interstitial-lung-diseases/lymphangioleiomyomatosis" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, VEGF-D, sirolimus", "<span class='warn'>Search summary</span>", "ATS/JRS"],["Pleurodesis, pregnancy, oestrogen", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "lamcheck"]], "qc")}
` }
]
});
