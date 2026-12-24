/* Tracheobronchomalacia and excessive dynamic airway collapse (adults) — NEW (batch N-328, 22 Dec 2026). Related: chronic-cough-adult, copd-adult, asthma-adult, bronchiectasis-adult, tracheostomy-care, relapsing-polychondritis, upper-airway-obstruction-adult, inducible-laryngeal-obstruction, obesity-adult, gerd-adult. Sources (search summaries): Carden KA et al. Tracheobronchomalacia and EDAC (Chest 2005; PubMed 16771908 — definitions); Kheir F 2018 Semin Respir Crit Care Med (diagnosis by dynamic bronchoscopy/CT with symptoms; not > 50% alone; severity grading 70–80/81–90/≥ 91%); JTD current concepts severe adult TBM (stent trial then surgery); Mayo Clinic 2021 (underdiagnosed); Díez-Ferrer 2024 Barcelona Respiratory Network review; Michigan Deep Blue review (terminology confusion; tracheobronchoplasty differs). Causes, presentation recalled, marked. Calculator: tbmacalc. */
registerPage({
id: "tracheobronchomalacia-adult",
title: "Tracheobronchomalacia and excessive dynamic airway collapse (adults)",
subtitle: "Expiratory central airway collapse (via search summary): tracheobronchomalacia (TBM, cartilage weakness) or excessive dynamic airway collapse (EDAC, posterior membrane bulging). Diagnosis (via search summary): dynamic CT and/or dynamic bronchoscopy; expiratory narrowing over 50% is common but can be physiological, so do not diagnose on the threshold alone; severity grades are 70–80% (mild), 81–90% (moderate) and ≥ 91% (severe). Management (via search summary): Airway clearance, treat comorbidities (COPD, asthma, GORD, obesity), positive airway pressure; Severe refractory disease: stent trial to show benefit, then surgical stabilisation (tracheobronchoplasty, technique differs for TBM vs EDAC); Recalled causes: prolonged intubation or tracheostomy, COPD, relapsing polychondritis, compression (goitre, vascular), obesity. Recalled presentation: barking cough, dyspnoea, recurrent infections, \"difficult asthma\" not responding to inhalers.",
age: "Adults (50+)", specs: ["resp","ent"],
keywords: ["tracheobronchomalacia","excessive dynamic airway collapse","expiratory central airway collapse","barking cough adult","dynamic CT airway","dynamic bronchoscopy","difficult to treat asthma mimic","post intubation tracheomalacia","CPAP airway collapse","airway stent trial","tracheobronchoplasty","relapsing polychondritis airway"],
related: ["chronic-cough-adult","copd-adult","asthma-adult","bronchiectasis-adult","tracheostomy-care","relapsing-polychondritis","upper-airway-obstruction-adult","inducible-laryngeal-obstruction","obesity-adult","gerd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A barking cough, breathlessness and recurrent chest infections in an adult labelled with difficult asthma or COPD — especially after prolonged intubation or with relapsing polychondritis — may be expiratory central airway collapse: confirm with dynamic CT or bronchoscopy (interpreting the &gt; 50% threshold carefully), treat comorbidities, optimise airway clearance and CPAP, and consider a stent trial then tracheobronchoplasty for severe refractory disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Types</h4><p>TBM, EDAC.</p></div>
<div><h4>Clue</h4><p>Barking cough.</p></div>
<div><h4>Test</h4><p>Dynamic CT/bronch.</p></div>
<div><h4>Caution</h4><p>&gt; 50% not alone.</p></div>
<div><h4>Medical</h4><p>CPAP, clearance.</p></div>
<div><h4>Severe</h4><p>Stent → surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT is available at JDWNRH; dynamic bronchoscopy and airway surgery require referral; consider TBM when 'asthma' does not respond ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Underdiagnosed; found in ~4–13% of bronchoscopies for respiratory symptoms (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cartilage softening or membranous wall laxity → expiratory collapse, impaired clearance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic threshold; terminology.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Barking cough, dyspnoea, wheeze, sputum retention, syncope with coughing.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Asthma, COPD, vocal cord dysfunction, subglottic stenosis, tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Spirometry (notched flow-volume), dynamic CT, dynamic bronchoscopy.</li></ul>
` },

{ id: "staging", title: "TBM tool", html: `
<p>Enter details: the tool grades and suggests a plan.</p>
<div class="calc" data-calc="tbmacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Comorbidity control, CPAP, stent, surgery.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Treat comorbidities: ${dr("omeprazole")} (GORD); inhalers for COPD/asthma; mucolytics.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-tracheostomy: ENT/airway team.</li><li>Relapsing polychondritis: immunosuppression.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Asthma' failing triple therapy", "Dynamic CT"],["Collapse 60%, mild symptoms", "May be physiological; treat comorbidity"],["Severe EDAC failing CPAP", "Stent trial → tracheobronchoplasty"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrent infection, respiratory failure, stent complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Respiratory clinic; repeat imaging if worsening.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Barking cough, refractory 'asthma'", [F.s("Dynamic CT/bronchoscopy"), F.a, F.d("Severe collapse + symptoms?"), F.b([["Yes", F.e("CPAP; stent trial; surgery")], ["No", F.e("Treat comorbidity")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Escalating steroids", "Harm", "Consider TBM"],["Diagnosing on 50% alone", "Overdiagnosis", "Correlate symptoms"],["Stent without trial plan", "Complications", "Time-limited trial"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two types?", "TBM and EDAC.")}
${qa("Intern/MO", "Imaging?", "Dynamic CT.")}
${qa("Specialist", "Before surgery?", "Stent trial.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">TBM and EDAC review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/16771908/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Kheir 2018 TBM review (via search summary). <a href="https://thieme-connect.de/products/ejournals/abstract/10.1055/s-0038-1676571" target="_blank" rel="noopener">Thieme</a></li>
<li id="ref-3">Severe adult TBM evaluation and treatment (via search summary). <a href="https://jtd.amegroups.org/article/view/11661/html" target="_blank" rel="noopener">JTD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, severity, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Causes, presentation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tbmacalc"]], "qc")}
` }
]
});
