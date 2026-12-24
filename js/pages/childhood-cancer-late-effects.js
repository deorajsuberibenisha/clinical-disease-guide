/* Late effects in childhood cancer survivors — NEW (batch N-335, 22 Dec 2026). Related: cancer-survivorship, acute-lymphoblastic-leukaemia, brain-tumours-child, cardio-oncology, hodgkin-lymphoma, growth-monitoring, premature-ovarian-insufficiency, radiation-therapy-toxicity, hypopituitarism, fertility-preservation-cancer. Sources (search summaries): COG Long-Term Follow-Up Guidelines (v4.0 table — echocardiogram frequency by anthracycline dose; exposure-based cardiac surveillance for anthracycline and chest RT; ≥ 15 Gy chest RT threshold); AAP/COG clinical report (PMC2696806 — individualised care plan, oncology liaison); PMC9014377; breast cancer after chest RT ≥ 20 Gy; screening adherence > 60% of 25–40 y not screened; AAFP 2010 late effects. Endocrine, second cancers, organ toxicities, neurocognitive, passport recalled, marked. Calculator: lateffcalc. */
registerPage({
id: "childhood-cancer-late-effects",
title: "Late effects in childhood cancer survivors",
subtitle: "Health problems that appear years after treatment for childhood cancer (via search summary). The COG Long-Term Follow-Up Guidelines give exposure-based screening. Screening (via search summary): Anthracyclines and/or chest RT: periodic echocardiography according to dose and age; Chest RT ≥ 20 Gy: early breast cancer screening; Individualised survivorship care plans; Screening adherence is poor; Recalled late effects: Endocrine: growth hormone deficiency, hypothyroidism, gonadal failure; Second cancers: thyroid, breast, skin, sarcoma, leukaemia; Organs: cardiomyopathy, pulmonary fibrosis (bleomycin, RT), hearing loss (cisplatin), renal (ifosfamide), cataracts, osteoporosis/osteonecrosis; Neurocognitive problems after cranial RT; psychosocial issues; Annual review and a treatment summary passport;",
age: "Survivors of childhood/adolescent cancer (lifelong)", specs: ["onc","paeds","medicine"],
keywords: ["childhood cancer survivor","late effects of cancer treatment","COG long term follow up guidelines","anthracycline cardiomyopathy screening","chest radiation breast cancer screening","second malignant neoplasm","cranial radiation growth hormone deficiency","cisplatin hearing loss","survivorship care plan","treatment summary passport","gonadal failure after chemotherapy","neurocognitive late effects"],
related: ["cancer-survivorship","acute-lymphoblastic-leukaemia","brain-tumours-child","cardio-oncology","hodgkin-lymphoma","growth-monitoring","premature-ovarian-insufficiency","radiation-therapy-toxicity","hypopituitarism","fertility-preservation-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Survivors of childhood cancer need lifelong, exposure-based follow-up: keep a treatment summary (drugs, cumulative anthracycline dose, radiation fields and doses), screen the heart with echocardiography after anthracyclines or chest radiation, start early breast screening after chest radiation of 20 Gy or more, and check growth, thyroid, gonadal function, hearing, kidneys, bones, mood and learning — second cancers can appear decades later.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Need</h4><p>Treatment summary.</p></div>
<div><h4>Heart</h4><p>Echo.</p></div>
<div><h4>Breast</h4><p>Early screening.</p></div>
<div><h4>Endocrine</h4><p>Growth, thyroid.</p></div>
<div><h4>Second</h4><p>Cancers.</p></div>
<div><h4>Mind</h4><p>Cognition, mood.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, many children are treated abroad — obtain and keep their treatment summaries; annual reviews can be done at JDWNRH paediatrics or medicine ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~2 in 3 survivors develop at least one chronic condition (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Treatment damage to growing tissues; dose and age dependent.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening intervals.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, short stature, infertility, heart failure, breathlessness, hearing loss, learning problems.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Recurrence, new primary illness.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Per exposure: echo, ECG, TFT, LH/FSH, testosterone/oestradiol, DEXA, audiology, renal function, mammogram/MRI, skin exam.</li></ul>
` },

{ id: "staging", title: "Late effects tool", html: `
<p>Enter treatment exposures: the tool lists screening.</p>
<div class="calc" data-calc="lateffcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Risk-based surveillance; early intervention.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Hormone replacement as needed (e.g. levothyroxine); cardiac drugs (${dr("enalapril")}, ${dr("bisoprolol")}) for cardiomyopathy.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy after anthracyclines: cardiac assessment.</li><li>Young adults: transition to adult care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hodgkin survivor, mantle RT, 30-year-old woman", "Annual breast MRI + mammogram"],["Anthracycline 300 mg/m²", "Echo per COG schedule"],["Cranial RT, poor growth", "GH assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure, second cancer, infertility, premature death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly survivorship review lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Childhood cancer survivor", [F.s("Obtain treatment summary"), F.a, F.d("Exposures?"), F.b([["Anthracycline/chest RT", F.e("Echo; breast screen")], ["Cranial RT/alkylator", F.e("Endocrine, cognition, fertility")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No treatment summary", "Missed screening", "Passport"],["Discharge at 5 years", "Late effects missed", "Lifelong care"],["Ignoring breast risk", "Late diagnosis", "Early screening"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Anthracycline risk?", "Cardiomyopathy.")}
${qa("Intern/MO", "Chest RT ≥ 20 Gy needs?", "Early breast screening.")}
${qa("Specialist", "Guideline?", "COG Long-Term Follow-Up.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAP/COG long-term follow-up report (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2696806/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Childhood cancer survivor care (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9014377/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">AAFP late effects of cancer treatment (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2010/0515/p1250.pdf" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cardiac, breast screening", "<span class='warn'>Search summary</span>", "COG"],["Other late effects", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lateffcalc"]], "qc")}
` }
]
});
