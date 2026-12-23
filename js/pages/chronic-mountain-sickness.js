/* Chronic mountain sickness (Monge's disease, excessive erythrocytosis) — NEW (batch N-275, 22 Dec 2026). Related: altitude-adult, erythrocytosis-approach, mpn-polycythaemia, cor-pulmonale, pulmonary-hypertension, copd-adult, osa-adult, obesity-hypoventilation-syndrome, gout-adult, tobacco-dependence. Sources (search summaries): Villafuerte FC, Corante N. Chronic mountain sickness: clinical aspects, etiology, management and treatment (High Alt Med Biol 2016; PMC4913504); Qinghai CMS score (international consensus León-Velarde 2005) with EE Hb ≥ 19 g/dL women, ≥ 21 g/dL men; severity mild 6–10, moderate 11–14, severe ≥ 15; Chinese cohort noting ambiguity of applying EE alone vs score ≥ 6; 2025 meta-analysis of acetazolamide RCTs (5 trials, 137 subjects: CMS score change not significant; 250 mg considered safe and low-cost; PMC11918342); phlebotomy and erythrocytapheresis common practice; no specific approved medicine. Population prevalence, genetics, complications and secondary-cause work-up recalled, marked. Calculator: cmscalc. */
registerPage({
id: "chronic-mountain-sickness",
title: "Chronic mountain sickness (Monge's disease, excessive erythrocytosis)",
subtitle: "A clinical syndrome in long-term residents of high altitude (usually above 2500 m). It is caused by loss of adaptation to chronic hypoxia, leading to excessive erythrocytosis (EE), severe hypoxaemia and often pulmonary hypertension. Symptoms improve after moving to low altitude and return on going back up. Prevalence varies by population and altitude: higher in Andean and Han Chinese highlanders (5–18%), lower in Tibetan and Sherpa populations (about 1–6%) thanks to genetic adaptation (EPAS1/EGLN1). Risk rises with age, male sex, postmenopausal women, obesity, smoking, sleep-disordered breathing, lung disease, and occupational exposure (mining, air pollution). Consensus definition (International Society for Mountain Medicine, Qinghai 2004): excessive erythrocytosis (Hb 19 g/dL or more in women, 21 g/dL or more in men) plus symptoms. The Qinghai CMS score adds points for: Breathlessness and/or palpitations, sleep disturbance, cyanosis, dilated veins, paraesthesia, headache and tinnitus, each scored 0–3; Hb: 0 if below the threshold, 3 if above; Severity: total score 0–5 absent; 6–10 mild; 11–14 moderate; 15 or more severe. Secondary causes to exclude: COPD and other chronic lung disease, obesity hypoventilation and sleep apnoea, congenital heart disease with right-to-left shunt, polycythaemia vera (JAK2), renal tumours, testosterone use. Complications: pulmonary hypertension and right heart failure (high-altitude heart disease), stroke and venous thrombosis, hyperuricaemia and gout, cognitive impairment. Management (search-based; no formal international guideline): Descent: relocation to low altitude is curative but often socially impossible; spending time at lower altitude helps; Stop smoking; weight loss; treat sleep apnoea and lung disease; reduce occupational exposures; Phlebotomy (isovolaemic venesection, or erythrocytapheresis) for symptomatic severe EE. It gives short-term symptom relief, but the effect is temporary and can cause iron deficiency; Acetazolamide 250 mg daily (respiratory stimulant; lowers Hb and improves oxygenation in small RCTs). A 2025 meta-analysis showed an uncertain effect on symptom score but confirmed safety and low cost; Pulmonary hypertension: specialist assessment (echo); sildenafil or calcium channel blockers studied; Screen for and treat complications (gout, thrombosis); review regularly with FBC, SpO2 and echo;",
age: "Adults living at high altitude (rising with age)", specs: ["medicine","resp","cardio"],
keywords: ["chronic mountain sickness","Monge disease","excessive erythrocytosis high altitude","Qinghai CMS score","high altitude polycythaemia","haemoglobin 21 men 19 women altitude","high altitude pulmonary hypertension","acetazolamide chronic mountain sickness","phlebotomy erythrocytosis altitude","Tibetan adaptation EPAS1","high altitude residents Bhutan Laya Lunana","secondary polycythaemia hypoxia"],
related: ["altitude-adult","erythrocytosis-approach","mpn-polycythaemia","cor-pulmonale","pulmonary-hypertension","copd-adult","osa-adult","obesity-hypoventilation-syndrome","gout-adult","tobacco-dependence"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Long-term high-altitude residents with headache, breathlessness, poor sleep, cyanosis, dilated veins and paraesthesia plus Hb ≥ 21 g/dL (men) or ≥ 19 g/dL (women) have chronic mountain sickness — calculate the Qinghai score (≥ 6 = CMS), exclude lung disease, sleep apnoea, shunts and polycythaemia vera, stop smoking, consider acetazolamide 250 mg daily or venesection for severe EE, screen for pulmonary hypertension, and advise time at lower altitude.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Highlanders.</p></div>
<div><h4>Hb</h4><p>≥ 21 M / ≥ 19 F.</p></div>
<div><h4>Score</h4><p>Qinghai ≥ 6.</p></div>
<div><h4>Exclude</h4><p>COPD, OSA, PV.</p></div>
<div><h4>Treat</h4><p>Acetazolamide, venesection.</p></div>
<div><h4>Cure</h4><p>Descent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Highland communities in Bhutan (Laya, Lingzhi, Lunana, Merak–Sakteng, Sephu) and yak herders live at 3000–4500 m — check Hb and SpO₂ in residents with headache, breathlessness or cyanosis; Tibetan-origin adaptation may lower risk, but smoking, indoor wood smoke and obesity raise it; venesection can be done at district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Major health issue for high-altitude populations ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Blunted ventilatory response → hypoxaemia → EPO excess → erythrocytosis, hyperviscosity, pulmonary vasoconstriction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Phlebotomy vs acetazolamide; use of Hb alone vs score.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Headache, dyspnoea, sleep disturbance, cyanosis, venous dilatation, paraesthesia, tinnitus.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Polycythaemia vera, COPD, OSA/OHS, cyanotic heart disease, renal tumours, testosterone.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC/Hb, SpO₂, JAK2 if suspicious, spirometry, sleep study, echo, uric acid.</li></ul>
` },

{ id: "staging", title: "Qinghai CMS score", html: `
<p>Enter symptom scores and Hb: the tool calculates the score and severity.</p>
<div class="calc" data-calc="cmscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Descent, risk reduction, acetazolamide, venesection.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("acetazolamide")} 250 mg daily; ${dr("sildenafil")} (PH, specialist); allopurinol for gout.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women: risk rises after menopause.</li><li>Children: subacute infantile mountain sickness (rare; right heart failure).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Yak herder Hb 23, headache, cyanosis", "Qinghai score, exclude COPD, venesection/acetazolamide"],["Hb 22 with splenomegaly, itching", "JAK2 — polycythaemia vera"],["CMS with leg oedema, raised JVP", "Echo — pulmonary hypertension/right heart failure"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pulmonary hypertension, heart failure, thrombosis, stroke, gout.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb and SpO₂ every 3–6 months; echo if symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Highland resident with symptoms", [F.s("Hb, SpO₂, Qinghai score"), F.a, F.d("Score ≥ 6 with EE?"), F.b([["Yes", F.e("Exclude secondary causes; acetazolamide/venesection; echo")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming all high Hb is 'normal for altitude'", "Missed CMS/PV", "Use thresholds"],["Repeated venesection alone", "Iron deficiency", "Address causes"],["Ignoring smoking/wood smoke", "Worse hypoxia", "Stop exposure"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hb threshold in men?", "≥ 21 g/dL.")}
${qa("Intern/MO", "Qinghai score for CMS?", "≥ 6.")}
${qa("Specialist", "Curative measure?", "Relocation to low altitude.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Villafuerte FC, Corante N. Chronic mountain sickness (2016) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4913504/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Acetazolamide in CMS: systematic review and meta-analysis (2025) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11918342/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">León-Velarde F, et al. Consensus statement on chronic and subacute high altitude diseases (2005) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/15983191/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, Qinghai score, treatments", "<span class='warn'>Search summary</span>", "Review, meta-analysis"],["Prevalence, complications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cmscalc"]], "qc")}
` }
]
});
