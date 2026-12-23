/* Bronchopulmonary dysplasia — NEW (batch N-195, 22 Dec 2026). Related: rds-child, preterm-child, rop-child, nec-child, cpap-child, oxygen-therapy, bronchiolitis-child, pulmonary-hypertension, pretermlabour-preg, cerebral-palsy. Sources (search summaries): BPD definitions — NICHD workshop 2016/NIH 2018 revised definition identifies more infants than Shennan 1988 or NIH 2001; Jensen EA, et al. 2019 (Am J Respir Crit Care Med) — severity by mode of respiratory support at 36 weeks PMA regardless of oxygen: no BPD room air; grade 1 NC ≤ 2 L/min; grade 2 NC &gt; 2 L/min, nCPAP or NIPPV; grade 3 invasive ventilation; best predicted outcomes; not consistently replicated (PMC9354034; PMC5970962; Res Rep Neonatol RRN.S405985; PMC10253815; PMC11075436; Utrecht; BMJ 2021;375:n1974 diagnosis and management; ScienceOpen). Prevention — antenatal steroids, early CPAP/LISA, caffeine (CAP trial), vitamin A (modest), DART low-dose dexamethasone after 7 days in ventilator-dependent, early hydrocortisone mixed, avoid fluid overload, SpO₂ 90–94/95%, ERS 2020 guideline on long-term management (home oxygen, avoid routine diuretics/inhaled steroids, PH screening by echo), RSV mAb (nirsevimab/palivizumab), neurodevelopmental follow-up recalled, marked. Calculator: bpdcalc. */
registerPage({
id: "bronchopulmonary-dysplasia",
title: "Bronchopulmonary dysplasia",
subtitle: "Bronchopulmonary dysplasia (BPD) is chronic lung disease of prematurity. It mainly affects infants born before 28–30 weeks and results from arrested alveolar and vascular development plus injury from ventilation, oxygen, infection and inflammation. The Jensen 2019 definition grades severity by the respiratory support needed at 36 weeks' postmenstrual age, which best predicts later outcomes. Prevention is the main strategy: antenatal steroids, non-invasive respiratory support from birth with surfactant by less invasive techniques, caffeine, avoidance of hyperoxia (target SpO₂ 90–94%), restrictive ventilation, good nutrition, and selective use of low-dose postnatal dexamethasone (DART) in ventilator-dependent infants after week 1. Established BPD needs home oxygen, nutrition and growth support, screening for pulmonary hypertension (echo), RSV prophylaxis, vaccination and neurodevelopmental follow-up.",
age: "Preterm infants < 32 weeks; follow-up to childhood", specs: ["neo","paeds","resp","picu"],
keywords: ["bronchopulmonary dysplasia","BPD","chronic lung disease of prematurity","36 weeks postmenstrual age oxygen","Jensen definition","caffeine apnoea prematurity","postnatal dexamethasone DART","home oxygen infant","BPD pulmonary hypertension","LISA surfactant","preterm lung disease","RSV prophylaxis preterm"],
related: ["rds-child","preterm-child","rop-child","nec-child","cpap-child","oxygen-therapy","bronchiolitis-child","pulmonary-hypertension","pretermlabour-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Grade BPD by support at 36 weeks PMA (Jensen 2019);${r(1,2)} NIH 2018 definition identifies more infants;${r(1)} prevention is the cornerstone — early non-invasive support, caffeine, avoid hyperoxia.${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>&lt; 30 weeks.</p></div>
<div><h4>Assess</h4><p>36 wk PMA.</p></div>
<div><h4>Prevent</h4><p>CPAP, caffeine.</p></div>
<div><h4>O₂</h4><p>90–94%.</p></div>
<div><h4>Steroid</h4><p>DART selective.</p></div>
<div><h4>Screen</h4><p>PH by echo.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Preterm survival is improving at the JDWNRH NICU — use CPAP early, caffeine citrate and target SpO₂ 90–94% to reduce BPD and ROP ${LB.loc()}. Infants discharged on home oxygen need concentrator support, growth monitoring and follow-up at the high-risk baby clinic ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>BPD affects ~40% of infants &lt; 28 weeks; linked to neurodevelopmental impairment and later respiratory morbidity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>"New BPD": arrested alveolarisation and dysmorphic vasculature in canalicular/saccular lung, worsened by volutrauma, oxygen toxicity, chorioamnionitis, sepsis, PDA and poor nutrition.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Definition (NIH 2018 vs Jensen); hydrocortisone vs dexamethasone; diuretics.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Persistent oxygen/support requirement, tachypnoea, retractions, crackles, poor weight gain, episodes of desaturation; signs of PH/cor pulmonale.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pulmonary hypoplasia, congenital heart disease, recurrent aspiration, airway malacia, interstitial lung disease, pulmonary vein stenosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Respiratory support/oxygen at 36 weeks PMA (± room-air challenge).</li><li>Chest X-ray; blood gas.</li><li>Echocardiography for pulmonary hypertension (at 36 weeks in moderate–severe BPD).</li><li>Growth, electrolytes (on diuretics), sleep oximetry before discharge.</li></ul>
` },

{ id: "staging", title: "BPD tool", html: `
<p>Enter gestation and support: the tool grades BPD (Jensen).</p>
<div class="calc" data-calc="bpdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prevention: antenatal steroids, delivery-room CPAP, LISA surfactant, caffeine, volume-targeted ventilation, early extubation.</li><li>Oxygen targets SpO₂ 90–94%; avoid hyperoxia.</li><li>Nutrition: fortified breast milk, 150–180 mL/kg/day as tolerated, energy-dense if fluid-restricted.</li><li>Ventilator-dependent after day 7: consider low-dose dexamethasone (DART).</li><li>Diuretics short-term only for fluid overload; avoid routine inhaled steroids.</li><li>Home oxygen, RSV prophylaxis, vaccines, smoke-free home; follow-up for growth, neurodevelopment, PH.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("caffeine_citrate")}; ${dr("dexamethasone")}; ${dr("hydrocortisone_iv")}; ${dr("vitamin_a")}; ${dr("furosemide")}; ${dr("sildenafil")} (PH, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>BPD with PH: higher mortality — target SpO₂ 92–95%, sildenafil per cardiology.</li><li>Severe tracheostomy-dependent BPD: specialist multidisciplinary programme.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["27-week infant still ventilated day 14", "Consider DART dexamethasone"],["36 weeks on NC 1 L/min", "Grade 1 BPD: home O₂ planning"],["Poor growth on fluid restriction", "Energy-dense feeds; dietitian"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pulmonary hypertension, recurrent wheeze/infections (RSV), growth failure, neurodevelopmental delay, rehospitalisation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>High-risk clinic: growth, oxygen weaning (oximetry), echo, development, immunisation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Preterm infant &lt; 32 weeks", [F.s("Prevention bundle from birth"), F.a, F.d("Support at 36 weeks PMA?"), F.b([["Yes", F.e("Grade BPD; echo for PH; nutrition; home O₂")], ["No", F.e("No BPD; routine follow-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["High SpO₂ targets", "ROP, lung injury", "90–94%"],["Routine long-term diuretics", "Electrolyte/bone harm", "Short trials"],["No PH screen", "Missed PH", "Echo at 36 weeks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main population?", "Very preterm infants.")}
${qa("Intern/MO", "Timing of BPD diagnosis?", "36 weeks postmenstrual age.")}
${qa("Specialist", "Jensen grade 3?", "Invasive ventilation at 36 weeks PMA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BPD definitions comparison (PMC9354034) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9354034" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NICHD BPD workshop report (PMC5970962) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5970962" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Diagnosis and management of bronchopulmonary dysplasia (BMJ 2021) (via search summary). <a href="https://bmj.com/content/375/bmj.n1974" target="_blank" rel="noopener">BMJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NIH 2018 and Jensen definitions", "<span class='warn'>Search summary</span>", "Reviews"],["Prevention bundle, DART, ERS 2020 management", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bpdcalc"]], "qc")}
` }
]
});
