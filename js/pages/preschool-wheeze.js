/* Preschool wheeze (wheezing in children under 6) — NEW (batch N-264, 22 Dec 2026). Related: asthma-child, bronchiolitis-child, croup-child, foreign-body-aspiration, cystic-fibrosis, chronic-wet-cough-child, household-air-pollution, urti-child, pneumonia-child, allergic-rhinitis. Sources (search summaries): ERS statement on preschool wheezing disorders (Eur Respir J 2024;64:2400624): definition 0 to &lt; 6 years, wheeze confirmed at least once, more than one episode; episodic viral vs multiple-trigger distinction insufficient to predict response and unstable; treatable traits (blood eosinophils, aeroallergen sensitisation). ERS 2008 task force (older): ICS for multiple-trigger, montelukast for episodic viral wheeze. GINA under-5 steps, oral steroid evidence (Panickar 2009, Foster 2018), BTS/NICE/SIGN 2024 and acute doses recalled, marked. Calculator: preschoolwheezecalc. */
registerPage({
id: "preschool-wheeze",
title: "Preschool wheeze (wheezing in children under 6)",
subtitle: "About a third of children wheeze before age 6, mostly with viral colds. Most stop wheezing by school age; some go on to asthma. ERS 2024 statement: \"preschool wheezing\" means children aged 0 to under 6 with wheeze confirmed at least once (by a clinician or on video) and more than one episode ever. The older split into \"episodic viral\" and \"multiple-trigger\" wheeze is unstable over time and does not reliably predict treatment response. Look for treatable traits: blood eosinophils of 0.3 × 10⁹/L or more, aeroallergen sensitisation, eczema, family history. Confirm it is wheeze (a high-pitched expiratory whistle), not rattly upper-airway noise or stridor. Red flags for another diagnosis: wheeze from birth, chronic wet cough, failure to thrive, sudden onset with choking (foreign body), persistent focal signs, clubbing, vomiting or feeding problems (reflux, aspiration), recurrent severe infections. Consider cystic fibrosis, primary ciliary dyskinesia, tracheomalacia, vascular ring, BPD, congenital heart disease, immunodeficiency, protracted bacterial bronchitis. Acute attack: Salbutamol by spacer with mask (2–10 puffs, repeat as needed); oxygen if SpO₂ under 92%; Ipratropium in severe attacks; Oral prednisolone is not routinely beneficial for mild to moderate viral wheeze in preschool children. Consider it for severe attacks needing admission, or in children with atopic features; Severe or life-threatening: IV magnesium, IV salbutamol or aminophylline, PICU; Prevention (GINA under 5s; BTS/NICE/SIGN 2024; recalled): Infrequent viral wheeze, well between episodes: as-needed SABA only; Frequent episodes (3 or more a season), interval symptoms, or atopic features: trial of daily low-dose ICS for 8–12 weeks (e.g. budesonide or fluticasone via spacer). Stop if no benefit; reassess the diagnosis; Alternatives: intermittent high-dose ICS at the start of colds (in selected children); montelukast (benefit modest; warn about neuropsychiatric effects such as nightmares and behaviour change); Avoid tobacco smoke and household smoke; vaccinate (influenza); Check inhaler and spacer technique every visit; Prognosis: higher risk of persistent asthma with atopy, eczema, parental asthma, eosinophilia, or frequent, severe or interval symptoms (Asthma Predictive Index).",
age: "Children under 6 years", specs: ["paeds","resp"],
keywords: ["preschool wheeze","episodic viral wheeze","multiple trigger wheeze","ERS 2024 preschool wheezing","wheeze under 5","salbutamol spacer mask","oral prednisolone preschool wheeze","inhaled corticosteroid trial under 5","montelukast preschool","asthma predictive index","treatable traits eosinophils","viral induced wheeze"],
related: ["asthma-child","bronchiolitis-child","croup-child","foreign-body-aspiration","cystic-fibrosis","chronic-wet-cough-child","household-air-pollution","urti-child","pneumonia-child","allergic-rhinitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Under-6 with recurrent wheeze (confirmed at least once): treat attacks with salbutamol via spacer/mask, oxygen if &lt; 92%; avoid routine oral steroids for mild viral wheeze; for frequent or interval symptoms or atopic traits try daily low-dose ICS for 8–12 weeks and stop if no benefit; look for red flags of another diagnosis; avoid smoke exposure.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>&lt; 6 y, &gt; 1 episode.</p></div>
<div><h4>Attack</h4><p>Salbutamol spacer.</p></div>
<div><h4>Steroid</h4><p>Not routine.</p></div>
<div><h4>Frequent</h4><p>ICS trial.</p></div>
<div><h4>Traits</h4><p>Eos, atopy.</p></div>
<div><h4>Smoke</h4><p>Avoid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Household smoke from wood stoves (bukhari) and tobacco worsens preschool wheeze in Bhutan; home-made spacers (500 mL plastic bottle) work when commercial spacers are not available; budesonide inhalers are on the essential medicines list ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very common; avoid both over- and under-treatment ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Small airways, viral inflammation; in some, allergic (eosinophilic) airway inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Phenotypes; intermittent ICS vs daily ICS; montelukast.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Wheeze, cough, breathlessness with colds; interval symptoms in some.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bronchiolitis (&lt; 1 year), croup, foreign body, CF, PBB, tracheomalacia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Usually none; CXR or referral if red flags; blood eosinophils/allergy test if helpful.</li></ul>
` },

{ id: "staging", title: "Preschool wheeze tool", html: `
<p>Enter age, episodes and features: the tool suggests prevention and acute treatment.</p>
<div class="calc" data-calc="preschoolwheezecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>SABA for attacks; ICS trial if frequent/atopic.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("beclometasone")}/budesonide (ICS); ${dr("montelukast")}; ${dr("prednisolone")} (severe only).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants &lt; 1 year: bronchiolitis — no bronchodilators routinely.</li><li>Atopic children: higher asthma risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3-year-old, wheeze with every cold, well between", "As-needed salbutamol"],["4-year-old, monthly episodes, eczema, eosinophils 0.5", "ICS trial 8–12 weeks"],["Sudden wheeze after peanut choking", "Foreign body — bronchoscopy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hospital admission, hypoxia, later asthma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after ICS trial; technique checks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent wheeze < 6 y", [F.s("Red flags?"), F.a, F.d("Frequent/interval symptoms or atopy?"), F.b([["Yes", F.e("ICS trial + SABA")], ["No", F.e("SABA as needed")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Oral steroids for every episode", "Side effects, no benefit", "Severe only"],["Long ICS without review", "Unneeded steroids", "Trial and stop"],["Calling noisy breathing wheeze", "Wrong treatment", "Confirm wheeze"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ERS definition age?", "0 to &lt; 6 years.")}
${qa("Intern/MO", "Acute treatment?", "Salbutamol via spacer.")}
${qa("Specialist", "Treatable traits?", "Blood eosinophils, aeroallergen sensitisation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ERS statement on preschool wheezing disorders (2024) (via search summary). <a href="https://publications.ersnet.org/content/erj/64/3/2400624" target="_blank" rel="noopener">ERJ</a></li>
<li id="ref-2">Brand PL, et al. ERS task force preschool wheeze (2008) (via search summary). <a href="https://www.nature.com/articles/pcrj200869.pdf" target="_blank" rel="noopener">Summary</a></li>
<li id="ref-3">GINA. Asthma in children 5 years and younger (recalled). <a href="https://ginasthma.org/reports/" target="_blank" rel="noopener">GINA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, phenotype limits, traits", "<span class='warn'>Search summary</span>", "ERS 2024"],["Acute doses, ICS steps, steroids", "<span class='warn'>Recalled</span>", "Check GINA/BTS"],["Calculator", "<span class='pass'>Tested</span>", "preschoolwheezecalc"]], "qc")}
` }
]
});
