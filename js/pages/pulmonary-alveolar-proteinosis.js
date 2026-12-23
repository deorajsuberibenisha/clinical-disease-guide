/* Pulmonary alveolar proteinosis (PAP) — NEW (batch N-172, 22 Dec 2026). Related: ild-adult, pneumoconiosis-silicosis, oxygen-therapy, leukaemia-lymphoma, myelodysplastic-syndromes, nocardiosis-actinomycosis, chest-xray-interpretation. Sources (search summaries): Trapnell BC, et al. Phase 3 trial of inhaled molgramostim in autoimmune PAP (IMPALA-2). NEJM 2025 (PubMed 40834301): aPAP due to anti-GM-CSF autoantibodies impairing macrophage surfactant clearance; 164 patients, molgramostim 300 µg daily improved DLCO at 24 and 48 weeks vs placebo; well tolerated; WLL allowed as rescue. ERS 2024 abstract; trial listings. Crazy paving, milky BAL/PAS-positive, ~90% autoimmune, secondary causes (silica, MDS/CML, immunodeficiency), Nocardia/opportunistic infection risk, WLL as standard of care recalled, marked. Calculator: papcheck. */
registerPage({
id: "pulmonary-alveolar-proteinosis",
title: "Pulmonary alveolar proteinosis (PAP)",
subtitle: "Pulmonary alveolar proteinosis is a rare build-up of surfactant in the alveoli. About 90% of cases are autoimmune, caused by anti-GM-CSF antibodies that stop macrophages clearing surfactant. Other cases are secondary (dust, haematological cancers) or congenital. It causes slowly worsening breathlessness. CT shows a \"crazy paving\" pattern, and BAL fluid is milky. Whole lung lavage treats severe disease, and inhaled GM-CSF (molgramostim) improves gas transfer.",
age: "Adults mainly", specs: ["resp","medicine"],
keywords: ["pulmonary alveolar proteinosis","PAP","autoimmune PAP","anti-GM-CSF antibodies","crazy paving","whole lung lavage","molgramostim","inhaled GM-CSF","surfactant accumulation","milky BAL"],
related: ["ild-adult","pneumoconiosis-silicosis","oxygen-therapy","leukaemia-lymphoma","myelodysplastic-syndromes","nocardiosis-actinomycosis","chest-xray-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Autoimmune PAP is driven by anti-GM-CSF antibodies;${r(1)} inhaled molgramostim improved DLCO in a phase 3 trial;${r(1)} whole lung lavage for severe disease ${LB.exp()}.</p>
<div class="glance">
<div><h4>Cause</h4><p>Anti-GM-CSF (~90%).</p></div>
<div><h4>CT</h4><p>Crazy paving.</p></div>
<div><h4>BAL</h4><p>Milky, PAS +.</p></div>
<div><h4>Test</h4><p>GM-CSF antibody.</p></div>
<div><h4>Severe</h4><p>Whole lung lavage.</p></div>
<div><h4>New</h4><p>Inhaled GM-CSF.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Suspect PAP in unexplained progressive breathlessness with crazy-paving CT; anti-GM-CSF testing and whole lung lavage need referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (a few per million); smoking is common among patients ${LB.exp()}.</p>
` },

{ id: "patho", title: "Types", html: `
${tbl(["Type", "Cause"], [["Autoimmune (primary)", "Anti-GM-CSF antibodies"],["Secondary", "Silica/dust, haematological malignancy (MDS, CML), immunodeficiency, drugs"],["Congenital/hereditary", "Surfactant gene or GM-CSF receptor mutations (children)"]])}
<p>${LB.exp()}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of inhaled GM-CSF vs lavage as first line is evolving.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Insidious breathlessness, cough, fatigue; few crackles; clubbing uncommon; symptoms milder than CT suggests.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pulmonary oedema, PJP, ILD, lipoid pneumonia, mucinous adenocarcinoma, alveolar haemorrhage.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HRCT: ground glass with interlobular septal thickening (crazy paving), geographic.</li><li>BAL: milky fluid, PAS-positive material.</li><li>Serum anti-GM-CSF antibody (diagnostic for aPAP).${r(1)}</li><li>DLCO, ABG; FBC/marrow if secondary suspected.</li></ul>
` },

{ id: "staging", title: "PAP assessment", html: `
<p>Enter values: the tool suggests severity and treatment.</p>
<div class="calc" data-calc="papcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Mild: observe (some remit spontaneously).</li><li>Moderate–severe: whole lung lavage (general anaesthesia, double-lumen tube) ${LB.exp()}.</li><li>Inhaled GM-CSF (molgramostim) for autoimmune PAP.${r(1)}</li><li>Secondary: treat cause/remove exposure; congenital: transplant options.</li><li>Stop smoking; treat infections (Nocardia, mycobacteria, fungi).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Molgramostim (specialist, plain text); oxygen therapy as needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: congenital forms.</li><li>Haematological malignancy: secondary PAP.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Crazy paving, mild symptoms, positive GM-CSF Ab", "Observe or inhaled GM-CSF"],["Resting hypoxaemia, PaO2 &lt; 8 kPa", "Whole lung lavage"],["PAP + fever + nodules", "Exclude Nocardia/fungal infection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, opportunistic infection, fibrosis (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptoms, DLCO, oxygen saturation, CT.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Crazy-paving CT", [F.s("Anti-GM-CSF antibody, BAL"), F.a, F.d("Autoimmune PAP?"), F.b([["Yes", F.e("Severity-based: observe / GM-CSF / WLL")], ["No", F.e("Secondary or congenital — treat cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as pulmonary oedema/PJP", "Delay", "Consider PAP"],["Missing secondary cause", "Untreated malignancy", "FBC, marrow"],["Ignoring infection", "Serious OI", "Culture"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "CT sign?", "Crazy paving.")}
${qa("Intern/MO", "Cause of autoimmune PAP?", "Anti-GM-CSF antibodies.")}
${qa("Specialist", "Standard therapy for severe PAP?", "Whole lung lavage.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Trapnell BC, et al. Phase 3 trial of inhaled molgramostim in autoimmune PAP. NEJM 2025 (PubMed 40834301) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40834301/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">IMPALA-2 ERS 2024 abstract (via search summary). <a href="https://publications.ersnet.org/content/erj/64/suppl68/pa5626" target="_blank" rel="noopener">ERJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanism, molgramostim trial", "<span class='warn'>Search summary</span>", "NEJM 2025"],["CT/BAL, lavage, types", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "papcheck"]], "qc")}
` }
]
});
