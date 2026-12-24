/* Myasthenic crisis — NEW (batch N-290, 22 Dec 2026). Related: myasthenia-adult, thymoma, lambert-eaton, gbs-adult, botulism, mechanical-ventilation, non-invasive-ventilation, pesticide-poisoning, sepsis-adult, transverse-myelitis. Sources (search summaries): International consensus guidance for management of myasthenia gravis (Sanders 2016; definition of manifest crisis); review articles PMC4977114/PMC3726100 (elective intubation preferred; NIV may prevent intubation); Houston Methodist / EMCrit clinical references (plasma exchange preferred, IVIG alternative; BiPAP at FVC < 20 mL/kg or NIF worse than -30; pyridostigmine continuation guidance). Triggers, drug list, IVIG dose, steroid caution and anaesthetic advice recalled, marked. Calculator: mgcrisiscalc. */
registerPage({
id: "myasthenic-crisis",
title: "Myasthenic crisis",
subtitle: "A serious, rapid worsening of myasthenia gravis with potential airway compromise from ventilatory or bulbar weakness (international consensus guidance, via search summary). Triggers (recalled): infection; surgery; drugs (aminoglycosides, fluoroquinolones, macrolides, magnesium, beta-blockers, neuromuscular blockers, immune checkpoint inhibitors); pregnancy; starting high-dose steroids; tapering immunosuppression. Distinguish cholinergic crisis from excess anticholinesterase (miosis, salivation, diarrhoea, fasciculations): rare. Assessment: single-breath count, FVC and NIF serially; bulbar function (swallow, cough, secretions); ABG changes are late. Thresholds (via search summary): FVC below 20 mL/kg or NIF worse than -30 cmH2O, falling serial values, significant bulbar dysfunction, orthopnoea or rapid shallow breathing need ICU. Elective intubation is favoured over emergent intubation. NIV (BiPAP) may prevent intubation if the patient can clear secretions. Treatment: Plasma exchange (fastest; preferred in many references) or IVIG 2 g/kg over 2–5 days; Start or continue corticosteroids (higher doses may transiently worsen weakness, so start under monitoring); Pyridostigmine: continue if not intubated; if intubated, consult neurology (often held to reduce secretions); Treat the trigger (antibiotics avoiding aminoglycosides and fluoroquinolones); review the drug list; If intubation is needed, avoid or halve non-depolarising neuromuscular blockers, and note that suxamethonium responses are unpredictable; DVT prophylaxis, nutrition, aspiration prevention; Thymectomy is considered later for AChR-positive generalised MG.",
age: "Adults (any age)", specs: ["neuro","emerg","medicine"],
keywords: ["myasthenic crisis","myasthenia gravis respiratory failure","FVC 20 mL/kg NIF -30","plasma exchange myasthenia","IVIG myasthenic crisis","elective intubation myasthenia","BiPAP NIV myasthenia","cholinergic crisis pyridostigmine","drugs worsening myasthenia aminoglycoside","bulbar weakness aspiration","single breath count","thymectomy"],
related: ["myasthenia-adult","thymoma","lambert-eaton","gbs-adult","botulism","mechanical-ventilation","non-invasive-ventilation","pesticide-poisoning","sepsis-adult","transverse-myelitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A myasthenic patient with worsening breathing or swallowing is in (or near) crisis — measure FVC and NIF serially, admit to ICU if FVC is below 20 mL/kg or NIF is worse than -30 cmH2O or bulbar function is failing, intubate electively rather than in extremis (NIV if secretions are managed), start plasma exchange or IVIG, treat the trigger and stop offending drugs.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Measure</h4><p>FVC, NIF.</p></div>
<div><h4>ICU</h4><p>FVC &lt; 20 mL/kg.</p></div>
<div><h4>Airway</h4><p>Elective intubation.</p></div>
<div><h4>Rescue</h4><p>PLEX / IVIG.</p></div>
<div><h4>Trigger</h4><p>Infection, drugs.</p></div>
<div><h4>Avoid</h4><p>Aminoglycosides.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Plasma exchange is not routinely available in Bhutan; IVIG may need emergency procurement — refer early to JDWNRH ICU, and check every new prescription against the list of drugs that worsen myasthenia ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Occurs in 15–20% of MG patients at some point (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Antibody-mediated neuromuscular junction failure affecting diaphragm and bulbar muscles.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>PLEX vs IVIG first; pyridostigmine when intubated.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dyspnoea, weak cough, dysphagia, nasal speech, neck flexion weakness.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cholinergic crisis, GBS, botulism, Lambert–Eaton, organophosphate poisoning.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FVC/NIF 4–6 hourly, ABG, CXR, infection screen, electrolytes (K, Mg, phosphate).</li></ul>
` },

{ id: "staging", title: "Myasthenic crisis respiratory tool", html: `
<p>Enter FVC and weight: the tool calculates mL/kg and advises.</p>
<div class="calc" data-calc="mgcrisiscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Airway, PLEX/IVIG, steroids, trigger control.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ivig")}; pyridostigmine; ${dr("prednisolone")}; ${dr("neostigmine")} (rarely, IV).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid magnesium sulfate for eclampsia if possible.</li><li>Post-operative (thymectomy): monitor closely.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["FVC 15 mL/kg, pooled secretions", "Intubate electively; PLEX/IVIG"],["Pneumonia in MG", "Avoid fluoroquinolones/aminoglycosides; beta-lactam"],["Weakness after starting prednisolone 60 mg", "Steroid dip; monitor, IVIG cover"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, VAP, DVT, prolonged ventilation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Immunosuppression plan, thymectomy evaluation, drug alert card.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("MG with breathing/bulbar worsening", [F.s("FVC, NIF, bulbar"), F.a, F.d("FVC < 20 mL/kg or NIF worse than -30?"), F.b([["Yes", F.e("ICU, elective intubation/NIV, PLEX/IVIG")], ["No", F.e("Ward HDU, serial FVC, treat trigger")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on SpO2", "Late sign", "FVC/NIF"],["Gentamicin for sepsis", "Worsens MG", "Choose alternative"],["Crash intubation", "Arrest", "Elective"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define myasthenic crisis?", "MG worsening requiring ventilatory support.")}
${qa("Intern/MO", "ICU threshold?", "FVC < 20 mL/kg or NIF worse than -30.")}
${qa("Specialist", "Rescue therapies?", "Plasma exchange or IVIG.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sanders DB et al. International consensus guidance for MG (2016) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27358333/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Wendell LC, Levine JM. Myasthenic crisis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3726100/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">EMCrit. Myasthenia gravis (via search summary). <a href="https://emcrit.org/ibcc/mg/" target="_blank" rel="noopener">EMCrit</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, thresholds, PLEX/IVIG, intubation", "<span class='warn'>Search summary</span>", "Consensus, reviews"],["Triggers, drugs, doses", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mgcrisiscalc"]], "qc")}
` }
]
});
