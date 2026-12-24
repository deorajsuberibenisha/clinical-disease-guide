/* Long-term (home) oxygen therapy — NEW (batch N-365, 22 Dec 2026). Related: copd-adult, oxygen-therapy, ild-adult, pulmonary-hypertension, pulmonary-rehab, tobacco-dependence, non-invasive-ventilation, osa-adult, palliative-breathlessness, chronic-mountain-sickness. Sources (search summaries): BTS guidelines for home oxygen use in adults (Thorax 2015;70 Suppl 1:i1 — stable COPD PaO2 ≤ 7.3 kPa assess for LTOT, survival benefit; ≤ 8 kPa with peripheral oedema, polycythaemia Hct ≥ 55% or pulmonary hypertension; ≥ 15 h/day; resting hypercapnia not a bar; fire risk warnings; smoking cessation before assessment); PMC4330800 table; GPnotebook LTOT in COPD; Patient.info oxygen therapy in COPD. Stability timing, ABG repeats, target saturation, LOTT, ambulatory, other conditions, altitude recalled, marked. Calculator: ltotcalc. */
registerPage({
id: "long-term-oxygen-therapy",
title: "Long-term (home) oxygen therapy",
subtitle: "BTS home oxygen guideline (via search summary). LTOT criteria in stable COPD: Resting PaO2 7.3 kPa (55 mmHg) or less; Or PaO2 7.3–8.0 kPa with polycythaemia (haematocrit 55% or more), peripheral oedema or pulmonary hypertension; Use: at least 15 h/day including overnight, usually lifelong. Hypercapnia is not a contraindication. Smoking: warn about fire and explosion; support cessation before assessment. Recalled: Assess when stable (5 weeks or more after an exacerbation); two ABGs 3 weeks apart; Concentrator; target saturation 88–92% (COPD); LOTT trial: no benefit for moderate hypoxaemia; Ambulatory oxygen only if it helps exercise; Also used in ILD, heart failure, CF and palliative care; Altitude matters (Bhutan);",
age: "Adults with chronic hypoxaemia", specs: ["resp","medicine","pall"],
keywords: ["long-term oxygen therapy","LTOT","home oxygen","COPD oxygen","PaO2 7.3 kPa","oxygen concentrator","15 hours oxygen","cor pulmonale","polycythaemia COPD","smoking oxygen fire","ambulatory oxygen","altitude hypoxaemia"],
related: ["copd-adult","oxygen-therapy","ild-adult","pulmonary-hypertension","pulmonary-rehab","tobacco-dependence","non-invasive-ventilation","osa-adult","palliative-breathlessness","chronic-mountain-sickness"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Home oxygen for at least 15 hours a day prolongs life only in people with stable, severe chronic hypoxaemia — usually COPD with a resting arterial oxygen of 7.3 kPa (55 mmHg) or less, or up to 8 kPa with polycythaemia, ankle oedema or pulmonary hypertension: confirm with two blood gases when stable, prescribe a concentrator with a target saturation of 88–92%, and insist on stopping smoking because of fire risk — oxygen does not help moderate hypoxaemia or breathlessness without hypoxaemia.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Qualify</h4><p>PaO2 ≤ 7.3 kPa.</p></div>
<div><h4>Or</h4><p>≤ 8 + oedema/Hct.</p></div>
<div><h4>Dose</h4><p>≥ 15 h/day.</p></div>
<div><h4>Target</h4><p>88–92%.</p></div>
<div><h4>Smoking</h4><p>Fire risk.</p></div>
<div><h4>Moderate</h4><p>No benefit.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, oxygen concentrators are provided for eligible patients through hospitals; altitude lowers saturations (Thimphu ~2300 m), so interpret oximetry with local norms and check ABG before prescribing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Survival benefit shown in 1980s MRC/NOTT trials (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic hypoxaemia → pulmonary vasoconstriction, cor pulmonale, polycythaemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ambulatory and nocturnal oxygen.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Cyanosis, oedema, raised JVP, polycythaemia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypoventilation (consider NIV), OSA overlap, anaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABG × 2 when stable; FBC; echo for pulmonary hypertension; overnight oximetry.</li></ul>
` },

{ id: "staging", title: "LTOT tool", html: `
<p>Enter blood gas: the tool checks eligibility.</p>
<div class="calc" data-calc="ltotcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prescribe flow to reach target; review at 3 months.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Oxygen via concentrator; smoking cessation support.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Hypercapnic: titrate cautiously; consider home NIV.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Still smoking, requests oxygen", "Decline until stopped; fire risk"],["PaO2 7.8, haematocrit 58%", "Qualifies"],["Breathless, SpO2 95%", "No LTOT; pulmonary rehab"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Burns/fire, hypercapnia, dry nose.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 3 months then yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic hypoxaemia", [F.s("Stable? 2 ABGs"), F.a, F.d("PaO2 ≤ 7.3 or ≤ 8 + criteria?"), F.b([["Yes", F.e("LTOT ≥ 15 h/day")], ["No", F.e("Optimise; rehab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assessing during exacerbation", "Overprescribing", "Wait 5 weeks"],["Prescribing to smokers", "Fires", "Stop smoking first"],["< 15 h/day use", "No survival benefit", "Educate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "PaO2 threshold?", "≤ 7.3 kPa.")}
${qa("Intern/MO", "Hours per day?", "≥ 15.")}
${qa("Specialist", "LOTT finding?", "No benefit in moderate hypoxaemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BTS home oxygen guideline (via search summary). <a href="https://thorax.bmj.com/content/70/Suppl_1/i1.long" target="_blank" rel="noopener">Thorax</a></li>
<li id="ref-2">GPnotebook LTOT in COPD (via search summary). <a href="https://gpnotebook.com/en-GB/pages/respiratory-and-chest-medicine/long-term-oxygen-therapy-ltot-in-copd" target="_blank" rel="noopener">GPnotebook</a></li>
<li id="ref-3">Patient.info oxygen in COPD (via search summary). <a href="https://patient.info/doctor/drug-therapy/use-of-oxygen-therapy-in-copd" target="_blank" rel="noopener">Patient.info</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, hours, smoking", "<span class='warn'>Search summary</span>", "BTS"],["LOTT, altitude", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ltotcalc"]], "qc")}
` }
]
});
