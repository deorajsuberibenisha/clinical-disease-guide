/* Organising pneumonia (cryptogenic and secondary) — NEW (batch N-310, 22 Dec 2026). Related: ild-adult, pneumonia-adult, hypersensitivity-pneumonitis, breathlessness-approach, ra-adult, sle-adult, lung-cancer-adult, byssinosis-organic-dust, polyarteritis-nodosa, sick-building-syndrome. Sources (search summaries): COP relapse series (Lazor; PMC6327473 predictive factors; 2023 study — prednisolone 5 mg/day cut-off; BALF eosinophils, CD4/CD8 predict relapse; relapse 58% in one series, 9–33% in review); systematic review (low-quality evidence for steroids); clarithromycin add-on RCT (no benefit); long-term follow-up (some COP later autoimmune). Causes, clinical/CT features, dosing recalled, marked. Calculator: opcalc. */
registerPage({
id: "organising-pneumonia",
title: "Organising pneumonia (cryptogenic and secondary)",
subtitle: "A pattern of lung injury in which granulation-tissue plugs fill alveoli and bronchioles. Causes (recalled): cryptogenic (COP) or secondary to infection, connective tissue disease, drugs (amiodarone, methotrexate, nitrofurantoin, checkpoint inhibitors), radiotherapy (breast) and transplant. Presentation (recalled): subacute, flu-like illness over weeks with cough, breathlessness, fever and crackles, often after failed antibiotics for \"pneumonia\". CT shows patchy, often migratory, peripheral or peribronchovascular consolidation; reversed halo (atoll) sign. Diagnosis (recalled): compatible clinical and CT findings plus BAL (lymphocytosis, low CD4/CD8) and/or biopsy; exclude infection and malignancy. Treatment (via search summary): Corticosteroids are the mainstay, with a good response; the evidence is low quality; Relapse is common after tapering (9–58% across series). It is linked to treatment delay, multifocal disease, and maintenance doses below about 5 mg/day prednisolone; Clarithromycin add-on showed no benefit; \"Cryptogenic\" cases may later prove to be autoimmune; Recalled: prednisolone about 0.5–0.75 mg/kg tapered over 6–12 months; stop the causative drug; macrolide for mild cases (recalled, mixed evidence);",
age: "Adults (50s–60s)", specs: ["resp"],
keywords: ["organising pneumonia","cryptogenic organising pneumonia COP","non-resolving pneumonia antibiotics fail","migratory consolidation CT","reversed halo atoll sign","BOOP","drug-induced organising pneumonia amiodarone","post-radiotherapy organising pneumonia breast","connective tissue disease lung","prednisolone taper relapse","BAL lymphocytosis","checkpoint inhibitor pneumonitis"],
related: ["ild-adult","pneumonia-adult","hypersensitivity-pneumonitis","breathlessness-approach","ra-adult","sle-adult","lung-cancer-adult","byssinosis-organic-dust","polyarteritis-nodosa","sick-building-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A "pneumonia" that does not respond to antibiotics, with patchy migratory peripheral consolidation (reversed halo sign) on CT, suggests organising pneumonia — exclude infection and cancer (BAL ± biopsy), look for a cause (drugs, connective tissue disease, radiotherapy), and treat with a prolonged prednisolone taper, keeping the maintenance dose adequate because relapse is common.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Antibiotics fail.</p></div>
<div><h4>CT</h4><p>Migratory consolidation.</p></div>
<div><h4>Sign</h4><p>Reversed halo.</p></div>
<div><h4>Causes</h4><p>Drugs, CTD, RT.</p></div>
<div><h4>Rx</h4><p>Steroids.</p></div>
<div><h4>Relapse</h4><p>Common.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, non-resolving pneumonia should first be evaluated for TB (sputum, GeneXpert); CT and bronchoscopy at JDWNRH before starting steroids ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon, often misdiagnosed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Alveolar epithelial injury → intraluminal fibroblast plugs (Masson bodies); reversible.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Dose and duration of steroids; macrolides.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Cough, dyspnoea, fever, weight loss, crackles.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Infection, TB, lymphoma, adenocarcinoma, eosinophilic pneumonia, vasculitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HRCT, CRP, ANA/RF/myositis panel, sputum/TB tests, BAL, biopsy.</li></ul>
` },

{ id: "staging", title: "OP tool", html: `
<p>Enter details: the tool guides.</p>
<div class="calc" data-calc="opcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove cause; steroid taper.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("azithromycin")} (mild, recalled).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-breast radiotherapy: may extend outside field.</li><li>Immunocompromised: exclude infection carefully.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third antibiotic course failing", "CT + BAL"],["Relapse on 2.5 mg/day", "Increase dose; slower taper"],["On amiodarone", "Stop drug"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Steroid toxicity, fibrosis (rare), respiratory failure (fulminant form).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CT/spirometry at 3 months; watch relapse.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Non-resolving consolidation", [F.s("CT + exclude infection/TB/cancer"), F.a, F.d("OP pattern?"), F.b([["Yes", F.e("Find cause; prednisolone taper")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antibiotics", "Delay", "CT early"],["Steroids before TB excluded", "TB spread", "Test first"],["Too-fast taper", "Relapse", "6–12 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic CT sign?", "Reversed halo (atoll).")}
${qa("Intern/MO", "Treatment?", "Corticosteroids.")}
${qa("Specialist", "Relapse risk factor?", "Low maintenance dose, delay, multifocal disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Predictive factors for COP relapse (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6327473/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">COP review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6547176/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">OP relapse study 2023 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10369534/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Steroids, relapse", "<span class='warn'>Search summary</span>", "Series/reviews"],["Causes, CT, dosing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "opcalc"]], "qc")}
` }
]
});
