/* Dysfunctional breathing (breathing pattern disorder) — NEW (batch N-256, 22 Dec 2026). Related: asthma-adult, anxiety-adult, inducible-laryngeal-obstruction, breathlessness-approach, functional-neurological-disorder, pots, hypermobility-spectrum-disorder, long-covid, capnography, lung-function-tests. Sources: no search run for this topic this batch — content recalled from BTS/ERS literature on dysfunctional breathing (Boulding et al., Eur Respir Rev 2016), Nijmegen questionnaire (van Dixhoorn), Cochrane review of breathing exercises for asthma (2020), Papworth method trial (Holloway 2007), and GINA difficult asthma guidance (comorbid DB), marked. Calculator: dbcalc. */
registerPage({
id: "dysfunctional-breathing",
title: "Dysfunctional breathing (breathing pattern disorder)",
subtitle: "Dysfunctional breathing (DB) is an abnormal breathing pattern causing breathlessness and other symptoms without (or out of proportion to) organic disease. Forms: thoracic-dominant breathing, frequent sighing or yawning (\"air hunger\", unable to take a satisfying breath), and hyperventilation syndrome (hypocapnia: paraesthesia around the mouth and fingers, light-headedness, chest tightness, palpitations, carpopedal spasm). It is common: about 10% of the general population and a third of people with asthma (it mimics or worsens poorly controlled asthma). It is associated with anxiety and panic, but not always psychological. Overlaps: inducible laryngeal obstruction, asthma, long COVID, PoTS, hypermobility, chronic pain. Assessment: Exclude organic disease proportionately: examination, SpO₂, ECG, spirometry, CXR, D-dimer or CTPA if PE is possible, Hb, TFT; Nijmegen questionnaire (over 23 is suggestive); Breath-hold time under 20 seconds; Observe the breathing pattern (upper chest, sighs); Capnography (end-tidal CO₂ low, under 4.3 kPa, or labile); CPET shows erratic breathing; DANGER: never attribute hyperventilation to anxiety without excluding metabolic acidosis (DKA, salicylates, sepsis), PE, asthma, pneumothorax, MI and hypoxaemia. Do not rebreathe into a paper bag (it causes hypoxia and is dangerous if the condition is organic). Management: Explanation and reassurance; Breathing retraining by a respiratory physiotherapist (diaphragmatic, nasal, slow breathing; the Papworth method; improves symptoms and quality of life); Optimise asthma (avoid escalating inhalers for DB symptoms); Treat anxiety or panic (CBT, SSRIs); Exercise;",
age: "Adolescents and adults", specs: ["resp","psych"],
keywords: ["dysfunctional breathing","breathing pattern disorder","hyperventilation syndrome","Nijmegen questionnaire","sighing dyspnoea air hunger","breathing retraining physiotherapy","Papworth method","asthma with dysfunctional breathing","low end tidal CO2","paper bag rebreathing dangerous","breath hold time","perioral paraesthesia hypocapnia"],
related: ["asthma-adult","anxiety-adult","inducible-laryngeal-obstruction","breathlessness-approach","pots","hypermobility-spectrum-disorder","long-covid","capnography","lung-function-tests"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Breathless with sighing, "can't get a full breath", tingling and light-headedness, but normal SpO₂, ECG, spirometry and chest X-ray: consider dysfunctional breathing (Nijmegen &gt; 23); first exclude acidosis, PE, asthma, pneumothorax and MI; never use a paper bag; refer for breathing retraining, optimise asthma, treat anxiety.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clues</h4><p>Sighs, tingling.</p></div>
<div><h4>Score</h4><p>Nijmegen &gt; 23.</p></div>
<div><h4>Exclude</h4><p>Acidosis, PE.</p></div>
<div><h4>No</h4><p>Paper bag.</p></div>
<div><h4>Treat</h4><p>Breathing retraining.</p></div>
<div><h4>Asthma</h4><p>Don't escalate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Physiotherapy-led breathing retraining is available at JDWNRH and regional hospitals; check glucose and ketones in any "panic attack" with rapid breathing — DKA presents this way ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, treatable cause of unexplained breathlessness ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Altered respiratory control; hypocapnia causes alkalosis, vasoconstriction and neuromuscular irritability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic criteria (no gold standard).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Air hunger, sighing, tingling, dizziness, chest tightness.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Asthma, PE, metabolic acidosis, arrhythmia, ILO, cardiac disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SpO₂, ECG, spirometry, CXR, glucose, VBG; Nijmegen, capnography.</li></ul>
` },

{ id: "staging", title: "Dysfunctional breathing tool", html: `
<p>Enter Nijmegen score and checks: the tool assesses likelihood and safety.</p>
<div class="calc" data-calc="dbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Breathing retraining, asthma optimisation, anxiety care.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")} or other SSRI for panic disorder; avoid unnecessary ${dr("salbutamol")} escalation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Asthma: common comorbidity.</li><li>Long COVID: DB frequent.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young woman, rapid breathing, glucose 25", "DKA — not anxiety"],["Asthma on high-dose ICS, normal FeNO, sighing", "DB — physio, do not escalate"],["Hyperventilation, pleuritic pain, tachycardia", "Exclude PE"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Over-treatment of asthma, ED visits, disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>After physio course (3–5 sessions).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained breathlessness", [F.s("Exclude organic causes"), F.a, F.d("DB features, Nijmegen > 23?"), F.b([["Yes", F.e("Breathing retraining")], ["No", F.e("Further investigation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Paper bag rebreathing", "Hypoxia", "Never"],["Labelling acidosis as anxiety", "Death", "VBG, glucose"],["Escalating inhalers", "Side effects", "Assess DB"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hypocapnia symptoms?", "Perioral/finger tingling, dizziness.")}
${qa("Intern/MO", "Questionnaire?", "Nijmegen (&gt; 23).")}
${qa("Specialist", "Treatment?", "Physio breathing retraining.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Boulding R, et al. Dysfunctional breathing: a review (Eur Respir Rev 2016) (recalled, not searched). <a href="https://err.ersjournals.com/content/25/141/287" target="_blank" rel="noopener">ERR</a></li>
<li id="ref-2">Santino TA, et al. Breathing exercises for asthma (Cochrane 2020) (recalled). <a href="https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD001277.pub4/full" target="_blank" rel="noopener">Cochrane</a></li>
<li id="ref-3">GINA. Difficult-to-treat and severe asthma guide (recalled). <a href="https://ginasthma.org/" target="_blank" rel="noopener">GINA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Assessment, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "dbcalc"]], "qc")}
` }
]
});
