/* Chronic pulmonary aspergillosis (CPA) — NEW (batch N-200, 22 Dec 2026). Related: tb-adult, haemoptysis-adult, abpa, invasive-mould-infections, bronchiectasis-adult, copd-adult, sarcoidosis, lung-abscess-adult, lung-cancer-adult, ntm-infection. Sources (search summaries): Denning DW, et al. Chronic pulmonary aspergillosis: rationale and clinical guidelines for diagnosis and management (ESCMID/ERS, Eur Respir J 2016;47:45–68; doi 10.1183/13993003.00583-2015; PubMed 26699723; ERS and Manchester press "world's first clinical guidelines for chronic fungal lung infections"; ScienceDaily): diagnosis — ≥ 1 cavity ± fungal ball or nodules on imaging, direct evidence of Aspergillus (microscopy/culture from biopsy) or immunological response, exclusion of alternatives; CCPA long-term itraconazole or voriconazole (SoR B, QoE III); post-TB CPA global burden ~1.74 million. 2017 ESCMID-ECMM-ERS Aspergillus executive summary (PubMed 29544767). Adherence score/review 2022 (JAC 78:225; PMC9780539): triazoles treatment of choice; comprehensive work-up. ≥ 3 months duration, Aspergillus IgG as key test, 6-month minimum treatment, TDM, surgery for simple aspergilloma, BAE, recurrence after stopping recalled, marked. Calculator: cpacalc. */
registerPage({
id: "chronic-pulmonary-aspergillosis",
title: "Chronic pulmonary aspergillosis (CPA)",
subtitle: "Chronic pulmonary aspergillosis is a slowly destructive Aspergillus infection of the lungs in people without major immunosuppression. It usually follows treated pulmonary tuberculosis (an estimated 1.7 million post-TB cases worldwide), or occurs with COPD, sarcoidosis, NTM or prior pneumothorax. Forms are simple aspergilloma, Aspergillus nodule, chronic cavitary (CCPA), chronic fibrosing and subacute invasive. It presents with chronic cough, haemoptysis (sometimes massive), weight loss and fatigue over ≥ 3 months, often misdiagnosed as TB relapse or \"smear-negative TB\". ESCMID/ERS diagnosis needs cavities or nodules on imaging, evidence of Aspergillus (raised Aspergillus IgG is the key test, or culture or biopsy), and exclusion of alternatives. Excise a simple aspergilloma if symptomatic. CCPA needs long-term oral itraconazole or voriconazole (at least 6 months), with drug-level and liver monitoring. Treat haemoptysis with tranexamic acid, bronchial artery embolisation or surgery.",
age: "Adults (post-TB, chronic lung disease)", specs: ["resp","id","medicine"],
keywords: ["chronic pulmonary aspergillosis","CPA","aspergilloma","fungal ball","chronic cavitary pulmonary aspergillosis","Aspergillus IgG","post-tuberculosis lung disease","itraconazole","voriconazole","haemoptysis cavity","smear-negative TB mimic","bronchial artery embolisation"],
related: ["tb-adult","haemoptysis-adult","abpa","invasive-mould-infections","bronchiectasis-adult","copd-adult","sarcoidosis","lung-abscess-adult","lung-cancer-adult","ntm-infection"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Diagnosis: cavity/nodule + Aspergillus evidence + alternatives excluded;${r(1)} CCPA: long-term itraconazole or voriconazole;${r(1,3)} ~1.7 million post-TB cases worldwide.${r(2)}</p>
<div class="glance">
<div><h4>After</h4><p>TB.</p></div>
<div><h4>Sx</h4><p>Cough, haemoptysis.</p></div>
<div><h4>CT</h4><p>Cavity ± ball.</p></div>
<div><h4>Test</h4><p>Aspergillus IgG.</p></div>
<div><h4>Treat</h4><p>Itraconazole.</p></div>
<div><h4>Bleed</h4><p>Embolise.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many patients labelled "TB relapse" with negative Xpert after prior TB treatment may have CPA — request CT chest and Aspergillus serology (sent to referral laboratories) before restarting antituberculous therapy ${LB.loc()}. Itraconazole may need special procurement ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~10–20% of patients with residual TB cavities develop CPA ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Aspergillus colonises pre-existing cavities, causing progressive cavitation, pleural thickening and fibrosis; subtle immune defects contribute.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment duration (6 vs 12 months); IgG thresholds by assay.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Productive cough, haemoptysis, weight loss, fatigue, breathlessness, low-grade fever; often ≥ 3 months.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>TB relapse, NTM, lung cancer, lung abscess, histoplasmosis, granulomatosis with polyangiitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT chest: cavities, fungal ball, pericavitary infiltrates, pleural thickening.</li><li>Aspergillus IgG; sputum fungal culture/PCR; Xpert/AFB to exclude TB.</li><li>Bronchoscopy/biopsy if uncertain.</li></ul>
` },

{ id: "staging", title: "CPA tool", html: `
<p>Tick findings: the tool classifies and suggests treatment.</p>
<div class="calc" data-calc="cpacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Simple aspergilloma: surgical resection if symptomatic and fit; otherwise observe.</li><li>CCPA: itraconazole 200 mg bd or voriconazole ≥ 6 months; drug levels, LFT.${r(1)}</li><li>Haemoptysis: tranexamic acid, bronchial artery embolisation, surgery.</li><li>Treat underlying lung disease; stop smoking.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")}; ${dr("omeprazole")} (reduces itraconazole capsule absorption — avoid); itraconazole, voriconazole, posaconazole (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Drug interactions: rifampicin markedly lowers azole levels.</li><li>Pregnancy: avoid azoles if possible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Post-TB, haemoptysis, Xpert negative, cavity with ball", "CPA work-up"],["Massive haemoptysis", "Airway, TXA, BAE"],["Relapse after stopping itraconazole", "Restart, consider longer therapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Massive haemoptysis, progressive fibrosis, respiratory failure, death (5-year mortality ~40–50%).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6 monthly clinical, CT, IgG trend.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Post-TB cough/haemoptysis", [F.s("Exclude TB; CT; Aspergillus IgG"), F.a, F.d("CPA?"), F.b([["Single aspergilloma", F.e("Surgery/observe")], ["CCPA", F.e("Itraconazole ≥ 6 months")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Empiric re-treatment for TB", "Drug toxicity, missed CPA", "Test for CPA"],["Itraconazole with PPI", "Low levels", "Avoid/use solution"],["Stopping too early", "Relapse", "≥ 6 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest predisposing disease (South Asia)?", "Previous pulmonary TB.")}
${qa("Intern/MO", "Key blood test?", "Aspergillus IgG.")}
${qa("Specialist", "First-line oral drug?", "Itraconazole (or voriconazole).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Denning DW, et al. ESCMID/ERS CPA guideline (Eur Respir J 2016) (via search summary). <a href="https://publications.ersnet.org/content/erj/47/1/45" target="_blank" rel="noopener">ERJ</a></li>
<li id="ref-2">ERS press: World's first clinical guidelines for chronic fungal lung infections (via search summary). <a href="https://publications.ersnet.org/press/2015-12-clinical-guidelines-for-chronic-fungal-lung-infections" target="_blank" rel="noopener">ERS</a></li>
<li id="ref-3">CPA management review (PMC9780539) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9780539/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic criteria, triazoles, post-TB burden", "<span class='warn'>Search summary</span>", "ESCMID/ERS"],["Duration, IgG, doses", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cpacalc"]], "qc")}
` }
]
});
