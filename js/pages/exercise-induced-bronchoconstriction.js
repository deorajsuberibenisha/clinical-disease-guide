/* Exercise-induced bronchoconstriction (EIB) — NEW (batch N-250, 22 Dec 2026). Related: asthma-adult, asthma-child, inducible-laryngeal-obstruction, spirometry-interpretation, allergic-rhinitis, wheeze-adult, breathlessness-approach, athlete-cardiac-screening, exercise-prescription, anaemia-adult. Sources: no search run for this topic this batch — content recalled from GINA 2024 (ICS-formoterol pre-exercise; avoid SABA-only), ATS 2013 clinical practice guideline on EIB (FEV₁ fall ≥ 10%, warm-up, avoid daily SABA), IOC consensus on asthma in elite athletes (EVH), ERS/ELS ILO statement (CLE), and WADA prohibited list principles, marked. Calculator: eibcalc. */
registerPage({
id: "exercise-induced-bronchoconstriction",
title: "Exercise-induced bronchoconstriction (EIB)",
subtitle: "Exercise-induced bronchoconstriction is transient airway narrowing during or after exercise. It is common in asthma (up to 90%) and also occurs without asthma, especially in elite endurance and winter athletes and swimmers. Symptoms: cough, wheeze, chest tightness or breathlessness, peaking 5–15 minutes after exercise and resolving within 30–60 minutes. Diagnosis must be objective, because symptoms alone are unreliable: Fall in FEV₁ of 10% or more after exercise challenge (sport-specific or laboratory, dry air), eucapnic voluntary hyperpnoea (EVH, the IOC-preferred test), or mannitol challenge; Baseline spirometry and FeNO; Main differential: inducible laryngeal obstruction (ILO). Inspiratory stridor and throat tightness at peak exercise, resolving within minutes of stopping, no response to salbutamol. Continuous laryngoscopy during exercise (CLE) confirms. Also consider deconditioning, cardiac disease and anaemia. Management (GINA 2024): Asthma: as-needed or pre-exercise ICS-formoterol (budesonide-formoterol) rather than SABA alone. Regular ICS-based controller if symptoms are frequent; EIB without asthma: pre-exercise SABA (salbutamol 15 minutes before) or ICS-formoterol. Montelukast is an option. Avoid regular SABA monotherapy (tolerance); Non-drug: warm-up (interval warm-up gives a refractory period), mask or scarf in cold air, avoid pollutants and chlorinated pools where possible, treat rhinitis; Anti-doping (WADA): inhaled salbutamol (within dose limits), formoterol, salmeterol and inhaled corticosteroids are permitted. Check the current WADA list. Other beta-2 agonists or systemic steroids need a therapeutic use exemption.",
age: "Children and adults", specs: ["resp","rehab","paeds"],
keywords: ["exercise induced bronchoconstriction","exercise induced asthma","EIB diagnosis FEV1 fall 10%","eucapnic voluntary hyperpnoea","mannitol challenge","inducible laryngeal obstruction vs EIB","pre-exercise salbutamol","ICS-formoterol before exercise GINA","montelukast exercise","warm-up refractory period","cold air athletes asthma","WADA salbutamol"],
related: ["asthma-adult","asthma-child","inducible-laryngeal-obstruction","spirometry-interpretation","allergic-rhinitis","wheeze-adult","breathlessness-approach","athlete-cardiac-screening","anaemia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Exercise symptoms are unreliable — confirm with an FEV₁ fall ≥ 10% after exercise/EVH/mannitol; exclude inducible laryngeal obstruction (inspiratory stridor at peak, no salbutamol response); treat with pre-exercise ICS-formoterol or SABA, a regular ICS controller if asthma is not controlled, warm-up and a cold-air mask.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Confirm</h4><p>FEV₁ ↓ ≥ 10%.</p></div>
<div><h4>Best test</h4><p>EVH.</p></div>
<div><h4>Stridor at peak</h4><p>ILO.</p></div>
<div><h4>Pre-exercise</h4><p>ICS-formoterol.</p></div>
<div><h4>Warm-up</h4><p>Refractory period.</p></div>
<div><h4>WADA</h4><p>Salbutamol OK.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Cold, dry winter air at altitude in Bhutan triggers EIB — advise scarf/mask and warm-up; spirometry with exercise challenge is available at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, treatable, often misdiagnosed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Airway drying and cooling → hyperosmolar mediator release → bronchospasm.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>SABA vs ICS-formoterol pre-exercise.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Post-exercise cough, wheeze, tightness.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ILO, deconditioning, cardiac, anaemia, hyperventilation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Spirometry, FeNO, exercise/EVH/mannitol challenge.</li><li>CLE if ILO suspected.</li></ul>
` },

{ id: "staging", title: "EIB tool", html: `
<p>Enter FEV₁ values: the tool calculates the fall and suggests treatment.</p>
<div class="calc" data-calc="eibcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pre-exercise therapy; control asthma.${r(1,2)}</li><li>Non-drug measures.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("budesonide_formoterol")}; ${dr("salbutamol")}; ${dr("beclometasone")}; ${dr("montelukast")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: play-related symptoms.</li><li>Elite athletes: WADA rules.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rower, inspiratory noise at peak, salbutamol no help", "ILO — CLE, speech therapy"],["Child coughs after football", "Spirometry; ICS-formoterol"],["Using salbutamol daily before training", "Add controller; avoid SABA-only"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Reduced performance, severe attacks.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review control and inhaler technique.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Exercise breathlessness", [F.s("Objective test"), F.a, F.d("FEV₁ fall ≥ 10%?"), F.b([["Yes", F.e("EIB: pre-exercise therapy")], ["No", F.e("ILO, cardiac, fitness")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing on symptoms", "Over/under-treatment", "Objective test"],["Missing ILO", "Ineffective inhalers", "Inspiratory noise history"],["SABA-only for asthma", "Exacerbation risk", "ICS-containing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnostic FEV₁ fall?", "≥ 10%.")}
${qa("Intern/MO", "Main mimic?", "Inducible laryngeal obstruction.")}
${qa("Specialist", "Non-drug prevention?", "Interval warm-up.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GINA 2024 report (recalled, not searched). <a href="https://ginasthma.org/reports/" target="_blank" rel="noopener">GINA</a></li>
<li id="ref-2">Parsons JP, et al. ATS guideline: exercise-induced bronchoconstriction (2013) (recalled). <a href="https://www.atsjournals.org/doi/10.1164/rccm.201303-0437ST" target="_blank" rel="noopener">ATS</a></li>
<li id="ref-3">WADA prohibited list (recalled). <a href="https://www.wada-ama.org/en/prohibited-list" target="_blank" rel="noopener">WADA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, treatment, WADA", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "eibcalc"]], "qc")}
` }
]
});
