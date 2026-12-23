/* Paraneoplastic syndromes — NEW (batch N-267, 22 Dec 2026). Related: lung-cancer-adult, lambert-eaton, autoimmune-encephalitis, hypercalcaemia, cushing-syndrome, myositis-adult, carcinoma-unknown-primary, stiff-person-syndrome, hyponatraemia-adult, renal-cell-carcinoma. Sources: no search run for this topic this batch — content recalled from Graus F, et al. Updated diagnostic criteria for paraneoplastic neurologic syndromes (PNS-Care, Neurol Neuroimmunol Neuroinflamm 2021), EFNS paraneoplastic screening guideline (Titulaer 2011), Pelosof and Gerber review (Mayo Clin Proc 2010), EULAR/ACR myositis cancer screening (IMACS 2023), marked. Calculator: paraneocalc. */
registerPage({
id: "paraneoplastic-syndromes",
title: "Paraneoplastic syndromes",
subtitle: "Symptoms caused by substances a tumour makes (hormones, cytokines) or by an immune response against the tumour that cross-reacts with normal tissue. They are not caused by direct invasion or metastasis. They may appear before the cancer is diagnosed: a chance for early detection. Endocrine: SIADH (small-cell lung cancer, SCLC): euvolaemic hyponatraemia; Ectopic ACTH (SCLC, carcinoid): rapid hypokalaemic alkalosis, oedema, hypertension, pigmentation, often without a cushingoid appearance; Humoral hypercalcaemia of malignancy (PTHrP: squamous lung, head and neck, renal, breast; calcitriol: lymphoma); Hypoglycaemia (IGF-2: mesenchymal tumours); Carcinoid syndrome (with liver metastases); Neurological (often anti-neuronal antibodies; 2021 PNS-Care criteria: high-risk phenotypes and high-risk antibodies): Lambert–Eaton myasthenic syndrome (anti-VGCC; SCLC); Subacute cerebellar degeneration (anti-Yo: ovary, breast; anti-Hu, anti-Tr: Hodgkin); Limbic encephalitis (anti-Hu, anti-Ma2: testicular; anti-NMDAR: ovarian teratoma); Sensory neuronopathy (anti-Hu: SCLC); Opsoclonus–myoclonus (neuroblastoma in children; anti-Ri in breast cancer); Encephalomyelitis; stiff-person (anti-amphiphysin: breast); cancer-associated retinopathy (anti-recoverin); Neurological syndromes are usually subacute and severe; treatment of the tumour is the most effective therapy, plus immunotherapy (steroids, IVIG, plasma exchange, rituximab). Intracellular-antigen syndromes (Hu, Yo) respond poorly. Dermatological: dermatomyositis (adult: ovary, lung, GI; screen at diagnosis), acanthosis nigricans (sudden, extensive, oral: gastric adenocarcinoma), Leser–Trélat sign, tripe palms, erythema gyratum repens, Sweet syndrome (AML), paraneoplastic pemphigus, acquired ichthyosis, hypertrichosis lanuginosa. Haematological and other: Trousseau's syndrome (migratory thrombophlebitis: pancreas), polycythaemia (EPO: renal cell, hepatocellular, haemangioblastoma), eosinophilia, hypertrophic osteoarthropathy (clubbing plus periostitis: lung), membranous nephropathy (solid tumours), minimal change (Hodgkin), fever (renal cell, lymphoma), cachexia. Workup when suspected: CT chest, abdomen and pelvis; mammography; testicular or pelvic ultrasound; FDG-PET if CT is negative; antibody panel; repeat screening (e.g. every 6 months for 2–4 years) if initially negative with a high-risk antibody.",
age: "Adults (children: opsoclonus–myoclonus with neuroblastoma)", specs: ["onc","neuro","medicine"],
keywords: ["paraneoplastic syndrome","SIADH small cell lung cancer","ectopic ACTH","PTHrP hypercalcaemia malignancy","Lambert Eaton paraneoplastic","anti-Hu anti-Yo antibodies","paraneoplastic cerebellar degeneration","limbic encephalitis paraneoplastic","dermatomyositis cancer screening","acanthosis nigricans malignant","Trousseau syndrome","hypertrophic osteoarthropathy","PNS-Care 2021 criteria"],
related: ["lung-cancer-adult","lambert-eaton","autoimmune-encephalitis","hypercalcaemia","cushing-syndrome","myositis-adult","carcinoma-unknown-primary","stiff-person-syndrome","hyponatraemia-adult","renal-cell-carcinoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Paraneoplastic syndromes (endocrine: SIADH, ectopic ACTH, PTHrP hypercalcaemia; neurological: LEMS, cerebellar degeneration, limbic encephalitis, sensory neuronopathy; skin: dermatomyositis, acanthosis nigricans; haematological: Trousseau, polycythaemia) may precede the cancer — search with CT CAP ± PET and antibody panels, and treat the tumour plus immunotherapy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>SCLC</h4><p>SIADH, ACTH, LEMS.</p></div>
<div><h4>Squamous</h4><p>PTHrP.</p></div>
<div><h4>Anti-Yo</h4><p>Ovary/breast.</p></div>
<div><h4>DM</h4><p>Screen cancer.</p></div>
<div><h4>Workup</h4><p>CT ± PET.</p></div>
<div><h4>Treat</h4><p>The tumour.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, lung cancer (high smoking and household smoke exposure) and gastric cancer are common sources; paraneoplastic antibody panels are sent abroad — when a subacute cerebellar or neuropathy syndrome is unexplained, a CT chest/abdomen/pelvis at JDWNRH is the practical first step ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A clue to occult cancer ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ectopic hormones; onconeural antibodies and T-cell immunity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening intensity and duration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Subacute progressive neurological syndromes; metabolic disturbance; skin signs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Metastases, treatment toxicity, infection, nutritional deficiency.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Electrolytes, calcium, PTH/PTHrP, cortisol/ACTH; antibody panel; CT CAP, PET; CSF.</li></ul>
` },

{ id: "staging", title: "Paraneoplastic pointer", html: `
<p>Tick the syndrome: the tool lists likely tumours and tests.</p>
<div class="calc" data-calc="paraneocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat tumour, immunotherapy, correct metabolic disturbance.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methylprednisolone")}; ${dr("ivig")}; ${dr("cyclophosphamide")}; rituximab; amifampridine (LEMS); tolvaptan (SIADH).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: opsoclonus-myoclonus → neuroblastoma.</li><li>Young women with NMDAR encephalitis: ovarian teratoma.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Smoker, subacute ataxia, anti-Hu positive", "CT chest → SCLC; PET if negative"],["New dermatomyositis at 60", "Cancer screen (CT CAP, gynae, colonoscopy)"],["Hypokalaemia, oedema, rapid weakness", "Ectopic ACTH — cortisol/ACTH, CT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe disability (neurological), metabolic crises.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat cancer screening if high-risk antibody and initial search negative.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected paraneoplastic syndrome", [F.s("Antibodies + CT CAP"), F.a, F.d("Tumour found?"), F.b([["Yes", F.e("Treat tumour + immunotherapy")], ["No", F.e("PET; repeat screening 6-monthly")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping search after one negative CT", "Missed cancer", "PET, repeat screening"],["Attributing ataxia to alcohol in smoker", "Missed SCLC", "Antibodies, CT"],["Not screening adult dermatomyositis", "Missed cancer", "Screen at diagnosis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "SCLC paraneoplastic syndromes?", "SIADH, ectopic ACTH, LEMS.")}
${qa("Intern/MO", "Hypercalcaemia in squamous cancer mediator?", "PTHrP.")}
${qa("Specialist", "Anti-Yo tumour?", "Ovary or breast.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Graus F, et al. Updated diagnostic criteria for paraneoplastic neurologic syndromes (2021) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/34006622/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Titulaer MJ, et al. EFNS screening for tumours in paraneoplastic syndromes (2011) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/20880069/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Pelosof LC, Gerber DE. Paraneoplastic syndromes: an approach (2010) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/20810794/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Syndromes, antibodies, workup", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "paraneocalc"]], "qc")}
` }
]
});
