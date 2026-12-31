/* Difficult-to-treat and severe asthma in adults — NEW (batch N-370, 22 Dec 2026). Related: asthma-adult, wheeze-adult, abpa, egpa, eosinophilia-approach, nasal-polyps, copd-adult, asthma-pregnancy, osa-adult, exercise-induced-bronchoconstriction. Sources (search summaries): GINA Difficult-to-treat & Severe Asthma Guide 2023 (ginasthma.org; T2 markers, local eligibility); GINA 2025 report summary (variability of eosinophils/FeNO; high FeNO > 50 ppb); 2023 review table PMC10656246 (drug-specific thresholds: mepolizumab ≥ 300 or ≥ 150 on OCS, benralizumab ≥ 300, omalizumab IgE 30–1500); JACI In Practice 2024 phenotyping opinion. Definition, prevalence, add-ons, steroid harms, mimics recalled, marked. Calculator: sevastcalc. */
registerPage({
id: "severe-asthma",
title: "Difficult-to-treat and severe asthma in adults",
subtitle: "GINA severe asthma guide (via search summary): first confirm the diagnosis and check inhaler technique, adherence, triggers and comorbidities; type 2 inflammation if blood eosinophils ≥ 150/µL, sputum eosinophils ≥ 2%, FeNO ≥ 20 ppb, allergen-driven, or on maintenance oral steroids; biologic eligibility depends on local criteria — e.g. mepolizumab/benralizumab with eosinophils ≥ 300/µL (≥ 150 on oral steroids), omalizumab with IgE 30–1,500 IU/mL and perennial allergen sensitisation; oral steroids can mask eosinophils; repeat counts. Recalled: severe asthma = uncontrolled despite high-dose ICS-LABA, or needs it to stay controlled; 3–10% of asthma; add-on LAMA (tiotropium), azithromycin 3×/week in non-T2 (check QT, hearing); minimise oral steroids (bone, diabetes, cataract); review for EGPA, ABPA, vocal cord dysfunction, obesity, GORD, rhinosinusitis, smoking;",
age: "Adults and adolescents ≥ 12 years", specs: ["resp","medicine"],
keywords: ["severe asthma","difficult to treat asthma","uncontrolled asthma","biologic asthma","mepolizumab","benralizumab","omalizumab","dupilumab","tezepelumab","eosinophilic asthma","T2 high asthma","FeNO","oral steroid dependent asthma","tiotropium asthma"],
related: ["asthma-adult","wheeze-adult","abpa","egpa","eosinophilia-approach","nasal-polyps","copd-adult","asthma-pregnancy","osa-adult","exercise-induced-bronchoconstriction"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most "severe" asthma is actually difficult-to-treat asthma — wrong diagnosis, poor inhaler technique, missed doses, smoking or untreated rhinitis, reflux or obesity — so check these first; true severe asthma stays uncontrolled despite high-dose inhaled steroid plus long-acting bronchodilator, and the next steps are adding tiotropium, measuring blood eosinophils, FeNO and IgE to find type 2 inflammation, and referring for biologic therapy (anti-IL5, anti-IgE, anti-IL4R, anti-TSLP) to cut attacks and oral steroid use.${r(1,2)}</p>
<div class="glance">
<div><h4>First</h4><p>Technique, adherence.</p></div>
<div><h4>Define</h4><p>Uncontrolled on high ICS-LABA.</p></div>
<div><h4>Add</h4><p>Tiotropium.</p></div>
<div><h4>Phenotype</h4><p>Eos, FeNO, IgE.</p></div>
<div><h4>Biologics</h4><p>Specialist.</p></div>
<div><h4>Avoid</h4><p>Repeated oral steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, biologics are not on the essential medicines list; maximise inhaled budesonide-formoterol (MART) and tiotropium, treat rhinitis, address wood-smoke exposure, and refer patients needing frequent prednisolone to JDWNRH pulmonology ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Severe asthma affects 3–10% of people with asthma but causes most asthma deaths and costs (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Type 2 (eosinophilic/allergic, IL-4/5/13) or non-type 2 (neutrophilic/paucigranulocytic) inflammation; airway remodelling.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Biologic eligibility thresholds differ by country and payer.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Frequent symptoms, night waking, reliever use, ≥ 2 steroid courses a year or a severe attack needing admission.</li><li>Fixed airflow limitation in some.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>COPD, vocal cord dysfunction (inducible laryngeal obstruction), heart failure, bronchiectasis, ABPA, EGPA, dysfunctional breathing.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Spirometry with reversibility or other confirmation of asthma.</li><li>Blood eosinophils (repeat, ideally off oral steroids), FeNO, total IgE, specific IgE/skin tests.</li><li>Chest X-ray ± CT (bronchiectasis, ABPA); Aspergillus IgE; ANCA if EGPA suspected.</li><li>Bone density if repeated oral steroids.</li></ul>
` },

{ id: "staging", title: "Severe asthma tool", html: `
<p>Enter details: the tool suggests next steps.</p>
<div class="calc" data-calc="sevastcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Check technique, adherence, triggers, smoking, comorbidities.${r(1,2)}</li><li>Optimise: high-dose ICS-LABA, MART with budesonide-formoterol, add LAMA.</li><li>Type 2: biologic per eligibility; trial 4 months, continue if better.</li><li>Non-type 2: azithromycin (after ECG and sputum for NTM), consider bronchial thermoplasty in specialist centres.</li><li>Steroid stewardship: bone protection, glucose, eye checks.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("budesonide_formoterol")}, ${dr("fluticasone_salmeterol")}, ${dr("tiotropium")}, ${dr("montelukast")}, ${dr("azithromycin")}, ${dr("prednisolone")} (shortest courses). Biologics are specialist-only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: continue controller and biologic (omalizumab data reassuring).</li><li>Adolescents: adherence and smoking/vaping.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["4 prednisolone courses a year, poor technique", "Fix technique, adherence first"],["Eos 450 on high ICS-LABA, nasal polyps", "Anti-IL5/IL4R referral"],["Wheeze with normal spirometry and FeNO", "Consider vocal cord dysfunction"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fatal attacks, steroid toxicity, fixed obstruction, poor quality of life.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 3–6 months: ACT score, attacks, oral steroid use, lung function.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Uncontrolled asthma", [F.s("Confirm diagnosis, technique, adherence"), F.a, F.d("Still uncontrolled on high ICS-LABA + LAMA?"), F.b([["Yes", F.e("Phenotype → biologic referral")], ["No", F.e("Step down carefully")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Escalating without checking technique", "Overtreatment", "Watch them use it"],["Eosinophils measured on prednisolone", "False low", "Repeat off steroid"],["Repeated oral steroids accepted", "Cumulative harm", "Refer early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define severe asthma.", "Uncontrolled despite high-dose ICS-LABA (or needs it for control).")}
${qa("Intern/MO", "First step in 'severe' asthma?", "Check inhaler technique and adherence.")}
${qa("Specialist", "Eosinophil threshold often used for anti-IL5?", "≥ 300/µL.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GINA Difficult-to-treat & Severe Asthma Guide (via search summary). <a href="https://ginasthma.org/wp-content/uploads/2024/11/GINA-Severe-Asthma-Guide-2023-WEB-WMSA.pdf" target="_blank" rel="noopener">GINA</a></li>
<li id="ref-2">Biologic eligibility review table (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10656246/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["T2 markers, biologic thresholds", "<span class='warn'>Search summary</span>", "GINA, review"],["Definition, add-ons", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sevastcalc"]], "qc")}
` }
]
});
