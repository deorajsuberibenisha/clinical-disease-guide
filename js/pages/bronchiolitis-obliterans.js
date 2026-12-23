/* Bronchiolitis obliterans (post-infectious and post-transplant) — NEW (batch N-176, 22 Dec 2026). Related: bronchiolitis-child, pneumonia-child, asthma-child, bronchiectasis-adult, oxygen-therapy, graft-versus-host-disease, cystic-fibrosis, chest-xray-interpretation, copd-adult. Sources (search summaries): 2025 review (PMC12259327, Can Respir J) summarising the 2023 Chinese expert consensus on paediatric BO: adenovirus predominant (types 3, 7, 11, 21; 20–69% of PIBO), Mycoplasma next. 42-case series (PMC4181416, BMC Pediatr 2014): severe adenovirus and Mycoplasma raise risk; HRCT mosaic pattern 97.6%, bronchiectasis 83.3%, peribronchial thickening 66.7%; HRCT and PFT useful; persistent obstruction; steroids + azithromycin some benefit. 114-child study (PubMed 34098236): 82.5% clinical improvement; HRCT improvement. PubMed 21109182: PIBO not progressive unlike post-transplant BO; long follow-up. Symptoms &gt; 6 weeks criteria, FEV1 &lt; 80% irreversible, BOS grading by FEV1 decline, FAM (fluticasone, azithromycin, montelukast) for HSCT-BOS, pulse methylprednisolone, Swyer-James unilateral hyperlucency recalled, marked. Calculator: bocheck. */
registerPage({
id: "bronchiolitis-obliterans",
title: "Bronchiolitis obliterans (post-infectious and post-transplant)",
subtitle: "Bronchiolitis obliterans is irreversible fibrotic narrowing of the small airways, causing fixed airflow obstruction. In children it usually follows severe adenovirus or Mycoplasma infection (post-infectious BO). In adults it occurs after lung or stem cell transplant (as part of chronic GVHD), and after inhalational injury or drugs. Suspect it when a child has persistent wheeze, crackles and oxygen need more than 4–6 weeks after severe infection. HRCT shows mosaic attenuation and air trapping. Treatment is supportive, often with azithromycin and inhaled or systemic steroids.",
age: "Children (post-infectious); adults (post-transplant)", specs: ["resp","paeds","picu"],
keywords: ["bronchiolitis obliterans","obliterative bronchiolitis","post-infectious bronchiolitis obliterans","PIBO","adenovirus bronchiolitis obliterans","Swyer-James syndrome","mosaic attenuation","bronchiolitis obliterans syndrome","BOS lung transplant","popcorn lung","fixed airflow obstruction child"],
related: ["bronchiolitis-child","pneumonia-child","asthma-child","bronchiectasis-adult","oxygen-therapy","graft-versus-host-disease","cystic-fibrosis","chest-xray-interpretation","copd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Adenovirus is the main cause in children;${r(1)} HRCT mosaic attenuation in ~98%;${r(2)} steroids + azithromycin may help;${r(2,3)} post-infectious BO is usually non-progressive.${r(4)}</p>
<div class="glance">
<div><h4>Child</h4><p>After adenovirus.</p></div>
<div><h4>Adult</h4><p>After transplant.</p></div>
<div><h4>Signs</h4><p>Wheeze, crackles.</p></div>
<div><h4>HRCT</h4><p>Mosaic, air trapping.</p></div>
<div><h4>PFT</h4><p>Fixed obstruction.</p></div>
<div><h4>Treat</h4><p>Azithro, steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A child still wheezy and needing oxygen 6 weeks after severe pneumonia (especially adenovirus/measles) needs HRCT at JDWNRH and paediatric review — not just repeated asthma inhalers ${LB.loc()}. Home oxygen concentrators may be needed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Injury to bronchiolar epithelium heals with fibrosis that obliterates small airways ${LB.exp()}.</p>
` },

{ id: "patho", title: "Causes", html: `
<ul><li>Post-infectious: adenovirus (3, 7, 11, 21), Mycoplasma, measles, influenza, RSV.${r(1)}</li><li>Post-transplant: lung transplant (BOS, chronic rejection), allogeneic HSCT (cGVHD).</li><li>Inhalational (diacetyl, NO2), rheumatoid arthritis, Stevens–Johnson syndrome, drugs.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic criteria (clinical vs biopsy) and treatment regimens vary; evidence is observational.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Persistent tachypnoea, wheeze, crackles, hypoxaemia, exercise intolerance, chest deformity; recurrent infections; Swyer–James (unilateral hyperlucent lung).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Asthma, cystic fibrosis, primary ciliary dyskinesia, foreign body, bronchopulmonary dysplasia, immunodeficiency, congenital heart disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HRCT with expiratory views: mosaic attenuation, air trapping, bronchiectasis, peribronchial thickening.${r(2)}</li><li>Spirometry (older children/adults): fixed obstruction, poor bronchodilator response.</li><li>Exclude CF (sweat test), immunodeficiency, aspiration; biopsy rarely needed.</li></ul>
` },

{ id: "staging", title: "BO checker", html: `
<p>Enter values and tick features: the tool interprets.</p>
<div class="calc" data-calc="bocheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oxygen to keep SpO2 ≥ 92–94%; nutrition; vaccinations (influenza, pneumococcal); airway clearance physiotherapy.</li><li>Azithromycin (anti-inflammatory, 3 times weekly) ${LB.exp()}; inhaled corticosteroids; pulse methylprednisolone in early PIBO.${r(2)}</li><li>HSCT-BOS: FAM (inhaled fluticasone, azithromycin, montelukast) plus systemic GVHD therapy ${LB.exp()}.</li><li>Lung transplant BOS: augment immunosuppression, azithromycin; retransplant in selected.</li><li>Treat infections promptly; avoid smoke exposure.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("azithromycin")}; ${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("montelukast")}; ${dr("salbutamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: growth monitoring, home oxygen.</li><li>HSCT survivors: PFT screening every 3–6 months in first year.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["2-year-old, oxygen-dependent 8 weeks after adenovirus pneumonia", "HRCT — PIBO; steroids + azithromycin"],["HSCT survivor, FEV1 fall 25%", "BOS — FAM + transplant team"],["Unilateral hyperlucent lung", "Swyer–James — exclude foreign body"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic respiratory failure, bronchiectasis, pulmonary hypertension, growth failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Long-term: spirometry, oxygen saturation, growth; many children improve slowly.${r(4)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent wheeze/hypoxia after severe infection or transplant", [F.s("Exclude asthma, CF, foreign body"), F.a, F.d("HRCT mosaic + fixed obstruction?"), F.b([["Yes", F.e("BO — oxygen, azithromycin, steroids, physio")], ["No", F.e("Other chronic lung disease")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as asthma", "Delay, steroid overuse", "HRCT if persistent"],["No expiratory CT views", "Missed air trapping", "Request"],["Stopping follow-up", "Missed complications", "Long-term care"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of PIBO?", "Adenovirus.")}
${qa("Intern/MO", "Key HRCT sign?", "Mosaic attenuation with air trapping.")}
${qa("Specialist", "FAM therapy?", "Fluticasone, azithromycin, montelukast.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Paediatric bronchiolitis obliterans review 2025 (PMC12259327) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12259327" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Post-infectious BO in children: 42 cases. BMC Pediatr 2014 (PMC4181416) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4181416/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">PIBO: clinical and radiological evaluation, long-term results (PubMed 34098236) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34098236/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-4">Post infectious bronchiolitis obliterans in children (PubMed 21109182) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21109182/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Aetiology, HRCT, steroid/azithromycin, course", "<span class='warn'>Search summary</span>", "PMC/PubMed"],["FAM, BOS grading, criteria", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bocheck"]], "qc")}
` }
]
});
