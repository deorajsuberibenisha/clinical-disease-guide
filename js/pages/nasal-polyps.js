/* Nasal polyps (chronic rhinosinusitis with nasal polyps) — NEW (batch N-205, 22 Dec 2026). Related: rhinosinusitis-adult, allergic-rhinitis, nonallergic-rhinitis, asthma-adult, smell-loss, cystic-fibrosis, epistaxis-adult, nasopharyngeal-cancer, ent-foreignbody, osa-adult. Sources (search summaries): Fokkens WJ, et al. EPOS 2020 (Rhinology 2020; PubMed 32077450; Leiden; UCLouvain; executive summary): integrated care pathways for ARS and CRS with/without polyps; difficult-to-treat = no acceptable control despite adequate surgery, INCS and up to 2 short courses of antibiotics or systemic steroids in the last year. Hellings PW, et al. EUFOREA/EPOS2020 statement on clinical considerations for CRSwNP care (Allergy 2023; UEA eprints 94064): baseline nasal rinses plus INCS; severe uncontrolled CRSwNP — oral corticosteroids, (revision) sinus surgery, biologicals and/or ATAD; oral steroids inexpensive, globally available, reduce polyp size; unmet need for criteria per pillar. Review PMC9058929: ESS if maximal medical therapy fails. EPOS definitions, prevalence, red flags for unilateral disease, CF in children, EPOS biologic criteria (≥ 3 of type 2 inflammation, systemic steroids, QoL, smell loss, asthma), specific biologics recalled, marked. Calculator: crswnpcalc. */
registerPage({
id: "nasal-polyps",
title: "Nasal polyps (chronic rhinosinusitis with nasal polyps)",
subtitle: "Chronic rhinosinusitis with nasal polyps (CRSwNP) is defined as 12 weeks or more of two or more symptoms, one of which must be nasal blockage or discharge, alongside facial pain/pressure or loss of smell, with bilateral polyps seen on endoscopy. It affects about 2–4% of adults and is usually type 2 (eosinophilic) inflammation, associated with asthma and NSAID-exacerbated respiratory disease (aspirin sensitivity). Unilateral polyps, bleeding, pain, crusting or proptosis need urgent ENT assessment for tumour (inverted papilloma, malignancy). In children, nasal polyps suggest cystic fibrosis. EPOS 2020 care: baseline saline irrigation plus long-term intranasal corticosteroid (drops or sprays). Short courses of oral corticosteroid (up to 2 per year) shrink polyps. Endoscopic sinus surgery is for failed medical therapy. In severe uncontrolled disease (bilateral polyps, type 2 inflammation, need for repeated oral steroids or surgery, asthma, impaired quality of life), biologics (dupilumab, omalizumab, mepolizumab) or aspirin treatment after desensitisation are options. Treat comorbid asthma and allergic rhinitis.",
age: "Adults (children: consider CF)", specs: ["ent","resp"],
keywords: ["nasal polyps","chronic rhinosinusitis with nasal polyps","CRSwNP","EPOS 2020","intranasal corticosteroid","saline irrigation","endoscopic sinus surgery","dupilumab nasal polyps","aspirin-exacerbated respiratory disease","loss of smell","unilateral nasal polyp","Samter triad"],
related: ["rhinosinusitis-adult","allergic-rhinitis","nonallergic-rhinitis","asthma-adult","smell-loss","cystic-fibrosis","epistaxis-adult","nasopharyngeal-cancer","ent-foreignbody","osa-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Baseline: saline rinses + intranasal corticosteroid;${r(2)} severe uncontrolled: oral steroids, (revision) surgery, biologics and/or aspirin after desensitisation;${r(2)} difficult-to-treat defined after surgery, INCS and up to 2 short courses per year.${r(1,3)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Block, smell loss.</p></div>
<div><h4>See</h4><p>Bilateral polyps.</p></div>
<div><h4>Baseline</h4><p>Saline + INCS.</p></div>
<div><h4>Flare</h4><p>Oral steroid.</p></div>
<div><h4>Fail</h4><p>Surgery.</p></div>
<div><h4>Severe</h4><p>Biologic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Nasal endoscopy and sinus surgery are available at JDWNRH ENT; biologics are not available. Beclometasone or fluticasone nasal spray with saline rinses (boiled cooled water with salt) is the mainstay ${LB.loc()}. Refer unilateral polyps or bloody discharge urgently ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Polyps recur after surgery in many patients without ongoing steroid therapy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Type 2 inflammation (IL-4, IL-5, IL-13, eosinophils, IgE) causes oedematous mucosa prolapsing into the nasal cavity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Biologic eligibility criteria; timing of surgery vs biologics.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nasal blockage, rhinorrhoea, post-nasal drip, hyposmia/anosmia, facial pressure, snoring.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Allergic rhinitis, septal deviation, turbinate hypertrophy, inverted papilloma, malignancy, antrochoanal polyp, CF, granulomatosis with polyangiitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Anterior rhinoscopy/nasal endoscopy.</li><li>CT sinuses if surgery planned or complications.</li><li>Asthma assessment; blood eosinophils, IgE; sweat test in children.</li></ul>
` },

{ id: "staging", title: "CRSwNP tool", html: `
<p>Tick features: the tool suggests treatment step.</p>
<div class="calc" data-calc="crswnpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Saline irrigation + INCS long term (correct technique).${r(2)}</li><li>Oral prednisolone short course (e.g. 1–3 weeks) for severe symptoms, ≤ 2 per year.${r(2)}</li><li>Endoscopic sinus surgery if medical therapy fails.${r(3)}</li><li>Severe uncontrolled: biologics or ATAD (if N-ERD).${r(2)}</li><li>Treat asthma; avoid NSAIDs in N-ERD.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluticasone_nasal")}; ${dr("beclometasone")}; ${dr("prednisolone")}; ${dr("montelukast")}; ${dr("doxycycline")}; dupilumab, mepolizumab, omalizumab (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: polyps → sweat test for CF.</li><li>N-ERD: asthma + polyps + NSAID sensitivity.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Unilateral polyp, blood-stained discharge", "Urgent ENT, biopsy"],["Third oral steroid course this year", "Surgery or biologic referral"],["Asthma worsens after ibuprofen", "N-ERD — avoid NSAIDs"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anosmia, sleep apnoea, mucocele, orbital/intracranial complications (rare), steroid adverse effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom scores (SNOT-22), endoscopy; long-term INCS after surgery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nasal blockage + smell loss", [F.s("Endoscopy: bilateral polyps?"), F.a, F.d("Unilateral / red flags?"), F.b([["Yes", F.e("Urgent ENT")], ["No", F.e("Saline + INCS → oral steroid → ESS → biologic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Poor spray technique", "Treatment failure", "Teach technique"],["Repeated oral steroids", "Steroid toxicity", "≤ 2/year, escalate"],["Ignoring unilateral disease", "Missed tumour", "Refer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line treatment?", "Saline + intranasal corticosteroid.")}
${qa("Intern/MO", "Polyps in a child suggest?", "Cystic fibrosis.")}
${qa("Specialist", "Samter triad?", "Asthma, nasal polyps, NSAID sensitivity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fokkens WJ, et al. EPOS 2020 (PubMed 32077450) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32077450/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Hellings PW, et al. EUFOREA/EPOS2020 statement on CRSwNP care (2023) (via search summary). <a href="https://ueaeprints.uea.ac.uk/94064/1/Hellings_etal_2023_Allergy.pdf" target="_blank" rel="noopener">UEA</a></li>
<li id="ref-3">CRS management review (PMC9058929) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9058929" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Baseline care, severe options, difficult-to-treat, ESS", "<span class='warn'>Search summary</span>", "EPOS/EUFOREA"],["Definitions, biologic criteria, red flags", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "crswnpcalc"]], "qc")}
` }
]
});
