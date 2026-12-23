/* Intraventricular haemorrhage in preterm infants — NEW (batch N-258, 22 Dec 2026). Related: preterm-child, rds-child, hydrocephalus-child, cerebral-palsy, neoshock-child, neoseizure-child, pretermlabour-preg, neonatal-transport, birth-injury, neonatal-thrombocytopenia. Sources: no search run for this topic this batch — content recalled from Papile 1978 grading and Volpe classification, European Consensus Guidelines on RDS 2022 (antenatal steroids, cord clamping, gentle stabilisation), NICE NG25 preterm labour (magnesium sulfate), TIPP trial (Schmidt 2001), ELVIS trial (de Vries 2019), marked. Calculator: ivhcalc. */
registerPage({
id: "ivh-preterm",
title: "Intraventricular haemorrhage in preterm infants",
subtitle: "Germinal matrix–intraventricular haemorrhage (GM-IVH) affects about 20–30% of infants under 32 weeks or under 1500 g, mostly in the first 72 hours (90% by day 3). Risk rises steeply with lower gestation. Papile grading (cranial ultrasound): Grade I: germinal matrix only; Grade II: IVH without ventricular dilatation; Grade III: IVH with ventricular dilatation (over 50% of the ventricle); Grade IV: periventricular haemorrhagic infarction (parenchymal, venous infarct; often unilateral); Grades III–IV are \"severe\" and predict cerebral palsy and cognitive impairment. Risk factors: extreme prematurity, no antenatal steroids, outborn birth or transport, vaginal breech, hypotension or fluctuating blood flow, hypercapnia or hypocapnia, pneumothorax, RDS, sepsis, coagulopathy, rapid volume or bicarbonate boluses. Presentation: often silent (screening ultrasound); or sudden deterioration: falling Hb, hypotension, acidosis, bulging fontanelle, seizures. Screening: cranial ultrasound in infants under 32 weeks (day 1–3, day 7–10, then at term-equivalent age; local protocols). Prevention (strongest evidence): Antenatal corticosteroids; Magnesium sulfate for neuroprotection (under 30–32 weeks); In-utero transfer to a tertiary centre; Delayed cord clamping (30–60 seconds or more); Gentle stabilisation; avoid large swings in BP, CO₂ and osmolality; Midline head position; minimal handling in the first 72 hours; Prophylactic indomethacin reduces severe IVH but does not improve long-term outcomes (TIPP); Management: supportive (ventilation, BP, correct coagulopathy, transfuse). Serial head circumference and ultrasound for post-haemorrhagic ventricular dilatation (PHVD): early intervention (taps, reservoir, then VP shunt) improves outcomes (ELVIS). Neurodevelopmental follow-up.",
age: "Preterm newborns", specs: ["neo"],
keywords: ["intraventricular haemorrhage preterm","germinal matrix haemorrhage","Papile grade","periventricular haemorrhagic infarction","post haemorrhagic ventricular dilatation","cranial ultrasound screening preterm","antenatal corticosteroids IVH","magnesium sulfate neuroprotection","delayed cord clamping","ventricular reservoir shunt","ELVIS trial","prophylactic indomethacin"],
related: ["preterm-child","rds-child","hydrocephalus-child","neoshock-child","neoseizure-child","pretermlabour-preg","birth-injury","neonatal-thrombocytopenia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Preterm &lt; 32 weeks: screen with cranial ultrasound in the first days; severe IVH (grade III–IV) predicts disability; prevent with antenatal steroids, magnesium, in-utero transfer, delayed cord clamping and gentle haemodynamic/CO₂ control; follow ventricular size and head circumference — treat post-haemorrhagic dilatation early.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>&lt; 32 wk.</p></div>
<div><h4>When</h4><p>First 72 h.</p></div>
<div><h4>Severe</h4><p>Grade III–IV.</p></div>
<div><h4>Prevent</h4><p>Steroids, Mg.</p></div>
<div><h4>Cord</h4><p>Delay clamping.</p></div>
<div><h4>Watch</h4><p>Ventricles.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Very preterm babies in Bhutan are cared for at the JDWNRH NICU; in-utero transfer before birth and antenatal dexamethasone at district hospitals are the most effective prevention; cranial ultrasound is available at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Major cause of preterm brain injury ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fragile germinal matrix vessels + fluctuating cerebral blood flow; venous infarction in grade IV.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Indomethacin prophylaxis; PHVD intervention thresholds.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Silent, or catastrophic deterioration.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, HIE, metabolic disorder, PVL.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cranial ultrasound; FBC, coagulation; head circumference.</li></ul>
` },

{ id: "staging", title: "IVH tool", html: `
<p>Enter gestation and ultrasound findings: the tool grades IVH and suggests follow-up.</p>
<div class="calc" data-calc="ivhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; PHVD surveillance.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antenatal ${dr("dexamethasone")}/betamethasone; ${dr("magnesium_sulfate")} (maternal); ${dr("vitamin_k")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Outborn extremely preterm: highest risk.</li><li>Thrombocytopenia: correct.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["26 weeks, day 2, Hb falls, fontanelle bulges", "Urgent cranial ultrasound"],["Grade III IVH, ventricles enlarging", "PHVD — neurosurgery, taps/reservoir"],["Mother 28 weeks in labour at district hospital", "Steroids, magnesium, transfer in utero"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PHVD, hydrocephalus, cerebral palsy, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurodevelopmental follow-up to 2 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Preterm < 32 weeks", [F.s("Cranial US day 1–3, 7–10"), F.a, F.d("IVH grade III–IV?"), F.b([["Yes", F.e("Serial US + OFC, PHVD plan")], ["No", F.e("Routine screening to term")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Rapid fluid/bicarbonate boluses", "IVH", "Avoid"],["Hypocapnia on ventilator", "Ischaemia", "Target CO₂"],["No head measurement", "Missed PHVD", "Serial OFC"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When does IVH occur?", "First 72 hours.")}
${qa("Intern/MO", "Best prevention?", "Antenatal steroids.")}
${qa("Specialist", "Grade IV?", "Periventricular haemorrhagic infarction.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sweet DG, et al. European consensus on RDS 2022 (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/36863329/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Schmidt B, et al. TIPP trial (NEJM 2001) (recalled). <a href="https://www.nejm.org/doi/full/10.1056/NEJM200106283442601" target="_blank" rel="noopener">NEJM</a></li>
<li id="ref-3">de Vries LS, et al. ELVIS trial (2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/30530809/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Grading, prevention, PHVD", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ivhcalc"]], "qc")}
` }
]
});
