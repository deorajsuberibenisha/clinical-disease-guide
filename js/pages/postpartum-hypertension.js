/* Postpartum hypertension — NEW (batch N-280, 22 Dec 2026). Related: preeclampsia-preg, htn-adult, postnatal-care, headache-pregnancy, maternal-collapse, peripartum-cardiomyopathy, stroke-adult, breastfeeding, prescribing-pregnancy, hypertensive-emergency. Sources (search summaries): NICE NG133 Hypertension in pregnancy (2019, updated 2023): aim for BP &lt; 140/90 postnatally; offer enalapril with renal function and potassium monitoring; if not controlled, consider nifedipine (or amlodipine) + enalapril; consider a different regimen in Black African/Caribbean women; avoid diuretics/ARBs when breastfeeding; non-breastfeeding women per adult hypertension guideline; stop methyldopa within 2 days of birth; BP at least 4 times a day as inpatient with pre-eclampsia, daily for chronic/gestational hypertension; NHS Scotland guideline (maintain &lt; 150/100, ideally &lt; 140/90; step-down appendix). Timing of postpartum pre-eclampsia, severe hypertension treatment, step-down threshold and long-term CV risk recalled, marked. Calculator: pphtncalc. */
registerPage({
id: "postpartum-hypertension",
title: "Postpartum hypertension",
subtitle: "Raised blood pressure (140/90 mmHg or more) after birth. It includes persisting gestational hypertension or pre-eclampsia, pre-existing chronic hypertension, and new-onset postpartum pre-eclampsia, which can appear up to 6 weeks after birth (most within the first week). BP typically rises again 3–6 days postpartum, after an initial fall. Postpartum pre-eclampsia and eclampsia can occur in women with no antenatal hypertension. Warning symptoms: severe headache, visual disturbance, epigastric pain, vomiting, breathlessness (pulmonary oedema), seizures. Postpartum stroke and peripartum cardiomyopathy must be considered. Monitoring (NICE NG133): in pre-eclampsia, measure BP at least 4 times a day while an inpatient; in chronic or gestational hypertension, daily for the first 2 days. Then check on days 3–5 and as clinically needed after discharge (home BP monitoring is useful). Treatment (NICE NG133, search summary): Aim to keep BP below 140/90 mmHg; Offer enalapril to breastfeeding and non-breastfeeding women (monitor renal function and potassium). If not controlled on one drug, consider nifedipine (or amlodipine) plus enalapril. For Black African or Caribbean women, nifedipine or amlodipine is preferred first; Stop methyldopa within 2 days of birth (depression risk) and switch to an alternative; Avoid diuretics and angiotensin receptor blockers where possible while breastfeeding; Women not breastfeeding are treated per the adult hypertension guideline; Severe hypertension (160/110 or more): urgent treatment (oral nifedipine, IV labetalol or hydralazine) and assessment for pre-eclampsia (bloods for platelets, creatinine and liver enzymes; urine protein); magnesium sulfate for severe pre-eclampsia or eclampsia; Reduce antihypertensives when BP falls below about 130/80 mmHg; Follow-up: medical review at 2 weeks (if still on treatment) and 6–8 weeks. Refer if still hypertensive at 6–8 weeks (consider secondary causes). Long-term cardiovascular risk is increased after hypertensive disorders of pregnancy (chronic hypertension, stroke, ischaemic heart disease, CKD), so offer annual BP checks and lifestyle advice, and aspirin from 12 weeks in future pregnancies.",
age: "Postpartum women", specs: ["obg","cardio"],
keywords: ["postpartum hypertension","postnatal hypertension","postpartum pre-eclampsia","NICE NG133 postnatal","enalapril breastfeeding","nifedipine amlodipine postpartum","stop methyldopa after birth","postpartum eclampsia","severe hypertension 160/110 postpartum","blood pressure target 140/90 postnatal","cardiovascular risk after pre-eclampsia","home blood pressure monitoring postpartum"],
related: ["preeclampsia-preg","htn-adult","postnatal-care","headache-pregnancy","maternal-collapse","peripartum-cardiomyopathy","stroke-adult","breastfeeding","prescribing-pregnancy","hypertensive-emergency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">BP often peaks 3–6 days after birth and pre-eclampsia can first appear up to 6 weeks postpartum — check BP regularly, treat to &lt; 140/90 with enalapril (add nifedipine/amlodipine; prefer a calcium-channel blocker first in Black women), stop methyldopa within 2 days, avoid diuretics/ARBs when breastfeeding, treat ≥ 160/110 urgently with pre-eclampsia bloods and magnesium if severe, step down below ~130/80, and follow up long-term cardiovascular risk.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Target</h4><p>&lt; 140/90.</p></div>
<div><h4>First</h4><p>Enalapril.</p></div>
<div><h4>Add</h4><p>Nifedipine.</p></div>
<div><h4>Stop</h4><p>Methyldopa.</p></div>
<div><h4>Severe</h4><p>≥ 160/110.</p></div>
<div><h4>Late</h4><p>Up to 6 wk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, women discharged early after delivery with pre-eclampsia should have BP checked by the BHU or village health worker on days 3–5; teach warning symptoms, and ensure nifedipine/enalapril availability per the national formulary ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, and a cause of preventable maternal stroke ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Persistent endothelial dysfunction; postnatal fluid mobilisation; NSAIDs may raise BP.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds (&lt; 140/90 vs &lt; 150/100); first-line drug.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic; headache, visual symptoms, epigastric pain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pain, anxiety, postpartum stroke, PRES, cerebral venous thrombosis, phaeochromocytoma, thyroid storm.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>BP series, FBC, creatinine, LFT, urine PCR; neuroimaging for neuro signs.</li></ul>
` },

{ id: "staging", title: "Postpartum BP helper", html: `
<p>Enter BP and features: the tool suggests treatment.</p>
<div class="calc" data-calc="pphtncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Target-driven treatment, step-down, follow-up.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enalapril")}; ${dr("nifedipine")}; ${dr("amlodipine")}; ${dr("labetalol")}; ${dr("magnesium_sulfate")}; stop ${dr("methyldopa")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Black African/Caribbean women: calcium-channel blocker first.</li><li>Chronic kidney disease: monitor potassium with ACE inhibitor.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 4, BP 165/112, headache", "Urgent antihypertensive, PET bloods, consider magnesium"],["On methyldopa antenatally", "Switch within 2 days to enalapril"],["BP 125/78 on two drugs", "Step down"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Eclampsia, stroke, pulmonary oedema, HELLP.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>2 weeks, 6–8 weeks; annual BP; future pregnancy aspirin.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Postpartum BP ≥ 140/90", [F.s("Check symptoms, PET bloods"), F.a, F.d("≥ 160/110 or symptoms?"), F.b([["Yes", F.e("Urgent treatment ± magnesium")], ["No", F.e("Enalapril ± nifedipine, target < 140/90")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping BP checks at discharge", "Missed late PET", "Day 3–5 check"],["Continuing methyldopa", "Postnatal depression", "Switch"],["Ignoring headache after birth", "Missed eclampsia/stroke", "BP + neuro review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When does BP peak postpartum?", "Days 3–6.")}
${qa("Intern/MO", "NICE first-line postnatal drug?", "Enalapril.")}
${qa("Specialist", "Which antenatal drug to stop?", "Methyldopa, within 2 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG133. Hypertension in pregnancy — recommendations (via search summary). <a href="https://www.nice.org.uk/guidance/ng133/chapter/Recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NHS Scotland Right Decisions. Postpartum hypertension guideline (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/maternity-gynaecology-guidelines/maternity/common-obstetric-problems-intrapartum-labour-ward/postpartum-hypertension-guideline-for-management-322/" target="_blank" rel="noopener">NHS Scotland</a></li>
<li id="ref-3">ACOG Committee Opinion 767: Emergent therapy for acute-onset severe hypertension (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/30681542/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Target, drugs, methyldopa, monitoring", "<span class='warn'>Search summary</span>", "NICE NG133"],["Timing, severe treatment, step-down, CV risk", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pphtncalc"]], "qc")}
` }
]
});
