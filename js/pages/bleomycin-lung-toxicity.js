/* Bleomycin lung toxicity — NEW (batch N-461, 22 Dec 2026). Related: ild-adult, idiopathic-pulmonary-fibrosis, testicular-cancer, ovarian-germ-cell-tumours, hodgkin-lymphoma, cancer-survivorship, radiation-therapy-toxicity, cisplatin-nephrotoxicity, methotrexate-toxicity, palmar-plantar-erythrodysaesthesia. Sources (search summaries): cohort of 120 patients (thrombocytopenia, renal dysfunction and cumulative dose raising risk; age, prior lung disease, smoking, radiation and supplemental oxygen as proposed risks); multivariate analysis (glomerular filtration rate below 80 mL/min hazard ratio 3.3, age over 40 hazard ratio 2.3, stage IV disease, cumulative dose above 300,000 international units); classic review (highest risk above 450 to 500 units, damage possible at lower doses with other cytotoxics or radiation); British Journal of Cancer Scottish review (no difference in cumulative dose or supplemental oxygen exposure between fatal and non-fatal cases); older perioperative paper and a later surgical study (disputed role of oxygen; surgery and anaesthesia time, transfusion, blood loss and fluid balance predicting postoperative desaturation); NYSORA summary (historical recommendation of inspired oxygen below 30%); a case report of prednisone 20 to 45 mg daily with gradual improvement. No current guidelines on perioperative oxygen or steroids were found. The stakes in young people with curable disease, the transfer factor falling first and its use in surveillance, the clinical and radiographic picture with reliance on drug history, the lifelong oxygen warning for anaesthesia, and the limits of corticosteroids recalled, marked. Calculator: bleocalc. */
registerPage({
id: "bleomycin-lung-toxicity",
title: "Bleomycin lung toxicity",
subtitle: "Cohorts and reviews (via search summary): a cohort of 120 patients found that low platelets, kidney dysfunction and cumulative dose significantly raised the odds of lung injury, listing age, prior lung disease, smoking, radiation and supplemental oxygen among other proposed risks, with thrombocytopenia, renal dysfunction and accumulating dose significantly increasing risk; on multivariate analysis the factors independently predicting increased risk were a glomerular filtration rate below 80 mL/min with a hazard ratio of 3.3, age over 40 years with a hazard ratio of 2.3, stage IV disease and a cumulative dose above 300,000 international units; a classic review places the highest risk above 450 to 500 units but notes that damage can occur at lower doses, especially with other cytotoxic drugs or radiation, while a Scottish review of germ cell tumour patients found no difference with respect to cumulative dose or exposure to supplemental oxygen between fatal and non-fatal cases, so the evidence is mixed; oxygen exposure is a disputed risk factor, one older paper arguing that respiratory failure seen postoperatively in pretreated patients results from prolonged oxygen administration while a later study found that surgery and anaesthesia time, amount of blood transfused, estimated blood loss and fluid balance predicted postoperative oxygen saturation problems, and a clinical summary notes that historically inspired oxygen concentrations below 30% were recommended because of concerns about oxygen-enhanced toxicity, a historical recommendation rather than current consensus; steroid information is limited to one case report in which the drug was discontinued and prednisone given at 20 to 45 mg daily with gradual improvement; no current guidelines on perioperative oxygen targets or steroid treatment were found. Recalled: the clinical importance of this chapter is that bleomycin is given to YOUNG PEOPLE WITH CURABLE DISEASE — testicular germ cell tumours and Hodgkin lymphoma — so a treatable cancer is traded for irreversible lung fibrosis, and the whole point of recognising it early is that stopping the drug is the only intervention of proven value; the earliest detectable change is a fall in the transfer factor for carbon monoxide, which declines before symptoms and before the radiograph changes, which is why serial lung function with transfer factor is scheduled during treatment and why a fall of around 25% from baseline prompts review of whether to continue; the clinical picture is a dry cough and exertional breathlessness with fine basal crackles, typically 1 to 6 months into treatment, and the radiographic pattern is bibasal and subpleural reticular change progressing to honeycombing, which on computed tomography is indistinguishable from other fibrosing lung disease — so the diagnosis rests on the drug history, which means any young adult presenting years later with fibrosis should be asked about chemotherapy in adolescence; the practical warning that every such patient should carry for life is about OXYGEN, because although the evidence is disputed the convention is to keep the inspired fraction as low as tolerable during any future anaesthesia and to alert the anaesthetist, and patients should be told to mention bleomycin before any operation; and the management beyond stopping the drug is supportive, with corticosteroids used for the inflammatory pneumonitis phase on weak evidence and of no value once fibrosis is established, so the emphasis belongs on surveillance and early withdrawal.",
age: "Adolescents and young adults mainly", specs: ["resp","onc"],
keywords: ["bleomycin lung toxicity","young people with curable cancer","transfer factor falls first","dry cough and basal crackles","keep inspired oxygen low for life","tell the anaesthetist","stopping the drug is the treatment","cumulative dose and renal function"],
related: ["ild-adult","idiopathic-pulmonary-fibrosis","testicular-cancer","ovarian-germ-cell-tumours","hodgkin-lymphoma","cancer-survivorship","radiation-therapy-toxicity","cisplatin-nephrotoxicity","methotrexate-toxicity","palmar-plantar-erythrodysaesthesia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Given to YOUNG people with CURABLE disease, so early recognition matters: stopping the drug is the only intervention of proven value. The transfer factor falls before symptoms and before the radiograph, so serial lung function is the surveillance that works. Every such patient should tell any future anaesthetist about bleomycin and ask for the inspired oxygen to be kept low.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Young, curable.</p></div>
<div><h4>First</h4><p>Transfer factor.</p></div>
<div><h4>Signs</h4><p>Cough, crackles.</p></div>
<div><h4>Do</h4><p>Stop the drug.</p></div>
<div><h4>Forever</h4><p>Low oxygen.</p></div>
<div><h4>Steroid</h4><p>Weak evidence.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, schedule transfer factor measurement before and during bleomycin where lung function testing is available, and act on a fall of about 25% from baseline rather than waiting for symptoms. Record the exposure prominently in the notes and tell the patient to mention bleomycin before ANY future operation, so the anaesthetist can keep the inspired oxygen as low as tolerable ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Drug-induced pneumonitis progressing to fibrosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Oxidative injury to alveolar epithelium and endothelium, with the lung lacking the inactivating hydrolase; renal impairment prolongs exposure and raises risk.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The role of supplemental oxygen and of cumulative dose is disputed between series.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Dry cough and exertional breathlessness with fine basal crackles, typically 1 to 6 months into treatment.</li><li>A falling transfer factor before symptoms or radiographic change.</li><li>Bibasal subpleural reticular change progressing to honeycombing, indistinguishable from other fibrosing disease.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Infection including Pneumocystis", "Fever, sputum, response to antimicrobials"],["Radiation pneumonitis", "Confined to the treated field"],["Idiopathic pulmonary fibrosis", "No drug history; older patient"],["Pulmonary metastases or lymphangitis", "Nodules or septal thickening"],["Heart failure", "Raised natriuretic peptide, response to diuresis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serial lung function with TRANSFER FACTOR before and during treatment; a fall of around 25% from baseline prompts review.</li><li>High-resolution computed tomography; exclude infection with appropriate sampling.</li><li>Renal function and cumulative dose record, since both predict risk.</li></ul>
` },

{ id: "staging", title: "Bleomycin lung tool", html: `
<p>Enter cumulative dose, transfer factor change, age and renal function: the tool estimates risk and advises on continuing.</p>
<div class="calc" data-calc="bleocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>STOP the bleomycin — the only intervention of proven value.${r(1,2)}</li><li>${dr("prednisolone")} for the inflammatory pneumonitis phase on weak evidence; of no value once fibrosis is established.</li><li>Supportive care, oxygen for hypoxaemia, pulmonary rehabilitation.</li><li>Document the exposure for life and keep the inspired oxygen fraction as low as tolerable during any future anaesthesia.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No agent reverses established fibrosis; surveillance and early withdrawal are the substance of care.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Age over 40, glomerular filtration rate below 80 mL/min, stage IV disease, cumulative dose above 300,000 units: higher risk.</li><li>Patients who smoke or have had thoracic radiation: added risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Transfer factor falling, patient well", "Review whether to continue — this is the point of surveillance"],["Fibrosis years later", "Ask about chemotherapy in adolescence"],["Surgery planned", "Alert the anaesthetist; keep inspired oxygen low"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Irreversible pulmonary fibrosis, respiratory failure, death; reduced exercise capacity in survivors.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lung function surveillance after treatment; survivorship care with a documented exposure and oxygen warning.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cough and breathlessness on bleomycin", [F.s("Lung function with transfer factor, high-resolution computed tomography, exclude infection; review cumulative dose and renal function"), F.a, F.d("Falling transfer factor or new basal reticular change?"), F.b([["Yes", F.e("Stop bleomycin; corticosteroids for the pneumonitis phase; document the lifelong oxygen warning")], ["No", F.e("Investigate infection, radiation effect or another cause, and continue surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for symptoms", "Fibrosis is irreversible", "Serial transfer factor"],["Steroids for established fibrosis", "No benefit", "Use them only in the pneumonitis phase"],["Not warning about oxygen", "Avoidable perioperative harm", "Document it and tell the patient"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which patients receive bleomycin?", "Young people with curable germ cell tumours and Hodgkin lymphoma.")}
${qa("Intern/MO", "Which test changes first?", "The transfer factor for carbon monoxide.")}
${qa("Specialist", "What is the only proven intervention?", "Stopping the drug.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Predicting bleomycin lung toxicity in germ cell tumours (via search summary). <a href="https://www.nature.com/articles/bjc1998628.pdf" target="_blank" rel="noopener">Br J Cancer</a></li>
<li id="ref-2">Bleomycin exposure and anaesthesia (via search summary). <a href="https://nysora.com/anesthesia/bleomycin-exposure/" target="_blank" rel="noopener">NYSORA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk factors and hazard ratios, cumulative dose thresholds, conflicting evidence on dose and oxygen, historical inspired oxygen recommendation, single steroid case report", "<span class='warn'>Search summary</span>", "Cohorts/reviews"],["Stakes in young curable patients, transfer factor as the first change and surveillance threshold, clinical and radiographic picture with drug history, lifelong oxygen warning, limits of corticosteroids", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bleocalc"]], "qc")}
` }
]
});
